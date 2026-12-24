import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { AlphabetCashDiorama } from "../../../components/nbe/AlphabetCashDiorama";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerDonutChart, MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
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

const CH06 = getEp08Chapter("ch06");
const B1 = getBeat(CH06, "cloud_rocket"); // 0..985
const B2 = getBeat(CH06, "backlog_loop"); // 985..2131
const B3 = getBeat(CH06, "diorama_backlog"); // 2131..2828

const S1 = sliceSubShots(B1, 145); // [141×5, 140×2]
const S2 = sliceSubShots(B2, 145); // [144×2, 143×6]
const S3 = sliceSubShots(B3, 145); // [140×2, 139×3]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](141) + S1[4](141) = 282
 * B2: S2[0](144) + S2[3](143) + S2[6](143) = 430
 * B3: S3[1](140) + S3[3](139) = 279
 * Total = 991f (35.0% of 2828f).
 */
export const brollDurationFrames = 991;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep08Ch06The561BillionBet: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 20 },
    { frame: B2.startFrame + S2[5].startFrame + 14, src: "audio/sfx/sfx_card_slap.wav", volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 8, src: "audio/sfx/cinema_riser.wav", volume: 0.24, durationFrames: 34 },
    { frame: B3.startFrame + S3[4].startFrame + 12, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 948, endFrame: 966, fadeFrames: 5 },
          { startFrame: 2094, endFrame: 2112, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: cloud_rocket (0..985) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_09_boardroom_audit.mp4"
          startFrom={12}
          brightness={1.15}
          mode="fullbleed"
          kicker="CHAPTER 06 · THE OTHER SIDE OF THE LEDGER"
          markerNote="Why did Berkshire still bet $10 billion?"
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={172}>
            <SafeKicker label="GOOGLE CLOUD · 9M 2026 SURGE" tone="red" left={88} top={112} />
            <MarkerChart
              title="Google Cloud Revenue & Operating Profit ($ Billions)"
              subtitle="9M revenue jumped +84% YoY — operating profit more than tripled (+209%)"
              data={[
                { label: "9M25 Rev", value: 41.0, displayValue: "$41.0B" },
                { label: "9M26 Rev", value: 75.5, displayValue: "$75.5B", isRed: true },
                { label: "9M25 OpInc", value: 8.6, displayValue: "$8.6B" },
                { label: "9M26 OpInc", value: 26.5, displayValue: "$26.5B", isRed: true },
              ]}
              x={88}
              y={215}
              width={1180}
              height={595}
              seed={172}
            />
            <div style={{ position: "absolute", left: 1320, top: 270 }}>
              <HeroMetricCard tag="CLOUD MARGIN" sub="Up from 20.9% a year ago" accent="red" width={480}>
                35.1%
              </HeroMetricCard>
            </div>
            <SourceBadge tag="SEGMENT TABLE" text="Google Cloud Q3 2026 alone: $30.7B (+102.6% YoY)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={173}>
            <SafeKicker label="Q3 2026 CLOUD ACCELERATION" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="GOOGLE CLOUD SCOREBOARD"
              subHeader="Q3 2026 FORM 10-Q"
              footer="OPERATING PROFIT MORE THAN 3×"
              framesPerLine={1}
              items={[
                { label: "9M 2026 Revenue", price: "$75.5B" },
                { label: "9M YoY Growth", price: "+84.0%" },
                { label: "Q3 2026 Revenue Alone", price: "$30.7B" },
                { label: "Q3 YoY Growth", price: "+102.6%" },
                { label: "9M Operating Profit", price: "$26.5B" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              x={140}
              y={210}
              width={700}
              rotationDeg={-1.3}
            />
            <div style={{ position: "absolute", left: 970, top: 270 }}>
              <HeroMetricCard tag="Q3 CLOUD GROWTH" sub="More than doubled YoY" accent="ink" width={500}>
                +103%
              </HeroMetricCard>
            </div>
            <SourceBadge tag="Q3 2026 10-Q" text="Google Cloud segment revenue & operating income" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={174}>
            <SafeKicker label="MARGIN EXPANSION" tone="ink" left={88} top={112} />
            <MarkerSplitBar
              title="Google Cloud Operating Margin Jump (9M 2026)"
              subtitle="35.1% operating margin — rivaling enterprise software monopolies"
              segments={[
                { label: "Cloud Operating Profit (35.1%)", value: 35.1, displayValue: "35.1%", isRed: true },
                { label: "Cloud Costs & Infra (64.9%)", value: 64.9, displayValue: "64.9%" },
              ]}
              x={88}
              y={235}
              width={1180}
              height={460}
            />
            <ForensicStamp
              topLabel="9M CLOUD PROFIT"
              text="$26.5B"
              subLabel="Tripled from $8.6B in 9M 2025"
              x={1320}
              y={330}
              width={480}
              startFrame={16}
              rotationDeg={-3}
            />
            <SourceBadge tag="SEGMENT TABLE" text="Q3 2026 10-Q · Google Cloud" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_04_silicon_cpu.mp4"
          startFrom={12}
          mode="fullbleed"
          kicker="NOW OPEN NOTE 2"
          markerNote="Remaining Performance Obligations."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={176}>
            <SafeKicker label="THE $567.7B CONTRACTED PIPELINE" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="REMAINING OBLIGATIONS"
              subHeader="NOTE 2 · AS OF SEP 30, 2026"
              footer=">55% RECOGNIZED WITHIN 24 MONTHS"
              framesPerLine={1}
              items={[
                { label: "Total Contracted Backlog", price: "$567.7B" },
                { label: "Google Cloud Backlog", price: "$560.8B" },
                { label: "Expected Next 24 Months", price: ">55%" },
                { label: "Related-Party Crux AI", price: "$16.8B" },
              ]}
              circleIndex={1}
              circleStartFrame={16}
              x={560}
              y={220}
              width={780}
              rotationDeg={-1.1}
            />
            <SourceBadge tag="NOTE 2 · RPO" text="Alphabet Q3 2026 Form 10-Q" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={177}>
            <SafeKicker label="HALF A TRILLION SIGNED" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 240, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.1 }}>
                <span style={{ display: "inline-block", marginRight: 16 }}>
                  <RedPenWrap mode="circle" startFrame={0} padX={14} padY={10} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>$560.8B</span>
                  </RedPenWrap>
                </span>
                locked inside Google Cloud backlog—
                <div style={{ marginTop: 22 }}>with one forensic footnote underneath.</div>
              </div>
            </div>
            <ForensicStamp
              topLabel="NOTE 2 · RELATED-PARTY JV"
              text="CRUX AI · $16.8B"
              subLabel="Backed by $5B equity + $10B energy backstop"
              x={110}
              y={540}
              width={700}
              startFrame={0}
              rotationDeg={-2.2}
            />
            <div style={{ position: "absolute", left: 1240, top: 505 }}>
              <HeroMetricCard tag="RECOGNIZED IN 24 MO" sub="Over half of Cloud RPO" accent="red" width={480} startFrame={0}>
                &gt;55%
              </HeroMetricCard>
            </div>
            <SourceBadge tag="NOTE 2 FOOTNOTE" text="Check the related-party JV disclosure" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: backlog_loop (985..2131) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_08_audit_desk.mp4"
          startFrom={10}
          mode="fullbleed"
          kicker="NOTE 2 · CONTRACTED BACKLOG"
          markerNote="Over 55% expected within 24 months."
          badgeText="$560.8B"
          badgeSub="Google Cloud RPO"
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={182}>
              <SafeKicker label="THE RELATED-PARTY FOOTNOTE · CRUX AI" tone="red" left={88} top={112} />
              <EvidenceHighlightCard
                sourceHeader="ALPHABET INC. · Q3 2026 FORM 10-Q · NOTE 2"
                filingMeta="Remaining Performance Obligations & Related-Party JV Disclosure"
                excerptLines={[
                  {
                    text: "Total remaining performance obligations reached $567.7 billion ($560.8 billion in Google Cloud), with over 55% expected to be recognized over the next 24 months.",
                    highlightPhrase: "$560.8 billion in Google Cloud",
                    highlightColor: "red",
                    highlightFrame: 14,
                  },
                  {
                    text: "Includes $16.8 billion from a multi-year commercial agreement with unconsolidated JV Crux AI, where Alphabet committed up to $5.0 billion in equity plus $10.0 billion in energy & data-center backstops.",
                    highlightPhrase: "$16.8 billion from a multi-year commercial agreement",
                    highlightColor: "red",
                    highlightFrame: 42,
                  },
                ]}
                marginNote="Circular AI vendor financing!"
                x={120}
                y={225}
                width={1620}
                rotationDeg={-0.7}
              />
              <SourceBadge tag="NOTE 2 · 10-Q" text="Crux AI unconsolidated related-party joint venture" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={183}>
            <SafeKicker label="CIRCULAR VENDOR FINANCING LOOP" tone="red" left={88} top={112} />
            <MarkerFlowDiagram
              title="How Related-Party AI Backlog Loops Work (Note 2)"
              subtitle="Alphabet commits equity & energy backstops to Crux AI → Crux signs $16.8B Cloud deal"
              layout="loop"
              nodes={[
                { id: "goog", label: "ALPHABET", sub: "Cloud & Balance Sheet" },
                { id: "crux", label: "CRUX AI (JV)", sub: "Unconsolidated JV", isRed: true },
                { id: "rpo", label: "CLOUD RPO", sub: "+$16.8B Backlog" },
              ]}
              edges={[
                { from: "goog", to: "crux", label: "$5B Eq + $10B Backstop", isRed: true },
                { from: "crux", to: "rpo", label: "$16.8B Deal" },
                { from: "rpo", to: "goog", label: "Booked Backlog" },
              ]}
              x={88}
              y={215}
              width={1180}
              height={600}
            />
            <div style={{ position: "absolute", left: 1320, top: 270 }}>
              <HeroMetricCard tag="CRUX AI BACKLOG" sub="Backed by $15B Alphabet support" accent="ink" width={480}>
                $16.8B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="NOTE 2 · 10-Q" text="Not every backlog dollar is pure outside cash" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_09_boardroom_audit.mp4"
          startFrom={22}
          mode="split"
          side="right"
          kicker="FORENSIC NUANCE"
          markerNote="Read every footnote underneath big numbers."
        >
          <SafeKicker label="BACKLOG QUALITY CHECK" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="RELATED-PARTY SHARE" sub="~3% of $560.8B Cloud RPO" accent="light" width={480}>
              $16.8B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Big backlog — real circular caveat" left={88} bottom={125} tone="red" fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={185}>
              <SafeKicker label="BACKLOG COMPOSITION · NOTE 2" tone="ink" left={88} top={112} />
              <MarkerDonutChart
                title="Google Cloud $560.8B Backlog Breakdown (Sep 2026)"
                subtitle="Massive external demand — plus $16.8B related-party JV (Crux AI)"
                slices={[
                  { label: "External Cloud RPO", value: 544.0, displayValue: "$544.0B" },
                  { label: "Crux AI (Related-Party JV)", value: 16.8, displayValue: "$16.8B", isRed: true },
                ]}
                centerLabel="$561B"
                centerSub="CLOUD RPO"
                x={88}
                y={205}
                width={1160}
                height={635}
                seed={185}
              />
              <ForensicStamp
                topLabel="TIMING GAP"
                text="CASH FIRST"
                subLabel=">55% recognized over 24+ months"
                x={1320}
                y={330}
                width={480}
                startFrame={8}
                rotationDeg={-3}
              />
              <SourceBadge tag="NOTE 2 & NOTE 6" text="Upfront hardware cash vs. multi-year RPO" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={186}>
            <SafeKicker label="THE TIMING EQUATION" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="UPFRONT VS. FUTURE"
              subHeader="THE LARGEST BET IN TECH"
              footer="DEPRECIATION CLOCK TICKING"
              framesPerLine={1}
              items={[
                { label: "9M Hardware Cash Out", price: "$132.0B" },
                { label: "Total Long-Term Debt", price: "$125.1B" },
                { label: "Cloud Backlog (RPO)", price: "$560.8B" },
                { label: "Recognized in 24 Mo.", price: ">55%" },
              ]}
              circleIndex={2}
              circleStartFrame={16}
              x={560}
              y={220}
              width={780}
              rotationDeg={-1.2}
            />
            <SourceBadge tag="Q3 2026 10-Q" text="Alphabet Balance Sheet + Note 2 RPO" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_12_power_grid.mp4"
          startFrom={16}
          mode="fullbleed"
          kicker="BUILD POWER PLANTS FIRST"
          markerNote="Collect contracted revenue later."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={188}>
            <SafeKicker label="PUT THE GAMBLE IN 3D" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 255, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.08 }}>
                $125B in debt + $132B in upfront silicon
                <div style={{ marginTop: 22 }}>
                  <RedPenWrap mode="underline" startFrame={14} padX={8} padY={12} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>stacked against $561B in future contracts.</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <SourceBadge tag="BRIGHT STUDIO 3D" text="Next: Debt & CapEx vs. Backlog scale" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: diorama_backlog (2131..2828) ==================== */}
      {/* 3D Still F2: frame 2131 + 69 = 2200 inside S3[0] (2131..2271) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
          <div style={{ position: "absolute", left: 120, top: 196 }}>
            <AlphabetCashDiorama
              mode="debt_vs_backlog"
              width={1680}
              height={740}
              title="BRIGHT STUDIO 3D · THE $561B TIMING GAMBLE"
              subtitle="$125B Debt + $132B CapEx Paid Today vs. $561B Cloud Backlog Tower"
              startFrame={0}
              sweepDurationFrames={S3[0].durationFrames}
              zoomScale={1}
              showCallouts={true}
            />
          </div>
          <SafeKicker label="DEBT & CAPEX TODAY VS. BACKLOG TOMORROW (3D)" tone="red" left={88} top={112} />
          <SourceBadge tag="TRACK 1 · 3D" text="Note 2 ($560.8B RPO) vs. Note 6 ($125.1B Debt)" right={88} bottom={44} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_03_microchip_board.mp4"
          startFrom={20}
          mode="fullbleed"
          kicker="RACE AGAINST DEPRECIATION"
          markerNote="Chips wear out in 5–6 years."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
          <div style={{ position: "absolute", left: 120, top: 196 }}>
            <AlphabetCashDiorama
              mode="debt_vs_backlog"
              width={1680}
              height={740}
              title="THE LARGEST TIMING MISMATCH IN CORPORATE HISTORY"
              subtitle="Spend cash first — pray contracted revenue outruns silicon decay"
              startFrame={0}
              sweepDurationFrames={S3[2].durationFrames}
              zoomScale={1.06}
              showCallouts={true}
            />
          </div>
          <SafeKicker label="THE CLOCK IS RUNNING" tone="ink" left={88} top={112} />
          <SourceBadge tag="Q3 2026 10-Q" text="Cash out today vs. future Cloud recognition" right={88} bottom={44} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_11_crane_buildout.mp4"
          startFrom={24}
          mode="fullbleed"
          kicker="NOT JUST GOOGLE"
          markerNote="Zoom out across all five tech giants."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={195}>
            <SafeKicker label="FINAL CHAPTER · BIG TECH SCOREBOARD" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 255, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.08 }}>
                Spend cash first. Build power plants today.
                <div style={{ marginTop: 22 }}>
                  <RedPenWrap mode="underline" startFrame={14} padX={8} padY={12} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>And hope revenue beats chip decay.</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <SourceBadge tag="CH06 → CH07" text="5-Giant 2026 SEC EDGAR Peer Audit" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
