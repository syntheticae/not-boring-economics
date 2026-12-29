import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerDonutChart,
  MarkerFlowDiagram,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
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

const CH07 = getEp25Chapter("ch07");
const B1 = getBeat(CH07, "digital_oil_parallel"); // 0..553 (553f)
const B2 = getBeat(CH07, "norway_swf_move"); // 553..1391 (838f)
const B3 = getBeat(CH07, "economic_takeaway"); // 1391..2012 (621f)
const B4 = getBeat(CH07, "ep26_starbucks_tease"); // 2012..2453 (441f)

const S1 = sliceSubShots(B1, 140); // [139, 138, 138, 138]
const S2 = sliceSubShots(B2, 122); // [120, 120, 120, 120, 120, 119, 119]
const S3 = sliceSubShots(B3, 126); // [125, 124, 124, 124, 124]
const S4 = sliceSubShots(B4, 112); // [111, 110, 110, 110]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch06:
 * S1[0](139, broll_01_caribbean_coast) + S2[0](120, broll_04_sandbar_aerial)
 * + S2[4](120, broll_13_cash_fan) + S3[0](125, broll_02_palm_beach)
 * + S3[3](124, broll_15_road_roller startFrom=45) + S4[0](111, broll_11_jet_runway)
 * = 739f (30.1% of 2453f).
 */
export const brollDurationFrames = 739;

export const Ep25Ch07DigitalNorway: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        bgmMode="master"
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.36}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 14, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: digital_oil_parallel (0..553) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_01_caribbean_coast.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · CAN A TINY ISLAND BUILD A DIGITAL NORWAY?"
          badgeText="CLASSIC RESOURCE ECONOMICS"
          badgeSub="Peel back the Silicon Valley buzzwords: Anguilla struck digital oil inside an old alphabetical spreadsheet."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/coral_island_cutout.png"
            label="DIGITAL OIL"
            sublabel="Classic resource boom!"
            position="top-right"
            stickerSize={196}
            startFrame={8}
            durationFrames={120}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={701}>
            <SafeKicker label="THE RESOURCE BOOM PATTERN · OIL vs .AI" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="CLASSIC OFFSHORE OIL BOOM"
              leftValue={100}
              leftSuffix="% CYCLICAL"
              leftSub="Sudden commodity cash tempts states to lock in permanent payrolls right before prices slide"
              unitCount={8}
              unitShape="box"
              rightEyebrow="ANGUILLA'S DIGITAL OIL (.AI)"
              rightStat="2 LETTERS"
              rightSub="Never drilled crude — struck digital oil in an ISO spreadsheet, facing the exact same fiscal test!"
              rightCutoutSrc="media/nbe/ai_keycap_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="RESOURCE THEORY" text="Dutch Disease & Windfall Stabilization Economics" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={702}>
            <SafeKicker label="TWO HISTORICAL PATHS FOR WINDFALL STATES" tone="red" />
            <MarkerFlowDiagram
              title="THE *BOOM-BUST* TRAP vs THE *NORWAY* MODEL"
              subtitle="Why saving a fixed slice during peak demand separates generational wealth from fiscal hangovers"
              layout="horizontal"
              nodes={[
                { id: "r1", label: "WINDFALL", sub: "$134M .ai boom" },
                { id: "r2", label: "TRAP: SPEND", sub: "Lock high payroll" },
                { id: "r3", label: "NORWAY PATH", sub: "Ring-fence 20%!", isRed: true },
                { id: "r4", label: "PERMANENT", sub: "Compounding fund", isRed: true },
              ]}
              edges={[
                { from: "r1", to: "r2", label: "Bust Risk" },
                { from: "r1", to: "r3", label: "SWF Rule", isRed: true },
                { from: "r3", to: "r4", label: "Future Gen", isRed: true },
              ]}
              x={88}
              y={212}
              width={1744}
              height={540}
              startFrame={4}
              seed={702}
            />
            <SourceBadge tag="MACRO POLICY" text="Sovereign Wealth Fund Governance & Stabilization" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={703}>
            <SafeKicker label="ANGUILLA'S LATE 2026 MOVE · CALLING NORWAY & THE IMF" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 234, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <SplitFlapCounterNBE
                label="2027 BUDGET EARMARK FOR SOVEREIGN WEALTH FUND"
                fromValue="0% SAVED"
                toValue="20% ($26.8M)"
                flipFrame={12}
                flipDuration={16}
                tone="ink"
                width={840}
                fontSize={86}
              />
              <HeroMetricCard tag="INDEPENDENT RULES" sub="Advised by Norway SWF & IMF specialists!" accent="light" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={18}>1 / 5TH</RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/coral_island_cutout.png"
              items={[
                { label: "CONSULTED", value: "NORWAY SWF + IMF" },
                { label: "2027 EARMARK", value: "20% OF .AI FEES", accent: true },
                { label: "ANNUAL DEPOSIT", value: "$26.8M (EC$72.4M)", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: norway_swf_move (553..1391) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_04_sandbar_aerial.mp4"
          mode="fullbleed"
          kicker="LATE 2026 · MEETING NORWAY'S SOVEREIGN WEALTH ADVISORS"
          badgeText="LEARNING FROM NORWAY"
          badgeSub="Anguillian officials consulted Norway's sovereign wealth fund team and IMF governance specialists."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="2027 .AI ALLOCATION"
            unitLabel="HOUSE OF ASSEMBLY VOTE"
            bars={[
              { label: "Budget & Infrastructure (80%)", value: 107.2, displayValue: "$107.2M" },
              { label: "Sovereign Wealth Fund (20%)", value: 26.8, displayValue: "$26.8M/YR!", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={8}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={704}>
              <SafeKicker label="HOUSE OF ASSEMBLY · NOVEMBER 2026 VOTE" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="ANGUILLA HOUSE OF ASSEMBLY · 2027 BUDGET & SWF EARMARK"
                filingMeta="PASSED NOVEMBER 2026 · EC$72.4M (~$26.8M USD)"
                excerptLines={[
                  {
                    text: "Officials met directly with advisors from Norway's Sovereign Wealth Fund and IMF specialists on independent governance.",
                    highlightPhrase: "Norway's Sovereign Wealth Fund",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "The 2027 budget formally earmarked 20% of .ai domain revenue — roughly $26.8 million a year — to launch Anguilla's Sovereign Wealth Fund.",
                    highlightPhrase: "20% of .ai domain revenue — roughly $26.8 million",
                    highlightColor: "red",
                    highlightFrame: 18,
                  },
                ]}
                marginNote="Turning hype into permanent savings!"
                x={140}
                y={202}
                width={1460}
                startFrame={-8}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/tollgate_booth_cutout.png"
                items={[
                  { label: "2027 .AI BUDGET", value: "$134.0M (EC$361.9M)" },
                  { label: "20% SWF CARVE-OUT", value: "$26.8M (EC$72.4M)", accent: true },
                  { label: "GOVERNANCE MODEL", value: "NORWAY + IMF RULES" },
                ]}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={705}>
            <SafeKicker label="THE 80 / 20 SPLIT · SPEND NOW vs COMPOUND FOREVER" tone="red" />
            <MarkerDonutChart
              title="RING-FENCING *20%* FOR THE FUTURE"
              subtitle="Anguilla 2027 budgeted .ai domain revenue split ($134.0M total = EC$361.9M)"
              slices={[
                { label: "Sovereign Wealth Fund (20% Earmark)", value: 20, displayValue: "20% ($26.8M/yr)", isRed: true },
                { label: "Operating Budget, Runway & Capex", value: 80, displayValue: "80% ($107.2M/yr)" },
              ]}
              centerLabel="20%"
              centerSub="SWF EARMARK"
              x={88}
              y={182}
              width={1660}
              height={680}
              startFrame={2}
              seed={705}
            />
            <SourceBadge tag="ECCB NOV 2026" text="EC$72.4M (~$26.8M USD) Ring-Fenced Into Anguilla SWF" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={706}>
            <SafeKicker label="ANATOMY OF AN ISLAND SOVEREIGN WEALTH FUND" tone="ink" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/coral_island_cutout.png"
              callouts={[
                {
                  fromX: 600,
                  fromY: 420,
                  toX: 780,
                  toY: 440,
                  label: "20% ($26.8M/yr) saved",
                  noteX: 150,
                  noteY: 724,
                  startFrame: 6,
                },
                {
                  fromX: 1320,
                  fromY: 420,
                  toX: 1120,
                  toY: 440,
                  label: "Independent IMF rules",
                  noteX: 1260,
                  noteY: 724,
                  startFrame: 16,
                },
              ]}
              x={0}
              y={60}
              width={1920}
              height={840}
              cutoutWidth={480}
              startFrame={0}
            />
            <SourceBadge tag="DIGITAL NORWAY" text="Compounding Permanent Savings for ~15,000 Residents" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_13_cash_fan.mp4"
          mode="fullbleed"
          kicker="COMPOUNDING PERMANENT SAVINGS · GENERATION SHIELD"
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={160}
            y={520}
            width={780}
            height={140}
            label="$26.8M / YEAR COMPOUNDING"
            startFrame={10}
            durationFrames={100}
            seed={707}
          />
          <ContrastPenTag
            text="Turning a fragile hype cycle into permanent wealth!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={12}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={708}>
            <SafeKicker label="THE SOFTWARE-MARGIN ECONOMICS OF TWO LETTERS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 234, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <HeroMetricCard tag="MARGINAL SERVER COST" sub="Issuing 1 extra .ai name costs pennies!" accent="light" width={510}>
                ~$0 COST
              </HeroMetricCard>
              <HeroMetricCard tag="WHOLESALE TOLL GATE" sub="Mandatory 2-year upfront floor!" accent="red" width={510}>
                $160 / 2YR
              </HeroMetricCard>
              <HeroMetricCard tag="SOVEREIGN MARGIN" sub="Software margins on a coral island!" accent="ink" width={510}>
                ~90% KEEP
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/ai_keycap_cutout.png"
              tag="SOFTWARE-STYLE SOVEREIGN MARGINS"
              caption="One extra DNS row costs pennies — when global demand locks onto your standard, margins resemble enterprise software!"
              left={88}
              bottom={84}
              width={1180}
            />
            <SourceBadge tag="UNIT ECONOMICS" text="Near-Zero Marginal Cost · $160 2-Yr Mandatory Gate" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={709}>
            <SafeKicker label="THE BIGGER ECONOMIC RULE · EVERY DIGITAL TOLLBOOTH" tone="ink" />
            <ForensicStamp
              topLabel="UNIVERSAL PLAYBOOK"
              text="LUCK = HALF THE GAME"
              subLabel="OWN CONTRACT · REFUSE CAPS · BANK SURPLUS"
              x={490}
              y={292}
              width={940}
              rotationDeg={-3.0}
              startFrame={10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "RULE 1", value: "OWN THE CONTRACT" },
                { label: "RULE 2", value: "REFUSE FLAT CAPS", accent: true },
                { label: "RULE 3", value: "BANK THE SURPLUS", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: economic_takeaway (1391..2012) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_02_palm_beach.mp4"
          mode="fullbleed"
          kicker="THE THREE-RULE PLAYBOOK · ISLANDS & TECH PLATFORMS ALIKE"
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/ai_keycap_cutout.png"
            label="3 RULES"
            sublabel="Own · Uncap · Bank!"
            position="top-right"
            stickerSize={196}
            startFrame={8}
            durationFrames={108}
          />
          <ContrastPenTag
            text="Issuing two letters costs pennies — software margins!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={10}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={710}>
              <SafeKicker label="KEEPING THE WEALTH · THREE NON-NEGOTIABLE RULES" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 204 }}>
                <EditorialBarChart
                  title="HOW TO *KEEP* A DIGITAL WINDFALL"
                  subtitle="Why Anguilla captured $85M+ -> $134M while luckier or larger rivals missed out"
                  rows={[
                    { label: "1. Own the Sovereign Contract (Beat .io's 1997 sell-off)", value: 100, displayValue: "OWN IT", isRed: true },
                    { label: "2. Refuse Flat-Fee Caps (Beat Tuvalu's $5M ceiling)", value: 92, displayValue: "REV-SHARE", isRed: true },
                    { label: "3. Bank Surplus While Hot (20% -> Sovereign Wealth Fund)", value: 86, displayValue: "SAVE 20%", isRed: true },
                  ]}
                  surface="ink"
                  framed={false}
                  width={1744}
                  height={620}
                  startFrame={2}
                  rowStaggerFrames={12}
                  barDurationFrames={18}
                  seed={710}
                />
              </div>
              <SourceBadge tag="NBE TAKEAWAY" text="Ownership + Uncapped Pricing + Sovereign Savings" right={88} bottom={84} dark />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={711}>
            <SafeKicker label="FROM ONE 1995 EMAIL TO PERMANENT CAPITAL" tone="ink" />
            <MarkerFlowDiagram
              title="THE FULL *ANGUILLA* CYCLE (1995–2027)"
              subtitle="Volunteer email -> sovereign $160 toll -> 7,000-ft runway -> 20% Sovereign Wealth Fund"
              layout="horizontal"
              nodes={[
                { id: "f1", label: "1995 EMAIL", sub: "$470 rent start" },
                { id: "f2", label: "$160 TOLL", sub: "1M+ active sites", isRed: true },
                { id: "f3", label: "7,000-FT", sub: "Runway & roads" },
                { id: "f4", label: "20% SWF", sub: "$26.8M/yr saved", isRed: true },
              ]}
              edges={[
                { from: "f1", to: "f2", label: "Kept .ai" },
                { from: "f2", to: "f3", label: "$134M Budg.", isRed: true },
                { from: "f3", to: "f4", label: "Digital Norway", isRed: true },
              ]}
              x={88}
              y={184}
              width={1744}
              height={460}
              startFrame={-36}
              seed={711}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/coral_island_cutout.png"
              items={[
                { label: "1995 START", value: "$470 / MO RENT" },
                { label: "2027 .AI BUDGET", value: "$134.0M (51.5%)", accent: true },
                { label: "SOVEREIGN FUND", value: "20% ($26.8M / YR)", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_15_road_roller.mp4"
          startFrom={45}
          mode="fullbleed"
          kicker="BANKING THE SURPLUS WHILE THE BOOM STILL RUNS HOT"
          badgeText="OWN · UNCAP · BANK"
          badgeSub="Getting lucky is only half the game — keeping the wealth means banking the surplus while demand runs hot."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={712}>
            <SafeKicker label="THE VERDICT · TWO LETTERS THAT REBUILT AN ISLAND" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 234, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <HeroMetricCard tag="2027 .AI BUDGET SHARE" sub="Over half of all public revenue!" accent="light" width={510}>
                51.5%
              </HeroMetricCard>
              <HeroMetricCard tag="2027 SWF DEPOSIT" sub="Compounding for future generations!" accent="ink" width={510}>
                $26.8M/YR
              </HeroMetricCard>
              <HeroMetricCard tag="NEXT EPISODE TEASE" sub="Another hidden upfront cash pool!" accent="light" width={510}>
                $1.7B
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/coral_island_cutout.png"
              tag="THE VERDICT · TWO LETTERS THAT REBUILT AN ISLAND"
              caption="100% sovereign ownership + 20% Sovereign Wealth Fund deposit turned a sudden hype wave into permanent island capital."
              left={88}
              bottom={84}
              width={1180}
            />
            <SourceBadge tag="NEXT AUDIT · EP26" text="Starbucks SEC 10-K · $1.7B Zero-Interest Float" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: ep26_starbucks_tease (2012..2453) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_11_jet_runway.mp4"
          mode="fullbleed"
          kicker="NEXT TIME ON NOT BORING ECONOMICS · EPISODE 26"
          badgeText="HIDDEN UPFRONT CASH POOLS"
          badgeSub="Speaking of upfront cash pools that work like a secret bank — next time we open Starbucks' SEC filings."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={16}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={713}>
              <SafeKicker label="NEXT EPISODE · FORM 10-K COMPANY FORENSICS" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 196, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
                <SplitFlapCounterNBE
                  label="STARBUCKS STORED-VALUE CUSTOMER FLOAT"
                  fromValue="COFFEE APP"
                  toValue="$1.7B @ 0%"
                  flipFrame={-4}
                  flipDuration={10}
                  tone="red"
                  width={840}
                  fontSize={88}
                />
                <HeroMetricCard tag="INTEREST PAID TO YOU" sub="Inside Starbucks' SEC 10-K!" accent="light" width={510}>
                  <RedPenWrap mode="circle" padX={18} padY={16} startFrame={6}>0.0%</RedPenWrap>
                </HeroMetricCard>
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 526,
                  backgroundColor: "rgba(253,253,251,0.96)",
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderLeft: `10px solid ${NBE_COLORS.red}`,
                  padding: "22px 30px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 32,
                  boxShadow: "0 18px 36px rgba(0,0,0,0.34)",
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.6, color: NBE_COLORS.red }}>
                    EPISODE 26 PREVIEW · FORM 10-K STORED-VALUE CARD LIABILITY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 32, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 6 }}>
                    Preloaded Coffee Balances Act Like a $1.7B Zero-Interest Bank.
                  </div>
                  <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 22 }}>
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>APP FLOAT: $1.7 BILLION</span>
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red }}>INTEREST PAID: 0.0%</span>
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: NBE_COLORS.muted }}>BANK DEPOSIT RATE: ~4.0%+</span>
                  </div>
                </div>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/tollgate_booth_cutout.png"
                tag="EPISODE 26 PREVIEW · SEC 10-K AUDIT"
                caption="How your everyday coffee app holds $1.7 billion of customer cash at zero percent interest."
                left={88}
                bottom={84}
                width={1140}
              />
              <SourceBadge tag="NEXT AUDIT" text="Starbucks Form 10-K · Stored Value Card Liability" right={88} bottom={84} dark />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={714}>
            <SafeKicker label="THE SECRET COFFEE BANK · ZERO PERCENT INTEREST" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="TRADITIONAL COMMERCIAL BANK"
              leftValue={4}
              leftSuffix="% INTEREST"
              leftSub="Banks pay savers interest and face strict federal deposit reserve ratios to hold customer balances"
              unitCount={6}
              unitShape="coin"
              rightEyebrow="STARBUCKS APP FLOAT"
              rightStat="$1.7B @ 0%"
              rightSub="Preloaded gift cards & app balances sit on Starbucks' balance sheet as zero-interest customer cash!"
              rightCutoutSrc="media/nbe/ai_keycap_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="COMING NEXT · EP26" text="Cracking Open Starbucks' Audited SEC Filings" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={715}>
            <SafeKicker label="EPISODE 25 COMPLETE · SOURCES IN DESCRIPTION" tone="red" />
            <ForensicStamp
              topLabel="NEXT AUDIT · EPISODE 26"
              text="$1.7B @ 0%"
              subLabel="STARBUCKS SEC 10-K · STORED-VALUE FLOAT"
              x={510}
              y={292}
              width={900}
              rotationDeg={-3.0}
              startFrame={8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/coral_island_cutout.png"
              items={[
                { label: "EP25 SOURCES", value: "IMF · ECCB · IANA · GOA" },
                { label: "NEXT EPISODE", value: "STARBUCKS 10-K FLOAT", accent: true },
                { label: "CHANNEL", value: "NOT BORING ECONOMICS" },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
