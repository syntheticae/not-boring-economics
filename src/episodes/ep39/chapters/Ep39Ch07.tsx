import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EditorialHeadlineReveal } from "../../../components/nbe/EditorialTextReveal";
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
  MarkerDonutChart,
  MarkerFlowDiagram,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp39Chapter,
} from "./chapterHelpers";

const CH07 = getEp39Chapter("ch07");
const B1 = getBeat(CH07, "b01_wage_premium_magnet"); // 0..483 (483f)
const B2 = getBeat(CH07, "b02_earnings_gap_math"); // 483..985 (502f)
const B3 = getBeat(CH07, "b03_grad_debt_shift"); // 985..1480 (495f)
const B4 = getBeat(CH07, "b04_forward_bridge"); // 1480..2275 (795f)

/** Beat 1 (483f): S0 broll_13 (176f) + S1 EditorialBarChart cream (152f) + S2 ink joblessness cushion (155f). */
const B1_S0_DUR = 176;
const B1_S1_DUR = 152;
const B1_S2_DUR = Math.max(90, B1.durationFrames - B1_S0_DUR - B1_S1_DUR); // 155f

/** Beat 2 (502f): S0 broll_14 (176f) + S1 EvidenceHighlightCard cream (166f) + S2 crimson inelastic demand (160f). */
const B2_S0_DUR = 176;
const B2_S1_DUR = 166;
const B2_S2_DUR = Math.max(90, B2.durationFrames - B2_S0_DUR - B2_S1_DUR); // 160f

/** Beat 3 (495f): S0 broll_15 split (168f) + S1 cream BA vs Grad debt shift (152f) + S2 MarkerDonutChart ink (175f). */
const B3_S0_DUR = 168;
const B3_S1_DUR = 152;
const B3_S2_DUR = Math.max(90, B3.durationFrames - B3_S0_DUR - B3_S1_DUR); // 175f

/** Beat 4 (795f): S0 4-Force Synthesis Ledger (180f) + S1 Dual-Price Funnel ink (155f) + S2 broll_16 (168f) + S3 CutoutStage crimson (135f) + S4 End-Screen Bridge crimson (157f). */
const B4_S0_DUR = 180;
const B4_S1_DUR = 155;
const B4_S2_DUR = 168;
const B4_S3_DUR = 135;
const B4_S4_DUR = Math.max(100, B4.durationFrames - B4_S0_DUR - B4_S1_DUR - B4_S2_DUR - B4_S3_DUR); // 157f

/**
 * 4 unique disjoint Ch07 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch06:
 * B1_S0(176, broll_13) + B2_S0(176, broll_14) + B3_S0(168, broll_15) + B4_S2(168, broll_16)
 * = 688f (30.2% of 2275f).
 */
export const brollDurationFrames = 688;

const FOUR_FORCE_GEARS = [
  {
    num: "GEAR 01",
    title: "STATE RETREAT",
    stat: "20.9% → 48.8%",
    body: "Public 4-yr student share more than doubled (SHEEO FY25); 24 states still fund less per student than FY08.",
    revealFrame: -6,
    accent: false,
  },
  {
    num: "GEAR 02",
    title: "~60¢ PASS-THROUGH",
    stat: "~60¢ / $1 SUB",
    body: "NY Fed / RFS (2019) across 5,560 schools: higher subsidized federal loan caps fed straight into sticker prices.",
    revealFrame: 34,
    accent: true,
  },
  {
    num: "GEAR 03",
    title: "80% LABOR DISEASE",
    stat: "-40% STAFF / ADMIN",
    body: "Fixed seminar output meets rising skilled pay plus a 20–25% wave of non-instructional campus professionals.",
    revealFrame: 76,
    accent: false,
  },
  {
    num: "GEAR 04",
    title: "$88.9B DISCOUNTING",
    stat: "48% OF ALL GRANTS",
    body: "Airline-style price discrimination posts towering list prices while cutting customized net bills via aid forms.",
    revealFrame: 118,
    accent: true,
  },
] as const;

/** Sequentially slamming 4-Force Synthesis Ledger synchronized to Puck's 4 spoken gears in Ch07 B4 S0. */
const FourForceSynthesisBoard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 184,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 26,
      }}
    >
      {FOUR_FORCE_GEARS.map((gear) => {
        const p = spring({
          frame: Math.max(0, frame - gear.revealFrame),
          fps,
          config: { damping: 14, stiffness: 205, mass: 0.78 },
        });
        const shown = frame >= gear.revealFrame;
        return (
          <div
            key={gear.num}
            style={{
              backgroundColor: NBE_COLORS.receipt,
              border: `3px solid ${NBE_COLORS.ink}`,
              borderTop: `9px solid ${gear.accent ? NBE_COLORS.red : NBE_COLORS.ink}`,
              padding: "22px 28px",
              minHeight: 262,
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 16px 34px rgba(17,17,17,0.12)",
              opacity: shown ? Math.min(1, p * 1.6) : 0.22,
              transform: `translateY(${shown ? ((1 - p) * 20).toFixed(1) : "14"}px) scale(${shown ? (0.96 + p * 0.04).toFixed(4) : "0.96"})`,
            }}
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: 1.5,
                    color: gear.accent ? NBE_COLORS.red : NBE_COLORS.muted,
                  }}
                >
                  {gear.num}
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    backgroundColor: gear.accent ? NBE_COLORS.red : NBE_COLORS.ink,
                    padding: "4px 12px",
                  }}
                >
                  {gear.stat}
                </span>
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 48,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 0.98,
                  marginTop: 10,
                }}
              >
                {gear.title}
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.body,
                  fontSize: 20,
                  fontWeight: 600,
                  color: NBE_COLORS.inkSoft,
                  lineHeight: 1.3,
                  marginTop: 10,
                }}
              >
                {gear.body}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const Ep39Ch07: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + B1_S0_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + B1_S0_DUR + B1_S1_DUR + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + B2_S0_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + B2_S0_DUR + 14, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + B2_S0_DUR + B2_S1_DUR + 6, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
    { frame: B3.startFrame + B3_S0_DUR + B3_S1_DUR + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B4.startFrame + 38, src: "audio/sfx/sfx_card_slap.wav", volume: 0.17, durationFrames: 16 },
    { frame: B4.startFrame + 120, src: "audio/sfx/sfx_card_slap.wav", volume: 0.17, durationFrames: 16 },
    { frame: B4.startFrame + B4_S0_DUR + B4_S1_DUR + B4_S2_DUR + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + B4_S0_DUR + B4_S1_DUR + B4_S2_DUR + B4_S3_DUR + 8, src: "audio/sfx/paper_snap.wav", volume: 0.18, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        silenceDips={[
          { startFrame: B4.startFrame - 10, endFrame: B4.startFrame, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_wage_premium_magnet (0..483, 483f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_13.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · WHY YOU STILL SIGN"
          badgeText="STILL PACKED"
          badgeSub="Tuition tripled in real cash — yet skipping a degree costs more."
          playbackRate={0.84}
          brightness={1.0}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep39/graduation_cap_cutout.png"
            label="EARNINGS MAGNET"
            sublabel="$1,578 / wk median BA pay!"
            position="top-right"
            stickerSize={160}
            startFrame={52}
            durationFrames={B1_S0_DUR - 42}
            seed={3971}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR} durationInFrames={B1_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3972}>
              <SafeKicker label="U.S. BLS EDUCATION PAYS (2025) · MEDIAN WEEKLY EARNINGS (AGE 25+)" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 170 }}>
                <EditorialBarChart
                  title="THE *WAGE PREMIUM MAGNET* KEEPS CAMPUSES PACKED"
                  subtitle="Full-time U.S. wage & salary workers age 25+ (BLS Sept 2026 release) — bachelor's grads earn +63.4% more per week"
                  rows={[
                    { label: "High School Diploma Only (4.3% Unemp.)", value: 966, displayValue: "$966 / wk" },
                    { label: "Bachelor's Degree (2.8% Unemp.)", value: 1578, displayValue: "$1,578 / wk", isRed: true, note: "+63.4% vs HS" },
                    { label: "Master's Degree", value: 1876, displayValue: "$1,876 / wk", isRed: true, note: "+94.2% vs HS" },
                  ]}
                  maxValue={2100}
                  surface="cream"
                  width={1744}
                  height={590}
                  startFrame={-24}
                  seed={3972}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep39/diploma_scroll_cutout.png"
                items={[
                  { label: "HIGH SCHOOL ONLY", value: "$966 / WK (4.3% UNEMP.)" },
                  { label: "BACHELOR'S DEGREE", value: "$1,578 / WK (+63.4%)", accent: true },
                  { label: "MASTER'S DEGREE", value: "$1,876 / WK MEDIAN", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR + B1_S1_DUR} durationInFrames={B1_S2_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3973}>
            <SafeKicker label="THE DOUBLE BUFFER · HIGHER MEDIAN PAY & LOWER JOBLESSNESS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 36,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  minHeight: 390,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    BACHELOR&apos;S DEGREE HOLDERS (AGE 25+)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.98, marginTop: 10 }}>
                    $1,578 / WK · 2.8% U
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.34, marginTop: 14 }}>
                    Higher weekly cash flow pairs with far lower unemployment risk during downturns — turning the diploma into career insurance.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  BLS EDUCATION PAYS (2025 DATA)
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "8px solid rgba(250,250,247,0.72)",
                  padding: "28px 34px",
                  minHeight: 390,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.5 }}>
                    HIGH SCHOOL DIPLOMA ONLY (AGE 25+)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 10 }}>
                    $966 / WK · 4.3% U
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.86)", lineHeight: 1.34, marginTop: 14 }}>
                    Skipping college avoids tuition debt up front — but locks workers into a -$612/week median earnings gap and higher joblessness.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  UNEMPLOYMENT SPREAD: 2.8% VS. 4.3%
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep39/graduation_cap_cutout.png"
              tag="WHY ENROLLMENT NEVER COLLAPSED"
              caption="When the penalty for skipping a degree stays this steep, millions of families keep signing promissory notes."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep39/desk_calculator_cutout.png"
              items={[
                { label: "BA UNEMPLOYMENT", value: "2.8% (2025 BLS)", accent: true },
                { label: "HS UNEMPLOYMENT", value: "4.3% (2025 BLS)" },
                { label: "WEEKLY GAP", value: "+$612 / WK (+63.4%)", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_earnings_gap_math (483..985, 502f) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_14.mp4"
          mode="fullbleed"
          kicker="THE EARNINGS GAP · BLS EDUCATION PAYS 2025"
          badgeText="+63.4% PAY"
          badgeSub="Bachelor's grads earn +$612 more every single week (~$31.8K/yr)."
          playbackRate={0.84}
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="WEEKLY PAY GAP (AGE 25+)"
            unitLabel="BLS 2025"
            bars={[
              { label: "High School Diploma", value: 966, displayValue: "$966 / wk" },
              { label: "Bachelor's (+63.4%)", value: 1578, displayValue: "$1,578 / wk", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={-6}
            durationFrames={B2_S0_DUR + 16}
          />
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={820}
            y={340}
            width={340}
            height={220}
            label="+$612 / WK GROSS GAP"
            color={NBE_COLORS.red}
            startFrame={68}
            durationFrames={B2_S0_DUR - 74}
            seed={3974}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_S0_DUR} durationInFrames={B2_S1_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3975}>
              <SafeKicker label="OFFICIAL FEDERAL RECORD · U.S. BLS EDUCATION PAYS (2025)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="U.S. BUREAU OF LABOR STATISTICS · EDUCATION PAYS (SEPT 2026)"
                filingMeta="Earnings and Unemployment Rates by Educational Attainment — Full-Time Wage & Salary Workers (Age 25+)"
                excerptLines={[
                  {
                    text: "Workers holding a bachelor's degree earned a median $1,578 per week with a 2.8% unemployment rate in 2025.",
                    highlightPhrase: "$1,578 per week",
                    highlightColor: "red",
                    highlightFrame: 8,
                  },
                  {
                    text: "Workers with only a high school diploma earned $966 per week (4.3% unemployment) — a +$612/wk (+63.4%) pay advantage.",
                    highlightPhrase: "+63.4%",
                    highlightColor: "red",
                    highlightFrame: 42,
                  },
                  {
                    text: "That ~$31,800 gross annual spread keeps student demand stubbornly inelastic — giving universities rare pricing power.",
                    highlightPhrase: "stubbornly inelastic",
                    highlightColor: "red",
                    highlightFrame: 78,
                  },
                ]}
                marginNote="~$31.8K / yr gross gap!"
                startFrame={-10}
                x={88}
                y={182}
                width={1184}
                rotationDeg={-0.8}
                seed={3975}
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
                    backgroundColor: NBE_COLORS.ink,
                    color: "#FAFAF7",
                    borderTop: `8px solid ${NBE_COLORS.red}`,
                    padding: "24px 26px",
                    boxShadow: "0 18px 36px rgba(17,17,17,0.18)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    ANNUALIZED GROSS SPREAD
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 8 }}>
                    ~$31,800 / YR
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", marginTop: 10, lineHeight: 1.3 }}>
                    After jumping roughly ~50% between 1980 and 2005 (KC Fed), the college wage premium still anchors demand.
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    padding: "18px 22px",
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <Img
                    src={staticFile("media/ep39/desk_calculator_cutout.png")}
                    style={{ width: 92, height: 76, objectFit: "contain", flexShrink: 0 }}
                  />
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                      INELASTIC DEMAND
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 3 }}>
                      Families sign promissory notes because skipping hurts more.
                    </div>
                  </div>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/ep39/diploma_scroll_cutout.png"
                items={[
                  { label: "BA VS HS PAY", value: "$1,578 VS. $966 / WK" },
                  { label: "WEEKLY ADVANTAGE", value: "+$612 / WK (+63.4%)", accent: true },
                  { label: "UNEMPLOYMENT", value: "2.8% BA VS. 4.3% HS", accent: true },
                ]}
                bottom={68}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + B2_S0_DUR + B2_S1_DUR} durationInFrames={B2_S2_DUR}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3976}>
            <SafeKicker label="THE PRICING POWER LOCK · WHY DEMAND STAYS STUBBORNLY INELASTIC" tone="ink" />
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
                tag="BA WEEKLY PAY ADVANTAGE"
                sub="+$612 / wk before taxes (BLS)"
                accent="ink"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  +63.4%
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
                  RARE MARKET PRICING POWER
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12 }}>
                  Universities hold pricing power few ordinary businesses ever enjoy — so families keep signing.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                  Yet look closely at who is actually carrying the fastest-growing slice of new federal student debt today.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep39/desk_calculator_cutout.png"
              tag="PROMISSORY NOTES & BORROWING SHIFT"
              caption="Next: total annual borrowing fell -38% real from its 2010–11 peak — yet graduate borrowing surged to 48%."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              items={[
                { label: "BA PAY PREMIUM", value: "+63.4% (~$31.8K / YR)" },
                { label: "1980–2005 JUMP", value: "~50% PREMIUM SURGE (KC FED)", accent: true },
                { label: "DEMAND EFFECT", value: "STUBBORNLY INELASTIC", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_grad_debt_shift (985..1480, 495f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_15.mp4"
          mode="split"
          side="left"
          kicker="BORROWING SHIFTED UPWARD · COLLEGE BOARD 2026"
          markerNote="Annual loans fell -38% real — grad share surged!"
          playbackRate={0.86}
          brightness={0.98}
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
                FEDERAL BORROWING LEDGER · 2010–11 → 2025–26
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
                ANNUAL BORROWING FELL -38% REAL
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
                  TOTAL ANNUAL STUDENT LOANS (2025$)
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
                  $168.2B (10–11) → $105.0B (25–26)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Annual inflation-adjusted borrowing cooled sharply from its post-recession peak.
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
                  2024–25 BACHELOR&apos;S GRADUATES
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
                  47% BORROWED · AVG $30,220
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Nearly half of bachelor&apos;s grads still walk out carrying thirty thousand dollars in debt.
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
                  THE UPWARD SHIFT
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Graduate &amp; professional degrees absorbed nearly half of new federal loans.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_S0_DUR} durationInFrames={B3_S1_DUR}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3977}>
            <SafeKicker label="UNDERGRAD VS. GRADUATE BORROWING · COLLEGE BOARD TRENDS 2026" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 36,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `9px solid ${NBE_COLORS.ink}`,
                  padding: "28px 34px",
                  minHeight: 385,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 18px 36px rgba(17,17,17,0.10)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                    BACHELOR&apos;S GRADUATES (2024–25)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 10 }}>
                    47% BORROW · $30,220 AVG
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.34, marginTop: 14 }}>
                    Almost half of bachelor&apos;s graduates finish with loans — while overall annual borrowing declined -38% in real dollars since 2010–11.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 12 }}>
                  TOTAL ANNUAL LOANS: $105.0B (2025–26)
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `9px solid ${NBE_COLORS.red}`,
                  padding: "28px 34px",
                  minHeight: 385,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 18px 36px rgba(17,17,17,0.10)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                    GRADUATE &amp; PROFESSIONAL STUDENTS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 0.98, marginTop: 10 }}>
                    48% OF LOANS · 17% ENROLL.
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.34, marginTop: 14 }}>
                    Borrowing shifted sharply upward: graduate &amp; professional share jumped from 33% up to 48% of annual federal loan volume.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, borderTop: "2px dashed rgba(215,38,30,0.32)", paddingTop: 12 }}>
                  2.8× LOAN CONCENTRATION VS. ENROLLMENT
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep39/graduation_cap_cutout.png"
              tag="DEBT CONCENTRATED AT THE TOP"
              caption="Graduate & professional programs have far looser federal borrowing ceilings — lifting their share from 33% to 48%."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep39/diploma_scroll_cutout.png"
              items={[
                { label: "BA BORROWERS", value: "47% AVG $30,220" },
                { label: "GRAD ENROLLMENT", value: "JUST 17% OF STUDENTS", accent: true },
                { label: "GRAD LOAN SHARE", value: "48% OF FEDERAL LOANS", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_S0_DUR + B3_S1_DUR} durationInFrames={B3_S2_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3978}>
              <SafeKicker label="THE GRADUATE DEBT SHIFT · 48% OF LOANS ON 17% OF ENROLLMENT" tone="red" />
              <MarkerDonutChart
                title="*48%* OF FEDERAL LOANS GO TO JUST *17%* OF STUDENTS"
                subtitle="College Board Trends 2026: Graduate & professional loan share climbed from 33% → 48% of annual federal loans"
                slices={[
                  { label: "Graduate & Prof. Federal Loans (17% Enrollment)", value: 48, displayValue: "48% LOANS", isRed: true },
                  { label: "Undergraduate Federal Loans (83% Enrollment)", value: 52, displayValue: "52% LOANS" },
                ]}
                centerLabel="48%"
                centerSub="GRAD SHARE"
                surface="ink"
                x={120}
                y={170}
                width={1680}
                height={595}
                startFrame={-24}
                seed={3978}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep39/diploma_scroll_cutout.png"
                items={[
                  { label: "ANNUAL BORROWING", value: "-38% REAL ($168.2B → $105B)" },
                  { label: "BA GRAD DEBT (47%)", value: "$30,220 AVERAGE", accent: true },
                  { label: "GRAD SHARE JUMP", value: "33% → 48% (17% ENROLL.)", accent: true },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 4: b04_forward_bridge (1480..2275, 795f) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3979}>
              <SafeKicker label="THE COMPLETE 4-FORCE SYNTHESIS · HOW THE ESCALATOR LOCKED IN" tone="red" />
              <FourForceSynthesisBoard />
              <LowerLedgerAnchor
                cutoutSrc="media/ep39/graduation_cap_cutout.png"
                items={[
                  { label: "FORCE 1 + 2", value: "STATE RETREAT + ~60¢ PASS-THROUGH" },
                  { label: "FORCE 3 + 4", value: "80% COST DISEASE + $88.9B DISCOUNTS", accent: true },
                  { label: "OUTCOME", value: "3.00× REAL STICKER ESCALATOR", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + B4_S0_DUR} durationInFrames={B4_S1_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3980}>
            <SafeKicker label="SYSTEM ARCHITECTURE · A DUAL-PRICE FUNNEL AROUND INELASTIC DEMAND" tone="red" />
            <MarkerFlowDiagram
              title="THE *DUAL-PRICE* HIGHER-EDUCATION FUNNEL"
              subtitle="Not an accidental pricing mistake — four interlocking economic gears sustained by a +63.4% weekly wage premium"
              layout="horizontal"
              nodes={[
                { id: "state", label: "1. STATE CUTS", sub: "48.8% student share" },
                { id: "credit", label: "2. LOAN LOOP", sub: "~60¢ pass-through", isRed: true },
                { id: "labor", label: "3. 80% LABOR", sub: "Cost disease" },
                { id: "disc", label: "4. $88.9B AID", sub: "Dual-price meter", isRed: true },
              ]}
              edges={[
                { from: "state", to: "credit", label: "TUITION SHIFT" },
                { from: "credit", to: "labor", label: "NEW CASH", isRed: true },
                { from: "labor", to: "disc", label: "HIGH STICKER", isRed: true },
                { from: "disc", to: "state", label: "+63.4% DEMAND LOCK" },
              ]}
              surface="ink"
              x={88}
              y={168}
              width={1744}
              height={545}
              startFrame={-12}
              seed={3980}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/diploma_scroll_cutout.png"
              items={[
                { label: "SUPPLY SIDE", value: "STATE RETREAT + 80% LABOR COST" },
                { label: "PRICING SIDE", value: "~60¢ CREDIT + $88.9B DISCOUNTS", accent: true },
                { label: "DEMAND FLOOR", value: "+63.4% WEEKLY WAGE MAGNET", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_S0_DUR + B4_S1_DUR} durationInFrames={B4_S2_DUR}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_16.mp4"
          mode="fullbleed"
          kicker="BEYOND THE QUAD · SAME PRICING PLAYBOOK"
          badgeText="NEXT: HEALTHCARE"
          badgeSub="Third-party payers + rigid supply push hospital bills higher."
          playbackRate={0.86}
          brightness={1.05}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1140}
            y={236}
            width={640}
            height={316}
            label="SAME STICKER-PRICE ILLUSION"
            color={NBE_COLORS.red}
            startFrame={10}
            durationFrames={B4_S2_DUR - 14}
            seed={3981}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_S0_DUR + B4_S1_DUR + B4_S2_DUR} durationInFrames={B4_S3_DUR}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3982}>
              <SafeKicker label="THE SAME PLAYBOOK · HIGHER EDUCATION TO AMERICAN HEALTHCARE" tone="ink" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep39/graduation_cap_cutout.png"
                cutoutWidth={490}
                rotationDeg={-3}
                x={186}
                y={224}
                arrowColor="#FFFFFF"
                noteColor="#FFFFFF"
                startFrame={-10}
                callouts={[
                  {
                    fromX: 1125,
                    fromY: 274,
                    toX: 730,
                    toY: 348,
                    label: "THIRD-PARTY PAYERS",
                    noteX: 1155,
                    noteY: 232,
                    curveOffset: -18,
                    startFrame: -8,
                  },
                  {
                    fromX: 1125,
                    fromY: 466,
                    toX: 745,
                    toY: 478,
                    label: "RIGID SPECIALIST SUPPLY",
                    noteX: 1155,
                    noteY: 424,
                    curveOffset: -4,
                    startFrame: -4,
                  },
                  {
                    fromX: 1125,
                    fromY: 646,
                    toX: 725,
                    toY: 590,
                    label: "SAME STICKER ILLUSION →",
                    noteX: 1155,
                    noteY: 604,
                    curveOffset: 16,
                    startFrame: 0,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep39/desk_calculator_cutout.png"
                items={[
                  { label: "COLLEGE BILLS", value: "3.00× STICKER · 84% GRANT CUT" },
                  { label: "HOSPITAL BILLS", value: "THIRD-PARTY PAYER ILLUSION", accent: true },
                  { label: "UP NEXT", value: "FORENSIC MEDICAL PRICING →", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== CRIMSON END-SCREEN CURIOSITY BRIDGE (2118..2275, 157f) ==================== */}
      <Sequence from={B4.startFrame + B4_S0_DUR + B4_S1_DUR + B4_S2_DUR + B4_S3_DUR} durationInFrames={B4_S4_DUR}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3983}>
            <SafeKicker label="CONTINUE THE PRICING AUDIT · NEXT BREAKDOWN ON SCREEN" tone="ink" />

            {/* Left Column: Crisp Curiosity Teaser Card */}
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 184,
                width: 820,
                height: 496,
                backgroundColor: NBE_COLORS.receipt,
                border: `3px solid ${NBE_COLORS.ink}`,
                borderTop: `10px solid ${NBE_COLORS.ink}`,
                padding: "30px 34px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "12px 12px 0px rgba(17,17,17,0.22)",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: 1.8,
                    color: NBE_COLORS.red,
                  }}
                >
                  NEXT CASE FILE · AMERICAN HEALTHCARE PRICING
                </div>
                <div style={{ marginTop: 14 }}>
                  <EditorialHeadlineReveal
                    text="The Forensic Math Behind *Medical Pricing*"
                    fontSize={46}
                    fontWeight={900}
                    lineHeight={1.08}
                    color={NBE_COLORS.ink}
                    italicColor={NBE_COLORS.red}
                    startFrame={-12}
                  />
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.body,
                    fontSize: 22,
                    fontWeight: 600,
                    color: NBE_COLORS.inkSoft,
                    lineHeight: 1.35,
                    marginTop: 16,
                  }}
                >
                  When third-party payers collide with rigid specialist supply inside American healthcare, the exact same sticker-price illusion pushes hospital bills even higher.
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderTop: "2px dashed rgba(17,17,17,0.22)",
                  paddingTop: 16,
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 18,
                    fontWeight: 800,
                    color: NBE_COLORS.ink,
                    letterSpacing: 0.8,
                  }}
                >
                  CLICK THE BREAKDOWN ON YOUR RIGHT
                </div>
                <div
                  style={{
                    backgroundColor: NBE_COLORS.ink,
                    color: "#FFFFFF",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 17,
                    fontWeight: 800,
                    padding: "8px 18px",
                    letterSpacing: 1.2,
                  }}
                >
                  UP NEXT →
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep39/diploma_scroll_cutout.png"
              tag="TUITION → HOSPITAL CHARGE MASTERS"
              caption="Same dual-price structure: towering list invoices paired with opaque negotiated discounts."
              left={88}
              bottom={242}
              width={820}
            />

            {/* Right Column: Clean Empty 16:9 Registration Frame for YouTube End-Screen Card */}
            <div
              style={{
                position: "absolute",
                right: 88,
                top: 184,
                width: 840,
                height: 654,
                backgroundColor: "rgba(17,17,17,0.26)",
                border: "3px dashed rgba(250,250,247,0.68)",
                boxSizing: "border-box",
                padding: "22px 34px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: 1.8,
                    color: "#FFFFFF",
                  }}
                >
                  UP NEXT · HEALTHCARE PRICING AUDIT
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: 1.4,
                    color: "rgba(250,250,247,0.82)",
                  }}
                >
                  16:9 END-SCREEN TARGET
                </span>
              </div>

              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: 432,
                  border: "2px solid rgba(250,250,247,0.34)",
                  backgroundColor: "rgba(17,17,17,0.18)",
                }}
              >
                <div style={{ position: "absolute", top: -3, left: -3, width: 26, height: 26, borderTop: "5px solid #FFFFFF", borderLeft: "5px solid #FFFFFF" }} />
                <div style={{ position: "absolute", top: -3, right: -3, width: 26, height: 26, borderTop: "5px solid #FFFFFF", borderRight: "5px solid #FFFFFF" }} />
                <div style={{ position: "absolute", bottom: -3, left: -3, width: 26, height: 26, borderBottom: "5px solid #FFFFFF", borderLeft: "5px solid #FFFFFF" }} />
                <div style={{ position: "absolute", bottom: -3, right: -3, width: 26, height: 26, borderBottom: "5px solid #FFFFFF", borderRight: "5px solid #FFFFFF" }} />
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  color: "rgba(250,250,247,0.86)",
                  letterSpacing: 1.1,
                }}
              >
                <span>NOT BORING ECONOMICS</span>
                <span>MEDICAL PRICING CASE FILE</span>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              items={[
                { label: "4-FORCE LEDGER", value: "STATE · ~60¢ · 80% LABOR · $88.9B" },
                { label: "NEXT PARALLEL", value: "THIRD-PARTY HEALTHCARE BILLS", accent: true },
                { label: "CONTINUE AUDIT", value: "MEDICAL PRICING MATH →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
