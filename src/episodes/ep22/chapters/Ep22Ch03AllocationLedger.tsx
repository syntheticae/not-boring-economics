import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { WaitlistAllocationLedger } from "../../../components/nbe/WaitlistAllocationLedger";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep22Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp22Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp22Chapter("ch03");
const B1 = getBeat(CH03, "no_real_waitlist"); // 0..643 (643f)
const B2 = getBeat(CH03, "wosg_margin_audit"); // 643..1244 (601f)
const B3 = getBeat(CH03, "waitlist_allocation_ledger"); // 1244..1891 (647f)
const B4 = getBeat(CH03, "hermes_court_ruling"); // 1891..2697 (806f)

const S1 = sliceSubShots(B1, 132); // 5 shots: [129, 129, 129, 128, 128]
const S2 = sliceSubShots(B2, 125); // 5 shots: [121, 120, 120, 120, 120]
const S3 = sliceSubShots(B3, 132); // 5 shots: [130, 130, 129, 129, 129]
const S4 = sliceSubShots(B4, 138); // 6 shots: [135, 135, 134, 134, 134, 134]

/**
 * 8 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](129, broll_01_watch_green) + S1[3](128, broll_04_cash_fan)
 * + S2[0](121, broll_13_boardroom_charts) + S2[3](120, broll_05_cash_count)
 * + S3[0](130, broll_08_diamond_rings) + S3[3](129, broll_09_gold_rings)
 * + S4[0](135, broll_10_legal_gavel) + S4[4](134, broll_06_phone_browse) = 1026f (38.0% of 2697f).
 */
export const brollDurationFrames = 1026;

export const Ep22Ch03AllocationLedger: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[5].startFrame + 8, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 16, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: no_real_waitlist (0..643) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_01_watch_green.mp4"
          mode="fullbleed"
          kicker="CHAPTER 03 · BUSTING THE QUEUE MYTH"
          badgeText="NO NUMBERED TICKET"
          badgeSub="Writing your name on an interest card is NOT a first-come, first-served line."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/queue_dispenser_cutout.png"
            label="NO GENEVA QUEUE"
            sublabel="Dealers pick buyers!"
            position="top-right"
            startFrame={10}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={302}>
            <SafeKicker label="THE RETAIL REALITY · WHO ACTUALLY OWNS THE STORE?" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1030 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                There Is{" "}
                <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>No Ticket</span>
                </RedPenWrap>{" "}
                Machine Ticking Down in Geneva.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                Nobody calls you simply because your turn arrived on a chronological list!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="GLOBAL RETAIL NETWORK" sub="90%+ run by independent dealers" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color="#FFFFFF">
                  <span>~1,360</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/queue_dispenser_cutout.png"
              tag="DEALER DISCRETION"
              caption="Authorized dealers decide individually which client earns each incoming steel watch."
              left={88}
              bottom={132}
              width={670}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={303}>
            <SafeKicker label="DISTRIBUTION CONTROL · GLOBAL DOORS" tone="ink" />
            <MarkerSplitBar
              title="Who Operates Rolex's ~1,360 Global Boutiques?"
              subtitle="INDEPENDENT THIRD-PARTY AUTHORIZED DEALERS DOMINATE STOREFRONT ACCESS"
              segments={[
                { label: "Independent Authorized Dealers (90%+)", value: 91, displayValue: "90%+", isRed: true },
                { label: "Direct Owned (Bucherer)", value: 9, displayValue: "<10%" },
              ]}
              x={88}
              y={236}
              width={1744}
              height={380}
              startFrame={-28}
            />
            <SourceBadge tag="MORGAN STANLEY" text="Global Rolex Distribution Audit (~1,360 Points of Sale)" left={88} bottom={84} />
            <ContrastPenTag text="Step onto the store's side of the marble counter!" right={88} bottom={84} fontSize={36} tone="ink" startFrame={8} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_04_cash_fan.mp4"
          mode="fullbleed"
          kicker="THE MARBLE COUNTER ECONOMICS"
          badgeText="INDEPENDENT BUSINESS"
          badgeSub="Authorized dealers pay flagship rent, armored security, and showroom salaries."
        >
          <BrollRedMarkerSpotNBE
            x={940}
            y={310}
            width={450}
            height={165}
            label="Let's audit a public dealer!"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={305}>
            <SafeKicker label="PUBLIC FILING AUDIT · LSE: WOSG" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Open the Books of{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Watches</span>
                </RedPenWrap>{" "}
                of Switzerland Group.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Largest publicly traded luxury watch retailer across the UK and America!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="WOSG FY26 REVENUE" sub="Public audited accounts (May 2026)" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>£1.83B</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="LSE: WOSG FY26"
              caption="Primary statutory accounts expose exactly how thin standalone watch retail profit is."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: wosg_margin_audit (643..1244) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep22/broll/broll_13_boardroom_charts.mp4"
            mode="fullbleed"
            kicker="WOSG PLC · FY26 PUBLIC INCOME STATEMENT"
            badgeText="35.6% → 8.5%"
            badgeSub="After flagship marble leases and security, operating profit drops near 8.5%."
          >
            <BrollFloatingStatChartNBE
              title="WOSG FY26 MARGIN SQUEEZE"
              unitLabel="% OF £1.83B"
              bars={[
                { label: "Gross Margin", value: 35.6, displayValue: "35.6%" },
                { label: "Operating Profit", value: 8.5, displayValue: "~8.5%", isRed: true },
              ]}
              position="top-right"
              tone="paper"
              startFrame={8}
              durationFrames={100}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={312}>
            <SafeKicker label="AUDITED RETAIL RECEIPT · LSE: WOSG FY26" tone="ink" />
            <PnLStatement
              filingTag="WATCHES OF SWITZERLAND GROUP PLC · FY26 RESULTS"
              title="Every £100 of Luxury Watch Showroom Revenue"
              period="53 WEEKS ENDED MAY 3, 2026 (£1.83B TOTAL)"
              unitNote="(GBP in millions)"
              rows={[
                { label: "Total Luxury Revenue (Watches + Jewelry)", value: "£1,830M", pct: "100.0%" },
                { label: "Cost of Watch Inventory Paid to Brands", value: "(£1,178M)", pct: "64.4%" },
                { label: "Gross Margin Retained by Retailer", value: "£652M", pct: "35.6%" },
                { label: "Flagship Leases, Security & Trained Staff", value: "(£497M)", pct: "27.1%" },
                { label: "Operating Profit Left Behind", value: "~£155M", pct: "~8.5%", highlightRed: true, isTotal: true },
              ]}
              circleRowIndex={4}
              circleStartFrame={12}
              startFrame={-24}
              x={88}
              y={204}
              width={1150}
              footnote="Source: Watches of Switzerland Group FY26 Results Statement (May 2026); pre-tax profit £133.5M."
            />
            <CutoutSpecimenStrip
              src="media/ep22/steel_watch_cutout.png"
              tag="RAZOR-THIN NET"
              caption="Barely ~8.5% operating margin forces dealers to protect every scarce steel watch."
              right={88}
              bottom={116}
              width={520}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={313}>
            <SafeKicker label="PUT YOURSELF IN THE MANAGER'S SHOES" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1030 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.04 }}>
                A Steel Daytona Lands in Your{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Back Safe</span>
                </RedPenWrap>{" "}
                This Morning.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                It carries thousands of dollars in instant resale profit the second it leaves the shop!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="STORE OPERATING NET" sub="Before selling jewelry or gold" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>~8.5%</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="FREE WINDFALL RISK"
              caption="Sell it to a walk-in stranger and they can flip it online before dinner and never return."
              left={88}
              bottom={132}
              width={670}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_05_cash_count.mp4"
          mode="fullbleed"
          kicker="FLIPPER ARBITRAGE · DEALER DILEMMA"
          badgeText="GIFTING A WINDFALL"
          badgeSub="Handing a scarce steel watch to a stranger transfers thousands in instant spread."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={315}>
            <SafeKicker label="THE DEALER'S ECONOMIC CHOICE" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1030 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
                Sell to a Walk-In Stranger — Or{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Reward</span>
                </RedPenWrap>{" "}
                a Repeat Buyer?
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.red, marginTop: 24 }}>
                Watch how a scarce steel watch gets converted into a purchase-history filter!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="INSTANT RESALE SPREAD" sub="Gifted away if sold to a flipper" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>+$13K</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep22/steel_watch_cutout.png"
              tag="DEALER LOGIC"
              caption="Next: inspect the exact 4-tier spend ladder behind every locked showroom case."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: waitlist_allocation_ledger (1244..1891) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_08_diamond_rings.mp4"
          mode="fullbleed"
          kicker="PURCHASE-HISTORY BUNDLING · HIGH-MARGIN ITEMS"
          badgeText="DIAMOND JEWELRY FIRST"
          badgeSub="Repeat clients who buy jewelry or gold watches subsidize those flagship leases."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep22/watch_box_cutout.png"
            label="VIP SPEND LADDER"
            sublabel="Unlocks the back safe!"
            position="top-right"
            startFrame={10}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={322}>
              <SafeKicker label="SCOPED FORENSIC EXHIBIT · SPEND-FILTER MECHANICS" tone="ink" />
              <div style={{ position: "absolute", left: 88, top: 184 }}>
                <WaitlistAllocationLedger width={1744} startFrame={-12} stampFrame={18} />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={323}>
            <SafeKicker label="THE HIDDEN CROSS-SUBSIDY" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Scarce Steel Watches{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Clear</span>
                </RedPenWrap>{" "}
                the Entire Showroom Case.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Diamond rings, slow-moving dress pieces, and solid gold watches move first!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="CLIENT PRIORITY" sub="Reward loyal multi-category buyers" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>REPEAT</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep22/steel_watch_cutout.png"
              tag="BUNDLING INCENTIVE"
              caption="Instead of one flat 35.6% watch sale, one steel icon pulls high-margin jewelry along with it."
              left={88}
              bottom={132}
              width={680}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_09_gold_rings.mp4"
          mode="fullbleed"
          kicker="SLOW-MOVING INVENTORY · GOLD & DRESS PIECES"
          badgeText="CLEARS DISPLAY CASES"
          badgeSub="Many solid-gold watches trade below retail pre-owned — bundling moves them."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={325}>
            <SafeKicker label="THE ANTITRUST QUESTION · IS THIS LEGAL?" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/gavel_cutout.png"
              cutoutWidth={460}
              rotationDeg={-4}
              noteColor="#FFFFFF"
              arrowColor={NBE_COLORS.red}
              callouts={[
                { fromX: 430, fromY: 310, toX: 690, toY: 380, label: "Illegal antitrust tying?", noteX: 80, noteY: 230, startFrame: 6 },
                { fromX: 1260, fromY: 310, toX: 1020, toY: 410, label: "Tested in federal court (2024–25)!", noteX: 1180, noteY: 225, startFrame: 16 },
              ]}
              startFrame={4}
            />
            <SourceBadge tag="ANTITRUST TEST" text="Cavalleri v. Hermès International (N.D. Cal.)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: hermes_court_ruling (1891..2697) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep22/broll/broll_10_legal_gavel.mp4"
            mode="fullbleed"
            kicker="FEDERAL COURT BENCHMARK · MARCH 2024 – SEPT 2025"
            badgeText="CAVALLERI V. HERMÈS"
            badgeSub="Shoppers tested the exact luxury purchase-history tying theory over Birkin bags."
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/gavel_cutout.png"
              label="DISMISSED · SEPT '25"
              sublabel="Appeal in 9th Circuit!"
              position="top-right"
              startFrame={10}
              durationFrames={112}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={332}>
            <SafeKicker label="PRIMARY FEDERAL COURT RULING · N.D. CAL." tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="U.S. DISTRICT COURT · NORTHERN DISTRICT OF CALIFORNIA"
              filingMeta="CAVALLERI V. HERMÈS (3:24-CV-01707) · JUDGE JAMES DONATO · SEPT 17, 2025"
              excerptLines={[
                {
                  text: "Antitrust tying claims dismissed WITH PREJUDICE — plaintiffs failed to",
                  highlightPhrase: "dismissed WITH PREJUDICE",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "show injury to market-wide competition. Favoring loyal repeat buyers",
                  highlightPhrase: "Favoring loyal repeat buyers",
                  highlightColor: "red",
                  highlightFrame: 18,
                },
                {
                  text: "of a scarce luxury icon is not automatically illegal (9th Cir. appeal pending).",
                },
              ]}
              marginNote="Legal green light for luxury sorting!"
              x={140}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="N.D. CAL. 2025" text="Holland & Knight Antitrust Review · Appeal No. 25-6587" left={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={333}>
            <SafeKicker label="LEGAL VERDICT · MARKET REALITY" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1030 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                The Waitlist Isn&apos;t{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Broken.</span>
                </RedPenWrap>{" "}
                It&apos;s Working as Built.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                For authorized dealers, scarcity is a built-in customer-sorting filter!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="COURT OUTCOME (2025)" sub="Tying claims dismissed · appealed" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>CLEARED</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/gavel_cutout.png"
              tag="9TH CIRCUIT APPEAL"
              caption="Even while plaintiffs appealed, retailers gained a clear legal benchmark for VIP allocation."
              left={88}
              bottom={132}
              width={670}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={334}>
            <SafeKicker label="THE DEALER SORTING SYSTEM · SUMMARY" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 184 }}>
              <WaitlistAllocationLedger
                width={1744}
                startFrame={-28}
                stampFrame={10}
                stampLabel="LEGAL SORTING FILTER"
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_06_phone_browse.mp4"
          mode="fullbleed"
          kicker="BUT WAIT... WHY CAN'T RIVALS COPY THIS?"
          badgeText="NEXT PUZZLE"
          badgeSub="If scarcity works so well, why do Omega, Cartier, and Breitling sell walk-ins?"
        >
          <ContrastPenTag
            text="Follow the ownership chart back to Geneva..."
            left={88}
            bottom={84}
            fontSize={42}
            tone="red"
            startFrame={10}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[5].startFrame} durationInFrames={S4[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={336}>
            <SafeKicker label="CHAPTER 03 VERDICT" tone="ink" />
            <ForensicStamp
              topLabel="AUTHORIZED DEALER ECONOMICS"
              text="SORTING FILTER"
              subLabel="8.5% MARGIN · VIP ALLOCATION · COURT CLEARED"
              x={520}
              y={320}
              width={880}
              rotationDeg={-3}
              startFrame={8}
            />
            <SourceBadge tag="CHAPTER 04 NEXT" text="The Private Swiss Charity That Owns 100% of Rolex" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
