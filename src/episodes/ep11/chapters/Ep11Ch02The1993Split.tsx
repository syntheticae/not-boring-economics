import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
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
} from "../components/ep11Ui";
import { buildBeatSfx, getBeat, getEp11Chapter, sliceSubShots } from "./chapterHelpers";

const CH02 = getEp11Chapter("ch02");
const B1 = getBeat(CH02, "debt_trap_1992");
const B2 = getBeat(CH02, "bollenbach_split");
const B3 = getBeat(CH02, "host_vs_marriott");

const S1 = sliceSubShots(B1, 145); // [134, 134, 133, 133, 133, 133]
const S2 = sliceSubShots(B2, 145); // [125, 125, 125, 125, 125, 125]
const S3 = sliceSubShots(B3, 145); // [139x9, 138]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](134) + S1[3](133) = 267
 * B2: S2[0](125) + S2[3](125) = 250
 * B3: S3[0](139) + S3[3](139) + S3[6](139) + S3[9](138) = 555
 * Total = 1072f (36.5% of 2939f).
 */
export const brollDurationFrames = 1072;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep11Ch02The1993Split: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B2.startFrame + S2[4].startFrame + 12, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[4].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 26 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 770, endFrame: 788, fadeFrames: 5 },
          { startFrame: 1520, endFrame: 1538, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: debt_trap_1992 (0..800) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_06_construction_crane.mp4"
            mode="fullbleed"
            kicker="CORPORATE HISTORY · EARLY 1990s SLUMP"
            markerNote="Marriott used to build its own hotels — until concrete nearly sank it."
          />
          <ContrastPenTag text="1992: Stuck with ~$2.9B in real-estate debt" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={212}>
            <SafeKicker label="THE 1992 REAL-ESTATE CRUNCH" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="CORPORATE HISTORY · MARRIOTT CORPORATION (1992)"
              filingMeta="PRE-SPLIT MONOLITH BALANCE SHEET CRUNCH"
              excerptLines={[
                { text: "Marriott's 1980s strategy: borrow heavily, build hotels, sell the buildings, keep management fees." },
                { text: "When early-1990s commercial real estate crashed, buyers vanished — leaving ~$2.9B in debt.", highlightPhrase: "~$2.9B in debt", highlightColor: "red", highlightFrame: 14 },
                { text: "CFO Stephen Bollenbach arrived in 1992 with a radical blueprint: split the company in two.", highlightPhrase: "Stephen Bollenbach", highlightColor: "red", highlightFrame: 28 },
              ]}
              marginNote="Code-named Project Chariot!"
              x={140}
              y={230}
              width={1620}
              rotationDeg={-0.6}
            />
            <SourceBadge tag="HISTORY" text="Marriott Corp. 1992–1993 Restructuring Archive" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <DarkLedgerGrid />
            <MotionHold seed={213}>
              <SafeKicker label="WHY OWNING HOTELS HURTS STOCK MULTIPLES" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 100, top: 254, width: 1080 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                  PRE-1993 HOTEL MONOLITH
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                  THE{" "}
                  <RedPenWrap mode="strike" startFrame={12} padX={10} padY={10} color={NBE_COLORS.red}>
                    <span style={{ color: "rgba(255,255,255,0.68)" }}>CONCRETE</span>
                  </RedPenWrap>{" "}
                  ANCHOR
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                  Every new property demanded massive loans, roofs &amp; fixed payroll.
                </div>
              </div>
              <ForensicStamp
                topLabel="1992 CRISIS"
                text="TRAPPED"
                subLabel="Unsold buildings froze growth"
                x={1280}
                y={316}
                width={540}
                startFrame={18}
                rotationDeg={-3}
              />
              <SourceBadge tag="ECONOMICS" text="Real-estate leverage crushed high-margin fee valuation" right={88} bottom={44} dark />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_02_glass_towers.mp4"
          mode="split"
          side="left"
          kicker="TWO INCOMPATIBLE BUSINESSES"
          markerNote="Real estate hates leverage; brand fees love scale."
        >
          <SafeKicker label="THE 1992 DIAGNOSIS" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="MARRIOTT 1992 DEBT LOAD" sub="Unsold buildings choked cash flow" accent="red" width={490}>
              $2.9B DEBT
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="One corporate roof — two warring models!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={215}>
            <SafeKicker label="PRE-1993 CAPITAL TRAP" tone="red" left={88} top={112} />
            <MarkerFlowDiagram
              title="Why Building Your Own Hotels Stalls Growth"
              subtitle="PRE-SPLIT CAPITAL CYCLE · BORROW → BUILD → RECESSION SQUEEZE"
              layout="horizontal"
              nodes={[
                { id: "debt", label: "BORROW DEBT", sub: "Mortgages & bonds" },
                { id: "build", label: "BUILD WALLS", sub: "Years of CapEx" },
                { id: "crash", label: "CYCLE DROPS", sub: "Occupancy falls", isRed: true },
                { id: "freeze", label: "BRAND FROZEN", sub: "No cash to expand", isRed: true },
              ]}
              edges={[
                { from: "debt", to: "build", label: "100% Risk" },
                { from: "build", to: "crash", label: "Fixed Costs", isRed: true },
                { from: "crash", to: "freeze", label: "Debt Crunch", isRed: true },
              ]}
              x={96}
              y={192}
              width={1720}
              height={680}
              startFrame={0}
            />
            <SourceBadge tag="STRUCTURAL LAW" text="Owning concrete turns a fee business into a cyclical REIT" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={216}>
            <SafeKicker label="TWO DIFFERENT COST STRUCTURES" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="OLD MODEL BURDEN SHEET"
              subHeader="WHY BOLLENBACH CUT IT IN HALF"
              items={[
                { label: "Land + Concrete Build", price: "HEAVY CAPEX" },
                { label: "Property Taxes & Insurance", price: "FIXED" },
                { label: "HVAC / Roof / Room Renov.", price: "EVERY 7 YRS" },
                { label: "Brand License & Booking", price: "ASSET-LIGHT" },
              ]}
              circleIndex={3}
              circleStartFrame={20}
              footer="SOLUTION: SPIN OFF THE WALLS INTO A SEPARATE STOCK"
              x={550}
              y={186}
              width={820}
              rotationDeg={-1.1}
            />
            <SourceBadge tag="PROJECT CHARIOT" text="October 1993 corporate restructuring blueprint" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: bollenbach_split (800..1550) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_03_downtown_skyline.mp4"
            mode="fullbleed"
            kicker="OCTOBER 1993 · PROJECT CHARIOT EXECUTES"
            markerNote="One Marriott split cleanly into two public companies."
          />
          <ContrastPenTag text="Oct 1993: Host Marriott vs. Marriott International" left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <DeskCameraCanvas
            worldWidth={2600}
            worldHeight={1480}
            keyframes={[
              { frame: 0, fx: 980, fy: 640, zoom: 1.04 },
              { frame: 55, fx: 1360, fy: 680, zoom: 0.96 },
              { frame: 118, fx: 1620, fy: 700, zoom: 1.05 },
            ]}
          >
            {/* Left Desk Card: Host Marriott (Debt + Buildings) */}
            <div style={{ position: "absolute", left: 320, top: 340, width: 760, backgroundColor: "#EFECE4", border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.ink}`, padding: "28px 34px", boxShadow: "0 24px 48px rgba(17,17,17,0.16)" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: NBE_COLORS.muted }}>COMPANY #1 · NOW HOST HOTELS (HST)</div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>KEPT THE WALLS</div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 18 }}>• Physical hotel real estate</div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 8 }}>• Bulk of corporate debt &amp; CapEx</div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 38, fontWeight: 700, color: NBE_COLORS.muted, marginTop: 16 }}>FY2025: $10.64B Net PP&amp;E · 14.0% Margin</div>
            </div>

            {/* Right Desk Card: Marriott International (Brands + Fees) */}
            <div style={{ position: "absolute", left: 1220, top: 380, width: 780, backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.red}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "28px 34px", boxShadow: "0 24px 48px rgba(17,17,17,0.18)" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: NBE_COLORS.red }}>COMPANY #2 · MARRIOTT INTL (MAR)</div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.96, marginTop: 10 }}>KEPT THE FEES</div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 18 }}>• Brand trademarks &amp; booking network</div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 8 }}>• Long-term management &amp; franchise contracts</div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 38, fontWeight: 700, color: NBE_COLORS.red, marginTop: 16 }}>FY2025: $1.95B Net PP&amp;E · 59.3% Margin</div>
            </div>
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={223}>
            <SafeKicker label="33 YEARS LATER · BALANCE SHEET PROOF" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="MARRIOTT INTL (MAR · 9,805 HOTELS)"
              leftValue={1.95}
              leftPrefix="$"
              leftSuffix="B"
              leftDecimals={2}
              leftSub="Net Property & Equipment (FY25 10-K)"
              unitCount={25}
              unitShape="box"
              rightEyebrow="HOST HOTELS (HST · 76 HOTELS)"
              rightStat="$10.64B"
              rightSub="5.4× more physical real estate on 130× fewer hotels!"
              rightCutoutSrc="media/ep11/hotel_facade_cutout.png"
              startFrame={4}
              slamFrame={24}
              x={88}
              y={180}
              width={1744}
              height={760}
            />
            <SourceBadge tag="MAR vs. HST 10-Ks" text="Audited FY2025 Net Property & Equipment comparison" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_12_office_finance.mp4"
          mode="split"
          side="right"
          kicker="WALL STREET'S REACTION"
          markerNote="Bondholders sued — courts upheld the split — Wall Street cheered."
        >
          <SafeKicker label="THE COURT BATTLE" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="PROJECT CHARIOT · OCT 1993" sub="Rewrote hospitality finance forever" accent="ink" width={490}>
              1993 SPLIT
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Hilton & Hyatt copied the exact playbook!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={225}>
            <SafeKicker label="THE ASSET-LIGHT TEMPLATE" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 256, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.85)" }}>
                SEPARATING TWO DIFFERENT CAPITAL GAMES
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                SPLIT THE FLAG FROM THE BRICKS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Landlords own concrete. Marriott owns the tollbooth.
              </div>
            </div>
            <ForensicStamp
              topLabel="1993–2026"
              text="PROJECT CHARIOT"
              subLabel="Copied industry-wide"
              x={1280}
              y={316}
              width={540}
              startFrame={16}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={226}>
            <SafeKicker label="THE LANDLORD'S OWN 10-K · HOST HOTELS (HST)" tone="red" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="HOST HOTELS & RESORTS, INC. (HST) · FY2025 FORM 10-K"
              filingMeta="SEC ACCESSION 0001070750-26-000054 · PORTFOLIO CONCENTRATION"
              excerptLines={[
                { text: "Portfolio: 76 consolidated luxury and upper-upscale hotels carrying $10,636M net PP&E.", highlightPhrase: "$10,636M net PP&E", highlightColor: "red", highlightFrame: 12 },
                { text: "48 of Host's 76 hotels fly Marriott flags — generating 62.9% of Host's total revenue.", highlightPhrase: "62.9% of Host's total revenue", highlightColor: "red", highlightFrame: 26 },
                { text: "Host paid $262M in hotel management fees in FY2025 while funding $644M in CapEx." },
              ]}
              marginNote="Still Marriott's largest public landlord 33 years later!"
              x={140}
              y={230}
              width={1620}
              rotationDeg={0.5}
            />
            <SourceBadge tag="HST FY25 10-K" text="Audited Consolidated Balance Sheet & Property Schedule" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: host_vs_marriott (1550..2939) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_04_resort_towers.mp4"
            mode="fullbleed"
            kicker="SIDE-BY-SIDE AUDIT · FY2025 FORM 10-Ks"
            markerNote="Open Marriott and Host Hotels next to each other."
          />
          <ContrastPenTag text="76 Host hotels vs. 9,805 Marriott hotels!" left={88} bottom={124} fontSize={44} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={232}>
            <SafeKicker label="ANNUAL CAPITAL SPENDING · FY2025" tone="red" left={88} top={112} />
            <MarkerChart
              title="CapEx Spent Keeping Buildings Alive ($M)"
              subtitle="HOST (76 HOTELS) SPENT MORE CAPEX THAN MARRIOTT (9,805 HOTELS)!"
              data={[
                { label: "Hilton (9,158)", value: 101, displayValue: "$101M" },
                { label: "Marriott (9,805)", value: 604, displayValue: "$604M" },
                { label: "Host Hotels (76)", value: 644, displayValue: "$644M", isRed: true },
              ]}
              x={160}
              y={192}
              width={1580}
              height={700}
              startFrame={0}
            />
            <SourceBadge tag="FY25 10-Ks" text="HST $644M ($362M renew + $282M ROI) vs MAR $604M vs HLT $101M" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={233}>
              <SafeKicker label="OPERATING MARGIN GAP · FY2025" tone="ink" left={88} top={112} />
              <MarkerSplitBar
                title="Same Hotel Lobby — Four-Fold Margin Split"
                subtitle="HOST HOTELS (LANDLORD) vs. MARRIOTT (EX-REIMBURSEMENT FEE ENGINE)"
                segments={[
                  { label: "Host Hotels Landlord Margin", value: 14.0, displayValue: "14.0%" },
                  { label: "Marriott Ex-Reimb. Fee Margin", value: 59.3, displayValue: "59.3%", isRed: true },
                ]}
                x={120}
                y={270}
                width={1680}
                height={420}
                startFrame={0}
              />
              <ContrastPenTag text="4.2× wider operating margin on the brand side!" left={120} bottom={122} fontSize={40} tone="red" />
              <SourceBadge tag="FY25 10-Ks" text="HST $855M / $6,114M (14.0%) vs MAR $4,141M / $6,982M (59.3%)" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_06_construction_crane.mp4"
          mode="split"
          side="left"
          kicker="DEPRECIATION & RENOVATION DRAG"
          markerNote="Roofs leak, carpets wear out, elevators need overhaul."
        >
          <SafeKicker label="LANDLORD COST REALITY" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="HOST HOTELS FY25 D&A" sub="3.7× Marriott's $213M D&A" accent="red" width={490}>
              $795M
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Concrete depreciates every single night." left={88} bottom={124} fontSize={38} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={235}>
            <SafeKicker label="HOST HOTELS & RESORTS · FY2025 P&L" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="HOST HOTELS (HST) FY25"
              subHeader="76 LUXURY HOTELS · 10-K AUDIT"
              items={[
                { label: "Total Hotel Revenue", price: "$6,114M" },
                { label: "Depreciation & Amort.", price: "-$795M" },
                { label: "Annual Property CapEx", price: "-$644M" },
                { label: "Mgmt Fees Paid to Brands", price: "-$262M" },
                { label: "Operating Profit (14.0%)", price: "$855M" },
              ]}
              circleIndex={4}
              circleStartFrame={24}
              footer="NET INCOME $776M · DEBT $5,077M · EQUITY +$6,558M"
              x={540}
              y={170}
              width={840}
              rotationDeg={-1.0}
            />
            <SourceBadge tag="HST FY25 10-K" text="Audited Statements of Operations & Cash Flows" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={236}>
            <SafeKicker label="THE CAPITAL EFFICIENCY CHASM" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 254, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                HOST HOTELS (76) vs. MARRIOTT (9,805)
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                <RedPenWrap mode="circle" startFrame={14} padX={16} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>5.4×</span>
                </RedPenWrap>{" "}
                REAL ESTATE
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Yet Host earned $776M net income vs. Marriott&apos;s $2,601M.
              </div>
            </div>
            <ForensicStamp
              topLabel="FY2025 NET INCOME"
              text="3.4× PROFIT"
              subLabel="Marriott $2.60B vs. Host $0.78B"
              x={1280}
              y={316}
              width={540}
              startFrame={18}
              rotationDeg={-3}
            />
            <SourceBadge tag="TRACK 1 COMPARISON" text="MAR $2,601M Net Income vs HST $776M Net Income" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_03_downtown_skyline.mp4"
          mode="split"
          side="right"
          kicker="WHO CARRIES THE EQUITY?"
          markerNote="Host carries +$6.56B positive equity to back its $10.6B bricks."
        >
          <SafeKicker label="EQUITY MIRROR" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="HOST STOCKHOLDERS' EQUITY" sub="Positive equity backs hard assets" accent="ink" width={490}>
              +$6.56B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Marriott sits at -$3.77B deficit!" left={88} bottom={124} fontSize={38} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={238}>
            <SafeKicker label="PEEL BACK THE HOTEL WALLS" tone="red" left={88} top={112} />
            <CutoutStage
              mode="peel-reveal"
              cutoutSrc="media/ep11/hotel_facade_cutout.png"
              hiddenCutoutSrc="media/ep11/hotel_keycard_cutout.png"
              cutoutWidth={520}
              revealFrame={28}
              x={88}
              y={150}
              width={1744}
              height={790}
              rotationDeg={-2}
            />
            <ContrastPenTag text="Peel off the walls → pure IP tollbooth underneath." left={108} bottom={108} fontSize={40} tone="red" />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={239}>
            <SafeKicker label="THE ACCOUNTING TRAP AHEAD" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="MARRIOTT FY2025 INCOME STATEMENT PREVIEW"
              filingMeta="WHY MOST READERS MISREAD MARRIOTT'S $26.19B REVENUE"
              excerptLines={[
                { text: "Marriott reported $26,186M in FY2025 total revenue — making GAAP margin look like just 15.8%." },
                { text: "Hide in plain sight: $19,204M (73.3%) is pass-through owner cost reimbursements.", highlightPhrase: "$19,204M (73.3%)", highlightColor: "red", highlightFrame: 16 },
                { text: "Strip out that decoy, and Marriott's true fee engine prints a 59.3% operating margin.", highlightPhrase: "59.3% operating margin", highlightColor: "red", highlightFrame: 30 },
              ]}
              marginNote="Open Chapter 3 to strip the $19.2B mirage!"
              x={140}
              y={224}
              width={1620}
              rotationDeg={-0.5}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[9].startFrame} durationInFrames={S3[9].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_08_dollar_bills.mp4"
            mode="fullbleed"
            kicker="NEXT: THE $19.2 BILLION DECOY"
            markerNote="Why 73% of Marriott's headline revenue loses money."
          />
          <ContrastPenTag text="Let's audit the $26.2B income statement line by line." left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
