import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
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
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep15Ui";
import { buildBeatSfx, getBeat, getEp15Chapter, sliceSubShots } from "./chapterHelpers";

const CH06 = getEp15Chapter("ch06");
const B1 = getBeat(CH06, "appeal_state_spread"); // 0..874 (874f)
const B2 = getBeat(CH06, "commission_seigniorage"); // 874..1762 (888f)
const B3 = getBeat(CH06, "incentive_collision"); // 1762..2675 (913f)

const S1 = sliceSubShots(B1, 145); // 7 shots: [125, 125, 125, 125, 125, 125, 124]
const S2 = sliceSubShots(B2, 145); // 7 shots: [127, 127, 127, 127, 127, 127, 126]
const S3 = sliceSubShots(B3, 145); // 7 shots: [131, 131, 131, 130, 130, 130, 130]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](125, broll_02_boiling_noodles) + S1[4](125, broll_12_one_dollar_macro)
 * + S2[0](127, broll_13_hundred_bills_pile) + S2[4](127, broll_15_freight_trucks_dock)
 * + S3[0](131, broll_06_cafeteria_trays) + S3[4](130, broll_17_office_ledger_desk)
 * Total = 765f (28.6% of 2675f).
 */
export const brollDurationFrames = 765;

export const Ep15Ch06The46StateMarkupAudit: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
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
          { startFrame: 858, endFrame: 874, fadeFrames: 5 },
          { startFrame: 1746, endFrame: 1762, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: appeal_state_spread (0..874) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_02_boiling_noodles.mp4"
            mode="fullbleed"
            kicker="CHAPTER 06 · THE APPEAL'S 46-STATE COMMISSARY AUDIT (APR 2024)"
            markerNote="9 months auditing official prison canteen price sheets across 46 states."
          />
          <ContrastPenTag text="One identical 3-oz Maruchan ramen packet — wildly different prices!" left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={601}>
            <SafeKicker label="THE APPEAL 46-STATE DATABASE · IDENTICAL 3 OZ RAMEN PACK" tone="red" left={88} top={112} />
            <MarkerChart
              title="Price of One Single Ramen Packet Across Public Commissary Lists"
              subtitle="THE APPEAL (APRIL 2024) + BOP TRUFACS + TEXAS TDCJ OFFICIAL SCHEDULES"
              data={[
                { label: "Target Outside", value: 0.35, displayValue: "$0.35" },
                { label: "Texas TDCJ", value: 0.35, displayValue: "$0.35" },
                { label: "BOP Big Sandy", value: 0.5, displayValue: "$0.50" },
                { label: "Missouri DOC", value: 0.57, displayValue: "$0.57" },
                { label: "Florida DOC", value: 1.06, displayValue: "$1.06", isRed: true },
              ]}
              x={140}
              y={192}
              width={1580}
              height={690}
              startFrame={-28}
            />
            <SourceBadge tag="LOCKED IN, PRICED OUT (2024)" text="Florida's $1.06 price is 3.03x Target's $0.35 retail shelf price" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={602}>
              <SafeKicker label="SIDE-BY-SIDE OFFICIAL COMMISSARY STICKERS" tone="ink" left={88} top={112} />
              <ThermalReceipt
                header="3.0 OZ RAMEN AUDIT"
                subHeader="PUBLIC PRICE LISTS ACROSS JURISDICTIONS"
                items={[
                  { label: "Target Retail Store (Outside)", price: "$0.35" },
                  { label: "Federal BOP FCI Englewood", price: "$0.30" },
                  { label: "Missouri State Commissary", price: "$0.57" },
                  { label: "Florida State Commissary", price: "$1.06!" },
                ]}
                circleIndex={3}
                circleStartFrame={8}
                printStartFrame={-45}
                footer="MORE THAN TRIPLE OUTSIDE RETAIL INSIDE A $0.00/HR REGULAR-WAGE STATE"
                x={520}
                y={184}
                width={880}
                rotationDeg={-0.7}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={603}>
            <SafeKicker label="FLORIDA DEPARTMENT OF CORRECTIONS STICKER" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 236, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)", marginBottom: 44 }}>
                $0.35 OUTSIDE RETAIL → FLORIDA CANTEEN WINDOW
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 126, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginBottom: 44 }}>
                <RedPenWrap mode="circle" startFrame={10} padX={18} padY={12} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>$1.06</span>
                </RedPenWrap>{" "}
                (3.0×)
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: NBE_COLORS.paper }}>
                Triple the price — inside a state where regular inmate jobs pay $0.00/hr!
              </div>
            </div>
            <ForensicStamp
              topLabel="46-STATE AUDIT"
              text="+203% MARKUP"
              subLabel="Across items, markups hit up to 5x"
              x={1250}
              y={320}
              width={560}
              startFrame={8}
              rotationDeg={-2.8}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep15/broll/broll_12_one_dollar_macro.mp4"
          mode="fullbleed"
          kicker="FEDERAL BOP vs. OUTSOURCED STATE CANTEENS · THE SPREAD"
        >
          <div style={{ position: "absolute", left: 88, top: 244, zIndex: 30 }}>
            <HeroMetricCard tag="NATIONAL RAMEN RANGE" sub="30¢ at FCI Englewood vs $1.06 in FL" accent="red" width={500}>
              353% SWING
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Even within the same state, prices jump down the highway!" left={88} bottom={96} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={605}>
            <SafeKicker label="PRIMARY INVESTIGATIVE RECORD · THE APPEAL (APRIL 17, 2024)" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="WEILL-GREENBERG & COREY · 'LOCKED IN, PRICED OUT' (THE APPEAL)"
              filingMeta="46-STATE PUBLIC RECORDS COMMISSARY DATABASE · APRIL 2024"
              excerptLines={[
                {
                  text: "A single packet of Maruchan ramen (~$0.35 at Target) cost $0.57 in Missouri and $1.06 in Florida.",
                  highlightPhrase: "$0.57 in Missouri and $1.06 in Florida",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "Even within Arkansas, identical chicken ramen cost $0.29 at one prison and $0.49 at another.",
                  highlightPhrase: "$0.29 at one prison and $0.49 at another",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "Private commissary contractors pay states percentage kickbacks known as site commissions.",
                  highlightPhrase: "percentage kickbacks known as site commissions",
                  highlightColor: "red",
                  highlightFrame: 20,
                },
              ]}
              marginNote="Vendors win monopoly contracts not by offering inmates low prices — but by offering states high commissions."
              x={210}
              y={210}
              width={1500}
              rotationDeg={0.3}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={606}>
            <SafeKicker label="FOLLOW THE VENDOR CONTRACT BIDS" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                HOW PRIVATE VENDORS WIN EXCLUSIVE STATE MONOPOLIES
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                SITE COMMISSIONS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 43, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Legal percentage kickbacks paid to state prison agencies →
              </div>
            </div>
            <ForensicStamp
              topLabel="FLORIDA CONTRACT"
              text="$175M · 5 YEARS"
              subLabel="35.6% state commission slice"
              x={1250}
              y={322}
              width={560}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: commission_seigniorage (874..1762) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_13_hundred_bills_pile.mp4"
            mode="fullbleed"
            kicker="ARKANSAS SAME-STATE SWING: 29¢ vs. 49¢"
          />
          <ContrastPenTag text="Zero retail competition → vendors price to cover state kickbacks!" left={88} bottom={124} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={611}>
            <SafeKicker label="FLORIDA'S 5-YEAR, $175M KEEFE GROUP CONTRACT" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="5-YEAR FLORIDA KEEFE CONTRACT"
              leftValue={175}
              leftPrefix="$"
              leftSuffix="M"
              leftDecimals={0}
              leftSub="Exclusive monopoly canteen contract audited by The Appeal (2024)"
              unitCount={50}
              unitShape="ticket"
              rightEyebrow="STATE SITE COMMISSION"
              rightStat="35.6% CUT"
              rightSub="Paid to Florida DOC from marked-up inmate & family purchases"
              rightCutoutSrc="media/ep15/ramen_pack_cutout.png"
              startFrame={-12}
              slamFrame={16}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={612}>
              <SafeKicker label="INSIDE FLORIDA'S $1.06 RAMEN CHECKOUT SPLIT" tone="ink" left={88} top={112} />
              <MarkerSplitBar
                title="Florida Commissary Revenue Split Under Keefe Group Contract"
                subtitle="THE APPEAL (2024) · 35.6% STATE SITE COMMISSION ON MARKED-UP CANTEEN SALES"
                segments={[
                  { label: "Florida DOC Site Commission ($0.38)", value: 35.6, displayValue: "35.6% STATE CUT", isRed: true },
                  { label: "Keefe Group Wholesale + Margin ($0.68)", value: 64.4, displayValue: "64.4% VENDOR" },
                ]}
                x={140}
                y={270}
                width={1640}
                height={420}
                startFrame={-28}
              />
              <SourceBadge tag="CONTRACT COMMISSION" text="35.6% of $1.06 = ~38 cents to the state — more than Target's entire 35c retail price!" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={613}>
            <SafeKicker label="MULTI-STATE COMMISSION & DEPOSIT FEE SCHEDULE" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="STATE COMMISSION AUDIT"
              subHeader="THE APPEAL 46-STATE PUBLIC RECORDS REVIEW"
              items={[
                { label: "Florida DOC (Keefe Group)", price: "35.6%" },
                { label: "Kentucky DOC (Union Supply)", price: "16.0%" },
                { label: "Tennessee Online Deposit Fee", price: "$6.00" },
                { label: "Arkansas Same-State Swing", price: "29¢–49¢" },
              ]}
              circleIndex={0}
              circleStartFrame={8}
              printStartFrame={-45}
              footer="FAMILIES PAY BOTH WIRE TRANSFER FEES AND MARKED-UP STICKER PRICES"
              x={520}
              y={184}
              width={880}
              rotationDeg={0.6}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep15/broll/broll_15_freight_trucks_dock.mp4"
          mode="fullbleed"
          kicker="DEPOSIT TOLL · REVERSE COMPETITION IN PUBLIC BIDDING"
        >
          <div style={{ position: "absolute", left: 88, top: 244, zIndex: 30 }}>
            <HeroMetricCard tag="TENNESSEE DEPOSIT FEE" sub="Charged to families per online transfer" accent="ink" width={500}>
              $6.00 / WIRE
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Taxing money on the way in AND at the counter!" left={88} bottom={96} fontSize={40} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={615}>
            <SafeKicker label="MONETARY THEORY TERM · SEIGNIORAGE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 236, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)", marginBottom: 44 }}>
                ISSUING PRICE MINUS PRODUCTION COST OF MONEY
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 118, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginBottom: 44 }}>
                <RedPenWrap mode="underline" startFrame={10} padX={8} padY={12} color={NBE_COLORS.red}>
                  <span>SEIGNIORAGE</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: NBE_COLORS.paper }}>
                When ramen is the yard&apos;s base money, canteen markups tax the currency itself!
              </div>
            </div>
            <ForensicStamp
              topLabel="CURRENCY TAX"
              text="35.6% MINT TOLL"
              subLabel="Split between vendor & state"
              x={1260}
              y={320}
              width={550}
              startFrame={8}
              rotationDeg={-2.8}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={616}>
            <SafeKicker label="STATE COMMISSION COMPARISON" tone="red" left={88} top={112} />
            <MarkerChart
              title="State Site-Commission Take vs. Reform Markup Caps"
              subtitle="THE APPEAL (2024) · KICKBACK CONTRACTS vs. NEW STATE REFORM CEILINGS"
              data={[
                { label: "Michigan Cap", value: 14.0, displayValue: "14.0%" },
                { label: "Kentucky Cut", value: 16.0, displayValue: "16.0%" },
                { label: "California Cap", value: 35.0, displayValue: "35.0%" },
                { label: "Florida Cut", value: 35.6, displayValue: "35.6%", isRed: true },
              ]}
              x={140}
              y={192}
              width={1580}
              height={690}
              startFrame={-28}
            />
            <SourceBadge tag="POLICY CONTRAST" text="Florida takes 35.6% commission while Michigan capped food markups at 14%" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: incentive_collision (1762..2675) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_06_cafeteria_trays.mp4"
            mode="fullbleed"
            kicker="CORPORATE OWNERSHIP OVERLAP · TKC HOLDINGS"
          />
          <ContrastPenTag text="TKC Holdings (H.I.G. Capital): Keefe Group + Trinity Services Group" left={88} bottom={124} fontSize={41} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={621}>
            <SafeKicker label="STRUCTURAL INCENTIVE ARCHITECTURE (TKC HOLDINGS)" tone="red" left={88} top={112} />
            <MarkerFlowDiagram
              title="How Lean Dining Budgets and High-Margin Canteens Reinforce Each Other"
              subtitle="THE APPEAL (2024) · STRUCTURAL INCENTIVE OVERLAP — NO CONSPIRACY REQUIRED"
              layout="loop"
              nodes={[
                { id: "tkc", label: "TKC Holdings", sub: "Owns Trinity + Keefe Group" },
                { id: "dining", label: "Lean Dining Budgets", sub: "Fixed low per-tray contracts" },
                { id: "hunger", label: "Evening Calorie Gap", sub: "Inmates seek warm food", isRed: true },
                { id: "canteen", label: "Monopoly Commissary", sub: "High-margin ramen + state cut", isRed: true },
              ]}
              edges={[
                { from: "tkc", to: "dining", label: "Trinity" },
                { from: "dining", to: "hunger", label: "Small Trays", isRed: true },
                { from: "hunger", to: "canteen", label: "Soup Demand", isRed: true },
                { from: "canteen", to: "tkc", label: "Keefe Sales" },
              ]}
              x={140}
              y={192}
              width={1640}
              height={680}
              startFrame={-28}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={622}>
              <SafeKicker label="FORENSIC EVIDENCE STANDARD · MECHANISM OVER CONSPIRACY" tone="ink" left={88} top={112} />
              <EvidenceHighlightCard
                sourceHeader="FORENSIC DISTINCTION · VERIFIED FACTS vs. UNPROVEN INTENT"
                filingMeta="THE APPEAL (2024) & PRISON POLICY INITIATIVE STRUCTURAL ANALYSIS"
                excerptLines={[
                  {
                    text: "Verified Fact: TKC Holdings (backed by H.I.G. Capital) owns Keefe Group and Trinity Services Group.",
                    highlightPhrase: "owns Keefe Group and Trinity Services Group",
                    highlightColor: "red",
                    highlightFrame: 4,
                  },
                  {
                    text: "Forensic Caution: No audited record proves any vendor intentionally degrades meals to sell ramen.",
                    highlightPhrase: "No audited record proves",
                    highlightColor: "red",
                    highlightFrame: 12,
                  },
                  {
                    text: "Economic Mechanism: Lean fixed-price dining + high-margin canteen monopolies align against full trays.",
                    highlightPhrase: "Lean fixed-price dining + high-margin canteen monopolies",
                    highlightColor: "red",
                    highlightFrame: 20,
                  },
                ]}
                marginNote="In economics, misaligned contract incentives beat backroom conspiracies every single time."
                x={210}
                y={210}
                width={1500}
                rotationDeg={-0.3}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={623}>
            <SafeKicker label="INCENTIVES DRIVE OUTCOMES" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                ZERO BACKROOM PLOT NEEDED
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 118, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.95, marginTop: 18 }}>
                HUNGER FUELS DEMAND
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Every lean dinner pushes commissary noodle sales — and state commissions — up!
              </div>
            </div>
            <ForensicStamp
              topLabel="MECHANISM DESIGN"
              text="MISALIGNED CONTRACTS"
              subLabel="Low-bid dining + high-cut canteen"
              x={1240}
              y={322}
              width={570}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep15/broll/broll_17_office_ledger_desk.mp4"
          mode="fullbleed"
          kicker="TWO CONTRACTS UNDER ONE ROOF · BUDGET SHIFT"
        >
          <div style={{ position: "absolute", left: 88, top: 244, zIndex: 30 }}>
            <HeroMetricCard tag="COST SHIFTED TO FAMILIES" sub="Via $947/yr commissary food purchases" accent="light" width={500}>
              OFF-BUDGET
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="States cut cafeteria budgets while collecting canteen commissions!" left={88} bottom={96} fontSize={40} tone="ink" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={625}>
            <SafeKicker label="DUAL FISCAL SQUEEZE LEDGER" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="CAPTIVE FISCAL LOOP"
              subHeader="HOW STATES CUT COSTS & COLLECT REVENUE"
              items={[
                { label: "1. Cut Per-Meal Tray Budget", price: "-37.5%" },
                { label: "2. Pay Regular Inmate Labor", price: "$0.14/HR" },
                { label: "3. Families Wire Canteen Cash", price: "$947/YR" },
                { label: "4. State Takes Canteen Cut", price: "35.6%!" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-45}
              footer="EVERY STEP PUSHES MORE ECONOMIC WEIGHT ONTO 59¢ RAMEN PACKS"
              x={520}
              y={184}
              width={880}
              rotationDeg={-0.6}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={626}>
            <SafeKicker label="CHAPTER 07 · THE MONETARY MASTERCLASS" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                STRIP AWAY THE CRINKLY ORANGE WRAPPER
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 118, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.95, marginTop: 18 }}>
                WHAT SOUP PROVES
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Commodity floors, 100%/wk soup loan sharks, and what real money is →
              </div>
            </div>
            <ForensicStamp
              topLabel="FINAL CHAPTER"
              text="FIAT vs. SOUP"
              subLabel="You can't boil a $20 bill"
              x={1260}
              y={322}
              width={550}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
