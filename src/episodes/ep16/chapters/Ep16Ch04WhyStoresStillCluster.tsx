import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import {
  MarkerDonutChart,
  MarkerFlowDiagram,
  MarkerLineChart,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS } from "../../../design/tokens";
import {
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep16Ui";
import { buildBeatSfx, getBeat, getEp16Chapter, sliceSubShots } from "./chapterHelpers";

const CH04 = getEp16Chapter("ch04");
const B1 = getBeat(CH04, "burger_king_free_ride"); // 0..1371 (1371f)
const B2 = getBeat(CH04, "diamond_district_search"); // 1371..2087 (716f)
const B3 = getBeat(CH04, "bigger_pie_guarantee"); // 2087..2868 (781f)

const S1 = sliceSubShots(B1, 145); // 10 shots: [138, 137, 137, 137, 137, 137, 137, 137, 137, 137]
const S2 = sliceSubShots(B2, 145); // 5 shots: [144, 143, 143, 143, 143]
const S3 = sliceSubShots(B3, 145); // 6 shots: [131, 130, 130, 130, 130, 130]

/**
 * 7 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](138, broll_08_burger_grill) + S1[3](137, broll_02_intersection_top)
 * + S1[7](137, broll_09_fries_basket) + S2[0](144, broll_12_diamond_ring)
 * + S2[3](143, broll_11_auto_dealership) + S3[0](131, broll_13_mall_atrium)
 * + S3[3](130, broll_14_retail_walkway) = 960f (33.5% of 2868f).
 */
export const brollDurationFrames = 960;

export const Ep16Ch04WhyStoresStillCluster: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B1.startFrame + S1[5].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 1355, endFrame: 1371, fadeFrames: 5 },
          { startFrame: 2071, endFrame: 2087, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: burger_king_free_ride (0..1371) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_08_burger_grill.mp4"
            mode="fullbleed"
            kicker="CHAPTER 04 · FORCE #1: FREE CORPORATE ESPIONAGE"
            markerNote="Why Burger King, Lowe's, and car dealers still pack the exact same block."
          />
          <ContrastPenTag text="Site-selection homework costs hundreds of thousands per lot!" left={88} bottom={120} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={81}>
            <SafeKicker label="THE SITE-SELECTION HOMEWORK BILL" tone="ink" />
            <ThermalReceipt
              header="FIRST-MOVER SITE AUDIT"
              subHeader="MCDONALD'S REAL ESTATE DESK"
              items={[
                { label: "24-Hr Commuter Traffic Count", price: "AUDITED" },
                { label: "3-Mile Household Income Map", price: "AUDITED" },
                { label: "School & Left-Turn Signal Study", price: "AUDITED" },
                { label: "Follower Free-Ride Cost", price: "$0.00!" },
              ]}
              circleIndex={3}
              circleStartFrame={10}
              printStartFrame={-38}
              x={160}
              y={210}
              width={630}
              rotationDeg={-1.5}
            />
            <div style={{ position: "absolute", right: 110, top: 278 }}>
              <HeroMetricCard tag="FOLLOWER RESEARCH COST" sub="Let the market leader test the water!" accent="red">
                $0 FREE
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={82}>
            <SafeKicker label="INFORMATION SPILLOVER LOOP" tone="light" />
            <MarkerFlowDiagram
              title="How a Follower Chain Free-Rides on Site Research"
              subtitle="TOIVANEN & WATERSON (2005) · DEMAND-LEARNING SPILLOVER"
              layout="horizontal"
              nodes={[
                { id: "m1", label: "LEADER AUDITS", sub: "TRAFFIC & INCOME" },
                { id: "m2", label: "OPENS DRIVE-THRU", sub: "PROVES DEMAND" },
                { id: "m3", label: "RIVAL OBSERVES", sub: "FULL PARKING LOT" },
                { id: "m4", label: "OPENS NEXT DOOR", sub: "ZERO GUESSWORK", isRed: true },
              ]}
              edges={[
                { from: "m1", to: "m2", label: "$$$ R&D" },
                { from: "m2", to: "m3", label: "PUBLIC SIGNAL" },
                { from: "m3", to: "m4", label: "FREE RIDE", isRed: true },
              ]}
              x={120}
              y={200}
              width={1680}
              height={660}
              startFrame={-8}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_02_intersection_top.mp4"
            mode="fullbleed"
            kicker="LEFT-TURN LANES & SIGNALIZED ARTERIAL CORNERS"
            markerNote="Months of demographic & traffic engineering revealed in one glowing golden arch."
          />
          <ContrastPenTag text="A busy rival drive-thru is free proof of local demand!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={84}>
            <SafeKicker label="RAND JOURNAL OF ECONOMICS · AUTUMN 2005" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="U.K. LOCAL AUTHORITY DISTRICTS TRACKED (1991–1995)"
              leftValue={450}
              leftSuffix="+"
              leftSub="Every McDonald's & Burger King opening audited over 5 years"
              unitCount={60}
              unitShape="dot"
              rightEyebrow="RIVAL PRESENCE EFFECT"
              rightStat="+ENTRY ODDS"
              rightSub="Existing rival significantly boosted competing chain entry!"
              startFrame={-10}
              slamFrame={12}
              y={184}
              height={760}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={85}>
              <SafeKicker label="PRIMARY ARCHIVE · RAND JOURNAL OF ECONOMICS 36(3):680–699" tone="ink" />
              <EvidenceHighlightCard
                sourceHeader="THE RAND JOURNAL OF ECONOMICS · VOL. 36, NO. 3 (AUTUMN 2005)"
                filingMeta="OTTO TOIVANEN & MICHAEL WATERSON · 'MARKET STRUCTURE AND ENTRY: WHERE'S THE BEEF?'"
                excerptLines={[
                  {
                    text: "Auditing UK counter-service burger openings (1991–1995), rival",
                  },
                  {
                    text: "presence significantly increases the probability of competing entry:",
                    highlightPhrase: "increases the probability of competing entry",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "market-learning and demand spillovers outweigh textbook cannibalization.",
                    highlightPhrase: "market-learning and demand spillovers",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Rivals signal proven burger demand!"
                startFrame={-8}
                x={150}
                y={224}
                width={1600}
                rotationDeg={-0.5}
              />
              <SourceBadge tag="JSTOR" text="STABLE ID 4135237 · TOIVANEN & WATERSON (2005)" left={150} bottom={64} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={86}>
            <SafeKicker label="TEXTBOOK DETERRENCE vs. REAL-WORLD LEARNING" tone="ink" />
            <MarkerChart
              title="Why Followers Prefer Proven Rival Districts"
              subtitle="TOIVANEN & WATERSON (2005) · INFORMATION SIGNAL vs. EMPTY-LOT RISK"
              data={[
                { label: "Untested Empty District", value: 32, displayValue: "HIGH RISK" },
                { label: "Own Outlet Present", value: 58, displayValue: "KNOWN" },
                { label: "Rival Outlet Present", value: 86, displayValue: "PROVEN SPOT!", isRed: true },
              ]}
              maxValue={102}
              x={88}
              y={200}
              width={1080}
              height={660}
              startFrame={-8}
            />
            <div style={{ position: "absolute", right: 88, top: 280 }}>
              <HeroMetricCard tag="WHERE'S THE BEEF? (2005)" sub="Park beside a proven winner!" accent="light">
                SPILLOVER
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_09_fries_basket.mp4"
            mode="fullbleed"
            kicker="MENU DIFFERENTIATION PROTECTS BOTH BURGER CHAINS"
            markerNote="Flame-broiled Whopper vs. Big Mac + drive-thru convenience prevents a $0 price war."
          />
          <ContrastPenTag text="Differentiated menus + free site data = safe clustering!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[8].startFrame} durationInFrames={S1[8].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={88}>
            <SafeKicker label="THE FOLLOWER ADVANTAGE" tone="light" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep16/blue_storefront_cutout.png"
              backgroundWord="SIGNAL"
              backgroundWordColor={NBE_COLORS.red}
              x={88}
              y={170}
              width={1060}
              height={760}
              cutoutWidth={500}
            />
            <div style={{ position: "absolute", right: 88, top: 278 }}>
              <HeroMetricCard tag="ZERO GUESSWORK STRATEGY" sub="Home Depot & Lowe's play the same game!" accent="ink">
                SHADOWING
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[9].startFrame} durationInFrames={S1[9].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={89}>
            <SafeKicker label="FORCE #1 LOCKED · NOW ENTER FORCE #2" tone="red" />
            <ThermalReceipt
              header="TWO CLUSTERING ENGINES"
              subHeader="WHY RIVALS DEFY 1979"
              items={[
                { label: "Force #1 (Burger Chains)", price: "FREE SITE R&D" },
                { label: "Force #2 (Big-Ticket Goods)", price: "MAGNET" },
              ]}
              circleIndex={1}
              circleStartFrame={8}
              printStartFrame={-32}
              x={170}
              y={240}
              width={620}
              rotationDeg={-1.4}
            />
            <ForensicStamp
              topLabel="RAND JOURNAL (2005) · VERIFIED"
              text="FREE ESPIONAGE"
              subLabel="RIVAL FOOTPRINT PROVES LOCAL DEMAND"
              startFrame={8}
              x={950}
              y={390}
              width={780}
              rotationDeg={-5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: diamond_district_search (1371..2087) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_12_diamond_ring.mp4"
            mode="fullbleed"
            kicker="FORCE #2 · BIG-TICKET COMPARISON SHOPPING"
            markerNote="Engagement rings, leather sofas, and pickup trucks don't sell like $3 lemonade."
          />
          <ContrastPenTag text="Nobody trusts the very first jeweler's price tag!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={91}>
              <SafeKicker label="JOURNAL OF URBAN ECONOMICS · VOL. 58 (SEPT 2005)" tone="ink" />
              <EvidenceHighlightCard
                sourceHeader="JOURNAL OF URBAN ECONOMICS · 58(3):488–512 (SEPT 2005)"
                filingMeta="HIDEO KONISHI · 'CONCENTRATION OF COMPETING RETAIL STORES'"
                excerptLines={[
                  {
                    text: "Retail clusters slash consumer search costs and solve the",
                  },
                  {
                    text: "hold-up problem: by credibly committing to low comparison prices,",
                    highlightPhrase: "credibly committing to low comparison prices",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "the market-size expansion effect outweighs local price cutting.",
                    highlightPhrase: "market-size expansion effect outweighs",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Clusters attract 3× the total buyers!"
                startFrame={-8}
                x={150}
                y={224}
                width={1600}
                rotationDeg={0.4}
              />
              <SourceBadge tag="DOI" text="10.1016/J.JUE.2005.08.005 · BOSTON COLLEGE ECONOMICS" left={150} bottom={64} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <DeskCameraCanvas
          worldWidth={1920}
          worldHeight={1080}
          keyframes={[
            { frame: 0, fx: 940, fy: 540, zoom: 1.01 },
            { frame: S2[2].durationFrames - 8, fx: 980, fy: 540, zoom: 1.03 },
          ]}
        >
          <ThermalReceipt
            header="47TH ST DIAMOND DISTRICT"
            subHeader="MANHATTAN · 1 SINGLE BLOCK"
            items={[
              { label: "Independent Jewelers", price: "2,600+ BOOTHS" },
              { label: "Time to Compare 5 Quotes", price: "15 MINUTES" },
              { label: "Isolated Store Search Time", price: "ALL AFTERNOON" },
            ]}
            highlightIndex={1}
            highlightStartFrame={6}
            printStartFrame={-45}
            x={96}
            y={210}
            width={540}
            rotationDeg={-1.5}
          />
          <MarkerLineChart
            title="Search Time Drops Inside a Cluster"
            subtitle="KONISHI (2005) · MINUTES TO COMPARE 5 RIVAL STORES"
            series={[
              {
                name: "Minutes to Compare 5 Stores",
                isRed: true,
                points: [
                  { label: "1 Store", value: 140, displayValue: "140m" },
                  { label: "3 Scattered", value: 85, displayValue: "85m" },
                  { label: "6 Nearby", value: 38, displayValue: "38m" },
                  { label: "12 on 1 Blk", value: 15, displayValue: "15m" },
                ],
              },
            ]}
            x={710}
            y={196}
            width={1110}
            height={650}
            startFrame={-12}
          />
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_11_auto_dealership.mp4"
            mode="fullbleed"
            kicker="AUTO ROWS & FURNITURE DISTRICTS · ONE-STOP COMPARISON"
            markerNote="Test-drive Toyota, Honda, and Ford in one hour on the exact same boulevard."
          />
          <ContrastPenTag text="Slashing search time pulls buyers from 30 miles around!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={94}>
            <SafeKicker label="THE ISOLATED-MONOPOLIST HOLD-UP PROBLEM" tone="ink" />
            <MarkerSplitBar
              title="Why Shoppers Avoid a Lonely Specialty Store 20 Minutes Away"
              subtitle="KONISHI (2005) · SUNK DRIVE TIME LETS AN ISOLATED SELLER OVERCHARGE"
              segments={[
                { label: "Skip Drive (Fear High Markup / Bad Match)", value: 72, displayValue: "72% SKIP", isRed: true },
                { label: "Willing to Risk Isolated Trip", value: 28, displayValue: "28% VISIT" },
              ]}
              x={120}
              y={270}
              width={1680}
              height={380}
              startFrame={-8}
            />
            <SourceBadge tag="HOLD-UP TRAP" text="AN ISOLATED JEWELER KNOWS YOUR AFTERNOON IS ALREADY SUNK ONCE YOU ARRIVE" left={120} bottom={72} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: bigger_pie_guarantee (2087..2868) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_13_mall_atrium.mp4"
            mode="fullbleed"
            kicker="12 RIVALS ON ONE BLOCK = BUILT-IN PRICE HONESTY"
            markerNote="The cluster itself acts as an unbreakable fair-pricing guarantee."
          />
          <ContrastPenTag text="A slice of a giant crowd beats 100% of an empty street!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={96}>
            <SafeKicker label="ISOLATED CORNER vs. 12-STORE COMPARISON MAGNET" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="DAILY BUYERS DRAWN TO 12-DEALER AUTO ROW"
              leftValue={360}
              leftSuffix="+"
              leftSub="Credible price competition expands total foot traffic 3×"
              unitCount={72}
              unitShape="ticket"
              rightEyebrow="LONELY ISOLATED LOT"
              rightStat="18 VISITS"
              rightSub="Owning 100% of a deserted corner still loses money"
              rightCutoutSrc="media/ep16/red_storefront_cutout.png"
              startFrame={-10}
              slamFrame={12}
              y={184}
              height={760}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={97}>
              <SafeKicker label="MARKET-SIZE EFFECT vs. PRICE-CUTTING EFFECT" tone="ink" />
              <MarkerDonutChart
                title="Why Specialty Clusters Out-Earn Isolated Stores"
                subtitle="KONISHI (2005) · CREDIBLE PRICE GUARANTEE GROWS THE TOTAL PIE"
                slices={[
                  { label: "New Foot Traffic Pulled In by Cluster Trust", value: 68, displayValue: "+68% BUYERS", isRed: true },
                  { label: "Baseline Local Walk-In Traffic", value: 32, displayValue: "32% BASE" },
                ]}
                centerLabel="3.1×"
                centerSub="BIGGER CROWD"
                x={88}
                y={196}
                width={1140}
                height={660}
                startFrame={-10}
              />
              <div style={{ position: "absolute", right: 88, top: 280 }}>
                <HeroMetricCard tag="CLUSTER PAYOFF" sub="Smaller % of a much bigger pie!" accent="red">
                  WIN-WIN
                </HeroMetricCard>
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_14_retail_walkway.mp4"
            mode="fullbleed"
            kicker="WHEN CLUSTERING WORKS — AND WHEN IT TURNS TOXIC"
            markerNote="Diamonds and burgers thrive side by side. Pharmacies walked into a trap."
          />
          <ContrastPenTag text="Next: step inside the 3D 25-year pharmacy corner trap →" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={99}>
            <SafeKicker label="THREE DISTINCT REASONS RIVALS SHARE A BLOCK" tone="ink" />
            <MarkerChart
              title="Why Rivals Cluster Across Three Retail Archetypes"
              subtitle="SYNTHESIZING HOTELLING (1929), TOIVANEN (2005) & KONISHI (2005)"
              data={[
                { label: "Diamond / Auto", value: 90, displayValue: "SEARCH TRUST" },
                { label: "Fast Food", value: 82, displayValue: "FREE R&D" },
                { label: "Drugstores", value: 96, displayValue: "CO-PAY TRAP!", isRed: true },
              ]}
              maxValue={110}
              x={88}
              y={200}
              width={1080}
              height={660}
              startFrame={-8}
            />
            <div style={{ position: "absolute", right: 88, top: 280 }}>
              <HeroMetricCard tag="THE DANGEROUS OUTLIER" sub="Pharmacies didn't grow the pie — they split it!" accent="ink">
                $37B TRAP
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={100}>
            <SafeKicker label="CHAPTER 04 VERDICT · WHEN CLUSTERING ACTUALLY ADDS VALUE" tone="ink" />
            <ThermalReceipt
              header="HEALTHY CLUSTERING CHECKLIST"
              subHeader="RAND (2005) + JUE (2005)"
              items={[
                { label: "1. Free-Ride on Traffic R&D", price: "BURGER CHAINS" },
                { label: "2. Slash Big-Ticket Search", price: "AUTO / DIAMONDS" },
                { label: "3. Grow Total Foot Traffic", price: "BIGGER PIE" },
                { label: "Drugstore Twin Corners?", price: "FAILS!" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-38}
              x={170}
              y={210}
              width={630}
              rotationDeg={-1.4}
            />
            <ForensicStamp
              topLabel="KONISHI (2005) · TOIVANEN & WATERSON (2005)"
              text="SEARCH MAGNET"
              subLabel="BIGGER PIE ONLY WORKS FOR COMPARISON GOODS"
              startFrame={8}
              x={950}
              y={390}
              width={790}
              rotationDeg={-5}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
