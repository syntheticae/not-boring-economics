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
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep20Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp20Chapter, sliceSubShots } from "./chapterHelpers";

const CH06 = getEp20Chapter("ch06");
const B1 = getBeat(CH06, "uninsured_deposit_overflow"); // 0..632 (632f)
const B2 = getBeat(CH06, "geographic_proximity_map"); // 632..1644 (1012f)
const B3 = getBeat(CH06, "march_2023_fragility"); // 1644..2519 (875f)

const S1 = sliceSubShots(B1, 130); // 5 shots: [127, 127, 126, 126, 126]
const S2 = sliceSubShots(B2, 130); // 8 shots: [127, 127, 127, 127, 126, 126, 126, 126]
const S3 = sliceSubShots(B3, 130); // 7 shots: [125, 125, 125, 125, 125, 125, 125]

/**
 * 8 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](127, broll_12) + S1[3](126, broll_05)
 * + S2[0](127, broll_10) + S2[2](127, broll_11) + S2[5](126, broll_04)
 * + S3[0](125, broll_09) + S3[3](125, broll_14) + S3[5](125, broll_07)
 * = 1008f (40.0% of 2519f).
 */
export const brollDurationFrames = 1008;

export const Ep20Ch06RegionalSpillover: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 16, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: uninsured_deposit_overflow (0..632) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_12.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · THE SYSTEMIC SPILLOVER TWIST"
          badgeText="REJECTED CASH MIGRATES NEXT DOOR"
          badgeSub="When America's #3 bank turns away corporate deposits, that cash doesn't vanish."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep20/deposit_stack_cutout.png"
            label="SPILLOVER EFFECT"
            sublabel="2.2% of U.S. cash!"
            position="top-right"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={611}>
            <SafeKicker label="THE $250K FDIC LINE" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1000 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                WFC Protected Retail — and Shed{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Uninsured Cash.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Flighty corporate balances above $250K flowed straight to nearby regional banks!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="WHICH DEPOSITS LEFT WELLS FARGO"
                fromValue="< $250K KEPT"
                toValue="> $250K SHED"
                flipFrame={16}
                flipDuration={14}
                tone="ink"
                width={500}
                fontSize={60}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep20/marble_bank_cutout.png"
              tag="RUAN & VIJ (OCT 2024)"
              caption="Corporate treasurers favor nearby banks where they already hold credit lines."
              right={88}
              bottom={132}
              width={620}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={612}>
            <SafeKicker label="EMPIRICAL RESEARCH · FDIC BRANCH & CALL REPORTS" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="TIANYU RUAN & SIDDHARTH VIJ · WORKING PAPER (OCT 2024)"
              filingMeta="UNINTENDED CONSEQUENCES OF BANK ASSET CAPS (UGA / SMU)"
              excerptLines={[
                {
                  text: "The asset cap forced Wells Fargo to leave a deposit gap equal to",
                  highlightPhrase: "deposit gap equal to",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "2.2% of aggregate U.S. bank deposits by 2021 — disproportionately",
                  highlightPhrase: "2.2% of aggregate U.S. bank deposits",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "shedding large uninsured corporate balances to geographically close rivals.",
                },
              ]}
              marginNote="Tracked across every U.S. county!"
              x={140}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="ACADEMIC STUDY" text="Ruan & Vij (2024) · FDIC Summary of Deposits" left={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_05.mp4"
          mode="fullbleed"
          kicker="DEPOSIT BANKING IS SURPRISINGLY LOCAL"
          badgeText="WEST COAST & SUNBELT"
          badgeSub="Wells Fargo dominated California & Sunbelt markets — right where regional cash surged."
        >
          <BrollFloatingStatChartNBE
            title="AGGREGATE U.S. DEPOSIT GAP"
            unitLabel="RUAN & VIJ (2024)"
            bars={[
              { label: "WFC Gap by 2021", value: 2.2, displayValue: "2.2% OF U.S.", isRed: true },
              { label: "FDIC Insured Cap", value: 0.9, displayValue: "$250K / ACCT" },
            ]}
            position="top-right"
            tone="paper"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={614}>
            <SafeKicker label="THE LOCAL DEPOSIT SPILLOVER RECEIPT" tone="red" />
            <ThermalReceipt
              header="UNINSURED CASH MIGRATION"
              subHeader="FDIC BRANCH AUDIT (2018–2021)"
              items={[
                { label: "WFC DEPOSIT GAP (2021)", price: "2.2% OF U.S." },
                { label: "INSURED RETAIL ACCOUNTS", price: "PROTECTED" },
                { label: "UNINSURED CORPORATE CASH", price: "SHED NEXT DOOR" },
                { label: "RATE PAID BY REGIONALS", price: "NEAR ZERO" },
              ]}
              circleIndex={0}
              circleStartFrame={8}
              printStartFrame={-40}
              x={88}
              y={208}
              width={780}
              rotationDeg={-1.1}
              footer="SOURCE: RUAN & VIJ (OCT 2024) · FDIC CALL REPORTS"
            />
            <div style={{ position: "absolute", right: 88, top: 244 }}>
              <HeroMetricCard tag="U.S. DEPOSIT SHARE GAP" sub="Forced off WFC's ledger by 2021" accent="red" width={490}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>2.2%</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: geographic_proximity_map (632..1644) ==================== */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_10.mp4"
          mode="fullbleed"
          kicker="CALIFORNIA & THE WEST COAST FOOTPRINT"
          badgeText="SAN FRANCISCO EPICENTER"
          badgeSub="Smaller regional lenders sitting right next to Wells Fargo branches soaked up the flood."
        />
      </Sequence>

      {/* S2[1]: V5.0 SELECTIVE MOTION — ForensicMapCanvas (Cream surface: California/West Coast spillover) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <ForensicMapCanvas
            surface="cream"
            eyebrow="FDIC BRANCH MAP · RUAN & VIJ (2024)"
            title="Where Wells Fargo's Rejected Corporate Cash Migrated"
            center={[-98, 37]}
            scale={1180}
            pins={[
              { name: "San Francisco (WFC HQ)", lon: -122.42, lat: 37.77, tag: "$1.95T CAP WALL", isRed: true, revealFrame: 0 },
              { name: "Sunbelt & West Regionals", lon: -101.5, lat: 31.8, tag: "2.2% UNINSURED SPILL", isRed: false, revealFrame: 0 },
              { name: "Wall Street / East", lon: -74.0, lat: 40.71, tag: "JPM +$962B", isRed: true, revealFrame: 2 },
            ]}
            arcs={[
              { from: [-122.42, 37.77], to: [-101.5, 31.8], startFrame: 0, durationFrames: 18 },
              { from: [-122.42, 37.77], to: [-74.0, 40.71], label: "RIVAL DEPOSIT GAIN", startFrame: 2, durationFrames: 20 },
            ]}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_11.mp4"
          mode="fullbleed"
          kicker="ZERO-RATE ILLUSION · 2020–2021"
          badgeText="LOOKED LIKE FREE WINNERS"
          badgeSub="Regional lenders didn't even have to raise deposit rates to collect billions in corporate cash."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={623}>
            <SafeKicker label="THE UNINSURED CONCENTRATION SPLIT" tone="red" />
            <MarkerSplitBar
              title="Sticky Insured Retail Stayed — Flighty Uninsured Corporate Cash Left"
              subtitle="DEPOSIT COMPOSITION SHIFT AT REGIONAL BANKS NEAR WELLS FARGO BRANCHES"
              segments={[
                { label: "Protected Retail (< $250K)", value: 58, displayValue: "STAYED AT WFC" },
                { label: "Flighty Uninsured (> $250K)", value: 42, displayValue: "SPILLED NEXT DOOR", isRed: true },
              ]}
              x={88}
              y={236}
              width={1744}
              height={380}
              startFrame={-36}
            />
            <SourceBadge tag="FDIC DATA" text="Smaller, less-hedged regional banks absorbed uninsured flighty deposits" left={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* S2[4]: ~50% midpoint of Ch06 (1259f) — ForensicMapCanvas (Ink surface!) */}
      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <ForensicMapCanvas
            surface="ink"
            eyebrow="PROXIMITY AUDIT · FDIC COUNTY DATA"
            title="Closer to Wells Fargo = Higher Uninsured Deposit Risk"
            center={[-100, 38]}
            scale={1180}
            pins={[
              { name: "WFC West Coast Core", lon: -122.42, lat: 37.77, tag: "CAP EPICENTER", isRed: true, revealFrame: 0 },
              { name: "Sunbelt Regional Peers", lon: -101.5, lat: 31.8, tag: "STEEPER OUTFLOWS", isRed: true, revealFrame: 0 },
              { name: "NYC Money Centers", lon: -74.0, lat: 40.71, tag: "STRESS-TESTED", isRed: false, revealFrame: 4 },
            ]}
            arcs={[
              { from: [-122.42, 37.77], to: [-101.5, 31.8], label: "HOT CORPORATE CASH", startFrame: 0, durationFrames: 20 },
            ]}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_04.mp4"
          mode="fullbleed"
          kicker="LESS REGULATED · LESS HEDGED"
          badgeText="SMALLER BALANCE SHEETS"
          badgeSub="Regional banks under $250B didn't face the same stress-test rules as mega-banks."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={626}>
            <SafeKicker label="THE REGIONAL BALANCE-SHEET VULNERABILITY" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep20/marble_bank_cutout.png"
              noteColor="#FAFAF7"
              arrowColor={NBE_COLORS.red}
              callouts={[
                { fromX: 430, fromY: 420, toX: 630, toY: 465, label: "Loaded on >$250K cash", noteX: 90, noteY: 345, startFrame: 6 },
                { fromX: 1410, fromY: 410, toX: 1265, toY: 460, label: "Zero rate hikes!", noteX: 1365, noteY: 292, startFrame: 12 },
              ]}
              x={575}
              y={260}
              cutoutWidth={770}
              startFrame={-8}
              stickerBorderPx={0}
            />
            <SourceBadge tag="2020–2021" text="Two years of near-zero rates masked the hidden duration risk" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={627}>
            <SafeKicker label="THEN THE FED HIKED RATES IN 2022–2023" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 820 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Fastest Rate Hikes in 40 Years Exposed Every Uninsured Dollar.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                When Treasuries jumped to 5%, corporate cash bolted in hours!
              </div>
            </div>
            <ThermalReceipt
              header="2022–2023 RATE SHOCK"
              subHeader="WHY SPILLOVER BECAME FRAGILITY"
              items={[
                { label: "2020–21 FED FUNDS RATE", price: "0.00%–0.25%" },
                { label: "2023 PEAK FED FUNDS", price: "5.25%–5.50%" },
                { label: "UNINSURED FLIGHT SPEED", price: "SAME-DAY WIRE" },
              ]}
              circleIndex={2}
              circleStartFrame={8}
              printStartFrame={-40}
              x={1110}
              y={220}
              width={722}
              rotationDeg={1.2}
              footer="SOURCE: FEDERAL RESERVE · RUAN & VIJ (2024)"
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: march_2023_fragility (1644..2519) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_09.mp4"
          mode="fullbleed"
          kicker="MARCH 2023 · REGIONAL BANKING STRESS"
          badgeText="SHARPER DEPOSIT OUTFLOWS"
          badgeSub="Banks geographically closer to Wells Fargo branches saw steeper deposit flight & equity drops."
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={88}
            y={772}
            width={560}
            height={54}
            startFrame={8}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S3[1]: ~75% sampled still (1889f) — MarkerFlowDiagram of Systemic Risk Chain */}
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={631}>
              <SafeKicker label="THE UNINTENDED SYSTEMIC RISK CHAIN" tone="red" />
              <MarkerFlowDiagram
                title="How Capping One Stress-Tested Giant Shook Smaller Neighbors"
                subtitle="RUAN & VIJ (2024) EMPIRICAL CAUSAL PATHWAY (2018 → MARCH 2023)"
                layout="horizontal"
                nodes={[
                  { id: "c1", label: "WFC $1.95T CAP", sub: "Giant bank sheds cash" },
                  { id: "c2", label: "LOCAL SPILLOVER", sub: "Uninsured >$250K flows", isRed: true },
                  { id: "c3", label: "2022–23 HIKES", sub: "Rates leap 0% → 5.5%" },
                  { id: "c4", label: "REGIONAL STRESS", sub: "Sharper runs & drops", isRed: true },
                ]}
                edges={[
                  { from: "c1", to: "c2", label: "2.2% U.S. Gap", isRed: true },
                  { from: "c2", to: "c3", label: "Unhedged" },
                  { from: "c3", to: "c4", label: "March 2023", isRed: true },
                ]}
                x={88}
                y={192}
                width={1744}
                height={660}
                startFrame={-36}
              />
              <SourceBadge tag="SYSTEMIC LESSON" text="Regulation doesn't erase cash — it reroutes it across the grid" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={632}>
            <SafeKicker label="EMPIRICAL FINDING · 2023 CRISIS EXPOSURE" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="RUAN & VIJ (OCTOBER 2024) · EMPIRICAL RESULTS"
              filingMeta="PROXIMITY TO WELLS FARGO BRANCHES & 2023 STRESS"
              excerptLines={[
                {
                  text: "Regional banks geographically closer to Wells Fargo held higher",
                  highlightPhrase: "geographically closer to Wells Fargo",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "shares of uninsured deposits, experienced sharper deposit outflows",
                  highlightPhrase: "sharper deposit outflows",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "as rates climbed, and suffered steeper stock declines in March 2023.",
                  highlightPhrase: "steeper stock declines in March 2023",
                  highlightColor: "red",
                  highlightFrame: 18,
                },
              ]}
              marginNote="Unintended spillover of a single-bank cap!"
              x={140}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="EVIDENCE" text="FDIC Summary of Deposits & Call Reports (2018–2023)" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_14.mp4"
          mode="fullbleed"
          kicker="THE POLICY PARADOX"
          badgeText="STRESS-TESTED → LESS HEDGED"
          badgeSub="Pushing hot cash out of a heavily regulated giant landed it on smaller, lighter-regulated books."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={634}>
            <SafeKicker label="THE WATERBED EFFECT IN REGULATION" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1000 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Press Down on One Giant — and Risk{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Bulges Next Door.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                After 7.3 years and 13 closed orders, the Fed finally pulled the plug on the cap!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="REGIONAL DEPOSIT PROFILE"
                fromValue="2020: FREE CASH"
                toValue="2023: FLIGHT RISK"
                flipFrame={16}
                flipDuration={14}
                tone="paper"
                width={500}
                fontSize={56}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep20/deposit_stack_cutout.png"
              tag="WATERBED MECHANISM"
              caption="Hot corporate deposits don't disappear — they hunt for the nearest open balance sheet."
              right={88}
              bottom={132}
              width={620}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_07.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · JUNE 3, 2025 TO Q3 2026"
          badgeText="THE CAGE FINALLY OPENED"
          badgeSub="What happened the very quarter the Federal Reserve lifted Wells Fargo's cap?"
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={636}>
            <SafeKicker label="NEXT · THE 2025–2026 UNSHACKLED SPRINT" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 226, width: 820 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.03 }}>
                7 Years, 4 Months, 13 Consent Orders Closed.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.red, marginTop: 26 }}>
                Open the Q3 2026 Form 10-Q — and watch the compressed spring snap!
              </div>
            </div>
            <ForensicStamp
              topLabel="FEDERAL RESERVE · JUNE 3, 2025"
              text="CAP LIFTED"
              subLabel="+$323B ASSET BREAKOUT IN 15 MONTHS"
              startFrame={6}
              x={980}
              y={254}
              width={780}
              rotationDeg={-3.5}
              color={NBE_COLORS.red}
            />
            <CutoutSpecimenStrip
              src="media/ep20/vault_clamp_cutout.png"
              tag="CHAPTER 07 · Q3 2026 DATA"
              caption="Next: audited FY2025 10-K & Q3 2026 10-Q numbers show where every new dollar went."
              right={88}
              bottom={132}
              width={620}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
