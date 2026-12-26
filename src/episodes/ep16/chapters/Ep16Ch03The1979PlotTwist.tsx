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
  MarkerFlowDiagram,
  MarkerLineChart,
  MarkerSplitBar,
  MarkerWaterfallChart,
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

const CH03 = getEp16Chapter("ch03");
const B1 = getBeat(CH03, "fixed_price_blindspot"); // 0..799 (799f)
const B2 = getBeat(CH03, "undercut_death_spiral"); // 799..1744 (945f)
const B3 = getBeat(CH03, "gas_station_spread"); // 1744..2865 (1121f)

const S1 = sliceSubShots(B1, 145); // 6 shots: [134, 133, 133, 133, 133, 133]
const S2 = sliceSubShots(B2, 145); // 7 shots: [135, 135, 135, 135, 135, 135, 135]
const S3 = sliceSubShots(B3, 145); // 8 shots: [141, 140, 140, 140, 140, 140, 140, 140]

/**
 * 7 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](134, broll_05_beach_swimmers) + S1[3](133, broll_06_architect_sketch)
 * + S2[0](135, broll_04_beach_coastline) + S2[4](135, broll_16_supermarket_aisle)
 * + S3[0](141, broll_07_highway_drive) + S3[3](140, broll_01_boulevard_aerial)
 * + S3[6](140, broll_11_auto_dealership) = 958f (33.4% of 2865f).
 */
export const brollDurationFrames = 958;

export const Ep16Ch03The1979PlotTwist: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B1.startFrame + S1[4].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 783, endFrame: 799, fadeFrames: 5 },
          { startFrame: 1728, endFrame: 1744, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: fixed_price_blindspot (0..799) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_05_beach_swimmers.mp4"
            mode="fullbleed"
            kicker="CHAPTER 03 · 50 YEARS OF TEXTBOOK ORTHODOXY (1929–1979)"
            markerNote="Generations of professors taught Hotelling's beach as universal law."
          />
          <ContrastPenTag text="One fatal assumption hid inside Hotelling's fine print!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={61}>
            <SafeKicker label="THE HIDDEN ASSUMPTION · FROZEN PRICE TAGS" tone="ink" />
            <ThermalReceipt
              header="HOTELLING FINE-PRINT AUDIT"
              subHeader="1929 EQUATION PARAMETERS"
              items={[
                { label: "Location Variable (x1, x2)", price: "FREE TO MOVE" },
                { label: "Price Variable (p1, p2)", price: "FROZEN $3" },
                { label: "Price Undercutting Allowed?", price: "NO (LOCKED)" },
              ]}
              circleIndex={1}
              circleStartFrame={8}
              printStartFrame={-34}
              x={160}
              y={220}
              width={630}
              rotationDeg={-1.6}
            />
            <div style={{ position: "absolute", right: 110, top: 278 }}>
              <HeroMetricCard tag="50-YEAR BLIND SPOT" sub="What if vendors can change prices?" accent="red">
                FROZEN $3
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={62}>
            <SafeKicker label="SEPTEMBER 1979 · SIX PAGES THAT SHOOK GAME THEORY" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="YEARS HOTELLING'S PROOF STOOD UNCHALLENGED"
              leftValue={50}
              leftSuffix=" YRS"
              leftSub="1929 to 1979 — cited across economics, politics & retail"
              unitCount={50}
              unitShape="dot"
              rightEyebrow="ECONOMETRICA REBUTTAL"
              rightStat="6 PAGES"
              rightSub="d'Aspremont, Gabszewicz & Thisse (Vol. 47, pp. 1145–1150)"
              startFrame={-10}
              slamFrame={12}
              y={184}
              height={760}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_06_architect_sketch.mp4"
            mode="fullbleed"
            kicker="CLAUDE D'ASPREMONT · JEAN GABSZEWICZ · JACQUES-FRANÇOIS THISSE"
            markerNote="Same 1-mile boardwalk — except now both vendors hold a marker to slash prices."
          />
          <ContrastPenTag text="Unfreeze the price sign and the center collapses!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={64}>
              <SafeKicker label="PRIMARY ARCHIVE · ECONOMETRICA (SEPTEMBER 1979)" tone="ink" />
              <EvidenceHighlightCard
                sourceHeader="ECONOMETRICA · VOL. 47, NO. 5, PP. 1145–1150 (SEPT 1979)"
                filingMeta="D'ASPREMONT, GABSZEWICZ & THISSE · CORE BELGIAN GAME-THEORY PROOF"
                excerptLines={[
                  {
                    text: "Hotelling's Principle of Minimum Differentiation fails whenever",
                  },
                  {
                    text: "firms choose both location and price: close proximity triggers",
                    highlightPhrase: "firms choose both location and price",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "discontinuous demand jumps and destroys any central equilibrium.",
                    highlightPhrase: "destroys any central equilibrium",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Standing wall-to-wall turns suicidal!"
                startFrame={-8}
                x={150}
                y={224}
                width={1600}
                rotationDeg={-0.4}
              />
              <SourceBadge tag="ECONOMETRICA" text="VOL. 47, NO. 5 · QUADRATIC TRANSPORT COST REFORMULATION" left={150} bottom={64} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={65}>
            <SafeKicker label="TWO-STAGE GAME: LOCATION FIRST, PRICE SECOND" tone="light" />
            <MarkerFlowDiagram
              title="What Happens When Both Vendors Get a Price Marker"
              subtitle="TWO-STAGE SPATIAL + BERTRAND PRICE COMPETITION"
              layout="horizontal"
              nodes={[
                { id: "p1", label: "0 FT APART", sub: "DEAD CENTER" },
                { id: "p2", label: "-10¢ CUT", sub: "STEALS 100%" },
                { id: "p3", label: "RIVAL -20¢", sub: "SNATCHES BACK" },
                { id: "p4", label: "$0 PROFIT", sub: "MARGINAL COST", isRed: true },
              ]}
              edges={[
                { from: "p1", to: "p2", label: "$2.90" },
                { from: "p2", to: "p3", label: "$2.80" },
                { from: "p3", to: "p4", label: "SPIRAL", isRed: true },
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

      {/* ==================== BEAT 2: undercut_death_spiral (799..1744) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_04_beach_coastline.mp4"
            mode="fullbleed"
            kicker="SPACED APART vs. STANDING WALL TO WALL"
            markerNote="Half a mile apart, a 10-cent discount barely moves the middle line."
          />
          <ContrastPenTag text="At zero feet apart, a 10-cent cut steals the ENTIRE beach!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={67}>
            <SafeKicker label="CUSTOMERS STOLEN BY A 10-CENT PRICE CUT" tone="ink" />
            <MarkerChart
              title="Share Captured by Cutting Price from $3.00 to $2.90"
              subtitle="SPATIAL BUFFER PROTECTS MARGINS — ZERO DISTANCE DESTROYS THEM"
              data={[
                { label: "0.50 mi Apart", value: 54, displayValue: "54% (+4%)" },
                { label: "0.25 mi Apart", value: 62, displayValue: "62% (+12%)" },
                { label: "0.00 mi Apart", value: 100, displayValue: "100% ALL!", isRed: true },
              ]}
              maxValue={115}
              x={88}
              y={200}
              width={1080}
              height={660}
              startFrame={-8}
            />
            <div style={{ position: "absolute", right: 88, top: 280 }}>
              <HeroMetricCard tag="ZERO WALKING BUFFER" sub="10¢ cheaper wins 100% of the line!" accent="red">
                100% LINE
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={68}>
              <SafeKicker label="20-MINUTE BOARDWALK PRICE WAR TO MARGINAL COST" tone="red" />
              <MarkerWaterfallChart
                title="Undercutting Spiral When Rivals Stand Side by Side"
                subtitle="PRICE PER CUP COLLAPSES TO RAW COST OF LEMONS, SUGAR & ICE"
                steps={[
                  { label: "Start", delta: 3.0, displayValue: "$3.00", kind: "start" },
                  { label: "Red Cut", delta: -0.1, displayValue: "$2.90", kind: "negative" },
                  { label: "Blue Cut", delta: -0.1, displayValue: "$2.80", kind: "negative" },
                  { label: "Price War", delta: -1.95, displayValue: "-$1.95", kind: "negative", isRed: true },
                  { label: "Ice + Cup", delta: 0.85, displayValue: "$0.85 COST", kind: "total", isRed: true },
                ]}
                x={88}
                y={200}
                width={1120}
                height={660}
                startFrame={-10}
              />
              <div style={{ position: "absolute", right: 88, top: 280 }}>
                <HeroMetricCard tag="NET ECONOMIC PROFIT" sub="Zero profit left for either cart!" accent="ink">
                  $0.00
                </HeroMetricCard>
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={69}>
            <SafeKicker label="BERTRAND PARADOX AT ZERO DISTANCE" tone="red" />
            <ThermalReceipt
              header="WALL-TO-WALL PRICE WAR"
              subHeader="MINUTE-BY-MINUTE MARGIN BLEED"
              items={[
                { label: "12:00 PM — Frozen List", price: "$3.00 / CUP" },
                { label: "12:02 PM — Red Undercuts", price: "$2.90 (100%)" },
                { label: "12:04 PM — Blue Retaliates", price: "$2.80 (100%)" },
                { label: "12:20 PM — Raw Lemon Cost", price: "$0.85 ($0 NET)" },
              ]}
              highlightIndex={3}
              highlightStartFrame={6}
              printStartFrame={-38}
              x={170}
              y={210}
              width={640}
              rotationDeg={-1.4}
            />
            <ForensicStamp
              topLabel="ECONOMETRICA (1979) · PROPOSITION 1"
              text="ZERO PROFIT WAR"
              subLabel="IDENTICAL NEIGHBORS BLEED MARGINS DRY"
              startFrame={10}
              x={960}
              y={390}
              width={770}
              rotationDeg={-5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_16_supermarket_aisle.mp4"
            mode="fullbleed"
            kicker="WHEN PRICES ARE VISIBLE & FLEXIBLE · DISTANCE IS ARMOR"
            markerNote="Physical distance gives each store a local cushion before shoppers switch."
          />
          <ContrastPenTag text="To escape a price war, smart rivals run to opposite ends!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <DeskCameraCanvas
          worldWidth={1920}
          worldHeight={1080}
          keyframes={[
            { frame: 0, fx: 940, fy: 540, zoom: 1.01 },
            { frame: S2[5].durationFrames - 8, fx: 980, fy: 540, zoom: 1.03 },
          ]}
        >
          <ThermalReceipt
            header="TWO OPPOSITE FORCES"
            subHeader="HOTELLING vs. D'ASPREMONT"
            items={[
              { label: "Centripetal Pull (Volume)", price: "SLIDE INWARD" },
              { label: "Centrifugal Push (Price War)", price: "RUN APART" },
              { label: "Flexible-Price Winner", price: "ENDS!" },
            ]}
            circleIndex={2}
            circleStartFrame={8}
            printStartFrame={-45}
            x={96}
            y={210}
            width={540}
            rotationDeg={-1.5}
          />
          <MarkerLineChart
            title="Profit Rises With Distance Between Rivals"
            subtitle="EQUILIBRIUM MARKUP UNDER QUADRATIC TRANSPORT COSTS"
            series={[
              {
                name: "Profit per Cup ($)",
                isRed: true,
                points: [
                  { label: "0.0 mi", value: 0.0, displayValue: "$0.00" },
                  { label: "0.3 mi", value: 0.65, displayValue: "$0.65" },
                  { label: "0.6 mi", value: 1.35, displayValue: "$1.35" },
                  { label: "1.0 mi", value: 2.15, displayValue: "$2.15" },
                ],
              },
            ]}
            annotation={{ pointIndex: 3, seriesIndex: 0, text: "$2.15 max spread" }}
            x={710}
            y={196}
            width={1110}
            height={650}
            startFrame={-12}
          />
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={72}>
            <SafeKicker label="MAXIMUM DIFFERENTIATION · OPPOSITE ENDS OF TOWN" tone="ink" />
            <CutoutStage
              mode="peel-reveal"
              cutoutSrc="media/ep16/steel_clamp_cutout.png"
              hiddenCutoutSrc="media/ep16/blue_storefront_cutout.png"
              revealFrame={14}
              x={88}
              y={170}
              width={1060}
              height={760}
              cutoutWidth={500}
            />
            <div style={{ position: "absolute", right: 88, top: 278 }}>
              <HeroMetricCard tag="D'ASPREMONT EQUILIBRIUM" sub="Spread out to protect profit margins!" accent="light">
                MAX SPREAD
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: gas_station_spread (1744..2865) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_07_highway_drive.mp4"
            mode="fullbleed"
            kicker="REAL-WORLD PROOF · LOS ANGELES GASOLINE STATIONS (2002)"
            markerNote="Drivers read 3-foot glowing fuel prices from three blocks away."
          />
          <ContrastPenTag text="Janet Netz & Beck Taylor mapped hundreds of LA gas stations!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={74}>
            <SafeKicker label="THE REVIEW OF ECONOMICS AND STATISTICS · VOL. 84 (FEB 2002)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="REVIEW OF ECONOMICS AND STATISTICS · 84(1):162–175 (2002)"
              filingMeta="JANET S. NETZ & BECK A. TAYLOR · LOS ANGELES BASIN RETAIL GASOLINE AUDIT"
              excerptLines={[
                {
                  text: "In Los Angeles retail gasoline markets, stations selling identical",
                },
                {
                  text: "regular unleaded fuel locate significantly farther apart spatially",
                  highlightPhrase: "locate significantly farther apart spatially",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "as local price competition intensifies — unless differentiated by services.",
                  highlightPhrase: "unless differentiated by services",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Pure commodity fuel pushes stations apart!"
              startFrame={-8}
              x={150}
              y={224}
              width={1600}
              rotationDeg={0.4}
            />
            <SourceBadge tag="DOI" text="10.1162/003465302317331991 · EMPIRICAL SPATIAL COMPETITION" left={150} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={75}>
              <SafeKicker label="COMMODITY GAS vs. DIFFERENTIATED SERVICE STATIONS" tone="ink" />
              <MarkerSplitBar
                title="How LA Gas Stations Escape Same-Corner Price Wars"
                subtitle="NETZ & TAYLOR (2002) · SPATIAL SPREAD vs. PRODUCT DIFFERENTIATION"
                segments={[
                  { label: "Plain Unleaded Only → Spread Apart Spatially", value: 64, displayValue: "SPREAD OUT", isRed: true },
                  { label: "Car Wash / Repair / Mini-Mart → Can Share Corner", value: 36, displayValue: "ADD EXTRAS" },
                ]}
                x={120}
                y={270}
                width={1680}
                height={380}
                startFrame={-8}
              />
              <SourceBadge tag="KEY INSIGHT" text="YOU ONLY SURVIVE NEXT DOOR IF YOU DON'T FIGHT PURELY ON POSTED PRICE" left={120} bottom={72} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_01_boulevard_aerial.mp4"
            mode="fullbleed"
            kicker="3-FOOT STREET SIGNS · INSTANT PRICE TRANSPARENCY"
            markerNote="When buyers see exact prices before turning the wheel, identical neighbors bleed."
          />
          <ContrastPenTag text="Add a car wash or mini-mart to soften head-to-head fuel cuts!" left={88} bottom={120} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={77}>
            <SafeKicker label="THE SPATIAL SURVIVAL MATRIX" tone="ink" />
            <MarkerChart
              title="Incentive to Spread Apart When Price Competition Heats Up"
              subtitle="NETZ & TAYLOR (2002) · SPATIAL SEPARATION BY PRODUCT HOMOGENEITY"
              data={[
                { label: "Pure Fuel", value: 92, displayValue: "MAX SPREAD", isRed: true },
                { label: "+ Mini-Mart", value: 54, displayValue: "MODERATE" },
                { label: "+ Service Bay", value: 34, displayValue: "CAN CLUSTER" },
              ]}
              maxValue={108}
              x={88}
              y={200}
              width={1080}
              height={660}
              startFrame={-8}
            />
            <div style={{ position: "absolute", right: 88, top: 280 }}>
              <HeroMetricCard tag="PURE COMMODITY RULE" sub="3-foot price signs punish close neighbors!" accent="ink">
                SPREAD OUT
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={78}>
            <SafeKicker label="THE BIG MYSTERY DEEPENS" tone="red" />
            <ThermalReceipt
              header="THE 1979–2002 VERDICT"
              subHeader="WHEN RIVALS SHOULD FLEE"
              items={[
                { label: "Identical Goods + Visible Price", price: "SPREAD APART" },
                { label: "LA Plain Unleaded Stations", price: "CONFIRMED" },
                { label: "Yet Burger King & Dealerships?", price: "CLUSTER!" },
              ]}
              circleIndex={2}
              circleStartFrame={10}
              printStartFrame={-36}
              x={160}
              y={220}
              width={640}
              rotationDeg={-1.5}
            />
            <div style={{ position: "absolute", right: 110, top: 280 }}>
              <HeroMetricCard tag="NEXT FORENSIC QUESTION" sub="What overpowers the price-war threat?" accent="red">
                2 FORCES
              </HeroMetricCard>
            </div>
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_11_auto_dealership.mp4"
            mode="fullbleed"
            kicker="SO WHY DO BURGER CHAINS & CAR LOTS STILL PACK ONE BLOCK?"
            markerNote="Two real-world economic forces completely override the 1979 price-war warning."
          />
          <ContrastPenTag text="Force #1: Free corporate espionage on your rival's homework!" left={88} bottom={120} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={80}>
            <SafeKicker label="CHAPTER 03 SUMMARY · CENTRIFUGAL PRICE FORCE" tone="ink" />
            <ThermalReceipt
              header="HOTELLING vs. ECONOMETRICA"
              subHeader="THE TWO LAWS OF LOCATION"
              items={[
                { label: "1929 (Fixed Prices)", price: "CLUSTER @ 1/2" },
                { label: "1979 (Flexible Prices)", price: "FLEE TO 0 & 1" },
                { label: "2002 LA Gas Stations", price: "FLEE OR ADD EXTRAS" },
              ]}
              highlightIndex={1}
              highlightStartFrame={6}
              printStartFrame={-38}
              x={170}
              y={220}
              width={630}
              rotationDeg={-1.3}
            />
            <ForensicStamp
              topLabel="D'ASPREMONT ET AL. (1979) · NETZ & TAYLOR (2002)"
              text="PRICE WAR SHIELD"
              subLabel="FLEXIBLE PRICES PUSH COMMODITIES APART"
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
