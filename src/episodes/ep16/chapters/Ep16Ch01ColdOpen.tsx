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
import {
  MarkerDonutChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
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
} from "../components/ep16Ui";
import { buildBeatSfx, getBeat, getEp16Chapter, sliceSubShots } from "./chapterHelpers";

const CH01 = getEp16Chapter("ch01");
const B1 = getBeat(CH01, "corner_contradiction"); // 0..755 (755f)
const B2 = getBeat(CH01, "city_planner_myth"); // 755..1744 (989f)
const B3 = getBeat(CH01, "forensic_roadmap"); // 1744..2640 (896f)

const S1 = sliceSubShots(B1, 145); // 6 shots: [126, 126, 126, 126, 126, 125]
const S2 = sliceSubShots(B2, 145); // 7 shots: [142, 142, 141, 141, 141, 141, 141]
const S3 = sliceSubShots(B3, 145); // 7 shots: [128, 128, 128, 128, 128, 128, 128]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](126, broll_02_intersection_top) + S1[4](126, broll_03_suburban_roofs)
 * + S2[0](142, broll_07_highway_drive) + S2[3](141, broll_11_auto_dealership)
 * + S3[0](128, broll_01_boulevard_aerial) + S3[4](128, broll_15_lease_contract)
 * = 791f (30.0% of 2640f).
 */
export const brollDurationFrames = 791;

/** Opening Archetype: LiveWarehouseReceiptHook — Twin corner storefronts + live corner lease receipt on 0–5s daylight footage. */
const LiveCornerReceiptOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardP = spring({ frame, fps, config: { damping: 14, stiffness: 215, mass: 0.78 } });
  const receiptP = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 225, mass: 0.74 } });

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
        gap: 44,
        zIndex: 32,
      }}
    >
      {/* Left: Clamped Twin Pharmacies Physical Specimen Card */}
      <div
        style={{
          flex: 1.22,
          backgroundColor: "rgba(253,253,251,0.97)",
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `14px solid ${NBE_COLORS.red}`,
          padding: "24px 32px 26px 32px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.44)",
          transform: `translateY(${((1 - cardP) * 32).toFixed(1)}px) rotate(-0.6deg)`,
          opacity: Math.min(1, cardP * 1.6),
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div style={{ position: "relative", width: 258, height: 228, flexShrink: 0 }}>
          <Img
            src={staticFile("media/ep16/red_storefront_cutout.png")}
            style={{
              position: "absolute",
              left: 0,
              bottom: 10,
              width: 146,
              height: 146,
              objectFit: "contain",
              filter: "drop-shadow(0 16px 24px rgba(17,17,17,0.28))",
            }}
          />
          <Img
            src={staticFile("media/ep16/blue_storefront_cutout.png")}
            style={{
              position: "absolute",
              right: 0,
              bottom: 10,
              width: 146,
              height: 146,
              objectFit: "contain",
              filter: "drop-shadow(0 16px 24px rgba(17,17,17,0.28))",
            }}
          />
          <Img
            src={staticFile("media/ep16/steel_clamp_cutout.png")}
            style={{
              position: "absolute",
              left: 42,
              top: 2,
              width: 174,
              height: 112,
              objectFit: "contain",
              filter: "drop-shadow(0 12px 18px rgba(17,17,17,0.26))",
            }}
          />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: 1.7,
              color: NBE_COLORS.red,
              marginBottom: 34,
            }}
          >
            SUBURBAN 4-WAY INTERSECTION AUDIT
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 104,
              fontWeight: 700,
              color: NBE_COLORS.ink,
              lineHeight: 0.92,
              marginBottom: 22,
            }}
          >
            <RedPenWrap mode="circle" startFrame={8} padX={18} padY={12} color={NBE_COLORS.red}>
              <span style={{ color: NBE_COLORS.red }}>2.0×</span>
            </RedPenWrap>{" "}
            DRIVE
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.hand,
              fontSize: 38,
              fontWeight: 700,
              color: NBE_COLORS.ink,
              lineHeight: 1.02,
            }}
          >
            Two drugstores on one crosswalk — zero stores 3 miles in!
          </div>
        </div>
      </div>

      {/* Right: Live Corner Lease Receipt Strip */}
      <div
        style={{
          flex: 0.86,
          backgroundColor: "rgba(17,17,17,0.94)",
          border: `4px solid ${NBE_COLORS.red}`,
          borderTop: `14px solid ${NBE_COLORS.red}`,
          padding: "26px 32px",
          boxShadow: "0 26px 52px rgba(17,17,17,0.42)",
          transform: `translateY(${((1 - receiptP) * 28).toFixed(1)}px) rotate(0.9deg)`,
          opacity: Math.min(1, receiptP * 1.6),
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: 1.7,
            color: "rgba(255,255,255,0.86)",
          }}
        >
          COMBINED CVS + WALGREENS LEASES
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.condensed,
            fontSize: 96,
            fontWeight: 700,
            color: "#FFFFFF",
            lineHeight: 0.94,
            marginTop: 10,
          }}
        >
          $37.0B
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.hand,
            fontSize: 37,
            fontWeight: 700,
            color: "#FFFFFF",
            marginTop: 12,
            lineHeight: 1.04,
          }}
        >
          Locked into 15–25 yr hard-corner rents via a 1929 trap!
        </div>
      </div>
    </div>
  );
};

export const Ep16Ch01ColdOpen: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.24, durationFrames: 34 },
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[5].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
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
          { startFrame: 739, endFrame: 755, fadeFrames: 5 },
          { startFrame: 1728, endFrame: 1744, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: corner_contradiction (0..755) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_02_intersection_top.mp4"
            mode="fullbleed"
            kicker="SPATIAL COMPETITION & SEC 10-K LEASE AUDIT"
          />
          <LiveCornerReceiptOpen />
          <ContrastPenTag
            text="Why fight over one crosswalk while residential blocks sit empty?"
            left={88}
            bottom={118}
            fontSize={44}
            tone="ink"
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={11}>
            <SafeKicker label="LEFT CORNER vs. RIGHT CORNER · IDENTICAL INVENTORY" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep16/red_storefront_cutout.png"
              backgroundWord="CORNER"
              backgroundWordColor={NBE_COLORS.red}
              x={88}
              y={170}
              width={1060}
              height={760}
              cutoutWidth={520}
            />
            <div style={{ position: "absolute", right: 88, top: 270 }}>
              <HeroMetricCard tag="ACROSS ONE PAINTED CROSSWALK" sub="Same painkillers, cards & toothpaste!" accent="light">
                30 FEET
              </HeroMetricCard>
            </div>
            <SourceBadge tag="OBSERVED PATTERN" text="CVS HEALTH (>9,000 STORES) vs. WALGREENS (8,560 STORES)" left={88} bottom={64} />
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
              header="CORNER A · RED PHARMACY"
              subHeader="ARTERIAL SIGNALIZED LOT"
              items={[
                { label: "Ibuprofen 200mg", price: "$11.49" },
                { label: "Toothpaste Twin Pack", price: "$8.99" },
                { label: "Greeting Card Rack", price: "$6.49" },
                { label: "20-Yr Triple-Net Rent", price: "$340K/YR" },
              ]}
              highlightIndex={3}
              highlightStartFrame={6}
              printStartFrame={-45}
              x={96}
              y={190}
              width={540}
              rotationDeg={-1.6}
            />
            <MarkerSplitBar
              title="Where Suburban Pharmacies Sit"
              subtitle="ARTERIAL HARD-CORNER CLUSTERING vs. INTERIOR BLOCKS"
              segments={[
                { label: "Arterial Corners", value: 82, displayValue: "2+ RIVALS", isRed: true },
                { label: "Interior Blocks", value: 18, displayValue: "0 STORES" },
              ]}
              x={720}
              y={280}
              width={1090}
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
            <SafeKicker label="THE NEIGHBORHOOD DESERT BEHIND THE BOULEVARD" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="STORES WITHIN 30 FEET AT THE RED LIGHT"
              leftValue={2}
              leftSuffix=" RIVALS"
              leftSub="Fighting head-to-head for the exact same turning cars"
              unitCount={24}
              unitShape="box"
              rightEyebrow="3 MILES INSIDE RESIDENTIAL STREETS"
              rightStat="0 STORES"
              rightSub="Families drive twice as far to reach the clustered corner"
              rightCutoutSrc="media/ep16/blue_storefront_cutout.png"
              startFrame={-12}
              slamFrame={12}
              y={184}
              height={760}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_03_suburban_roofs.mp4"
            mode="fullbleed"
            kicker="INTERIOR SUBURBAN BLOCKS · ZERO WALKABLE PHARMACIES"
            markerNote="Drive three miles into residential subdivisions — not a single drugstore in sight."
          />
          <ContrastPenTag text="Shoppers at the edges absorb 100% of the extra mileage!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={16}>
            <SafeKicker label="LOCKED SHOULDER-TO-SHOULDER AT THE CROSSWALK" tone="light" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep16/steel_clamp_cutout.png"
              x={88}
              y={170}
              width={1744}
              height={760}
              cutoutWidth={540}
              callouts={[
                {
                  fromX: 430,
                  fromY: 260,
                  toX: 670,
                  toY: 320,
                  label: "Neither rival dares leave the busy intersection",
                  noteX: 110,
                  noteY: 210,
                  startFrame: 6,
                },
                {
                  fromX: 1290,
                  fromY: 540,
                  toX: 1060,
                  toY: 460,
                  label: "Both pay peak hard-corner triple-net rent!",
                  noteX: 1180,
                  noteY: 575,
                  startFrame: 14,
                },
              ]}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: city_planner_myth (755..1744) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_07_highway_drive.mp4"
            mode="fullbleed"
            kicker="EVERY AMERICAN HIGHWAY EXIT · THE SAME PILEUP"
            markerNote="Burger King beside McDonald's. Lowe's across from Home Depot."
          />
          <ContrastPenTag text="Next highway exit down the interstate? Completely empty!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={22}>
              <SafeKicker label="CROSS-INDUSTRY SPATIAL CLUSTERING" tone="ink" />
              <MarkerChart
                title="Rival Pairs Sharing the Same Block or Exit"
                subtitle="DOCUMENTED RETAIL AGGLOMERATION PATTERNS ACROSS U.S. & U.K. STUDIES"
                data={[
                  { label: "Pharmacies", value: 84, displayValue: "CVS / WBA", isRed: true },
                  { label: "Fast Food", value: 78, displayValue: "MCD / BK" },
                  { label: "Big-Box DIY", value: 74, displayValue: "HD / LOW" },
                  { label: "Auto Rows", value: 91, displayValue: "6–12 LOTS" },
                ]}
                x={88}
                y={200}
                width={1080}
                height={660}
                startFrame={-8}
              />
              <div style={{ position: "absolute", right: 88, top: 280 }}>
                <HeroMetricCard tag="POPULAR BLAME #1 & #2" sub="Not lazy zoning or petty ego!" accent="ink">
                  2 MYTHS
                </HeroMetricCard>
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={23}>
            <SafeKicker label="WHY POPULAR EXPLANATIONS FAIL" tone="red" />
            <ThermalReceipt
              header="POPULAR GUESSES AUDIT"
              subHeader="WHY STORES CLUSTER"
              items={[
                { label: "Guess 1: Lazy City Zoning", price: "INCOMPLETE" },
                { label: "Guess 2: Petty CEO Ego", price: "WRONG" },
                { label: "Real Culprit (March 1929)", price: "NASH" },
              ]}
              strikeIndex={0}
              strikeStartFrame={8}
              circleIndex={2}
              circleStartFrame={16}
              printStartFrame={-36}
              x={160}
              y={220}
              width={620}
              rotationDeg={-1.6}
            />
            <div style={{ position: "absolute", right: 120, top: 280 }}>
              <HeroMetricCard tag="COLUMBIA UNIVERSITY · MARCH 1929" sub="Harold Hotelling solved the puzzle!" accent="red">
                1929
              </HeroMetricCard>
            </div>
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_11_auto_dealership.mp4"
            mode="fullbleed"
            kicker="AUTO ROWS & FAST-FOOD CORNERS · RATIONAL GRAVITY"
            markerNote="Even inside commercial zones miles wide, rivals still crowd the exact same midpoint."
          />
          <ContrastPenTag text="Pure self-interest pulls enemies onto one spot!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={25}>
            <SafeKicker label="PRIMARY ACADEMIC ARCHIVE · THE ECONOMIC JOURNAL (1929)" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="THE ECONOMIC JOURNAL · VOL. 39, NO. 153 (MARCH 1929)"
              filingMeta="HAROLD HOTELLING · 'STABILITY IN COMPETITION' · PP. 41–57"
              excerptLines={[
                {
                  text: "Two competing merchants along a single linear Main Street...",
                },
                {
                  text: "Rational profit-seeking drags both sellers to the exact middle of town,",
                  highlightPhrase: "drags both sellers to the exact middle of town",
                  highlightColor: "red",
                  highlightFrame: 8,
                },
                {
                  text: "doubling average customer travel without adding one extra sale.",
                  highlightPhrase: "doubling average customer travel",
                  highlightColor: "red",
                  highlightFrame: 18,
                },
              ]}
              marginNote="Selfish rationality creates public waste!"
              startFrame={-8}
              x={160}
              y={224}
              width={1580}
              rotationDeg={-0.6}
            />
            <SourceBadge tag="DOI" text="10.2307/2224214 · COLUMBIA UNIVERSITY MATHEMATICAL ECONOMICS" left={160} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={26}>
              <SafeKicker label="HOTELLING'S SPATIAL GRAVITY LOOP" tone="red" />
              <MarkerFlowDiagram
                title="How Two Hated Rivals End Up Back-to-Back"
                subtitle="HAROLD HOTELLING (1929) · LINEAR DUOPOLY EQUILIBRIUM"
                layout="horizontal"
                nodes={[
                  { id: "n1", label: "FAIR SPLIT", sub: "1/4 & 3/4 MILE" },
                  { id: "n2", label: "INWARD SLIDE", sub: "STEAL MIDDLE" },
                  { id: "n3", label: "RIVAL COUNTERS", sub: "DEFEND SHARE" },
                  { id: "n4", label: "SAME CORNER", sub: "2.0× WALK", isRed: true },
                ]}
                edges={[
                  { from: "n1", to: "n2", label: "GREED" },
                  { from: "n2", to: "n3", label: "PANIC" },
                  { from: "n3", to: "n4", label: "50/50 LOCK", isRed: true },
                ]}
                x={120}
                y={200}
                width={1680}
                height={660}
                startFrame={-8}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={27}>
            <SafeKicker label="RATIONAL FOR EACH FIRM · WORSE FOR EVERY SHOPPER" tone="light" />
            <ThermalReceipt
              header="HOTELLING EQUILIBRIUM VERDICT"
              subHeader="THE ECONOMIC JOURNAL · 1929"
              items={[
                { label: "Store A Market Share", price: "50.0%" },
                { label: "Store B Market Share", price: "50.0%" },
                { label: "Extra Customers Won", price: "+0" },
                { label: "Customer Travel Penalty", price: "2.0× FARTHER" },
              ]}
              highlightIndex={3}
              highlightStartFrame={6}
              printStartFrame={-40}
              x={180}
              y={210}
              width={620}
              rotationDeg={-1.4}
            />
            <ForensicStamp
              topLabel="THE ECONOMIC JOURNAL · 1929"
              text="1929 MATH TRAP"
              subLabel="RATIONAL SELF-INTEREST HURTS BUYERS"
              startFrame={10}
              x={960}
              y={390}
              width={760}
              rotationDeg={-5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: forensic_roadmap (1744..2640) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_01_boulevard_aerial.mp4"
            mode="fullbleed"
            kicker="50 YEARS LATER · THE 1979 ECONOMETRICA TWIST"
            markerNote="Three European game theorists found a fatal crack in Hotelling's famous proof."
          />
          <ContrastPenTag text="What happens the instant rivals can slash prices?" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={32}>
            <SafeKicker label="ECONOMETRICA VOL. 47, NO. 5 (SEPT 1979)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="ECONOMETRICA · VOL. 47, NO. 5, PP. 1145–1150 (1979)"
              filingMeta="D'ASPREMONT, GABSZEWICZ & THISSE · 'ON HOTELLING'S STABILITY IN COMPETITION'"
              excerptLines={[
                {
                  text: "When identical sellers locate side by side and compete on price,",
                },
                {
                  text: "no pure-strategy price equilibrium exists near the center:",
                  highlightPhrase: "no pure-strategy price equilibrium exists",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "undercutting wipes out profit and drives rivals toward maximum differentiation.",
                  highlightPhrase: "wipes out profit",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Wall-to-wall rivals should destroy each other!"
              startFrame={-8}
              x={160}
              y={224}
              width={1580}
              rotationDeg={0.5}
            />
            <SourceBadge tag="DOI" text="10.2307/1911955 · 6-PAGE MATHEMATICAL REFUTATION" left={160} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={33}>
            <SafeKicker label="THE ZERO-FOOT UNDERCUT SPIRAL" tone="ink" />
            <MarkerWaterfallChart
              title="Why Identical Neighbors Collapse Into a Price War"
              subtitle="BERTRAND-HOTELLING PRICE UNDERCUTTING AT ZERO DISTANCE"
              steps={[
                { label: "List Price", delta: 3.0, displayValue: "$3.00", kind: "start" },
                { label: "Cut #1", delta: -0.6, displayValue: "-$0.60", kind: "negative", isRed: true },
                { label: "Counter", delta: -1.1, displayValue: "-$1.10", kind: "negative", isRed: true },
                { label: "Raw Cost", delta: -1.3, displayValue: "-$1.30", kind: "negative", isRed: true },
                { label: "Net Margin", delta: 0.05, displayValue: "$0.00", kind: "total", isRed: true },
              ]}
              x={88}
              y={200}
              width={1120}
              height={660}
              startFrame={-10}
            />
            <div style={{ position: "absolute", right: 88, top: 280 }}>
              <HeroMetricCard tag="WALL-TO-WALL PROFIT" sub="Brutal price war to zero!" accent="red">
                $0.00
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={34}>
              <SafeKicker label="AUDITED SEC FORM 10-K & 10-Q OPERATING LEASE LIABILITIES" tone="ink" />
              <MarkerDonutChart
                title="The $37.0B Corner-Lease Debt Mountain"
                subtitle="ASC 842 OPERATING LEASE LIABILITIES · CVS FY25 10-K + WBA Q3 FY25 10-Q"
                slices={[
                  { label: "Walgreens Operating Leases (May 2025)", value: 21.66, displayValue: "$21.66B", isRed: true },
                  { label: "CVS Operating Leases (Dec 2025)", value: 15.38, displayValue: "$15.38B" },
                ]}
                centerLabel="$37.0B"
                centerSub="COMBINED LEASES"
                x={88}
                y={196}
                width={1140}
                height={660}
                startFrame={-10}
              />
              <div style={{ position: "absolute", right: 88, top: 284 }}>
                <HeroMetricCard tag="ANNUAL LEASE EXPENSE" sub="$2.40B CVS + $3.47B WBA / yr!" accent="ink">
                  $5.87B
                </HeroMetricCard>
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_15_lease_contract.mp4"
            mode="fullbleed"
            kicker="15-TO-25-YEAR TRIPLE-NET CORNER COMMITMENTS"
            markerNote="Why did pharmacy giants lock themselves into $37B of overlapping corner leases?"
          />
          <ContrastPenTag text="More than 3,500 U.S. drugstores are now shutting down!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={36}>
            <SafeKicker label="THE GREAT AMERICAN PHARMACY UNWIND (2022–2026)" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="SHUTTERED U.S. PHARMACY STOREFRONTS"
              leftValue={3570}
              leftSuffix="+"
              leftSub="CVS (~1,170) + Walgreens (1,200 plan) + Rite Aid (1,200+ liquidated)"
              unitCount={72}
              unitShape="box"
              rightEyebrow="LOCKED LEASE BURDEN"
              rightStat="$37.0B"
              rightSub="ASC 842 balance-sheet lease liabilities across CVS & WBA"
              rightCutoutSrc="media/ep16/red_storefront_cutout.png"
              startFrame={-12}
              slamFrame={12}
              y={184}
              height={760}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={37}>
            <SafeKicker label="FORENSIC ECONOMICS · NEVER FINANCIAL ADVICE" tone="ink" />
            <ThermalReceipt
              header="EP16 FORENSIC AUDIT DOSSIER"
              subHeader="PRIMARY ARCHIVES & SEC 10-K FILINGS"
              items={[
                { label: "Hotelling (1929)", price: "ECONOMIC JOURNAL" },
                { label: "d'Aspremont et al. (1979)", price: "ECONOMETRICA" },
                { label: "Toivanen, Konishi, Netz", price: "RAND / JUE / RESTAT" },
                { label: "CVS & WBA ASC 842 Leases", price: "SEC 10-K" },
              ]}
              circleIndex={3}
              circleStartFrame={10}
              printStartFrame={-42}
              x={170}
              y={210}
              width={640}
              rotationDeg={-1.5}
            />
            <ForensicStamp
              topLabel="PRIMARY DATA · ZERO INVESTMENT ADVICE"
              text="FORENSIC AUDIT"
              subLabel="SPATIAL MATH + SEC FORM 10-K RECEIPTS"
              startFrame={10}
              x={960}
              y={390}
              width={780}
              rotationDeg={-5}
            />
            <SourceBadge tag="DISCLAIMER" text="FORENSIC ECONOMIC & ARCHIVAL ANALYSIS ONLY — NEVER FINANCIAL ADVICE" left={170} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
