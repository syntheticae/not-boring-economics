import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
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
} from "../components/ep09Ui";
import { buildBeatSfx, getBeat, getEp09Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp09Chapter("ch03");
const B1 = getBeat(CH03, "joint_stock_suspicion"); // 0..711
const B2 = getBeat(CH03, "four_exceptions"); // 711..1365
const B3 = getBeat(CH03, "aws_modern_canal"); // 1365..2630

const S1 = sliceSubShots(B1, 145); // [143, 142, 142, 142, 142]
const S2 = sliceSubShots(B2, 145); // [131, 131, 131, 131, 130]
const S3 = sliceSubShots(B3, 145); // [141, 141, 141, 141, 141, 140, 140, 140, 140]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](143) + S1[2](142) = 285
 * B2: S2[0](131) + S2[4](130) = 261
 * B3: S3[0](141) + S3[3](141) + S3[5](140) + S3[7](140) = 562
 * Total = 1108f (42.1% of 2630f).
 */
export const brollDurationFrames = 1108;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep09Ch03JointStockCanals: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B1.startFrame + S1[3].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 4, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.3, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[4].startFrame + 2, src: NBE_TRANSITION_SFX.whipPan, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[6].startFrame + 14, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
  ]);

  // Continuous 3-station DeskCameraCanvas across S2[1]+S2[2]+S2[3] = 393f (moving camera across 6400px!)
  const deskStart = B2.startFrame + S2[1].startFrame;
  const deskDur = S2[1].durationFrames + S2[2].durationFrames + S2[3].durationFrames;

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 678, endFrame: 696, fadeFrames: 5 },
          { startFrame: 1330, endFrame: 1348, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: joint_stock_suspicion (0..711) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_09_glass_skyline.mp4"
          startFrom={36}
          mode="fullbleed"
          kicker="CHAPTER 03 · THE JOINT-STOCK CANAL EXCEPTION"
          markerNote="Smith rides up to the boardroom — and his smile vanishes."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={72}>
            <SafeKicker label="BOOK V · CHAPTER I · 1776" tone="red" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="THE WEALTH OF NATIONS · BOOK V, CH. I"
              filingMeta="ON JOINT-STOCK CORPORATIONS (1776)"
              excerptLines={[
                {
                  text: "Directors of such companies, being the managers rather of other people's money than of their own...",
                  highlightPhrase: "other people's money",
                  highlightColor: "red",
                  highlightFrame: 10,
                },
                {
                  text: "Negligence and profusion, therefore, must always prevail, more or less, in the management of such a company.",
                  highlightPhrase: "Negligence and profusion",
                  highlightColor: "red",
                  highlightFrame: 24,
                },
              ]}
              marginNote="Smith deeply distrusted giant public boards!"
              x={88}
              y={230}
              width={1060}
              rotationDeg={-0.8}
              startFrame={0}
            />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep09/adam_smith_bust_cutout.png"
              backgroundWord="SKEPTIC"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={440}
              x={1190}
              y={195}
              width={660}
              height={700}
              rotationDeg={2}
            />
            <SourceBadge tag="BOOK V · CH. I" text="Smith (1776) — Joint-Stock Agency Warning" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_03_antique_books.mp4"
          startFrom={36}
          mode="split"
          side="left"
          kicker="JOINT-STOCK WARNING"
          markerNote="Modern textbooks skip this chapter."
        >
          <SafeKicker label="AGENCY PROBLEM · 1776" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="CORPORATE SKEPTICISM" sub="Managers spend other people's cash" accent="ink" width={490}>
              BOOK V
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Negligence & profusion!" left={88} bottom={128} fontSize={42} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={74}>
            <SafeKicker label="WHY SMITH DOUBTED BIG BOARDS" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 270, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.72)" }}>
                18TH-CENTURY JOINT-STOCK CORPORATIONS
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 88, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.06, marginTop: 18 }}>
                &ldquo;Other people&rsquo;s money&rdquo; breeds waste.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28 }}>
                Yet Smith carved out four exact exceptions...
              </div>
            </div>
            <ForensicStamp
              topLabel="SMITH'S EXCEPTION"
              text="4 UTILITIES"
              subLabel="Where giant capital wins"
              x={1290}
              y={340}
              width={520}
              startFrame={16}
              rotationDeg={-3}
            />
            <SourceBadge tag="BOOK V · CH. I" text="Joint-Stock Agency Problem vs. 4 Exceptions" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={75}>
            <SafeKicker label="THE AGENCY CHAIN" tone="ink" left={88} top={112} />
            <MarkerFlowDiagram
              title="Why Smith Distrusted Most Joint-Stock Corporations"
              subtitle="When ownership separates from daily control, bureaucratic bloat follows"
              layout="horizontal"
              nodes={[
                { id: "s", label: "SHAREHOLDERS", sub: "Provide Capital" },
                { id: "d", label: "BOARD", sub: "Manages Others' Cash" },
                { id: "w", label: "BLOAT", sub: "Negligence & Profusion", isRed: true },
              ]}
              edges={[
                { from: "s", to: "d", label: "DELEGATE" },
                { from: "d", to: "w", label: "DEFAULT RISK", isRed: true },
              ]}
              x={88}
              y={215}
              width={1740}
              height={620}
              seed={75}
            />
            <SourceBadge tag="1776 RULE" text="Default skepticism — unless the 4-utility test is met" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: four_exceptions (711..1365) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_04_canal_barge.mp4"
          mode="fullbleed"
          kicker="BOOK V · THE FOUR EXCEPTIONS"
          markerNote="Banking, insurance, water, and navigable canals."
          badgeText="4"
          badgeSub="Approved giant-capital utilities"
        />
      </Sequence>

      {/* Continuous 3-station wide DeskCameraCanvas (6400×1600 -> zero edge bleed!) */}
      <Sequence from={deskStart} durationInFrames={deskDur}>
        <DeskCameraCanvas
          worldWidth={6400}
          worldHeight={1600}
          keyframes={[
            { frame: 0, fx: 1020, fy: 620, zoom: 1.0 },
            { frame: 105, fx: 1020, fy: 620, zoom: 1.04 },
            { frame: 145, fx: 3180, fy: 620, zoom: 1.0 },
            { frame: 245, fx: 3180, fy: 620, zoom: 1.04 },
            { frame: 285, fx: 5340, fy: 620, zoom: 1.0 },
            { frame: deskDur, fx: 5340, fy: 620, zoom: 1.03 },
          ]}
        >
          {/* Station 1 (center x=1020) */}
          <div style={{ position: "absolute", left: 220, top: 210, width: 1600 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, letterSpacing: 2.2, color: NBE_COLORS.red }}>
              STATION 01 · BOOK V, CHAPTER I · FOUR APPROVED TRADES
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 10 }}>
              Smith&rsquo;s 4 Joint-Stock Exceptions (1776)
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26, marginTop: 32 }}>
              {[
                { num: "01", title: "BANKING", note: "Strict accounting rules & pooled reserves" },
                { num: "02", title: "INSURANCE", note: "Massive capital pool to absorb fire & marine shocks" },
                { num: "03", title: "WATERWORKS", note: "City-wide pipes no lone merchant could fund" },
                { num: "04", title: "NAVIGABLE CANALS", note: "Heavy fixed arteries serving the whole economy", red: true },
              ].map((item) => (
                <div
                  key={item.num}
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3.5px solid ${item.red ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    padding: "24px 28px",
                    boxShadow: "0 16px 32px rgba(17,17,17,0.12)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: item.red ? NBE_COLORS.red : NBE_COLORS.muted }}>
                    EXCEPTION {item.num}
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 700, color: item.red ? NBE_COLORS.red : NBE_COLORS.ink, marginTop: 6 }}>
                    {item.title}
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, color: NBE_COLORS.inkSoft, marginTop: 8 }}>
                    {item.note}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Station 2 (center x=3180) */}
          <div style={{ position: "absolute", left: 2380, top: 210, width: 1600 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, letterSpacing: 2.2, color: NBE_COLORS.red }}>
              STATION 02 · WHY THOSE FOUR?
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 10 }}>
              Two Strict Economic Criteria
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, marginTop: 42 }}>
              <div style={{ backgroundColor: NBE_COLORS.ink, color: "#FFFFFF", border: `4px solid ${NBE_COLORS.red}`, padding: "36px 38px", boxShadow: "0 20px 40px rgba(17,17,17,0.28)" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 2 }}>CRITERION A</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 700, marginTop: 14, lineHeight: 1.0 }}>
                  MASSIVE FIXED CAPITAL
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, color: "rgba(255,255,255,0.88)", marginTop: 20, lineHeight: 1.4 }}>
                  Upfront infrastructure far beyond what any individual shopkeeper or small partnership could finance.
                </div>
              </div>
              <div style={{ backgroundColor: NBE_COLORS.receipt, color: NBE_COLORS.ink, border: `4px solid ${NBE_COLORS.ink}`, padding: "36px 38px", boxShadow: "0 20px 40px rgba(17,17,17,0.14)" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 2 }}>CRITERION B</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 700, marginTop: 14, lineHeight: 1.0 }}>
                  UNIFORM ROUTINE RULES
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, color: NBE_COLORS.inkSoft, marginTop: 20, lineHeight: 1.4 }}>
                  Standardized, repeatable operations that function as open bedrock for every business riding on top.
                </div>
              </div>
            </div>
          </div>

          {/* Station 3 (center x=5340) */}
          <div style={{ position: "absolute", left: 4540, top: 210, width: 1600 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, letterSpacing: 2.2, color: NBE_COLORS.red }}>
              STATION 03 · 1776 MEETS 2026
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 10 }}>
              Cloud Compute = The 21st-Century Canal
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 60, marginTop: 36 }}>
              <Img
                src={staticFile("media/nbe/server_rack_cutout.png")}
                style={{
                  width: 390,
                  filter: "drop-shadow(0 22px 32px rgba(17,17,17,0.22))",
                }}
              />
              <div style={{ flex: 1, backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "32px 38px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 2 }}>
                  AMAZON WEB SERVICES · FY2025
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 96, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 14 }}>
                  $128.3B CAPEX
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.red, marginTop: 18 }}>
                  Modern canals made of fiber, power &amp; silicon.
                </div>
              </div>
            </div>
          </div>
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_05_canal_aerial.mp4"
          mode="fullbleed"
          kicker="NAVIGABLE CANALS · 1776"
          markerNote="Fixed highways the entire economy rides on."
        />
      </Sequence>

      {/* ==================== BEAT 3: aws_modern_canal (1365..2630) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_06_server_cables.mp4"
          startFrom={20}
          mode="fullbleed"
          kicker="AMZN FY2025 FORM 10-K · AWS LINE"
          markerNote="18% of revenue — 57% of total operating profit."
          badgeText="$45.6B"
          badgeSub="AWS FY2025 Operating Income"
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={82}>
              <SafeKicker label="THE PROFIT ENGINE · FY2025 10-K" tone="red" left={88} top={112} />
              <MarkerDonutChart
                title="Amazon FY2025 Operating Income Mix ($80.0B Total)"
                subtitle="AWS generates 57% of Amazon's entire profit from just 18% of sales"
                slices={[
                  { label: "AWS Cloud", value: 45.6, displayValue: "$45.6B", isRed: true },
                  { label: "North America", value: 29.6, displayValue: "$29.6B" },
                  { label: "International", value: 4.8, displayValue: "$4.8B" },
                ]}
                centerLabel="57%"
                centerSub="FROM AWS"
                x={88}
                y={205}
                width={1060}
                height={620}
                seed={82}
              />
              <div style={{ position: "absolute", left: 1220, top: 270 }}>
                <HeroMetricCard tag="AWS FY25 MARGIN" sub="Jumped to 38.6% in 9M 2026!" accent="red" width={520}>
                  35.4%
                </HeroMetricCard>
              </div>
              <SourceBadge tag="SEGMENT EARNINGS" text="AMZN FY2025 10-K & Q3 2026 10-Q" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={83}>
            <SafeKicker label="AWS AUDIT LEDGER · FY25 -> 9M 2026" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="AMAZON WEB SERVICES (AWS)"
              subHeader="FY2025 10-K & Q3 2026 10-Q"
              items={[
                { label: "FY25 AWS Revenue", price: "$128.7B" },
                { label: "FY25 AWS Op. Income", price: "$45.6B" },
                { label: "FY25 AWS Margin", price: "35.4%" },
                { label: "9M 2026 AWS Sales", price: "$125.8B" },
                { label: "9M 2026 AWS Margin", price: "38.6%" },
              ]}
              circleIndex={4}
              circleStartFrame={16}
              printStartFrame={-20}
              footer="Backed by $128.3B FY25 Net CapEx"
              framesPerLine={1}
              x={140}
              y={210}
              width={700}
              rotationDeg={-1.3}
            />
            <div style={{ position: "absolute", left: 960, top: 270 }}>
              <HeroMetricCard tag="9M 2026 AWS PROFIT" sub="38.6% operating margin on $125.8B" accent="red" width={520}>
                $48.6B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="Q3 2026 10-Q" text="AMZN 0001018724-26-000040 (Oct 30, 2026)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_04_canal_barge.mp4"
          startFrom={24}
          mode="split"
          side="right"
          kicker="1776 CANALS -> 2026 CLOUD"
          markerNote="Massive upfront fixed capital."
        >
          <SafeKicker label="CANAL EXCEPTION MET" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="FY25 NET CAPEX" sub="Data centers & custom silicon" accent="ink" width={490}>
              $128.3B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Cloud servers = modern canals." left={88} bottom={128} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={85}>
              <SafeKicker label="THE LEVERAGE DISPARITY · FY2025" tone="red" left={88} top={112} />
              <MarkerSplitBar
                title="AWS Share of Amazon Revenue vs. Operating Profit (FY2025)"
                subtitle="Just 18% of revenue generates 57% of total operating income"
                segments={[
                  { label: "AWS Share of Profit", value: 57, displayValue: "57%", isRed: true },
                  { label: "Retail + Other Profit", value: 43, displayValue: "43%" },
                ]}
                x={88}
                y={245}
                width={1160}
                height={460}
              />
              <div style={{ position: "absolute", left: 1320, top: 270 }}>
                <HeroMetricCard tag="AWS REVENUE SHARE" sub="$128.7B of $716.9B total" accent="ink" width={480}>
                  18.0%
                </HeroMetricCard>
              </div>
              <SourceBadge tag="FY2025 10-K" text="AWS $45.6B / $80.0B Total Op Income" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_10_cash_counting.mp4"
          startFrom={20}
          mode="fullbleed"
          kicker="INFRASTRUCTURE CAPITAL WALL"
          markerNote="No individual shopkeeper can fund $128B/yr in servers."
          badgeText="$128.3B"
          badgeSub="FY2025 Net Capital Expenditures"
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={87}>
            <SafeKicker label="VERDICT #2 · KEEP SCALE, OPEN ACCESS" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/server_rack_cutout.png"
              cutoutWidth={440}
              x={88}
              y={180}
              width={980}
              height={720}
              callouts={[
                {
                  fromX: 660,
                  fromY: 260,
                  toX: 480,
                  toY: 235,
                  label: "Keep capital scale unified",
                  noteX: 615,
                  noteY: 185,
                  startFrame: 12,
                },
                {
                  fromX: 675,
                  fromY: 495,
                  toX: 495,
                  toY: 455,
                  label: "Ban lock-in egress tolls",
                  noteX: 605,
                  noteY: 525,
                  startFrame: 24,
                },
              ]}
            />
            <ForensicStamp
              topLabel="CEO VERDICT #2"
              text="KEEP THE CANAL"
              subLabel="Forbid artificial lock-in tolls"
              x={1240}
              y={340}
              width={560}
              startFrame={20}
              rotationDeg={-3}
            />
            <SourceBadge tag="VERDICT #2" text="AWS Cloud — Preserved Under Open-Access Rule" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_05_canal_aerial.mp4"
          startFrom={28}
          mode="fullbleed"
          kicker="OPEN HIGHWAY PRINCIPLE"
          markerNote="When private rails carry everyone, open access beats demolition."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={89}>
            <SafeKicker label="TWO TESTS PASSED · NOW THE RED FLAG" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 108, top: 270, maxWidth: 1660 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                LOGISTICS: KEEP · AWS CLOUD: KEEP
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 88, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.06, marginTop: 20 }}>
                Then Smith turns to the{" "}
                <RedPenWrap mode="underline" startFrame={12} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>revenue disaggregation</span>
                </RedPenWrap>{" "}
                table.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 50, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 32 }}>
                And he slams a red wax seal straight onto the page.
              </div>
            </div>
            <SourceBadge tag="NEXT · CHAPTER 04" text="The 1773 East India Company Red Flag" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
