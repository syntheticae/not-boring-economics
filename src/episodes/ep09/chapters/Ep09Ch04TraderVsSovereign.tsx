import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { DoctrineAuditDossier } from "../../../components/nbe/DoctrineAuditDossier";
import {
  antiFreezeMotion,
  DarkLedgerGrid,
  HeroMetricCard,
  SafeKicker,
  SourceBadge,
} from "../components/ep09Ui";
import { buildBeatSfx, getBeat, getEp09Chapter, sliceSubShots } from "./chapterHelpers";

const CH04 = getEp09Chapter("ch04");
const B1 = getBeat(CH04, "east_india_flashback"); // 0..973
const B2 = getBeat(CH04, "trader_sovereign_quote"); // 973..1636
const B3 = getBeat(CH04, "doctrine_split_toll"); // 1636..2984

const S1 = sliceSubShots(B1, 145); // [139×7]
const S2 = sliceSubShots(B2, 145); // [133, 133, 133, 132, 132]
const S3 = sliceSubShots(B3, 145); // [135×8, 134, 134]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](139) + S1[2](139) + S1[4](139) = 417
 * B2: S2[1](133) + S2[3](132) = 265
 * B3: S3[0](135) + S3[3](135) + S3[5](135) + S3[8](134) = 539
 * Total = 1221f (40.9% of 2984f).
 */
export const brollDurationFrames = 1221;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep09Ch04TraderVsSovereign: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 16, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 12, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B3.startFrame + S3[2].startFrame + 26, src: "audio/sfx/seismic_impact.wav", volume: 0.36, durationFrames: 24 },
    { frame: B3.startFrame + S3[6].startFrame + 16, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.32, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 938, endFrame: 956, fadeFrames: 5 },
          { startFrame: 1600, endFrame: 1618, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: east_india_flashback (0..973) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_07_cargo_ship.mp4"
          startFrom={18}
          mode="fullbleed"
          kicker="CHAPTER 04 · TRADER VS. SOVEREIGN"
          markerNote="Smith already fought this exact structure 250 years ago."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={102}>
            <SafeKicker label="THE 1773 HISTORICAL PRECEDENT" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="EAST INDIA COMPANY (1773)"
              subHeader="PARLIAMENTARY CRISIS ARCHIVE"
              items={[
                { label: "Royal Monopoly Charter", price: "1600" },
                { label: "Unsold Tea in London", price: "18M LBS" },
                { label: "Rescue Credit Source", price: "BANK OF ENG" },
                { label: "Smith's 1776 Verdict", price: "NUISANCE" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              printStartFrame={-20}
              footer="Merchant & ruler under one charter"
              framesPerLine={1}
              x={130}
              y={215}
              width={710}
              rotationDeg={-1.4}
            />
            <ForensicStamp
              topLabel="ADAM SMITH (1776)"
              text="NUISANCE"
              subLabel="In every respect — Book IV, Ch. VII"
              x={1060}
              y={330}
              width={580}
              startFrame={18}
              rotationDeg={-3}
            />
            <SourceBadge tag="1773 ARCHIVE" text="Regulating Act & Tea Act (1773) · Wealth of Nations" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_03_antique_books.mp4"
          startFrom={48}
          mode="split"
          side="left"
          kicker="LONDON WAREHOUSES · 1773"
          markerNote="Up to 18 million pounds of rotting tea."
        >
          <SafeKicker label="THE 1773 BAILOUT" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="UNSOLD LONDON TEA" sub="Begged Bank of England for credit" accent="red" width={490}>
              18M LBS
            </HeroMetricCard>
          </div>
          <SourceBadge tag="HISTORICAL BASELINE" text="East India Company Crisis, 1773" left={88} bottom={68} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={104}>
            <SafeKicker label="THE FATAL STRUCTURAL FLAW" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 265, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.72)" }}>
                BENGAL · 1773 · TWO HATS UNDER ONE ROOF
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 88, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.06, marginTop: 18 }}>
                Private merchant AND government ruler.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28 }}>
                When one firm writes the rules AND plays the game...
              </div>
            </div>
            <Img
              src={staticFile("media/ep09/wealth_of_nations_book_cutout.png")}
              style={{
                position: "absolute",
                right: 110,
                bottom: 95,
                width: 440,
                filter: "drop-shadow(0 24px 44px rgba(0,0,0,0.52))",
              }}
            />
            <SourceBadge tag="1776 HISTORY" text="East India Company Dual Role in Bengal" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_08_container_port.mp4"
          startFrom={32}
          mode="fullbleed"
          kicker="WRITING THE PORT RULES"
          markerNote="Taxing rivals at the exact dock where you sell."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={106}>
            <SafeKicker label="THE DUAL-HAT CONFLICT DIAGRAM" tone="red" left={88} top={112} />
            <MarkerFlowDiagram
              title="Why Smith Called the East India Company a 'Nuisance'"
              subtitle="One entity held both sovereign rule-making authority and competing merchant profit"
              layout="triangle"
              nodes={[
                { id: "m", label: "MARKETPLACE", sub: "All Outside Merchants" },
                { id: "s", label: "SOVEREIGN", sub: "Sets Tolls & Laws" },
                { id: "t", label: "TRADER", sub: "Competes for Profit", isRed: true },
              ]}
              edges={[
                { from: "s", to: "m", label: "WRITES RULES" },
                { from: "t", to: "m", label: "SELLS GOODS", isRed: true },
                { from: "s", to: "t", label: "SAME COMPANY!", isRed: true },
              ]}
              x={88}
              y={205}
              width={1740}
              height={640}
              seed={106}
            />
            <SourceBadge tag="STRUCTURAL TRAP" text="Book V, Chapter II — Sovereign vs. Trader Conflict" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={107}>
            <SafeKicker label="BOOK V · CHAPTER II · THE KILL SHOT" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 255, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 800, letterSpacing: 2.6, color: "rgba(255,255,255,0.88)" }}>
                WRITTEN 250 YEARS BEFORE DIGITAL PLATFORMS
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.08, marginTop: 20 }}>
                &ldquo;No two characters seem more inconsistent than those of trader and sovereign.&rdquo;
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 28 }}>
                Read that sentence again with Amazon&rsquo;s 10-K open.
              </div>
            </div>
            <Img
              src={staticFile("media/nbe/gavel_cutout.png")}
              style={{
                position: "absolute",
                right: 115,
                bottom: 135,
                width: 440,
                filter: "drop-shadow(0 28px 46px rgba(0,0,0,0.45))",
              }}
            />
            <SourceBadge tag="BOOK V · CH. II" text="Adam Smith, The Wealth of Nations (1776)" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: trader_sovereign_quote (973..1636) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={111}>
              <SafeKicker label="VERBATIM 1776 DOCTRINE" tone="red" left={88} top={112} />
              <EvidenceHighlightCard
                sourceHeader="THE WEALTH OF NATIONS · BOOK V, CH. II"
                filingMeta="SMITH'S ANTI-CONFLICT RULE (1776)"
                excerptLines={[
                  {
                    text: "No two characters seem more inconsistent than those of trader and sovereign.",
                    highlightPhrase: "trader and sovereign",
                    highlightColor: "red",
                    highlightFrame: 12,
                  },
                  {
                    text: "The interest of the sovereign is open competition; the interest of the competing trader is the direct opposite.",
                    highlightPhrase: "the direct opposite",
                    highlightColor: "red",
                    highlightFrame: 26,
                  },
                ]}
                marginNote="Never let the referee play inside the match!"
                x={88}
                y={235}
                width={1060}
                rotationDeg={-0.8}
                startFrame={0}
              />
              <CutoutStage
                mode="z-depth-sandwich"
                cutoutSrc="media/nbe/gavel_cutout.png"
                backgroundWord="CONFLICT"
                backgroundWordColor={NBE_COLORS.red}
                cutoutWidth={470}
                x={1185}
                y={195}
                width={660}
                height={700}
                rotationDeg={2.5}
              />
              <SourceBadge tag="PRIMARY TEXT" text="Smith (1776), Book V, Chapter II" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_09_glass_skyline.mp4"
          startFrom={42}
          mode="fullbleed"
          kicker="250 YEARS AHEAD OF ITS TIME"
          markerNote="Built for 1773 Bengal — describes 2026 platforms word for word."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={113}>
            <SafeKicker label="THE TWO OPPOSING INCENTIVES" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 245, width: 1744, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44 }}>
              <div style={{ backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.ink}`, padding: "36px 40px", boxShadow: "0 20px 38px rgba(17,17,17,0.14)" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 2 }}>DUTY AS SOVEREIGN (UMPIRE)</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 14, lineHeight: 1.0 }}>
                  KEEP TRADE OPEN &amp; FAIR
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 25, color: NBE_COLORS.inkSoft, marginTop: 22, lineHeight: 1.4 }}>
                  Enforce transparent search rankings, neutral Buy Box rules, and low barriers for every independent merchant.
                </div>
              </div>
              <div style={{ backgroundColor: NBE_COLORS.ink, border: `4px solid ${NBE_COLORS.red}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "36px 40px", boxShadow: "0 20px 38px rgba(17,17,17,0.34)" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 2 }}>INCENTIVE AS TRADER (PLAYER)</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 700, color: "#FFFFFF", marginTop: 14, lineHeight: 1.0 }}>
                  WIDEN OWN SHARE &amp; TOLLS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 25, color: "rgba(255,255,255,0.88)", marginTop: 22, lineHeight: 1.4 }}>
                  Push own first-party goods, raise sponsored-ad tolls, and narrow competition from outside tenants.
                </div>
              </div>
            </div>
            <SourceBadge tag="INCENTIVE COLLISION" text="Book V, Ch. II — Duty vs. Profit Motive" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_12_laptop_desk.mp4"
          startFrom={24}
          mode="split"
          side="right"
          kicker="SEARCH · BUY BOX · PRIME"
          markerNote="One firm controls the stadium AND plays."
        >
          <SafeKicker label="THE PLATFORM CONFLICT" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="DUAL ROLE ON AMAZON" sub="Marketplace umpire + 1P rival" accent="red" width={490}>
              2 HATS
            </HeroMetricCard>
          </div>
          <SourceBadge tag="NEXT EXHIBIT" text="Match 1776 directly to AMZN FY2025 10-K" left={88} bottom={68} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={115}>
            <SafeKicker label="NOW CHECK AMAZON'S AUDITED 10-K" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 270, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.72)" }}>
                NOTE 10 · DISAGGREGATED NET SALES (FY2025)
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 88, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.06, marginTop: 18 }}>
                $240.8B in merchant tolls &mdash; beside a $269.3B house store.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28 }}>
                Match Book V straight against the filing table.
              </div>
            </div>
            <ForensicStamp
              topLabel="VERDICT #3"
              text="RED FLAG"
              subLabel="East India Co. in cardboard"
              x={1290}
              y={340}
              width={520}
              startFrame={16}
              rotationDeg={-3}
            />
            <SourceBadge tag="AMZN FY25 10-K" text="3P Seller Services + Ads vs. 1P Retail" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: doctrine_split_toll (1636..2984) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_10_cash_counting.mp4"
          startFrom={34}
          mode="fullbleed"
          kicker="INDEPENDENT THIRD-PARTY MERCHANTS"
          markerNote="61% of all paid units come from outside sellers."
          badgeText="61%"
          badgeSub="3P Share of Paid Units (Q3 2026)"
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={122}>
            <SafeKicker label="WHO SUPPLIES AMAZON'S STORE?" tone="red" left={88} top={112} />
            <MarkerSplitBar
              title="Amazon Paid Unit Mix: Independent 3P Sellers vs. 1P Store"
              subtitle="Amazon Q3 2026 Earnings Release — independent tenants supply 61% of paid units"
              segments={[
                { label: "3P Independent Sellers", value: 61, displayValue: "61%", isRed: true },
                { label: "Amazon 1P Store", value: 39, displayValue: "39%" },
              ]}
              x={88}
              y={245}
              width={1160}
              height={460}
            />
            <div style={{ position: "absolute", left: 1320, top: 270 }}>
              <HeroMetricCard tag="FY25 3P FEES + ADS" sub="$172.2B fees + $68.6B ads" accent="red" width={480}>
                $240.8B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="10-K + Q3 26 RELEASE" text="61% Paid Units · $240.8B Combined 3P+Ads" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* EP09 Scoped Innovation Bet (#2 — Hero Red Flag): DoctrineAuditDossier — SPLIT THE TOLL */}
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={123}>
              <div style={{ position: "absolute", left: 130, top: 152 }}>
                <DoctrineAuditDossier
                  dossierTag="VERDICT #3 · 1776 TRADER-SOVEREIGN TEST × AMZN FY2025 10-K"
                  treatiseRef="BOOK V · CHAPTER II · 1776"
                  treatiseTitle="THE WEALTH OF NATIONS"
                  quoteLead="No two characters seem more inconsistent than those of "
                  quoteEmphasis="trader and sovereign."
                  quoteTail=" As umpire, your duty is open competition; as rival merchant, your incentive is the direct opposite."
                  treatiseNote="Adam Smith's East India Company kill-shot: never let the rule-maker compete inside its own arena."
                  bridgeLabel="CONFLICT!"
                  filingRef="SEC FORM 10-K · FY2025"
                  filingTitle="AMAZON MARKETPLACE"
                  filingRows={[
                    { label: "3P Seller Services", value: "$172.2B", tone: "red", highlight: true },
                    { label: "Advertising Services", value: "$68.6B", tone: "red" },
                    { label: "1P Competing Store", value: "$269.3B", tone: "ink", highlight: true },
                    { label: "3P Share of Paid Units", value: "61%", tone: "muted" },
                  ]}
                  bottomMetricLabel="SELLER FEES + ADS"
                  bottomMetricValue="$240.8B"
                  verdictLabel="SPLIT THE TOLL"
                  verdictTone="red"
                  footerCaption="East India Company in corrugated cardboard: umpire collects $240.8B while running a $269.3B house store."
                  startFrame={0}
                  stampFrame={26}
                />
              </div>
              <SourceBadge tag="INNOVATION EXHIBIT" text="Book V, Ch. II × AMZN FY2025 Form 10-K Note 10" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_01_conveyor_boxes.mp4"
          startFrom={32}
          mode="fullbleed"
          kicker="INSIDE THE EXACT SAME ARENA"
          markerNote="Amazon sets search, Buy Box & Prime eligibility."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={125}>
            <SafeKicker label="THE UMPIRE'S TWO REVENUE ENGINES" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Amazon Marketplace Tolls vs. Own 1P Store (FY2025, $B)"
              subtitle="Merchant tolls ($240.8B) nearly match Amazon's own $269.3B online store"
              data={[
                { label: "1P Online Store", value: 269.3, displayValue: "$269.3B" },
                { label: "3P Seller Fees", value: 172.2, displayValue: "$172.2B", isRed: true },
                { label: "Advertising", value: 68.6, displayValue: "$68.6B", isRed: true },
                { label: "3P + Ads Total", value: 240.8, displayValue: "$240.8B", isRed: true },
              ]}
              x={88}
              y={215}
              width={1220}
              height={600}
              seed={125}
            />
            <div style={{ position: "absolute", left: 1360, top: 270 }}>
              <HeroMetricCard tag="TOLLS / 1P STORE" sub="Hit 96.6% in Q3 2026 10-Q!" accent="red" width={460}>
                89.4%
              </HeroMetricCard>
            </div>
            <SourceBadge tag="FY2025 10-K" text="Note 10 Disaggregated Net Sales ($B)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_11_hundreds_fan.mp4"
          mode="fullbleed"
          kicker="COMPETING AGAINST TENANTS"
          markerNote="$269.3B house store inside the arena it polices."
          badgeText="$269.3B"
          badgeSub="Amazon 1P Online Store Sales (FY25)"
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={127}>
            <SafeKicker label="CARDBOARD MEETS THE GAVEL" tone="red" left={88} top={112} />
            <CutoutStage
              mode="peel-reveal"
              cutoutSrc="media/nbe/prime_box_cutout.png"
              hiddenCutoutSrc="media/nbe/gavel_cutout.png"
              revealFrame={22}
              cutoutWidth={500}
              x={110}
              y={190}
              width={860}
              height={700}
              rotationDeg={-2}
            />
            <ForensicStamp
              topLabel="CEO VERDICT #3"
              text="SPLIT THE TOLL"
              subLabel="Separate umpire from house merchant"
              x={1110}
              y={330}
              width={580}
              startFrame={20}
              rotationDeg={-3}
            />
            <SourceBadge tag="VERDICT #3" text="Trader vs. Sovereign — Failed 1776 Test" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={128}>
            <SafeKicker label="SMITH'S DIAGNOSIS" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 260, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                1773 EAST INDIA COMPANY &rarr; 2026 E-COMMERCE
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.08, marginTop: 20 }}>
                The East India Company packed in corrugated cardboard.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28 }}>
                That explains why sellers feel squeezed while shoppers celebrate.
              </div>
            </div>
            <Img
              src={staticFile("media/nbe/prime_box_cutout.png")}
              style={{
                position: "absolute",
                right: 110,
                bottom: 120,
                width: 470,
                filter: "drop-shadow(0 28px 46px rgba(0,0,0,0.55))",
              }}
            />
            <SourceBadge tag="STRUCTURAL DIAGNOSIS" text="Book V, Ch. II Applied to FY2025 10-K" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_12_laptop_desk.mp4"
          startFrom={38}
          mode="fullbleed"
          kicker="THE MERCHANT PARADOX"
          markerNote="Shoppers love 2-day shipping — sellers face rising tolls."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[9].startFrame} durationInFrames={S3[9].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={130}>
            <SafeKicker label="VERDICT #3 RECEIPT · NEXT: 3D MODEL" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="MARKETPLACE CONFLICT LEDGER"
              subHeader="FY2025 FORM 10-K · ITEM 8"
              items={[
                { label: "3P Share of Paid Units", price: "61%" },
                { label: "3P Seller Services", price: "$172.2B" },
                { label: "Advertising Services", price: "$68.6B" },
                { label: "1P Competing Store", price: "$269.3B" },
                { label: "SMITH VERDICT #3", price: "SPLIT" },
              ]}
              circleIndex={4}
              circleStartFrame={16}
              printStartFrame={-20}
              footer="Next: See the tollbooth trap in 3D"
              framesPerLine={1}
              x={150}
              y={210}
              width={740}
              rotationDeg={-1.2}
            />
            <div style={{ position: "absolute", left: 1020, top: 270 }}>
              <HeroMetricCard tag="NEXT · CHAPTER 05" sub="Q3 2026 10-Q + Bright Studio 3D" accent="red" width={540}>
                96.6%
              </HeroMetricCard>
            </div>
            <SourceBadge tag="NEXT UP" text="3P+Ads reached 96.6% of 1P in Q3 2026" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
