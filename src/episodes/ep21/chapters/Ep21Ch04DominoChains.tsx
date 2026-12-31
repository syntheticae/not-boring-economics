import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep21Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp21Chapter, sliceSubShots } from "./chapterHelpers";

const CH04 = getEp21Chapter("ch04");
const B1 = getBeat(CH04, "altruistic_spark_breakthrough"); // 0..620 (620f)
const B2 = getBeat(CH04, "bridge_donor_trust"); // 620..1545 (925f)
const B3 = getBeat(CH04, "chain_124_map"); // 1545..2078 (533f)
const B4 = getBeat(CH04, "nkr_scale_surge"); // 2078..2799 (721f)

const S1 = sliceSubShots(B1, 128); // 5 shots: [124, 124, 124, 124, 124]
const S2 = sliceSubShots(B2, 136); // 7 shots: [133, 132, 132, 132, 132, 132, 132]
const S3 = sliceSubShots(B3, 136); // 4 shots: [134, 133, 133, 133]
const S4 = sliceSubShots(B4, 124); // 6 shots: [121, 120, 120, 120, 120, 120]

/**
 * 8 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](124, broll_08_dominoes) + S1[3](124, broll_01_crosswalk)
 * + S2[1](132, broll_09_courier_van) + S2[3](132, broll_10_airplane_sky)
 * + S2[5](132, broll_11_wing_clouds) + S3[2](133, broll_13_city_skyline)
 * + S4[2](120, broll_12_glass_tower) + S4[4](120, broll_06_study_team) = 1017f (36.3% of 2799f).
 */
export const brollDurationFrames = 1017;

const CHAIN_124_PINS = [
  { name: "San Francisco", lon: -122.42, lat: 37.77, tag: "WEST COAST HUB", isRed: true, revealFrame: 4, labelSide: "left" as const },
  { name: "Denver", lon: -104.99, lat: 39.74, tag: "MOUNTAIN LINK", isRed: false, revealFrame: 12, labelSide: "bottom" as const },
  { name: "Toledo, OH", lon: -83.55, lat: 41.65, tag: "NEAD ORIGIN", isRed: true, revealFrame: 20, labelSide: "top" as const },
  { name: "New York / NJ", lon: -74.01, lat: 40.71, tag: "17 HOSPITALS · 11 STATES", isRed: true, revealFrame: 28, labelSide: "right" as const },
];

const CHAIN_124_ARCS = [
  { from: [-122.42, 37.77] as [number, number], to: [-104.99, 39.74] as [number, number], label: "COURIER FLIGHT", startFrame: 8, durationFrames: 24 },
  { from: [-104.99, 39.74] as [number, number], to: [-83.55, 41.65] as [number, number], label: "BRIDGE DONOR", startFrame: 18, durationFrames: 24 },
  { from: [-83.55, 41.65] as [number, number], to: [-74.01, 40.71] as [number, number], label: "30 TRANSPLANTS", startFrame: 28, durationFrames: 24 },
];

const NKR_SURGE_SERIES = [
  {
    name: "National Kidney Registry Living-Donor Transplants / Year",
    isRed: true,
    revealStartFrame: 4,
    revealDurationFrames: 42,
    points: [
      { label: "2006 (U.S.)", value: 93, displayValue: "93" },
      { label: "2010–11", value: 550, displayValue: "~550" },
      { label: "2018", value: 980, displayValue: "~980" },
      { label: "2024 (NKR)", value: 1744, displayValue: "1,744" },
    ],
  },
];

export const Ep21Ch04DominoChains: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        bgmMode="master"
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 16, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: altruistic_spark_breakthrough (0..620) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_08_dominoes.mp4"
          mode="fullbleed"
          kicker="CHAPTER 04 · REES, ROTH ET AL. (NEJM 2009)"
          badgeText="BREAK THE CLOSED CIRCLE"
          badgeSub="Replace simultaneous 6-room circles with an open-ended altruistic domino chain."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep21/swap_chain_links_cutout.png"
            label="NEAD CHAIN (2009)"
            sublabel="1 stranger tips it all!"
            position="top-right"
            startFrame={10}
            durationFrames={100}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={402}>
            <SafeKicker label="LANDMARK CLINICAL PAPER · NEJM (MARCH 12, 2009)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="THE NEW ENGLAND JOURNAL OF MEDICINE · VOL. 360"
              filingMeta="MICHAEL A. REES, ALVIN E. ROTH ET AL. — 'A NONSIMULTANEOUS, EXTENDED, ALTRUISTIC-DONOR CHAIN'"
              excerptLines={[
                {
                  text: "A single altruistic donor initiated a chain of ten kidney transplants",
                  highlightPhrase: "single altruistic donor initiated a chain of ten",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "performed nonsimultaneously across six transplant centers in five states",
                  highlightPhrase: "performed nonsimultaneously across six transplant centers",
                  highlightColor: "red",
                  highlightFrame: 14,
                },
                {
                  text: "over an eight-month period with zero donors left empty-handed.",
                },
              ]}
              marginNote="No simultaneous OR ceiling!"
              x={140}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="PRIMARY STUDY" text="Rees et al., NEJM 360:1096–1101 (2009)" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={403}>
            <SafeKicker label="THE RADICAL GAME-THEORY TWIST" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                One Generous Stranger With{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>No Partner</span>
                </RedPenWrap>{" "}
                Attached.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Give first with no strings — and every link behind you flips!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="EXCHANGE TOPOLOGY UPGRADE"
                fromValue="CLOSED LOOP"
                toValue="OPEN CHAIN"
                flipFrame={16}
                flipDuration={14}
                tone="paper"
                width={510}
                fontSize={58}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep21/swap_chain_links_cutout.png"
              tag="THE ALTRUISTIC SPARK"
              caption="Starts with a non-directed volunteer donating to a stranger at $0 cash."
              right={88}
              bottom={132}
              width={620}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_01_crosswalk.mp4"
          mode="fullbleed"
          kicker="NON-DIRECTED ALTRUISTIC DONOR"
          badgeText="ONE VOLUNTEER SPARK"
          badgeSub="A single altruistic donor doesn't just save one patient — they ignite a multi-state chain."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={405}>
            <SafeKicker label="THE OPEN-ENDED DOMINO ARCHITECTURE" tone="red" />
            <MarkerFlowDiagram
              title="How One Altruistic Donor Replaces Closed Loops"
              subtitle="EACH FAMILY RECEIVES FIRST — THEN PASSES A KIDNEY FORWARD AS A BRIDGE DONOR"
              layout="horizontal"
              nodes={[
                { id: "s0", label: "Stranger", sub: "Gives first ($0)", isRed: true },
                { id: "p1", label: "Pair A", sub: "Receives → gives" },
                { id: "p2", label: "Pair B", sub: "Receives → gives" },
                { id: "w", label: "Next State", sub: "Chain rolls on!", isRed: true },
              ]}
              edges={[
                { from: "s0", to: "p1", label: "Spark", isRed: true },
                { from: "p1", to: "p2", label: "Days/Wks Later", isRed: true },
                { from: "p2", to: "w", label: "Bridge Donor", isRed: true },
              ]}
              x={88}
              y={195}
              width={1744}
              height={660}
              startFrame={-12}
            />
            <SourceBadge tag="NEJM 2009" text="Receive first → donate next eliminates renege risk" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: bridge_donor_trust (620..1545) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={411}>
            <SafeKicker label="GAME-THEORY TRUST FLIP · BRIDGE DONORS" tone="red" />
            <PnLStatement
              filingTag="NON-SIMULTANEOUS CHAIN MECHANICS"
              title="Why Nobody Has to Gamble First"
              period="RECEIVE FIRST → GIVE NEXT"
              rows={[
                { label: "Step 1: Altruistic Stranger Donates", value: "DAY 1", pct: "SPARK" },
                { label: "Step 2: Pair A Patient Receives Kidney", value: "BEFORE", pct: "PROTECTED", highlightRed: true },
                { label: "Step 3: Pair A Partner Becomes Bridge Donor", value: "WEEKS LATER", pct: "FLEXIBLE" },
                { label: "Risk of Giving & Getting Nothing Back", value: "0.0%", pct: "ELIMINATED", highlightRed: true, isTotal: true },
              ]}
              circleRowIndex={3}
              circleStartFrame={14}
              startFrame={-24}
              x={88}
              y={215}
              width={1080}
              footnote="Bridge donors wait until the algorithm spots the highest-value match nationwide."
            />
            <div style={{ position: "absolute", right: 88, top: 235 }}>
              <HeroMetricCard tag="TRUST ASYMMETRY SOLVED" sub="Family gets kidney BEFORE giving" accent="red" width={490}>
                <RedPenWrap mode="circle" startFrame={12} padX={14} padY={10} color="#FFFFFF">
                  <span>0% LOSS</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="GAME THEORY" text="Rees, Roth et al. (2009) Bridge-Donor Protocol" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_09_courier_van.mp4"
          mode="fullbleed"
          kicker="NATIONAL COURIER LOGISTICS"
          badgeText="COOLERS TRAVEL · DONORS STAY HOME"
          badgeSub="White transport coolers move by highway courier and commercial flights between hospitals."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep21/swap_chain_links_cutout.png"
            label="LOCAL HOSPITAL"
            sublabel="No cross-country travel!"
            position="top-right"
            startFrame={10}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <DeskCameraCanvas
          worldWidth={2600}
          worldHeight={1480}
          keyframes={[
            { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
            { frame: 66, fx: 1380, fy: 620, zoom: 1.08 },
            { frame: 130, fx: 1520, fy: 660, zoom: 1.04 },
          ]}
        >
          <SafeKicker label="BRIDGE-DONOR SAFETY & LOGISTICS LEDGER" tone="red" left={160} top={150} />
          <ThermalReceipt
            header="BRIDGE DONOR SAFETY RULE"
            subHeader="WHAT IF A LINK DROPS OUT?"
            items={[
              { label: "PRIOR FAMILIES HELPED", price: "ALREADY SAVED" },
              { label: "ANY DONOR STRANDED?", price: "ZERO (0)" },
              { label: "CHAIN BEHAVIOR", price: "STOPS CLEANLY" },
            ]}
            circleIndex={1}
            circleStartFrame={12}
            printStartFrame={-40}
            x={180}
            y={270}
            width={640}
            rotationDeg={-1.4}
            footer="ZERO DOWNSIDE FOR EARLIER FAMILIES"
          />
          <PnLStatement
            filingTag="COURIER TRANSPORT BREAKTHROUGH"
            title="Decoupled Time & Geography"
            period="NATIONAL KIDNEY REGISTRY"
            rows={[
              { label: "Donor Travels Out of State?", value: "NO", pct: "HOME CLINIC" },
              { label: "Simultaneous ORs Required", value: "2 AT A TIME", pct: "NOT 6+" },
              { label: "Bridge Donor Holding Window", value: "DAYS → MONTHS", pct: "ASYNC" },
              { label: "Cooler Transit Method", value: "COMMERCIAL AIR", pct: "GPS TRACKED", highlightRed: true, isTotal: true },
            ]}
            circleRowIndex={3}
            circleStartFrame={22}
            startFrame={-20}
            x={940}
            y={260}
            width={860}
            rotationDeg={0.8}
            footnote="Shipping kidneys instead of donors scaled exchanges from city blocks to all 50 states."
          />
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_10_airplane_sky.mp4"
          mode="fullbleed"
          kicker="COMMERCIAL AIRLINE COURIER ROUTES"
          badgeText="SHIP THE COOLER"
          badgeSub="Instead of flying donors across America, hospitals ship climate-controlled coolers."
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={88}
            y={772}
            width={540}
            height={54}
            startFrame={10}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={415}>
            <SafeKicker label="FAIL-SAFE GAME THEORY" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Even If a Bridge Donor Drops Out,{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Zero Families</span>
                </RedPenWrap>{" "}
                Get Stranded.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Every prior transplant already succeeded — the chain simply stops cleanly!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="STRANDED DONORS" sub="Because every pair receives first" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>ZERO</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep21/office_stamp_cutout.png"
              tag="SELF-PROTECTING CHAIN"
              caption="A chain break only ends future links — never harms anyone who already donated."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_11_wing_clouds.mp4"
          mode="fullbleed"
          kicker="COAST-TO-COAST MEDICAL LOGISTICS"
          badgeText="STATE LINES ERASED"
          badgeSub="Commercial flights turned regional registries into one nationwide matching pool."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={417}>
            <SafeKicker label="THE FIRST NEAD PROOF-OF-CONCEPT (2009)" tone="ink" />
            <ThermalReceipt
              header="REES ET AL. · NEJM 2009 AUDIT"
              subHeader="FIRST EXTENDED DOMINO CHAIN"
              items={[
                { label: "ALTRUISTIC SPARK DONORS", price: "1 STRANGER" },
                { label: "TRANSPLANTS COMPLETED", price: "10 PATIENTS" },
                { label: "HOSPITALS LINKED", price: "6 CENTERS" },
                { label: "U.S. STATES SPANNED", price: "5 STATES" },
                { label: "TOTAL TIME WINDOW", price: "8 MONTHS" },
              ]}
              circleIndex={1}
              circleStartFrame={8}
              printStartFrame={-45}
              x={88}
              y={204}
              width={800}
              rotationDeg={-1.0}
              footer="SOURCE: NEW ENGLAND JOURNAL OF MEDICINE (MARCH 2009)"
            />
            <div style={{ position: "absolute", right: 88, top: 244 }}>
              <HeroMetricCard tag="FIRST DOMINO YIELD" sub="From 1 single anonymous gift" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>1 → 10</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="NEXT" text="Then Chain 124 went coast-to-coast across 11 states" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: chain_124_map (1545..2078) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <ForensicMapCanvas
            surface="cream"
            eyebrow="NATIONAL KIDNEY REGISTRY · CHAIN 124 (2012)"
            title="1 Stranger Sparked 30 Transplants Across 17 Hospitals & 11 States"
            center={[-96, 39]}
            scale={1120}
            pins={CHAIN_124_PINS}
            arcs={CHAIN_124_ARCS}
          >
            <SourceBadge tag="NKR CHAIN 124" text="30 transplants (60 people) · 17 hospitals · 11 states (2012)" left={88} bottom={84} />
          </ForensicMapCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <ForensicMapCanvas
          surface="cream"
          eyebrow="COAST-TO-COAST DOMINO PROOF · 2012 → 2014"
          title="Chain 124 Linked 30 Transplants Across 17 Hospitals"
          center={[-96, 39]}
          scale={1120}
          pins={CHAIN_124_PINS.map((p) => ({ ...p, revealFrame: -24 }))}
          arcs={CHAIN_124_ARCS.map((a) => ({ ...a, startFrame: -24, durationFrames: 12 }))}
        >
          <ContrastPenTag
            text="One anonymous decision rippled coast to coast!"
            left={88}
            bottom={84}
            fontSize={38}
            tone="red"
            startFrame={-12}
          />
          <SourceBadge tag="NKR RECORD" text="Chain 124 (2012): 30 lives · 2014 Chain: 35 lives" right={88} bottom={84} />
        </ForensicMapCanvas>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_13_city_skyline.mp4"
          mode="fullbleed"
          kicker="NATIONAL TRANSPLANT NETWORK · RECORD CHAINS"
          badgeText="30 → 35 TRANSPLANTS"
          badgeSub="Each breakthrough chain proved open-ended swaps could span the entire continent."
        >
          <BrollFloatingStatChartNBE
            title="SINGLE-SPARK CHAIN RECORDS"
            unitLabel="TRANSPLANTS"
            bars={[
              { label: "NEAD First (2009)", value: 10, displayValue: "10" },
              { label: "NKR Chain 124 (2012)", value: 30, displayValue: "30", isRed: true },
              { label: "2014 U.S. Chain", value: 35, displayValue: "35", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={10}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={424}>
            <SafeKicker label="THE MULTIPLIER EFFECT OF MARKET DESIGN" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="ALTRUISTIC SPARK"
              leftValue={1}
              leftSuffix=" DONOR"
              leftDecimals={0}
              leftSub="One stranger · Zero cash paid"
              unitCount={30}
              unitShape="card"
              rightEyebrow="CHAIN 124 OUTCOME"
              rightStat="30 LIVES"
              rightSub="60 people across 17 U.S. hospitals!"
              rightCutoutSrc="media/ep21/swap_chain_links_cutout.png"
              startFrame={-18}
              slamFrame={10}
              x={88}
              y={184}
              width={1744}
              height={760}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: nkr_scale_surge (2078..2799) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={431}>
              <SafeKicker label="NATIONAL CLEARINGHOUSE TAKEOFF (2006 → 2024)" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 196 }}>
                <StagedMarkerLineChart
                  title="Paired Kidney Transplants Exploded Once Chains Caught On"
                  subtitle="U.S. TOTAL (2006) → NATIONAL KIDNEY REGISTRY ANNUAL LIVING-DONOR VOLUME (2024)"
                  series={NKR_SURGE_SERIES}
                  maxValue={2000}
                  calloutText="18.7× SURGE AT $0 CASH!"
                  calloutFrame={46}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={660}
                />
              </div>
              <SourceBadge tag="NKR / OPTN" text="93 U.S. swaps (2006) → 1,744 NKR transplants (2024)" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={432}>
            <SafeKicker label="1,744 IN 2024 ALONE · 27% OF U.S. LIVING DONORS" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 196 }}>
              <StagedMarkerLineChart
                title="National Kidney Registry: 10,000+ Cumulative Transplants"
                subtitle="300+ MEMBER HOSPITALS COORDINATED BY ZERO-CASH MATCHING SOFTWARE"
                series={NKR_SURGE_SERIES.map((s) => ({ ...s, revealStartFrame: -40, revealDurationFrames: 12 }))}
                maxValue={2000}
                calloutText="10,000+ CUMULATIVE!"
                calloutFrame={2}
                surface="cream"
                framed={false}
                width={1744}
                height={660}
              />
            </div>
            <ContrastPenTag text="Over a quarter of all U.S. living kidney donations!" left={88} bottom={84} fontSize={38} tone="red" startFrame={6} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_12_glass_tower.mp4"
          mode="fullbleed"
          kicker="300+ MEMBER TRANSPLANT CENTERS"
          badgeText="27% LIVING SHARE"
          badgeSub="NKR's clearinghouse drove 1,744 living-donor transplants in 2024 alone."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep21/priority_voucher_cutout.png"
            label="COMPATIBLE PAIRS TOO"
            sublabel="Doubled: 122 → 246!"
            position="top-right"
            startFrame={10}
            durationFrames={98}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={434}>
            <SafeKicker label="THE COMPATIBLE-PAIR BONUS EFFECT" tone="red" />
            <PnLStatement
              filingTag="NATIONAL KIDNEY REGISTRY · 2024 SCALE REPORT"
              title="Why Compatible Couples Now Volunteer to Swap"
              period="VERIFIED REGISTRY RECEIPTS"
              rows={[
                { label: "NKR Annual Transplants (2024)", value: "1,744", pct: "27% U.S." },
                { label: "NKR Cumulative Transplants (Since 2007)", value: "10,000+", pct: "300+ HUBS" },
                { label: "Compatible Pairs Entering Pool (2021)", value: "122", pct: "VOLUNTARY" },
                { label: "Compatible Pairs Entering Pool (2024)", value: "246", pct: "2× IN 3 YRS", highlightRed: true, isTotal: true },
              ]}
              circleRowIndex={3}
              circleStartFrame={14}
              startFrame={-24}
              x={88}
              y={215}
              width={1080}
              footnote="Compatible pairs earn a closer biological match — while adding rare Type O donors for everyone!"
            />
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="NKR CUMULATIVE IMPACT"
                fromValue="93 / YR ('06)"
                toValue="10,000+ TOTAL"
                flipFrame={16}
                flipDuration={14}
                tone="red"
                width={500}
                fontSize={56}
              />
            </div>
            <SourceBadge tag="NKR (2024)" text="National Kidney Registry Annual Impact Report" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_06_study_team.mp4"
          mode="fullbleed"
          kicker="ADDING RARE TYPE O DONORS TO THE POOL"
          badgeText="CLOSER MATCH FOR BOTH"
          badgeSub="Voluntary compatible pairs unlock hard-to-match Type O patients waiting years in the pool."
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[5].startFrame} durationInFrames={S4[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={436}>
            <SafeKicker label="CHAPTER 05 · INSIDE THE 3D DESK MODEL" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 820 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Now See the Entire Clearinghouse on Our Studio Desk.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Same biology, zero cash — only the matching architecture changed!
              </div>
            </div>
            <ForensicStamp
              topLabel="CHAPTER 05 · 3D DIORAMA"
              text="10,000+ LIVES"
              subLabel="DEADLOCK WALL → DOMINO CHAIN"
              startFrame={6}
              x={980}
              y={254}
              width={780}
              rotationDeg={-3.5}
              color={NBE_COLORS.ink}
            />
            <CutoutSpecimenStrip
              src="media/ep21/swap_chain_links_cutout.png"
              tag="NEXT: 3D STUDIO MODEL"
              caption="Watch one white courier cooler unlock an interstate domino chain in 3D."
              right={88}
              bottom={132}
              width={620}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
