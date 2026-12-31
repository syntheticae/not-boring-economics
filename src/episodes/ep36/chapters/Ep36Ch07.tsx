import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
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
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { BubbleReEntryTrapBoard } from "../../../components/nbe/BubbleReEntryTrapBoard";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp36Chapter,
} from "./chapterHelpers";

const CH07 = getEp36Chapter("ch07");
const B1 = getBeat(CH07, "b01_leverage_not_iq"); // 0..537 (537f)
const B2 = getBeat(CH07, "b02_social_proof_trap"); // 537..1058 (521f)
const B3 = getBeat(CH07, "b03_modern_echo_loop"); // 1058..1687 (629f)
const B4 = getBeat(CH07, "b04_end_screen_bridge"); // 1687..2341 (654f)

/** Beat 1 (537f): broll_14 hand charting market desk (240f, 2 phases) + ink Fatio 1724 Letter EvidenceHighlightCard (152f) + ink IQ vs Envy callout-pin (145f). */
const S1_A = 240;
const S1_A_P1 = 120;
const S1_A_P2 = S1_A - S1_A_P1; // 120f
const S1_B = 152;
const S1_C = Math.max(60, B1.durationFrames - S1_A - S1_B); // 145f

/** Beat 2 (521f): cream EditorialBarChart (148f) + cream BubbleReEntryTrapBoard (135f) + cream Two-Trap Cards (128f) + cream MarkerSplitBar (110f). */
const S2_A = 148;
const S2_B = 135;
const S2_C = 128;
const S2_D = Math.max(60, B2.durationFrames - S2_A - S2_B - S2_C); // 110f

/** Beat 3 (629f): broll_15 City of London financial district (245f, 2 phases) + ink MarkerFlowDiagram (148f) + ink Mania Anatomy PnLStatement (122f) + ink Liquidity Law HeroMetricCard (114f). */
const S3_A = 245;
const S3_A_P1 = 125;
const S3_A_P2 = S3_A - S3_A_P1; // 120f
const S3_B = 148;
const S3_C = 122;
const S3_D = Math.max(60, B3.durationFrames - S3_A - S3_B - S3_C); // 114f

/** Beat 4 (654f): broll_16 modern financial analysts (235f, 2 phases) + cream Bridge Setup (154f) + cream End-Screen Bridge Card with clean empty right-side YouTube target frame (265f). */
const S4_A = 235;
const S4_A_P1 = 120;
const S4_A_P2 = S4_A - S4_A_P1; // 115f
const S4_B = 154;
const S4_C = Math.max(60, B4.durationFrames - S4_A - S4_B); // 265f

/**
 * 3 unique allocated Ch07 daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch06:
 * S1_A(240, broll_14) + S3_A(245, broll_15) + S4_A(235, broll_16) = 720f (30.8% of 2341f).
 */
export const brollDurationFrames = 720;

export const Ep36Ch07: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1_A + 8, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B4.startFrame + S4_A + S4_B + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + S4_B + 12, src: "audio/sfx/paper_snap.wav", volume: 0.19, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.36}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        silenceDips={[
          {
            startFrame: B4.startFrame + S4_A + S4_B - 12,
            endFrame: B4.startFrame + S4_A + S4_B,
            fadeFrames: 5,
          },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_leverage_not_iq (0..537) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_14.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · WHY LEVERAGE BEATS GENIUS EVERY CENTURY"
          badgeText="SEPT 14, 1724"
          badgeSub="Four years later, Newton still avoided markets altogether."
          playbackRate={0.66}
          brightness={1.06}
        >
          <Sequence from={0} durationInFrames={S1_A_P1}>
            <BrollStickerPopupNBE
              stickerSrc="media/ep36/newton_bust_cutout.png"
              label="APRIL GENIUS"
              sublabel="Spotted bubble at £350!"
              position="top-right"
              stickerSize={170}
              startFrame={-6}
              durationFrames={S1_A_P1 + 20}
              seed={3671}
            />
          </Sequence>
          <Sequence from={S1_A_P1} durationInFrames={S1_A_P2}>
            <BrollStickerPopupNBE
              stickerSrc="media/ep36/share_cert_cutout.png"
              label="JUNE ENVY"
              sublabel="Peer gains broke discipline!"
              position="top-right"
              stickerSize={170}
              startFrame={-6}
              durationFrames={S1_A_P2 + 20}
              seed={3672}
            />
          </Sequence>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3673}>
            <SafeKicker label="PRIVATE CONFESSION · NEWTON TO FATIO DE DUILLIER (14 SEPT 1724)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="Isaac Newton Letter to Nicolas Fatio de Duillier · 14 Sept 1724"
              filingMeta="ODLYZKO (2019), ROYAL SOCIETY NOTES & RECORDS · WRITTEN FOUR YEARS AFTER THE CRASH"
              excerptLines={[
                {
                  text: "I lost very much by the South Sea company which makes my pockets empty, & my mind averse from dealing in these matters.",
                  highlightPhrase: "pockets empty, & my mind averse",
                  highlightColor: "red",
                  highlightFrame: -6,
                },
                {
                  text: "Raw intelligence spotted an overpriced bubble in April (£350 exit), yet intelligence offers zero immunity against watching neighbors double their wealth in June.",
                  highlightPhrase: "watching neighbors double their wealth in June",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
              ]}
              marginNote="IQ spots a bubble — it cannot cure peer envy!"
              x={140}
              y={174}
              width={1640}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/newton_bust_cutout.png"
              items={[
                { label: "LETTER DATE", value: "14 SEPTEMBER 1724" },
                { label: "NEWTON'S ADMISSION", value: "'POCKETS EMPTY & MIND AVERSE'", accent: true },
                { label: "MARKET RULE", value: "DISCIPLINE > RAW IQ", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A + S1_B} durationInFrames={S1_C}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3674}>
            <SafeKicker label="THE INTELLIGENCE PARADOX · APRIL LOGIC VS JUNE ENVY" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep36/newton_bust_cutout.png"
              cutoutWidth={520}
              rotationDeg={-2.5}
              x={186}
              y={224}
              arrowColor={NBE_SURFACES.ink.accentText}
              noteColor="#FAFAF7"
              startFrame={-10}
              callouts={[
                {
                  fromX: 1140,
                  fromY: 266,
                  toX: 730,
                  toY: 348,
                  label: "APR: SPOTTED BUBBLE",
                  noteX: 1170,
                  noteY: 236,
                  curveOffset: -20,
                  startFrame: -8,
                },
                {
                  fromX: 1140,
                  fromY: 462,
                  toX: 745,
                  toY: 478,
                  label: "JUN: PEER ENVY HIT",
                  noteX: 1170,
                  noteY: 432,
                  curveOffset: -6,
                  startFrame: -4,
                },
                {
                  fromX: 1140,
                  fromY: 646,
                  toX: 725,
                  toY: 590,
                  label: "1724: 'MIND AVERSE'",
                  noteX: 1170,
                  noteY: 616,
                  curveOffset: 18,
                  startFrame: 0,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/mint_scale_cutout.png"
              items={[
                { label: "ROYAL MINT MASTER", value: "27 YEARS · FINANCIAL PRO" },
                { label: "APRIL EXIT", value: ">£20,000 PROFIT BOOKED" },
                { label: "JUNE REVERSAL", value: "RE-BOUGHT AT 2× EXIT", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_social_proof_trap (537..1058) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={S2_A}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3675}>
              <SafeKicker label="LIQUIDITY DISCIPLINE SCORECARD · AUDITED 1720 OUTCOMES" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 170 }}>
                <EditorialBarChart
                  title="LIQUIDITY DISCIPLINE DECIDED *WHO SURVIVED* 1720"
                  subtitle="Audited 1720 returns (Temin & Voth 2004 AER · Bank of England Archive · Odlyzko 2019 Royal Society)"
                  rows={[
                    {
                      label: "Hoare's Bank (Liquid Exit)",
                      value: 103,
                      displayValue: "+103% GAIN",
                      note: "54 timed trades · sold Sept 1 & 12 before Sword Blade collapsed",
                    },
                    {
                      label: "Thomas Guy (Scaled Exit)",
                      value: 92,
                      displayValue: "+£175K GAIN",
                      note: "Sold 54,040 shares Apr–Jun (£340→£600) · endowed Guy's Hospital",
                    },
                    {
                      label: "Newton (Illiquid Lock-In)",
                      value: 88,
                      displayValue: "-£11K/-£20K",
                      isRed: true,
                      note: "Converted Long Annuities Jul 27 + 4th Sub Aug 24 · zero sales",
                    },
                  ]}
                  maxValue={115}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={600}
                  startFrame={-12}
                  rowStaggerFrames={5}
                  barDurationFrames={14}
                  seed={3675}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/marble_bank_cutout.png"
                items={[
                  { label: "HOARE'S BANK", value: "+103% UNLEVERAGED", accent: true },
                  { label: "THOMAS GUY", value: "+£175K SCALED EXIT" },
                  { label: "NEWTON LOCK-IN", value: "-£11K DIRECT / £20K+ TOTAL", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A} durationInFrames={S2_B}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3676}>
            <SafeKicker label="THE TWO-STAGE TRAP · PEER REGRET + ILLIQUID LOCK-IN" tone="red" />
            <div style={{ position: "absolute", left: 120, top: 174 }}>
              <BubbleReEntryTrapBoard
                width={1680}
                startFrame={-12}
                stampFrame={6}
                sourceTag="TEMIN & VOTH (2004, AER) · ODLYZKO (2019) · LIQUIDITY VS. LOCK-IN AUDIT"
                modelBadge="TWO-TRAP AUTOPSY"
                headline="Trap 1: *Peer Regret.* Trap 2: *Locked Capital.*"
                leftHeader="1. LIQUIDITY WINDOW VS. LOCK-IN (1720)"
                leftBadge="EXIT WINDOW CLOSED AUG 18"
                curveFormulaLabel="SURVIVAL FACTOR"
                curveFormulaValue="LIQUIDITY BEAT RAW IQ"
                conduitTopLabel="TWO TRAPS COLLIDE"
                conduitCenterBadge="ENVY + LOCK"
                conduitBottomLabel="DOORS JAMMED SEPT 24"
                rightHeader="2. LIQUID EXITS VS. LOCKED CAPITAL"
                rightBadge="1720 BENCHMARK"
                outcomeRows={[
                  {
                    label: "1. HOARE'S BANK (LIQUID MOMENTUM)",
                    tag: "STAYED LIQUID",
                    detail: "54 trades; exited Sept 1 (£745–£773) & Sept 12 (£630) before Sword Blade failed",
                    barPct: 92,
                    valuePill: "+103% GAIN",
                  },
                  {
                    label: "2. THOMAS GUY (SCALED SPRING EXIT)",
                    tag: "ZERO RE-BUY",
                    detail: "Unloaded 54,040 stock Apr–Jun (£340→£600); endowed Guy's Hospital (>£200K)",
                    barPct: 84,
                    valuePill: "+£175K GAIN",
                  },
                  {
                    label: "3. NEWTON (PEER ENVY + ILLIQUID LOCK)",
                    tag: "DOORS JAMMED",
                    detail: "Converted Long Annuities Jul 27 & joined 4th Sub Aug 24 — zero sales after Jun 14",
                    barPct: 96,
                    valuePill: "LOCKED IN",
                    isHeroRed: true,
                  },
                ]}
                metrics={[
                  { label: "TRAP 1 · PSYCHOLOGY", value: "PEER REGRET", sub: "Watching neighbors double cash after a smart £350 exit" },
                  { label: "TRAP 2 · STRUCTURE", value: "ILLIQUIDITY", sub: "Long Annuity swap + 4th Sub locked capital before crash", isRed: true },
                  { label: "1720 SURVIVAL EDGE", value: "STAY LIQUID", sub: "Hoare's Bank cleared >£28,000 total watching credit snaps" },
                ]}
                stampLabel="DOORS JAMMED"
                stampSub="ANNUITIES + 4TH SUB LOCKED"
                footerLeft="Raw intelligence spotted the bubble in April; staying liquid separated winners from peak buyers in September"
                footerRight="LIQUIDITY LAW"
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A + S2_B} durationInFrames={S2_C}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3677}>
            <SafeKicker label="HOW THE DOORS JAMMED · TWO CONSECUTIVE MISTAKES" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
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
                  minHeight: 460,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 18px 36px rgba(17,17,17,0.12)",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      letterSpacing: 1.8,
                      color: NBE_COLORS.muted,
                    }}
                  >
                    TRAP 01 · SOCIAL-PROOF REGRET
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: 14,
                      gap: 18,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: 58,
                        fontWeight: 700,
                        color: NBE_COLORS.ink,
                        lineHeight: 0.96,
                      }}
                    >
                      SMART EXIT
                      <br />
                      HURTS MOST
                    </div>
                    <Img
                      src={staticFile("media/ep36/share_cert_cutout.png")}
                      style={{
                        width: 146,
                        height: 118,
                        objectFit: "contain",
                        flexShrink: 0,
                        filter: "drop-shadow(0 10px 18px rgba(17,17,17,0.18))",
                      }}
                    />
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 22,
                      fontWeight: 600,
                      color: NBE_COLORS.inkSoft,
                      lineHeight: 1.32,
                      marginTop: 18,
                    }}
                  >
                    Exiting near £350 looked brilliant in May — until watching friends double up to £700 triggered June 14 FOMO.
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 18,
                    fontWeight: 800,
                    color: NBE_COLORS.ink,
                    borderTop: "1.5px dashed rgba(17,17,17,0.22)",
                    paddingTop: 14,
                  }}
                >
                  JUNE 14: LIQUIDATED BANK ANNUITIES IN ONE DAY
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `9px solid ${NBE_COLORS.red}`,
                  padding: "28px 34px",
                  minHeight: 460,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 18px 36px rgba(17,17,17,0.12)",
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
                    TRAP 02 · ILLIQUID LOCK-IN
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: 14,
                      gap: 18,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: 58,
                        fontWeight: 700,
                        color: NBE_COLORS.red,
                        lineHeight: 0.96,
                      }}
                    >
                      LOCKED IN A
                      <br />
                      BURNING ROOM
                    </div>
                    <Img
                      src={staticFile("media/ep36/mint_scale_cutout.png")}
                      style={{
                        width: 146,
                        height: 118,
                        objectFit: "contain",
                        flexShrink: 0,
                        filter: "drop-shadow(0 10px 18px rgba(17,17,17,0.18))",
                      }}
                    />
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 22,
                      fontWeight: 600,
                      color: NBE_COLORS.inkSoft,
                      lineHeight: 1.32,
                      marginTop: 18,
                    }}
                  >
                    Converting Long Annuities (Jul 27) and signing onto the 4th Subscription (Aug 24) trapped capital right as credit snapped.
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 18,
                    fontWeight: 800,
                    color: NBE_COLORS.red,
                    borderTop: "1.5px dashed rgba(215,38,30,0.32)",
                    paddingTop: 14,
                  }}
                >
                  BOOKS SHUT JUN 23–AUG 22 · ZERO SALES AFTER JUN 14
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/share_cert_cutout.png"
              items={[
                { label: "TRAP 1", value: "PEER REGRET AFTER EARLY EXIT" },
                { label: "TRAP 2", value: "ANNUITY + INSTALLMENT LOCK-IN", accent: true },
                { label: "RESULT", value: "TRAPPED WHEN CREDIT SNAPPED", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A + S2_B + S2_C} durationInFrames={S2_D}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3678}>
            <SafeKicker label="LIQUIDITY CONTRAST · FLEXIBLE CASH VS LOCKED SCRIP" tone="red" />
            <MarkerSplitBar
              title="HOARE'S STAYED *LIQUID* — NEWTON SCALED UP AT THE TOP"
              subtitle="Capital posture heading into September 1720's liquidity crunch (Temin & Voth 2004 AER vs. Odlyzko 2019)"
              segments={[
                { label: "Hoare's Bank: Liquid Cash Exit (Sept 1–12)", value: 67, displayValue: "+103% SAFE" },
                { label: "Newton: Illiquid Annuities + 4th Sub", value: 33, displayValue: "TRAPPED", isRed: true },
              ]}
              surface="cream"
              x={88}
              y={180}
              width={1744}
              height={320}
              startFrame={-12}
              seed={3678}
            />
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="LIQUIDITY BEATS CONVICTION"
              caption="Hoare's Bank kept every share tradable and exited Sept 1 & 12; Newton locked steady annuities just before credit froze."
              left={88}
              bottom={268}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/mint_scale_cutout.png"
              items={[
                { label: "HOARE'S EXIT", value: "SEPT 1 (£745–£773) & SEPT 12" },
                { label: "NEWTON AUG 24", value: "BOUGHT 4TH SUB (£1,000 DOWN)", accent: true },
                { label: "GAP", value: "LIQUIDITY VS LOCK-IN", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_modern_echo_loop (1058..1687) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_15.mp4"
          mode="fullbleed"
          kicker="THREE CENTURIES LATER · SAME CREDIT ARCHITECTURE"
          badgeText="MODERN ECHO"
          badgeSub="Same leverage playbook — different century, same credit snap."
          playbackRate={0.64}
          brightness={1.14}
        >
          <Sequence from={0} durationInFrames={S3_A_P1}>
            <BrollFloatingStatChartNBE
              title="1720 LEVERAGE BLUEPRINT"
              unitLabel="RECURRING MECHANICS"
              bars={[
                { label: "Self-Collateral Loans", value: 11, displayValue: ">£11M LENT", isRed: true },
                { label: "Margin Down Payment", value: 10, displayValue: "10% DOWN" },
                { label: "MP Insider Subscribers", value: 5.78, displayValue: "578 MPs" },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={S3_A_P1 + 20}
            />
          </Sequence>
          <Sequence from={S3_A_P1} durationInFrames={S3_A_P2}>
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/marble_bank_cutout.png"
              label="LIQUIDITY SNAP"
              sublabel="Exposes every locked book!"
              position="top-right"
              stickerSize={170}
              startFrame={-6}
              durationFrames={S3_A_P2 + 20}
              seed={3679}
            />
          </Sequence>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3680}>
              <SafeKicker label="THE TIMELESS BUBBLE MACHINE · 1720 TO MODERN MARKETS" tone="red" />
              <MarkerFlowDiagram
                title="STRIP AWAY THE WIGS: THE *EXACT SAME* LOOP"
                subtitle="Self-collateralized loans + thin deposits + insider cheerleading inflate prices — until one liquidity squeeze snaps backward"
                layout="horizontal"
                nodes={[
                  { id: "loans", label: "SELF-LOANS", sub: ">£11M own stock" },
                  { id: "margin", label: "10% MARGIN", sub: "Tiny cash deposit", isRed: true },
                  { id: "snap", label: "CREDIT SNAP", sub: "Chain reverses", isRed: true },
                ]}
                edges={[
                  { from: "loans", to: "margin", label: "DETACHED BIDS" },
                  { from: "margin", to: "snap", label: "SQUEEZE HITS", isRed: true },
                  { from: "snap", to: "loans", label: "FORCED DUMP", isRed: true },
                ]}
                surface="ink"
                x={88}
                y={168}
                width={1744}
                height={560}
                startFrame={-12}
                seed={3680}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep36/share_cert_cutout.png"
                items={[
                  { label: "PILLAR 1", value: ">£11M SELF-LOANS" },
                  { label: "PILLAR 2", value: "10%–20% THIN MARGIN", accent: true },
                  { label: "PILLAR 3", value: "578 MPs / INSIDER HYPE", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B} durationInFrames={S3_C}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3681}>
            <SafeKicker label="THE 3-PILLAR MANIA CHECKLIST · 1720 ARCHIVAL RECEIPTS" tone="red" />
            <PnLStatement
              filingTag="DALE, JOHNSON & TANG (2005 EHR) · HARRIS (1994 JEH)"
              title="Three Ingredients of Every Leverage Mania"
              period="1720 MODEL"
              unitNote="(Verified 1720 South Sea archival figures)"
              valueColLabel="1720 SCALE"
              pctColLabel="MECHANISM"
              x={140}
              y={178}
              width={1640}
              rotationDeg={-0.3}
              startFrame={-24}
              framesPerRow={4}
              circleRowIndex={3}
              circleStartFrame={4}
              rows={[
                {
                  label: "1. Company lends cash against its own surging shares (4%–5%)",
                  value: ">£11.0M",
                  pct: "SELF-LOANS",
                },
                {
                  label: "2. Installment subscriptions sold on thin upfront deposits",
                  value: "10%–20%",
                  pct: "LEVERAGE",
                },
                {
                  label: "3. Political insiders turned into loud market cheerleaders",
                  value: "578 MPs",
                  pct: "£574.5K BRIBES",
                },
                {
                  label: "4. Sudden credit squeeze snaps the entire chain backward",
                  value: "-88%",
                  pct: "LIQUIDITY SNAP",
                  isTotal: true,
                  highlightRed: true,
                },
              ]}
              footnote="Sources: Dale, Johnson & Tang (2005 EHR); Oxford Newton & the Mint; Harris (1994 JEH)."
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gavel_cutout.png"
              items={[
                { label: "OFF-BOOKS STOCK", value: "£574,500 TO ELITES" },
                { label: "CHANCELLOR AISLABIE", value: "£20K BRIBE → TOWER", accent: true },
                { label: "FINAL EXPOSER", value: "SUDDEN LIQUIDITY SQUEEZE", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B + S3_C} durationInFrames={S3_D}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3682}>
            <SafeKicker label="THE CENTURY-PROOF TAKEAWAY · LIQUIDITY OVER GENIUS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 210,
                display: "grid",
                gridTemplateColumns: "520px 1fr",
                gap: 36,
                alignItems: "stretch",
              }}
            >
              <HeroMetricCard
                tag="THE REAL SURVIVAL RULE"
                sub="Works in 1720 Exchange Alley and modern markets alike"
                accent="red"
                width={520}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  STAY LIQUID
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderLeft: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "30px 36px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 24,
                  boxShadow: "0 20px 44px rgba(0,0,0,0.36)",
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      letterSpacing: 1.6,
                      color: NBE_SURFACES.ink.accentText,
                    }}
                  >
                    PRICES DETACH — UNTIL CREDIT SNAPS
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.serif,
                      fontSize: 42,
                      fontWeight: 800,
                      color: "#FAFAF7",
                      lineHeight: 1.12,
                      marginTop: 10,
                    }}
                  >
                    When the squeeze hits, markets don&apos;t grade IQ — they expose who stayed liquid.
                  </div>
                </div>
                <Img
                  src={staticFile("media/ep36/mint_scale_cutout.png")}
                  style={{
                    width: 164,
                    height: 150,
                    objectFit: "contain",
                    flexShrink: 0,
                    filter: "drop-shadow(0 14px 24px rgba(0,0,0,0.46))",
                  }}
                />
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "DETACHED PRICES", value: "LAST FOR MONTHS" },
                { label: "THE TRIGGER", value: "ONE LIQUIDITY SQUEEZE", accent: true },
                { label: "WHO SURVIVES", value: "LIQUID EXITORS", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_end_screen_bridge (1687..2341) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_16.mp4"
          mode="fullbleed"
          kicker="FROM 1720 MANIA TO MODERN SUBSCRIPTION MATH"
          badgeText="OPTIMISM GAP"
          badgeSub="Modern subscription giants turn human optimism into margins."
          playbackRate={0.67}
          brightness={1.14}
        >
          <Sequence from={0} durationInFrames={S4_A_P1}>
            <BrollStickerPopupNBE
              stickerSrc="media/ep36/newton_bust_cutout.png"
              label="1720 BLIND SPOT"
              sublabel="Human bias outlasts IQ!"
              position="top-right"
              stickerSize={168}
              startFrame={-6}
              durationFrames={S4_A_P1 + 20}
              seed={3683}
            />
          </Sequence>
          <Sequence from={S4_A_P1} durationInFrames={S4_A_P2}>
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/thermal_receipt_cutout.png"
              label="MODERN RIDDLE"
              sublabel="Engineered optimism gap!"
              position="top-right"
              stickerSize={168}
              startFrame={-6}
              durationFrames={S4_A_P2 + 20}
              seed={3684}
            />
          </Sequence>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3685}>
            <SafeKicker label="THE NEXT RIDDLE ON THE LEDGER · OPTIMISM VS BEHAVIOR" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 184,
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
                  padding: "26px 32px",
                  minHeight: 390,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 18px 36px rgba(17,17,17,0.12)",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      letterSpacing: 1.8,
                      color: NBE_COLORS.muted,
                    }}
                  >
                    1720 LONDON · ACCIDENTAL BLIND SPOT
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 56,
                      fontWeight: 700,
                      color: NBE_COLORS.ink,
                      lineHeight: 0.98,
                      marginTop: 12,
                    }}
                  >
                    NEWTON&apos;S FOMO
                    <br />
                    RE-ENTRY GAP
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 21,
                      fontWeight: 600,
                      color: NBE_COLORS.inkSoft,
                      lineHeight: 1.32,
                      marginTop: 16,
                    }}
                  >
                    A single emotional blind spot turned a £20,000 spring profit into a locked peak position.
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 17,
                    fontWeight: 800,
                    color: NBE_COLORS.ink,
                    borderTop: "1.5px dashed rgba(17,17,17,0.22)",
                    paddingTop: 12,
                  }}
                >
                  HUMAN OPTIMISM BEAT PURE MATHEMATICS
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `9px solid ${NBE_COLORS.red}`,
                  padding: "26px 32px",
                  minHeight: 390,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 18px 36px rgba(17,17,17,0.12)",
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
                    TODAY · DELIBERATELY ENGINEERED
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 56,
                      fontWeight: 700,
                      color: NBE_COLORS.red,
                      lineHeight: 0.98,
                      marginTop: 12,
                    }}
                  >
                    SUBSCRIPTION
                    <br />
                    OPTIMISM ENGINE
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 21,
                      fontWeight: 600,
                      color: NBE_COLORS.inkSoft,
                      lineHeight: 1.32,
                      marginTop: 16,
                    }}
                  >
                    Today&apos;s biggest subscription giants build entire balance sheets on the gap between sign-up optimism and actual usage.
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 17,
                    fontWeight: 800,
                    color: NBE_COLORS.red,
                    borderTop: "1.5px dashed rgba(215,38,30,0.32)",
                    paddingTop: 12,
                  }}
                >
                  MASSIVE RECURRING MARGINS YEAR AFTER YEAR
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep36/newton_bust_cutout.png"
              tag="1720 → MODERN SUBSCRIPTIONS"
              caption="Same gap between optimistic intent and real behavior — now engineered into corporate recurring cash flows."
              left={88}
              bottom={250}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "1720 ARCHIVE", value: "EMOTIONAL BLIND SPOT" },
                { label: "MODERN RIDDLE", value: "ENGINEERED OPTIMISM GAP", accent: true },
                { label: "NEXT AUDIT", value: "WAITING ON YOUR SCREEN", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== END-SCREEN BRIDGE CARD (2076..2341, 265f) ==================== */}
      {/* Left: Curiosity takeaway + CutoutSpecimenStrip · Right: Clean empty framed YouTube End-Screen target box */}
      <Sequence from={B4.startFrame + S4_A + S4_B} durationInFrames={S4_C}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3686}>
              <SafeKicker label="CONTINUE THE FORENSIC LEDGER · NEXT EPISODE ON SCREEN" tone="red" />

              {/* Left Column: Curiosity Takeaway Card */}
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  top: 184,
                  width: 820,
                  height: 510,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "30px 34px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "10px 10px 0px rgba(17,17,17,0.12)",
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
                    NEXT FORENSIC BREAKDOWN · BEHAVIORAL ECONOMICS
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.serif,
                      fontSize: 48,
                      fontWeight: 900,
                      color: NBE_COLORS.ink,
                      lineHeight: 1.08,
                      marginTop: 14,
                    }}
                  >
                    How Subscription Giants Monetize Human Optimism
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 22,
                      fontWeight: 600,
                      color: NBE_COLORS.inkSoft,
                      lineHeight: 1.36,
                      marginTop: 18,
                    }}
                  >
                    Newton fell into a behavioral blind spot by accident. Modern subscription models engineer that exact gap between optimism and real behavior to mint recurring margins.
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "2px dashed rgba(17,17,17,0.22)",
                    paddingTop: 18,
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
                    FULL AUDIT ON YOUR RIGHT
                  </div>
                  <div
                    style={{
                      backgroundColor: NBE_COLORS.red,
                      color: "#FFFFFF",
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 17,
                      fontWeight: 800,
                      padding: "8px 18px",
                      letterSpacing: 1.2,
                    }}
                  >
                    WATCH NEXT →
                  </div>
                </div>
              </div>

              {/* Left Bottom: CutoutSpecimenStrip */}
              <CutoutSpecimenStrip
                src="media/ep36/newton_bust_cutout.png"
                tag="SAME BIAS · DIFFERENT LEDGER"
                caption="From 1720 South Sea FOMO to modern recurring-margin engines built on optimistic sign-ups."
                left={88}
                bottom={230}
                width={820}
              />

              {/* Right Column: Clean Empty Framed YouTube End-Screen Target Zone (ZERO overlapping text inside!) */}
              <div
                style={{
                  position: "absolute",
                  right: 88,
                  top: 184,
                  width: 840,
                  height: 666,
                  backgroundColor: "rgba(255,255,255,0.52)",
                  border: `3px dashed rgba(17,17,17,0.34)`,
                  boxSizing: "border-box",
                  padding: "24px 36px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 14,
                      fontWeight: 800,
                      letterSpacing: 1.8,
                      color: NBE_COLORS.red,
                    }}
                  >
                    UP NEXT · YOUTUBE END SCREEN
                  </span>
                  <span
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: 1.4,
                      color: NBE_COLORS.muted,
                    }}
                  >
                    16:9 VIDEO TARGET
                  </span>
                </div>

                {/* Clean Empty 16:9 Inner Registration Frame for YouTube End-Screen Video Overlay */}
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: 432,
                    border: "2px solid rgba(17,17,17,0.16)",
                    backgroundColor: "rgba(250,250,247,0.45)",
                  }}
                >
                  <div style={{ position: "absolute", top: -3, left: -3, width: 26, height: 26, borderTop: `5px solid ${NBE_COLORS.red}`, borderLeft: `5px solid ${NBE_COLORS.red}` }} />
                  <div style={{ position: "absolute", top: -3, right: -3, width: 26, height: 26, borderTop: `5px solid ${NBE_COLORS.red}`, borderRight: `5px solid ${NBE_COLORS.red}` }} />
                  <div style={{ position: "absolute", bottom: -3, left: -3, width: 26, height: 26, borderBottom: `5px solid ${NBE_COLORS.red}`, borderLeft: `5px solid ${NBE_COLORS.red}` }} />
                  <div style={{ position: "absolute", bottom: -3, right: -3, width: 26, height: 26, borderBottom: `5px solid ${NBE_COLORS.red}`, borderRight: `5px solid ${NBE_COLORS.red}` }} />
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: NBE_COLORS.muted,
                    letterSpacing: 1.1,
                  }}
                >
                  <span>NOT BORING ECONOMICS · ARCHIVE</span>
                  <span>FORENSIC CASE FILE</span>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/marble_bank_cutout.png"
                items={[
                  { label: "1720 VERDICT", value: "LIQUIDITY BEATS IQ" },
                  { label: "MODERN PARALLEL", value: "OPTIMISM-GAP MARGINS", accent: true },
                  { label: "UP NEXT", value: "SUBSCRIPTION AUDIT →", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
