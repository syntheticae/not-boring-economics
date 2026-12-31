import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { ForensicStamp, RiskAuditCard } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep22Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp22Chapter, sliceSubShots } from "./chapterHelpers";

const CH07 = getEp22Chapter("ch07");
const B1 = getBeat(CH07, "global_luxury_map"); // 0..571 (571f)
const B2 = getBeat(CH07, "veblen_blueprint"); // 571..1363 (792f)
const B3 = getBeat(CH07, "consumer_takeaway"); // 1363..2138 (775f)
const B4 = getBeat(CH07, "ep23_tease"); // 2138..2447 (309f)

const S1 = sliceSubShots(B1, 120); // 5 shots: [115, 114, 114, 114, 114]
const S2 = sliceSubShots(B2, 134); // 6 shots: [132, 132, 132, 132, 132, 132]
const S3 = sliceSubShots(B3, 132); // 6 shots: [130, 129, 129, 129, 129, 129]
const S4 = sliceSubShots(B4, 110); // 3 shots: [103, 103, 103]

/**
 * 7 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](115, broll_15_swiss_alps_train) + S1[4](114, broll_11_geneva_bridge)
 * + S2[1](132, broll_01_watch_green) + S2[4](132, broll_08_diamond_rings)
 * + S3[1](129, broll_09_gold_rings) + S3[4](129, broll_12_lake_geneva)
 * + S4[0](103, broll_04_cash_fan) = 854f (34.9% of 2447f).
 */
export const brollDurationFrames = 854;

/**
 * Explicitly spaced global pins with explicit `labelSide` overrides (lesson from EP21 Ch07!)
 * so zero Europe/Asia labels graze adjacent pins on the world Natural Earth projection.
 */
const GLOBAL_LUXURY_PINS = [
  { name: "New York", lon: -74.0, lat: 40.7, tag: "TOURNEAU / WOSG", isRed: false, revealFrame: 12, labelSide: "bottom" as const },
  { name: "London & Paris", lon: -0.1, lat: 51.5, tag: "FLAGSHIPS · €91.6M", isRed: false, revealFrame: 8, labelSide: "top" as const },
  { name: "Geneva · Bulle", lon: 6.6, lat: 46.5, tag: "HQ · CHF 1B SITE", isRed: true, revealFrame: 4, labelSide: "bottom" as const },
  { name: "Dubai", lon: 55.3, lat: 25.2, tag: "COLLECTOR HUB", isRed: true, revealFrame: 18, labelSide: "bottom" as const },
  { name: "Hong Kong & Tokyo", lon: 135.5, lat: 34.5, tag: "ASIA DEMAND SURGE", isRed: true, revealFrame: 24, labelSide: "top" as const },
];

const GLOBAL_LUXURY_ARCS = [
  { from: [6.6, 46.5] as [number, number], to: [-74.0, 40.7] as [number, number], startFrame: 8, durationFrames: 24 },
  { from: [6.6, 46.5] as [number, number], to: [55.3, 25.2] as [number, number], startFrame: 16, durationFrames: 24 },
  { from: [55.3, 25.2] as [number, number], to: [135.5, 34.5] as [number, number], startFrame: 24, durationFrames: 26 },
];

export const Ep22Ch07GlobalBlueprint: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 4, src: "audio/sfx/sub_drop.wav", volume: 0.22, durationFrames: 22 },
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
        bgmOutroVol={0.38}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 16, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: global_luxury_map (0..571) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_15_swiss_alps_train.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · THE GLOBAL SUPPLY MACHINE"
          badgeText="GENEVA · BIENNE · BULLE"
          badgeSub="Steel cases and mechanical movements flow outward across five continents."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep22/steel_watch_cutout.png"
            label="SWISS ENGINE"
            sublabel="1.15M units worldwide!"
            position="top-right"
            startFrame={10}
            durationFrames={96}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <ForensicMapCanvas
          eyebrow="GLOBAL SUPPLY MACHINE · SWITZERLAND TO COLLECTOR HUBS"
          title="Geneva & Bulle → Paris · London · New York · Dubai · Asia"
          surface="ink"
          center={[30, 26]}
          scale={295}
          pins={GLOBAL_LUXURY_PINS}
          arcs={GLOBAL_LUXURY_ARCS}
        >
          <SourceBadge tag="GLOBAL MAP" text="FHS 2025 Exports · Autorité Decision 23-D-13 · Bucherer / WOSG" left={88} bottom={56} dark />
        </ForensicMapCanvas>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={703}>
            <SafeKicker label="GLOBAL DEMAND CORRIDORS · 5 CONTINENTS" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.04 }}>
                Swiss Supply Meets{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Global</span>
                </RedPenWrap>{" "}
                Collector Heat.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                London, New York, Dubai, Hong Kong, and Tokyo all chase the same steel cases!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="SHOWROOM ANCHORS" sub="Bucherer · Tourneau · WOSG" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>GLOBAL</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep22/steel_watch_cutout.png"
              tag="END-TO-END FLOW"
              caption="Geneva & Bienne build the movement; global flagship doors ration every allocation."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={704}>
            <SafeKicker label="EVERY LINK IN THE CHAIN · GLOBAL AUDIT" tone="ink" />
            <PnLStatement
              filingTag="GLOBAL LUXURY SUPPLY FOOTPRINT · 2025–2026"
              title="Five Nodes Behind Every Locked Boutique Case"
              period="SWITZERLAND TO GLOBAL COLLECTOR HUBS"
              unitNote="SUPPLY-CHAIN AUDIT"
              valueColLabel="SCALE"
              pctColLabel="ROLE"
              rows={[
                { label: "Geneva · Bienne · Bulle (Switzerland)", value: "1.15M/YR", pct: "BUILD + CHF 1B" },
                { label: "Paris (Autorité de la concurrence)", value: "€91.6M", pct: "ONLINE BAN" },
                { label: "London & New York (Bucherer / WOSG)", value: "FLAGSHIPS", pct: "ALLOCATION" },
                { label: "Dubai · Hong Kong · Tokyo", value: "DEMAND", pct: "COLLECTOR HUBS", highlightRed: true, isTotal: true },
              ]}
              circleRowIndex={3}
              circleStartFrame={12}
              startFrame={-24}
              x={88}
              y={212}
              width={1140}
              footnote="Synthesized from FHS 2025 exports, Morgan Stanley (Feb 2026), and official regulatory filings."
            />
            <CutoutSpecimenStrip
              src="media/ep22/watch_box_cutout.png"
              tag="COORDINATED SYSTEM"
              caption="Supply discipline in Switzerland feeds collector heat across every major luxury capital."
              right={88}
              bottom={116}
              width={520}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_11_geneva_bridge.mp4"
          mode="fullbleed"
          kicker="PERFECTING SCARCITY ECONOMICS"
          badgeText="THE MODERN BLUEPRINT"
          badgeSub="Rolex didn't invent status economics — it perfected all four interlocking gears."
        />
      </Sequence>

      {/* ==================== BEAT 2: veblen_blueprint (571..1363) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={711}>
              <SafeKicker label="THE 4-STEP SCARCITY BLUEPRINT" tone="ink" />
              <MarkerFlowDiagram
                title="How Rolex Perfected Modern Luxury Scarcity Economics"
                subtitle="FOUR INTERLOCKING GEARS THAT KEEP DESIRE PERMANENTLY HOT"
                layout="loop"
                nodes={[
                  { id: "v1", label: "1. Underprice MSRP", sub: "Sticker < resale clearing", isRed: false },
                  { id: "v2", label: "2. Dealer Bundling", sub: "Jewelry & gold loyalty", isRed: true },
                  { id: "v3", label: "3. Private Charity", sub: "Zero Wall St. pressure", isRed: false },
                  { id: "v4", label: "4. RCPO Trust Vault", sub: "+23–30% official seal", isRed: true },
                ]}
                edges={[
                  { from: "v1", to: "v2", label: "QUEUE" },
                  { from: "v2", to: "v3", label: "MARGIN", isRed: true },
                  { from: "v3", to: "v4", label: "PATIENCE" },
                  { from: "v4", to: "v1", label: "FLOOR", isRed: true },
                ]}
                x={88}
                y={204}
                width={1744}
                height={650}
                startFrame={-12}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_01_watch_green.mp4"
          mode="fullbleed"
          kicker="GEAR 01 & 02 · STICKER GAP + DEALER LOYALTY"
          badgeText="DESIRE NEVER COOLS"
          badgeSub="Official retail stays below secondary clearing — while dealers monetize the line."
        >
          <BrollFloatingStatChartNBE
            title="SCARCITY BLUEPRINT PILLARS"
            unitLabel="3 CORE LEVERS"
            bars={[
              { label: "Becker Underpricing", value: 92, displayValue: "HEAT", isRed: true },
              { label: "Foundation Patience", value: 96, displayValue: "SHIELD" },
              { label: "RCPO Resale Vault", value: 84, displayValue: "+30%", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={0}
            durationFrames={120}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={713}>
            <SafeKicker label="GEAR 03 & 04 · GOVERNANCE + CERTIFICATION" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1030 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Shield Behind a{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Foundation</span>
                </RedPenWrap>{" "}
                — Then Monetize Trust in Resale.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                Buyers gladly pay extra for your official Swiss authentication stamp!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="RCPO TRUST STAMP" sub="Racing toward $1B annual pace" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>+30%</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep22/cpo_wax_seal_cutout.png"
              tag="CERTIFIED SEAL"
              caption="Even the secondary market now strengthens official showroom traffic and price floors."
              left={88}
              bottom={132}
              width={670}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={714}>
            <SafeKicker label="ACROSS ULTRA-LUXURY · SAME PLAYBOOK" tone="ink" />
            <RiskAuditCard
              index="01"
              tag="HOROLOGY"
              title="Rolex (Geneva)"
              metric="1.15M/YR"
              explanation="Exhibition-only steel showcases, independent dealer allocation, and RCPO vaulting."
              x={88}
              y={236}
              width={548}
              accent
              startFrame={4}
            />
            <RiskAuditCard
              index="02"
              tag="SUPERCAR ALLOCATIONS"
              title="Ferrari (Maranello)"
              metric="CAPPED"
              explanation="Strict production caps and repeat-client loyalty tiers for flagship allocations."
              x={686}
              y={236}
              width={548}
              startFrame={14}
            />
            <RiskAuditCard
              index="03"
              tag="LEATHER BOUTIQUES"
              title="Hermès (Paris)"
              metric="BIRKIN"
              explanation="Boutique relationship sorting cleared by federal court dismissal in Sept 2025."
              x={1284}
              y={236}
              width={548}
              startFrame={24}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_08_diamond_rings.mp4"
          mode="fullbleed"
          kicker="FERRARI · HERMÈS · ROLEX"
          badgeText="STATUS DISCIPLINE"
          badgeSub="Across supercars, handbags, and steel watches, scarcity obeys the same math."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={716}>
            <SafeKicker label="THE HONEST TAKEAWAY FOR YOU" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Luxury Watches Are{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Never</span>
                </RedPenWrap>{" "}
                Guaranteed Investments.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                The 2022 cooldown proved hype cuts both ways the moment momentum fades!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="REALITY CHECK" sub="Gold & dress pieces drop below MSRP" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>NO LOCK</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep22/steel_watch_cutout.png"
              tag="EDUCATIONAL ANALYSIS"
              caption="Buy a watch because you love the craft — never expecting guaranteed financial returns."
              left={88}
              bottom={132}
              width={680}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: consumer_takeaway (1363..2138) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={721}>
              <SafeKicker label="CONSUMER REALITY CHECK · 2022 COOLDOWN" tone="ink" />
              <PnLStatement
                filingTag="SECONDARY MARKET REALITY CHECK (2022–2026)"
                title="What Happens When Watch Hype Cools Down"
                period="EDUCATIONAL MARKET AUDIT — NOT INVESTMENT ADVICE"
                unitNote="RESALE VS RETAIL BENCHMARKS"
                valueColLabel="SHIFT"
                pctColLabel="REALITY"
                rows={[
                  { label: "Mar 2022 Speculative Steel Peak", value: "3× MSRP", pct: "BUBBLE" },
                  { label: "2023–2024 Core Steel Cooldown", value: "−30–50%", pct: "PULLBACK", highlightRed: true },
                  { label: "Solid Gold & Dress Watches Used", value: "< RETAIL", pct: "INSTANT DROP", highlightRed: true },
                  { label: "Guaranteed Watch Investment?", value: "MYTH", pct: "ZERO LOCK", highlightRed: true, isTotal: true },
                ]}
                circleRowIndex={3}
                circleStartFrame={12}
                startFrame={-24}
                x={88}
                y={212}
                width={1140}
                footnote="Educational economic analysis only — never financial or watch-buying advice."
              />
              <CutoutSpecimenStrip
                src="media/ep22/watch_box_cutout.png"
                tag="HYPE WARNING"
                caption="Chasing momentum near a peak teaches an expensive lesson when demand normalizes."
                right={88}
                bottom={116}
                width={520}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_09_gold_rings.mp4"
          mode="fullbleed"
          kicker="THE HARD LESSON OF HYPE CYCLES"
          badgeText="BELOW RETAIL DAY ONE"
          badgeSub="Plenty of gold and dress references drop below boutique MSRP the moment you exit."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={723}>
            <SafeKicker label="THE DEEPER LESSON BEHIND THE GLASS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1030 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Look Right Beside That Little{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Waitlist</span>
                </RedPenWrap>{" "}
                Card.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                The entire lesson sits in plain sight behind that locked glass case!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="EVERYDAY RETAIL" sub="Empty shelf = supply failure" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>FAILURE</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep22/steel_watch_cutout.png"
              tag="THE INVERSION"
              caption="In normal stores an empty case costs sales; in status economics it builds the brand."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={724}>
            <SafeKicker label="FINAL THESIS · STATUS ECONOMICS" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1040 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                In Status Economics, an{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Empty Shelf</span>
                </RedPenWrap>{" "}
                IS the Marketing Campaign.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Every &ldquo;Exhibition Only&rdquo; sign advertises desirability for free!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 236 }}>
              <ForensicStamp
                topLabel="EP22 FINAL VERDICT"
                text="MARKETING"
                subLabel="EMPTY SHELF = STATUS ENGINE"
                x={0}
                y={0}
                width={500}
                rotationDeg={-4}
                startFrame={10}
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_12_lake_geneva.mp4"
          mode="fullbleed"
          kicker="NOT BORING ECONOMICS · AUDIT CLOSED"
          badgeText="EXHIBITION ONLY"
          badgeSub="When scarcity is the product, saying no is the ultimate profit moat."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={726}>
            <SafeKicker label="THE WAITLIST AUDIT · CLOSED" tone="ink" />
            <ForensicStamp
              topLabel="TRACK 2 · PRIMARY SOURCES VERIFIED"
              text="AUDIT CLOSED"
              subLabel="BECKER · WOSG · FONDATION · RCPO · BULLE"
              x={490}
              y={320}
              width={940}
              rotationDeg={-2.5}
              startFrame={6}
            />
            <SourceBadge tag="NEXT EPISODE" text="Secret Profit Engines Behind Everyday Icons" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: ep23_tease (2138..2447) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_04_cash_fan.mp4"
          mode="fullbleed"
          kicker="NEXT TIME ON NOT BORING ECONOMICS · EP23"
          badgeText="SECRET PROFIT ENGINE"
          badgeSub="Another everyday icon whose real business hides completely behind the counter."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/marble_bank_cutout.png"
            label="NEXT AUDIT: EP23"
            sublabel="McDonald's Form 10-K!"
            position="top-right"
            startFrame={8}
            durationFrames={86}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={732}>
            <SafeKicker label="NEXT EPISODE · FORM 10-K FORENSICS (MCD)" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 920 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.04 }}>
                Why McDonald&apos;s Makes Billions From{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Rent</span>
                </RedPenWrap>{" "}
                — Not Burgers.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 22 }}>
                Auditing the world&apos;s greatest disguised real-estate empire next!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 244 }}>
              <SplitFlapCounterNBE
                label="MCDONALD'S REAL PROFIT ENGINE"
                fromValue="FLIPPING BURGERS"
                toValue="REAL ESTATE RENT"
                flipFrame={16}
                flipDuration={14}
                tone="red"
                width={580}
                fontSize={52}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="COMING NEXT · EP23"
              caption="NYSE: MCD Form 10-K franchise rent vs burger margin teardown."
              left={88}
              bottom={120}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={733}>
            <SafeKicker label="NOT BORING ECONOMICS · EP23 PREVIEW" tone="ink" />
            <ForensicStamp
              topLabel="NEXT EPISODE · FORM 10-K AUDIT"
              text="MCDONALD'S"
              subLabel="BILLIONS IN REAL-ESTATE RENT"
              x={520}
              y={320}
              width={880}
              rotationDeg={-3}
              startFrame={6}
            />
            <ContrastPenTag text="See you inside the Form 10-K next time!" left={88} bottom={84} fontSize={40} tone="red" startFrame={8} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
