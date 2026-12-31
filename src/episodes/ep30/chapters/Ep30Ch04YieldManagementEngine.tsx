import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  MarkerFlowDiagram,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  type BeatSpec,
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp30Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH04 = getEp30Chapter("ch04");
const B1 = getBeat(CH04, "b01_perishable_inventory"); // 0..461 (461f)
const B2 = getBeat(CH04, "b02_tiny_marginal_cost"); // 461..917 (456f)
const B3 = getBeat(CH04, "b03_littlewood_emsr_math"); // 917..1358 (441f)
const B4 = getBeat(CH04, "b04_crandall_dinamo_win"); // 1358..2075 (717f)

function sliceWithBroll(beat: BeatSpec, brollFrames: number, brollFirst = true, maxGraphicLen = 135) {
  const graphics = sliceSubShots(
    { ...beat, durationFrames: beat.durationFrames - brollFrames },
    maxGraphicLen,
  );
  if (brollFirst) {
    return [
      { id: `${beat.id}_broll`, startFrame: 0, durationFrames: brollFrames },
      ...graphics.map((s) => ({ ...s, startFrame: s.startFrame + brollFrames })),
    ];
  }
  const offset = beat.durationFrames - brollFrames;
  return [
    ...graphics,
    { id: `${beat.id}_broll`, startFrame: offset, durationFrames: brollFrames },
  ];
}

const S1 = sliceWithBroll(B1, 156, false, 110); // [102, 102, 101, 156 (broll_11)]
const S2 = sliceWithBroll(B2, 156, false, 110); // [100, 100, 100, 156 (broll_16)]
const S3 = sliceWithBroll(B3, 156, false, 100); // [95, 95, 95, 156 (broll_01)]
const S4 = sliceWithBroll(B4, 158, false, 116); // [112, 112, 112, 112, 111, 158 (broll_04)]

/**
 * 4 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch03:
 * S1[3](156, broll_11_seatbelt_cabin) + S2[3](156, broll_16_wing_golden_clouds)
 * + S3[3](156, broll_01_apron_hub) + S4[5](158, broll_04_jet_apron)
 * = 626f (30.2% of 2075f).
 */
export const brollDurationFrames = 626;

export const Ep30Ch04YieldManagementEngine: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_perishable_inventory (0..461) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3060}>
            <SafeKicker label="CHAPTER 04 · THE MOST PERISHABLE PRODUCT ON EARTH" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 232,
                width: 1744,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 40,
              }}
            >
              <SplitFlapCounterNBE
                label="UNSOLD AIRLINE SEAT VALUE WHEN CABIN DOOR LOCKS"
                fromValue="$150 OPEN SEAT"
                toValue="$0 FOREVER"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={860}
                fontSize={72}
              />
              <HeroMetricCard
                tag="AT TAKEOFF"
                sub="Cannot shelve an empty seat!"
                accent="red"
                width={500}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={14}>
                  $0 EARNED
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 632,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "1.5px solid rgba(250,250,247,0.22)",
                  borderLeft: `5px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "18px 24px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  ZERO INVENTORY STORAGE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "#FAFAF7", marginTop: 6 }}>
                  Once the cabin door locks, every unsold seat disappears permanently at $0 salvage value.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "1.5px solid rgba(250,250,247,0.22)",
                  borderLeft: "5px solid #FAFAF7",
                  padding: "18px 24px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: "#D5D2CA" }}>
                  SUNK FLIGHT ECONOMICS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "#FAFAF7", marginTop: 6 }}>
                  Aircraft, pilots, and airport gate fees are already paid — any ticket above ~$20–$50 helps.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep30/cutouts/boarding_pass_cutout.png"
              items={[
                { label: "CONTESTED FARE", value: "$150 DISCOUNTED SEAT" },
                { label: "DOOR LOCKED", value: "$0 SALVAGE VALUE", accent: true },
                { label: "SHELF LIFE", value: "ZERO TOMORROW", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3061}>
            <SafeKicker label="PERISHABLE INVENTORY · WHY $150 BEATS AN EMPTY CUSHION" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep30/cutouts/boarding_pass_cutout.png"
              x={620}
              y={204}
              cutoutWidth={640}
              rotationDeg={-3}
              callouts={[
                {
                  fromX: 430,
                  fromY: 708,
                  toX: 696,
                  toY: 486,
                  label: "DOOR LOCKS = $0",
                  noteX: 112,
                  noteY: 718,
                  curveOffset: -42,
                  startFrame: 4,
                },
                {
                  fromX: 1410,
                  fromY: 708,
                  toX: 1210,
                  toY: 486,
                  label: "ZERO SHELF LIFE",
                  noteX: 1396,
                  noteY: 718,
                  curveOffset: 42,
                  startFrame: 12,
                },
              ]}
              startFrame={-10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/airplane_card_cutout.png"
              items={[
                { label: "JET & PILOTS", value: "PAID EITHER WAY" },
                { label: "EMPTY SEAT", value: "LOST REVENUE FOREVER", accent: true },
                { label: "AIRLINE LOGIC", value: "DISCOUNT ABOVE MC", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3062}>
            <SafeKicker label="HIGH FIXED COST · INSTANT EXPIRATION AT PUSHBACK" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard
                tag="RETAIL INVENTORY"
                sub="Unsold shoes sit on shelves!"
                accent="light"
                width={510}
              >
                STORABLE
              </HeroMetricCard>
              <HeroMetricCard
                tag="AIRLINE SEAT"
                sub="Vanishes when doors close!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="x-strike" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  UNSHELVED
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="EMPTY REVENUE"
                sub="Never recovered tomorrow!"
                accent="light"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} startFrame={12}>
                  $0
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep30/cutouts/luggage_tag_cutout.png"
              tag="WHY SELL A $150 CONNECTING TICKET?"
              caption="Because once the boarding door locks, every empty seat earns $0 while the plane burns fuel anyway."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="MARGINAL REVENUE REALITY"
              caption="Any fare above the tiny extra-passenger cost directly pays down aircraft leases, pilots, and airport gates."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_11_seatbelt_cabin.mp4"
          playbackRate={0.92}
          mode="fullbleed"
          kicker="CABIN DOOR LOCK · ONCE TAKEOFF BEGINS, AN EMPTY SEAT EARNS $0"
          badgeText="$0 AT DOOR CLOSE"
          badgeSub="An airplane seat is the most perishable product on earth — you can't put an empty seat on a shelf for tomorrow."
          brightness={1.16}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep30/cutouts/boarding_pass_cutout.png"
            label="PERISHABLE SEAT"
            sublabel="$0 once doors lock!"
            position="top-right"
            stickerSize={188}
            startFrame={10}
            durationFrames={136}
            seed={3063}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_tiny_marginal_cost (461..917) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3064}>
              <SafeKicker label="EXTRA-PASSENGER UNIT ECONOMICS · TINY MARGINAL COST" tone="red" />
              <MarkerWaterfallChart
                title="WHY A *$150* SEAT STILL PRINTS *+$115* FOR FIXED OVERHEAD"
                subtitle="Illustrative contribution using ~$35 midpoint of ~$20–$50 extra-pax marginal cost (DOT BTS 80%–85% load factor)"
                steps={[
                  { label: "Through-Fare", delta: 150, displayValue: "$150", kind: "start" },
                  { label: "Extra MC (~$35)", delta: -35, displayValue: "-$35", kind: "negative" },
                  { label: "To Overhead", delta: 115, displayValue: "+$115", kind: "total", isRed: true },
                ]}
                surface="cream"
                x={88}
                y={178}
                width={1744}
                height={610}
                startFrame={-8}
                seed={3064}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "DOMESTIC LOAD FACTOR", value: "80%–85% FULL (BTS)" },
                  { label: "EXTRA-PAX COST", value: "~$20–$50 (<$50)", accent: true },
                  { label: "ABOVE $50 EARNS", value: "FIXED-COST CASH", accent: true },
                ]}
                bottom={62}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3065}>
            <SafeKicker label="U.S. DOT BTS (2024–25) · PLANES ALREADY RUN OVER 80% FULL" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="DOMESTIC LOAD FACTOR · SUNK COSTS"
              leftValue={82}
              leftSuffix="%"
              leftDecimals={0}
              leftSub="U.S. domestic cabins average 80%–85% full — jet, pilots, and airport gates are paid either way"
              unitCount={40}
              unitShape="dot"
              rightEyebrow="EXTRA PASSENGER COST"
              rightStat="<$50"
              rightSub="Putting one more flyer in an open seat adds ~$20–$50 in extra fuel weight and handling!"
              rightCutoutSrc="media/nbe/cash_brick_cutout.png"
              startFrame={-8}
              slamFrame={12}
              x={88}
              y={184}
              width={1744}
              height={620}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/airplane_card_cutout.png"
              items={[
                { label: "SUNK BEFORE BOARDING", value: "JET · PILOTS · GATE" },
                { label: "VARIABLE EXTRA COST", value: "~$20–$50 PER SEAT", accent: true },
                { label: "DISCOUNT FLOOR", value: "ANYTHING ABOVE $50", accent: true },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3066}>
            <SafeKicker label="INCREMENTAL SEAT LEDGER · SUNK vs. MARGINAL COST" tone="ink" />
            <ThermalReceipt
              header="OPEN SEAT CONTRIBUTION"
              subHeader="INCREMENTAL COST vs. DISCOUNT THROUGH-FARE"
              items={[
                { label: "Aircraft / Crew / Gate", price: "SUNK ($0)", sublabel: "Paid whether seat flies empty" },
                { label: "Discounted GNV→NYC", price: "$150", sublabel: "Contested connecting fare" },
                { label: "Fuel Weight + Handling", price: "-$35", sublabel: "Midpoint of ~$20–$50 MC" },
                { label: "Fixed-Cost Cash", price: "+$115", sublabel: "Pure contribution margin" },
              ]}
              footer="FILLING AN OPEN SEAT AT $150 BEATS $0 EVERY TIME"
              circleIndex={3}
              circleStartFrame={12}
              x={104}
              y={180}
              width={660}
              printStartFrame={-18}
              framesPerLine={4}
            />
            <div style={{ position: "absolute", left: 836, top: 204 }}>
              <HeroMetricCard
                tag="OVERHEAD CONTRIBUTION"
                sub="Every dollar above <$50 pays fixed bills!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color="#FFFFFF" startFrame={8}>
                  +$115 NET
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="THE ONE CATCH FOR AIRLINES"
              caption="You want to sell spare seats at $150 to contested connecting flyers — without letting $400+ business flyers buy them."
              right={88}
              bottom={156}
              width={996}
            />
            <SourceBadge
              tag="DOT BTS 2024–25"
              text="U.S. Domestic Load Factor 80%–85% · Extra-Pax MC ~$20–$50"
              right={88}
              bottom={76}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_16_wing_golden_clouds.mp4"
          playbackRate={0.92}
          mode="fullbleed"
          kicker="80%–85% LOAD FACTOR · SUNK AIRCRAFT & CREW COSTS"
          badgeText="UNDER $50 EXTRA"
          badgeSub="Adding one more passenger to an empty seat costs under $50 in fuel weight and handling — the rest pays overhead."
          brightness={1.08}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={580}
            y={220}
            width={760}
            height={320}
            label="$150 TICKET − <$50 EXTRA COST = OVERHEAD CASH"
            startFrame={10}
            durationFrames={136}
            seed={3067}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_littlewood_emsr_math (917..1358) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3068}>
              <SafeKicker label="FROM BOAC (1972) TO MIT (1987) · ALGORITHMIC YIELD MANAGEMENT" tone="red" />
              <MarkerFlowDiagram
                title="HOW *LITTLEWOOD & MIT EMSR* CARVED THE CABIN"
                subtitle="Evolution of seat-protection algorithms: Kenneth Littlewood (1972, BOAC) → Peter Belobaba (1987 MIT / 1989 OR)"
                layout="horizontal"
                surface="ink"
                nodes={[
                  { id: "y1", label: "1972 BOAC", sub: "Littlewood's Rule" },
                  { id: "y2", label: "1987 MIT EMSR", sub: "Belobaba PhD", isRed: true },
                  { id: "y3", label: "FARE BUCKETS", sub: "Multi-class caps" },
                  { id: "y4", label: "PRICE FENCES", sub: "Protect late $400+", isRed: true },
                ]}
                edges={[
                  { from: "y1", to: "y2", label: "Generalize" },
                  { from: "y2", to: "y3", label: "Allocate", isRed: true },
                  { from: "y3", to: "y4", label: "Maximize", isRed: true },
                ]}
                x={88}
                y={180}
                width={1744}
                height={470}
                startFrame={-24}
                seed={3068}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "1972 ORIGIN", value: "LITTLEWOOD (BOAC)" },
                  { label: "1987 MIT EXPANSION", value: "BELOBABA EMSR", accent: true },
                  { label: "CORE MECHANISM", value: "MULTI-CLASS BUCKETS", accent: true },
                ]}
                bottom={68}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3069}>
            <SafeKicker label="THE FOUNDATIONAL RULE · LITTLEWOOD (1972) & BELOBABA (1987)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="KENNETH LITTLEWOOD (1972, BOAC) · PETER BELOBABA (1987 MIT / 1989 OR)"
              filingMeta="EXPECTED MARGINAL SEAT REVENUE (EMSR) · OPERATIONS RESEARCH 37(2)"
              excerptLines={[
                {
                  text: "Littlewood's Rule (1972): Accept a discounted fare only when it exceeds the expected marginal revenue of holding that seat for a late high-fare buyer.",
                  highlightPhrase: "exceeds the expected marginal revenue",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "MIT researcher Peter Belobaba generalized Littlewood's two-class threshold into multi-class EMSR software protecting nested fare buckets.",
                  highlightPhrase: "multi-class EMSR software",
                  highlightColor: "red",
                  highlightFrame: 14,
                },
              ]}
              marginNote="Every cabin split into invisible probability buckets!"
              x={140}
              y={192}
              width={1540}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep30/cutouts/boarding_pass_cutout.png"
              items={[
                { label: "LOW-FARE TEST", value: "BEAT EXPECTED VALUE" },
                { label: "LATE BUYER HOLD", value: "PROTECT HIGH BUCKETS", accent: true },
                { label: "LEGACY SOFTWARE", value: "MULTI-CLASS EMSR", accent: true },
              ]}
              bottom={68}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3070}>
            <SafeKicker label="INSIDE ONE CABIN · NESTED FARE BUCKETS BY PROBABILITY" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard
                tag="BUCKET A · LATE BIZ"
                sub="Protected for urgent flyers!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={6}>
                  $400+
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="BUCKET B · ADVANCE"
                sub="Priced by booking curve!"
                accent="ink"
                width={510}
              >
                MID-TIER
              </HeroMetricCard>
              <HeroMetricCard
                tag="BUCKET C · CONTESTED"
                sub="Fills spare seats > $50 MC!"
                accent="light"
                width={510}
              >
                $150
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep30/cutouts/boarding_pass_cutout.png"
              tag="LITTLEWOOD'S RULE (1972)"
              caption="Hold seats for high-paying business flyers whenever expected late demand beats selling cheap today."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/airplane_card_cutout.png"
              tag="MIT EMSR ENGINE (1987)"
              caption="Software dynamically opens and closes fare classes every minute — turning identical seats into separate price tiers."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_01_apron_hub.mp4"
          playbackRate={0.92}
          mode="fullbleed"
          kicker="ALGORITHMIC SCIENCE · HOLDING SEATS FOR LATE HIGH-FARE BUYERS"
          badgeText="EMSR YIELD MATH"
          badgeSub="Littlewood's 1972 rule and MIT's multi-class EMSR software turned seat pricing into live probability math."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/thermal_receipt_cutout.png"
            label="1972 → 1987 EMSR"
            sublabel="Nested fare buckets!"
            position="top-right"
            stickerSize={188}
            startFrame={10}
            durationFrames={136}
            seed={3071}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_crandall_dinamo_win (1358..2075) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3072}>
              <SafeKicker label="1985 BREAKTHROUGH · AMERICAN AIRLINES DINAMO vs. PEOPLE EXPRESS" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="SMITH, LEIMKUHLER & DARROW (1992) · INTERFACES 22(1): 8–31"
                filingMeta="AMERICAN AIRLINES DINAMO YIELD MANAGEMENT AUDIT (1985 LAUNCH · 1989–91 LIFT)"
                excerptLines={[
                  {
                    text: "In 1985, CEO Robert Crandall launched American's DINAMO yield engine alongside Ultimate Super Saver fares to undercut People Express selectively.",
                    highlightPhrase: "DINAMO yield engine alongside Ultimate Super Saver",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Peer-reviewed operations analysts verified DINAMO generated $1.4 billion in incremental revenue over three years — exceeding $500 million annually.",
                    highlightPhrase: "$1.4 billion in incremental revenue over three years",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Matched budget fares on spare seats — kept full hub fares!"
                x={140}
                y={192}
                width={1540}
                startFrame={-8}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "1985 LAUNCH", value: "AA DINAMO + SUPER SAVER" },
                  { label: "3-YEAR LIFT", value: "$1.4 BILLION ADDED", accent: true },
                  { label: "ANNUAL IMPACT", value: "$500M+ PER YEAR", accent: true },
                ]}
                bottom={68}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3073}>
            <SafeKicker label="THE $1.4 BILLION WEAPON · SURGICAL DISCOUNTS BEAT BLANKET CUTS" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 232,
                width: 1744,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 40,
              }}
            >
              <SplitFlapCounterNBE
                label="PEER-REVIEWED AA DINAMO REVENUE LIFT (1989–1991)"
                fromValue="1985 DINAMO"
                toValue="+$1.4B IN 3 YRS"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={860}
                fontSize={72}
              />
              <HeroMetricCard
                tag="ANNUALIZED LIFT"
                sub="Verified in Interfaces (1992)!"
                accent="light"
                width={500}
              >
                <RedPenWrap mode="circle" padY={10} startFrame={14}>
                  $500M+/YR
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/rubber_stamp_cutout.png"
              items={[
                { label: "ARCHITECT", value: "CEO ROBERT CRANDALL" },
                { label: "TARGET RIVAL", value: "PEOPLE EXPRESS" },
                { label: "OUTCOME (1987)", value: "PEOPLE EXPRESS COLLAPSED", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3074}>
            <SafeKicker label="HOW DINAMO BROKE PEOPLE EXPRESS · SELECTIVE PRICE FENCES" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="AMERICAN AIRLINES · 1985 DINAMO"
              leftValue={1.4}
              leftPrefix="$"
              leftSuffix="B"
              leftDecimals={1}
              leftSub="Matched People Express ONLY on spare Super Saver seats while keeping high fares for urgent business flyers"
              unitCount={30}
              unitShape="coin"
              rightEyebrow="PEOPLE EXPRESS · FLAT BUDGET"
              rightStat="1987"
              rightSub="With flat low fares and zero yield engine, upstart rival People Express collapsed soon after!"
              rightCutoutSrc="media/nbe/airplane_card_cutout.png"
              startFrame={-8}
              slamFrame={12}
              x={88}
              y={184}
              width={1744}
              height={620}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "AMERICAN STRATEGY", value: "SURGICAL SEAT BUCKETS" },
                { label: "RIVAL FATE", value: "COLLAPSED IN 1987", accent: true },
                { label: "VERIFIED GAIN", value: "$1.4B OVER 3 YEARS", accent: true },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3075}>
            <SafeKicker label="AUDITED PAYOFF · SMITH, LEIMKUHLER & DARROW (1992)" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              x={640}
              y={208}
              cutoutWidth={560}
              rotationDeg={-3}
              callouts={[
                {
                  fromX: 430,
                  fromY: 710,
                  toX: 706,
                  toY: 472,
                  label: "$1.4B IN 3 YEARS",
                  noteX: 112,
                  noteY: 718,
                  curveOffset: -42,
                  startFrame: 4,
                },
                {
                  fromX: 1388,
                  fromY: 710,
                  toX: 1168,
                  toY: 476,
                  label: "$500M+ PER YEAR",
                  noteX: 1376,
                  noteY: 718,
                  curveOffset: 42,
                  startFrame: 12,
                },
              ]}
              startFrame={-10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "JOURNAL", value: "INTERFACES (1992)" },
                { label: "3-YEAR AUDIT", value: "$1.4B REVENUE LIFT", accent: true },
                { label: "TODAY'S LEGACY", value: "INVISIBLE PRICE FENCES", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3076}>
            <SafeKicker label="THE LEGACY TODAY · INVISIBLE PRICE FENCES INSIDE EVERY CABIN" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard
                tag="SAME ROW · SAME AIR"
                sub="Identical pretzels & legroom!"
                accent="light"
                width={510}
              >
                1 CABIN
              </HeroMetricCard>
              <HeroMetricCard
                tag="DINAMO DESCENDANTS"
                sub="Real-time seat bucket fencing!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  LIVE CODE
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="PRICE SPREAD"
                sub="Hub toll vs. contested fare!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  $400 / $150
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep30/cutouts/boarding_pass_cutout.png"
              tag="INVISIBLE CABIN PARTITIONS"
              caption="Yield software separates urgent hub travelers from flexible connecting buyers sitting elbow-to-elbow."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/airplane_card_cutout.png"
              tag="NEXT: WATCH BOTH FARES IN 3D"
              caption="Step above a bright fortress hub runway to watch how those two ticket stacks diverge side by side."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[5].startFrame} durationInFrames={S4[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_04_jet_apron.mp4"
          playbackRate={0.92}
          mode="fullbleed"
          kicker="INVISIBLE PRICE FENCES · DINAMO'S CODE STILL RULES EVERY CABIN"
          badgeText="$1.4B SOFTWARE LIFT"
          badgeSub="American's 1985 DINAMO system generated $1.4B in 3 years — and its descendants build cabin price fences today."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="AA DINAMO VERIFIED LIFT"
            unitLabel="INTERFACES 1992"
            bars={[
              { label: "3-Yr Added Rev", value: 1400, displayValue: "$1.4B", isRed: true },
              { label: "Annual Run-Rate", value: 500, displayValue: "$500M+" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-8}
            durationFrames={144}
          />
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
