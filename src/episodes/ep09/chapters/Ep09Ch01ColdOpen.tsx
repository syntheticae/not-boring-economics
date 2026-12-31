import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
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
} from "../components/ep09Ui";
import { buildBeatSfx, getBeat, getEp09Chapter, sliceSubShots } from "./chapterHelpers";

const CH01 = getEp09Chapter("ch01");
const B1 = getBeat(CH01, "myth_vs_numbers"); // 0..701
const B2 = getBeat(CH01, "tenk_ledger"); // 701..1450
const B3 = getBeat(CH01, "thesis_question"); // 1450..2189

const S1 = sliceSubShots(B1, 145); // [141, 140, 140, 140, 140]
const S2 = sliceSubShots(B2, 145); // [125, 125, 125, 125, 125, 124]
const S3 = sliceSubShots(B3, 145); // [124, 123, 123, 123, 123, 123]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](141) + S1[2](140) = 281
 * B2: S2[0](125) + S2[2](125) + S2[4](125) = 375
 * B3: S3[1](123) + S3[4](123) = 246
 * Total = 902f (41.2% of 2189f).
 */
export const brollDurationFrames = 902;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

/** Opening Archetype: CounterintuitiveNumberReveal — twin 1776 word-count slabs over daylight warehouse footage. */
const CounterintuitiveNumberOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leftP = spring({ frame, fps, config: { damping: 14, stiffness: 210, mass: 0.78 } });
  const rightP = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 13, stiffness: 220, mass: 0.75 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 256,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 40,
        zIndex: 32,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(253,253,251,0.97)",
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `12px solid ${NBE_COLORS.ink}`,
          padding: "28px 36px 32px 36px",
          boxShadow: "0 26px 52px rgba(17,17,17,0.38)",
          transform: `translateY(${((1 - leftP) * 32).toFixed(1)}px) rotate(-1.1deg)`,
          opacity: Math.min(1, leftP * 1.6),
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: NBE_COLORS.muted }}>
          &ldquo;INVISIBLE HAND&rdquo; IN 1776 BOOK
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 30 }}>
          3×
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 18 }}>
          Across 1,000+ printed pages
        </div>
      </div>

      <div
        style={{
          backgroundColor: "rgba(17,17,17,0.95)",
          border: `4px solid ${NBE_COLORS.red}`,
          borderTop: `12px solid ${NBE_COLORS.red}`,
          padding: "28px 36px 32px 36px",
          boxShadow: "0 26px 52px rgba(17,17,17,0.46)",
          transform: `translateY(${((1 - rightP) * 36).toFixed(1)}px) rotate(1.1deg)`,
          opacity: Math.min(1, rightP * 1.6),
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: "rgba(255,255,255,0.82)" }}>
          &ldquo;MONOPOLY&rdquo; ATTACKED BY SMITH
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 30 }}>
          <RedPenWrap mode="circle" startFrame={16} padX={18} padY={10} color={NBE_COLORS.red}>
            <span style={{ color: NBE_COLORS.red }}>150+×</span>
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: "#FFFFFF", marginTop: 18 }}>
          He hated almost every one
        </div>
      </div>
    </div>
  );
};

export const Ep09Ch01ColdOpen: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.24, durationFrames: 36 },
    { frame: 18, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 28 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[3].startFrame + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 20 },
    { frame: B3.startFrame + S3[3].startFrame + 14, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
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
          { startFrame: 668, endFrame: 686, fadeFrames: 5 },
          { startFrame: 1418, endFrame: 1436, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: myth_vs_numbers (0..701) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep09/broll/broll_08_container_port.mp4"
            mode="fullbleed"
            kicker="ADAM SMITH (1776) × AMAZON FY2025 10-K"
            markerNote="Wait until you read his actual book."
          />
          <CounterintuitiveNumberOverlay />
          <SourceBadge tag="TRACK 3 · PRIMARY TEXT" text="The Wealth of Nations (1776) · AMZN FY25 10-K" right={88} bottom={44} dark />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={11}>
            <SafeKicker label="CHAPTER 01 · THE 1776 TEXT AUDIT" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep09/wealth_of_nations_book_cutout.png"
              backgroundWord="1776"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={540}
              x={88}
              y={180}
              width={860}
              height={740}
              rotationDeg={-2.5}
            />
            <ThermalReceipt
              header="WEALTH OF NATIONS AUDIT"
              subHeader="1776 FIRST EDITION · 1,000+ PAGES"
              items={[
                { label: "Phrase: Invisible Hand", price: "3×" },
                { label: "Word: Monopoly", price: "150+×" },
                { label: "Ratio (Monopoly : Hand)", price: "50 : 1" },
                { label: "Main Enemy", price: "CHARTERS" },
              ]}
              circleIndex={1}
              circleStartFrame={16}
              printStartFrame={-20}
              footer="Almost nobody read past page 456"
              framesPerLine={1}
              x={1060}
              y={220}
              width={700}
              rotationDeg={1.4}
            />
            <SourceBadge tag="PRIMARY ARCHIVE" text="Adam Smith, An Inquiry into the Wealth of Nations (1776)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_03_antique_books.mp4"
          mode="fullbleed"
          kicker="EDINBURGH · MARCH 9, 1776"
          markerNote="Over 150 attacks on monopoly power."
          badgeText="150+×"
          badgeSub="Monopoly warnings in 1776 text"
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={14}>
            <SafeKicker label="THE TEXTBOOK MYTH VS. REAL TEXT" tone="red" left={88} top={112} />
            <MarkerSplitBar
              title="What Adam Smith Actually Wrote About (1776)"
              subtitle="Verified text mentions: 'Invisible Hand' (3×) vs. 'Monopoly' (150+×)"
              segments={[
                { label: "Invisible Hand (3×)", value: 2, displayValue: "2%" },
                { label: "Monopoly Warnings (150+×)", value: 98, displayValue: "98%", isRed: true },
              ]}
              x={88}
              y={240}
              width={1160}
              height={460}
            />
            <div style={{ position: "absolute", left: 1320, top: 275 }}>
              <HeroMetricCard tag="MONOPOLY VS. HAND" sub="50× more warnings than praise" accent="red" width={480}>
                50:1
              </HeroMetricCard>
            </div>
            <SourceBadge tag="WORD FREQUENCY" text="The Wealth of Nations (1776), Books I–V" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={15}>
            <SafeKicker label="THE THOUGHT EXPERIMENT" tone="red" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="ECONOMIC THOUGHT EXPERIMENT · TRACK 3"
              filingMeta="1776 DOCTRINE APPLIED TO AUDITED FY2025 SEC FORM 10-K"
              excerptLines={[
                {
                  text: "Put Adam Smith in Amazon's CEO chair with the audited FY2025 Form 10-K on his oak desk.",
                  highlightPhrase: "audited FY2025 Form 10-K",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "Judge every division strictly by his printed 1776 rules — never modern partisan slogans.",
                  highlightPhrase: "printed 1776 rules",
                  highlightColor: "red",
                  highlightFrame: 26,
                },
              ]}
              marginNote="No cartoon capitalism — test every line."
              x={140}
              y={250}
              width={1120}
              rotationDeg={-0.8}
              startFrame={0}
            />
            <div style={{ position: "absolute", left: 1330, top: 270 }}>
              <HeroMetricCard tag="AMAZON FY25 SALES" sub="Largest revenue engine on Earth" accent="red" width={470}>
                $716.9B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="SEC EDGAR" text="AMZN FY2025 10-K · Filed Feb 6, 2026" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: tenk_ledger (701..1450) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_09_glass_skyline.mp4"
          mode="split"
          side="left"
          kicker="SEATTLE HQ · DAY ONE"
          markerNote="Open the FY2025 Form 10-K."
        >
          <SafeKicker label="DESK EXHIBIT #1" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="FY2025 NET SALES" sub="1.58M workers · $818B assets" accent="ink" width={490}>
              $716.9B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Largest corporate revenue on Earth!" left={88} bottom={128} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={22}>
              <SafeKicker label="AMAZON FY2025 FORM 10-K SNAPSHOT" tone="red" left={88} top={112} />
              <ThermalReceipt
                header="AMAZON.COM, INC. (FY2025)"
                subHeader="SEC FORM 10-K · ITEM 8 AUDITED"
                items={[
                  { label: "Total Net Sales", price: "$716.9B" },
                  { label: "Operating Income", price: "$80.0B" },
                  { label: "AWS Cloud Sales", price: "$128.7B" },
                  { label: "3P Seller Fees + Ads", price: "$240.8B" },
                  { label: "Employees (Global)", price: "1.58M" },
                ]}
                circleIndex={3}
                circleStartFrame={16}
                printStartFrame={-20}
                footer="0001018724-26-000004 (Feb 6, 2026)"
                framesPerLine={1}
                x={120}
                y={210}
                width={690}
                rotationDeg={-1.4}
              />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep09/adam_smith_bust_cutout.png"
                cutoutWidth={440}
                x={920}
                y={190}
                width={860}
                height={700}
                callouts={[
                  {
                    fromX: 590,
                    fromY: 250,
                    toX: 430,
                    toY: 230,
                    label: "Reads every segment line",
                    noteX: 560,
                    noteY: 180,
                    startFrame: 12,
                  },
                  {
                    fromX: 610,
                    fromY: 470,
                    toX: 455,
                    toY: 430,
                    label: "Spots the $240.8B toll",
                    noteX: 540,
                    noteY: 500,
                    startFrame: 24,
                  },
                ]}
              />
              <SourceBadge tag="SEC EDGAR" text="AMZN FY2025 Form 10-K, pp. 42 & 75" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_10_cash_counting.mp4"
          mode="fullbleed"
          kicker="MERCHANT FEES + ADVERTISING"
          markerNote="$172.2B seller fees + $68.6B ads."
          badgeText="$240.8B"
          badgeSub="Collected from outside merchants + ads"
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={24}>
            <SafeKicker label="FY2025 REVENUE ENGINE BREAKDOWN" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Amazon FY2025 Net Sales by Stream ($ Billions)"
              subtitle="Audited Form 10-K Note 10 — 3P Seller Services + Ads now total $240.8B"
              data={[
                { label: "1P Retail", value: 269.3, displayValue: "$269.3B" },
                { label: "3P Sellers", value: 172.2, displayValue: "$172.2B", isRed: true },
                { label: "AWS Cloud", value: 128.7, displayValue: "$128.7B" },
                { label: "Ad Services", value: 68.6, displayValue: "$68.6B", isRed: true },
                { label: "Prime Subs", value: 49.6, displayValue: "$49.6B" },
              ]}
              x={88}
              y={215}
              width={1220}
              height={600}
              seed={24}
            />
            <div style={{ position: "absolute", left: 1360, top: 270 }}>
              <HeroMetricCard tag="3P + ADS COMBINED" sub="89.4% as large as 1P retail" accent="red" width={460}>
                $240.8B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="NOTE 10 · 10-K" text="AMZN FY2025 Disaggregated Net Sales" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_06_server_cables.mp4"
          mode="fullbleed"
          kicker="AWS CLOUD INFRASTRUCTURE"
          markerNote="$128.7B in cloud sales · 35.4% margin."
          badgeText="$128.7B"
          badgeSub="AWS FY2025 Revenue"
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={26}>
            <SafeKicker label="THE $716.9B QUESTION" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 110, top: 280, maxWidth: 1680 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 800, letterSpacing: 3, color: "rgba(255,255,255,0.88)" }}>
                IF ADAM SMITH BECOMES CEO TODAY...
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 102, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.04, marginTop: 22 }}>
                Does he applaud Amazon &mdash; or break it up?
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 54, fontWeight: 700, color: "#FFFFFF", marginTop: 32 }}>
                Neither cartoon prediction survives his actual 1776 rules.
              </div>
            </div>
            <SourceBadge tag="TRACK 3 AUDIT" text="1776 Treatise × Audited 2025–2026 Filings" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: thesis_question (1450..2189) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={31}>
              <SafeKicker label="TWO CARTOON PREDICTIONS — BOTH WRONG" tone="ink" left={88} top={112} />
              <div style={{ position: "absolute", left: 88, top: 248, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, width: 1220 }}>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `3.5px solid ${NBE_COLORS.ink}`, padding: "32px 34px", boxShadow: "0 18px 34px rgba(17,17,17,0.14)" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.8 }}>CARTOON #1</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 14, lineHeight: 1.02 }}>
                    <RedPenWrap mode="strike" startFrame={10} padX={6} padY={8}>
                      <span>TOUCH NOTHING</span>
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, color: NBE_COLORS.inkSoft, marginTop: 18, lineHeight: 1.38 }}>
                    Ignores Smith&rsquo;s 150+ attacks on entrenched trading monopolies.
                  </div>
                </div>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `3.5px solid ${NBE_COLORS.ink}`, padding: "32px 34px", boxShadow: "0 18px 34px rgba(17,17,17,0.14)" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.8 }}>CARTOON #2</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 14, lineHeight: 1.02 }}>
                    <RedPenWrap mode="strike" startFrame={20} padX={6} padY={8}>
                      <span>SMASH INTO 50</span>
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, color: NBE_COLORS.inkSoft, marginTop: 18, lineHeight: 1.38 }}>
                    Ignores Smith&rsquo;s love of division-of-labor scale &amp; consumer prices.
                  </div>
                </div>
              </div>
              <ForensicStamp
                topLabel="SMITH'S ACTUAL METHOD"
                text="SURGICAL AUDIT"
                subLabel="Defend scale · Sever the tollbooth"
                x={1360}
                y={330}
                width={470}
                startFrame={24}
                rotationDeg={-3}
              />
              <SourceBadge tag="THESIS" text="Two divisions defended · One structural conflict cut" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_02_freight_highway.mp4"
          mode="fullbleed"
          kicker="THE REAL VERDICT"
          markerNote="Fiercely defend half — take a surgical knife to the other."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={33}>
            <SafeKicker label="THE 3-PART 1776 AUDIT ROADMAP" tone="ink" left={88} top={112} />
            <MarkerFlowDiagram
              title="CEO Adam Smith's Three-Part Amazon Audit"
              subtitle="Every division judged directly against a specific chapter of The Wealth of Nations"
              layout="horizontal"
              nodes={[
                { id: "n1", label: "LOGISTICS", sub: "Book I · Keep Scale" },
                { id: "n2", label: "AWS CLOUD", sub: "Book V · Modern Canal" },
                { id: "n3", label: "MARKETPLACE", sub: "Book V · Split Toll", isRed: true },
              ]}
              edges={[
                { from: "n1", to: "n2", label: "PASS #1 & #2" },
                { from: "n2", to: "n3", label: "RED FLAG #3", isRed: true },
              ]}
              x={88}
              y={215}
              width={1740}
              height={620}
              seed={33}
            />
            <SourceBadge tag="EP09 ROADMAP" text="Pin Factory -> Joint-Stock Canals -> Trader vs. Sovereign" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={34}>
            <SafeKicker label="DEFEND HALF · CUT HALF" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 245, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.06 }}>
                Keep the logistics pin factory.
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 1.06, marginTop: 18 }}>
                Sever the sovereign-trader conflict.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 28 }}>
                Let&rsquo;s inspect every line of the 10-K on Smith&rsquo;s desk.
              </div>
            </div>
            <Img
              src={staticFile("media/ep09/adam_smith_bust_cutout.png")}
              style={{
                position: "absolute",
                right: 110,
                bottom: 90,
                width: 470,
                filter: "drop-shadow(0 28px 46px rgba(0,0,0,0.55))",
              }}
            />
            <SourceBadge tag="ECONOMIC HISTORY" text="Forensic analysis only · Never investment advice" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_12_laptop_desk.mp4"
          mode="fullbleed"
          kicker="DISCLAIMER · TRACK 3 FORENSICS"
          markerNote="Audited corporate numbers + 1776 history — never investment advice."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={36}>
            <SafeKicker label="UP FIRST · THE WAREHOUSE FLOOR" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="AUDIT DOCKET · EP09"
              subHeader="CEO ADAM SMITH · DAY 1 AGENDA"
              items={[
                { label: "01. Fulfillment Pin Factory", price: "BOOK I" },
                { label: "02. AWS Cloud Canals", price: "BOOK V" },
                { label: "03. Trader vs. Sovereign", price: "RED FLAG" },
                { label: "04. Surgical CEO Decree", price: "3 ORDERS" },
              ]}
              circleIndex={0}
              circleStartFrame={14}
              printStartFrame={-20}
              footer="Step 1: Walk onto the concrete floor"
              framesPerLine={1}
              x={150}
              y={220}
              width={760}
              rotationDeg={-1.2}
            />
            <ForensicStamp
              topLabel="CHAPTER 02 NEXT"
              text="PIN FACTORY"
              subLabel="240× division of labor on steroids"
              x={1080}
              y={340}
              width={560}
              startFrame={16}
              rotationDeg={-2.5}
            />
            <SourceBadge tag="NEXT UP" text="Book I, Chapter I × $211.8B Amazon Logistics" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
