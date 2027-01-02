import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EditorialHeadlineReveal } from "../../../components/nbe/EditorialTextReveal";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerDonutChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp41Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH07 = getEp41Chapter("ch07");
const B1 = getBeat(CH07, "b01_two_engines_synthesis"); // 0..586 (586f)
const B2 = getBeat(CH07, "b02_why_timing_wins"); // 586..1104 (518f)
const B3 = getBeat(CH07, "b03_marketplace_blueprint"); // 1104..1570 (466f)
const B4 = getBeat(CH07, "b04_consumer_takeaway"); // 1570..1961 (391f)
const B5 = getBeat(CH07, "b05_forward_bridge"); // 1961..2462 (501f)

/** Each of 4 disjoint Ch07 B-roll shots runs 165f with a mid-shot overlay swap at f80 (<= 2.8s per visual state). */
const BROLL_SHOT_DUR = 165;

/** Beat 1 (586f): S0 broll_15 (165f) + S1 continuous DeskCameraCanvas (300f, 3 stops <= 100f each) + S2 ink summary (121f). */
const B1_DESK_DUR = 300;
const B1_TAIL_DUR = B1.durationFrames - BROLL_SHOT_DUR - B1_DESK_DUR; // 121f

/** Beat 2 (518f): sliceSubShots -> [130, 130, 129, 129]. */
const S2 = sliceSubShots(B2, 135);

/** Beat 3 (466f): S0 broll_16 (165f) + sliceSubShots(301f, 135) -> [101, 100, 100]. */
const S3 = sliceSubShots({ ...B3, durationFrames: B3.durationFrames - BROLL_SHOT_DUR }, 135);

/** Beat 4 (391f): S0 broll_13 (165f) + sliceSubShots(226f, 135) -> [113, 113]. */
const S4 = sliceSubShots({ ...B4, durationFrames: B4.durationFrames - BROLL_SHOT_DUR }, 135);

/** Beat 5 (501f): S0 broll_14 (165f) + S1 cream float comparison (130f) + S2 crimson End-Screen Bridge (206f, starts on 'Click the video'). */
const B5_COMPARE_DUR = 130;
const B5_ENDSCREEN_DUR = B5.durationFrames - BROLL_SHOT_DUR - B5_COMPARE_DUR; // 206f

/**
 * 4 unique disjoint Ch07 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch06:
 * B1_S0(165, 15_filing_archive_folders) + B3_S0(165, 16_sunlit_library_corridor)
 * + B4_S0(165, 13_keyboard_checkout_hands) + B5_S0(165, 14_reading_terms_daylight)
 * = 660f (26.8% of 2462f).
 */
export const brollDurationFrames = 660;

export const Ep41Ch07: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + BROLL_SHOT_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B1.startFrame + BROLL_SHOT_DUR + 108, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + BROLL_SHOT_DUR + 218, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 12, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].durationFrames + S2[1].durationFrames + 12, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].durationFrames + S2[1].durationFrames + S2[2].durationFrames + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].durationFrames + S2[1].durationFrames + S2[2].durationFrames + 16, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
    { frame: B3.startFrame + BROLL_SHOT_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + BROLL_SHOT_DUR + 12, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + BROLL_SHOT_DUR + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B5.startFrame + BROLL_SHOT_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + BROLL_SHOT_DUR + B5_COMPARE_DUR + 6, src: "audio/sfx/paper_snap.wav", volume: 0.18, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        bgmUnderVoVol={0.28}
        totalFrames={CH07.durationFrames}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_two_engines_synthesis (0..586, 586f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={BROLL_SHOT_DUR}>
        <SplitFootageDesk
          src="media/ep41/broll/15_filing_archive_folders.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · THE HIDDEN ECONOMICS OF PAYMENT TIMING"
          badgeText="TWO ENGINES"
          badgeSub="Most travelers only see the checkout fee — missing the second compounding engine."
          playbackRate={0.84}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep41/key_lockbox_cutout.png"
            label="TWO COMPOUNDING ENGINES"
            sublabel="Software take + seasonal float!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={90}
            seed={4171}
          />
          <BrollFloatingStatChartNBE
            title="AIRBNB'S DUAL MACHINE"
            unitLabel="FY25 & Q2 '26"
            bars={[
              { label: "Engine 1: FY25 Gross Bookings", value: 91.27, displayValue: "$91.27B" },
              { label: "Engine 2: Q2 '26 Peak Escrow", value: 12.22, displayValue: "$12.22B", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={80}
            durationFrames={92}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* Continuous 2D Archival DeskCameraCanvas mapping Engine 1 -> Engine 2 -> Wide Synthesis (3 stops <= 100f each) */}
      <Sequence from={B1.startFrame + BROLL_SHOT_DUR} durationInFrames={B1_DESK_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <DeskCameraCanvas
            worldWidth={2600}
            worldHeight={1480}
            keyframes={[
              { frame: 0, fx: 670, fy: 720, zoom: 1.06 },
              { frame: 88, fx: 670, fy: 720, zoom: 1.06 },
              { frame: 118, fx: 1930, fy: 720, zoom: 1.06 },
              { frame: 204, fx: 1930, fy: 720, zoom: 1.06 },
              { frame: 232, fx: 1300, fy: 740, zoom: 0.76 },
              { frame: 300, fx: 1300, fy: 740, zoom: 0.76 },
            ]}
          >
            {/* Top Master Architecture Banner (visible on wide pull-back) */}
            <div
              style={{
                position: "absolute",
                left: 160,
                right: 160,
                top: 126,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                borderLeft: `10px solid ${NBE_COLORS.red}`,
                padding: "20px 34px",
                boxShadow: "0 16px 32px rgba(17,17,17,0.22)",
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, letterSpacing: 2.0, color: NBE_SURFACES.ink.accentText }}>
                  ARCHITECTURAL BLUEPRINT · AIRBNB, INC. (ABNB)
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 48, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.06, marginTop: 4 }}>
                  Two Compounding Engines Inside One Checkout Screen
                </div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 800, backgroundColor: NBE_COLORS.red, padding: "10px 20px", whiteSpace: "nowrap" }}>
                FY25 &amp; Q2 &apos;26 AUDITED
              </div>
            </div>

            {/* ENGINE 1: SOFTWARE MARKETPLACE CARD (left: 160..1180) */}
            <div
              style={{
                position: "absolute",
                left: 160,
                top: 320,
                width: 1020,
                height: 770,
                backgroundColor: NBE_COLORS.receipt,
                border: `4px solid ${NBE_COLORS.ink}`,
                borderTop: `14px solid ${NBE_COLORS.ink}`,
                padding: "36px 42px",
                boxSizing: "border-box",
                boxShadow: "14px 14px 0 rgba(17,17,17,0.16)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                    ENGINE 01 · SOFTWARE MARKETPLACE
                  </span>
                  <Img
                    src={staticFile("media/ep41/key_lockbox_cutout.png")}
                    style={{ width: 138, height: 108, objectFit: "contain", filter: "drop-shadow(0 10px 16px rgba(17,17,17,0.22))" }}
                  />
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 96, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 12 }}>
                  13.41% TAKE RATE
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 34, fontWeight: 700, color: NBE_COLORS.inkSoft, lineHeight: 1.24, marginTop: 14 }}>
                  High-margin booking software monetizing $91.27B in FY25 gross travel volume across 9M+ host-owned listings.
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18, borderTop: `2.5px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 22 }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted }}>FY25 REVENUE</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink }}>$12.24B</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted }}>FY25 CAPEX</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.red }}>$33M</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted }}>FY25 FCF</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink }}>$4.61B</div>
                </div>
              </div>
            </div>

            {/* Center Connector Plus Badge */}
            <div
              style={{
                position: "absolute",
                left: 1230,
                top: 640,
                width: 140,
                height: 140,
                borderRadius: "50%",
                backgroundColor: NBE_COLORS.red,
                border: `5px solid ${NBE_COLORS.ink}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: NBE_FONTS.condensed,
                fontSize: 92,
                fontWeight: 800,
                color: "#FFFFFF",
                boxShadow: "0 16px 30px rgba(215,38,30,0.32)",
                zIndex: 10,
              }}
            >
              +
            </div>

            {/* ENGINE 2: SEASONAL ESCROW VAULT CARD (left: 1420..2440) */}
            <div
              style={{
                position: "absolute",
                left: 1420,
                top: 320,
                width: 1020,
                height: 770,
                backgroundColor: NBE_COLORS.receipt,
                border: `4px solid ${NBE_COLORS.ink}`,
                borderTop: `14px solid ${NBE_COLORS.red}`,
                padding: "36px 42px",
                boxSizing: "border-box",
                boxShadow: "14px 14px 0 rgba(215,38,30,0.18)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                    ENGINE 02 · SEASONAL ESCROW VAULT
                  </span>
                  <Img
                    src={staticFile("media/nbe/vault_wheel_cutout.png")}
                    style={{ width: 138, height: 108, objectFit: "contain", filter: "drop-shadow(0 10px 16px rgba(17,17,17,0.22))" }}
                  />
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 96, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 0.94, marginTop: 12 }}>
                  $12.22B PEAK FLOAT
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 34, fontWeight: 700, color: NBE_COLORS.inkSoft, lineHeight: 1.24, marginTop: 14 }}>
                  Prepaid guest funds held 1:1 until ~24h post check-in — earning retained interest under Payments Terms §3.9.
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18, borderTop: `2.5px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 22 }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted }}>YE25 TROUGH</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink }}>$6.96B</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted }}>FY25 INT. INC.</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.red }}>$705M</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted }}>9M &apos;26 INT. INC.</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink }}>$520M</div>
                </div>
              </div>
            </div>

            {/* Bottom Master Synthesis Strip (visible on wide pull-back) */}
            <div
              style={{
                position: "absolute",
                left: 160,
                right: 160,
                top: 1152,
                backgroundColor: "#FFFFFF",
                border: `4px solid ${NBE_COLORS.ink}`,
                borderLeft: `14px solid ${NBE_COLORS.red}`,
                padding: "24px 36px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 18px 34px rgba(17,17,17,0.18)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 38, fontWeight: 800, color: NBE_COLORS.ink }}>
                Combined Output: Self-Financing Growth With $12.59B Corp Cash + STI (Q3 &apos;26)
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 800, color: NBE_COLORS.red, whiteSpace: "nowrap" }}>
                TIMING = CAPITAL
              </div>
            </div>
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + BROLL_SHOT_DUR + B1_DESK_DUR} durationInFrames={B1_TAIL_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4171}>
            <SafeKicker label="THE COMPOUNDING ARCHITECTURE · WHY AIRBNB BEATS ASSET-HEAVY RIVALS" tone="red" />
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
                  minHeight: 372,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.5 }}>
                    ENGINE 1: SOFTWARE MARKETPLACE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 60, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 10 }}>
                    13.4% ON $91.27B
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.86)", lineHeight: 1.34, marginTop: 14 }}>
                    Turns global vacation traffic into $12.24B in revenue and $4.61B in free cash flow without building a single hotel.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  FY25 CAPEX: $33M · NET PP&amp;E: $107M
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  minHeight: 372,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    ENGINE 2: SEASONAL ESCROW VAULT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 60, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.98, marginTop: 10 }}>
                    $12.22B PEAK FLOAT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.34, marginTop: 14 }}>
                    Collects upfront spring travel cash months ahead of summer check-ins — adding a built-in treasury cushion.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  PAYMENTS TERMS §3.9 RETAINS YIELD
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/vault_wheel_cutout.png"
              tag="TWO ENGINES FEED ONE SELF-FUNDING BALANCE SHEET"
              caption="Next: how upfront service fees, float interest, and $4.61B FCF fund buybacks without heavy debt."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep41/key_lockbox_cutout.png"
              items={[
                { label: "ENGINE 1 (TAKE)", value: "13.41% ON $91.27B GBV" },
                { label: "ENGINE 2 (FLOAT)", value: "$12.22B Q2 '26 PEAK", accent: true },
                { label: "COMBINED OUTPUT", value: "$4.61B FCF + $705M INT.", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_why_timing_wins (586..1104, 518f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4172}>
              <SafeKicker label="CAPITAL ALLOCATION · FY2025 FREE CASH FLOW & STOCK BUYBACKS" tone="red" />
              <MarkerWaterfallChart
                title="FY25 CASH MACHINE: *$4.61B* FCF FUNDED *$3.79B* IN BUYBACKS"
                subtitle="Airbnb FY2025 Form 10-K: Asset-light free cash flow financed $3.79B in share repurchases while retaining $0.82B"
                steps={[
                  { label: "FY25 Free Cash Flow", delta: 4.61, displayValue: "$4.61B", kind: "start" },
                  { label: "FY25 Stock Buybacks", delta: -3.79, displayValue: "-$3.79B", kind: "negative" },
                  { label: "Retained Cash Buffer", delta: 0.82, displayValue: "+$0.82B", kind: "total", isRed: true },
                ]}
                surface="cream"
                x={88}
                y={170}
                width={1744}
                height={585}
                startFrame={-20}
                seed={4172}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "FY25 FREE CASH FLOW", value: "$4.61B (37.7% MARGIN)" },
                  { label: "FY25 STOCK BUYBACKS", value: "$3.79B (82% OF FCF)", accent: true },
                  { label: "Q3 '26 CORP CASH+STI", value: "$12.59B WAR CHEST", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4173}>
            <SafeKicker label="CLEAN BALANCE SHEET · WHY AIRBNB NEEDS LESS BORROWING" tone="red" />
            <MarkerSplitBar
              title="*82%* OF FY25 FCF FUNDED BUYBACKS — ZERO HEAVY LEVERAGE"
              subtitle="Airbnb FY25 10-K & Q3 26 10-Q: Upfront cash flow and float yield let Airbnb avoid Booking ($18.7B) & Marriott ($16.2B) debt loads"
              segments={[
                { label: "FY25 Stock Buybacks ($3.79B · 82%)", value: 82, displayValue: "$3.79B BUYBACKS", isRed: true },
                { label: "Retained Buffer ($0.82B · 18%)", value: 18, displayValue: "$0.82B" },
              ]}
              surface="ink"
              x={88}
              y={174}
              width={1744}
              height={310}
              startFrame={-12}
              seed={4173}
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
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "8px solid rgba(250,250,247,0.72)",
                  padding: "22px 28px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.5 }}>
                  Q3 2026 CORPORATE WAR CHEST
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: "#FAFAF7", lineHeight: 1.0, marginTop: 6 }}>
                  $12.59B CASH + STI
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: "rgba(250,250,247,0.86)", marginTop: 8, lineHeight: 1.28 }}>
                  Completely separate from segregated guest funds — exceeding $2.37B carrying debt by more than 5×.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "22px 28px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                  RESILIENT TREASURY CUSHION (9M &apos;26)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 1.0, marginTop: 6 }}>
                  $520M INTEREST INCOME
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: "rgba(250,250,247,0.90)", marginTop: 8, lineHeight: 1.28 }}>
                  Even after rate cuts and Mar &apos;26 senior notes, combined interest reached $520M (+$417M net) through Sept 2026.
                </div>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/deposit_stack_cutout.png"
              items={[
                { label: "BOOKING / MARRIOTT DEBT", value: "$18.74B / $16.20B" },
                { label: "AIRBNB Q3 '26 DEBT", value: "$2.37B ($12.59B CASH+STI)", accent: true },
                { label: "9M '26 COMBINED INT.", value: "$520M (+$417M NET)", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4174}>
            <SafeKicker label="THE DOWNTURN BUFFER · COMBINED INTEREST THROUGH AUTUMN 2026" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 170 }}>
              <EditorialBarChart
                title="EVEN AFTER RATE CUTS: *$520M* COMBINED INTEREST IN 9M '26"
                subtitle="Airbnb SEC Form 10-K & Q3 2026 Form 10-Q: Combined interest on corp cash + customer float still dwarfs debt expense"
                rows={[
                  { label: "FY24 Peak Combined Interest Income", value: 818, displayValue: "$818M", note: "Peak rate year" },
                  { label: "FY25 Full-Year Combined Interest", value: 705, displayValue: "$705M", note: "28.1% of FY25 Net Inc." },
                  { label: "9M 2026 Combined Interest (Jan–Sept)", value: 520, displayValue: "$520M (9M)", isRed: true, note: "+$417M net after debt" },
                  { label: "9M 2026 Senior Notes Interest Exp.", value: 103, displayValue: "-$103M", note: "Mar '26 $2.5B notes" },
                ]}
                maxValue={900}
                surface="cream"
                width={1744}
                height={585}
                startFrame={-24}
                seed={4174}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "9M '26 INTEREST INC.", value: "$520M (COMBINED POOL)", accent: true },
                { label: "9M '26 INTEREST EXP.", value: "-$103M (SENIOR NOTES)" },
                { label: "DOWNTURN BUFFER", value: "+$417M NET SURPLUS", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4175}>
              <SafeKicker label="THE BALANCE-SHEET SHIELD · HOW A FLOAT BUFFER SURVIVES DOWNTURNS" tone="ink" />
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
                  tag="9M '26 COMBINED INTEREST"
                  sub="Still +$417M net after debt!"
                  accent="ink"
                  width={510}
                  startFrame={-12}
                >
                  <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                    $520M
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
                    WHY TIMING CHANGES SURVIVAL
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12 }}>
                    A self-funded treasury buffer changes how a platform weathers slow winters and downturns.
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                    And that exact payment-timing blueprint extends far beyond vacation rentals.
                  </div>
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/nbe/cash_brick_cutout.png"
                tag="NEGATIVE WORKING CAPITAL · THE PLATFORM PLAYBOOK"
                caption="Upfront buyer payments + delayed supplier payouts turn platform growth into an upfront cash engine."
                left={88}
                bottom={246}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/vault_wheel_cutout.png"
                items={[
                  { label: "FY25 BUYBACKS", value: "$3.79B FROM $4.61B FCF" },
                  { label: "9M '26 INTEREST", value: "$520M COMBINED (+$417M NET)", accent: true },
                  { label: "NEXT: UNIVERSAL RULE", value: "NEGATIVE WORKING CAPITAL →", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_marketplace_blueprint (1104..1570, 466f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={BROLL_SHOT_DUR}>
        <SplitFootageDesk
          src="media/ep41/broll/16_sunlit_library_corridor.mp4"
          mode="fullbleed"
          kicker="BEYOND VACATION RENTALS · THE PLATFORM CASH BLUEPRINT"
          badgeText="NEGATIVE WC"
          badgeSub="When buyers pay today and suppliers wait weeks, growth manufactures cash upfront."
          playbackRate={0.84}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/vault_wheel_cutout.png"
            label="NEGATIVE WORKING CAPITAL"
            sublabel="Growth stops consuming cash!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={90}
            seed={4176}
          />
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1110}
            y={236}
            width={670}
            height={304}
            label="BUYER PAYS TODAY → SUPPLIER LATER"
            color={NBE_COLORS.red}
            startFrame={80}
            durationFrames={92}
            seed={4177}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + BROLL_SHOT_DUR + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4176}>
              <SafeKicker label="THE NEGATIVE WORKING CAPITAL BLUEPRINT · HOW GROWTH MANUFACTURES CASH" tone="red" />
              <MarkerFlowDiagram
                title="THE *NEGATIVE WORKING CAPITAL* PLATFORM BLUEPRINT"
                subtitle="Whenever a digital intermediary collects from buyers today and settles suppliers later, growth generates cash ahead of delivery"
                layout="horizontal"
                nodes={[
                  { id: "buyer", label: "1. BUYER PAYS", sub: "Card swiped today" },
                  { id: "escrow", label: "2. PLATFORM ESCROW", sub: "Cash sits in vault", isRed: true },
                  { id: "supplier", label: "3. SUPPLIER LATER", sub: "Paid post-delivery" },
                  { id: "growth", label: "4. SELF-FUNDING", sub: "Growth prints cash", isRed: true },
                ]}
                edges={[
                  { from: "buyer", to: "escrow", label: "CASH IN DAY 0", isRed: true },
                  { from: "escrow", to: "supplier", label: "TIMING GAP" },
                  { from: "supplier", to: "growth", label: "NEGATIVE WC", isRed: true },
                  { from: "growth", to: "buyer", label: "COMPOUNDS SCALE" },
                ]}
                surface="ink"
                x={88}
                y={168}
                width={1744}
                height={545}
                startFrame={-12}
                seed={4176}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/deposit_stack_cutout.png"
                items={[
                  { label: "STEP 1 (INFLOW)", value: "BUYER PAYS TODAY" },
                  { label: "STEP 2 (HOLD)", value: "PLATFORM ESCROW VAULT", accent: true },
                  { label: "STEP 3 (OUTFLOW)", value: "SUPPLIER PAID LATER", accent: true },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + BROLL_SHOT_DUR + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4177}>
            <SafeKicker label="THE WORKING-CAPITAL FLIP · INVENTORY GROWTH VS. TIMING-GAP PLATFORMS" tone="red" />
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
                  minHeight: 372,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                    TRADITIONAL ASSET-HEAVY BUSINESS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 10 }}>
                    GROWTH EATS CASH
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.34, marginTop: 14 }}>
                    Build hotels, buy inventory, and pay builders months before the first guest checks out — requiring heavy borrowing.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, borderTop: "1.5px dashed rgba(17,17,17,0.24)", paddingTop: 12 }}>
                  POSITIVE WORKING CAPITAL = CASH DRAIN
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `9px solid ${NBE_COLORS.red}`,
                  padding: "28px 34px",
                  minHeight: 372,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                    NEGATIVE WORKING CAPITAL PLATFORM
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 0.98, marginTop: 10 }}>
                    GROWTH PRINTS CASH
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.34, marginTop: 14 }}>
                    Collect full payment today while paying hosts after check-in — so every spring booking wave expands cash ahead of delivery.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, borderTop: "1.5px dashed rgba(215,38,30,0.34)", paddingTop: 12 }}>
                  NEGATIVE WORKING CAPITAL = CASH ENGINE
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/deposit_stack_cutout.png"
              tag="GROWTH MANUFACTURES CASH AHEAD OF DELIVERY"
              caption="At June 30, 2026 peak, customer funds ($12.22B) plus unearned fees ($2.83B) put $15.06B of pre-check-in cash on Airbnb's ledger."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep41/key_lockbox_cutout.png"
              items={[
                { label: "TRADITIONAL MODEL", value: "PAY FIRST · COLLECT LATER" },
                { label: "PLATFORM MODEL", value: "COLLECT FIRST · PAY LATER", accent: true },
                { label: "Q2 '26 ADVANCE CASH", value: "$15.06B PRE-CHECK-IN", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + BROLL_SHOT_DUR + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4178}>
            <SafeKicker label="Q2 2026 SUMMER PEAK · $15.06B ADVANCE CUSTOMER CASH ON BOOKS" tone="red" />
            <MarkerDonutChart
              title="Q2 '26 PEAK PRE-CHECK-IN CASH HIT *$15.06 BILLION*"
              subtitle="Airbnb Q2 2026 Form 10-Q (June 30, 2026): $12.22B customer funds held + $2.83B unearned booking fees"
              slices={[
                { label: "Customer Funds Held ($12.22B)", value: 81.2, displayValue: "$12.22B", isRed: true },
                { label: "Unearned Booking Fees ($2.83B)", value: 18.8, displayValue: "$2.83B" },
              ]}
              centerLabel="81.2%"
              centerSub="OF $15.06B PEAK"
              surface="ink"
              x={88}
              y={170}
              width={1744}
              height={585}
              startFrame={-12}
              seed={4178}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_wheel_cutout.png"
              items={[
                { label: "CUSTOMER FUNDS HELD", value: "$12.22B (81% OF ADVANCE)", accent: true },
                { label: "UNEARNED FEES", value: "$2.83B (19% OF ADVANCE)" },
                { label: "CONSUMER LESSON", value: "SPOT THE CHECKOUT GAP →", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_consumer_takeaway (1570..1961, 391f) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={BROLL_SHOT_DUR}>
        <SplitFootageDesk
          src="media/ep41/broll/13_keyboard_checkout_hands.mp4"
          mode="fullbleed"
          kicker="CONSUMER TAKEAWAY · HOW TO READ EVERY CHECKOUT SCREEN"
          badgeText="TIMING = ASSET"
          badgeSub="The gap between when you pay and when value arrives is an asset somebody monetizes."
          playbackRate={0.84}
          brightness={1.03}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep41/key_lockbox_cutout.png"
            label="SPOT THE TIMING GAP"
            sublabel="Pay today · delivered weeks later!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={90}
            seed={4179}
          />
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={1080}
            y={286}
            width={710}
            height={110}
            label="CABINS · COFFEE APPS · AIRLINE CREDITS"
            color={NBE_COLORS.red}
            startFrame={80}
            durationFrames={92}
            seed={4180}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + BROLL_SHOT_DUR + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4179}>
              <SafeKicker label="EVERYDAY FLOAT SPECIMENS · THREE CHECKOUT GAPS YOU SEE ALL YEAR" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 188,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 28,
                }}
              >
                {[
                  {
                    src: "media/ep41/key_lockbox_cutout.png",
                    tag: "01 · SUMMER CABIN",
                    title: "VACATION ESCROW",
                    body: "Pay at booking in spring; host payout releases ~24h after summer check-in.",
                    accent: true,
                  },
                  {
                    src: "media/nbe/green_coffee_cup_cutout.png",
                    tag: "02 · COFFEE APP",
                    title: "PREPAID CARD FLOAT",
                    body: "Load $25 onto an app balance today; buy lattes weeks or months later.",
                    accent: false,
                  },
                  {
                    src: "media/nbe/boarding_pass_cutout.png",
                    tag: "03 · AIRLINE CREDIT",
                    title: "PREPAID FARE POOL",
                    body: "Pay upfront for tickets or hold travel credits long before boarding.",
                    accent: false,
                  },
                ].map((card) => (
                  <div
                    key={card.tag}
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `3px solid ${NBE_COLORS.ink}`,
                      borderTop: `9px solid ${card.accent ? NBE_COLORS.red : NBE_COLORS.ink}`,
                      padding: "24px 26px",
                      minHeight: 416,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "0 16px 32px rgba(17,17,17,0.14)",
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.5, color: card.accent ? NBE_COLORS.red : NBE_COLORS.muted }}>
                        {card.tag}
                      </div>
                      <div style={{ display: "flex", justifyContent: "center", padding: "18px 0" }}>
                        <Img
                          src={staticFile(card.src)}
                          style={{ width: 164, height: 128, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(17,17,17,0.24))" }}
                        />
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: card.accent ? NBE_COLORS.red : NBE_COLORS.ink, lineHeight: 0.98 }}>
                        {card.title}
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.3, marginTop: 10 }}>
                        {card.body}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <CutoutSpecimenStrip
                src="media/nbe/boarding_pass_cutout.png"
                tag="THE UNIVERSAL CHECKOUT RULE"
                caption="Whenever you prepay weeks ahead of delivery, the timing gap itself becomes a monetized treasury asset."
                left={88}
                bottom={236}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/ep41/key_lockbox_cutout.png"
                items={[
                  { label: "VACATION RENTALS", value: "BOOK TODAY · HOST PAID AT CHECK-IN", accent: true },
                  { label: "COFFEE APPS", value: "PRELOAD TODAY · BREW LATER" },
                  { label: "AIRLINE CREDITS", value: "CASH TODAY · SEAT MONTHS LATER" },
                ]}
                bottom={86}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + BROLL_SHOT_DUR + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4180}>
            <SafeKicker label="THE PAYMENT-TIMING LENS · WHO EARNS THE YIELD WHILE YOU WAIT?" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                backgroundColor: "#181B22",
                border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                padding: "36px 44px",
                boxShadow: "0 22px 46px rgba(0,0,0,0.38)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2.0, color: NBE_SURFACES.ink.accentText }}>
                CHECKOUT &amp; TERMS AUDIT RULE
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 52, fontWeight: 900, color: "#FAFAF7", lineHeight: 1.12, marginTop: 14 }}>
                The gap between when you pay and when value gets delivered is an asset somebody monetizes.
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, fontWeight: 600, color: "rgba(250,250,247,0.86)", lineHeight: 1.35, marginTop: 18 }}>
                Whether you&apos;re booking a beach house, loading a coffee app, or holding a flight credit, read who holds the float in the middle.
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep41/key_lockbox_cutout.png"
              tag="TRAVEL ESCROW FLOAT"
              caption="Airbnb: $12.22B Q2 '26 peak customer float · retained yield under §3.9."
              left={88}
              bottom={246}
              width={852}
            />
            <CutoutSpecimenStrip
              src="media/nbe/green_coffee_cup_cutout.png"
              tag="PREPAID COFFEE CARD FLOAT"
              caption="Starbucks: billions in loaded app balances — zero-cost loan, zero bank charter."
              right={88}
              bottom={246}
              width={852}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/boarding_pass_cutout.png"
              items={[
                { label: "AIRBNB LESSON", value: "ESCROW TIMING + 13.4% TAKE" },
                { label: "NEXT AUDIT", value: "STARBUCKS PREPAID CARD FLOAT", accent: true },
                { label: "WATCH NEXT", value: "UNBANKED COFFEE VAULT →", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_forward_bridge (1961..2462, 501f) ==================== */}
      <Sequence from={B5.startFrame} durationInFrames={BROLL_SHOT_DUR}>
        <SplitFootageDesk
          src="media/ep41/broll/14_reading_terms_daylight.mp4"
          mode="fullbleed"
          kicker="AN EVEN WILDER ZERO-COST LOAN · ZERO BANK CHARTER"
          badgeText="NEXT: COFFEE FLOAT"
          badgeSub="Another consumer giant turned prepaid coffee cards into an unbanked float vault."
          playbackRate={0.84}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/green_coffee_cup_cutout.png"
            label="NEXT CASE FILE: STARBUCKS"
            sublabel="Prepaid app float · zero bank charter!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={90}
            seed={4181}
          />
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1110}
            y={236}
            width={670}
            height={304}
            label="BILLIONS IN PREPAID COFFEE CARDS"
            color={NBE_COLORS.red}
            startFrame={80}
            durationFrames={92}
            seed={4182}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B5.startFrame + BROLL_SHOT_DUR} durationInFrames={B5_COMPARE_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4181}>
              <SafeKicker label="TWO UNBANKED FLOAT VAULTS · TRAVEL TIMING VS. PREPAID COFFEE CARDS" tone="red" />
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
                    minHeight: 372,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                      EPISODE 41 · TRAVEL ESCROW FLOAT
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 10 }}>
                      AIRBNB ($12.22B PEAK)
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.34, marginTop: 14 }}>
                      Must keep segregated customer funds fenced 1:1 in G-SIB deposits &amp; MMFs until 24h after guest check-in.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, borderTop: "1.5px dashed rgba(17,17,17,0.24)", paddingTop: 12 }}>
                    FENCED BY PAYMENT SAFEGUARDING RULES
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderTop: `9px solid ${NBE_COLORS.red}`,
                    padding: "28px 34px",
                    minHeight: 372,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                      UP NEXT · STORED-VALUE COFFEE FLOAT
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 0.98, marginTop: 10 }}>
                      STARBUCKS APP VAULT
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.34, marginTop: 14 }}>
                      Turned billions in prepaid coffee card balances into a zero-interest corporate loan with zero bank charter.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, borderTop: "1.5px dashed rgba(215,38,30,0.34)", paddingTop: 12 }}>
                    UNRESTRICTED ZERO-COST STORED VALUE →
                  </div>
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/nbe/green_coffee_cup_cutout.png"
                tag="NEXT AUDIT · HOW STARBUCKS BUILT ITS UNBANKED FLOAT VAULT"
                caption="Unlike Airbnb's safeguarded escrow fence, stored-value gift card cash sits straight on Starbucks' corporate balance sheet."
                left={88}
                bottom={246}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/ep41/key_lockbox_cutout.png"
                items={[
                  { label: "AIRBNB FLOAT", value: "1:1 SEGREGATED ESCROW" },
                  { label: "STARBUCKS FLOAT", value: "PREPAID STORED-VALUE LOAN", accent: true },
                  { label: "UP NEXT", value: "CLICK THE END SCREEN →", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== CRIMSON END-SCREEN FORWARD BRIDGE (2256..2462, 206f) ==================== */}
      <Sequence from={B5.startFrame + BROLL_SHOT_DUR + B5_COMPARE_DUR} durationInFrames={B5_ENDSCREEN_DUR}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4182}>
            <SafeKicker label="CONTINUE THE FLOAT AUDIT · WATCH THE STARBUCKS BREAKDOWN ON SCREEN" tone="ink" />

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
                  NEXT CASE FILE · STORED-VALUE FLOAT ECONOMICS
                </div>
                <div style={{ marginTop: 14 }}>
                  <EditorialHeadlineReveal
                    text="How Starbucks Built an *Unbanked Float Vault*"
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
                  Airbnb built a $12.22B seasonal escrow vault on travel timing — yet Starbucks turned billions in prepaid coffee app balances into a zero-cost loan with zero bank charter.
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
                  AUDIT THE COFFEE VAULT ON YOUR RIGHT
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
              src="media/nbe/green_coffee_cup_cutout.png"
              tag="TRAVEL FLOAT → PREPAID COFFEE FLOAT"
              caption="Prepaid card balances, breakage accounting, and why billions in app cash sit interest-free."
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
                  UP NEXT · STARBUCKS FLOAT VAULT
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
                <span>STARBUCKS PREPAID FLOAT</span>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/ep41/key_lockbox_cutout.png"
              items={[
                { label: "AIRBNB FLOAT", value: "$12.22B Q2 '26 PEAK ESCROW" },
                { label: "PLATFORM RULE", value: "NEGATIVE WORKING CAPITAL", accent: true },
                { label: "CONTINUE AUDIT", value: "STARBUCKS FLOAT VAULT →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
