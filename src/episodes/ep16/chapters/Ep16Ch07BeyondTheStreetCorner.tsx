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
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS } from "../../../design/tokens";
import { HotellingLineArena } from "../components/HotellingLineArena";
import {
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep16Ui";
import { buildBeatSfx, getBeat, getEp16Chapter, sliceSubShots } from "./chapterHelpers";

const CH07 = getEp16Chapter("ch07");
const B1 = getBeat(CH07, "eight_am_flights"); // 0..1004 (1004f)
const B2 = getBeat(CH07, "digital_sameness"); // 1004..1629 (625f)
const B3 = getBeat(CH07, "closing_takeaway"); // 1629..2712 (1083f)

const S1 = sliceSubShots(B1, 145); // 7 shots: [144, 144, 144, 143, 143, 143, 143]
const S2 = sliceSubShots(B2, 145); // 5 shots: [125, 125, 125, 125, 125]
const S3 = sliceSubShots(B3, 145); // 8 shots: [136, 136, 136, 135, 135, 135, 135, 135]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](144, broll_17_jet_wing_climb) + S1[4](143, broll_18_downtown_skyline)
 * + S2[0](125, broll_13_mall_atrium) + S3[0](136, broll_04_beach_coastline)
 * + S3[3](135, broll_12_diamond_ring) + S3[6](135, broll_02_intersection_top)
 * = 818f (30.2% of 2712f).
 */
export const brollDurationFrames = 818;

export const Ep16Ch07BeyondTheStreetCorner: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.24}
        silenceDips={[
          { startFrame: 988, endFrame: 1004, fadeFrames: 5 },
          { startFrame: 1613, endFrame: 1629, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: eight_am_flights (0..1004) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_17_jet_wing_climb.mp4"
            mode="fullbleed"
            kicker="CHAPTER 07 · HOTELLING'S GRAVITY ON THE 24-HOUR CLOCK"
            markerNote="Three rival airlines schedule jets at 8:05, 8:10, and 8:15 AM — leaving 11:30 AM empty!"
          />
          <ContrastPenTag text="Hotelling's 1-mile beach operates in clock time too!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={131}>
            <SafeKicker label="MORNING DEPARTURE BOARD · IDENTICAL CITY PAIR" tone="ink" />
            <ThermalReceipt
              header="MORNING DEPARTURE CLUSTER"
              subHeader="BORENSTEIN & NETZ (1999) · IJIO"
              items={[
                { label: "Carrier A Departure", price: "08:05 AM" },
                { label: "Carrier B Departure", price: "08:10 AM" },
                { label: "Carrier C Departure", price: "08:15 AM" },
                { label: "Mid-Morning 11:30 AM Slot", price: "0 JETS" },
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
              <HeroMetricCard tag="DEPARTURE WINDOW SPREAD" sub="3 jets packed inside 10 minutes!" accent="red">
                10 MINS
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={132}>
              <SafeKicker label="INTL JOURNAL OF INDUSTRIAL ORGANIZATION · VOL. 17 (JULY 1999)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="INTL JOURNAL OF INDUSTRIAL ORGANIZATION · 17(5):611–640 (1999)"
                filingMeta="SEVERIN BORENSTEIN & JANET S. NETZ · 'WHY DO ALL THE FLIGHTS LEAVE AT 8 AM?'"
                excerptLines={[
                  {
                    text: "Airlines treat the 24-hour departure clock like Hotelling's line:",
                  },
                  {
                    text: "carriers bunch departure times around peak commuter windows",
                    highlightPhrase: "bunch departure times around peak commuter windows",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "when fare competition is muted, stranding off-peak travelers.",
                    highlightPhrase: "when fare competition is muted",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Clock time = linear street!"
                startFrame={-8}
                x={150}
                y={224}
                width={1600}
                rotationDeg={-0.4}
              />
              <SourceBadge tag="DOI" text="10.1016/S0167-7187(97)00056-8 · UC BERKELEY & PURDUE" left={150} bottom={64} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={133}>
            <SafeKicker label="DEPARTURE BUNCHING ACROSS THE MORNING CLOCK" tone="ink" />
            <MarkerChart
              title="Rival Flights Clustered at the 8:00 AM Peak Window"
              subtitle="BORENSTEIN & NETZ (1999) · SCHEDULE CONCENTRATION vs. MID-MORNING DESERT"
              data={[
                { label: "6:00 AM", value: 18, displayValue: "1 JET" },
                { label: "8:00–8:15 AM", value: 94, displayValue: "3 JETS!", isRed: true },
                { label: "10:00 AM", value: 22, displayValue: "1 JET" },
                { label: "11:30 AM", value: 4, displayValue: "0 JETS" },
              ]}
              maxValue={110}
              x={88}
              y={200}
              width={1080}
              height={660}
              startFrame={-8}
            />
            <div style={{ position: "absolute", right: 88, top: 280 }}>
              <HeroMetricCard tag="OFF-PEAK FLYERS" sub="Stranded with hours of wasted wait!" accent="ink">
                STRANDED
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_18_downtown_skyline.mp4"
            mode="fullbleed"
            kicker="SPLITTING BUSINESS COMMUTERS DOWN THE MIDDLE"
            markerNote="No airline wants to yield the 8:00 AM business traveler to its rival."
          />
          <ContrastPenTag text="Same math: capture the median buyer, strand the edges!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={135}>
            <SafeKicker label="STICKY FARES CLUSTER · DISCOUNT WARS SPREAD OUT" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="JETS DEPARTING WITHIN 10 MINUTES AT 8 AM"
              leftValue={3}
              leftSuffix=" RIVALS"
              leftSub="Fighting wingtip-to-wingtip for the exact same morning flyers"
              unitCount={36}
              unitShape="ticket"
              rightEyebrow="11:30 AM DEPARTURES"
              rightStat="0 FLIGHTS"
              rightSub="Mid-morning passengers absorb the schedule penalty"
              startFrame={-10}
              slamFrame={12}
              y={184}
              height={760}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={136}>
            <SafeKicker label="SPATIAL LINE → CLOCK LINE → DIGITAL PRODUCT LINE" tone="light" />
            <MarkerSplitBar
              title="Three Arenas Controlled by Hotelling's Median-Buyer Gravity"
              subtitle="WHEREVER PRICE COMPETITION SOFTENS, RIVALS CONVERGE ON THE CENTER"
              segments={[
                { label: "Street Corners (1929)", value: 34, displayValue: "PHARMACIES", isRed: true },
                { label: "Clock Windows (1999)", value: 33, displayValue: "8 AM JETS" },
                { label: "Digital Feeds (Today)", value: 33, displayValue: "CLONE APPS" },
              ]}
              x={120}
              y={270}
              width={1680}
              height={380}
              startFrame={-8}
            />
            <SourceBadge tag="UNIFIED MECHANISM" text="DEFENDING THE MEDIAN CUSTOMER PRODUCES CROWDED SAMENESS" left={120} bottom={72} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: digital_sameness (1004..1629) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_13_mall_atrium.mp4"
            mode="fullbleed"
            kicker="HOTELLING IN YOUR POCKET · DIGITAL EXCESSIVE SAMENESS"
            markerNote="Identical black glass phones, copycat streaming shows, cloned vertical video feeds."
          />
          <ContrastPenTag text="Fear of losing the median user makes every app look alike!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={138}>
              <SafeKicker label="PRODUCT FEATURE CONVERGENCE" tone="ink" />
              <MarkerFlowDiagram
                title="Why Tech & Media Rivals Clone Each Other Within Weeks"
                subtitle="DEFENSIVE MEDIAN-USER STRATEGY OVER BOLD DIFFERENTIATION"
                layout="horizontal"
                nodes={[
                  { id: "d1", label: "NEW FORMAT", sub: "1 APP BREAKS OUT" },
                  { id: "d2", label: "RIVAL PANICS", sub: "DEFEND MEDIAN USER" },
                  { id: "d3", label: "CLONE FEATURE", sub: "WITHIN WEEKS" },
                  { id: "d4", label: "SAMENESS", sub: "IDENTICAL FEEDS", isRed: true },
                ]}
                edges={[
                  { from: "d1", to: "d2", label: "ATTENTION SHIFT" },
                  { from: "d2", to: "d3", label: "COPY FAST" },
                  { from: "d3", to: "d4", label: "50/50 LOCK", isRed: true },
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

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={139}>
            <SafeKicker label="SAFE CROWDED CENTER vs. EMPTY FRONTIER" tone="ink" />
            <ThermalReceipt
              header="DIGITAL SAMENESS LEDGER"
              subHeader="HOTELLING'S CIDER IN 2026"
              items={[
                { label: "Smartphone Slabs", price: "NEARLY IDENTICAL" },
                { label: "Streaming Docuseries", price: "SAME MONTH" },
                { label: "Social App Vertical Feeds", price: "CLONED IN WEEKS" },
                { label: "CEO Playbook", price: "CLONE!" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-36}
              x={160}
              y={210}
              width={640}
              rotationDeg={-1.4}
            />
            <div style={{ position: "absolute", right: 110, top: 278 }}>
              <HeroMetricCard tag="HOTELLING'S 1929 PHRASE" sub="'Cider is too homogeneous!'" accent="red">
                CLONED
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={140}>
            <SafeKicker label="THE EXECUTIVE CALCULUS" tone="red" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep16/steel_clamp_cutout.png"
              backgroundWord="MIDDLE"
              backgroundWordColor={NBE_COLORS.red}
              x={88}
              y={170}
              width={1060}
              height={760}
              cutoutWidth={520}
            />
            <div style={{ position: "absolute", right: 88, top: 278 }}>
              <HeroMetricCard tag="CORPORATE GRAVITY" sub="Safe sameness beats risky invention!" accent="red">
                50 / 50
              </HeroMetricCard>
            </div>
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={141}>
            <SafeKicker label="CONVERGENCE ACROSS DECADES" tone="ink" />
            <MarkerLineChart
              title="Feature Overlap Between Top Digital Rivals After Launch"
              subtitle="ILLUSTRATIVE CONVERGENCE TOWARD THE MEDIAN USER FEED (%)"
              series={[
                {
                  name: "UI & Feed Similarity (%)",
                  isRed: true,
                  points: [
                    { label: "Month 1", value: 25, displayValue: "25%" },
                    { label: "Month 6", value: 58, displayValue: "58%" },
                    { label: "Month 12", value: 82, displayValue: "82%" },
                    { label: "Month 18", value: 92, displayValue: "92%" },
                  ],
                },
              ]}
              annotation={{ pointIndex: 3, seriesIndex: 0, text: "Digital dead-center lock" }}
              x={88}
              y={196}
              width={1100}
              height={660}
              startFrame={-8}
            />
            <div style={{ position: "absolute", right: 88, top: 280 }}>
              <HeroMetricCard tag="97 YEARS LATER" sub="Hotelling's math still rules!" accent="ink">
                92% SAME
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: closing_takeaway (1629..2712) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_04_beach_coastline.mp4"
            mode="fullbleed"
            kicker="97 YEARS FROM HOTELLING'S BEACH TO AMERICA'S CORNERS"
            markerNote="Spatial game theory always collects its bill in the end."
          />
          <ContrastPenTag text="Two carts on a 1929 beach predicted a $37B pharmacy unwind!" left={88} bottom={120} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: 88, top: 154 }}>
              <HotellingLineArena
                headline="FINAL VERDICT · WHEN NEXT-DOOR CLUSTERING WINS vs. COLLAPSES"
                stampLabel="GAME THEORY BILL"
                footerLeft="DIAMOND DISTRICT GROWS THE PIE — CO-PAY CORNERS MERELY SPLIT IT"
                footerRight="3,570+ PHARMACIES SHUTTERED"
                startFrame={-12}
                stampFrame={10}
                width={1744}
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <DeskCameraCanvas
          worldWidth={1920}
          worldHeight={1080}
          keyframes={[
            { frame: 0, fx: 940, fy: 540, zoom: 1.01 },
            { frame: S3[2].durationFrames - 8, fx: 980, fy: 540, zoom: 1.025 },
          ]}
        >
          <ThermalReceipt
            header="WHEN CLUSTERING WORKS"
            subHeader="KONISHI + TOIVANEN RULES"
            items={[
              { label: "47th St Diamond District", price: "SLASHES SEARCH" },
              { label: "12-Dealer Auto Rows", price: "3× FOOT TRAFFIC" },
              { label: "Burger King Beside MCD", price: "FREE SITE R&D" },
            ]}
            highlightIndex={1}
            highlightStartFrame={6}
            printStartFrame={-45}
            x={180}
            y={210}
            width={600}
            rotationDeg={-1.5}
          />
          <ThermalReceipt
            header="WHEN CLUSTERING BREAKS"
            subHeader="SEC FORM 10-K REALITY"
            items={[
              { label: "Shoppers Compare on Screens", price: "ZERO WALKING" },
              { label: "Rx Delivered to Porch", price: "NO FRONT BASKET" },
              { label: "20-Yr Corner NNN Lease", price: "$37.0B" },
            ]}
            circleIndex={2}
            circleStartFrame={10}
            printStartFrame={-45}
            x={1080}
            y={210}
            width={620}
            rotationDeg={1.4}
          />
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_12_diamond_ring.mp4"
            mode="fullbleed"
            kicker="POOLING COMPARISON SHOPPERS = FORTRESS"
            markerNote="When buyers must inspect high-stakes goods in person, clustering grows the pie."
          />
          <ContrastPenTag text="Diamonds & cars need in-person trust — toothpaste doesn't!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={146}>
            <SafeKicker label="CROSSWALK FOOTSTEPS → GLASS SMARTPHONE SCREENS" tone="ink" />
            <MarkerSplitBar
              title="What Happens When Glass Screens Replace Crosswalk Distance"
              subtitle="ONLINE COMPARISON DROPS SPATIAL BUFFER TO ZERO — TURNING 20-YR LEASES INTO DEAD WEIGHT"
              segments={[
                { label: "Comparison & Refills Shifting to Screens / Mail", value: 65, displayValue: "ZERO DISTANCE", isRed: true },
                { label: "Urgent Same-Hour Walk-In Need", value: 35, displayValue: "1 CORNER ENOUGH" },
              ]}
              x={120}
              y={270}
              width={1680}
              height={380}
              startFrame={-8}
            />
            <SourceBadge tag="STRUCTURAL SHIFT" text="ONE PHARMACY PER CORRIDOR SURVIVES — THREE PER INTERSECTION CANNOT" left={120} bottom={72} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={147}>
            <SafeKicker label="FROM DEFENSIVE FORTRESS TO DEAD WEIGHT" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="YEARS FROM HOTELLING'S PAPER TO PHARMACY BUST"
              leftValue={97}
              leftSuffix=" YRS"
              leftSub="March 1929 Economic Journal → $37.0B ASC 842 lease unwind"
              unitCount={60}
              unitShape="dot"
              rightEyebrow="CORNERS SHUTTERED"
              rightStat="3,570+"
              rightSub="CVS, Walgreens & Rite Aid retreating from twin corners"
              rightCutoutSrc="media/ep16/red_storefront_cutout.png"
              startFrame={-10}
              slamFrame={12}
              y={184}
              height={760}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_02_intersection_top.mp4"
            mode="fullbleed"
            kicker="NEXT EPISODE · FRESH CORPORATE FORM 10-K FORENSICS"
            markerNote="We crack open a fresh SEC Form 10-K to follow where billions in customer cash really go."
          />
          <ContrastPenTag text="Subscribe if you like your economics with primary receipts!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={149}>
            <SafeKicker label="NOT BORING ECONOMICS · EPISODE 16 COMPLETE AUDIT" tone="ink" />
            <ThermalReceipt
              header="NOT BORING ECONOMICS"
              subHeader="EPISODE 16 · FINAL RECEIPT"
              items={[
                { label: "1929 Hotelling Nash Trap", price: "2.0× DRIVE" },
                { label: "1979 Econometrica Twist", price: "PRICE WAR" },
                { label: "2005 RAND & JUE Studies", price: "R&D + SEARCH" },
                { label: "CVS + WBA SEC 10-K Leases", price: "$37.0B" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-40}
              x={170}
              y={210}
              width={640}
              rotationDeg={-1.4}
            />
            <ForensicStamp
              topLabel="NOT BORING ECONOMICS · VERIFIED"
              text=" ECONOMICS WITH RECEIPTS "
              subLabel="SUBSCRIBE FOR SEC 10-K & GAME-THEORY AUDITS"
              startFrame={8}
              x={940}
              y={390}
              width={800}
              rotationDeg={-5}
            />
            <SourceBadge tag="DISCLAIMER" text="FORENSIC ECONOMIC & ARCHIVAL ANALYSIS ONLY — NEVER FINANCIAL ADVICE" left={170} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
