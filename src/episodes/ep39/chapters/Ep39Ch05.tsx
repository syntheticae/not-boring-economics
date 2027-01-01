import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PriceTagFlipCompare } from "../../../components/nbe/PriceTagFlipCompare";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { CampusTuitionScaleDiorama } from "../components/CampusTuitionScaleDiorama";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp39Chapter,
} from "./chapterHelpers";

const CH05 = getEp39Chapter("ch05");
const B1 = getBeat(CH05, "b01_baumol_seminar_trap"); // 0..634 (634f)
const B2 = getBeat(CH05, "b02_service_sector_lockstep"); // 634..1211 (577f) — SINGLE CONTINUOUS 3D HERO MOUNT
const B3 = getBeat(CH05, "b03_admin_staff_surge"); // 1211..1682 (471f)
const B4 = getBeat(CH05, "b04_professional_wave"); // 1682..2291 (609f)

/** Beat 1 (634f): S0 broll_05 (170f) + S1 broll_06 (165f) + S2 PriceTagFlipCompare (165f) + S3 MarkerFlowDiagram (134f). */
const B1_S0_DUR = 170;
const B1_S1_DUR = 165;
const B1_S2_DUR = 165;
const B1_S3_DUR = Math.max(90, B1.durationFrames - B1_S0_DUR - B1_S1_DUR - B1_S2_DUR); // 134f

/** Beat 2 (577f): Strictly 1 continuous ThreeCanvas mount spanning ALL of B2 (577f <= 600f). */
const B2_DIORAMA_DUR = 577;

/** Beat 3 (471f): S0 broll_07 (168f) + S1 crimson faculty pay paradox (150f) + S2 EditorialBarChart ink (153f). */
const B3_S0_DUR = 168;
const B3_S1_DUR = 150;
const B3_S2_DUR = Math.max(90, B3.durationFrames - B3_S0_DUR - B3_S1_DUR); // 153f

/** Beat 4 (609f): S0 broll_08 split (165f) + S1 MarkerSplitBar (150f) + S2 EvidenceHighlightCard ink (150f) + S3 crimson bridge (144f). */
const B4_S0_DUR = 165;
const B4_S1_DUR = 150;
const B4_S2_DUR = 150;
const B4_S3_DUR = Math.max(90, B4.durationFrames - B4_S0_DUR - B4_S1_DUR - B4_S2_DUR); // 144f

/**
 * 4 unique disjoint Ch05 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch04 or Ch06:
 * B1_S0(170, broll_05) + B1_S1(165, broll_06) + B3_S0(168, broll_07) + B4_S0(165, broll_08)
 * = 668f (29.2% of 2291f).
 */
export const brollDurationFrames = 668;

/** Route DioramaEditorialLayer spidol arrows clear of top-left header plate & front 3D plaques. */
const CAMPUS_AVOID_RECTS = [
  { x: 44, y: 32, w: 1105, h: 144 },
  { x: 430, y: 205, w: 1060, h: 555 },
];

/** Continuous Beat 2 3D Diorama editorial overlay (localFrame 0..577 — evolves every ~3.5s / 135–145f). */
const B2_DIORAMA_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: CAMPUS_AVOID_RECTS,
  notes: [
    {
      badge: "70–80% LABOR BUDGET",
      text: "Nearly 80% of campus\ncosts go straight to pay!",
      x: 74,
      y: 656,
      arrowStartX: 416,
      arrowStartY: 722,
      targetX: 650,
      targetY: 530,
      curveOffset: 38,
      startFrame: -12,
      endFrame: 148,
      fontSize: 34,
      rotationDeg: -1.4,
      maxWidth: 360,
      seed: 3951,
    },
    {
      badge: "SKILLED WAGE PULL",
      text: "Colleges must match rising\ncorporate pay to keep staff!",
      x: 1412,
      y: 338,
      arrowStartX: 1404,
      arrowStartY: 418,
      targetX: 1185,
      targetY: 492,
      curveOffset: -28,
      startFrame: 138,
      endFrame: 286,
      fontSize: 34,
      rotationDeg: 1.2,
      maxWidth: 380,
      seed: 3952,
    },
    {
      badge: "69 BEA PCE SECTORS",
      text: "Archibald & Feldman tracked\n69 U.S. categories (1929–95)!",
      x: 74,
      y: 656,
      arrowStartX: 416,
      arrowStartY: 722,
      targetX: 700,
      targetY: 550,
      curveOffset: 28,
      startFrame: 276,
      endFrame: 430,
      fontSize: 34,
      rotationDeg: -1.2,
      maxWidth: 366,
      seed: 3953,
    },
    {
      badge: "SERVICE LOCKSTEP",
      text: "Tracks doctors, dentists &\nlawyers — NOT factory goods!",
      x: 1412,
      y: 338,
      arrowStartX: 1404,
      arrowStartY: 418,
      targetX: 1228,
      targetY: 518,
      curveOffset: -26,
      startFrame: 420,
      endFrame: 585,
      fontSize: 34,
      rotationDeg: 1.2,
      maxWidth: 380,
      seed: 3954,
    },
  ],
  stickers: [
    {
      src: "media/ep39/graduation_cap_cutout.png",
      label: "80% LABOR SHARE",
      sublabel: "BEA higher-ed value added!",
      position: "top-right",
      startFrame: -12,
      durationFrames: 205,
      stickerSize: 158,
      accent: "red",
      seed: 3955,
    },
    {
      src: "media/ep39/desk_calculator_cutout.png",
      label: "2.74% REAL / YR",
      sublabel: "E&G/FTE jump (1981–95)!",
      position: "top-right",
      startFrame: 188,
      durationFrames: 198,
      stickerSize: 156,
      accent: "ink",
      seed: 3956,
    },
    {
      src: "media/ep39/diploma_scroll_cutout.png",
      label: "69 PCE CATEGORIES",
      sublabel: "Doctors, dentists & law!",
      position: "top-right",
      startFrame: 382,
      durationFrames: 200,
      stickerSize: 156,
      accent: "red",
      seed: 3957,
    },
  ],
  miniChart: {
    title: "REAL COST PACE (BEA & IPEDS)",
    unitLabel: "REAL % / YR",
    bars: [
      { label: "1929–1981 E&G / FTE", value: 1.66, displayValue: "+1.66%/yr" },
      { label: "1981–1995 E&G / FTE", value: 2.74, displayValue: "+2.74%/yr", isRed: true },
      { label: "2002–2010 Real Tuition", value: 5.4, displayValue: "+3.1–5.4%", isRed: true },
    ],
    position: "bottom-right",
    tone: "paper",
    startFrame: -12,
    durationFrames: 590,
    width: 462,
  },
  stamp: {
    topLabel: "BAUMOL'S COST DISEASE · BEA VALUE ADDED",
    text: "80% LABOR",
    subLabel: "69 PCE SECTORS · DOCTORS, DENTISTS & LEGAL",
    x: 688,
    y: 862,
    width: 538,
    rotationDeg: -1.4,
    startFrame: 18,
    endFrame: 585,
  },
};

export const Ep39Ch05: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + B1_S0_DUR + B1_S1_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + B1_S0_DUR + B1_S1_DUR + B1_S2_DUR + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 20, src: "audio/sfx/sfx_card_slap.wav", volume: 0.19, durationFrames: 16 },
    { frame: B2.startFrame + 280, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.17, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + B3_S0_DUR + 6, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
    { frame: B3.startFrame + B3_S0_DUR + B3_S1_DUR + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + B4_S0_DUR + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + B4_S0_DUR + B4_S1_DUR + B4_S2_DUR + 6, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH05.beats)}
        silenceDips={[
          { startFrame: B3.startFrame + B3_S0_DUR - 10, endFrame: B3.startFrame + B3_S0_DUR, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_baumol_seminar_trap (0..634, 634f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_05.mp4"
          mode="fullbleed"
          kicker="CHAPTER 05 · COST DISEASE & CAMPUS PAYROLLS"
          badgeText="LIVE HOURS"
          badgeSub="You aren't buying stamped metal — you're buying human hours."
          playbackRate={0.85}
          brightness={0.98}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep39/graduation_cap_cutout.png"
            label="BAUMOL'S COST DISEASE"
            sublabel="Hours don't scale like chips!"
            position="top-right"
            stickerSize={158}
            startFrame={58}
            durationFrames={B1_S0_DUR - 48}
            seed={3950}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR} durationInFrames={B1_S1_DUR}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_06.mp4"
          mode="fullbleed"
          kicker="FIXED CLASSROOM OUTPUT · 1980 VS. TODAY"
          badgeText="SAME SEMINAR"
          badgeSub="A 2026 seminar still takes one specialist per room, just like 1980."
          playbackRate={0.88}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="REAL HIGHER-ED COST PACE"
            unitLabel="ARCHIBALD & IPEDS"
            bars={[
              { label: "1929–1981 Real E&G / FTE", value: 1.66, displayValue: "+1.66%/yr" },
              { label: "1981–1995 Real E&G / FTE", value: 2.74, displayValue: "+2.74%/yr", isRed: true },
              { label: "2002–2010 Real Tuition", value: 5.4, displayValue: "+3.1–5.4%", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={-6}
            durationFrames={B1_S1_DUR + 16}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR + B1_S1_DUR} durationInFrames={B1_S2_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3952}>
              <SafeKicker label="BAUMOL'S DIVIDE · AUTOMATED GOODS VS. LABOR-HEAVY SEMINARS" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 174,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <PriceTagFlipCompare
                  leftTagLabel="FACTORIES · PROGRESSIVE"
                  leftItemTitle="CONSUMER GOODS"
                  leftBaseYear="2006"
                  leftEndYear="2016"
                  leftDelta="+21%"
                  leftEquivLine="CPI 100.0 → 121.4"
                  leftNote="BLS all consumer items"
                  gapRatio="3.0×"
                  gapLabel="PACE RATIO"
                  rightTagLabel="HIGHER ED · LABOR-HEAVY"
                  rightItemTitle="COLLEGE TUITION"
                  rightBaseYear="2006"
                  rightEndYear="2016"
                  rightDelta="+63%"
                  rightEquivLine="CPI 100.0 → 162.7"
                  rightNote="BLS TED tuition & fees"
                  rightFooterNote="Same seminar size since 1980."
                  sourceLabel="BLS TED 2016 · NCES 330.10"
                  startFrame={-12}
                  width={1380}
                  playSfx={false}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep39/desk_calculator_cutout.png"
                items={[
                  { label: "FACTORY ROBOTICS", value: "MORE CARS / WORKER → ANCHORED" },
                  { label: "COLLEGE SEMINAR", value: "1 PROFESSOR / ROOM (1980 = 2026)", accent: true },
                  { label: "LONG-RUN GAP", value: "3.00× REAL 4-YR TUITION", accent: true },
                ]}
                bottom={90}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR + B1_S1_DUR + B1_S2_DUR} durationInFrames={B1_S3_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3953}>
            <SafeKicker label="THE COST-DISEASE MECHANISM · WHY FLAT OUTPUT GETS PRICIER" tone="red" />
            <MarkerFlowDiagram
              title="HOW *BAUMOL'S TRAP* ESCALATES CAMPUS COSTS"
              subtitle="Factory automation lifts economy-wide skilled pay — forcing fixed-size seminar rooms to raise budgets just to retain talent"
              layout="horizontal"
              nodes={[
                { id: "fact", label: "1. ROBOTICS", sub: "Goods output jumps" },
                { id: "wage", label: "2. SKILLED PAY", sub: "Corporate pay rises" },
                { id: "room", label: "3. SAME SEMINAR", sub: "1980 class size", isRed: true },
                { id: "bill", label: "4. COST SPIKE", sub: "70–80% labor bill", isRed: true },
              ]}
              edges={[
                { from: "fact", to: "wage", label: "PRODUCTIVITY LIFT" },
                { from: "wage", to: "room", label: "MATCH SALARIES", isRed: true },
                { from: "room", to: "bill", label: "ZERO AUTOMATION", isRed: true },
                { from: "bill", to: "fact", label: "3.0× CPI PACE" },
              ]}
              surface="ink"
              x={88}
              y={168}
              width={1744}
              height={545}
              startFrame={-12}
              seed={3953}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              items={[
                { label: "PROGRESSIVE SECTOR", value: "AUTOS & CHIPS SCALE PER WORKER" },
                { label: "STAGNANT SECTOR", value: "LIVE SEMINAR HOURS CAN'T SCALE", accent: true },
                { label: "BUDGET IMPACT", value: "70–80% ABSORBED BY LABOR", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_service_sector_lockstep (634..1211, 577f) — 1 CONTINUOUS 3D HERO MOUNT ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={B2_DIORAMA_DUR}>
        <CampusTuitionScaleDiorama
          width={1920}
          height={1080}
          mode="cost_disease"
          title="Baumol's Cost Disease & Campus Payroll Bloat (80% Labor Share)"
          subtitle="Archibald & Feldman (69 BEA PCE Categories) · Moves in Lockstep with Doctors, Dentists & Legal Services"
          startFrame={0}
          sweepDurationFrames={577}
          zoomScale={1.0}
          showCallouts
          showLedgerGrid
          editorialLayer={B2_DIORAMA_EDITORIAL}
        />
      </Sequence>

      {/* ==================== BEAT 3: b03_admin_staff_surge (1211..1682, 471f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <SplitFootageDesk
            src="media/ep39/broll/broll_07.mp4"
            mode="fullbleed"
            kicker="THE PAYROLL TWIST · DELTA COST / IPEDS RECORDS"
            badgeText="< 1% / YR"
            badgeSub="Real full-time faculty pay barely budged while tuition jumped."
            playbackRate={0.88}
            brightness={1.05}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep39/desk_calculator_cutout.png"
              label="0.0–0.6% / YR"
              sublabel="Real FT faculty pay (02–10)!"
              position="top-right"
              stickerSize={156}
              startFrame={52}
              durationFrames={B3_S0_DUR - 42}
              seed={3958}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + B3_S0_DUR} durationInFrames={B3_S1_DUR}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3959}>
            <SafeKicker label="THE FACULTY PAY PARADOX · DELTA COST PROJECT (2002–2010)" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "510px 1fr",
                gap: 36,
                alignItems: "stretch",
              }}
            >
              <HeroMetricCard
                tag="REAL FT FACULTY PAY (02–10)"
                sub="Barely beat consumer inflation"
                accent="ink"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  0.0–0.6%
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderLeft: `10px solid ${NBE_COLORS.ink}`,
                  padding: "30px 36px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 14,
                  boxShadow: "0 20px 44px rgba(0,0,0,0.32)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                  ONE FIGURE FLIPS THE WAGE STORY
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12 }}>
                  Real tuition climbed 3.1–5.4% a year while full-time faculty pay grew under 1%.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                  Benefits rose 2.0–2.7% per year — and federal IPEDS staffing tables show where the new payroll slots actually went.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep39/diploma_scroll_cutout.png"
              tag="FEDERAL IPEDS STAFFING AUDIT (1990–2012)"
              caption="Open the Delta Cost Project report: the ratio of campus staff per administrator fell roughly 40% across research schools."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep39/desk_calculator_cutout.png"
              items={[
                { label: "FT FACULTY PAY", value: "0.0–0.6% / YR REAL (02–10)" },
                { label: "CAMPUS BENEFITS", value: "2.0–2.7% / YR REAL", accent: true },
                { label: "REAL TUITION PACE", value: "3.1–5.4% / YR", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_S0_DUR + B3_S1_DUR} durationInFrames={B3_S2_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3960}>
              <SafeKicker label="DELTA COST PROJECT / AIR (2014) · IPEDS 1990–2012 STAFFING" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 170 }}>
                <EditorialBarChart
                  title="STAFF PER ADMINISTRATOR DROPPED *~40%* ON RESEARCH CAMPUSES"
                  subtitle="Federal IPEDS headcount ratios (1990 vs. 2012) — administrative & professional ranks grew far faster than classroom faculty"
                  rows={[
                    { label: "Public Research: Staff per Admin (1990)", value: 3.5, displayValue: "3.5 : 1" },
                    { label: "Public Research: Staff per Admin (2012)", value: 2.2, displayValue: "2.2 : 1", isRed: true, note: "-37% drop" },
                    { label: "Private Research: Staff per Admin (1990)", value: 3.2, displayValue: "3.2 : 1" },
                    { label: "Private Research: Staff per Admin (2012)", value: 1.9, displayValue: "1.9 : 1", isRed: true, note: "-41% drop" },
                    { label: "FT Faculty per Admin (2012: Pub 0.9 · Priv 0.7)", value: 0.9, displayValue: "0.9 / 0.7", isRed: true, note: "down from 1.3 / 1.1" },
                  ]}
                  maxValue={4.0}
                  surface="ink"
                  width={1744}
                  height={590}
                  startFrame={-24}
                  seed={3960}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep39/graduation_cap_cutout.png"
                items={[
                  { label: "PUB RESEARCH RATIO", value: "3.5 → 2.2 STAFF / ADMIN", accent: true },
                  { label: "PRIV RESEARCH RATIO", value: "3.2 → 1.9 STAFF / ADMIN", accent: true },
                  { label: "FT FACULTY / ADMIN", value: "1.3 → 0.9 PUB · 1.1 → 0.7 PRIV" },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 4: b04_professional_wave (1682..2291, 609f) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_08.mp4"
          mode="split"
          side="left"
          kicker="WHO GOT HIRED? · IPEDS 2000–2012"
          markerNote="Not presidents — waves of campus professionals!"
          playbackRate={0.88}
          brightness={1.08}
        >
          <div
            style={{
              position: "absolute",
              left: 52,
              right: 52,
              top: 112,
              bottom: 100,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: "18px 24px",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  color: NBE_SURFACES.ink.accentText,
                  letterSpacing: 1.5,
                }}
              >
                CAMPUS HEADCOUNT AUDIT · DELTA COST / AIR
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 52,
                  fontWeight: 800,
                  lineHeight: 0.98,
                  marginTop: 6,
                }}
              >
                EXECUTIVES STAYED TINY (&lt; 6%)
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  padding: "18px 22px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  TOP CAMPUS EXECUTIVES (PUBLIC JOBS)
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 44,
                    fontWeight: 800,
                    color: NBE_COLORS.ink,
                    marginTop: 4,
                    lineHeight: 1.02,
                  }}
                >
                  ONLY 4–6% OF PUBLIC JOBS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Presidents and deans never drove the bulk of new university hiring.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "18px 22px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  NON-INSTRUCTIONAL PROFESSIONALS
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 44,
                    fontWeight: 800,
                    color: NBE_COLORS.red,
                    marginTop: 4,
                    lineHeight: 1.02,
                  }}
                >
                  20–25% OF CAMPUS JOBS (+2.5–5%/YR)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Compliance, IT, HR, advising &amp; student services swelled across 2000–2012.
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                padding: "14px 20px",
              }}
            >
              <Img
                src={staticFile("media/ep39/desk_calculator_cutout.png")}
                style={{ width: 84, height: 70, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  RESEARCH UNIVERSITY CROSSOVER
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Non-instructional pros now outnumber full-time faculty at major research schools.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_S0_DUR} durationInFrames={B4_S1_DUR}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3961}>
              <SafeKicker label="THE PROFESSIONAL STAFFING WAVE · DELTA COST / AIR (2014)" tone="red" />
              <MarkerSplitBar
                title="NON-INSTRUCTIONAL PROFESSIONALS REACHED *20–25%* OF PAYROLL"
                subtitle="Public campus job mix (IPEDS): top executives stayed at 4–6% while compliance, IT, advising & student services surged"
                segments={[
                  { label: "Faculty & Campus Support (~70%)", value: 70, displayValue: "~70%" },
                  { label: "Non-Instructional Pros (20–25%)", value: 25, displayValue: "20–25%", isRed: true },
                  { label: "Executives (4–6%)", value: 5, displayValue: "4–6%" },
                ]}
                surface="cream"
                x={88}
                y={174}
                width={1744}
                height={310}
                startFrame={-12}
                seed={3961}
              />

              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 506,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 32,
                }}
              >
                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderTop: `8px solid ${NBE_COLORS.ink}`,
                    padding: "22px 28px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                    TOP EXECUTIVES · MYTH CHECK
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 6 }}>
                    4–6% OF PUBLIC JOBS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 8, lineHeight: 1.28 }}>
                    Executive ranks remained a small slice of campus employment across IPEDS records.
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderTop: `8px solid ${NBE_COLORS.red}`,
                    padding: "22px 28px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                    COMPLIANCE · IT · HR · ADVISING
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 1.0, marginTop: 6 }}>
                    +2.5–5% / YR (2000–2012)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 8, lineHeight: 1.28 }}>
                    Swelled to a quarter of campus jobs and outnumbered full-time faculty at research schools.
                  </div>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/ep39/graduation_cap_cutout.png"
                items={[
                  { label: "EXECUTIVES", value: "UNDER 6% OF PUBLIC JOBS" },
                  { label: "PROF. STAFF", value: "20–25% OF CAMPUS JOBS", accent: true },
                  { label: "RESEARCH CAMPUSES", value: "OUTNUMBER FT FACULTY", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + B4_S0_DUR + B4_S1_DUR} durationInFrames={B4_S2_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3962}>
            <SafeKicker label="PRIMARY ARCHIVAL FILING · DESROCHERS & KIRSHSTEIN (AIR 2014)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="DELTA COST PROJECT AT AIR · FEDERAL IPEDS BRIEF (FEB 2014)"
              filingMeta="Labor Intensive or Labor Expensive? Changing Staffing and Compensation Patterns in Higher Education"
              excerptLines={[
                {
                  text: "Across research campuses (1990–2012), the ratio of staff per administrator fell roughly 40% (3.5 → 2.2 public; 3.2 → 1.9 private).",
                  highlightPhrase: "fell roughly 40%",
                  highlightColor: "red",
                  highlightFrame: 8,
                },
                {
                  text: "Non-instructional professionals across compliance, IT, HR, and advising grew 2.5–5% annually (2000–12) to 20–25% of campus jobs.",
                  highlightPhrase: "20–25% of campus jobs",
                  highlightColor: "red",
                  highlightFrame: 36,
                },
                {
                  text: "At major research universities, professional non-instructional staff now outnumber full-time faculty while real faculty pay rose 0.0–0.6%/yr.",
                  highlightPhrase: "outnumber full-time faculty",
                  highlightColor: "red",
                  highlightFrame: 64,
                },
              ]}
              marginNote="Payroll shifted outside the classroom!"
              startFrame={-10}
              x={88}
              y={182}
              width={1184}
              rotationDeg={-0.8}
              seed={3962}
            />

            <div
              style={{
                position: "absolute",
                right: 88,
                top: 186,
                width: 520,
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "24px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                  IPEDS RECORD CHECK
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 8 }}>
                  70–80% LABOR
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.86)", marginTop: 10, lineHeight: 1.3 }}>
                  Baumol&apos;s wage pull plus heavier non-instructional staffing locked campus operating budgets high.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderLeft: `8px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "18px 22px",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <Img
                  src={staticFile("media/ep39/diploma_scroll_cutout.png")}
                  style={{ width: 92, height: 76, objectFit: "contain", flexShrink: 0 }}
                />
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    NEXT CHAPTER TWIST
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: "#FAFAF7", marginTop: 3 }}>
                    Brochure sticker prices still hide an 84% illusion.
                  </div>
                </div>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/ep39/desk_calculator_cutout.png"
              items={[
                { label: "SOURCE", value: "DELTA COST / AIR (IPEDS)" },
                { label: "STAFF / ADMIN", value: "-40% RATIO (1990–2012)", accent: true },
                { label: "PROF. SHARE", value: "20–25% OF CAMPUS JOBS", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_S0_DUR + B4_S1_DUR + B4_S2_DUR} durationInFrames={B4_S3_DUR}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3963}>
            <SafeKicker label="THE MASSIVE TWIST · WHAT THE BROCHURE NUMBER HIDES" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "510px 1fr",
                gap: 36,
                alignItems: "stretch",
              }}
            >
              <HeroMetricCard
                tag="AVG PUBLIC GRANT CUT"
                sub="Off $12,290 in-state sticker"
                accent="ink"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  84.4%
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderLeft: `10px solid ${NBE_COLORS.ink}`,
                  padding: "30px 36px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 14,
                  boxShadow: "0 20px 44px rgba(0,0,0,0.32)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                  EVEN WITH HEAVIER STAFFING...
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12 }}>
                  The headline price printed on a university brochure hides a massive sticker-vs-net illusion.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                  Open the College Board pricing ledger to see what freshmen actually pay after $184.4B in grants.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep39/diploma_scroll_cutout.png"
              tag="NEXT EXHIBIT · THE STICKER PRICE ILLUSION"
              caption="How campuses adopted commercial airline pricing — towering list stickers paired with customized aid."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              items={[
                { label: "PUBLISHED PUBLIC", value: "$12,290 STICKER (26–27)" },
                { label: "AVERAGE NET PAID", value: "$1,920 IN-STATE NET", accent: true },
                { label: "NEXT AUDIT", value: "THE STICKER ILLUSION →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
