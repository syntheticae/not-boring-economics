import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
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
import { FlatFeeAdverseSelectionBoard } from "../../../components/nbe/FlatFeeAdverseSelectionBoard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { AsymmetricDecoyMenuBoard } from "../../../components/nbe/AsymmetricDecoyMenuBoard";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp40Chapter,
} from "./chapterHelpers";

const CH07 = getEp40Chapter("ch07");
const B1 = getBeat(CH07, "b01_digital_grid_design"); // 0..595 (595f)
const B2 = getBeat(CH07, "b02_apple_step_ladder"); // 595..1102 (507f)
const B3 = getBeat(CH07, "b03_thumb_cover_defense"); // 1102..1806 (704f)
const B4 = getBeat(CH07, "b04_end_screen_bridge"); // 1806..2332 (526f)

/** Beat 1 (595f): S0 broll_15 (170f) + S1 MarkerFlowDiagram cream (215f) + S2 ink physical vs digital spec grid (210f) = 595f. */
const B1_S0_DUR = 170;
const B1_S1_DUR = 215;
const B1_S2_DUR = B1.durationFrames - B1_S0_DUR - B1_S1_DUR; // 210f

/** Beat 2 (507f): S0 AsymmetricDecoyMenuBoard Apple ladder (185f) + S1 broll_10 smartphone (170f) + S2 ink $100 step bridge (152f) = 507f. */
const B2_S0_DUR = 185;
const B2_S1_DUR = 170;
const B2_S2_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR; // 152f

/** Beat 3 (704f): S0 broll_13 cash (170f) + S1 StagedMarkerLineChart (185f) + S2 CutoutStage thumb rule (180f) + S3 crimson defense (169f) = 704f. */
const B3_S0_DUR = 170;
const B3_S1_DUR = 185;
const B3_S2_DUR = 180;
const B3_S3_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR - B3_S2_DUR; // 169f

/** Beat 4 (526f): S0 broll_16 dining room (170f) + S1 FlatFeeAdverseSelectionBoard (185f) + S2 crimson End-Screen Bridge (171f) = 526f. */
const B4_S0_DUR = 170;
const B4_S1_DUR = 185;
const B4_S2_DUR = B4.durationFrames - B4_S0_DUR - B4_S1_DUR; // 171f

/**
 * 4 unique disjoint Ch07 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch06:
 * B1_S0(170, broll_15) + B2_S1(170, broll_10) + B3_S0(170, broll_13) + B4_S0(170, broll_16)
 * = 680f (29.2% of 2332f).
 */
export const brollDurationFrames = 680;

export const Ep40Ch07: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + B1_S0_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + B1_S0_DUR + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + B1_S0_DUR + B1_S1_DUR + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + 12, src: "audio/sfx/paper_snap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + B3_S0_DUR + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + B3_S0_DUR + 12, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + B3_S0_DUR + B3_S1_DUR + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + B3_S0_DUR + B3_S1_DUR + B3_S2_DUR + 6, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
    { frame: B4.startFrame + B4_S0_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B4.startFrame + B4_S0_DUR + B4_S1_DUR + 6, src: "audio/sfx/paper_snap.wav", volume: 0.18, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        bgmUnderVoVol={0.28}
        totalFrames={CH07.durationFrames}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_digital_grid_design (0..595, 595f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <SplitFootageDesk
          src="media/ep40/broll/broll_15.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · WHY SCREENS STRIP CHOICES TO NUMBERS"
          badgeText="SPECS OVER TOUCH"
          badgeSub="Digital checkouts flatten products into bare numeric columns first."
          playbackRate={0.86}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep40/popcorn_tub_cutout.png"
            label="NUMBERS REPLACE TOUCH"
            sublabel="3-column grids restore decoy power!"
            position="top-right"
            stickerSize={160}
            startFrame={-6}
            durationFrames={B1_S0_DUR + 16}
            seed={4071}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR} durationInFrames={B1_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4072}>
              <SafeKicker label="DIGITAL CHECKOUT ARCHITECTURE · ENGINEERED SPEC COMPRESSION" tone="red" />
              <MarkerFlowDiagram
                title="HOW SCREENS *RE-ARM* ASYMMETRIC DOMINANCE"
                subtitle="Smart sellers never wait for decoy psychology to fade on physical inspection — they strip choices to bare columns first"
                layout="horizontal"
                nodes={[
                  { id: "phys", label: "1. STRIP TOUCH", sub: "No physical sample" },
                  { id: "cols", label: "2. 3 SPEC COLUMNS", sub: "GB · Hz · Seats", isRed: true },
                  { id: "wedge", label: "3. CRAMPED MID", sub: "Tiny bridge to top" },
                  { id: "tap", label: "4. RIGHTWARD TAP", sub: "Upgrade feels free", isRed: true },
                ]}
                edges={[
                  { from: "phys", to: "cols", label: "FLATTEN SPECS", isRed: true },
                  { from: "cols", to: "wedge", label: "ASYMMETRIC PAIR" },
                  { from: "wedge", to: "tap", label: "+14.3% PROFIT LIFT", isRed: true },
                  { from: "tap", to: "phys", label: "BEFORE YOU HOLD IT" },
                ]}
                surface="cream"
                x={88}
                y={168}
                width={1744}
                height={545}
                startFrame={-12}
                seed={4072}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep40/menu_stamp_cutout.png"
                items={[
                  { label: "PHYSICAL INSPECTION", value: "0 / 27 DECOY WINS (JMR '14)" },
                  { label: "DIGITAL SPEC GRID", value: "4 / 5 LAB · +14.3% RETAIL GP", accent: true },
                  { label: "DESIGN RULE", value: "NUMBERS DOMINATE ATTENTION", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR + B1_S1_DUR} durationInFrames={B1_S2_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4073}>
            <SafeKicker label="ACROSS INDUSTRIES · WHY CHECKOUT SCREENS LOOK IDENTICAL" tone="red" />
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
                    IN-PERSON SENSORY AISLE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 62, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 10 }}>
                    EYES &amp; HANDS JUDGE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.86)", lineHeight: 1.34, marginTop: 14 }}>
                    Hold a jacket, sip espresso, or weigh a bag in your hand and direct physical feedback breaks artificial tier framing.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  SENSORY DECOY EFFECT: 0 OF 27
                </div>
              </div>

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
                    3-COLUMN DIGITAL CHECKOUT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 62, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.98, marginTop: 10 }}>
                    BARE ROWS TUG RIGHT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.34, marginTop: 14 }}>
                    Smartphones, cloud SaaS plans, and airline seat grids compress everything into numeric rows before you touch the product.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  EVERY ROW INVITES UPWARD COMPARISON
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep40/print_bundle_cutout.png"
              tag="FROM CLASSROOM ADS TO MODERN TECH LADDERS"
              caption="Today's hardware and SaaS comparison tables replicate the exact numeric environment where decoys thrive."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep40/popcorn_tub_cutout.png"
              items={[
                { label: "STEP 1", value: "FLATTEN PRODUCT TO NUMBERS" },
                { label: "STEP 2", value: "PARK BRIDGE TIER NEAR TOP", accent: true },
                { label: "LIVE EXAMPLE", value: "APPLE $799 / $899 / $999 →", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_apple_step_ladder (595..1102, 507f) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4074}>
              <SafeKicker label="APPLE IPHONE 16 LAUNCH LADDER · $799 BASE → $899 PLUS → $999 PRO" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 166,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <AsymmetricDecoyMenuBoard
                  sourceTag="APPLE NEWSROOM (SEPT 9, 2024) · NUMERIC GRID BENCHMARKS"
                  modelBadge="$100 STEP-LADDER BRIDGE"
                  headline="A $100 Plus Bridge Makes the $999 Pro Jump Feel Effortless"
                  leftHeader="APPLE IPHONE 16 LAUNCH GRID"
                  leftBadge="$100 INCREMENTS"
                  tiers={[
                    {
                      code: "T1",
                      role: "competitor",
                      roleBadge: "BASE ENTRY",
                      name: "iPhone 16",
                      price: "$799",
                      spec: "6.1-in · A18 · 60Hz · Dual cam",
                      shareAfter: "$799 BASE",
                    },
                    {
                      code: "T2",
                      role: "decoy",
                      roleBadge: "MIDDLE BRIDGE",
                      name: "iPhone 16 Plus",
                      price: "$899",
                      spec: "6.7-in · Same A18 & 60Hz · No tele",
                      shareAfter: "$100 TO PRO",
                    },
                    {
                      code: "T3",
                      role: "target",
                      roleBadge: "PRO TARGET",
                      name: "iPhone 16 Pro",
                      price: "$999",
                      spec: "A18 Pro · 120Hz ProMotion · 5× Tele",
                      shareAfter: "+$100 UPGRADE",
                    },
                  ]}
                  dominanceCaption="NUMERIC SPEC ROWS: +$100 UNLOCKS 120HZ, A18 PRO & TELEPHOTO"
                  rightHeader="AUDITED NUMERIC-GRID BENCHMARKS"
                  rightBadge="2-OPT VS. 3-COL"
                  shareRows={[
                    {
                      id: "two_opt",
                      label: "A. 2-TIER DIRECT GAP (NO MIDDLE BRIDGE)",
                      subLabel: "Ariely MIT numeric test: without middle tier, 68% hold base",
                      entryPct: 68,
                      decoyPct: 0,
                      targetPct: 32,
                      revenuePill: "BASE HOLDS 68%",
                      isAfterDecoy: false,
                    },
                    {
                      id: "three_opt",
                      label: "B. 3-COLUMN NUMERIC GRID (+ BRIDGE TIER)",
                      subLabel: "MIT 3-col flips 84% to top · Wu & Cosguner '20: +14.3% GP",
                      entryPct: 16,
                      decoyPct: 0,
                      targetPct: 84,
                      revenuePill: "+14.3% TO +42.8%",
                      isAfterDecoy: true,
                    },
                  ]}
                  mechanismNote="Stacking Hz, chips & cameras in $100 numeric rows tugs buyers rightward toward Pro."
                  metrics={[
                    { label: "BASE → PLUS STEP", value: "+$100 ($899)", sub: "Bigger screen · keeps 60Hz & A18" },
                    { label: "PLUS → PRO BRIDGE", value: "+$100 ($999)", sub: "Adds 120Hz, A18 Pro & 5× Tele", isRed: true },
                    { label: "ONLINE SPEC GRIDS", value: "+14.3% PROFIT", sub: "Wu & Cosguner (2020) 4C audit" },
                  ]}
                  stampLabel="$100 BRIDGE"
                  stampSub="EYES TUG RIGHT"
                  footerLeft="Source: Apple Newsroom (Sept 2024 launch MSRP) · Ariely ('08) & Wu-Cosguner ('20) benchmarks"
                  footerRight="3-COLUMN SPEC LADDER"
                  cutoutSrc="media/ep40/menu_stamp_cutout.png"
                  startFrame={-22}
                  stampFrame={10}
                  width={1680}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep40/popcorn_tub_cutout.png"
                items={[
                  { label: "BASE HANDSET", value: "$799 (A18 · 60HZ)" },
                  { label: "MIDDLE BRIDGE", value: "$899 PLUS (SAME 60HZ)", accent: true },
                  { label: "TARGET STEP", value: "$999 PRO (120HZ · 5× TELE)", accent: true },
                ]}
                bottom={56}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + B2_S0_DUR} durationInFrames={B2_S1_DUR}>
        <SplitFootageDesk
          src="media/ep40/broll/broll_10.mp4"
          mode="fullbleed"
          kicker="CLEAN NUMERIC ROWS · STORAGE, REFRESH RATES & CAMERAS"
          badgeText="$100 STEPS"
          badgeSub="Moving from $799 to $899 leaves just a tiny $100 bridge to the $999 Pro."
          playbackRate={0.88}
          brightness={1.02}
        >
          <BrollFloatingStatChartNBE
            title="IPHONE 16 LAUNCH MSRP"
            unitLabel="APPLE NEWSROOM '24"
            bars={[
              { label: "iPhone 16 Base (60Hz)", value: 799, displayValue: "$799" },
              { label: "iPhone 16 Plus Bridge", value: 899, displayValue: "$899" },
              { label: "iPhone 16 Pro (120Hz)", value: 999, displayValue: "$999 PRO", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={-6}
            durationFrames={B2_S1_DUR + 16}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_S0_DUR + B2_S1_DUR} durationInFrames={B2_S2_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4075}>
            <SafeKicker label="THE $100 STEP-LADDER PSYCHOLOGY · WHY $200 FEELS LIKE $100" tone="red" />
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
                    WITHOUT THE $899 MIDDLE COLUMN
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 10 }}>
                    +$200 COLD LEAP
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.86)", lineHeight: 1.34, marginTop: 14 }}>
                    Jumping straight from $799 to $999 forces you to justify spending two hundred extra dollars on display and camera perks.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  DIRECT GAP: $799 → $999 (+25%)
                </div>
              </div>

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
                    WITH THE $899 PLUS BRIDGE IN PLACE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.98, marginTop: 10 }}>
                    JUST +$100 TO PRO
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.34, marginTop: 14 }}>
                    Once your eyes step onto $899 for a larger 60Hz screen, unlocking 120Hz ProMotion, A18 Pro, and 5× zoom looks like a steal.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  BRIDGE STEP: $899 → $999 (+11%)
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep40/menu_stamp_cutout.png"
              tag="IDENTICAL PLAYBOOK ON CLOUD SAAS PAGES"
              caption="Software pricing grids wedge a cramped middle seat plan right under Unlimited so upgrading feels automatic."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep40/print_bundle_cutout.png"
              items={[
                { label: "RAW PRICE GAP", value: "$799 → $999 (+$200)" },
                { label: "FRAMED STEP", value: "$899 → $999 (+$100)", accent: true },
                { label: "BUYER DEFENSE", value: "THE THUMB-COVER RULE →", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_thumb_cover_defense (1102..1806, 704f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <SplitFootageDesk
          src="media/ep40/broll/broll_13.mp4"
          mode="fullbleed"
          kicker="SAAS & CHECKOUT DEFENSE · PROTECT YOUR WALLET"
          badgeText="COVER TIER 2"
          badgeSub="Whenever a sign hands you three tidy columns, hide the middle tier."
          playbackRate={0.86}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep40/menu_stamp_cutout.png"
            label="THUMB-COVER TEST"
            sublabel="Judge base vs. top on raw merit!"
            position="top-right"
            stickerSize={158}
            startFrame={-6}
            durationFrames={B3_S0_DUR + 16}
            seed={4076}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_S0_DUR} durationInFrames={B3_S1_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4077}>
              <SafeKicker label="EMPIRICAL PROOF · 3-COLUMN DECOY MENU VS. 2-OPTION DIRECT TEST" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 170 }}>
                <StagedMarkerLineChart
                  title="HIDING THE DECOY COLLAPSES *ARTIFICIAL* TOP-TIER LIFTS"
                  subtitle="Audited top-tier choice share (%) with a 3-column decoy vs. a clean 2-option direct comparison (Huber '82 & Ariely '08)"
                  series={[
                    {
                      name: "3-Column Menu (+ Decoy)",
                      isRed: true,
                      revealStartFrame: -12,
                      revealDurationFrames: 28,
                      points: [
                        { label: "Car Grid (Huber '82)", value: 66, displayValue: "66%" },
                        { label: "Beer Pack (Huber '82)", value: 75, displayValue: "75%" },
                        { label: "MIT Plan (Ariely '08)", value: 84, displayValue: "84%" },
                      ],
                    },
                    {
                      name: "2-Option Thumb-Cover Test",
                      isRed: false,
                      revealStartFrame: 10,
                      revealDurationFrames: 28,
                      points: [
                        { label: "Car Grid (Huber '82)", value: 44, displayValue: "44%" },
                        { label: "Beer Pack (Huber '82)", value: 57, displayValue: "57%" },
                        { label: "MIT Plan (Ariely '08)", value: 32, displayValue: "32%" },
                      ],
                    },
                  ]}
                  maxValue={100}
                  calloutText="HIDE THE MIDDLE COLUMN → FAKE BARGAIN VANISHES"
                  calloutFrame={24}
                  surface="cream"
                  width={1744}
                  height={585}
                  seed={4077}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep40/print_bundle_cutout.png"
                items={[
                  { label: "HUBER CARS ('82)", value: "66% → 44% WITHOUT DECOY" },
                  { label: "HUBER BEER ('82)", value: "75% → 57% WITHOUT DECOY", accent: true },
                  { label: "MIT BUNDLE ('08)", value: "84% → 32% WITHOUT DECOY", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + B3_S0_DUR + B3_S1_DUR} durationInFrames={B3_S2_DUR}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4078}>
              <SafeKicker label="THE ONE-SECOND FIELD HABIT · THE THUMB-COVER DEFENSE RULE" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep40/menu_stamp_cutout.png"
                cutoutWidth={360}
                rotationDeg={-3}
                x={206}
                y={204}
                arrowColor={NBE_SURFACES.ink.accentText}
                noteColor="#FAFAF7"
                startFrame={-12}
                callouts={[
                  {
                    fromX: 1110,
                    fromY: 274,
                    toX: 615,
                    toY: 332,
                    label: "1. COVER MIDDLE WITH THUMB",
                    noteX: 1140,
                    noteY: 232,
                    curveOffset: -18,
                    startFrame: -10,
                  },
                  {
                    fromX: 1110,
                    fromY: 462,
                    toX: 625,
                    toY: 468,
                    label: "2. TEST CHEAPEST VS. PRICIEST",
                    noteX: 1140,
                    noteY: 420,
                    curveOffset: -4,
                    startFrame: -6,
                  },
                  {
                    fromX: 1110,
                    fromY: 644,
                    toX: 610,
                    toY: 590,
                    label: "3. FAKE BARGAIN VANISHES",
                    noteX: 1140,
                    noteY: 602,
                    curveOffset: 16,
                    startFrame: -2,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep40/popcorn_tub_cutout.png"
                items={[
                  { label: "OUNCES · SEATS · GB", value: "SPOT 3-COLUMN SPEC GRIDS" },
                  { label: "STRIP THE ALIBI", value: "BLOCK THE MIDDLE ANCHOR", accent: true },
                  { label: "DIRECT QUESTION", value: "WOULD YOU STILL PAY TOP?", accent: true },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + B3_S0_DUR + B3_S1_DUR + B3_S2_DUR} durationInFrames={B3_S3_DUR}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4079}>
            <SafeKicker label="THE BINARY MERIT CHECK · ONLY TWO OPTIONS ACTUALLY MATTER" tone="ink" />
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
                tag="BLOCK THE MIDDLE COLUMN"
                sub="Judge base vs. top alone!"
                accent="ink"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="x-strike" padY={12} startFrame={4} color="#FFFFFF">
                  DECOY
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
                  ASK ONE CLEAN QUESTION
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12 }}>
                  Would you still pay for the top tier if only the cheapest and priciest options existed?
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                  Hide the decoy, and the artificial bargain vanishes — leaving only your true willingness to pay.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep40/popcorn_tub_cutout.png"
              tag="EPISODE 40 TAKEAWAY · FROM POPCORN TO SAAS"
              caption="Unloved middle prices stay on the board because rejecting them rewires how you value the top tier."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep40/menu_stamp_cutout.png"
              items={[
                { label: "CONCESSION MARGIN", value: "80.4% SNACK GM (CNK & AMC)" },
                { label: "NUMERIC GRID LIFT", value: "+14.3% TO +42.8% GAIN", accent: true },
                { label: "THUMB DEFENSE", value: "TEST BASE VS. TOP ALONE", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_end_screen_bridge (1806..2332, 526f) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <SplitFootageDesk
          src="media/ep40/broll/broll_16.mp4"
          mode="fullbleed"
          kicker="THE OPPOSITE PRICING GAMBLE · ZERO TIERS, ONE FLAT FEE"
          badgeText="NEXT: BUFFET MATH"
          badgeSub="What happens when a restaurant scraps price tiers for one unlimited fee?"
          playbackRate={0.86}
          brightness={1.04}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1110}
            y={236}
            width={670}
            height={312}
            label="UNLIMITED FLAT-FEE SPIRAL"
            color={NBE_COLORS.red}
            startFrame={-4}
            durationFrames={B4_S0_DUR + 12}
            seed={4080}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_S0_DUR} durationInFrames={B4_S1_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4081}>
              <SafeKicker label="THE OPPOSITE GAMBLE · SCRAPPING TIERS FOR ONE UNLIMITED BUFFET FEE" tone="red" />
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
                <FlatFeeAdverseSelectionBoard
                  sourceTag="ROTHSCHILD & STIGLITZ (1976) · ADVERSE-SELECTION SORTING SPIRAL"
                  modelBadge="ZERO-TIER FLAT FEE TRAP"
                  headline="Scrap Price Tiers. *Light Eaters Quit First.*"
                  startFrame={-18}
                  stampFrame={6}
                  width={1620}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== CRIMSON END-SCREEN CURIOSITY BRIDGE (2161..2332, 171f) ==================== */}
      <Sequence from={B4.startFrame + B4_S0_DUR + B4_S1_DUR} durationInFrames={B4_S2_DUR}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4082}>
            <SafeKicker label="CONTINUE THE PRICING AUDIT · WATCH THE BUFFET SPIRAL RIGHT HERE" tone="ink" />

            {/* Left Column: Crisp Curiosity Teaser Card (settled from f0 via startFrame=-14) */}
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
                  NEXT CASE FILE · ALL-YOU-CAN-EAT ADVERSE SELECTION
                </div>
                <div style={{ marginTop: 14 }}>
                  <EditorialHeadlineReveal
                    text="When One Flat Buffet Fee *Implodes the Room*"
                    fontSize={46}
                    fontWeight={900}
                    lineHeight={1.08}
                    color={NBE_COLORS.ink}
                    italicColor={NBE_COLORS.red}
                    startFrame={-14}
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
                  Tiered menus steer you upward one order at a time — yet charging every guest one flat unlimited buffet price sets off a brutal customer-sorting spiral.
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
                  WATCH THE BREAKDOWN ON YOUR RIGHT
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
                  WATCH NEXT →
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/buffet_plate_cutout.png"
              tag="3-TIER DECOYS → FLAT-FEE DEATH SPIRALS"
              caption="Raise a single unlimited door ticket and modest eaters exit first — leaving heavy plates behind."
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
                  UP NEXT · FLAT-FEE BUFFET SPIRAL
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
                <span>FLAT-FEE ADVERSE SELECTION</span>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/ep40/popcorn_tub_cutout.png"
              items={[
                { label: "TIERED LADDERS", value: "COVER MIDDLE TIER WITH THUMB" },
                { label: "OPPOSITE GAMBLE", value: "ONE UNLIMITED BUFFET FEE", accent: true },
                { label: "CONTINUE AUDIT", value: "BUFFET SORTING SPIRAL →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
