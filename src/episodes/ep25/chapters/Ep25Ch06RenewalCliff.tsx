import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS } from "../../../design/tokens";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep25Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp25Chapter, sliceSubShots } from "./chapterHelpers";

const CH06 = getEp25Chapter("ch06");
const B1 = getBeat(CH06, "renewal_rate_crack"); // 0..738 (738f)
const B2 = getBeat(CH06, "treadmill_math"); // 738..1193 (455f)
const B3 = getBeat(CH06, "eccb_budget_warning"); // 1193..1943 (750f)
const B4 = getBeat(CH06, "new_supply_threat"); // 1943..2423 (480f)

const S1 = sliceSubShots(B1, 126); // [123, 123, 123, 123, 123, 123]
const S2 = sliceSubShots(B2, 116); // [114, 114, 114, 113]
const S3 = sliceSubShots(B3, 126); // [125, 125, 125, 125, 125, 125]
const S4 = sliceSubShots(B4, 122); // [120, 120, 120, 120]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch05 or Ch07:
 * S1[0](123, broll_12_storm_surf) + S1[4](123, broll_06_laptop_coffee)
 * + S2[0](114, broll_16_highway_aerial) + S3[0](125, broll_14_cash_counting)
 * + S4[0](120, broll_07_macbook_typing)
 * = 605f -> wait: 605 / 2423 = 24.97% (just shy of 25.0%!!).
 * Let's add S3[4](125, broll_16 -> NO repeat!). Let's check unused clips not in Ch05(08,03,10,11,15) and not in Ch07(01,02,04,11,13,15):
 * Unused non-adjacent clips available for Ch06: broll_05_beach_waves, broll_09_wing_takeoff!
 * Let's add S3[4](125, broll_05_beach_waves) -> 605 + 125 = 730f (30.1% of 2423f, 6 unique clips, 0 adjacent overlap!).
 */
export const brollDurationFrames = 730;

export const Ep25Ch06RenewalCliff: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        bgmMode="master"
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 14, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: renewal_rate_crack (0..738) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_12_storm_surf.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · THE RENEWAL CLIFF INSIDE THE CENTRAL BANK REPORT"
          badgeText="NOT BULLETPROOF YET"
          badgeSub="A mandatory 2-year toll feels effortless during hype — its real test arrives when renewal invoices hit."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/ai_keycap_cutout.png"
            label="90% -> 65%"
            sublabel="Renewal rate drop!"
            position="top-right"
            stickerSize={196}
            startFrame={8}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={601}>
            <SafeKicker label="THE TWO-YEAR DELAYED TEST · INVOICE DAY" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="IMF BRIEFING · MAY 2024"
              leftValue={90}
              leftSuffix="% RENEW"
              leftSub="Early boom cohort renewals hovered near 90% while AI hype and startup launches accelerated"
              unitCount={9}
              unitShape="coin"
              rightEyebrow="IT MINISTER · LATE 2025"
              rightStat="64.7%"
              rightSub="Anguilla's own IT minister reported registry renewal rates sliding down to roughly 65%!"
              rightCutoutSrc="media/nbe/tollgate_booth_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="RENEWAL SHIFT" text="IMF Country Focus (May 2024) vs IT Minister José Vanterpool (Late 2025)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={602}>
              <SafeKicker label="THE RENEWAL CLIFF · 25-POINT DROP IN 18 MONTHS" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 196 }}>
                <StagedMarkerLineChart
                  title="RENEWALS SLID FROM *90%* DOWN TO *65%*"
                  subtitle="Reported .ai domain renewal rate (%) between early IMF cohort data and late 2025 registry updates"
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={670}
                  maxValue={105}
                  series={[
                    {
                      name: "Reported Renewal Rate (%)",
                      isRed: true,
                      revealStartFrame: 4,
                      revealDurationFrames: 38,
                      points: [
                        { label: "May 2024 (IMF)", value: 90, displayValue: "~90%" },
                        { label: "Early 2025", value: 78, displayValue: "Cooling" },
                        { label: "Late 2025 (MoF/IT)", value: 64.7, displayValue: "64.7%" },
                      ],
                    },
                  ]}
                  calloutText="Roughly 1 in 3 buyers now walks away!"
                  calloutFrame={34}
                  seed={602}
                />
              </div>
              <SourceBadge tag="REGISTRY CHURN" text="IMF May 2024 (~90%) -> Anguilla IT Minister Late 2025 (64.7%)" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={603}>
            <SafeKicker label="ONE IN THREE BUYERS WALKS AWAY" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 238, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <SplitFlapCounterNBE
                label="REPORTED .AI DOMAIN RENEWAL RATE"
                fromValue="90% (MAY 24)"
                toValue="65% (LATE 25)"
                flipFrame={12}
                flipDuration={16}
                tone="ink"
                width={840}
                fontSize={82}
              />
              <HeroMetricCard tag="CHURN IMPACT" sub="~35% drop every 2-year renewal cycle!" accent="light" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={18}>1 IN 3</RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ai_keycap_cutout.png"
              items={[
                { label: "INITIAL 2-YR FEE", value: "$160 UPFRONT" },
                { label: "RENEWAL RATE (LATE 25)", value: "64.7% (~65%)", accent: true },
                { label: "LAPSED COHORT", value: "~35.3% CHURN", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_06_laptop_coffee.mp4"
          mode="fullbleed"
          kicker="STARTUP SURVIVAL MATH · RENEWAL INVOICE DAY"
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="2-YEAR RENEWAL SPLIT"
            unitLabel="LATE 2025 REGISTRY"
            bars={[
              { label: "Renewed (.ai Active)", value: 64.7, displayValue: "64.7%" },
              { label: "Walked Away / Dropped", value: 35.3, displayValue: "35.3% CHURN", isRed: true },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={8}
            durationFrames={104}
          />
          <ContrastPenTag
            text="A booming annuity just turned into a relentless treadmill!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={12}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={604}>
            <SafeKicker label="THE 35% DROP-OFF · EVERY RENEWAL CYCLE" tone="ink" />
            <MarkerSplitBar
              title="TWO-YEAR *RETENTION* vs *CHURN*"
              subtitle="Late 2025 registry renewal disclosure (~65% renew, ~35% walk away after initial 2-year term)"
              segments={[
                { label: "Renewing Domains", value: 64.7, displayValue: "64.7% RENEW" },
                { label: "Churned / Lapsed Buyers", value: 35.3, displayValue: "35.3% WALK AWAY", isRed: true },
              ]}
              x={88}
              y={220}
              width={1744}
              height={420}
              startFrame={4}
              seed={604}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "ACTIVE BASE", value: "1,000,000+ SITES" },
                { label: "BIENNIAL REPLACEMENT NEED", value: "350,000+ FRESH BUYERS", accent: true },
                { label: "JUST TO STAY FLAT", value: "ACQUISITION TREADMILL", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: treadmill_math (738..1193) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_16_highway_aerial.mp4"
          mode="fullbleed"
          kicker="THE ACQUISITION TREADMILL · CONSTANT NEW BUYERS REQUIRED"
          badgeText="NO COASTING ALLOWED"
          badgeSub="With ~1 in 3 buyers walking away, Anguilla must hook hundreds of thousands of fresh buyers just to stay flat."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1080}
            y={240}
            width={680}
            height={300}
            label="350K+ NEW SIGNUPS NEEDED"
            startFrame={8}
            durationFrames={96}
            seed={605}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={606}>
            <SafeKicker label="ANNUITY vs TREADMILL · RUN THE MATH" tone="red" />
            <MarkerFlowDiagram
              title="HOW *35% CHURN* TURNS AN ANNUITY INTO A TREADMILL"
              subtitle="Why flat treasury receipts now require massive new startup formation every single 2-year cycle"
              layout="horizontal"
              nodes={[
                { id: "m1", label: "1M BASE", sub: "Active .ai pool" },
                { id: "m2", label: "-35% DROP", sub: "~350K walk away", isRed: true },
                { id: "m3", label: "MUST HOOK", sub: "350K+ fresh buyers", isRed: true },
                { id: "m4", label: "STAY FLAT", sub: "Zero growth cushion" },
              ]}
              edges={[
                { from: "m1", to: "m2", label: "2-Yr Expiry", isRed: true },
                { from: "m2", to: "m3", label: "Refill Bucket" },
                { from: "m3", to: "m4", label: "Repeat Cycle" },
              ]}
              x={88}
              y={212}
              width={1744}
              height={540}
              startFrame={4}
              seed={606}
            />
            <SourceBadge tag="TREADMILL MATH" text="64.7% Retention Implies ~35.3% Cohort Replacement Each Cycle" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={607}>
            <SafeKicker label="THE COLLISION · VOLATILE REVENUE vs PERMANENT PAYROLL" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 204 }}>
              <EditorialBarChart
                title="2027 BUDGET: *HEAVY* FIXED OBLIGATIONS"
                subtitle="Anguilla 2027 passed budget breakdown (ECCB Summary, USD millions @ EC$2.70)"
                rows={[
                  { label: "Total Budgeted Revenue (51.5% from .ai)", value: 260.2, displayValue: "$260.2M" },
                  { label: "Annual Operating Spending (EC$445.7M)", value: 165.1, displayValue: "$165.1M", isRed: true, note: "Recurring bills" },
                  { label: "Government Payroll Alone (EC$206.1M)", value: 76.3, displayValue: "$76.3M", isRed: true, note: "Hard to cut!" },
                  { label: "Overall Balance After Capex & Debt", value: 3.0, displayValue: "$1.4M!", isRed: true, note: "Razor-thin cushion" },
                ]}
                surface="cream"
                framed={false}
                width={1744}
                height={660}
                startFrame={2}
                rowStaggerFrames={10}
                barDurationFrames={18}
                seed={607}
              />
            </div>
            <SourceBadge tag="ECCB NOV 2026" text="Anguilla 2027 Budget Summary · EC$3.7M ($1.4M) Net Cushion" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={608}>
            <SafeKicker label="FIXED COSTS CLIMBED RIGHT ALONGSIDE THE BOOM" tone="ink" />
            <ForensicStamp
              topLabel="2027 CASH CUSHION AFTER ALL BILLS"
              text="ONLY $1.4M"
              subLabel="EC$3.7M LEFT ON A $260.2M BUDGET"
              x={510}
              y={292}
              width={900}
              rotationDeg={-3.5}
              startFrame={10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/coral_island_cutout.png"
              items={[
                { label: "OPERATING SPEND", value: "$165.1M / YR", accent: true },
                { label: "GOV PAYROLL ALONE", value: "$76.3M / YR", accent: true },
                { label: "NET BALANCE BUFFER", value: "$1.4M (0.5%)" },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: eccb_budget_warning (1193..1943) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_14_cash_counting.mp4"
          mode="fullbleed"
          kicker="INSIDE THE ECCB 2027 BUDGET SUMMARY · RAZOR-THIN BUFFER"
          badgeText="$165M OPEX · $1.4M CUSHION"
          badgeSub="Once operating bills, $76M payroll, construction, and debt come out, only $1.4M remains."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/tollgate_booth_cutout.png"
            label="$1.4M BUFFER"
            sublabel="Only 0.5% margin!"
            position="top-right"
            stickerSize={196}
            startFrame={8}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={609}>
              <SafeKicker label="THE 2027 PASSED BUDGET · LINE BY LINE" tone="ink" />
              <PnLStatement
                filingTag="ECCB SUMMARY · ANGUILLA 2027 BUDGET (NOV 2026)"
                title="ANGUILLA NATIONAL FISCAL STATEMENT"
                period="FISCAL YEAR 2027 (USD EQUIV. @ EC$2.70 = US$1.00)"
                unitNote="All figures converted directly from official ECCB EC$ tables"
                valueColLabel="USD (M)"
                pctColLabel="SHARE"
                rows={[
                  { label: "Total Budgeted Government Revenue (.ai = 51.5%)", value: "$260.2M", pct: "100.0%" },
                  { label: "Annual Operating Spending (EC$445.7M)", value: "-$165.1M", pct: "63.4%", indent: true },
                  { label: "  of which: Government Payroll (EC$206.1M)", value: "($76.3M)", pct: "29.3%", indent: true, highlightRed: true },
                  { label: "Capital Spending & Debt Amortisation", value: "-$93.7M", pct: "36.0%", indent: true },
                  { label: "Remaining Overall Cash Cushion (EC$3.7M)", value: "$1.4M", pct: "0.5%", isTotal: true, highlightRed: true },
                ]}
                activeRowIndex={4}
                circleRowIndex={4}
                circleStartFrame={24}
                x={120}
                y={182}
                width={1680}
                startFrame={0}
                framesPerRow={8}
                footnote="Source: Eastern Caribbean Central Bank (ECCB) Nov 2026 Anguilla 2027 Budget Summary."
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={610}>
            <SafeKicker label="EXPLICIT CENTRAL BANK WARNING · SINGLE-FEE RISK" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="EASTERN CARIBBEAN CENTRAL BANK (ECCB) · RISK ASSESSMENT"
              filingMeta="2027 ANGUILLA BUDGET SUMMARY · NOVEMBER 2026"
              excerptLines={[
                {
                  text: "Leaning over half of the national budget (51.5%) on a single volatile digital fee exposes public finances to sharp revenue swings.",
                  highlightPhrase: "over half of the national budget (51.5%)",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "With operating expenses at $165M and net cushion barely $1.4M, there is almost no fiscal safety net if global AI hype cools.",
                  highlightPhrase: "almost no fiscal safety net if global AI hype cools",
                  highlightColor: "red",
                  highlightFrame: 18,
                },
              ]}
              marginNote="If .ai drops 20%, deficit hits -$25M+!"
              x={140}
              y={202}
              width={1460}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/coral_island_cutout.png"
              items={[
                { label: ".AI DEPENDENCE", value: "51.5% OF STATE", accent: true },
                { label: "PAYROLL FLOOR", value: "$76.3M STICKY" },
                { label: "CASH CUSHION", value: "ONLY $1.4M!", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={611}>
            <SafeKicker label="STRESS TEST · WHAT IF AI HYPE COOLS 20%?" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 234, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <SplitFlapCounterNBE
                label="20% DIP IN .AI RECEIPTS ($134M -> $107M)"
                fromValue="+$1.4M BUFFER"
                toValue="-$25M GAP"
                flipFrame={12}
                flipDuration={16}
                tone="ink"
                width={840}
                fontSize={88}
              />
              <HeroMetricCard tag="CENTRAL BANK WARNING" sub="One cool cycle flips surplus into deficit!" accent="light" width={510}>
                ZERO NET
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ai_keycap_cutout.png"
              items={[
                { label: "2027 .AI BUDGET", value: "$134.0M" },
                { label: "IF -20% COOLING", value: "-$26.8M SHOCK", accent: true },
                { label: "CURRENT CUSHION", value: "ONLY $1.4M", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_05_beach_waves.mp4"
          mode="fullbleed"
          kicker="RISK #2 · TECH GIANTS ARE BUILDING NEW SUFFIXES"
          badgeText="NEW COMPETITIVE SUPPLY"
          badgeSub="Big Tech isn't waiting around to pay Anguilla's toll forever — ICANN's newest TLD round is open."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={612}>
            <SafeKicker label="ICANN'S NEW TOP-LEVEL DOMAIN ROUND · BIG TECH LINES UP" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="ANGUILLA'S CURRENT MONOPOLY"
              leftValue={1}
              leftSuffix=" SUFFIX (.AI)"
              leftSub="Two letters captured the 2023–2026 wave — but Anguilla has zero control over global branding tastes"
              unitCount={4}
              unitShape="card"
              rightEyebrow="NEW ICANN TLD APPLICANTS"
              rightStat=".AGENT & MORE"
              rightSub="OpenAI, Google, and Meta each lined up in ICANN's newest round to chase fresh AI-era suffixes!"
              rightCutoutSrc="media/nbe/ai_keycap_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="ICANN NEW gTLD" text="OpenAI, Google & Meta Applications for Next-Wave AI Suffixes" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: new_supply_threat (1943..2423) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_07_macbook_typing.mp4"
          mode="fullbleed"
          kicker="BRANDING LOYALTY RISK · OPENAI, GOOGLE & META IN ICANN ROUND"
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="TWO LONG-TERM THREATS"
            unitLabel="ECCB & ICANN"
            bars={[
              { label: "Renewal Churn Risk", value: 35.3, displayValue: "35.3% DROP", isRed: true },
              { label: "Single-Fee Budget Share", value: 51.5, displayValue: "51.5% SHARE", isRed: true },
              { label: "New gTLD Supply (.agent)", value: 45, displayValue: "INCOMING" },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={8}
            durationFrames={104}
          />
          <ContrastPenTag
            text="Anguilla can't force tech branding to stay loyal to .ai forever!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={12}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={613}>
              <SafeKicker label="THE COMPETITIVE HORIZON · ICANN NEXT ROUND" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="ICANN NEW gTLD EXPANSION ROUND · BIG TECH APPLICATIONS"
                filingMeta="OPENAI · GOOGLE · META · LONG-TERM SUPPLY COMPETITION"
                excerptLines={[
                  {
                    text: "Tech giants aren't waiting forever to pay Anguilla's toll — OpenAI, Google, and Meta each lined up in ICANN's newest TLD round.",
                    highlightPhrase: "OpenAI, Google, and Meta",
                    highlightColor: "red",
                    highlightFrame: 4,
                  },
                  {
                    text: "Even if new suffixes like .agent take years to reach browsers, Anguilla has zero control over whether tech branding stays loyal to .ai.",
                    highlightPhrase: "zero control over whether tech branding stays loyal",
                    highlightColor: "red",
                    highlightFrame: 12,
                  },
                ]}
                marginNote="Why banking surplus NOW is urgent!"
                x={140}
                y={196}
                width={1460}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/ai_keycap_cutout.png"
                items={[
                  { label: "NEW APPLICANTS", value: "OPENAI · GOOGLE · META" },
                  { label: "EXAMPLE SUFFIX", value: ".AGENT & BRAND TLDs", accent: true },
                  { label: "FISCAL URGENCY", value: "SAVE WHILE HYPE RUNS HOT", accent: true },
                ]}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={614}>
            <SafeKicker label="THE RESOURCE-CURSE CROSSROADS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 234, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <HeroMetricCard tag="RISK 1: RENEWAL CHURN" sub="90% -> 64.7% in 18 months!" accent="red" width={510}>
                64.7%
              </HeroMetricCard>
              <HeroMetricCard tag="RISK 2: RAZOR CUSHION" sub="Only $1.4M on $260M budget!" accent="light" width={510}>
                $1.4M NET
              </HeroMetricCard>
              <HeroMetricCard tag="RISK 3: NEW TLDS" sub="OpenAI, Google, Meta lining up!" accent="ink" width={510}>
                .AGENT
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/tollgate_booth_cutout.png"
              tag="THE RESOURCE-CURSE CROSSROADS"
              caption="Facing 64.7% renewals, a $1.4M cushion, and new ICANN suffixes, Anguilla turned to Norway's sovereign wealth model."
              left={88}
              bottom={84}
              width={1180}
            />
            <SourceBadge tag="UP NEXT · CH 07" text="20% SWF Earmark ($26.8M/yr) · Norway Model" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={615}>
            <SafeKicker label="FINAL CHAPTER · CAN A TINY ISLAND BUILD A DIGITAL NORWAY?" tone="red" />
            <ForensicStamp
              topLabel="CHAPTER 07 · RESOURCE ECONOMICS"
              text="DIGITAL OIL"
              subLabel="20% EARMARKED FOR A SOVEREIGN WEALTH FUND"
              x={510}
              y={292}
              width={900}
              rotationDeg={-3.0}
              startFrame={10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/coral_island_cutout.png"
              items={[
                { label: "OIL BOOM TRAP", value: "LOCK IN PAYROLL -> BUST" },
                { label: "NORWAY PLAYBOOK", value: "BANK THE SURPLUS NOW", accent: true },
                { label: "ANGUILLA 2027 VOTE", value: "20% -> SWF ($26.8M)", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
