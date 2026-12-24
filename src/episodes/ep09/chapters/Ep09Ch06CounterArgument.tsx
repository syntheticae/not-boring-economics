import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SmithMarketplaceDiorama } from "../../../components/nbe/SmithMarketplaceDiorama";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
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

const CH06 = getEp09Chapter("ch06");
const B1 = getBeat(CH06, "steelman_competition"); // 0..843
const B2 = getBeat(CH06, "breakup_risk"); // 843..1606
const B3 = getBeat(CH06, "diorama_split"); // 1606..2343

const S1 = sliceSubShots(B1, 145); // [141, 141, 141, 140, 140, 140]
const S2 = sliceSubShots(B2, 145); // [128, 127, 127, 127, 127, 127]
const S3 = sliceSubShots(B3, 145); // [123, 123, 123, 123, 123, 122]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](141) + S1[2](141) + S1[4](140) = 422
 * B2: S2[0](128) + S2[3](127) + S2[5](127) = 382
 * B3: S3[2](123) + S3[4](123) = 246
 * Total = 1050f (44.8% of 2343f).
 */
export const brollDurationFrames = 1050;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep09Ch06CounterArgument: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1[3].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 14, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
    { frame: B3.startFrame + S3[0].startFrame + 6, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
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
          { startFrame: 810, endFrame: 828, fadeFrames: 5 },
          { startFrame: 1572, endFrame: 1590, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: steelman_competition (0..843) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_02_freight_highway.mp4"
          startFrom={42}
          mode="fullbleed"
          kicker="CHAPTER 06 · THE STEELMAN COUNTER-ARGUMENT"
          markerNote="Why Adam Smith wouldn't swing a blunt sledgehammer."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={172}>
            <SafeKicker label="TOTAL U.S. RETAIL CONTEXT (EST.)" tone="ink" left={88} top={112} />
            <MarkerSplitBar
              title="Amazon's Estimated Share of Total U.S. Retail Spending"
              subtitle="Even at ~36% of U.S. e-commerce, Amazon remains under 10% of total U.S. retail"
              segments={[
                { label: "Amazon (<10%)", value: 10, displayValue: "<10%", isRed: true },
                { label: "All Other U.S. Retail (90%+)", value: 90, displayValue: "90%+" },
              ]}
              x={88}
              y={245}
              width={1160}
              height={460}
            />
            <div style={{ position: "absolute", left: 1320, top: 270 }}>
              <HeroMetricCard tag="TOTAL U.S. RETAIL" sub="Walmart, Costco, Target & more" accent="ink" width={480}>
                &lt;10%
              </HeroMetricCard>
            </div>
            <SourceBadge tag="INDUSTRY CONTEXT" text="~36% U.S. E-Commerce · <10% Total U.S. Retail" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_09_glass_skyline.mp4"
          startFrom={50}
          mode="split"
          side="left"
          kicker="UNLIKE 1773 EAST INDIA CO."
          markerNote="No act of Parliament outlaws Amazon's rivals."
        >
          <SafeKicker label="ZERO LEGAL MONOPOLY" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="ROYAL CHARTERS HELD" sub="Rivals are legally free to compete" accent="ink" width={490}>
              ZERO
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Big difference vs. 1773!" left={88} bottom={128} fontSize={42} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={174}>
              <SafeKicker label="MARKET DEFINITION MATTERS" tone="ink" left={88} top={112} />
              <MarkerChart
                title="Amazon Estimated U.S. Market Share: Narrow vs. Broad (%)"
                subtitle="High share inside e-commerce (~36%), minority share of total retail (<10%)"
                data={[
                  { label: "Total U.S. Retail", value: 10, displayValue: "<10%" },
                  { label: "U.S. E-Commerce", value: 36, displayValue: "~36%", isRed: true },
                ]}
                x={88}
                y={215}
                width={1160}
                height={600}
                seed={174}
              />
              <ForensicStamp
                topLabel="STEELMAN CHECK"
                text="NO CHARTER"
                subLabel="Active rivals in retail & cloud"
                x={1300}
                y={330}
                width={520}
                startFrame={16}
                rotationDeg={-3}
              />
              <SourceBadge tag="COMPETITION CHECK" text="Industry retail & e-commerce share estimates" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_06_server_cables.mp4"
          startFrom={36}
          mode="fullbleed"
          kicker="REAL COMPETITORS ON BOTH FRONTS"
          markerNote="Walmart, Costco, Shopify, Temu · Azure & Google Cloud."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={176}>
            <SafeKicker label="ACTIVE RIVALS ACROSS BOTH ARENAS" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 215, width: 720, backgroundColor: NBE_COLORS.receipt, border: `3.5px solid ${NBE_COLORS.ink}`, borderTop: `10px solid ${NBE_COLORS.ink}`, padding: "28px 34px", boxShadow: "0 20px 42px rgba(17,17,17,0.16)" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingBottom: 12 }}>
                COMPETITIVE LANDSCAPE LEDGER · RETAIL &amp; CLOUD
              </div>
              {[
                { k: "Physical Retail Giants", v: "Walmart · Costco · Target" },
                { k: "E-Commerce Rivals", v: "Shopify · Temu" },
                { k: "Enterprise Cloud", v: "Azure · Google Cloud" },
                { k: "Amazon Total U.S. Retail", v: "<10% SHARE", red: true },
                { k: "Parliamentary Monopoly", v: "ZERO CHARTER", red: true },
              ].map((r) => (
                <div
                  key={r.k}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    padding: "14px 4px",
                    borderBottom: "1px dashed rgba(17,17,17,0.18)",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 21,
                    fontWeight: r.red ? 800 : 700,
                    color: r.red ? NBE_COLORS.red : NBE_COLORS.ink,
                  }}
                >
                  <span>{r.k}</span>
                  <span>{r.v}</span>
                </div>
              ))}
            </div>
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/server_rack_cutout.png"
              cutoutWidth={360}
              x={920}
              y={180}
              width={860}
              height={460}
              callouts={[
                {
                  fromX: 590,
                  fromY: 165,
                  toX: 430,
                  toY: 145,
                  label: "Azure & Google Cloud",
                  noteX: 545,
                  noteY: 105,
                  startFrame: 8,
                },
                {
                  fromX: 605,
                  fromY: 325,
                  toX: 445,
                  toY: 295,
                  label: "Walmart & Shopify",
                  noteX: 550,
                  noteY: 350,
                  startFrame: 16,
                },
              ]}
            />
            <ForensicStamp
              topLabel="STEELMAN AUDIT"
              text="FIERCE RIVALS"
              subLabel="No royal charter outlawing entry"
              x={1160}
              y={665}
              width={560}
              startFrame={14}
              rotationDeg={-2.5}
            />
            <SourceBadge tag="STEELMAN" text="Competitive pressure on both retail & cloud" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: breakup_risk (843..1606) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_01_conveyor_boxes.mp4"
          startFrom={56}
          mode="fullbleed"
          kicker="THE SLEDGEHAMMER TRAP"
          markerNote="Chop $211.8B logistics into 20 firms — and shoppers pay."
        />
      </Sequence>

      {/* Explicit leftPrefix="$" */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={182}>
              <SafeKicker label="THE COST OF A BLUNT BREAKUP" tone="red" left={88} top={112} />
              <ComparisonScaleBoard
                leftEyebrow="UNIFIED LOGISTICS PIN FACTORY"
                leftValue={211.8}
                leftPrefix="$"
                leftSuffix="B"
                leftDecimals={1}
                leftSub="24-hour continental parcel delivery"
                unitCount={60}
                unitShape="box"
                rightEyebrow="BLUNT SLEDGEHAMMER SPLIT"
                rightStat="20 FIRMS"
                rightSub="Higher consumer prices · Slower shipping"
                startFrame={0}
                slamFrame={18}
                x={88}
                y={220}
                width={1740}
                height={605}
              />
              <SourceBadge tag="BOOK IV · CH. VIII" text="Destroying division of labor punishes consumers" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={183}>
            <SafeKicker label="CLUMSY INTERVENTION BACKFIRES" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="SMITH'S CONSUMER SAFEGUARD · BOOK IV, CH. VIII"
              filingMeta="WHY BLIND DEMOLITION FAILS SMITH'S OWN TEST"
              excerptLines={[
                {
                  text: "Consumption is the sole end and purpose of all production.",
                  highlightPhrase: "sole end and purpose",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "A blunt breakup that raises shopper prices and slows every parcel directly violates Smith's rule.",
                  highlightPhrase: "raises shopper prices",
                  highlightColor: "red",
                  highlightFrame: 26,
                },
              ]}
              marginNote="Fix the conflict — never wreck the pin factory."
              x={88}
              y={235}
              width={1060}
              rotationDeg={-0.7}
              startFrame={0}
            />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/nbe/prime_box_cutout.png"
              backgroundWord="PRICES"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={470}
              x={1185}
              y={195}
              width={660}
              height={700}
              rotationDeg={2}
            />
            <SourceBadge tag="CONSUMER TEST" text="Price, speed & selection come first" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_08_container_port.mp4"
          startFrom={24}
          mode="split"
          side="right"
          kicker="24-HOUR NETWORK SCALE"
          markerNote="Shattering scale taxes everyday families."
        >
          <SafeKicker label="BLUNT BREAKUP RISK" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="LOGISTICS AT RISK" sub="Don't break what lowers prices" accent="red" width={490}>
              $211.8B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Clumsy breakups punish shoppers!" left={88} bottom={128} fontSize={38} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={185}>
            <SafeKicker label="SMITH'S DISTINCTION" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 255, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 800, letterSpacing: 2.6, color: "rgba(255,255,255,0.88)" }}>
                BIG THROUGH LOWER COSTS != MONOPOLY CHOKEPOINT
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.08, marginTop: 20 }}>
                Smith didn&rsquo;t hate big companies. He hated exclusive chokepoints.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 28 }}>
                Put both policy paths side by side in 3D.
              </div>
            </div>
            <ForensicStamp
              topLabel="SMITH'S RULE"
              text="CUT CHOKEPOINTS"
              subLabel="Never shatter earned logistics scale"
              x={1290}
              y={330}
              width={530}
              startFrame={14}
              rotationDeg={-3}
            />
            <SourceBadge tag="POLICY COMPARISON" text="Blunt Breakup vs. Surgical Separation" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_04_canal_barge.mp4"
          startFrom={36}
          mode="fullbleed"
          kicker="TWO POLICY PATHS"
          markerNote="Sledgehammer vs. surgical scalpel."
        />
      </Sequence>

      {/* ==================== BEAT 3: diorama_split (1606..2343) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
          <div style={{ position: "absolute", left: 120, top: 196 }}>
            <SmithMarketplaceDiorama
              mode="surgical_split"
              width={1680}
              height={740}
              title="BRIGHT STUDIO 3D · SURGICAL SEPARATION"
              subtitle="Keep Unified Logistics & AWS Scale Intact · Ring-Fence 1P Store Outside the Neutral Marketplace"
              startFrame={0}
              sweepDurationFrames={S3[0].durationFrames}
              zoomScale={1}
              showCallouts={true}
            />
          </div>
          <SafeKicker label="BRIGHT STUDIO 3D · SURGICAL SEPARATION" tone="ink" left={88} top={112} />
          <SourceBadge tag="TRACK 3 · 3D" text="Keep Scale Economies · Strip Sovereign-Trader Conflict" right={88} bottom={44} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={192}>
            <SafeKicker label="BLUNT BREAKUP VS. SURGICAL SEPARATION" tone="ink" left={88} top={112} />
            <MarkerFlowDiagram
              title="Comparing the Two Antitrust Policy Paths"
              subtitle="Only surgical separation passes both Book I (scale) and Book V (no conflict)"
              layout="horizontal"
              nodes={[
                { id: "b", label: "BLUNT SPLIT", sub: "Breaks Logistics", isRed: true },
                { id: "p", label: "HIGHER PRICES", sub: "Fails Book IV", isRed: true },
                { id: "s", label: "SURGICAL SPLIT", sub: "Keeps Scale + Firewall" },
              ]}
              edges={[
                { from: "b", to: "p", label: "HURTS SHOPPERS", isRed: true },
                { from: "p", to: "s", label: "SMITH'S FIX" },
              ]}
              x={88}
              y={215}
              width={1740}
              height={620}
              seed={192}
            />
            <SourceBadge tag="POLICY DESIGN" text="Preserve Scale · Remove Chokepoints" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_12_laptop_desk.mp4"
          startFrom={44}
          mode="fullbleed"
          kicker="LEVEL PLAYING FIELD"
          markerNote="Earned scale: YES. Exclusive chokepoints: NO."
        />
      </Sequence>

      {/* Reprise surgical_split 3D right across 88% still window! */}
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
          <div style={{ position: "absolute", left: 120, top: 196 }}>
            <SmithMarketplaceDiorama
              mode="surgical_split"
              width={1680}
              height={740}
              title="BRIGHT STUDIO 3D · STRUCTURAL FIREWALL"
              subtitle="Neutral Open Marketplace Umpire Separated Cleanly From Independent 1P Retail Merchant"
              startFrame={0}
              sweepDurationFrames={S3[3].durationFrames}
              zoomScale={1.06}
              showCallouts={true}
            />
          </div>
          <SafeKicker label="THE STRUCTURAL FIREWALL (3D)" tone="red" left={88} top={112} />
          <SourceBadge tag="SMITH'S SOLUTION" text="Scale intact · Conflict removed" right={88} bottom={44} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_05_canal_aerial.mp4"
          startFrom={16}
          mode="fullbleed"
          kicker="PRICE · SPEED · SELECTION"
          markerNote="A sloppy breakup fails Smith's own consumer test."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={196}>
            <SafeKicker label="FINAL CHAPTER · DAY-ONE EXECUTIVE ORDER" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 108, top: 280, maxWidth: 1660 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                $716.9B AUDITED · THREE TESTS COMPLETE
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 92, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.06, marginTop: 20 }}>
                What executive order does CEO Adam Smith sign?
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 50, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28 }}>
                Three surgical clauses straight from 1776.
              </div>
            </div>
            <SourceBadge tag="NEXT · CHAPTER 07" text="Adam Smith's Three-Part CEO Decree" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
