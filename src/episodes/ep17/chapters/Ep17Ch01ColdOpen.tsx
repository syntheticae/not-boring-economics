import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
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
import { PnLStatement } from "../../../components/nbe/PnLStatement";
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
} from "../components/ep17Ui";
import { buildBeatSfx, getBeat, getEp17Chapter, sliceSubShots } from "./chapterHelpers";

const CH01 = getEp17Chapter("ch01");
const B1 = getBeat(CH01, "swivel_awkwardness"); // 0..836 (836f)
const B2 = getBeat(CH01, "blame_the_cafe_myth"); // 836..1570 (734f)
const B3 = getBeat(CH01, "forensic_roadmap"); // 1570..2412 (842f)

const S1 = sliceSubShots(B1, 140); // 6 shots: [140, 140, 139, 139, 139, 139]
const S2 = sliceSubShots(B2, 140); // 6 shots: [123, 123, 122, 122, 122, 122]
const S3 = sliceSubShots(B3, 142); // 6 shots: [141, 141, 140, 140, 140, 140]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](140, broll_01_cafe_barista) + S1[4](139, broll_03_espresso_shot)
 * + S2[0](123, broll_08_bakery_counter) + S2[3](122, broll_16_cafe_cup_table)
 * + S3[0](141, broll_17_laptop_typing) + S3[4](140, broll_14_hundred_bills)
 * = 805f (33.4% of 2412f).
 */
export const brollDurationFrames = 805;

/** Opening Archetype: PriceTagParadoxSplit — $5 twelve-second iced coffee vs. -$220M subsidized 25% tip screen on 0–5s live footage. */
const PriceTagParadoxOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leftP = spring({ frame, fps, config: { damping: 14, stiffness: 215, mass: 0.78 } });
  const rightP = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 225, mass: 0.74 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 186,
        display: "flex",
        alignItems: "stretch",
        justifyContent: "space-between",
        gap: 40,
        zIndex: 32,
      }}
    >
      {/* Left: $5.00 Twelve-Second Iced Coffee Tag */}
      <div
        style={{
          flex: 1.05,
          backgroundColor: "rgba(253,253,251,0.97)",
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `14px solid ${NBE_COLORS.ink}`,
          padding: "24px 30px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.44)",
          transform: `translateY(${((1 - leftP) * 32).toFixed(1)}px) rotate(-0.7deg)`,
          opacity: Math.min(1, leftP * 1.6),
          display: "flex",
          alignItems: "center",
          gap: 22,
        }}
      >
        <Img
          src={staticFile("media/ep17/iced_coffee_cup_cutout.png")}
          style={{
            width: 172,
            height: 216,
            objectFit: "contain",
            flexShrink: 0,
            filter: "drop-shadow(0 16px 24px rgba(17,17,17,0.28))",
          }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.7, color: NBE_COLORS.muted, marginBottom: 18 }}>
            12-SECOND COUNTER HANDOFF
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 100, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginBottom: 14 }}>
            $5.00
          </div>
          <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 36, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
            No booth, no menu — yet the screen swivels for +25%!
          </div>
        </div>
      </div>

      {/* Right: Subsidized POS Tip Terminal Paradox Slab */}
      <div
        style={{
          flex: 1.12,
          backgroundColor: "rgba(17,17,17,0.95)",
          border: `4px solid ${NBE_COLORS.red}`,
          borderTop: `14px solid ${NBE_COLORS.red}`,
          padding: "24px 30px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.46)",
          transform: `translateY(${((1 - rightP) * 28).toFixed(1)}px) rotate(0.8deg)`,
          opacity: Math.min(1, rightP * 1.6),
          display: "flex",
          alignItems: "center",
          gap: 22,
        }}
      >
        <Img
          src={staticFile("media/ep17/pos_tip_screen_cutout.png")}
          style={{
            width: 184,
            height: 212,
            objectFit: "contain",
            flexShrink: 0,
            filter: "drop-shadow(0 16px 26px rgba(0,0,0,0.45))",
          }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.7, color: "rgba(255,255,255,0.88)", marginBottom: 28 }}>
            TOAST FY25 10-K HARDWARE LINE
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 96, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginBottom: 16 }}>
            <RedPenWrap mode="circle" startFrame={10} padX={16} padY={11} color={NBE_COLORS.red}>
              <span>-$220M</span>
            </RedPenWrap>
          </div>
          <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 36, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.04 }}>
            Sold at a -122% loss across 1 in 5 U.S. restaurants!
          </div>
        </div>
      </div>
    </div>
  );
};

export const Ep17Ch01ColdOpen: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.24, durationFrames: 34 },
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc={CH01.bgmSrc}
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 820, endFrame: 836, fadeFrames: 5 },
          { startFrame: 1554, endFrame: 1570, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: swivel_awkwardness (0..836) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_01_cafe_barista.mp4"
            mode="fullbleed"
            kicker="COMPANY FORENSICS · TOAST, INC. (NYSE: TOST) FORM 10-K AUDIT"
          />
          <PriceTagParadoxOpen />
          <ContrastPenTag
            text="Why lose $220M a year putting 25% tip screens on cafe counters?"
            left={88}
            bottom={116}
            fontSize={44}
            tone="ink"
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={11}>
            <SafeKicker label="THE TWELVE-SECOND COUNTER COFFEE ORDER" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep17/iced_coffee_cup_cutout.png"
              backgroundWord="12 SEC"
              backgroundWordColor={NBE_COLORS.red}
              x={88}
              y={170}
              width={1060}
              height={760}
              cutoutWidth={440}
            />
            <div style={{ position: "absolute", right: 88, top: 274 }}>
              <HeroMetricCard tag="TABLE SERVICE DELIVERED" sub="Cup, ice, cold brew, snap-on lid!" accent="light">
                0 BOOTHS
              </HeroMetricCard>
            </div>
            <SourceBadge tag="CHECKOUT RITUAL" text="MATTE-BLACK TOUCHSCREEN SWIVELS STRAIGHT TOWARD YOUR CHEST" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <DeskCameraCanvas
            worldWidth={1920}
            worldHeight={1080}
            keyframes={[
              { frame: 0, fx: 940, fy: 540, zoom: 1.01 },
              { frame: S1[2].durationFrames - 8, fx: 980, fy: 540, zoom: 1.03 },
            ]}
          >
            <ThermalReceipt
              header="NEIGHBORHOOD CAFE COUNTER"
              subHeader="12-SECOND COLD BREW ORDER"
              items={[
                { label: "16oz Iced Cold Brew", price: "$5.00" },
                { label: "Waiter Table Service", price: "$0.00" },
                { label: "Default Center Tile", price: "+25%" },
                { label: "Swivel Tip Prompt", price: "+$1.25" },
              ]}
              circleIndex={2}
              circleStartFrame={8}
              printStartFrame={-45}
              x={110}
              y={195}
              width={560}
              rotationDeg={-1.5}
            />
            <MarkerSplitBar
              title="What Lights Up When the Screen Spins Around"
              subtitle="THREE GIANT PRESET TILES vs. ONE TINY ESCAPE BUTTON"
              segments={[
                { label: "20% Tile", value: 30, displayValue: "20%" },
                { label: "25% Center", value: 34, displayValue: "25%", isRed: true },
                { label: "30% Tile", value: 30, displayValue: "30%" },
                { label: "No Tip", value: 6, displayValue: "TINY" },
              ]}
              x={740}
              y={278}
              width={1060}
              height={360}
              startFrame={-12}
            />
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={14}>
            <SafeKicker label="THE ONE-SECOND CHECKOUT PRESSURE CHAMBER" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep17/pos_tip_screen_cutout.png"
              x={88}
              y={170}
              width={1744}
              height={760}
              cutoutWidth={480}
              callouts={[
                {
                  fromX: 460,
                  fromY: 260,
                  toX: 690,
                  toY: 320,
                  label: "20% · 25% · 30% tiles fill the screen",
                  noteX: 110,
                  noteY: 215,
                  startFrame: 6,
                },
                {
                  fromX: 1280,
                  fromY: 540,
                  toX: 1050,
                  toY: 465,
                  label: "Entire coffee line watching behind you!",
                  noteX: 1170,
                  noteY: 575,
                  startFrame: 14,
                },
              ]}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_03_espresso_shot.mp4"
            mode="fullbleed"
            kicker="PEW RESEARCH CENTER · 72% OF AMERICANS SEE MORE TIP PROMPTS"
            markerNote="Hunting for the tiny 'No Tip' corner button feels like a public confession."
          />
          <ContrastPenTag text="Millions tap 25% in one second and walk out annoyed!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={16}>
            <SafeKicker label="THE PUBLIC GUILT-TIPPING SURGE" tone="ink" />
            <MarkerChart
              title="U.S. Tipping Fatigue & Digital Screen Exposure"
              subtitle="PEW RESEARCH CENTER NATIONAL SURVEY · AMERICANS REPORTING MORE TIP SCREENS"
              data={[
                { label: "See More Prompts", value: 72, displayValue: "72%", isRed: true },
                { label: "Oppose Auto-Tips", value: 72, displayValue: "72%" },
                { label: "Counter Cafe Tip", value: 25, displayValue: "25% TAP" },
                { label: "Old Cash Jar", value: 5, displayValue: "$0.25" },
              ]}
              maxValue={85}
              x={88}
              y={198}
              width={1080}
              height={660}
              startFrame={-28}
            />
            <div style={{ position: "absolute", right: 88, top: 280 }}>
              <HeroMetricCard tag="PEW RESEARCH SURVEY" sub="Say tipping shows up in way more places!" accent="red">
                72%
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: blame_the_cafe_myth (836..1570) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_08_bakery_counter.mp4"
            mode="fullbleed"
            kicker="WHO BUILT THE SWIVEL SCREEN? · FOLLOW THE CABLE"
            markerNote="Most customers assume independent coffee shops suddenly turned greedy overnight."
          />
          <ContrastPenTag text="Trace the power cable beneath the oak counter →" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <DarkLedgerGrid />
            <MotionHold seed={22}>
              <SafeKicker label="MYTH vs. COUNTERTOP INFRASTRUCTURE" tone="red" />
              <ThermalReceipt
                header="WHO ENGINEERED THE SWIVEL?"
                subHeader="FOLLOW THE COUNTERTOP HARDWARE"
                items={[
                  { label: "Popular Blame: Local Barista", price: "WRONG" },
                  { label: "Boston Public Tech Platform", price: "TOAST" },
                  { label: "NYSE Ticker Symbol", price: "TOST" },
                  { label: "U.S. Restaurant Share", price: "~20%" },
                ]}
                strikeIndex={0}
                strikeStartFrame={8}
                circleIndex={1}
                circleStartFrame={16}
                printStartFrame={-45}
                x={140}
                y={210}
                width={640}
                rotationDeg={-1.4}
              />
              <div style={{ position: "absolute", right: 110, top: 274 }}>
                <HeroMetricCard tag="TOAST, INC. · BOSTON HQ" sub="Powers 1 in every 5 U.S. restaurants!" accent="red">
                  1 IN 5
                </HeroMetricCard>
              </div>
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={23}>
            <SafeKicker label="AUDITED U.S. RESTAURANT FOOTPRINT (FY2025 → Q3 2026)" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="ACTIVE TOAST RESTAURANT LOCATIONS (DEC 2025)"
              leftValue={164}
              leftSuffix="K"
              leftSub="Climbed to ~189,000 live restaurant locations by Q3 2026 (Form 10-Q)"
              unitCount={60}
              unitShape="box"
              rightEyebrow="U.S. MARKET PENETRATION"
              rightStat="~20%"
              rightSub="Roughly 1 out of every 5 restaurants across America"
              rightCutoutSrc="media/ep17/pos_tip_screen_cutout.png"
              startFrame={-12}
              slamFrame={12}
              y={184}
              height={760}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_16_cafe_cup_table.mp4"
            mode="fullbleed"
            kicker="164,000 COUNTERS IN FY25 · 189,000 COUNTERS BY Q3 2026"
            markerNote="From neighborhood espresso bars to packed Friday-night bistros."
          />
          <ContrastPenTag text="One public tech platform wired into 20% of U.S. dining!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={25}>
            <SafeKicker label="PRIMARY SEC EDGAR FILING · TOAST FY2025 FORM 10-K" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="SEC FORM 10-K · TOAST, INC. (CIK 0001650164 · FILED FEB 2026)"
              filingMeta="ITEM 7 MD&A · KEY BUSINESS METRICS · ACCESSION 0001650164-26-000057"
              excerptLines={[
                {
                  text: "As of December 31, 2025, Toast served approximately 164,000 live locations,",
                  highlightPhrase: "164,000 live locations",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "processing $195.1 billion in annual Gross Payment Volume across our platform,",
                  highlightPhrase: "$195.1 billion in annual Gross Payment Volume",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
                {
                  text: "expanding to approximately 189,000 locations and $225B TTM GPV by Q3 2026.",
                },
              ]}
              marginNote="A $195B+ payment rail disguised as a tablet!"
              startFrame={-8}
              x={150}
              y={224}
              width={1600}
              rotationDeg={-0.5}
            />
            <SourceBadge tag="SEC EDGAR" text="TOAST, INC. FY2025 FORM 10-K & Q3 2026 FORM 10-Q" left={150} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={26}>
            <SafeKicker label="HOW ONE SWIVEL TABLET CONNECTS FOUR PLAYERS" tone="red" />
            <MarkerFlowDiagram
              title="Follow the Cable Under the Coffee Counter"
              subtitle="TOAST'S INTEGRATED HARDWARE + SAAS + PAYMENT + LENDING LOOP"
              layout="horizontal"
              nodes={[
                { id: "n1", label: "POS BAIT", sub: "-$220M LOSS", isRed: true },
                { id: "n2", label: "KITCHEN LOCK", sub: "164K CAFES" },
                { id: "n3", label: "$195B SWIPES", sub: "FOOD + TIPS" },
                { id: "n4", label: "$5.04B TOLL", sub: "FINTECH REV", isRed: true },
              ]}
              edges={[
                { from: "n1", to: "n2", label: "INSTALL" },
                { from: "n2", to: "n3", label: "25% TAP" },
                { from: "n3", to: "n4", label: "258 BPS", isRed: true },
              ]}
              x={110}
              y={202}
              width={1700}
              height={650}
              startFrame={-10}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: forensic_roadmap (1570..2412) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_17_laptop_typing.mp4"
            mode="fullbleed"
            kicker="OPENING TOAST'S AUDITED FY2025 INCOME STATEMENT"
            markerNote="One deliberate loss jumps straight off the Consolidated Statements of Operations."
          />
          <ContrastPenTag text="Toast loses $220M a year selling those counter screens!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={32}>
              <SafeKicker label="AUDITED HARDWARE & PROFESSIONAL SERVICES P&L (FY2025)" tone="ink" />
              <PnLStatement
                filingTag="TOAST, INC. · FY2025 FORM 10-K (ITEM 8)"
                title="Hardware & Installation Economics"
                period="FY2025 ($ IN MILLIONS)"
                rows={[
                  { label: "Hardware & Professional Services Revenue", value: "$180M", pct: "100.0%" },
                  { label: "Hardware & Professional Services Cost", value: "($400M)", pct: "222.2%", highlightRed: true },
                  { label: "Hardware Segment Gross Loss", value: "-$220M", pct: "-122.2%", isTotal: true, highlightRed: true },
                ]}
                activeRowIndex={2}
                circleRowIndex={2}
                circleStartFrame={12}
                startFrame={-20}
                framesPerRow={8}
                x={104}
                y={214}
                width={1060}
                footnote="Source: Toast, Inc. FY2025 Form 10-K ($148M hw rev + $32M install vs. $257M hw cost + $143M install)."
              />
              <div style={{ position: "absolute", right: 88, top: 278 }}>
                <HeroMetricCard tag="FY2025 HARDWARE GROSS MARGIN" sub="Spent $400M to collect $180M!" accent="red">
                  -122.2%
                </HeroMetricCard>
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={33}>
            <SafeKicker label="THE $220 MILLION LOSS-LEADER PARADOX" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="SPENT BUILDING & INSTALLING TERMINALS (FY25)"
              leftPrefix="$"
              leftValue={400}
              leftSuffix="M"
              leftSub="$257M hardware manufacturing + $143M field installation & onboarding"
              unitCount={48}
              unitShape="card"
              rightEyebrow="BILLED TO RESTAURANTS"
              rightStat="$180M"
              rightSub="Toast eats a -$220M annual loss just to claim the counter!"
              rightCutoutSrc="media/ep17/pos_tip_screen_cutout.png"
              startFrame={-12}
              slamFrame={12}
              y={184}
              height={760}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={34}>
            <SafeKicker label="WHY BURN HUNDREDS OF MILLIONS ON HARDWARE?" tone="ink" />
            <MarkerChart
              title="FY2025 Hardware Subsidy vs. Fintech Revenue Engine"
              subtitle="TOAST, INC. FY2025 FORM 10-K · SEGMENT REVENUE & HARDWARE LOSS ($M)"
              data={[
                { label: "HW Billed", value: 180, displayValue: "$180M" },
                { label: "HW Cost", value: 400, displayValue: "$400M" },
                { label: "SaaS Rev", value: 936, displayValue: "$936M" },
                { label: "Fintech Rev", value: 5037, displayValue: "$5,037M", isRed: true },
              ]}
              x={88}
              y={198}
              width={1080}
              height={660}
              startFrame={-28}
            />
            <div style={{ position: "absolute", right: 88, top: 280 }}>
              <HeroMetricCard tag="FINTECH SHARE OF REVENUE" sub="$5.04B out of $6.15B total revenue!" accent="ink">
                81.9%
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_14_hundred_bills.mp4"
            mode="fullbleed"
            kicker="FOLLOW EVERY CENT OF YOUR SWIPE · SEC FORM 10-K"
            markerNote="Hardware loss-leaders, 59-basis-point swipe spreads, and next-day daily-skim loans."
          />
          <ContrastPenTag text="Every claim verified directly inside SEC Form 10-K filings!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={36}>
            <SafeKicker label="FORENSIC ECONOMICS · NEVER FINANCIAL ADVICE" tone="ink" />
            <ThermalReceipt
              header="EP17 FORENSIC AUDIT DOSSIER"
              subHeader="PRIMARY SEC EDGAR & ACADEMIC SOURCES"
              items={[
                { label: "Toast FY25 Form 10-K", price: "CIK 1650164" },
                { label: "Toast Q3 2026 Form 10-Q", price: "189K CAFES" },
                { label: "Block, Shift4, Fiserv 10-Ks", price: "POS PEERS" },
                { label: "Haggag & Paci (2014)", price: "AEJ: APPLIED" },
              ]}
              circleIndex={0}
              circleStartFrame={10}
              printStartFrame={-45}
              x={160}
              y={210}
              width={640}
              rotationDeg={-1.4}
            />
            <ForensicStamp
              topLabel="PRIMARY SEC FILINGS · ZERO STOCK PICKS"
              text="FORENSIC AUDIT"
              subLabel="FORM 10-K RECEIPTS — NEVER FINANCIAL ADVICE"
              startFrame={10}
              x={950}
              y={390}
              width={790}
              rotationDeg={-5}
            />
            <SourceBadge tag="DISCLAIMER" text="FORENSIC BUSINESS & ECONOMIC EXPLANATION ONLY — NEVER FINANCIAL ADVICE" left={160} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
