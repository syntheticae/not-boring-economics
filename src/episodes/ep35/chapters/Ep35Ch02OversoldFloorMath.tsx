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
import { FlatFeeAdverseSelectionBoard } from "../../../components/nbe/FlatFeeAdverseSelectionBoard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerSplitBar,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { OversoldCapacityGridBoard } from "../../../components/nbe/OversoldCapacityGridBoard";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp35Chapter,
} from "./chapterHelpers";

const CH02 = getEp35Chapter("ch02");
const B1 = getBeat(CH02, "b01_bath_mat_density"); // 0..512 (512f)
const B2 = getBeat(CH02, "b02_carpet_math"); // 512..1015 (503f)
const B3 = getBeat(CH02, "b03_npr_vs_crowding"); // 1015..1651 (636f)
const B4 = getBeat(CH02, "b04_positive_selection_flip"); // 1651..2365 (714f)

const S1 = [
  { id: "b01_broll_barbell", startFrame: 0, durationFrames: 138 },
  { id: "b01_10k_footprint", startFrame: 138, durationFrames: 186 },
  { id: "b01_density_bar", startFrame: 324, durationFrames: B1.durationFrames - 324 }, // 188f
];

const S2 = [
  { id: "b02_broll_jogger", startFrame: 0, durationFrames: 140 },
  { id: "b02_carpet_waterfall", startFrame: 140, durationFrames: 182 },
  { id: "b02_oversold_board_cream", startFrame: 322, durationFrames: B2.durationFrames - 322 }, // 181f
];

const S3 = [
  { id: "b03_broll_cash_100", startFrame: 0, durationFrames: 140 },
  { id: "b03_oversold_board_ink", startFrame: 140, durationFrames: 192 },
  { id: "b03_broll_counting", startFrame: 332, durationFrames: 140 },
  { id: "b03_dumbbell_crimson_pin", startFrame: 472, durationFrames: B3.durationFrames - 472 }, // 164f
];

const S4 = [
  { id: "b04_broll_lease_keys", startFrame: 0, durationFrames: 142 },
  { id: "b04_positive_selection_board", startFrame: 142, durationFrames: 212 },
  { id: "b04_wear_cost_split", startFrame: 354, durationFrames: 180 },
  { id: "b04_crimson_verdict", startFrame: 534, durationFrames: B4.durationFrames - 534 }, // 180f
];

/**
 * 5 unique daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch01/Ch03:
 * S1[0](138, broll_06) + S2[0](140, broll_07) + S3[0](140, broll_08)
 * + S3[2](140, broll_09) + S4[0](142, broll_10)
 * = 700f (29.6% of 2365f).
 */
export const brollDurationFrames = 700;

export const Ep35Ch02OversoldFloorMath: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + S3[3].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 12, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + S4[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_bath_mat_density (0..512) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_10.mp4"
          playbackRate={0.85}
          mode="fullbleed"
          kicker="CHAPTER 02 · FLOOR GEOMETRY FROM THE FY2025 FORM 10-K"
          badgeText="7,182 / CLUB"
          badgeSub="20.8M members across 2,896 clubs averages 7,182 per building."
          brightness={1.12}
        >
          <BrollFloatingStatChartNBE
            title="10-K SYSTEM ROSTER RATIO"
            unitLabel="DEC 31, 2025"
            bars={[
              { label: "Total System Clubs", value: 2896, displayValue: "2,896" },
              { label: "Avg Roster / Club", value: 7182, displayValue: "7,182", isRed: true },
              { label: "Q3 2026 Avg / Club", value: 7259, displayValue: "7,259" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3520}>
              <SafeKicker label="AUDITED FOOTPRINT · 20,000 SQ FT SUBURBAN PLAZA BOXES" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="PLANET FITNESS INC. (PLNT) · FY2025 FORM 10-K & Q3 2026 10-Q"
                filingMeta="2,896 CLUBS (DEC '25) · 2,962 CLUBS (SEP '26) · STANDARD ~20,000 SQ FT BOX"
                excerptLines={[
                  {
                    text: "At year-end 2025, Planet Fitness served roughly 20.8 million members across 2,896 clubs — averaging ~7,182 paying members per suburban location.",
                    highlightPhrase: "averaging ~7,182 paying members per suburban location",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Each standard strip-center club occupies roughly 20,000 square feet — scaling to 21.5 million members (~7,259 per club) by September 2026.",
                    highlightPhrase: "roughly 20,000 square feet",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="7,182 payers packed into one strip-mall box!"
                x={140}
                y={176}
                width={1640}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep35/gym_treadmill_cutout.png"
                items={[
                  { label: "STANDARD BOX SIZE", value: "~20,000 SQ FT" },
                  { label: "FY25 AVG ROSTER", value: "7,182 MEMBERS", accent: true },
                  { label: "Q3 26 AVG ROSTER", value: "7,259 MEMBERS" },
                ]}
                bottom={100}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3521}>
            <SafeKicker label="THE ROSTER VS. THE ROOM · 20×+ PHYSICAL CAPACITY" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <EditorialBarChart
                title="ONE 20,000 SQ FT FLOOR: *7,182 PAYERS* VS. ~300 FIT"
                subtitle="Audited PLNT FY25 10-K / Q3 26 10-Q average rosters vs. NPR Planet Money (2014) club capacity benchmark"
                rows={[
                  { label: "Q3 26 Avg Roster", value: 7259, displayValue: "7,259", note: "21.5M members ÷ 2,962 clubs (10-Q)" },
                  { label: "FY25 Avg Roster", value: 7182, displayValue: "7,182", note: "20.8M members ÷ 2,896 clubs (10-K)" },
                  { label: "NPR '14 Sample Club", value: 6500, displayValue: "~6,500", note: "Planet Money #590 journalism audit" },
                  { label: "Est. Floor Capacity", value: 300, displayValue: "~300 FIT", isRed: true, note: "Simultaneous room limit (NPR 2014)" },
                ]}
                maxValue={8000}
                surface="ink"
                framed={false}
                width={1744}
                height={580}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3521}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep35/gym_dumbbell_cutout.png"
              items={[
                { label: "10-K AVG ROSTER", value: "7,182 MEMBERS" },
                { label: "NPR '14 FLOOR FIT", value: "~300 PEOPLE AT ONCE", accent: true },
                { label: "IMPLIED OVERSELL", value: "~22×–24× CAPACITY", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_carpet_math (512..1015) — HERO INNOVATION BET ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_07.mp4"
          playbackRate={0.85}
          mode="fullbleed"
          kicker="20,000 SQ FT ÷ 7,182 MEMBERS · BATH-MAT GEOMETRY"
          badgeText="2.78 SQ FT EACH"
          badgeSub="If all 7,182 members showed up, you'd get less than a bath mat."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep35/gym_treadmill_cutout.png"
            label="SMALLER THAN A BATH MAT"
            sublabel="20,000 ÷ 7,182 = 2.78!"
            position="top-right"
            stickerSize={190}
            startFrame={-6}
            durationFrames={S2[0].durationFrames + 24}
            seed={3522}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3523}>
              <SafeKicker label="CARPET DIVISION · SQUARE FEET PER PERSON AS ATTENDANCE SCALES" tone="red" />
              <MarkerWaterfallChart
                title="20,000 SQ FT DIVIDED BY ROSTER: *2.78 SQ FT* LEFT"
                subtitle="Exact space per person inside a 20,000 sq ft Planet Fitness box as active attendance climbs toward full roster"
                steps={[
                  { label: "100 Active (1.4%)", delta: 200, displayValue: "200 sq ft", kind: "start" },
                  { label: "At ~300 Fit (NPR)", delta: -133.3, displayValue: "-133.3", kind: "negative" },
                  { label: "At 1,000 Crowd", delta: -46.7, displayValue: "-46.7", kind: "negative" },
                  { label: "Full 7,182 Roster", delta: -17.22, displayValue: "-17.2", kind: "negative" },
                  { label: "Per-Member Share", delta: 2.78, displayValue: "2.78 sq ft", kind: "total", isRed: true },
                ]}
                surface="cream"
                x={88}
                y={176}
                width={1744}
                height={590}
                startFrame={-12}
                seed={3523}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep35/gym_treadmill_cutout.png"
                items={[
                  { label: "FLOOR FOOTPRINT", value: "20,000 SQ FT BOX" },
                  { label: "FULL-ROSTER SHARE", value: "2.78 SQ FT / MEMBER", accent: true },
                  { label: "REALITY CHECK", value: "DOZENS OF DARK SCREENS" },
                ]}
                bottom={100}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3524}>
            <SafeKicker label="HERO FORENSIC BOARD · SUBSCRIPTION OVERSELLING & CAPACITY FLOAT" tone="red" />
            <SourceBadge
              tag="FY25 10-K + NPR"
              text="20.8M members ÷ 2,896 clubs · 20,000 sq ft box"
              right={88}
              top={112}
            />
            <div style={{ position: "absolute", left: 88, top: 184 }}>
              <OversoldCapacityGridBoard
                width={1744}
                startFrame={-12}
                stampFrame={10}
                activeDots={4}
                headline="One 20,000 Sq Ft Box. *7,182 Paying Members.*"
                stampLabel="2.78 SQ FT EACH"
                stampSub="SMALLER THAN A BATH MAT"
                cutoutSrc="media/ep35/gym_dumbbell_cutout.png"
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_npr_vs_crowding (1015..1651) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep35/broll/broll_08.mp4"
            playbackRate={0.85}
            mode="fullbleed"
            kicker="NPR PLANET MONEY #590 (2014) · JOURNALISM BENCHMARK"
            badgeText="6,500 VS. ~300 CAP"
            badgeSub="NPR (2014) reported ~6,500 members sharing a ~300-person room."
            brightness={1.08}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep35/gym_dumbbell_cutout.png"
              label="2014 PRESS BENCHMARK"
              sublabel="Not a 10-K line — same math!"
              position="top-right"
              stickerSize={188}
              startFrame={-6}
              durationFrames={S3[0].durationFrames + 24}
              seed={3525}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3526}>
            <SafeKicker label="DARK-SURFACE FORENSIC BOARD · PHYSICAL CEILING VS. BILLED ROSTER" tone="red" />
            <SourceBadge
              tag="NPR #590 · 2014"
              text="Journalism floor benchmark alongside PLNT FY25 10-K"
              right={88}
              top={112}
              dark
            />
            <div style={{ position: "absolute", left: 88, top: 184 }}>
              <OversoldCapacityGridBoard
                width={1744}
                startFrame={-12}
                stampFrame={8}
                activeDots={5}
                sourceTag="NPR PLANET MONEY #590 (DEC 2014) · JOURNALISM BENCHMARK + PLNT FY25 10-K"
                modelBadge="22×–24× OVERSELL"
                headline="One ~300-Person Floor. *Sold Twenty Times Over.*"
                gridHeader="1. CAPACITY MATRIX (100 BILLED MEMBERS)"
                gridBadge="~4.6% FIT"
                activeLegend="NPR FLOOR FIT (~300 PEOPLE)"
                sleepingLegend="NON-ATTENDING PAYER FLOAT (~95%)"
                stampLabel="LUNK ALARM FILTER"
                stampSub="NO OLYMPIC BARBELLS"
                footerLeft="Heavy daily lifters pack racks and break the oversell ceiling — casual members protect empty machines"
                footerRight="CROWD FILTERING"
                cutoutSrc="media/ep35/gym_treadmill_cutout.png"
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_06.mp4"
          playbackRate={0.85}
          mode="fullbleed"
          kicker="FILTERING HEAVY USERS · STRIPPING OUT OLYMPIC BARBELLS"
          badgeText="HEAVY LIFTERS = COST"
          badgeSub="Heavy daily regulars pack racks and break the oversell balance."
          brightness={0.98}
        >
          <BrollFloatingStatChartNBE
            title="OVERSELL RATIO CHECK"
            unitLabel="MEMBERS : CAP"
            bars={[
              { label: "NPR Est. Floor Fit", value: 300, displayValue: "~300" },
              { label: "NPR '14 Club Roster", value: 6500, displayValue: "~6,500" },
              { label: "FY25 10-K Avg Roster", value: 7182, displayValue: "7,182", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S3[2].durationFrames + 24}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3527}>
              <SafeKicker label="THE LUNK ALARM FILTER · WHY HEAVY FREE WEIGHTS WERE STRIPPED OUT" tone="ink" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep35/gym_dumbbell_cutout.png"
                x={690}
                y={216}
                cutoutWidth={480}
                rotationDeg={-4}
                startFrame={-10}
                arrowColor="#FFFFFF"
                noteColor="#FFFFFF"
                callouts={[
                  {
                    fromX: 520,
                    fromY: 344,
                    toX: 730,
                    toY: 382,
                    label: "NO OLYMPIC BARS",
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
                    label: "WALL SIREN ALERT",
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
                    label: "CASUALS STAY IN",
                    noteX: 1296,
                    noteY: 498,
                    curveOffset: -24,
                    startFrame: 2,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep35/gym_treadmill_cutout.png"
                items={[
                  { label: "HISTORIC DESIGN", value: "NO OLYMPIC BARBELLS" },
                  { label: "WALL SIREN ROLE", value: "DETERS LOUD HEAVY LIFTERS", accent: true },
                  { label: "ECONOMIC RESULT", value: "PRESERVES OPEN FLOOR", accent: true },
                ]}
                bottom={100}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 4: b04_positive_selection_flip (1651..2365) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_09.mp4"
          playbackRate={0.85}
          mode="fullbleed"
          kicker="FLAT-FEE ECONOMICS · ADVERSE VS. POSITIVE SELECTION"
          badgeText="POSITIVE SELECTION"
          badgeSub="Casual members pay steady dues with near-zero wear or power cost."
          brightness={1.0}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep35/gym_treadmill_cutout.png"
            label="NEAR-ZERO MARGINAL WEAR"
            sublabel="Empty machines = profit!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S4[0].durationFrames + 24}
            seed={3528}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3529}>
              <SafeKicker label="FLAT-FEE INVERSION · WHY BUFFETS BLEED WHILE GYMS PRINT CASH" tone="red" />
              <SourceBadge
                tag="EP34 INVERTED"
                text="Buffet Adverse Selection vs. Planet Fitness Positive Selection"
                right={88}
                top={112}
              />
              <div style={{ position: "absolute", left: 88, top: 184 }}>
                <FlatFeeAdverseSelectionBoard
                  width={1744}
                  startFrame={-12}
                  stampFrame={10}
                  sourceTag="FLAT-FEE SELECTION MECHANIC · BUFFET ADVERSE SELECTION INVERTED FOR PLNT"
                  modelBadge="POSITIVE SELECTION FLIP"
                  headline="Buffets Fear Heavy Eaters. *Gyms Profit From No-Shows.*"
                  leftHeader="1. TWO FLAT-FEE MODELS"
                  leftBadge="OPPOSITE COST"
                  lightTitle="ALL-YOU-CAN-EAT BUFFET"
                  lightTag="-ADVERSE SELECTION"
                  lightDetail="Heavy diners pile steak & shrimp onto plates — bleeding kitchen margins dry"
                  lightBarPct={88}
                  heavyTitle="PLANET FITNESS GYM"
                  heavyTag="+POSITIVE SELECTION"
                  heavyDetail="Casual members pay steady ACH dues while occasional jogs cost near $0"
                  heavyBarPct={96}
                  ruleLabel="GYM SOLVENCY RULE"
                  ruleValue="Marginal Visit Cost ≈ $0"
                  conduitTopLabel="MODEL FLIP"
                  conduitCenterBadge="NO-SHOW FLOAT"
                  conduitBottomLabel="LOW WEAR"
                  rightHeader="2. HOW LOW-USE SCALES MARGIN"
                  rightBadge="3-STAGE ENGINE"
                  stages={[
                    {
                      label: "1. $10–$15 HOOK",
                      lightSharePct: 86,
                      statusText: "CASUAL SIGNUPS",
                      sub: "Low entry dues pull hopeful beginners rather than daily heavy powerlifters",
                    },
                    {
                      label: "2. FLOOR FILTER",
                      lightSharePct: 92,
                      statusText: "LOW WEAR",
                      sub: "Stripping Olympic barbells keeps daily crowding and wear minimal",
                    },
                    {
                      label: "3. SLEEPING FLOAT",
                      lightSharePct: 96,
                      statusText: "42.7% 4-WALL",
                      sub: "Occasional joggers fund fixed rent while 7,182 payers fit 20K sq ft",
                      isHeroRed: true,
                    },
                  ]}
                  metrics={[
                    { label: "AVG ROSTER / CLUB", value: "7,182", sub: "20.8M members ÷ 2,896 clubs (FY25)" },
                    { label: "FULL-ROSTER SPACE", value: "2.78 sq ft", sub: "Smaller than a bath mat if all showed", isRed: true },
                    { label: "CORP 4-WALL MARGIN", value: "42.7%", sub: "FY25 10-K mature club economics" },
                  ]}
                  stampLabel="INVERTED MATH"
                  stampSub="EMPTY = PROFITABLE"
                  footerLeft="Unlike a buffet kitchen, an empty cardio row burns zero beef — turning non-attendance into club margin"
                  footerRight="POSITIVE SELECTION"
                  cutoutSrc="media/ep35/gym_dumbbell_cutout.png"
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3530}>
            <SafeKicker label="THE MARGINAL COST DIVIDE · BEEF PLATES VS. ELECTRIC TREADMILLS" tone="red" />
            <MarkerSplitBar
              title="WHY *EMPTY MACHINES* KEEP THE WHOLE CLUB SOLVENT"
              subtitle="When your occasional jog costs pennies in electricity and wear, non-attending payers drop straight to operating margin"
              segments={[
                { label: "Buffet: High Per-Visit Protein Cost", value: 35, displayValue: "HIGH FOOD COST" },
                { label: "Planet Fitness: Fixed Box + Near-$0 Visit Cost", value: 65, displayValue: "NEAR-$0 WEAR", isRed: true },
              ]}
              surface="ink"
              x={88}
              y={176}
              width={1744}
              height={340}
              startFrame={-12}
              seed={3530}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 552,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "6px solid #FAFAF7",
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: "#D5D2CA", letterSpacing: 1.3 }}>
                  1. UNLIMITED BUFFET · ADVERSE SELECTION
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: "#FAFAF7", marginTop: 6 }}>
                  HEAVY USERS DRAIN THE KITCHEN
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.82)", marginTop: 6, lineHeight: 1.3 }}>
                  Every extra trip to the carving station burns real protein dollars — punishing flat-fee dining halls.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `6px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.3 }}>
                  2. PLANET FITNESS · POSITIVE SELECTION
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: NBE_SURFACES.ink.accentText, marginTop: 6 }}>
                  CASUAL PAYERS FUND FIXED RENT
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.82)", marginTop: 6, lineHeight: 1.3 }}>
                  Quiet weekday cardio rows cost almost zero marginal wear while 7,182 monthly dues pay the lease.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep35/gym_treadmill_cutout.png"
              items={[
                { label: "CORP MATURE AUV", value: "~$2.0M / CLUB" },
                { label: "4-WALL MARGIN", value: "42.7% (35.3% ADJ.)", accent: true },
                { label: "NEXT QUESTION", value: "WHY DO ADULTS STAY?" },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3531}>
              <SafeKicker label="THE FLOOR VERDICT · EMPTY MACHINES AREN'T AN ACCIDENT" tone="ink" />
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
                <HeroMetricCard tag="AVG CLUB ROSTER" sub="20.8M ÷ 2,896 clubs!" accent="light" width={510} startFrame={-12}>
                  7,182
                </HeroMetricCard>
                <HeroMetricCard tag="IF ALL SHOWED UP" sub="Smaller than a bath mat!" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    2.78 SQ FT
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="ENGINE MECHANIC" sub="Empty = Profitable!" accent="light" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                    POSITIVE
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep35/gym_treadmill_cutout.png"
                tag="OVERSELLING PHYSICAL SPACE"
                caption="Selling a 20,000 sq ft suburban box to ~7,182 payers works only when most screens stay dark on Tuesday night."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep35/gym_dumbbell_cutout.png"
                tag="NEXT · PAYING NOT TO GO (AER 2006)"
                caption="Why do millions of rational adults keep funding memberships they barely touch — and wait months to cancel?"
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "FLOOR RATIO", value: "20K SQ FT / 7,182 PAYERS" },
                  { label: "SELECTION FLIP", value: "POSITIVE SELECTION", accent: true },
                  { label: "NEXT CHAPTER", value: "AER 2006 SWIPE STUDY", accent: true },
                ]}
                bottom={100}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
