import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { DoctrineAuditDossier } from "../../../components/nbe/DoctrineAuditDossier";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerDonutChart, MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  DarkLedgerGrid,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep18Ui";
import { buildBeatSfx, getBeat, getEp18Chapter, sliceSubShots } from "./chapterHelpers";

const CH06 = getEp18Chapter("ch06");
const B1 = getBeat(CH06, "henry_george_1879_rent"); // 0..847 (847f)
const B2 = getBeat(CH06, "vickrey_and_harberger_credits"); // 847..2020 (1173f)
const B3 = getBeat(CH06, "singapore_and_alaska_proof"); // 2020..3130 (1110f)

const S1 = sliceSubShots(B1, 142); // 6 shots: [142,141,141,141,141,141]
const S2 = sliceSubShots(B2, 132); // 9 shots: [131,131,131,130,130,130,130,130,130]
const S3 = sliceSubShots(B3, 139); // 8 shots: [139,139,139,139,139,139,138,138]

/**
 * 8 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](142, broll_18_coastal_cliffs) + S1[4](141, broll_03_turquoise_cove)
 * + S2[0](131, broll_06_solar_array) + S2[4](130, broll_10_suburban_roofs)
 * + S2[7](130, broll_07_california_sand) + S3[0](139, broll_15_skyline_towers)
 * + S3[4](139, broll_16_canyon_cliffs) + S3[6](138, broll_17_key_handover)
 * = 1090f (34.8% of 3130f).
 */
export const brollDurationFrames = 1090;

export const Ep18Ch06GeorgistDividendSolution: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.19}
        bgmUnderVoVol={0.1}
        bgmOutroVol={0.18}
        silenceDips={[
          { startFrame: 831, endFrame: 847, fadeFrames: 5 },
          { startFrame: 2004, endFrame: 2020, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: henry_george_1879_rent (0..847) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_18_coastal_cliffs.mp4"
            mode="fullbleed"
            kicker="CHAPTER 06 · CURRENCY #4: HENRY GEORGE (1879) & VICKREY AUCTIONS"
          />
          <div style={{ position: "absolute", right: 88, top: 238, zIndex: 32 }}>
            <HeroMetricCard tag="LAND SUPPLY DROP" sub="Charge 100% land rent — coastline shrinks 0.0%!" accent="light" width={480}>
              0.0% LOSS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="That fourth mechanism comes straight from two classic economic breakthroughs!" left={88} bottom={118} fontSize={40} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={63}>
            <SafeKicker label="HENRY GEORGE (1879) · PROGRESS AND POVERTY (BUILDING ON DAVID RICARDO)" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="HENRY GEORGE (1879) · PROGRESS AND POVERTY · BOOK VIII: APPLICATION OF THE REMEDY"
              filingMeta="ZERO-DEADWEIGHT LOCATION RENT ON FIXED NATURAL LAND"
              excerptLines={[
                { text: "Tax factories, software, or human labor, and people build and work less (deadweight loss)." },
                {
                  text: "Charge full market rent on the unimproved location value of scarce land, and land supply drops 0.0%.",
                  highlightPhrase: "unimproved location value of scarce land",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Nobody manufactured the Pacific coastline — and nobody can hide a Malibu beach lot offshore.",
                  highlightPhrase: "nobody can hide a Malibu beach lot offshore",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Zero deadweight loss — Milton Friedman called land tax the 'least bad tax'!"
              startFrame={0}
              x={88}
              y={192}
              width={1180}
            />
            <div style={{ position: "absolute", right: 88, top: 264 }}>
              <HeroMetricCard tag="DEADWEIGHT LOSS" sub="Fixed land cannot flee to the Caymans!" accent="red" width={460}>
                0.0% DWL
              </HeroMetricCard>
            </div>
            <SourceBadge tag="GEORGE (1879)" text="PROGRESS AND POVERTY · RICARDIAN LAW OF ECONOMIC RENT" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={64}>
              <SafeKicker label="DOCTRINE MEETS EMPIRICAL SOVEREIGN LAND & DIVIDEND FUNDS" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 184 }}>
                <DoctrineAuditDossier
                  dossierTag="DOCTRINE VS. EMPIRICAL LEDGER · GEORGE (1879) × SINGAPORE & ALASKA FUNDS"
                  treatiseRef="BOOK VIII · CHAPTER II · 1879"
                  treatiseBadge="1879"
                  treatiseTitle="PROGRESS AND POVERTY"
                  quoteLead="The value of land expresses the exact value of the "
                  quoteEmphasis="community's shared presence."
                  quoteTail=" Collect pure location rent openly and return its surplus equally to every citizen."
                  treatiseNote="Henry George's symmetry: private builders keep 100% of buildings; society shares fixed coordinates."
                  bridgeLabel="REAL SCALE"
                  filingRef="SINGAPORE & ALASKA FY2026"
                  filingBadge="AUDIT"
                  filingTitle="COMMONS LEASE & DIVIDEND"
                  filingRows={[
                    { label: "Singapore State Land Share", value: "~90.0%", tone: "red", highlight: true },
                    { label: "Singapore Homeownership Rate", value: "88.9%", tone: "ink", highlight: true },
                    { label: "Alaska Permanent Fund (FY26)", value: "$91.9B", tone: "red", highlight: true },
                    { label: "Oct 2026 Equal Citizen PFD", value: "$1,200", tone: "ink" },
                  ]}
                  bottomMetricLabel="LAND SUPPLY LOST"
                  bottomMetricValue="0.0%"
                  verdictLabel="RENT RECYCLED"
                  verdictTone="red"
                  footerCaption="Two real economies prove both halves: state lease capture (Singapore) and unconditional resident dividends (Alaska)."
                  startFrame={-8}
                  stampFrame={10}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={65}>
            <SafeKicker label="NOBEL LAUREATE WILLIAM VICKREY (1961) · SECOND-PRICE SEALED AUCTION" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 232, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96 }}>
                PAIR HENRY GEORGE'S LAND RENT WITH WILLIAM VICKREY'S 1961 SECOND-PRICE AUCTION.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Highest bidder wins the lease and pays the second-highest bid — truthful preferences win!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 224 }}>
              <HeroMetricCard tag="1996 NOBEL PRIZE" sub="Plus Posner & Weyl periodic lease renewal!" accent="red" width={470}>
                VICKREY
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep18/house_key_cutout.png"
              tag="SECOND-PRICE LEASE"
              caption="Truthful sealed bid wins — pays 2nd-highest bid"
              width={470}
            />
            <SourceBadge dark tag="JOURNAL OF FINANCE" text="VICKREY (1961) · POSNER & WEYL (2018) RADICAL MARKETS" left={88} bottom={64} />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_03_turquoise_cove.mp4"
            mode="fullbleed"
            kicker="PERIODIC LEASE RENEWAL · ZERO PERMANENT DYNASTIC LOCK-IN"
          />
          <div style={{ position: "absolute", right: 88, top: 242, zIndex: 32 }}>
            <HeroMetricCard tag="LEASE HORIZON" sub="1-, 5-, or 10-year transparent lease terms!" accent="light" width={470}>
              OPEN BID
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="No family hoards a beachfront villa forever at zero cost!" left={88} bottom={118} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={66}>
            <SafeKicker label="THE THREE-PILLAR MECHANISM SYNTHESIS" tone="ink" />
            <ThermalReceipt
              header="POST-PAYCHECK DESIGN STACK"
              subHeader="THREE FORMAL PILLARS"
              items={[
                { label: "1879 Henry George", price: "100% RENT" },
                { label: "1961 William Vickrey", price: "2ND-PRICE" },
                { label: "2018 Posner & Weyl", price: "LEASE BID" },
                { label: "AI Era Paycheck Needed?", price: "ZERO ($0)" },
              ]}
              circleIndex={0}
              circleStartFrame={8}
              printStartFrame={-45}
              x={108}
              y={198}
              width={560}
              rotationDeg={-1.3}
            />
            <div style={{ position: "absolute", right: 88, top: 256 }}>
              <HeroMetricCard tag="HUMAN WAGES NEEDED" sub="Works even when jobs pay $0.00!" accent="ink" width={490}>
                $0 WAGE
              </HeroMetricCard>
            </div>
            <SourceBadge tag="MECHANISM STACK" text="DECOUPLES PRICE DISCOVERY FROM HUMAN LABOR WAGES" left={108} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: vickrey_and_harberger_credits (847..2020) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_06_solar_array.mp4"
            mode="fullbleed"
            kicker="STEP 1 · EQUAL ANNUAL CITIZEN COMPUTE & COMMONS DIVIDEND"
          />
          <div style={{ position: "absolute", right: 88, top: 240, zIndex: 32 }}>
            <HeroMetricCard tag="EVERY ADULT WALLET" sub="Starts each year with equal commons credits!" accent="red" width={480}>
              100% EQUAL
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Wages hit zero — yet every citizen receives an equal annual credit dividend!" left={88} bottom={118} fontSize={40} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={67}>
            <SafeKicker label="WHAT COSTS NEAR ZERO CREDITS vs. WHAT TRIGGERS AN AUCTION" tone="ink" />
            <PnLStatement
              filingTag="TRACK 3  ·  CITIZEN WALLET BUDGET"
              title="POST-ABUNDANCE HOUSEHOLD CREDIT LEDGER"
              period="ELASTIC GOODS (~0 CREDITS) vs. POSITIONAL LEASES"
              x={88}
              y={200}
              width={1090}
              rows={[
                { label: "Robot-Grown Groceries & Preventive Healthcare", value: "~0.0 CREDITS" },
                { label: "Solar Power, Compute & Prefab Austin/Denver Home", value: "~0.5 CREDITS" },
                { label: "Malibu Carbon Beach 12-Month Oceanfront Lease", value: "OPEN AUCTION", highlightRed: true },
                { label: "Where 100% of That Lease Payment Flows", value: "2,999 WALLETS", isTotal: true },
              ]}
              circleRowIndex={2}
              circleStartFrame={8}
            />
            <div style={{ position: "absolute", right: 88, top: 258 }}>
              <HeroMetricCard tag="EVERYDAY LIVING" sub="Abundant goods barely touch your wallet!" accent="light" width={470}>
                ~FREE
              </HeroMetricCard>
            </div>
            <SourceBadge tag="MARGINAL COST PRICING" text="COMPETITIVE AUTOMATION DRIVES NON-POSITIONAL GOODS NEAR ZERO" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={68}>
              <SafeKicker label="THE CLOSED-LOOP CITIZEN DIVIDEND FLYWHEEL" tone="red" />
              <MarkerFlowDiagram
                title="How Positional Lease Bids Pay Everyone Who Stepped Aside"
                subtitle="GEORGE (1879) + VICKREY (1961) CLOSED COMMONS RECYCLE LOOP"
                layout="loop"
                nodes={[
                  { id: "div", label: "EQUAL DIVIDEND", sub: "All 3,000 Adults" },
                  { id: "bid", label: "SURFER BIDS", sub: "Vickrey Lease Auction", isRed: true },
                  { id: "lot", label: "1 MALIBU DECK", sub: "Highest-Value Match" },
                  { id: "pay", label: "2,999 PAID BACK", sub: "100% Rent Recycled", isRed: true },
                ]}
                edges={[
                  { from: "div", to: "bid", label: "ANNUAL CREDITS" },
                  { from: "bid", to: "lot", label: "WINS LEASE", isRed: true },
                  { from: "lot", to: "pay", label: "100% RENT", isRed: true },
                  { from: "pay", to: "div", label: "BOOSTS NEXT YR" },
                ]}
                x={88}
                y={178}
                width={1744}
                height={680}
                startFrame={-14}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <DeskCameraCanvas
          worldWidth={1920}
          worldHeight={1080}
          keyframes={[
            { frame: 0, fx: 945, fy: 540, zoom: 1.01 },
            { frame: S2[3].durationFrames - 8, fx: 975, fy: 540, zoom: 1.03 },
          ]}
        >
          <SafeKicker label="WHY BOTH WINNERS AND NON-WINNERS PREFER THIS WORLD" tone="ink" left={104} />
          <ThermalReceipt
            header="SURFER · WINS MALIBU LEASE"
            subHeader="VOLUNTARY TRADE-OFF"
            items={[
              { label: "Annual Dividend Received", price: "+1,000 CR" },
              { label: "Bids for Malibu Deck", price: "-820 CR" },
              { label: "Skips Courtside & Aspen", price: "GLADLY" },
              { label: "Wait Time Before Surfing", price: "0 DAYS" },
            ]}
            circleIndex={3}
            circleStartFrame={8}
            printStartFrame={-45}
            x={108}
            y={200}
            width={560}
            rotationDeg={-1.3}
          />
          <ThermalReceipt
            header="INLAND FAMILY · DENVER / AUSTIN"
            subHeader="COMPENSATED FOR STEPPING ASIDE"
            items={[
              { label: "Spacious Automated Home", price: "~0 CR" },
              { label: "Share of Coastal Lease Pool", price: "+BONUS CR" },
              { label: "Spends on Ski Trips & Music", price: "UNLOCKED" },
              { label: "Years Wasted in Queue", price: "0 YEARS" },
            ]}
            circleIndex={1}
            circleStartFrame={10}
            printStartFrame={-45}
            x={752}
            y={200}
            width={560}
            rotationDeg={1.2}
          />
          <div style={{ position: "absolute", left: 1364, top: 262 }}>
            <HeroMetricCard tag="DEADWEIGHT BURN" sub="Zero decades lost in line!" accent="red" width={440}>
              <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color="#FFFFFF">
                <span>0 YEARS</span>
              </RedPenWrap>
            </HeroMetricCard>
          </div>
          <SourceBadge tag="ENVY-FREE TEST" text="HAL VARIAN (1974): EQUAL BUDGETS + MARKET CLEARING = ENVY-FREE ALLOCATION" left={108} bottom={66} />
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_10_suburban_roofs.mp4"
            mode="fullbleed"
            kicker="INLAND ABUNDANCE + DIRECT DIVIDEND COMPENSATION"
          />
          <div style={{ position: "absolute", right: 88, top: 240, zIndex: 32 }}>
            <HeroMetricCard tag="2,999 INLAND HOMES" sub="Robot-built comfort + extra luxury credits!" accent="light" width={480}>
              PAID BACK
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Instead of getting shut out for free, non-winners get paid directly!" left={88} bottom={118} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.78} />
          <MotionHold seed={69}>
            <SafeKicker label="THE ENVY-FREE FAIRNESS PROPERTY (HAL VARIAN, 1974)" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 236, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 96, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96 }}>
                NOBODY ENVIED THE SURFER — BECAUSE ANYONE COULD HAVE BID THOSE EXACT SAME CREDITS.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Equal starting credits turn prices from plutocracy into pure preference!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 224 }}>
              <HeroMetricCard tag="STARTING WALLET" sub="100% equal annual citizen endowment!" accent="ink" width={470}>
                1 = 1
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep18/beach_house_cutout.png"
              tag="VARIAN (1974) FAIRNESS"
              caption="Equal starting budget + open clearing = envy-free"
              width={470}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={70}>
            <SafeKicker label="KEY HANDOVER WITHOUT INSIDERS OR 21-YEAR WAITS" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep18/house_key_cutout.png"
              backgroundWord="FAIR BID"
              backgroundWordColor={NBE_COLORS.red}
              x={88}
              y={178}
              width={1060}
              height={736}
              cutoutWidth={480}
            />
            <div style={{ position: "absolute", right: 88, top: 260 }}>
              <HeroMetricCard tag="COMMITTEE LOBBYING" sub="Zero favors needed to win a lease!" accent="ink" width={480}>
                0 FAVORS
              </HeroMetricCard>
            </div>
            <SourceBadge tag="OPEN AUCTION" text="TRANSPARENT CLEARING PRICE · ZERO BUREAUCRATIC GATEKEEPERS" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_07_california_sand.mp4"
            mode="fullbleed"
            kicker="DO ANY REAL GOVERNMENTS ALREADY RUN HALVES OF THIS LEDGER?"
          />
          <div style={{ position: "absolute", right: 88, top: 242, zIndex: 32 }}>
            <HeroMetricCard tag="REAL-WORLD PROOF" sub="Two jurisdictions prove it at national scale!" accent="red" width={480}>
              2 PROOFS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Singapore and Alaska already run the two halves of this exact machine!" left={88} bottom={118} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={71}>
            <SafeKicker label="EMPIRICAL PROOF #1 & #2 · SINGAPORE + ALASKA" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 244, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 84, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.98 }}>
                HALF 1: SINGAPORE AUCTIONS 99-YEAR LEASES ON ~90% STATE LAND.
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: NBE_COLORS.red, backgroundColor: "#FFFFFF", display: "inline-block", padding: "6px 20px", marginTop: 18 }}>
                HALF 2: ALASKA'S $91.9B CITIZEN FUND.
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep18/house_key_cutout.png"
              tag="TWO SOVEREIGN PROOFS"
              caption="99-yr public land leases + unconditional dividends"
              width={470}
            />
            <SourceBadge dark tag="EMPIRICAL BASELINE" text="SOCK-YONG PHANG (SMU) · ALASKA PERMANENT FUND CORP. FY2026 REPORT" left={88} bottom={64} />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: singapore_and_alaska_proof (2020..3130) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_15_skyline_towers.mp4"
            mode="fullbleed"
            kicker="SINGAPORE · GEORGIST LAND VALUE CAPTURE AT CITY-STATE SCALE"
          />
          <div style={{ position: "absolute", right: 88, top: 240, zIndex: 32 }}>
            <HeroMetricCard tag="STATE LAND SHARE" sub="99-year leases fund public housing & transit!" accent="light" width={480}>
              <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color={NBE_COLORS.red}>
                <span>~90% LAND</span>
              </RedPenWrap>
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Singapore captures prime land rent and delivers 88.9% homeownership!" left={88} bottom={118} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={72}>
            <SafeKicker label="SOCK-YONG PHANG (SINGAPORE MANAGEMENT UNIVERSITY) · LAND CAPTURE AUDIT" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="SOCK-YONG PHANG (SMU) · HOUSING FINANCE SYSTEMS & GEORGIST LAND VALUE CAPTURE"
              filingMeta="SINGAPORE LAND ACQUISITION ACT, STATE LEASES & HDB HOMEOWNERSHIP"
              excerptLines={[
                { text: "Singapore expanded public land ownership from 44% in 1960 to roughly 90% of national territory." },
                {
                  text: "Prime commercial and waterfront sites are auctioned on 99-year leases rather than gifted forever.",
                  highlightPhrase: "auctioned on 99-year leases",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Recycled land revenues help finance infrastructure and housing with an 88.9% resident ownership rate.",
                  highlightPhrase: "88.9% resident ownership rate",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="High market efficiency + broad public housing surplus!"
              startFrame={0}
              x={88}
              y={192}
              width={1180}
            />
            <div style={{ position: "absolute", right: 88, top: 264 }}>
              <HeroMetricCard tag="RESIDENT OWNERSHIP" sub="Singapore Dept. of Statistics!" accent="red" width={460}>
                88.9%
              </HeroMetricCard>
            </div>
            <SourceBadge tag="SINGSTAT & SMU" text="SINGAPORE DEPT. OF STATISTICS · S.-Y. PHANG LAND CAPTURE STUDIES" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={73}>
              <SafeKicker label="EMPIRICAL BENCHMARKS · SINGAPORE LAND CAPTURE & ALASKA DIVIDEND FUND" tone="red" />
              <MarkerChart
                title="Real-World Commons Lease & Citizen Dividend Pillars"
                subtitle="SINGAPORE LAND & HDB STATS (%) vs. ALASKA PERMANENT FUND ($B · FY2026)"
                data={[
                  { label: "SG State Land", value: 90.0, displayValue: "90.0%" },
                  { label: "SG Homeowner", value: 88.9, displayValue: "88.9%" },
                  { label: "Alaska Fund", value: 91.9, displayValue: "$91.9B", isRed: true },
                ]}
                x={88}
                y={186}
                width={1140}
                height={650}
                startFrame={-28}
              />
              <div style={{ position: "absolute", right: 88, top: 262 }}>
                <HeroMetricCard tag="OCT 2026 ALASKA PFD" sub="Unconditional annual check per resident!" accent="ink" width={470}>
                  $1,200
                </HeroMetricCard>
              </div>
              <SourceBadge tag="APFC FY2026 REPORT" text="ALASKA PERMANENT FUND CORPORATION · $91.9B TOTAL FUND VALUE (JUNE 30, 2026)" left={88} bottom={64} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={74}>
            <SafeKicker label="ALASKA PERMANENT FUND CORPORATION · JUNE 30, 2026 ANNUAL REPORT" tone="ink" />
            <PnLStatement
              filingTag="APFC FY2026  ·  AUDITED REPORT"
              title="ALASKA PERMANENT FUND · CITIZEN DIVIDEND ENGINE"
              period="FISCAL YEAR ENDED JUNE 30, 2026 (APFC ANNUAL REPORT)"
              x={88}
              y={200}
              width={1090}
              rows={[
                { label: "Constitutional Origin (1976 Voter Amendment)", value: "FIXED RESOURCE RENTS" },
                { label: "Audited Total Fund Value (June 30, 2026)", value: "$91.9B", highlightRed: true },
                { label: "Cumulative Dividends Paid Since 1982", value: "$30B+ PAID" },
                { label: "2026 Permanent Fund Dividend per Resident", value: "$1,200 / YR", isTotal: true },
              ]}
              circleRowIndex={1}
              circleStartFrame={8}
            />
            <ForensicStamp
              topLabel="APFC FY2026 ANNUAL REPORT"
              text="PROVEN AT SCALE"
              subLabel="44 YEARS OF CITIZEN DIVIDENDS"
              x={1320}
              y={326}
              width={500}
              startFrame={6}
              rotationDeg={-3.5}
            />
            <SourceBadge tag="PRIMARY REPORT" text="ALASKA PERMANENT FUND CORPORATION (APFC.ORG) · FY2026 ANNUAL REPORT" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_16_canyon_cliffs.mp4"
            mode="fullbleed"
            kicker="FIXED NATURAL ENDOWMENT → PERMANENT CITIZEN DIVIDEND"
          />
          <div style={{ position: "absolute", right: 88, top: 240, zIndex: 32 }}>
            <HeroMetricCard tag="44 STRAIGHT YEARS" sub="Every adult & child receives an equal share!" accent="red" width={480}>
              SINCE 1982
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Fixed natural wealth leased transparently — paid back equally to every citizen!" left={88} bottom={118} fontSize={40} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={75}>
            <SafeKicker label="SINGAPORE'S 90% PUBLIC LAND LEASEHOLD SHARE (S.-Y. PHANG)" tone="ink" />
            <MarkerDonutChart
              title="Singapore National Land Ownership Mix"
              subtitle="99-YEAR PUBLIC LEASEHOLD AUCTIONS vs. LEGACY FREEHOLD"
              slices={[
                { label: "Public Leasehold", value: 90, displayValue: "90%", isRed: true },
                { label: "Freehold", value: 10, displayValue: "10%" },
              ]}
              centerLabel="90%"
              centerSub="STATE LAND"
              x={88}
              y={180}
              width={960}
              height={680}
              startFrame={-24}
            />
            <div style={{ position: "absolute", right: 88, top: 256 }}>
              <HeroMetricCard tag="THE RESULT" sub="Abundance inland + fair bidding on the coast!" accent="ink" width={490}>
                ZERO QUEUE
              </HeroMetricCard>
            </div>
            <SourceBadge tag="SYNTHESIS" text="GEORGE (1879) + VICKREY (1961) + SINGAPORE + ALASKA PERMANENT FUND" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_17_key_handover.mp4"
            mode="fullbleed"
            kicker="FINAL CHAPTER NEXT · SCORE ALL 4 WORLDS & REDEFINE MONEY"
          />
          <div style={{ position: "absolute", right: 88, top: 242, zIndex: 32 }}>
            <HeroMetricCard tag="FINAL VERDICT" sub="What money actually is when jobs vanish!" accent="light" width={480}>
              4 WORLDS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Now put all four post-abundance worlds side-by-side on one final scoreboard!" left={88} bottom={118} fontSize={40} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={76}>
            <SafeKicker label="CHAPTER 07 NEXT · WHAT MONEY ACTUALLY IS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 248, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.08 }}>
                {"Money was never just a factory wage stub — it's society's "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>decentralized priority protocol.</span>
                </RedPenWrap>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep18/beach_house_cutout.png"
              tag="CHAPTER 07 VERDICT"
              caption="All four post-abundance worlds scored side by side"
              width={470}
            />
            <SourceBadge dark tag="FINAL VERDICT" text="FOUR POST-ABUNDANCE WORLDS SCORED ON ONE FORENSIC BOARD" left={88} bottom={64} />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
