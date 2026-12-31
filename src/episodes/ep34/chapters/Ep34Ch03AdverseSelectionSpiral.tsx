import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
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
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { FlatFeeAdverseSelectionBoard } from "../../../components/nbe/FlatFeeAdverseSelectionBoard";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp34Chapter,
} from "./chapterHelpers";

const CH03 = getEp34Chapter("ch03");
const B1 = getBeat(CH03, "b01_light_vs_heavy_pool"); // 0..658 (658f)
const B2 = getBeat(CH03, "b02_price_hike_exit"); // 658..1122 (464f)
const B3 = getBeat(CH03, "b03_death_spiral_loop"); // 1122..1708 (586f)

const S1 = [
  { id: "b01_broll_diners", startFrame: 0, durationFrames: 166 },
  { id: "b01_qje_evidence", startFrame: 166, durationFrames: 136 },
  { id: "b01_pool_split", startFrame: 302, durationFrames: 146 },
  { id: "b01_hero_board_cream", startFrame: 448, durationFrames: B1.durationFrames - 448 }, // 210f -> covers f512!
];

const S2 = [
  { id: "b02_broll_guests", startFrame: 0, durationFrames: 164 },
  { id: "b02_exit_flow", startFrame: 164, durationFrames: 160 },
  { id: "b02_tongs_callout", startFrame: 324, durationFrames: B2.durationFrames - 324 }, // 140f
];

const S3 = [
  { id: "b03_broll_spread", startFrame: 0, durationFrames: 166 },
  { id: "b03_spiral_loop_flow", startFrame: 166, durationFrames: 124 },
  { id: "b03_hero_board_ink", startFrame: 290, durationFrames: 184 }, // 1412..1596 -> covers f1503!
  { id: "b03_spiral_verdict", startFrame: 474, durationFrames: B3.durationFrames - 474 }, // 112f
];

/**
 * 3 unique daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch02/Ch04:
 * S1[0](166, broll_06) + S2[0](164, broll_07) + S3[0](166, broll_01)
 * = 496f (29.0% of 1708f).
 */
export const brollDurationFrames = 496;

export const Ep34Ch03AdverseSelectionSpiral: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 12, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[3].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 12, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_light_vs_heavy_pool (0..658) — HERO INNOVATION BET ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep34/broll/broll_06.mp4"
          playbackRate={0.88}
          mode="fullbleed"
          kicker="ROTHSCHILD & STIGLITZ (1976) · BUFFETS LIVE INSIDE THIS EQUATION"
          badgeText="THE SUBSIDY POOL"
          badgeSub="Modest salad-and-chicken diners quietly fund carving-station plates."
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/chicken_cutout.png"
            label="LIGHT FUNDS HEAVY"
            sublabel="1976 QJE flat-fee rule!"
            position="top-right"
            stickerSize={192}
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
            seed={3430}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3432}>
            <SafeKicker label="FORMAL THEORY · WHY FLAT-FEE POOLS UNRAVEL" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="ROTHSCHILD & STIGLITZ (1976) QJE · NAHATA, OSTASZEWSKI & SAHOO (1999)"
              filingMeta="DOI: 10.2307/1885326 (QJE 90:4) · DOI: 10.1086/209611 (J. BUSINESS 72:2)"
              excerptLines={[
                {
                  text: "Rothschild & Stiglitz (1976): raising a uniform flat price expels low-cost users first, pushing pool average cost straight up.",
                  highlightPhrase: "expels low-cost users first, pushing pool average cost straight up",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Nahata et al. (1999): all-you-can-eat beats per-item pricing only while transaction savings cover excess food and heavy skew stays bounded.",
                  highlightPhrase: "heavy skew stays bounded",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Losing light diners breaks the equation!"
              x={140}
              y={176}
              width={1540}
              startFrame={-10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep34/buffet_plate_cutout.png"
              items={[
                { label: "LIGHT EATER", value: "SALAD, ROLL & CHICKEN" },
                { label: "HEAVY EATER", value: "MULTIPLE BEEF & SHRIMP", accent: true },
                { label: "SOLVENCY RULE", value: "SURPLUS ≥ DEFICIT", accent: true },
              ]}
              bottom={104}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3433}>
            <SafeKicker label="THE $12 EQUILIBRIUM · HOW AFFORDABLE TICKETS HELD THE ROOM" tone="ink" />
            <MarkerSplitBar
              title="AFFORDABLE ROOM MIX: *LIGHT SURPLUS* COVERS HEAVY PLATES"
              subtitle="As long as modest diners outnumber carving-station regulars, an affordable flat ticket balances the kitchen ledger"
              segments={[
                { label: "Light & Modest Diners (+Surplus)", value: 68, displayValue: "LIGHT (+SURPLUS)" },
                { label: "Heavy Regulars (-Deficit)", value: 32, displayValue: "HEAVY (-DEFICIT)", isRed: true },
              ]}
              surface="cream"
              x={88}
              y={212}
              width={1744}
              height={390}
              startFrame={-12}
              seed={3433}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/chicken_cutout.png"
              items={[
                { label: "AT $12 TICKET", value: "LIGHT DINERS STAY IN" },
                { label: "INTERNAL SUBSIDY", value: "MODEST COVERS HEAVY" },
                { label: "SHOCK TEST", value: "WHAT IF PRICE JUMPS?", accent: true },
              ]}
              bottom={104}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3431}>
              <SafeKicker label="HERO FORENSIC BOARD · FLAT-FEE CROSS-SUBSIDY UNRAVELING" tone="red" />
              <SourceBadge
                tag="QJE 90(4) · 1976"
                text="Rothschild & Stiglitz (1976) · Nahata, Ostaszewski & Sahoo (1999)"
                right={88}
                top={112}
              />
              <div style={{ position: "absolute", left: 88, top: 184 }}>
                <FlatFeeAdverseSelectionBoard
                  width={1744}
                  startFrame={-12}
                  stampFrame={10}
                  headline="One Flat Ticket. *Light Diners Fund the Heavy Plates.*"
                  stampLabel="FRAGILE BALANCE"
                  stampSub="NEEDS LIGHT SURPLUS"
                  cutoutSrc="media/ep34/buffet_plate_cutout.png"
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_price_hike_exit (658..1122) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep34/broll/broll_07.mp4"
            playbackRate={0.88}
            mode="fullbleed"
            kicker="THE PRICE-HIKE FILTER · WHO WALKS AWAY FIRST AT $19?"
            badgeText="WHO WALKS OUT FIRST?"
            badgeSub="Heavy diners still beat the house at $19 — light eaters leave."
            brightness={1.14}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/burger_cutout.png"
              label="LIGHT EATERS QUIT"
              sublabel="Regular grill costs less!"
              position="top-right"
              stickerSize={192}
              startFrame={-6}
              durationFrames={S2[0].durationFrames + 24}
              seed={3434}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3435}>
            <SafeKicker label="ADVERSE-SELECTION FILTER · WHY MODEST DINERS EXIT FIRST" tone="red" />
            <MarkerFlowDiagram
              title="HIKE THE DOOR FEE: *WHO QUITS* THE ROOM FIRST?"
              subtitle="When management raises a flat buffet ticket toward $19+, the exact customers the kitchen needs walk out"
              layout="horizontal"
              surface="cream"
              nodes={[
                { id: "p1", label: "COSTS SPIKE", sub: "Meat & labor jump" },
                { id: "p2", label: "HIKE TO $19+", sub: "Flat fee raised" },
                { id: "p3", label: "LIGHT EXIT", sub: "Pick normal grill", isRed: true },
                { id: "p4", label: "HEAVY STAY", sub: "Still beat house", isRed: true },
              ]}
              edges={[
                { from: "p1", to: "p2", label: "Reprice" },
                { from: "p2", to: "p3", label: "Too Steep", isRed: true },
                { from: "p3", to: "p4", label: "Pool Skews", isRed: true },
              ]}
              x={88}
              y={176}
              width={1744}
              height={450}
              startFrame={-12}
              seed={3435}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 656,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
              }}
            >
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `2px solid ${NBE_COLORS.ink}`,
                  borderLeft: `6px solid ${NBE_COLORS.ink}`,
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.2 }}>
                  LIGHT EATERS (SURPLUS FUNDERS)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.ink, marginTop: 6, lineHeight: 1.28 }}>
                  Glance at the $19+ menu board, realize a regular grill costs less, and quit first.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `2px solid ${NBE_COLORS.red}`,
                  borderLeft: `6px solid ${NBE_COLORS.red}`,
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.2 }}>
                  HEAVY EATERS (HIGH FOOD COST)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.ink, marginTop: 6, lineHeight: 1.28 }}>
                  Still beat the house across multiple plates at $19 — so they keep coming back hungry.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/burger_cutout.png"
              items={[
                { label: "FIRST TO LEAVE", value: "LIGHT SURPLUS DINERS", accent: true },
                { label: "LAST TO LEAVE", value: "HEAVY REGULARS", accent: true },
                { label: "KITCHEN EFFECT", value: "AVG PLATE COST JUMPS" },
              ]}
              bottom={104}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3436}>
              <SafeKicker label="THE SELECTION TRAP · EVERY HIKE FILTERS OUT THE WRONG GUEST" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep34/serving_tongs_cutout.png"
                x={690}
                y={216}
                cutoutWidth={480}
                rotationDeg={-3}
                startFrame={-10}
                callouts={[
                  {
                    fromX: 520,
                    fromY: 344,
                    toX: 730,
                    toY: 382,
                    label: "$19+ DOOR FEE",
                    noteX: 112,
                    noteY: 256,
                    curveOffset: -26,
                    startFrame: -6,
                  },
                  {
                    fromX: 1280,
                    fromY: 312,
                    toX: 1120,
                    toY: 368,
                    label: "LIGHT QUITS 1ST",
                    noteX: 1296,
                    noteY: 236,
                    curveOffset: 26,
                    startFrame: -2,
                  },
                  {
                    fromX: 1280,
                    fromY: 548,
                    toX: 1120,
                    toY: 506,
                    label: "HEAVY STAYS IN",
                    noteX: 1296,
                    noteY: 498,
                    curveOffset: -24,
                    startFrame: 2,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "MANAGEMENT GOAL", value: "PLUG MARGIN LEAK" },
                  { label: "ACTUAL OUTCOME", value: "SURPLUS WALKED OUT", accent: true },
                  { label: "REMAINING POOL", value: "HEAVIER & HUNGRIER", accent: true },
                ]}
                bottom={104}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_death_spiral_loop (1122..1708) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep34/broll/broll_01.mp4"
          playbackRate={0.88}
          mode="fullbleed"
          kicker="THE DEATH SPIRAL · EVERY RESCUE HIKE POISONS THE DINING ROOM"
          badgeText="THE SPIRAL LOCKS IN"
          badgeSub="Every rescue hike drives out more modest diners from the pool."
          brightness={1.16}
        >
          <BrollFloatingStatChartNBE
            title="REAL BUFFET FALLOUT"
            unitLabel="VERIFIED IMPACT"
            bars={[
              { label: "Buffet Food Cost %", value: 35, displayValue: "34–35%" },
              { label: "Golden Corral Units", value: 30.4, displayValue: "-30.4%", isRed: true },
              { label: "Food Away CPI ('15–'26)", value: 56.8, displayValue: "+56.8%" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S3[0].durationFrames + 24}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3438}>
            <SafeKicker label="SELF-FEEDING LOOP · HIGHER TICKET → HUNGRIER ROOM → HIGHER COST" tone="red" />
            <MarkerFlowDiagram
              title="THE DEATH SPIRAL: *HIGHER PRICE* DRIVES HIGHER COST"
              subtitle="Each attempt to plug the leak pushes more light eaters out until the middle-class crowd disappears"
              layout="horizontal"
              surface="ink"
              nodes={[
                { id: "d1", label: "LIGHT WALK OUT", sub: "Surplus vanishes" },
                { id: "d2", label: "AVG COST JUMPS", sub: "Hungrier room left", isRed: true },
                { id: "d3", label: "RESCUE HIKE", sub: "Ticket climbs again", isRed: true },
                { id: "d4", label: "MORE EXIT", sub: "Middle class gone" },
              ]}
              edges={[
                { from: "d1", to: "d2", label: "Cost Up", isRed: true },
                { from: "d2", to: "d3", label: "Reprice", isRed: true },
                { from: "d3", to: "d4", label: "More Quit" },
              ]}
              x={88}
              y={176}
              width={1744}
              height={450}
              startFrame={-12}
              seed={3438}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 656,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2px solid rgba(250,250,247,0.28)",
                  borderLeft: "6px solid #FAFAF7",
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: "#D5D2CA", letterSpacing: 1.2 }}>
                  KITCHEN AVG COST PER GUEST
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "#FAFAF7", marginTop: 6, lineHeight: 1.28 }}>
                  Rises every time light eaters walk out — even before beef or eggs jump another cent.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2px solid ${NBE_SURFACES.ink.accentText}`,
                  borderLeft: `6px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.2 }}>
                  ENDGAME OF THE SPIRAL
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "#FAFAF7", marginTop: 6, lineHeight: 1.28 }}>
                  The middle-class family crowd disappears, leaving an unprofitable heavy-eater room.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep34/buffet_plate_cutout.png"
              items={[
                { label: "STEP 1", value: "HIKE FLAT DOOR FEE" },
                { label: "STEP 2", value: "LIGHT EATERS LEAVE", accent: true },
                { label: "STEP 3", value: "PER-GUEST COST RISES", accent: true },
              ]}
              bottom={104}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3437}>
              <SafeKicker label="DARK-SURFACE FORENSIC BOARD · THE ADVERSE-SELECTION SPIRAL" tone="red" />
              <SourceBadge
                tag="ROTHSCHILD-STIGLITZ"
                text="Each flat ticket hike lifts avg food cost per remaining guest"
                right={88}
                top={112}
                dark
              />
              <div style={{ position: "absolute", left: 88, top: 184 }}>
                <FlatFeeAdverseSelectionBoard
                  width={1744}
                  startFrame={-12}
                  stampFrame={8}
                  modelBadge="DEATH SPIRAL LOOP"
                  headline="Every Rescue Hike *Deepens the Adverse-Selection Spiral.*"
                  conduitTopLabel="NEXT RESCUE HIKE"
                  conduitCenterBadge="$19 → $22+"
                  conduitBottomLabel="POOL SOURS"
                  stampLabel="SPIRAL LOCKED"
                  stampSub="MIDDLE CLASS EXITS"
                  cutoutSrc="media/ep34/chafing_dish_cutout.png"
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3439}>
              <SafeKicker label="THE EQUATION VERDICT · WHY RESCUE HIKES BACKFIRE" tone="ink" />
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
                <HeroMetricCard tag="QJE BENCHMARK" sub="Rothschild & Stiglitz!" accent="light" width={510} startFrame={-10}>
                  1976
                </HeroMetricCard>
                <HeroMetricCard tag="FLAT DOOR JUMP" sub="Drives light diners out!" accent="ink" width={510} startFrame={-10}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    $12 → $19+
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="END RESULT" sub="Middle class vanishes!" accent="light" width={510} startFrame={-10}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                    SPIRAL
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep34/buffet_plate_cutout.png"
                tag="ADVERSE SELECTION"
                caption="Unlike a steakhouse, raising a uniform buffet ticket directly alters who sits down — souring the kitchen's cost pool."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep34/chafing_dish_cutout.png"
                tag="NEXT · THE TRIPLE SHOCK"
                caption="Then beef, eggs, and cook wages surged at once — slamming straight into the thinnest margin in dining."
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep34/serving_tongs_cutout.png"
                items={[
                  { label: "MODEL", value: "ADVERSE SELECTION" },
                  { label: "TRIGGER", value: "FLAT-FEE RESCUE HIKE", accent: true },
                  { label: "NEXT CHAPTER", value: "BEEF, EGGS & WAGES", accent: true },
                ]}
                bottom={104}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
