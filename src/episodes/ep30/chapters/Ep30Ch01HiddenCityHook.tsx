import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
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

const CH01 = getEp30Chapter("ch01");
const B1 = getBeat(CH01, "b01_charlotte_fare_paradox"); // 0..543 (543f)
const B2 = getBeat(CH01, "b02_gate_cancellation"); // 543..962 (419f)
const B3 = getBeat(CH01, "b03_hidden_city_scale"); // 962..1476 (514f)
const B4 = getBeat(CH01, "b04_pricing_puzzle"); // 1476..1942 (466f)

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

const S1 = sliceWithBroll(B1, 152, true, 135); // [152 (broll_01), 131, 130, 130]
const S2 = sliceWithBroll(B2, 145, false, 138); // [137, 137, 145 (broll_03)]
const S3 = sliceWithBroll(B3, 145, false, 125); // [123, 123, 123, 145 (broll_02)]
const S4 = sliceWithBroll(B4, 155, false, 110); // [104, 104, 103, 155 (broll_04)]

/**
 * 4 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch02:
 * S1[0](152, broll_01_apron_hub) + S2[2](145, broll_03_terminal_walk)
 * + S3[3](145, broll_02_wing_clouds) + S4[3](155, broll_04_jet_apron)
 * = 597f (30.7% of 1942f).
 */
export const brollDurationFrames = 597;

/** Opening Archetype: LiveWarehouseReceiptHook — side-by-side GNV->CLT $400+ vs GNV->CLT->NYC $150 receipt over apron footage. */
const LiveAirportReceiptHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const panelP = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 14, stiffness: 210, mass: 0.78 } });

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 30, pointerEvents: "none" }}>
      <ThermalReceipt
        header="AMERICAN AIRLINES · JUL 2023"
        subHeader="CBS NEWS VERIFIED ITINERARY · GAINESVILLE (GNV)"
        items={[
          { label: "GNV → CLT (Nonstop)", price: "$400+", sublabel: "Stops inside AA Charlotte hub" },
          { label: "GNV → CLT → NYC", price: "$150", sublabel: "Same first jet + extra leg north" },
          { label: "HIDDEN-CITY GAP", price: "-$250+", sublabel: "Over 50% cheaper to fly farther!" },
        ]}
        footer="MORE JET FUEL · SECOND CREW · HALF THE PRICE"
        circleIndex={1}
        circleStartFrame={10}
        x={88}
        y={184}
        width={640}
        rotationDeg={-1.4}
        printStartFrame={-18}
        framesPerLine={4}
      />

      <div
        style={{
          position: "absolute",
          right: 88,
          top: 196,
          width: 560,
          backgroundColor: "rgba(17,17,17,0.95)",
          border: `4px solid ${NBE_COLORS.red}`,
          padding: "24px 28px",
          boxShadow: "0 26px 52px rgba(17,17,17,0.46)",
          transform: `translateY(${((1 - panelP) * 26).toFixed(1)}px) rotate(0.6deg)`,
          opacity: Math.min(1, panelP * 1.6),
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: 1.8,
            color: NBE_SURFACES.ink.accentText,
            marginBottom: 10,
          }}
        >
          THE CHARLOTTE FARE PARADOX
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.condensed,
            fontSize: 74,
            fontWeight: 700,
            color: "#FFFFFF",
            lineHeight: 0.94,
            marginBottom: 12,
          }}
        >
          $400+ vs. $150
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.hand,
            fontSize: 34,
            fontWeight: 700,
            color: "#FAFAF7",
            lineHeight: 1.06,
          }}
        >
          Fly farther past Charlotte to New York — cut your ticket by over half!
        </div>
      </div>
    </div>
  );
};

export const Ep30Ch01HiddenCityHook: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_charlotte_fare_paradox (0..543) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_01_apron_hub.mp4"
          playbackRate={0.94}
          mode="fullbleed"
          kicker="EVERYDAY PARADOX · WHY FLYING FARTHER COSTS $200+ LESS"
          brightness={1.04}
        >
          <LiveAirportReceiptHook />
          <BrollStickerPopupNBE
            stickerSrc="media/ep30/cutouts/boarding_pass_cutout.png"
            label="SAME FIRST JET"
            sublabel="Over $250 cheaper!"
            position="bottom-right"
            stickerSize={188}
            startFrame={16}
            durationFrames={124}
            seed={3001}
          />
          <ContrastPenTag
            text="Booking past Charlotte to New York cut his airfare by more than half!"
            left={88}
            bottom={80}
            fontSize={36}
            startFrame={12}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3002}>
            <SafeKicker label="THE JULY 2023 CBS NEWS CASE · GAINESVILLE, FLORIDA (GNV)" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="NONSTOP TO CHARLOTTE · GNV → CLT"
              leftValue={400}
              leftPrefix="$"
              leftSuffix="+"
              leftDecimals={0}
              leftSub="Full-price nonstop replacement demanded inside American's Charlotte fortress hub"
              unitCount={40}
              unitShape="ticket"
              rightEyebrow="CONNECTING PAST HUB · GNV → CLT → NYC"
              rightStat="$150"
              rightSub="Same first plane from Gainesville to Charlotte — plus a second flight north to New York!"
              rightCutoutSrc="media/ep30/cutouts/boarding_pass_cutout.png"
              startFrame={-8}
              slamFrame={12}
              x={88}
              y={182}
              width={1744}
              height={630}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/airplane_card_cutout.png"
              items={[
                { label: "DEPARTURE CITY", value: "GAINESVILLE, FL (GNV)" },
                { label: "NONSTOP TO CLT", value: "$400+ HUB FARE" },
                { label: "PAST CLT TO NYC", value: "$150 (-$250+ GAP)", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3003}>
            <SafeKicker label="THE INVERSION ON PAPER · SAME SEAT, BACKWARD PRICE" tone="red" />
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
                tag="SHORTER RIDE · GNV → CLT"
                sub="1 leg · stops at AA hub!"
                accent="light"
                width={510}
              >
                $400+
              </HeroMetricCard>
              <HeroMetricCard
                tag="LONGER RIDE · GNV → NYC"
                sub="2 legs · flies past Charlotte!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  $150
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="AIRFARE DISCOUNT"
                sub="Cut by more than half!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  -$250+
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep30/cutouts/boarding_pass_cutout.png"
              tag="DOCUMENTED BY CBS NEWS · JULY 2023"
              caption="A teenager departing Gainesville booked a $150 New York itinerary instead of paying $400+ to stop in Charlotte."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="NOT A ONE-OFF GLITCH"
              caption="Both itineraries shared the exact same morning departure gate, aircraft cabin, and seat out of Florida."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3004}>
            <SafeKicker label="THE LAYOVER PLAN · HE NEVER WANTED NEW YORK" tone="ink" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep30/cutouts/luggage_tag_cutout.png"
              x={680}
              y={216}
              cutoutWidth={480}
              rotationDeg={-3}
              callouts={[
                {
                  fromX: 430,
                  fromY: 710,
                  toX: 730,
                  toY: 472,
                  label: "FAMILY NEAR CLT",
                  noteX: 112,
                  noteY: 718,
                  curveOffset: -42,
                  startFrame: 4,
                },
                {
                  fromX: 1380,
                  fromY: 710,
                  toX: 1140,
                  toY: 478,
                  label: "SKIP LEG 2 TO NYC",
                  noteX: 1368,
                  noteY: 718,
                  curveOffset: 42,
                  startFrame: 12,
                },
              ]}
              startFrame={-10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep30/cutouts/boarding_pass_cutout.png"
              items={[
                { label: "ACTUAL DESTINATION", value: "CHARLOTTE, NC" },
                { label: "BOOKED ENDPOINT", value: "NEW YORK CITY" },
                { label: "PLANNED MOVE", value: "WALK OUT AT LAYOVER", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_gate_cancellation (543..962) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3005}>
              <SafeKicker label="GATE ENFORCEMENT · CBS NEWS REPORT (JULY 2023)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="CBS NEWS · AIRLINE HIDDEN-CITY ENFORCEMENT CASE (JUL 2023)"
                filingMeta="GAINESVILLE REGIONAL AIRPORT (GNV) · AMERICAN AIRLINES GATE DESK"
                excerptLines={[
                  {
                    text: "Gate agents spotted his North Carolina ID on a New York itinerary, canceled the $150 ticket, and forced a $400+ nonstop replacement.",
                    highlightPhrase: "canceled the $150 ticket, and forced a $400+ nonstop",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Following the gate confrontation, American Airlines barred the passenger from flying with the carrier under a three-year ban.",
                    highlightPhrase: "three-year ban",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Spotted NC ID → ticket voided at the gate!"
                x={140}
                y={192}
                width={1540}
                startFrame={-8}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/rubber_stamp_cutout.png"
                items={[
                  { label: "GATE TRIGGER", value: "NORTH CAROLINA ID" },
                  { label: "REPLACEMENT COST", value: "$400+ NONSTOP FARE", accent: true },
                  { label: "CARRIER PENALTY", value: "3-YEAR FLYING BAN", accent: true },
                ]}
                bottom={68}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3006}>
            <SafeKicker label="ZERO TOLERANCE AT THE GATE · WHY DEFEND A $250 GAP SO HARD?" tone="ink" />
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
                tag="STEP 1 · GATE CHECK"
                sub="North Carolina ID flagged!"
                accent="light"
                width={510}
              >
                FLAGGED
              </HeroMetricCard>
              <HeroMetricCard
                tag="STEP 2 · TICKET VOIDED"
                sub="Forced $400+ direct fare!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="x-strike" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  $150 VOID
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="STEP 3 · SANCTION"
                sub="Barred from American!"
                accent="light"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} startFrame={12}>
                  3-YR BAN
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/rubber_stamp_cutout.png"
              tag="CONTRACT OF CARRIAGE ENFORCEMENT"
              caption="Carriers guard their hub price fences aggressively — canceling itineraries on suspicion before boarding."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep30/cutouts/boarding_pass_cutout.png"
              tag="BILLIONS AT STAKE"
              caption="Why police a single teenager's $150 ticket? Because hidden-city gaps threaten hub-network profitability."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_03_terminal_walk.mp4"
          playbackRate={0.94}
          mode="fullbleed"
          kicker="TERMINAL CHECKPOINT · WALKING OUT MID-ITINERARY BREAKS THE FENCE"
          badgeText="3-YEAR AIRLINE BAN"
          badgeSub="Agents spotted his North Carolina ID, voided the $150 booking, and forced a $400+ nonstop ticket."
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/rubber_stamp_cutout.png"
            label="TICKET CANCELED"
            sublabel="Forced $400+ rebuy!"
            position="top-right"
            stickerSize={188}
            startFrame={10}
            durationFrames={124}
            seed={3007}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_hidden_city_scale (962..1476) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3008}>
              <SafeKicker label="EMPIRICAL SCALE · GAGGERO & LUTTMANN (2023) · 473,562 FARES" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 184 }}>
                <EditorialBarChart
                  title="LEGACY CARRIERS SHOW *6× MORE* HIDDEN-CITY INVERSIONS"
                  subtitle="Share of U.S. domestic itineraries cheaper when booking a farther destination (Gaggero & Luttmann 2023, N = 473,562)"
                  rows={[
                    {
                      label: "Legacy Hub Carriers",
                      value: 23.8,
                      displayValue: "23.8%",
                      isRed: true,
                      note: "Nearly 1 in 4 routes",
                    },
                    {
                      label: "All U.S. Itineraries",
                      value: 15.4,
                      displayValue: "15.4%",
                      note: "473,562 Q4 fares",
                    },
                    {
                      label: "Budget LCC Carriers",
                      value: 3.8,
                      displayValue: "3.8%",
                      note: "Point-to-point model",
                    },
                  ]}
                  maxValue={28}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={600}
                  startFrame={-10}
                  rowStaggerFrames={5}
                  barDurationFrames={14}
                  seed={3008}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/airplane_card_cutout.png"
                items={[
                  { label: "SAMPLE TRACKED", value: "473,562 AIRFARES" },
                  { label: "LEGACY CARRIERS", value: "23.8% INVERTED", accent: true },
                  { label: "BUDGET CARRIERS", value: "3.8% INVERTED" },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3009}>
            <SafeKicker label="THE LEGACY vs. BUDGET DIVIDE · WHY POINT-TO-POINT RARELY INVERTS" tone="red" />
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
                tag="DATASET AUDITED"
                sub="Transportation Research Part E"
                accent="light"
                width={510}
              >
                473,562
              </HeroMetricCard>
              <HeroMetricCard
                tag="LEGACY HUB AIRLINES"
                sub="Nearly 1 in 4 itineraries!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  23.8%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="LOW-COST CARRIERS"
                sub="Under 4% inverted!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  3.8%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep30/cutouts/boarding_pass_cutout.png"
              tag="LEGACY HUB-AND-SPOKE NETWORKS"
              caption="American, Delta, and United price routes around fortress hubs — producing hidden-city gaps on 23.8% of itineraries."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep30/cutouts/luggage_tag_cutout.png"
              tag="POINT-TO-POINT BUDGET CARRIERS"
              caption="Without fortress hub monopolies to protect, low-cost carriers show inverted pricing just 3.8% of the time."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3010}>
            <SafeKicker label="FEDERAL CONFIRMATION · U.S. GAO-01-831 AUDIT" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="GAGGERO & LUTTMANN (2023) · TRANSPORTATION RESEARCH PART E"
              filingMeta="PEER-REVIEWED EMPIRICAL PANEL (473,562 FARES) + U.S. GAO-01-831"
              excerptLines={[
                {
                  text: "Hidden-city pricing appeared in 23.8% of legacy hub itineraries and 15.4% of all surveyed tickets — far from a rare glitch.",
                  highlightPhrase: "23.8% of legacy hub itineraries",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Earlier federal GAO-01-831 auditors independently documented inverted hidden-city fares across roughly 17% of U.S. markets.",
                  highlightPhrase: "roughly 17% of U.S. markets",
                  highlightColor: "red",
                  highlightFrame: 14,
                },
              ]}
              marginNote="Two decades apart — the exact same structural pattern!"
              x={140}
              y={192}
              width={1540}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "2001 GAO AUDIT", value: "~17% OF MARKETS" },
                { label: "2023 PANEL STUDY", value: "23.8% LEGACY ROUTES", accent: true },
                { label: "STRUCTURAL CAUSE", value: "HUB NETWORK DESIGN", accent: true },
              ]}
              bottom={68}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_02_wing_clouds.mp4"
          playbackRate={0.94}
          mode="fullbleed"
          kicker="SYSTEMATIC ARCHITECTURE · NEARLY 1 IN 4 LEGACY ROUTES"
          badgeText="23.8% LEGACY RATE"
          badgeSub="Hidden-city pricing isn't an error — legacy hub carriers show it 6× more often than budget airlines."
          brightness={1.12}
        >
          <BrollFloatingStatChartNBE
            title="HIDDEN-CITY FREQUENCY"
            unitLabel="N = 473,562"
            bars={[
              { label: "Legacy Carriers", value: 23.8, displayValue: "23.8%", isRed: true },
              { label: "All U.S. Routes", value: 15.4, displayValue: "15.4%" },
              { label: "Budget (LCC)", value: 3.8, displayValue: "3.8%" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-8}
            durationFrames={136}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_pricing_puzzle (1476..1942) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3011}>
              <SafeKicker label="THE PHYSICAL PARADOX · MORE FUEL, SECOND CREW, LOWER PRICE" tone="red" />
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
                    fromY: 706,
                    toX: 696,
                    toY: 486,
                    label: "EXTRA JET FUEL",
                    noteX: 112,
                    noteY: 716,
                    curveOffset: -42,
                    startFrame: 4,
                  },
                  {
                    fromX: 1410,
                    fromY: 706,
                    toX: 1210,
                    toY: 486,
                    label: "$250+ GAP",
                    noteX: 1396,
                    noteY: 716,
                    curveOffset: 42,
                    startFrame: 12,
                  },
                ]}
                startFrame={-10}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "EXTRA FLIGHT LEG", value: "MORE FUEL & CREW" },
                  { label: "TICKET PRICE", value: "OVER $200 CHEAPER", accent: true },
                  { label: "REAL EXPLANATION", value: "MODERN AIRFARE DESIGN", accent: true },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3012}>
            <SafeKicker label="NOT A SOFTWARE MISTAKE · INTENTIONAL ECONOMIC ARCHITECTURE" tone="red" />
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
                tag="PHYSICAL REALITY"
                sub="Burns extra jet fuel & crew!"
                accent="light"
                width={510}
              >
                +1 FLIGHT
              </HeroMetricCard>
              <HeroMetricCard
                tag="WHAT IT IS NOT"
                sub="Deliberate revenue math!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="x-strike" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                  NO GLITCH
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="PRICE RESULT"
                sub="Cheaper than stopping early!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  -$200+
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/airplane_card_cutout.png"
              tag="THREE STRUCTURAL PILLARS"
              caption="1978 deregulation created fortress hubs — then yield algorithms split every cabin into separate price tiers."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep30/cutouts/boarding_pass_cutout.png"
              tag="DELIBERATE REVENUE MATH"
              caption="Every time a longer flight costs $200+ less, you're watching competition win the full route while monopoly holds the hub."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3013}>
            <SafeKicker label="THE THESIS · THREE FORCES BEHIND EVERY INVERTED TICKET" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 196,
                width: 1120,
                backgroundColor: NBE_COLORS.receipt,
                border: `3.5px solid ${NBE_COLORS.ink}`,
                borderTop: `12px solid ${NBE_COLORS.red}`,
                padding: "32px 38px",
                boxShadow: "0 20px 42px rgba(17,17,17,0.14)",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: 1.6,
                  color: NBE_COLORS.red,
                  marginBottom: 12,
                }}
              >
                NOT BORING ECONOMICS · EP30 INVESTIGATION
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 54,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 1.06,
                  marginBottom: 18,
                }}
              >
                Why does flying farther cost over $200 less than stopping halfway?
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.body,
                  fontSize: 25,
                  fontWeight: 500,
                  color: NBE_COLORS.inkSoft,
                  lineHeight: 1.38,
                }}
              >
                To crack the paradox, rewind to October 1978 — when Congress tore up federal distance pricing and handed airlines the keys to build fortress hubs.
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: 18,
                  marginTop: 26,
                  paddingTop: 20,
                  borderTop: `2px solid ${NBE_COLORS.ink}`,
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.red }}>FORCE 01</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 30, fontWeight: 900, color: NBE_COLORS.ink }}>1978 HUB FUNNELS</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.red }}>FORCE 02</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 30, fontWeight: 900, color: NBE_COLORS.ink }}>~89% FORTRESS SHARE</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.red }}>FORCE 03</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 30, fontWeight: 900, color: NBE_COLORS.ink }}>YIELD PRICE FENCES</div>
                </div>
              </div>
            </div>
            <Img
              src={staticFile("media/nbe/airplane_card_cutout.png")}
              style={{
                position: "absolute",
                right: 110,
                top: 230,
                width: 470,
                height: "auto",
                transform: "rotate(4deg)",
                filter: "drop-shadow(0 22px 30px rgba(17,17,17,0.24))",
              }}
            />
            <SourceBadge
              tag="VERIFIED DOSSIER"
              text="CBS News (2023) · Gaggero & Luttmann (2023) · U.S. GAO-01-831"
              right={88}
              bottom={192}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep30/cutouts/boarding_pass_cutout.png"
              items={[
                { label: "NEXT CHAPTER", value: "1978 DEREGULATION ACT" },
                { label: "CORE DRIVER", value: "HUB-AND-SPOKE FUNNELS", accent: true },
                { label: "END RESULT", value: "FORTRESS HUB PRICING", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_04_jet_apron.mp4"
          playbackRate={0.94}
          mode="fullbleed"
          kicker="HIDDEN ARCHITECTURE · MODERN AIRFARE PRICING EXPLAINED"
          badgeText="NOT A GLITCH"
          badgeSub="Flying farther burns extra fuel and fills another seat — yet costs over $200 less by design."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={580}
            y={220}
            width={760}
            height={320}
            label="INTENTIONAL ARCHITECTURE · REWIND TO 1978"
            startFrame={10}
            durationFrames={136}
            seed={3014}
          />
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
