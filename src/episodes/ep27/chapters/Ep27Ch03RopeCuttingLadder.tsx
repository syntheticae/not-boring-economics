import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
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
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_SURFACES } from "../../../design/tokens";
import { CommonsTerritoryBoard } from "../../../components/nbe/CommonsTerritoryBoard";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp27Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp27Chapter("ch03");
const B1 = getBeat(CH03, "b01_covert_enforcement_rule"); // 0..626 (626f)
const B2 = getBeat(CH03, "b02_half_hitch_warning"); // 626..1207 (581f)
const B3 = getBeat(CH03, "b03_tangled_and_cut"); // 1207..1742 (535f)
const B4 = getBeat(CH03, "b04_ostrom_graduated_sanctions"); // 1742..2497 (755f)

const S1 = sliceSubShots(B1, 158); // [157, 157, 156, 156]
const S2 = sliceSubShots(B2, 150); // [146, 145, 145, 145]
const S3 = sliceSubShots(B3, 136); // [134, 134, 134, 133]
const S4 = sliceSubShots(B4, 152); // [151, 151, 151, 151, 151]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch02 or Ch04:
 * S1[0](157, broll_14_us_capitol) + S1[3](156, broll_15_legislature_hall)
 * + S2[0](146, broll_12_wooden_skiff) + S3[0](134, broll_11_coastal_bay)
 * + S3[3](133, broll_13_seafood_ice)
 * = 726f (29.1% of 2497f).
 */
export const brollDurationFrames = 726;

export const Ep27Ch03RopeCuttingLadder: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 22, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 14, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[4].startFrame + 8, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 12, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_covert_enforcement_rule (0..626) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_14_us_capitol.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="CHAPTER 03 · THE LEGAL TWIST MOST OUTSIDERS MISS"
          badgeText="ILLEGAL ON PAPER"
          badgeSub="Maine statutes never drew harbor turf lines — and sabotaging another fisher's gear is a state offense."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep27/lobster_trap_cutout.png"
            label="3-YR LICENSE BAN"
            sublabel="Title 12 §6434!"
            position="top-right"
            stickerSize={204}
            startFrame={8}
            durationFrames={136}
            seed={2740}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2741}>
            <SafeKicker label="MAINE REVISED STATUTES · TITLE 12, §6434" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="MAINE REVISED STATUTES · TITLE 12 MRS §6434 (GEAR TAMPERING)"
              filingMeta="MOLESTING LOBSTER GEAR · MANDATORY ADMINISTRATIVE SUSPENSION"
              excerptLines={[
                {
                  text: "Sabotaging or molesting another license holder's lobster trap, warp, or buoy is a serious Maine state offense — with zero legal harbor-turf exception.",
                  highlightPhrase: "zero legal harbor-turf exception",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Get caught tampering with rival gear by a marine patrol warden, and you trigger an automatic 3-year commercial license revocation.",
                  highlightPhrase: "automatic 3-year commercial license revocation",
                  highlightColor: "red",
                  highlightFrame: 18,
                },
              ]}
              marginNote="High legal stakes keep defense strictly covert!"
              x={140}
              y={196}
              width={1520}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_trap_cutout.png"
              items={[
                { label: "STATUTORY TURF LINES", value: "NONE WRITTEN" },
                { label: "CAUGHT TAMPERING", value: "3-YR LICENSE LOSS", accent: true },
                { label: "GANG SOLUTION", value: "COVERT ESCALATION LADDER", accent: true },
              ]}
              bottom={76}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2742}>
            <SafeKicker label="WHY INFORMAL BORDERS DIDN'T CRUMBLE OVERNIGHT" tone="red" />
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
                label="MANDATORY STATUTORY PENALTY IF CAUGHT BY WARDENS"
                fromValue="WARNING TICKET"
                toValue="3-YR LICENSE LOSS"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={860}
                fontSize={70}
              />
              <HeroMetricCard
                tag="TITLE 12 §6434"
                sub="Why crews rely on silent rope signals!"
                accent="red"
                width={500}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={14}>
                  3 YEARS
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_buoy_cutout.png"
              items={[
                { label: "STATE ENFORCEMENT", value: "MARINE PATROL WARDENS" },
                { label: "MANDATORY SUSPENSION", value: "3 FULL YEARS", accent: true },
                { label: "HARBOR WORKAROUND", value: "STEP-BY-STEP SIGNALS", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_15_legislature_hall.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="WRITTEN STATUTES vs. UNWRITTEN HARBOR CODE"
          badgeText="CAUGHT = 3 YEARS OUT"
          badgeSub="Instead of letting borders crumble, Maine harbor gangs built an unmistakable escalation ladder."
          brightness={1.06}
        />
      </Sequence>

      {/* ==================== BEAT 2: b02_half_hitch_warning (626..1207) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_12_wooden_skiff.mp4"
          playbackRate={0.94}
          mode="fullbleed"
          kicker="RUNG 01 · NOBODY STARTS A DOCK WAR ON DAY ONE"
          badgeText="CHEAP FIRST WARNINGS"
          badgeSub="Drift across an island line by mistake, and you hear a blunt warning or find your trap door unlatched."
          brightness={1.08}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={480}
            y={220}
            width={960}
            height={340}
            label="STAGE 1: VERBAL WARNING OR UNLATCHED TRAP DOOR"
            startFrame={10}
            durationFrames={124}
            seed={2743}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2744}>
              <SafeKicker label="THE BUOY SIGNAL · PEEL BACK THE FIRST TWO RUNGS" tone="red" />
              <CutoutStage
                mode="peel-reveal"
                cutoutSrc="media/ep27/lobster_trap_cutout.png"
                hiddenCutoutSrc="media/ep27/lobster_buoy_cutout.png"
                x={88}
                y={136}
                width={1744}
                height={640}
                cutoutWidth={380}
                revealFrame={16}
                startFrame={0}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep27/lobster_cutout.png"
                items={[
                  { label: "STEP 1A (MISTAKE)", value: "BLUNT VERBAL HINT" },
                  { label: "STEP 1B (TRAP CHECK)", value: "DOOR LEFT UNLATCHED", accent: true },
                  { label: "DAMAGE COST", value: "$0 · FIX QUIETLY", accent: true },
                ]}
                bottom={72}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2745}>
            <SafeKicker label="THE UNIVERSAL ROPE SIGNAL · EVERY CAPTAIN KNOWS IT" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep27/lobster_buoy_cutout.png"
              x={760}
              y={188}
              cutoutWidth={380}
              noteColor="#FAFAF7"
              arrowColor={NBE_SURFACES.ink.accentText}
              callouts={[
                {
                  fromX: 468,
                  fromY: 590,
                  toX: 764,
                  toY: 410,
                  label: "1 HALF-HITCH WARN",
                  noteX: 108,
                  noteY: 590,
                  curveOffset: -36,
                  startFrame: 4,
                },
                {
                  fromX: 1412,
                  fromY: 590,
                  toX: 1144,
                  toY: 410,
                  label: "2 KNOTS: MOVE NOW",
                  noteX: 1340,
                  noteY: 590,
                  curveOffset: 36,
                  startFrame: 12,
                },
              ]}
              startFrame={0}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_trap_cutout.png"
              items={[
                { label: "ONE HALF-HITCH", value: "KNOT ON SPINDLE" },
                { label: "TWO HALF-HITCHES", value: "FINAL ROPE NOTICE", accent: true },
                { label: "UNMISTAKABLE MESSAGE", value: "MOVE YOUR TRAPS TODAY", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2746}>
            <SafeKicker label="THE ZERO-COURT NOTICE LEDGER · ACHESON & BOWLES FIELD RECORD" tone="ink" />
            <ThermalReceipt
              header="HARBOR WARNING PROTOCOL"
              subHeader="GRADUATED ROPE SIGNALS · ZERO LAWYERS"
              items={[
                { label: "1. Honest Drift", price: "$0", sublabel: "Verbal word at the wharf" },
                { label: "2. Unlatched Trap", price: "$0", sublabel: "Door left open — catch swims out" },
                { label: "3. One Half-Hitch", price: "WARN #1", sublabel: "Tight knot around buoy spindle" },
                { label: "4. Two Half-Hitches", price: "FINAL", sublabel: "Move traps off the line today" },
              ]}
              footer="EVERY LOBSTERMAN READS TWO HALF-HITCHES INSTANTLY"
              circleIndex={3}
              circleStartFrame={16}
              x={108}
              y={188}
              width={650}
              printStartFrame={-18}
              framesPerLine={4}
            />
            <div style={{ position: "absolute", left: 836, top: 204, width: 996 }}>
              <HeroMetricCard
                tag="FINAL NON-DESTRUCTIVE SIGNAL"
                sub="Zero court filings — crystal-clear notice!"
                accent="light"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} startFrame={10}>
                  2 KNOTS
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep27/lobster_buoy_cutout.png"
              tag="SELF-POLICED SIGNALING"
              caption="Tying half-hitches around a trespasser's buoy spindle fixes honest boundary mistakes without burning goodwill."
              right={88}
              bottom={156}
              width={996}
            />
            <SourceBadge
              tag="BOWLES & BOWLES"
              text="1989 / Acheson (1988) · Documented Half-Hitch Buoy Warnings"
              right={88}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_tangled_and_cut (1207..1742) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_11_coastal_bay.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="RUNG 03 · KEEP TRESPASSING AND THE PENALTY TURNS EXPENSIVE"
          badgeText="-$150 TO -$200 PER TRAP"
          badgeSub="Rival crews tangle your trap lines together, or slice the rope clean below the buoy in heavy fog."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep27/lobster_buoy_cutout.png"
            label="-$150 TO -$200"
            sublabel="One flick sinks a trap!"
            position="top-right"
            stickerSize={200}
            startFrame={8}
            durationFrames={114}
            seed={2747}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* CommonsTerritoryBoard focused specifically on the Sanction Ladder & -$150-$200 trap loss */}
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2748}>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "44px 88px 96px 88px",
                }}
              >
                <CommonsTerritoryBoard
                  width={1744}
                  startFrame={-18}
                  stampFrame={22}
                  modelBadge="COVERT SANCTION LADDER · ZERO WHARF WITNESSES"
                  headline="TWO KNOTS AND A KNIFE: *-$150 TO -$200* PER CUT TRAP"
                  stampLabel="-$200 SUNK"
                  stampSub="HEAVY ATLANTIC FOG · SILENT WHARF"
                />
              </div>
              <ContrastPenTag
                text="Zero proof in Atlantic fog — nobody at the wharf talks to wardens!"
                left={88}
                bottom={40}
                fontSize={36}
                startFrame={32}
                tone="ink"
              />
              <SourceBadge
                tag="BOWLES & BOWLES"
                text="2026 Trap Cost: $150–$200 ($55 in 1980s–90s)"
                right={88}
                bottom={46}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2749}>
            <SafeKicker label="THE FOUR-STEP SANCTION LADDER · WARNING TO POCKETKNIFE" tone="red" />
            <MarkerFlowDiagram
              title="FROM *CHEAP HINT* TO *SUNK TRAP* IN FOUR STEPS"
              subtitle="Documented informal enforcement sequence across Maine island harbor gangs (Acheson 1988; Bowles 1989)"
              layout="horizontal"
              surface="ink"
              nodes={[
                { id: "r1", label: "01 DOOR / HINT", sub: "$0 verbal warning" },
                { id: "r2", label: "02 TWO KNOTS", sub: "Half-hitches on buoy" },
                { id: "r3", label: "03 TANGLED", sub: "Traps dumped together", isRed: true },
                { id: "r4", label: "04 CUT ROPE", sub: "-$150–$200 trap sunk", isRed: true },
              ]}
              edges={[
                { from: "r1", to: "r2", label: "Ignored" },
                { from: "r2", to: "r3", label: "Repeat", isRed: true },
                { from: "r3", to: "r4", label: "Pocketknife", isRed: true },
              ]}
              x={88}
              y={184}
              width={1744}
              height={460}
              startFrame={-24}
              seed={2749}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_trap_cutout.png"
              items={[
                { label: "1980s–90s TRAP LOSS", value: "~$55 PER TRAP" },
                { label: "2026 TRAP + WARP LOSS", value: "$150–$200 EACH", accent: true },
                { label: "WHARF SILENCE", value: "UNPROVABLE IN FOG", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_13_seafood_ice.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="ECONOMIC DETERRENCE · COMPLIANCE BEATS GEAR LOSS"
          badgeText="SILENCE AT THE WHARF"
          badgeSub="You can't prove who cut your line in Atlantic fog — because nobody at the wharf talks to wardens."
          brightness={1.1}
        />
      </Sequence>

      {/* ==================== BEAT 4: b04_ostrom_graduated_sanctions (1742..2497) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2750}>
              <SafeKicker label="THE NOBEL FRAMEWORK · ELINOR OSTROM (1990 / 2009)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="ELINOR OSTROM · GOVERNING THE COMMONS (1990) & 2009 NOBEL LECTURE"
                filingMeta="2009 NOBEL MEMORIAL PRIZE IN ECONOMICS · FIRST WOMAN IN 40 YEARS"
                excerptLines={[
                  {
                    text: "Not random vigilante chaos: Elinor Ostrom studied durable self-governed commons worldwide and distilled them into eight design principles.",
                    highlightPhrase: "eight design principles",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Design Principle #5 (Graduated Sanctions) — highlighted with Maine's lobster coast in her Nobel Lecture — pairs cheap early warnings with steep repeat penalties.",
                    highlightPhrase: "Design Principle #5 (Graduated Sanctions)",
                    highlightColor: "red",
                    highlightFrame: 18,
                  },
                ]}
                marginNote="Maine's knots & knives made the Nobel Lecture!"
                x={140}
                y={196}
                width={1520}
                startFrame={-8}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep27/lobster_cutout.png"
                items={[
                  { label: "NOBEL PRIZE YEAR", value: "2009 (W/ WILLIAMSON)" },
                  { label: "LANDMARK BOOK", value: "8 DESIGN PRINCIPLES", accent: true },
                  { label: "CORE PILLAR #5", value: "GRADUATED SANCTIONS", accent: true },
                ]}
                bottom={76}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2751}>
            <SafeKicker label="GRADUATED SANCTION CURVE · COST OF ESCALATION ($ USD)" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 184 }}>
              <StagedMarkerLineChart
                title="GRADUATED PENALTIES: *$0* HINTS TO *$200* LOSS"
                subtitle="Documented direct gear cost per violation rung — zero penalty on honest mistakes, steep loss on repeat cheaters"
                surface="ink"
                framed={false}
                width={1744}
                height={556}
                maxValue={235}
                series={[
                  {
                    name: "Direct Gear Loss per Trap ($ USD)",
                    isRed: true,
                    revealStartFrame: -18,
                    revealDurationFrames: 28,
                    points: [
                      { label: "01 Verbal/Door", value: 0, displayValue: "$0" },
                      { label: "02 Half-Hitches", value: 0, displayValue: "$0" },
                      { label: "03 Cut (1980s)", value: 55, displayValue: "$55" },
                      { label: "04 Cut (2026)", value: 200, displayValue: "$150–$200" },
                    ],
                  },
                ]}
                calloutText="CHEAP FIRST WARNINGS SAVE TRUST · STEEP CUTS STOP CHEATERS"
                calloutFrame={12}
                seed={2751}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_buoy_cutout.png"
              items={[
                { label: "FIRST MISTAKE COST", value: "$0 (TRUST INTACT)" },
                { label: "1980s–90s CUT TRAP", value: "$55 DIRECT LOSS" },
                { label: "2026 CUT TRAP", value: "$150–$200 LOSS", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2752}>
            <SafeKicker label="PRINCIPLE #5 IN ACTION · WHY GRADUATED SANCTIONS OUTPERFORM ZERO TOLERANCE" tone="ink" />
            <MarkerFlowDiagram
              title="OSTROM'S *GRADUATED* TRUST & DETERRENCE LOOP"
              subtitle="Principle #5 fixes honest drift cheaply while reserving heavy loss strictly for repeat defectors"
              layout="loop"
              nodes={[
                { id: "o1", label: "HONEST DRIFT", sub: "Accidental overlap" },
                { id: "o2", label: "CHEAP KNOT", sub: "$0 · trust preserved" },
                { id: "o3", label: "REPEAT CHEAT", sub: "Ignores 2 knots", isRed: true },
                { id: "o4", label: "STEEP LOSS", sub: "-$200 trap sunk", isRed: true },
              ]}
              edges={[
                { from: "o1", to: "o2", label: "Warn Cheaply" },
                { from: "o2", to: "o3", label: "Persists" },
                { from: "o3", to: "o4", label: "Cut Rope", isRed: true },
                { from: "o4", to: "o1", label: "Deters Next" },
              ]}
              x={88}
              y={172}
              width={1744}
              height={500}
              startFrame={-24}
              seed={2752}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_trap_cutout.png"
              items={[
                { label: "PRINCIPLE #1", value: "CLEAR BOUNDARIES" },
                { label: "PRINCIPLE #4", value: "USER MONITORING" },
                { label: "PRINCIPLE #5", value: "GRADUATED SANCTIONS", accent: true },
              ]}
              bottom={72}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2753}>
            <SafeKicker label="OSTROM'S 8 DESIGN PRINCIPLES · THREE PILLARS ON MAINE'S WATER" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard
                tag="PRINCIPLE #1 · BOUNDARIES"
                sub="Sharp island & harbor gang lines!"
                accent="light"
                width={510}
              >
                CLEAR TURF
              </HeroMetricCard>
              <HeroMetricCard
                tag="PRINCIPLE #5 · SANCTIONS"
                sub="Knots for mistakes, knives for cheaters!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color="#FFFFFF" startFrame={10}>
                  GRADUATED
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="PRINCIPLE #7 · RECOGNITION"
                sub="State eventually codified local votes!"
                accent="light"
                width={510}
              >
                LOCAL RULE
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep27/lobster_cutout.png"
              tag="OSTROM 2009 NOBEL LECTURE"
              caption="Cheap warnings fix honest mistakes without wrecking community trust — while steep repeat penalties stop cheaters cold."
              left={88}
              bottom={84}
              width={1160}
            />
            <SourceBadge
              tag="NOBEL 2009"
              text="Elinor Ostrom · Beyond Markets and States (Dec 2009)"
              right={88}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2754}>
            <SafeKicker label="THE MISSING HALF · WHAT STOPS INSIDERS FROM OVERFISHING?" tone="ink" />
            <ForensicStamp
              topLabel="OSTROM PRINCIPLE #5 · VERIFIED"
              text="TRUST + TEETH"
              subLabel="GUARDING TURF STOPS OUTSIDERS — NEXT: THE POCKETKNIFE BIOLOGY RULE"
              x={440}
              y={256}
              width={1040}
              rotationDeg={-2.5}
              startFrame={6}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_buoy_cutout.png"
              items={[
                { label: "OUTSIDER DEFENSE", value: "KNOTS + KNIFE LADDER" },
                { label: "INSIDER RISK", value: "STRIPPING OWN COVE", accent: true },
                { label: "CHAPTER 04", value: "16x EGG RULE + V-NOTCH", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
