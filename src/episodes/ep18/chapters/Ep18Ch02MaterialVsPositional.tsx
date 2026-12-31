import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerLineChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { PriceTagFlipCompare } from "../../../components/nbe/PriceTagFlipCompare";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { PositionalScarcityBoard } from "../components/PositionalScarcityBoard";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  DarkLedgerGrid,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep18Ui";
import { buildBeatSfx, getBeat, getEp18Chapter, sliceSubShots } from "./chapterHelpers";

const CH02 = getEp18Chapter("ch02");
const B1 = getBeat(CH02, "keynes_and_hirsch_1976"); // 0..1085 (1085f)
const B2 = getBeat(CH02, "census_vs_noaa_math"); // 1085..2032 (947f)
const B3 = getBeat(CH02, "one_in_three_thousand"); // 2032..2995 (963f)

const S1 = sliceSubShots(B1, 138); // 8 shots: [136,136,136,136,136,135,135,135]
const S2 = sliceSubShots(B2, 138); // 7 shots: [136,136,135,135,135,135,135]
const S3 = sliceSubShots(B3, 138); // 7 shots: [138,138,138,138,137,137,137]

/**
 * 7 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](136, broll_06_solar_array) + S1[4](136, broll_08_beach_umbrellas)
 * + S1[7](135, broll_02_sandy_shore) + S2[0](136, broll_10_suburban_roofs)
 * + S2[4](135, broll_09_waterfront_homes) + S3[0](138, broll_03_turquoise_cove)
 * + S3[5](137, broll_18_coastal_cliffs) = 953f (31.8% of 2995f).
 */
export const brollDurationFrames = 953;

export const Ep18Ch02MaterialVsPositional: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.19}
        bgmUnderVoVol={0.1}
        bgmOutroVol={0.18}
        silenceDips={[
          { startFrame: 1069, endFrame: 1085, fadeFrames: 5 },
          { startFrame: 2016, endFrame: 2032, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: keynes_and_hirsch_1976 (0..1085) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_06_solar_array.mp4"
            mode="fullbleed"
            kicker="CHAPTER 02 · KEYNES (1930) vs. HIRSCH'S 1976 POSITIONAL WALL"
          />
          <div style={{ position: "absolute", right: 88, top: 238, zIndex: 32 }}>
            <HeroMetricCard tag="KEYNES 1930 FORECAST" sub="15-hour weeks & solved physical needs!" accent="light" width={480}>
              15 HRS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="John Maynard Keynes predicted 100 years of compounding would solve scarcity!" left={88} bottom={118} fontSize={40} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={21}>
            <SafeKicker label="JOHN MAYNARD KEYNES (1930) · ECONOMIC POSSIBILITIES FOR OUR GRANDCHILDREN" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="J. M. KEYNES (1930) · ESSAYS IN PERSUASION · MADRID / CAMBRIDGE LECTURE"
              filingMeta="THE CENTURY-AHEAD ABUNDANCE PREDICTION"
              excerptLines={[
                { text: "Within a hundred years, the standard of life in progressive countries will be four to eight times higher." },
                {
                  text: "Assuming no major wars, \"the economic problem may be solved, or be at least within sight of solution.\"",
                  highlightPhrase: "the economic problem may be solved",
                  highlightColor: "red",
                  highlightFrame: 8,
                },
                { text: "Keynes nailed the material explosion — calories, textiles, wattage, and computing power." },
              ]}
              marginNote="Keynes was right about factories — what did he miss?"
              startFrame={0}
              x={88}
              y={192}
              width={1180}
            />
            <div style={{ position: "absolute", right: 88, top: 266 }}>
              <HeroMetricCard tag="GLOBAL GDP PER CAPITA" sub="Surged ~6×–8× since 1930!" accent="ink" width={460}>
                ~8× UP
              </HeroMetricCard>
            </div>
            <SourceBadge tag="KEYNES (1930)" text="ECONOMIC POSSIBILITIES FOR OUR GRANDCHILDREN · CAMBRIDGE ARCHIVE" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={22}>
              <SafeKicker label="FRED HIRSCH (1976) · SOCIAL LIMITS TO GROWTH (HARVARD UNIVERSITY PRESS)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="FRED HIRSCH (1976) · SOCIAL LIMITS TO GROWTH · CHAPTER 3: THE POSITIONAL ECONOMY"
                filingMeta="MATERIAL ECONOMY vs. POSITIONAL ECONOMY"
                excerptLines={[
                  {
                    text: "As material affluence rises, human desire shifts toward positional goods fixed in absolute or social supply.",
                    highlightPhrase: "positional goods fixed in absolute or social supply",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  { text: "\"What each of us can achieve, all cannot.\" If everyone stands on tiptoe, nobody sees any better." },
                  {
                    text: "Faster factories only flood more purchasing power into the same frozen slice of beachfront land.",
                    highlightPhrase: "same frozen slice of beachfront land",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="The Tiptoe Paradox: abundance amplifies positional bidding!"
                startFrame={0}
                x={88}
                y={192}
                width={1180}
              />
              <div style={{ position: "absolute", right: 88, top: 262 }}>
                <HeroMetricCard tag="POSITIONAL SUPPLY" sub="Frozen by physics or rank!" accent="red" width={460}>
                  <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color="#FFFFFF">
                    <span>0% GROW</span>
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <SourceBadge tag="HIRSCH (1976)" text="HARVARD UNIVERSITY PRESS · ISBN 978-0674813656" left={88} bottom={64} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={23}>
            <SafeKicker label="THE TWO HALVES OF EVERY MODERN ECONOMY" tone="ink" />
            <div style={{ position: "absolute", left: 108, top: 196 }}>
              <PriceTagFlipCompare
                leftTagLabel="MATERIAL ECONOMY · ELASTIC"
                leftItemTitle="FACTORY GOODS"
                leftBaseYear="TODAY"
                leftEndYear="AI ERA"
                leftDelta="-99.9%"
                leftEquivLine="$1,000 → ~$0.00"
                leftNote="Solar + robots scale output"
                gapRatio="∞ GAP"
                gapLabel="ELASTICITY SPLIT"
                rightTagLabel="POSITIONAL ECONOMY · FIXED"
                rightItemTitle="MALIBU LOT"
                rightBaseYear="1976"
                rightEndYear="AI ERA"
                rightDelta="0 NEW"
                rightEquivLine="21 MILES → 21 MILES"
                rightNote="Zero-elasticity shoreline"
                rightFooterNote="Robots cannot print coastlines!"
                sourceLabel="FRED HIRSCH (1976) · NOAA SHORELINE SURVEY"
                startFrame={-6}
                width={1700}
                playSfx={false}
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_08_beach_umbrellas.mp4"
            mode="fullbleed"
            kicker="HIRSCH'S TIPTOE PARADOX · WHEN EVERYONE GETS RICHER AT ONCE"
          />
          <div style={{ position: "absolute", right: 88, top: 242, zIndex: 32 }}>
            <HeroMetricCard tag="FRONT-ROW UMBRELLAS" sub="More wealth crowds the exact same sand!" accent="ink" width={480}>
              1 ROW
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="When everyone stands on tiptoe in a stadium, nobody sees better!" left={88} bottom={118} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={24}>
            <SafeKicker label="THE GREAT DIVERGENCE: ELASTIC GOODS vs. POSITIONAL LAND" tone="red" />
            <MarkerLineChart
              title="Factory Goods Collapse vs. Prime Coastal Scarcity"
              subtitle="INDEXED REAL ACCESS COST (1980 = 100 · HIRSCH POSITIONAL SCARCITY CURVE)"
              series={[
                {
                  name: "Positional Coastline",
                  isRed: true,
                  points: [
                    { label: "1980", value: 100 },
                    { label: "1995", value: 185 },
                    { label: "2010", value: 310 },
                    { label: "2026", value: 490 },
                    { label: "AI $0 Era", value: 640 },
                  ],
                },
                {
                  name: "Manufactured Goods",
                  points: [
                    { label: "1980", value: 100 },
                    { label: "1995", value: 62 },
                    { label: "2010", value: 28 },
                    { label: "2026", value: 9 },
                    { label: "AI $0 Era", value: 1 },
                  ],
                },
              ]}
              fillGapBetweenFirstTwo
              annotation={{ pointIndex: 4, seriesIndex: 0, text: "Positional pressure peaks!" }}
              x={88}
              y={184}
              width={1140}
              height={660}
              startFrame={-18}
            />
            <div style={{ position: "absolute", right: 88, top: 266 }}>
              <HeroMetricCard tag="FACTORY PRICE DROP" sub="Cheaper stuff frees up bidding power!" accent="light" width={470}>
                → $0.00
              </HeroMetricCard>
            </div>
            <SourceBadge tag="HIRSCH MECHANISM" text="LOWER MATERIAL SPEND CONCENTRATES DEMAND ON FIXED POSITIONAL ASSETS" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={25}>
            <SafeKicker label="FOUR EXAMPLES OF ZERO-ELASTICITY POSITIONAL GOODS" tone="red" />
            <ThermalReceipt
              header="POSITIONAL SCARCITY LEDGER"
              subHeader="SUPPLY ELASTICITY = 0.00"
              items={[
                { label: "Malibu Carbon Beach Lots", price: "FIXED" },
                { label: "Central Park Fifth Ave View", price: "FIXED" },
                { label: "Original 1650 Vermeer Canvas", price: "37 LEFT" },
                { label: "NBA Finals Game 7 Row A", price: "110 SEATS" },
              ]}
              circleIndex={0}
              circleStartFrame={8}
              printStartFrame={-45}
              x={108}
              y={202}
              width={560}
              rotationDeg={-1.2}
            />
            <div style={{ position: "absolute", right: 96, top: 254, width: 1030 }}>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 86, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.98 }}>
                NO FACTORY CAN PRINT A SECOND CENTRAL PARK OR A SECOND PACIFIC HORIZON.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Now put exact U.S. Census and NOAA numbers on that coastline!
              </div>
            </div>
            <SourceBadge dark tag="POSITIONAL SET" text="GEOGRAPHY · HERITAGE ART · LIVE FRONT-ROW TIME SLOTS" left={108} bottom={64} />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_02_sandy_shore.mp4"
            mode="fullbleed"
            kicker="AUDITING AMERICA'S ACTUAL SANDY SHORELINE"
          />
          <div style={{ position: "absolute", right: 88, top: 242, zIndex: 32 }}>
            <HeroMetricCard tag="U.S. POPULATION (2026)" sub="342 million residents · 134M households!" accent="red" width={480}>
              342M
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="How many prime sandy oceanfront home lots actually exist?" left={88} bottom={118} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: census_vs_noaa_math (1085..2032) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_10_suburban_roofs.mp4"
            mode="fullbleed"
            kicker="U.S. CENSUS BUREAU · 134,000,000 AMERICAN HOUSEHOLDS"
          />
          <div style={{ position: "absolute", right: 88, top: 238, zIndex: 32 }}>
            <HeroMetricCard tag="TOTAL U.S. HOUSEHOLDS" sub="Every family free from 9-to-5 commuting!" accent="light" width={480}>
              134.0M
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Without office commutes, millions want to wake up beside the surf!" left={88} bottom={118} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={26}>
            <SafeKicker label="NOAA OFFICE FOR COASTAL MANAGEMENT · SHORELINE MILEAGE WATERFALL" tone="ink" />
            <PnLStatement
              filingTag="NOAA SHORELINE  ·  EMPIRICAL AUDIT"
              title="NOAA U.S. GENERAL COASTLINE AUDIT"
              period="FROM TOTAL SHORELINE DOWN TO BUILDABLE SANDY LOTS"
              x={88}
              y={198}
              width={1090}
              rows={[
                { label: "Total U.S. General Coastline (incl. Alaska)", value: "12,383 MI" },
                { label: "Strip Arctic Alaska & Island Cliffs (Lower-48)", value: "4,993 MI" },
                { label: "Strip Wetlands, Ports, Bases & Public Parks", value: "~900 MI", highlightRed: true },
                { label: "At ~50 Lots/Mile (100-ft Frontage Nationwide)", value: "~45,000 LOTS", isTotal: true },
              ]}
              circleRowIndex={3}
              circleStartFrame={8}
            />
            <div style={{ position: "absolute", right: 88, top: 256 }}>
              <HeroMetricCard tag="LOWER-48 COASTLINE" sub="Nearly two-thirds of U.S. coast is Alaska!" accent="ink" width={470}>
                4,993 MI
              </HeroMetricCard>
            </div>
            <SourceBadge tag="NOAA ARCHIVE" text="THE COASTLINE OF THE UNITED STATES · NOAA SHORELINE SURVEY" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <DeskCameraCanvas
            worldWidth={1920}
            worldHeight={1080}
            keyframes={[
              { frame: 0, fx: 945, fy: 540, zoom: 1.01 },
              { frame: S2[2].durationFrames - 8, fx: 975, fy: 540, zoom: 1.025 },
            ]}
          >
            <SafeKicker label="HOUSEHOLD DEMAND vs. SANDY OCEANFRONT CAPACITY" tone="red" left={104} />
            <ComparisonScaleBoard
              leftEyebrow="AMERICAN HOUSEHOLDS (U.S. CENSUS)"
              leftValue={134}
              leftPrefix=""
              leftSuffix="M"
              leftDecimals={0}
              leftSub="3,000 FAMILIES PER SINGLE BEACHFRONT PARCEL"
              unitCount={80}
              unitShape="box"
              rightEyebrow="PRIME SANDY OCEANFRONT LOTS"
              rightStat="45,000"
              rightSub="ONLY 0.034% OF U.S. HOUSEHOLDS FIT"
              rightCutoutSrc="media/ep18/beach_house_cutout.png"
              startFrame={-8}
              slamFrame={12}
              x={104}
              y={178}
              width={1712}
              height={760}
            />
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.78} />
          <MotionHold seed={27}>
            <SafeKicker label="ZOOM IN ON MALIBU, CALIFORNIA" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 236, width: 1050 }}>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 102, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96 }}>
                21 MILES OF MALIBU COAST.
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 700, color: NBE_COLORS.ink, backgroundColor: "#FFFFFF", display: "inline-block", padding: "6px 20px", marginTop: 18 }}>
                ~1,200 BEACHFRONT HOMES.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Public beaches, bluffs, and lagoons take the rest — ~1,200 private lots total!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 224 }}>
              <HeroMetricCard tag="MALIBU PRIVATE LOTS" sub="For 342 million Americans!" accent="ink" width={460}>
                ~1,200
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep18/beach_house_cutout.png"
              tag="LA COUNTY PARCEL ROLL"
              caption="Carbon Beach & Broad Beach residential strip"
              width={460}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_09_waterfront_homes.mp4"
            mode="fullbleed"
            kicker="45,000 SANDY LOTS NATIONWIDE ÷ 134,000,000 HOUSEHOLDS"
          />
          <div style={{ position: "absolute", right: 88, top: 236, zIndex: 32 }}>
            <HeroMetricCard tag="EXACT EXCLUSION RATIO" sub="2,999 families left inland per beach lot!" accent="light" width={480}>
              <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color={NBE_COLORS.red}>
                <span>1 IN 3,000</span>
              </RedPenWrap>
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Divide 134M households by 45,000 sandy lots: 2,978 to 1!" left={88} bottom={118} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={28}>
            <SafeKicker label="NOAA SHORELINE FUNNEL · WHY COASTAL SCARCITY PERSISTS" tone="ink" />
            <MarkerChart
              title="U.S. Coastline Funnel to Buildable Sand"
              subtitle="NOAA OFFICE FOR COASTAL MANAGEMENT (STATUTE MILES)"
              data={[
                { label: "Total U.S.", value: 12383, displayValue: "12,383 MI" },
                { label: "Lower-48", value: 4993, displayValue: "4,993 MI" },
                { label: "Sandy Homes", value: 900, displayValue: "~900 MI", isRed: true },
              ]}
              x={88}
              y={186}
              width={1140}
              height={650}
              startFrame={-28}
            />
            <div style={{ position: "absolute", right: 88, top: 256 }}>
              <HeroMetricCard tag="REAL SALT AIR PREMIUM" sub="Synthetic VR makes real sand even rarer!" accent="red" width={500}>
                1 REAL COAST
              </HeroMetricCard>
            </div>
            <SourceBadge tag="NOAA & HIRSCH" text="ONLY ~900 SANDY RESIDENTIAL MILES (~45,000 LOTS) ACROSS 134M HOUSEHOLDS" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={29}>
            <SafeKicker label="ONE DECK ON CARBON BEACH · 3,000 CONTENDERS" tone="red" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep18/beach_house_cutout.png"
              backgroundWord="1 : 3000"
              backgroundWordColor={NBE_COLORS.red}
              x={88}
              y={178}
              width={1060}
              height={740}
              cutoutWidth={520}
            />
            <div style={{ position: "absolute", right: 88, top: 262 }}>
              <HeroMetricCard tag="FAMILIES TURNED AWAY" sub="Per single oceanfront house!" accent="ink" width={470}>
                2,999
              </HeroMetricCard>
            </div>
            <SourceBadge tag="RATIONING INEVITABILITY" text="WHEN 3,000 WANT 1 LOT, SOCIETY MUST PICK A RATIONING RULE" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: one_in_three_thousand (2032..2995) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_03_turquoise_cove.mp4"
            mode="fullbleed"
            kicker="DELETE DOLLAR PRICES — WHAT REPLACES THE PRICE TAG?"
          />
          <div style={{ position: "absolute", right: 88, top: 240, zIndex: 32 }}>
            <HeroMetricCard tag="DOLLAR PRICE TAG" sub="Erased by automation — scarcity remains!" accent="red" width={470}>
              $0 TAG
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Erase dollars and four non-wage mechanisms fight to ration the coast!" left={88} bottom={118} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={30}>
            <SafeKicker label="THE FUNDAMENTAL IDENTITY OF POST-ABUNDANCE ECONOMICS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 236, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.08 }}>
                {"Zero marginal cost solves "}
                <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>production.</span>
                </RedPenWrap>
                {" It never solves "}
                <RedPenWrap mode="underline" startFrame={14} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>allocation</span>
                </RedPenWrap>
                {" when 3,000 families want 1 lot."}
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: NBE_COLORS.red, backgroundColor: "#FFFFFF", display: "inline-block", padding: "8px 22px", marginTop: 28 }}>
                All four post-money rationing currencies next →
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep18/beach_house_cutout.png"
              tag="ALLOCATION WALL"
              caption="3,000 households competing for 1 coastal parcel"
              width={470}
            />
            <SourceBadge dark tag="EXHIBIT 01 NEXT" text="POSITIONAL SCARCITY & FOUR-CURRENCY RATIONING LEDGER" left={88} bottom={64} />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== SCOPED INNOVATION BET: PositionalScarcityBoard (frames 2308..2446, mid f2375) ==================== */}
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: 88, top: 132 }}>
              <PositionalScarcityBoard width={1744} startFrame={-20} stampFrame={6} />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={31}>
            <div style={{ position: "absolute", left: 88, top: 132 }}>
              <PositionalScarcityBoard
                width={1744}
                startFrame={-40}
                stampFrame={-20}
                stampLabel="2,999 EXCLUDED"
                conduitTop="PICK ONE RULE"
                conduitBottom="TIME · LUCK · RANK"
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={32}>
            <SafeKicker label="THE FIRST INSTINCT WHEN PRICES DISAPPEAR" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep18/queue_dispenser_cutout.png"
              backgroundWord="FIRST IN"
              backgroundWordColor={NBE_COLORS.red}
              x={88}
              y={176}
              width={1040}
              height={744}
              cutoutWidth={380}
            />
            <div style={{ position: "absolute", right: 88, top: 258 }}>
              <HeroMetricCard tag="PUBLIC QUEUE RULE" sub="First-come, first-served sounds fair..." accent="light" width={490}>
                #894,592
              </HeroMetricCard>
            </div>
            <SourceBadge tag="CURRENCY #1" text="RATIONING BY WAITING · YORAM BARZEL (1974) & STOCKHOLM QUEUE" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_18_coastal_cliffs.mp4"
            mode="fullbleed"
            kicker="CURRENCY #1 ON TRIAL · FIRST-COME, FIRST-SERVED"
          />
          <div style={{ position: "absolute", right: 88, top: 242, zIndex: 32 }}>
            <HeroMetricCard tag="HIDDEN TIME TAX" sub="Waitlists burn irreversible years of youth!" accent="red" width={480}>
              21 YEARS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="One wealthy European capital has run this exact experiment for decades!" left={88} bottom={118} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={33}>
            <SafeKicker label="NEXT CHAPTER · INSIDE STOCKHOLM'S 894,592-PERSON WAITLIST" tone="red" />
            <PnLStatement
              filingTag="BOSTADSFÖRMEDLINGEN  ·  2026 REPORT"
              title="BOSTADSFÖRMEDLINGEN I STOCKHOLM · PREVIEW"
              period="WHAT HAPPENS WHEN CAPS REPLACE MARKET BIDDING"
              x={88}
              y={204}
              width={1080}
              rows={[
                { label: "Active Registered Queue Members", value: "894,592" },
                { label: "Apartments Allocated Across All 2025", value: "20,861" },
                { label: "Stockholm City Average Wait Time", value: "12.4 YRS" },
                { label: "Prime Waterfront Innerstaden Wait", value: "21.0 YRS", highlightRed: true },
              ]}
              circleRowIndex={3}
              circleStartFrame={6}
            />
            <div style={{ position: "absolute", right: 88, top: 256 }}>
              <HeroMetricCard tag="CHAPTER 03 NEXT" sub="Yoram Barzel's 1974 deadweight time law!" accent="ink" width={470}>
                TIME TAX
              </HeroMetricCard>
            </div>
            <SourceBadge tag="PRIMARY DATA" text="BOSTADSFÖRMEDLINGEN JAN 19, 2026 ANNUAL STATISTICS RELEASE" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
