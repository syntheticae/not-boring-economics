import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { MarketplaceFloatSiphonCard } from "../components/MarketplaceFloatSiphonCard";
import {
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep14Ui";
import { buildBeatSfx, getBeat, getEp14Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp14Chapter("ch03");
const B1 = getBeat(CH03, "insurance_mandate"); // 0..885 (885f)
const B2 = getBeat(CH03, "float_siphon_bet"); // 885..2017 (1132f)
const B3 = getBeat(CH03, "bond_yield_float"); // 2017..3060 (1043f)

const S1 = sliceSubShots(B1, 145); // 7 shots: [127,127,127,126,126,126,126]
const S2 = sliceSubShots(B2, 145); // 8 shots: [142,142,142,142,141,141,141,141]
const S3 = sliceSubShots(B3, 145); // 8 shots: [131,131,131,130,130,130,130,130]

/**
 * 7 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](127, broll_02_sedan_highway) + S1[4](126, broll_10_yellow_cab_bokeh)
 * + S2[0](142, broll_13_finance_desk) + S2[5](141, broll_08_downtown_towers)
 * + S3[0](131, broll_05_counting_dollars) + S3[4](130, broll_06_hundreds_fan) + S3[6](130, broll_11_scenic_drive)
 * Total = 927f (30.3% of 3060f).
 */
export const brollDurationFrames = 927;

export const Ep14Ch03TheCaptiveInsuranceVault: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[5].startFrame + 8, src: "audio/sfx/sub_drop.wav", volume: 0.32, durationFrames: 24 },
  ]);

  const betSpan = S2[2].durationFrames + S2[3].durationFrames; // 284f hero showcase for innovationBet

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 867, endFrame: 885, fadeFrames: 5 },
          { startFrame: 1999, endFrame: 2017, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: insurance_mandate (0..885) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_02_cloverleaf_aerial.mp4"
            mode="fullbleed"
            kicker="CHAPTER 03 · WHY RIDES GOT SO EXPENSIVE POST-2021"
            markerNote="Your personal auto policy excludes commercial passenger trips."
          />
          <ContrastPenTag text="Tap Accept → state law triggers commercial auto liability!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={301}>
            <SafeKicker label="STATE RIDESHARE MANDATE · COMMERCIAL COVERAGE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 238, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                MANDATORY COMMERCIAL LIABILITY CEILING
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 128, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 42, marginBottom: 44 }}>
                <RedPenWrap mode="circle" startFrame={10} padX={18} padY={12} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>$1.0M</span>
                </RedPenWrap>{" "}
                / CRASH
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper }}>
                Active across billions of urban passenger miles every year.
              </div>
            </div>
            <ForensicStamp
              topLabel="STATE LAW"
              text="COMMERCIAL RISK"
              subLabel="Personal policy void"
              x={1260}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={302}>
              <SafeKicker label="POST-2021 AUTO CLAIM INFLATION SHOCK" tone="ink" left={88} top={112} />
              <ThermalReceipt
                header="U.S. AUTO TORT SURGE"
                subHeader="WHY LEGACY INSURERS HIKED RATES OR LEFT"
                items={[
                  { label: "ER & Trauma Medical Bills", price: "SURGING" },
                  { label: "ADAS Sensors & Body Parts", price: "RECORD" },
                  { label: "Nuclear Jury Verdicts", price: "EXPLODED" },
                  { label: "Outside Insurer Quotes", price: "DECLINED" },
                ]}
                circleIndex={3}
                circleStartFrame={8}
                printStartFrame={-45}
                footer="UBER BUILT ITS OWN CAPTIVE INSURER INSTEAD"
                x={520}
                y={180}
                width={880}
                rotationDeg={-0.8}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={303}>
            <SafeKicker label="PEEL BACK THE SEDAN → EXPOSE THE CAPTIVE VAULT" tone="red" left={88} top={112} />
            <CutoutStage
              mode="peel-reveal"
              cutoutSrc="media/ep14/rideshare_car_cutout.png"
              hiddenCutoutSrc="media/ep14/steel_vault_cutout.png"
              revealFrame={18}
              x={680}
              y={245}
              cutoutWidth={540}
            />
            <ContrastPenTag text="Warren Buffett's captive insurance float playbook!" left={540} bottom={116} fontSize={42} tone="ink" />
            <SourceBadge tag="UBER 10-K NOTE 1" text="Wholly-owned captive insurance subsidiaries underwrite auto risk" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep14/broll/broll_10_yellow_cab_bokeh.mp4"
          mode="split"
          side="right"
          kicker="SELF-INSURING BILLIONS OF URBAN MILES"
          markerNote="Instead of overpaying outside carriers, Uber kept the float."
        >
          <SafeKicker label="INTERNAL UNDERWRITING" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="CAPTIVE SUBSIDIARIES" sub="Underwrite commercial ride risk" accent="red" width={500}>
              100% OWNED
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Turn to Schedule II on page 122 of the 10-K →" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={305}>
            <SafeKicker label="PRIMARY FILING EXCERPT · NOTE 1 INSURANCE RESERVES" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="UBER TECHNOLOGIES, INC. · FY2025 FORM 10-K"
              filingMeta="ITEM 8 · NOTE 1 & SCHEDULE II (PAGE 122)"
              excerptLines={[
                {
                  text: "The Company uses wholly-owned captive insurance subsidiaries to insure U.S. auto liability.",
                  highlightPhrase: "wholly-owned captive insurance subsidiaries",
                  highlightColor: "yellow",
                  highlightFrame: 4,
                },
                {
                  text: "Insurance reserves include unpaid losses and IBNR claims estimated by actuarial models.",
                  highlightPhrase: "unpaid losses and IBNR claims",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "Total insurance reserves stood at $12,463 million at Dec 31, 2025 ($13,709M at Sep 30, 2026).",
                  highlightPhrase: "$12,463 million",
                  highlightColor: "red",
                  highlightFrame: 20,
                },
              ]}
              marginNote="Every single ride feeds an actuarial reserve pool on Uber's balance sheet."
              x={210}
              y={210}
              width={1500}
              rotationDeg={0.5}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={306}>
            <SafeKicker label="SCHEDULE II · PAGE 122 ROLLFORWARD" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                WATCH ONE YEAR OF RESERVE FLOWS
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                +$4.88B IN · -$2.42B OUT
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Inflows doubled cash payouts — swelling the vault!
              </div>
            </div>
            <ForensicStamp
              topLabel="FY2025 NET FLOAT"
              text="+$2.66B OCF"
              subLabel="Added straight to cash flow"
              x={1280}
              y={316}
              width={540}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: float_siphon_bet (885..2017) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_15_white_bg_cash.mp4"
            mode="fullbleed"
            kicker="SCHEDULE II AUDIT · PAGE 122 OF FORM 10-K"
            markerNote="Beginning $9.80B + $4.88B additions − $2.42B paid = $12.46B."
          />
          <ContrastPenTag text="37.0% of all Uber liabilities sit inside this single reserve pool!" left={88} bottom={124} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={308}>
              <SafeKicker label="FY2025 INSURANCE RESERVE ROLLFORWARD ($B)" tone="red" left={88} top={112} />
              <MarkerChart
                title="Schedule II Insurance Reserve Rollforward — FY2025 ($B)"
                subtitle="SEC FORM 10-K PAGE 122 · $9.80B START + $4.88B ADDITIONS − $2.42B PAID (+ $0.21B OTHER)"
                data={[
                  { label: "Jan 1 '25", value: 9.8, displayValue: "$9.80B" },
                  { label: "Additions", value: 4.88, displayValue: "+$4.88B", isRed: true },
                  { label: "Claims Paid", value: 2.42, displayValue: "-$2.42B" },
                  { label: "Dec 31 '25", value: 12.46, displayValue: "$12.46B", isRed: true },
                ]}
                x={160}
                y={192}
                width={1600}
                height={700}
                startFrame={-28}
              />
              <SourceBadge tag="SCHEDULE II · P. 122" text="$3.39B current + $9.08B non-current insurance reserves at year-end FY25" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* SCOPED INNOVATION BET SHOWCASE (S2[2] + S2[3] = 284f): MarketplaceFloatSiphonCard */}
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={betSpan}>
        <GraphPaperDesk>
          <SafeKicker label="FORENSIC SIPHON EXHIBIT · FARE TO CAPTIVE VAULT" tone="red" left={170} top={112} />
          <div style={{ position: "absolute", left: 170, top: 212 }}>
            <MarketplaceFloatSiphonCard startFrame={-24} stampFrame={18} width={1580} />
          </div>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={311}>
            <SafeKicker label="BIGGER THAN ALL LONG-TERM CORPORATE DEBT ($B)" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Uber Balance Sheet Liabilities — Reserves vs Long-Term Debt ($B)"
              subtitle="SEC FORM 10-K FY2025 ($33.72B TOTAL LIABILITIES) & Q3 2026 FORM 10-Q"
              data={[
                { label: "FY25 LT Debt", value: 10.52, displayValue: "$10.52B" },
                { label: "FY25 Reserves", value: 12.46, displayValue: "$12.46B", isRed: true },
                { label: "Q3 '26 Reserves", value: 13.71, displayValue: "$13.71B", isRed: true },
              ]}
              x={160}
              y={192}
              width={1600}
              height={700}
              startFrame={-28}
            />
            <SourceBadge tag="BALANCE SHEET" text="Insurance reserves represent 37.0% of Uber's total FY2025 liabilities" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep14/broll/broll_08_downtown_towers.mp4"
          mode="split"
          side="left"
          kicker="Q3 2026 FORM 10-Q UPDATE"
          markerNote="By September 30, 2026, reserves climbed another $1.25B."
        >
          <SafeKicker label="SEPTEMBER 30, 2026 VAULT" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="Q3 2026 TOTAL RESERVES" sub="$4.22B current + $9.49B long-term" accent="ink" width={500}>
              $13.71B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Swelling alongside 16% trip growth!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={313}>
            <SafeKicker label="SHORT-TERM vs LONG-TERM CLAIM TAIL" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 242, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                73% OF RESERVES ARE NON-CURRENT ($9.08B / $12.46B)
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 126, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                2 TO 5 YEAR LAG
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 24 }}>
                Riders pay cash today. Courtroom settlements clear years later!
              </div>
            </div>
            <ForensicStamp
              topLabel="FLOAT ENGINE"
              text="73% LONG-TERM"
              subLabel="$9.49B non-current in Q3 '26"
              x={1260}
              y={316}
              width={540}
              startFrame={6}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={314}>
            <SafeKicker label="BALANCE SHEET COMPARISON · UBER LIABILITIES" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="UBER LIABILITY STACK"
              subHeader="DEC 31, 2025 BALANCE SHEET ($ IN MILLIONS)"
              items={[
                { label: "Current Insurance Reserves", price: "$3,387M" },
                { label: "Long-Term Insurance Reserves", price: "$9,076M" },
                { label: "Combined Reserve Vault (37%)", price: "$12,463M" },
                { label: "Long-Term Corporate Debt", price: "$10,521M" },
              ]}
              circleIndex={2}
              circleStartFrame={8}
              printStartFrame={-45}
              footer="RESERVES TOPPED $13,709M IN Q3 2026 FORM 10-Q"
              x={520}
              y={180}
              width={880}
              rotationDeg={0.8}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: bond_yield_float (2017..3060) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_05_counting_dollars.mp4"
            mode="fullbleed"
            kicker="WHY ECONOMISTS CALL INSURANCE FLOAT A SUPERPOWER"
            markerNote="Collect cash up front — invest in Treasuries & bonds while claims settle."
          />
          <ContrastPenTag text="+$7.71B added to operating cash flow over 3 years!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={316}>
              <SafeKicker label="THE CAPTIVE FLOAT FLYWHEEL · 3-NODE LOOP" tone="red" left={88} top={112} />
              <MarkerFlowDiagram
                title="How Uber's Captive Insurance Float Generates Bond Income"
                subtitle="SEC FORM 10-K BALANCE SHEET & CASH FLOW STATEMENT · FY2025"
                layout="triangle"
                nodes={[
                  { id: "fare", label: "$30 RIDE FARE", sub: "+$4.88B/yr reserve intake" },
                  { id: "vault", label: "$13.7B VAULT", sub: "2–5 yr claim settlement lag", isRed: true },
                  { id: "bonds", label: "$11.4B BONDS", sub: "+$743M/yr total interest", isRed: true },
                ]}
                edges={[
                  { from: "fare", to: "vault", label: "Siphoned today", isRed: true },
                  { from: "vault", to: "bonds", label: "Restricted collateral", isRed: true },
                  { from: "bonds", to: "fare", label: "Beats $440M debt bill" },
                ]}
                x={140}
                y={182}
                width={1640}
                height={700}
                startFrame={-28}
              />
              <SourceBadge tag="ASSET SIDE · P. 80" text="$2.54B restricted cash + $8.87B restricted debt securities = $11.42B" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={317}>
            <SafeKicker label="OPERATING CASH FLOW BOOST FROM UNPAID RESERVES ($B)" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Annual Operating Cash Flow Added by Insurance Reserves ($B)"
              subtitle="SEC FORM 10-K CASH FLOW STATEMENT · +$7.71B CUMULATIVE ACROSS FY23–FY25"
              data={[
                { label: "FY2023", value: 2.31, displayValue: "+$2.31B" },
                { label: "FY2024", value: 2.74, displayValue: "+$2.74B" },
                { label: "FY2025", value: 2.66, displayValue: "+$2.66B", isRed: true },
              ]}
              x={160}
              y={192}
              width={1600}
              height={700}
              startFrame={-28}
            />
            <SourceBadge tag="CASH FLOW P. 85" text="Unpaid reserve growth contributed 26.3% of Uber's $10.10B FY25 OCF" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={318}>
            <SafeKicker label="RESTRICTED CASH & SHORT/LONG-TERM BONDS" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="UBER RESTRICTED ASSETS"
              subHeader="DEC 31, 2025 BALANCE SHEET COLLATERAL"
              items={[
                { label: "Restricted Cash (Current)", price: "$631M" },
                { label: "Restricted Cash (Non-Current)", price: "$1,911M" },
                { label: "Restricted Bond Investments", price: "$8,874M" },
                { label: "Total Locked Collateral Pool", price: "$11,416M" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-45}
              footer="EARNING YIELD IN U.S. TREASURIES & CORPORATE BONDS"
              x={520}
              y={180}
              width={880}
              rotationDeg={-0.7}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep14/broll/broll_06_hundreds_fan.mp4"
          mode="split"
          side="right"
          kicker="INTEREST EARNED vs DEBT INTEREST COST"
          markerNote="Uber earned $303M more interest than its entire corporate debt bill!"
        >
          <SafeKicker label="NET INTEREST WINNER" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="FY25 INTEREST INCOME" sub="vs -$440M debt interest expense" accent="red" width={500}>
              +$743M
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Cash & restricted bonds more than cover debt interest!" left={88} bottom={124} fontSize={34} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={320}>
            <SafeKicker label="FY2025 INTEREST INCOME vs INTEREST EXPENSE ($M)" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Uber FY2025 Interest Earned vs Corporate Debt Interest ($M)"
              subtitle="SEC FORM 10-K NOTE 5 & INCOME STATEMENT · RESTRICTED + UNRESTRICTED CASH YIELD"
              data={[
                { label: "Interest Earned", value: 743, displayValue: "+$743M", isRed: true },
                { label: "Debt Interest Bill", value: 440, displayValue: "-$440M" },
              ]}
              x={220}
              y={192}
              width={1480}
              height={700}
              startFrame={-28}
            />
            <SourceBadge tag="NOTE 5 · OTHER INCOME" text="+$303M positive net interest carry in FY2025" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep14/broll/broll_11_scenic_drive.mp4"
          mode="split"
          side="left"
          kicker="NEXT: TWIST #2 ON UBER'S INCOME STATEMENT"
          markerNote="How did $5.57B operating profit turn into $10.05B net profit?"
        >
          <SafeKicker label="WAIT — READ TWO LINES LOWER" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="FY25 GAAP TAX BENEFIT" sub="Negative tax bill added +$4.35B!" accent="light" width={500}>
              -$4.35B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="And why it caused a -92% headline crash in 2026 →" left={88} bottom={124} fontSize={34} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={322}>
            <SafeKicker label="CHAPTER 04 · THE $5 BILLION TAX ILLUSION" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 252, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                WHEN NET PROFIT IS BIGGER THAN PRE-TAX PROFIT
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 18 }}>
                $5.80B → $10.05B
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Open Note 13 on Uber&apos;s Netherlands deferred tax shield →
              </div>
            </div>
            <ForensicStamp
              topLabel="NOTE 13 · TAXES"
              text="-$4.35B TAX BILL"
              subLabel="Non-cash allowance release"
              x={1260}
              y={324}
              width={560}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
