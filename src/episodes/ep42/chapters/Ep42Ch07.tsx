import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EditorialHeadlineReveal } from "../../../components/nbe/EditorialTextReveal";
import {
  CutoutSpecimenStrip,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerDonutChart,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SeigniorageFloorLedger } from "../../../components/nbe/SeigniorageFloorLedger";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp42Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH07 = getEp42Chapter("ch07");
const B1 = getBeat(CH07, "b01_vault_today_reveal"); // 0..521 (521f)
const B2 = getBeat(CH07, "b02_structural_lesson"); // 521..966 (445f)
const B3 = getBeat(CH07, "b03_penny_nickel_echo"); // 966..1474 (508f)
const B4 = getBeat(CH07, "b04_incentive_mirror"); // 1474..1925 (451f)
const B5 = getBeat(CH07, "b05_end_screen_bridge"); // 1925..2529 (604f)

/** Each of 4 disjoint Ch07 B-roll shots runs 165f with a mid-shot overlay swap at f80 (<= 2.8s per visual state). */
const BROLL_SHOT_DUR = 165;

/** Beat 1 (521f): S0 broll_12 (165f) + sliceSubShots(356f, 135) -> [119, 119, 118]. */
const S1 = sliceSubShots({ ...B1, durationFrames: B1.durationFrames - BROLL_SHOT_DUR }, 135);

/** Beat 2 (445f): Continuous 3-stop DeskCameraCanvas (315f, 3 stops <= 105f each) + 130f ink seam summary. */
const B2_DESK_DUR = 315;
const B2_TAIL_DUR = B2.durationFrames - B2_DESK_DUR; // 130f

/** Beat 3 (508f): S0 broll_15 (165f) + sliceSubShots(343f, 135) -> [115, 114, 114]. */
const S3 = sliceSubShots({ ...B3, durationFrames: B3.durationFrames - BROLL_SHOT_DUR }, 135);

/** Beat 4 (451f): S0 broll_13 (165f) + sliceSubShots(286f, 135) -> [96, 95, 95]. */
const S4 = sliceSubShots({ ...B4, durationFrames: B4.durationFrames - BROLL_SHOT_DUR }, 135);

/** Beat 5 (604f): S0 broll_14 (165f) + S1 ink CutoutStage callout-pin (135f) + S2 cream toll math (135f) + S3 crimson End-Screen Bridge (169f). */
const B5_CALLOUT_DUR = 135;
const B5_TOLL_DUR = 135;
const B5_ENDSCREEN_DUR = B5.durationFrames - BROLL_SHOT_DUR - B5_CALLOUT_DUR - B5_TOLL_DUR; // 169f

/**
 * 4 unique disjoint Ch07 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch06:
 * B1_S0(165, broll_12_cash_hand_count) + B3_S0(165, broll_15_accounting_calc)
 * + B4_S0(165, broll_13_airport_tarmac) + B5_S0(165, broll_14_jet_boarding)
 * = 660f (26.1% of 2529f).
 */
export const brollDurationFrames = 660;

export const Ep42Ch07: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + BROLL_SHOT_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + BROLL_SHOT_DUR + 14, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + BROLL_SHOT_DUR + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + 108, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 218, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + BROLL_SHOT_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + BROLL_SHOT_DUR + 12, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + BROLL_SHOT_DUR + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + BROLL_SHOT_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B4.startFrame + BROLL_SHOT_DUR + S4[1].startFrame + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + BROLL_SHOT_DUR + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B5.startFrame + BROLL_SHOT_DUR + B5_CALLOUT_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + BROLL_SHOT_DUR + B5_CALLOUT_DUR + B5_TOLL_DUR + 6, src: "audio/sfx/paper_snap.wav", volume: 0.18, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        bgmUnderVoVol={0.28}
        bgmIntroVol={0.36}
        bgmOutroVol={0.32}
        totalFrames={CH07.durationFrames}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_vault_today_reveal (0..521, 521f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={BROLL_SHOT_DUR}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_12_cash_hand_count.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · THE GHOST COINS STILL SITTING TODAY"
          badgeText="$715M LEFT"
          badgeSub="Fifteen years later, $715 million in dollar coins still sit stacked inside Federal Reserve vaults."
          playbackRate={0.85}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="FED VAULT $1 COIN STOCKPILE"
            unitLabel="FED DEC 2026 RPT"
            bars={[
              { label: "Dec 2011 Peak Glut", value: 1400, displayValue: "~1.4B" },
              { label: "Jun 30, 2026 Remaining", value: 715, displayValue: "$715M", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={90}
          />
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/vault_wheel_cutout.png"
            label="~14 MORE YEARS OF SUPPLY"
            sublabel="Still locked in Fed vaults in 2026!"
            position="top-right"
            stickerSize={154}
            startFrame={80}
            durationFrames={90}
            seed={42701}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + BROLL_SHOT_DUR + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4271}>
              <SafeKicker label="FEDERAL RESERVE REPORT TO CONGRESS (DEC 2026) · 15-YEAR VAULT AUDIT" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 196,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 36,
                }}
              >
                <SplitFlapCounterNBE
                  label="FED VAULT $1 STOCK (DEC 2011 → JUN 2026)"
                  fromValue="1.4B"
                  toValue="$715M"
                  flipFrame={8}
                  flipDuration={14}
                  tone="ink"
                  width={580}
                  fontSize={106}
                />

                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <Img
                    src={staticFile("media/nbe/vault_wheel_cutout.png")}
                    style={{ width: 176, height: 176, objectFit: "contain", filter: "drop-shadow(0 16px 26px rgba(0,0,0,0.52))" }}
                  />
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    STILL IN VAULTS
                  </span>
                </div>

                <SplitFlapCounterNBE
                  label="REMAINING RUNWAY AT CURRENT DEMAND"
                  fromValue="2026"
                  toValue="~14 YRS"
                  flipFrame={16}
                  flipDuration={14}
                  tone="red"
                  width={580}
                  fontSize={106}
                />
              </div>

              <CutoutSpecimenStrip
                src="media/ep42/dollar_coin_cutout.png"
                tag="FEDERAL RESERVE REPORT TO CONGRESS · JUNE 30, 2026 SNAPSHOT"
                caption="Over half of the 2011 vault overhang remains stacked in steel cages — enough to supply U.S. demand into 2040."
                left={88}
                bottom={246}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/vault_wheel_cutout.png"
                items={[
                  { label: "DEC 2011 PEAK", value: "~1.4B IDLE COINS" },
                  { label: "JUN 30, 2026 STOCK", value: "$715M STILL IN FED VAULTS", accent: true },
                  { label: "SUPPLY RUNWAY", value: "~14 MORE YEARS", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + BROLL_SHOT_DUR + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4272}>
            <SafeKicker label="THE 30-YEAR OVERHANG · 2011 GLUT TO ~2040 CLEARANCE" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "560px 1fr",
                gap: 40,
                alignItems: "center",
              }}
            >
              <SplitFlapCounterNBE
                label="STILL LOCKED AS OF JUN 30, 2026"
                fromValue="1.4B"
                toValue="$715M"
                flipFrame={-6}
                flipDuration={10}
                tone="red"
                width={560}
                fontSize={114}
              />

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderLeft: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "30px 36px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  DECADE-AND-A-HALF DRAWDOWN PACE
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 42, fontWeight: 800, color: "#FAFAF7", lineHeight: 1.14, marginTop: 10 }}>
                  It took nearly 15 years to absorb half the pile — leaving ~14 more years of idle brass in Reserve cages.
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: "rgba(250,250,247,0.78)", marginTop: 16 }}>
                  SOURCE: FEDERAL RESERVE BOARD $1 COIN REPORT (DEC 2026)
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep42/coin_box_cutout.png"
              tag="THE LONG ECHO OF A 3-YEAR PROGRAM"
              caption="A Direct Ship loophole that ran from 2008 to 2011 left a physical inventory shadow stretching past 2040."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep42/dollar_coin_cutout.png"
              items={[
                { label: "DIRECT SHIP RUN", value: "2008–2011 (3 YEARS)" },
                { label: "VAULT DRAWDOWN", value: "2011–2040 (~29 YEARS)", accent: true },
                { label: "JUNE 2026 BALANCE", value: "$715M UNSPENT", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + BROLL_SHOT_DUR + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4273}>
              <SafeKicker label="15-YEAR VAULT DRAWDOWN · HALF THE PILE STILL UNMOVED" tone="red" />
              <MarkerSplitBar
                title="OVER *HALF* THE 2011 VAULT SURPLUS REMAINS LOCKED IN 2026"
                subtitle="Federal Reserve Dec 2026 Report to Congress: ~$685M drawn down over 15 years vs. $715M still stacked in vaults"
                segments={[
                  { label: "Still Locked in Fed Vaults (Jun 30, 2026)", value: 715, displayValue: "$715M (51%)", isRed: true },
                  { label: "Absorbed Since Dec 2011 (~15 Yrs)", value: 685, displayValue: "~$685M (49%)" },
                ]}
                surface="cream"
                x={88}
                y={200}
                width={1744}
                height={360}
                startFrame={-12}
                seed={4273}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/vault_wheel_cutout.png"
                items={[
                  { label: "2011 STOCKPILE", value: "~1.4 BILLION COINS" },
                  { label: "JUN 2026 STOCKPILE", value: "$715M (~51% LEFT)", accent: true },
                  { label: "STRUCTURAL LESSON", value: "THE SPLIT-BUDGET SEAM →", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_structural_lesson (521..966, 445f) ==================== */}
      {/* Continuous 3-stop DeskCameraCanvas (315f: 3 stops <= 105f each) + grounded LowerLedgerAnchor */}
      <Sequence from={B2.startFrame} durationInFrames={B2_DESK_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <DeskCameraCanvas
            worldWidth={2600}
            worldHeight={1480}
            keyframes={[
              { frame: 0, fx: 670, fy: 660, zoom: 1.05 },
              { frame: 90, fx: 670, fy: 660, zoom: 1.05 },
              { frame: 120, fx: 1930, fy: 660, zoom: 1.05 },
              { frame: 208, fx: 1930, fy: 660, zoom: 1.05 },
              { frame: 238, fx: 1300, fy: 680, zoom: 0.74 },
              { frame: 315, fx: 1300, fy: 680, zoom: 0.74 },
            ]}
          >
            {/* Top Master Architecture Banner (visible on wide pull-back) */}
            <div
              style={{
                position: "absolute",
                left: 160,
                right: 160,
                top: 96,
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
                  STRUCTURAL RULE OF PUBLIC FINANCE · SENATE HEARING S. HRG. 111-845
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 48, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.06, marginTop: 4 }}>
                  Revenue Collector vs. Fee Payer: The Split-Budget Seam
                </div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 800, backgroundColor: NBE_COLORS.red, padding: "10px 20px", whiteSpace: "nowrap" }}>
                ARBITRAGE SEAM
              </div>
            </div>

            {/* LEFT LEDGER: REVENUE COLLECTOR (U.S. MINT DASHBOARD) */}
            <div
              style={{
                position: "absolute",
                left: 160,
                top: 280,
                width: 1020,
                height: 740,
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
                    LEDGER 01 · REVENUE COLLECTOR (U.S. MINT)
                  </span>
                  <Img
                    src={staticFile("media/ep42/coin_box_cutout.png")}
                    style={{ width: 138, height: 108, objectFit: "contain", filter: "drop-shadow(0 10px 16px rgba(17,17,17,0.22))" }}
                  />
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 94, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 12 }}>
                  +$100 AT PAR
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 33, fontWeight: 700, color: NBE_COLORS.inkSoft, lineHeight: 1.24, marginTop: 14 }}>
                  Mint dashboard logged full face-value coin sales ($284M shipped) as healthy public circulation demand.
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18, borderTop: `2.5px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 22 }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted }}>CARD SWIPE SEEN</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink }}>$0.00</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted }}>CREDITED</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.red }}>100% PAR</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted }}>VOLUME</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink }}>$284M</div>
                </div>
              </div>
            </div>

            {/* Center Seam Divider Badge */}
            <div
              style={{
                position: "absolute",
                left: 1218,
                top: 580,
                width: 164,
                height: 164,
                borderRadius: "50%",
                backgroundColor: NBE_COLORS.red,
                border: `5px solid ${NBE_COLORS.ink}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: NBE_FONTS.condensed,
                fontSize: 44,
                fontWeight: 800,
                color: "#FFFFFF",
                boxShadow: "0 16px 30px rgba(215,38,30,0.34)",
                zIndex: 10,
              }}
            >
              <span>SPLIT</span>
              <span style={{ fontSize: 22, fontFamily: NBE_FONTS.mono, letterSpacing: 1.4 }}>SEAM</span>
            </div>

            {/* RIGHT LEDGER: FEE PAYER (TREASURY GENERAL FUND) */}
            <div
              style={{
                position: "absolute",
                left: 1420,
                top: 280,
                width: 1020,
                height: 740,
                backgroundColor: NBE_COLORS.ink,
                border: `4px solid ${NBE_COLORS.red}`,
                borderTop: `14px solid ${NBE_COLORS.red}`,
                padding: "36px 42px",
                boxSizing: "border-box",
                boxShadow: "14px 14px 0 rgba(215,38,30,0.22)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 800, letterSpacing: 1.8, color: NBE_SURFACES.ink.accentText }}>
                    LEDGER 02 · FEE PAYER (TREASURY GENERAL FUND)
                  </span>
                  <Img
                    src={staticFile("media/nbe/card_cutout.png")}
                    style={{ width: 138, height: 108, objectFit: "contain", filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.45))" }}
                  />
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 94, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.94, marginTop: 12 }}>
                  -1.9% SWIPE BILL
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 33, fontWeight: 700, color: "rgba(250,250,247,0.90)", lineHeight: 1.24, marginTop: 14 }}>
                  Treasury&apos;s General Fund absorbed Visa &amp; Mastercard processing fees separately — hiding the bleed from Mint managers.
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18, borderTop: "2.5px dashed rgba(255,122,115,0.36)", paddingTop: 22 }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.72)" }}>FED AVG RATE</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: "#FFFFFF" }}>1.9%</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.72)" }}>IMPLIED FEES</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>~$5.4M</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.72)" }}>NET ARBITRAGE</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: "#FFFFFF" }}>FREE MILES</div>
                </div>
              </div>
            </div>
          </DeskCameraCanvas>

          <LowerLedgerAnchor
            cutoutSrc="media/nbe/marble_bank_cutout.png"
            items={[
              { label: "REVENUE COLLECTOR", value: "U.S. MINT CREDITED AT PAR" },
              { label: "FEE PAYER", value: "TREASURY GENERAL FUND (-1.9%)", accent: true },
              { label: "PUBLIC FINANCE LAW", value: "SPLIT BUDGETS BREED ARBITRAGE", accent: true },
            ]}
            bottom={92}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + B2_DESK_DUR} durationInFrames={B2_TAIL_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4274}>
            <SafeKicker label="THE PUBLIC FINANCE LESSON · ARBITRAGEURS ALWAYS FIND THE SEAM" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                backgroundColor: "#181B22",
                border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                borderLeft: `12px solid ${NBE_SURFACES.ink.accentText}`,
                padding: "36px 44px",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.8 }}>
                SWORN SENATE TESTIMONY · JUNE 16, 2010
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 52, fontWeight: 800, color: "#FAFAF7", lineHeight: 1.12, marginTop: 12 }}>
                Split who collects the revenue from who pays the transaction fee — and private buyers will harvest the seam for years.
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="TWO LEDGERS · ZERO SHARED FEEDBACK LOOP"
              caption="The Mint celebrated steady coin volume on its screen while Treasury's General Fund quietly footed ~$5.4M in implied swipe fees."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/card_cutout.png"
              items={[
                { label: "MINT SCREEN", value: "$284M FACE-VALUE ORDERS" },
                { label: "GENERAL FUND BILL", value: "~$5.4M IMPLIED SWIPE FEES", accent: true },
                { label: "STILL HAPPENING TODAY", value: "PENNY & NICKEL MATH →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_penny_nickel_echo (966..1474, 508f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={BROLL_SHOT_DUR}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_15_accounting_calc.mp4"
          mode="fullbleed"
          kicker="U.S. MINT 2025 ANNUAL REPORT · SMALL-CHANGE DEFICIT"
          badgeText="METAL LOST"
          badgeSub="Stamping a 1¢ penny cost 3.02¢ and a 5¢ nickel cost 13.31¢ — forcing Treasury to halt circulating pennies."
          playbackRate={0.85}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="FY2025 U.S. MINT UNIT COST"
            unitLabel="2025 MINT RPT"
            bars={[
              { label: "1¢ Penny Production Cost", value: 3.02, displayValue: "3.02¢", isRed: true },
              { label: "5¢ Nickel Production Cost", value: 13.31, displayValue: "13.31¢", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={-6}
            durationFrames={90}
          />
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/mint_scale_cutout.png"
            label="CIRCULATING PENNY HALTED"
            sublabel="20th straight year of coin losses!"
            position="top-right"
            stickerSize={154}
            startFrame={80}
            durationFrames={90}
            seed={42702}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + BROLL_SHOT_DUR + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4275}>
              <SafeKicker label="U.S. MINT 2025 ANNUAL REPORT · NEGATIVE SEIGNIORAGE FLOOR" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 162 }}>
                <SeigniorageFloorLedger
                  sourceTag="U.S. MINT 2025 ANNUAL REPORT · 20TH CONSECUTIVE LOSS YEAR"
                  modelBadge="FY2025 UNIT COST AUDIT"
                  headline="METAL LOST THE MATH WAR: PENNY (3.02¢) & NICKEL (13.31¢) BREACH FACE VALUE"
                  leftStageTitle="STAGE 1 · NEGATIVE SEIGNIORAGE FLOOR (FY2025)"
                  rightStageTitle="STAGE 2 · U.S. MINT SMALL-CHANGE DEFICIT MATRIX"
                  peakLabel="FY2025 Nickel Unit Cost (5¢ Face Value)"
                  peakDisplay="13.31¢"
                  peakSub="2.66× face value — $50.9M annual nickel loss (FY24: 13.78¢)"
                  floorLabel="FY2025 Penny Unit Cost (1¢ Face Value)"
                  floorDisplay="3.02¢"
                  floorSub="3.02× face value — $95.6M annual penny loss (FY24: 3.69¢)"
                  floorPct={23}
                  peakBarLabel="FY2025 NICKEL COST · 13.31¢ (2.66× FACE)"
                  floorBarChip="1¢ FACE"
                  hatchBarLabel="-2.02¢ NEGATIVE SEIGNIORAGE PER PENNY"
                  spreadDisplay="-$146.5M"
                  spreadCaption="COMBINED FY2025 PENNY + NICKEL LOSS"
                  spreadSub="20th straight year above face value · circulating penny halted FY25"
                  conduitTop="20TH LOSS YR"
                  conduitBottom="PENNY HALT"
                  regimes={[
                    {
                      code: "01 · FY2024 PENNY & NICKEL",
                      regime: "3.69¢ penny & 13.78¢ nickel",
                      mechanism: "19th consecutive year minting small change below face value",
                      metricDisplay: "3.69¢ / 13.78¢",
                      statusBadge: "FY24 LOSS",
                    },
                    {
                      code: "02 · FY2025 PENNY DEFICIT",
                      regime: "Each 1¢ coin cost 3.02¢ to stamp",
                      mechanism: "Zinc, copper & distribution drove a $95.6M FY2025 deficit",
                      metricDisplay: "-$95.6M",
                      statusBadge: "3.02× FACE",
                    },
                    {
                      code: "03 · FY2025 NICKEL DEFICIT",
                      regime: "Each 5¢ coin cost 13.31¢ to stamp",
                      mechanism: "Cupronickel metal & overhead drove a $50.9M FY2025 deficit",
                      metricDisplay: "-$50.9M",
                      statusBadge: "2.66× FACE",
                    },
                    {
                      code: "04 · TREASURY FY2025 HALT",
                      regime: "Circulating penny suspended FY25",
                      mechanism: "After 20 straight loss years, metal finally lost the math war",
                      metricDisplay: "HALTED",
                      statusBadge: "FY25 STOP",
                      isWinner: true,
                    },
                  ]}
                  stampLabel="PENNY HALTED FY25"
                  footerLeft="SOURCE: U.S. MINT 2025 ANNUAL REPORT (FY24: 3.69¢ / 13.78¢ · FY25: 3.02¢ / 13.31¢)"
                  footerRight="FY25 LOSS: $95.6M PENNY · $50.9M NICKEL"
                  cutoutSrc="media/ep42/dollar_coin_cutout.png"
                  startFrame={-24}
                  stampFrame={4}
                  width={1744}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/mint_scale_cutout.png"
                items={[
                  { label: "FY25 PENNY", value: "3.02¢ ($95.6M LOSS)", accent: true },
                  { label: "FY25 NICKEL", value: "13.31¢ ($50.9M LOSS)", accent: true },
                  { label: "STREAK & HALT", value: "20TH LOSS YR · PENNY HALTED" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + BROLL_SHOT_DUR + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4276}>
            <SafeKicker label="FACE VALUE VS. PRODUCTION COST · U.S. MINT FY2025" tone="red" />
            <EditorialBarChart
              title="SMALL CHANGE BLEEDS CASH: *PRODUCTION COST VS. FACE VALUE*"
              subtitle="U.S. Mint 2025 Annual Report — 20th consecutive year stamping pennies & nickels at a loss"
              rows={[
                { label: "1¢ Penny Face Value", value: 1.0, displayValue: "1.00¢", note: "Legal tender par" },
                { label: "FY2025 Penny Unit Cost ($95.6M Loss)", value: 3.02, displayValue: "3.02¢", isRed: true, note: "Circulating halted FY25" },
                { label: "5¢ Nickel Face Value", value: 5.0, displayValue: "5.00¢", note: "Legal tender par" },
                { label: "FY2025 Nickel Unit Cost ($50.9M Loss)", value: 13.31, displayValue: "13.31¢", isRed: true, note: "2.66× face value" },
              ]}
              maxValue={15.0}
              surface="cream"
              x={88}
              y={178}
              width={1744}
              height={560}
              startFrame={-14}
              seed={4276}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/mint_scale_cutout.png"
              items={[
                { label: "PENNY LOSS (FY25)", value: "$95.6M (3.02¢ / COIN)", accent: true },
                { label: "NICKEL LOSS (FY25)", value: "$50.9M (13.31¢ / COIN)", accent: true },
                { label: "TREASURY ACTION", value: "CIRCULATING PENNY HALTED" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + BROLL_SHOT_DUR + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4277}>
              <SafeKicker label="20TH CONSECUTIVE LOSS YEAR · METAL LOST THE MATH WAR" tone="red" />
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
                    borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "30px 36px",
                    minHeight: 380,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                      U.S. PENNY (1¢ FACE) · FY2025
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 100, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.95, marginTop: 12 }}>
                      <RedPenWrap mode="circle" startFrame={-6} padX={20} padY={12} color={NBE_SURFACES.ink.accentText}>
                        3.02¢
                      </RedPenWrap>
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.35, marginTop: 16 }}>
                      Down from 3.69¢ in FY24 yet still triple face value — logging a $95.6M deficit before Treasury suspended circulating pennies.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                    CIRCULATING PENNY SUSPENDED FY2025
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: "2.5px solid rgba(250,250,247,0.28)",
                    borderTop: "10px solid #FAFAF7",
                    padding: "30px 36px",
                    minHeight: 380,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.74)", letterSpacing: 1.5 }}>
                      U.S. NICKEL (5¢ FACE) · FY2025
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 100, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.95, marginTop: 12 }}>
                      13.31¢
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.35, marginTop: 16 }}>
                      Down slightly from 13.78¢ in FY24 yet still 2.66× face value — adding another $50.9M taxpayer loss in FY2025.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                    20TH CONSECUTIVE LOSS YEAR AT U.S. MINT
                  </div>
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/nbe/office_stamp_cutout.png"
                tag="NEGATIVE SEIGNIORAGE · RISING METAL VS. FIXED FACE VALUE"
                caption="Physical coins lose economics from both ends: heavy $1 coins sit idle in vaults, while small change costs multiples of par."
                left={88}
                bottom={244}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/ep42/dollar_coin_cutout.png"
                items={[
                  { label: "COMBINED FY25 LOSS", value: "$146.5M (PENNY + NICKEL)", accent: true },
                  { label: "LOSS STREAK", value: "20 STRAIGHT YEARS" },
                  { label: "PATTERN", value: "EVERY COIN RIDES A RAIL →", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 4: b04_incentive_mirror (1474..1925, 451f) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={BROLL_SHOT_DUR}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_13_airport_tarmac.mp4"
          mode="fullbleed"
          kicker="THE INCENTIVE MIRROR · MONEY RIDES ON PAYMENT RAILS"
          badgeText="HARVEST THE GAP"
          badgeSub="Whenever a government subsidizes a new payment rail without retiring the old one, private users harvest the gap."
          playbackRate={0.85}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/boarding_pass_cutout.png"
            label="SUBSIDIZED NEW RAIL"
            sublabel="Old rail stayed live -> arbitrage!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={90}
            seed={42703}
          />
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1110}
            y={236}
            width={670}
            height={304}
            label="FEES + STORAGE + POLITICAL INERTIA"
            color={NBE_COLORS.red}
            startFrame={80}
            durationFrames={90}
            seed={42704}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + BROLL_SHOT_DUR + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4278}>
              <SafeKicker label="COIN & PAYMENT-RAIL FRICTION BREAKDOWN · FEDERAL RESERVE AUDIT" tone="red" />
              <MarkerDonutChart
                title="PAYMENT-RAIL FRICTION: *60% BOOMERANGED BACK*"
                subtitle="Native American $1 coins shipped via Direct Ship vs. retained in public circulation"
                slices={[
                  { label: "Returned Straight to Fed Vaults", value: 60, displayValue: "~60%", isRed: true },
                  { label: "Circulated / Held Outside Vaults", value: 40, displayValue: "~40%" },
                ]}
                centerLabel="~60%"
                centerSub="RETURNED"
                surface="cream"
                x={88}
                y={170}
                width={1060}
                height={570}
                startFrame={-12}
                seed={4278}
              />

              <div
                style={{
                  position: "absolute",
                  right: 88,
                  top: 230,
                  width: 610,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "28px 32px",
                  boxShadow: "10px 10px 0 rgba(17,17,17,0.14)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                  THREE FORCES BEHIND EVERY RAIL
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 16 }}>
                  {[
                    { k: "01 · SWIPE FEES", v: "1.9% federal card processing hidden in General Fund" },
                    { k: "02 · STORAGE COSTS", v: "$650K Dallas vault + >$3M inter-bank surplus trucking" },
                    { k: "03 · POLITICAL INERTIA", v: "$1 paper bill stayed live alongside heavy brass coins" },
                  ].map((f) => (
                    <div key={f.k} style={{ borderTop: `1.5px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 12 }}>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.ink }}>{f.k}</div>
                      <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 3 }}>{f.v}</div>
                    </div>
                  ))}
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/boarding_pass_cutout.png"
                items={[
                  { label: "NATIVE $1 RETURN", value: "~60% BACK TO FED VAULTS", accent: true },
                  { label: "CIRCULATED / HELD", value: "~40% RETAINED" },
                  { label: "RAIL PRINCIPLE", value: "FEES + STORAGE + INERTIA", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + BROLL_SHOT_DUR + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4279}>
            <SafeKicker label="THE PATTERN ACROSS EVERY COIN CRISIS · RAILS BEAT METAL" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 28,
              }}
            >
              {[
                {
                  code: "RAIL FORCE 01",
                  title: "TRANSACTION FEES",
                  body: "Every credit-card swipe pulls 1%–3% interchange before a single coin ever changes hands.",
                  tag: "1.9% FED AVG",
                },
                {
                  code: "RAIL FORCE 02",
                  title: "PHYSICAL STORAGE",
                  body: "Heavy metal needs armored vans, reinforced steel vaults, and regional rebalancing.",
                  tag: ">$3M TRUCKING",
                },
                {
                  code: "RAIL FORCE 03",
                  title: "POLITICAL INERTIA",
                  body: "Refusing to retire the paper bill guaranteed retail drawers never switched over.",
                  tag: "$1 NOTE KEPT",
                },
              ].map((card) => (
                <div
                  key={card.code}
                  style={{
                    backgroundColor: "#181B22",
                    border: "2.5px solid rgba(250,250,247,0.26)",
                    borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "28px 30px",
                    minHeight: 356,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                      {card.code}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 10 }}>
                      {card.title}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.35, marginTop: 14 }}>
                      {card.body}
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.34)", paddingTop: 10 }}>
                    {card.tag}
                  </div>
                </div>
              ))}
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/card_cutout.png"
              tag="THE UNIVERSAL ARBITRAGE RULE"
              caption="Subsidize a new payment rail while leaving the old rail untouched, and private users will harvest the spread."
              left={88}
              bottom={244}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep42/dollar_coin_cutout.png"
              items={[
                { label: "NEW RAIL SUBSIDY", value: "$0 POSTAGE + CARD SWIPES" },
                { label: "OLD RAIL KEPT", value: "PAPER $1 BILL UNTOUCHED", accent: true },
                { label: "WHO ELSE WON?", value: "THE CARD NETWORKS →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + BROLL_SHOT_DUR + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4280}>
            <SafeKicker label="THE SILENT SECOND WINNER · WHO COLLECTED ON EVERY SWIPE?" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                backgroundColor: NBE_COLORS.receipt,
                border: `3.5px solid ${NBE_COLORS.ink}`,
                borderLeft: `12px solid ${NBE_COLORS.red}`,
                padding: "40px 48px",
                boxShadow: "12px 12px 0 rgba(17,17,17,0.14)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8 }}>
                FOLLOW THE INTERCHANGE TOLL
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 54, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12, marginTop: 14 }}>
                Travelers flying for free weren&apos;t the only winners — every box cycled from Mint checkout to bank vault paid the card rails first.
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep42/dollar_coin_cutout.png"
              tag="ZERO LOANS EXTENDED · PURE NETWORK TOLL"
              caption="Across $284M in card-funded coin orders, Visa and Mastercard rails extracted a toll on every checkout click."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/card_cutout.png"
              items={[
                { label: "DIRECT SHIP SWIPES", value: "$284 MILLION CYCLED" },
                { label: "IMPLIED CARD FEES", value: "~$5.4M AT 1.9% AVG", accent: true },
                { label: "NEXT DEEP DIVE", value: "HOW CARD RAILS COLLECT TOLLS →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_end_screen_bridge (1925..2529, 604f) ==================== */}
      <Sequence from={B5.startFrame} durationInFrames={BROLL_SHOT_DUR}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_14_jet_boarding.mp4"
          mode="fullbleed"
          kicker="THE OTHER WINNER · PAYMENT NETWORK TOLLBOOTHS"
          badgeText="EVERY TAP PAYS"
          badgeSub="Every time a coin box cycled from Mint checkout to a bank vault, the card payment rails collected a toll."
          playbackRate={0.85}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/boarding_pass_cutout.png"
            label="FREE FLIGHTS WERE ONLY HALF"
            sublabel="Card rails collected on every swipe!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={90}
            seed={42705}
          />
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={1140}
            y={236}
            width={620}
            height={296}
            label="ZERO CREDIT RISK · PURE INTERCHANGE TOLL"
            color={NBE_COLORS.red}
            startFrame={80}
            durationFrames={90}
            seed={42706}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S5_A: Ink CutoutStage callout-pin (card_cutout.png, ALL noteY >= 196!) */}
      <Sequence from={B5.startFrame + BROLL_SHOT_DUR} durationInFrames={B5_CALLOUT_DUR}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4281}>
              <SafeKicker label="THE PAYMENT-RAIL TOLLBOOTH · ZERO LOANS EXTENDED, TOLL ON EVERY SWIPE" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/nbe/card_cutout.png"
                x={680}
                y={270}
                cutoutWidth={560}
                rotationDeg={-5}
                startFrame={-12}
                callouts={[
                  {
                    fromX: 520,
                    fromY: 274,
                    toX: 740,
                    toY: 365,
                    label: "1.9% avg federal swipe toll",
                    noteX: 118,
                    noteY: 224,
                    curveOffset: -28,
                    startFrame: -8,
                  },
                  {
                    fromX: 1410,
                    fromY: 334,
                    toX: 1190,
                    toY: 420,
                    label: "Zero dimes ever lent by network!",
                    noteX: 1420,
                    noteY: 248,
                    curveOffset: 30,
                    startFrame: 4,
                  },
                  {
                    fromX: 520,
                    fromY: 632,
                    toX: 790,
                    toY: 540,
                    label: "Every tap feeds the tollbooth",
                    noteX: 118,
                    noteY: 586,
                    curveOffset: 26,
                    startFrame: 14,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep42/dollar_coin_cutout.png"
                items={[
                  { label: "CREDIT RISK TAKEN", value: "$0 LENT BY NETWORK" },
                  { label: "DIRECT SHIP TOLL", value: "~$5.4M IMPLIED FEES", accent: true },
                  { label: "CORE MECHANISM", value: "PAYMENT RAILS COLLECT A TOLL ON EVERY TAP", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* S5_B: Cream Tollbooth Bridge Card */}
      <Sequence from={B5.startFrame + BROLL_SHOT_DUR + B5_CALLOUT_DUR} durationInFrames={B5_TOLL_DUR}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4282}>
              <SafeKicker label="FINANCE'S MOST PROFITABLE TOLLBOOTH · NEXT CASE FILE" tone="red" />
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
                    border: `3.5px solid ${NBE_COLORS.ink}`,
                    borderTop: `10px solid ${NBE_COLORS.ink}`,
                    padding: "30px 36px",
                    minHeight: 380,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "10px 10px 0 rgba(17,17,17,0.12)",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                      THIS EPISODE · $1 COIN LOOPHOLE
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 12 }}>
                      $284M CYCLED
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.35, marginTop: 14 }}>
                      Treasury&apos;s General Fund paid the card swipe on every coin box while 1.4B brass coins stacked up in Fed vaults.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 12 }}>
                    $715M STILL LOCKED IN FED VAULTS (2026)
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3.5px solid ${NBE_COLORS.red}`,
                    borderTop: `10px solid ${NBE_COLORS.red}`,
                    padding: "30px 36px",
                    minHeight: 380,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "10px 10px 0 rgba(215,38,30,0.16)",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                      NEXT MACHINE · CARD PAYMENT RAILS
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 0.98, marginTop: 12 }}>
                      TOLL ON EVERY TAP
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.35, marginTop: 14 }}>
                      How card networks collect a fee on every checkout swipe worldwide without ever lending a single dime of credit.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, borderTop: `2px dashed ${NBE_COLORS.red}`, paddingTop: 12 }}>
                    ZERO CREDIT RISK · PURE RAIL INTERCHANGE
                  </div>
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/nbe/card_cutout.png"
                tag="PAYMENT RAILS COLLECT A TOLL ON EVERY TAP"
                caption="From $250 coin boxes to your morning coffee, every card tap passes through the exact same tollbooth architecture."
                left={88}
                bottom={244}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/boarding_pass_cutout.png"
                items={[
                  { label: "TREASURY SWIPE COST", value: "1.9% FED AVG (FY09)" },
                  { label: "NETWORK LENDING", value: "$0 LOANED" },
                  { label: "UP NEXT", value: "PAYMENT RAILS COLLECT A TOLL ON EVERY TAP →", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
      </Sequence>

      {/* S5_C: Clean Crimson Forward End-Screen Bridge (ZERO promo spam!) */}
      <Sequence from={B5.startFrame + BROLL_SHOT_DUR + B5_CALLOUT_DUR + B5_TOLL_DUR} durationInFrames={B5_ENDSCREEN_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4283}>
              <SafeKicker label="NEXT FORENSIC AUDIT · INSIDE THE PAYMENT-RAIL TOLLBOOTH" tone="ink" />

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
                    NEXT CASE FILE · CARD INTERCHANGE ECONOMICS
                  </div>
                  <div style={{ marginTop: 14 }}>
                    <EditorialHeadlineReveal
                      text="Payment Rails Collect a *Toll on Every Tap*"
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
                    Travelers took the miles — yet card networks took a cut on every box cycled from Mint checkout to bank vault without ever lending a dime.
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
                    BREAK DOWN THE TOLLBOOTH MACHINE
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
                    CONTINUE →
                  </div>
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/nbe/card_cutout.png"
                tag="COIN ARBITRAGE → PAYMENT-RAIL INTERCHANGE"
                caption="How Visa & Mastercard turn every ordinary card tap into one of finance's highest-margin tollbooths."
                left={88}
                bottom={242}
                width={820}
              />

              {/* Right Column: Clean Empty 16:9 Registration Frame for YouTube End-Screen Video Card */}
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
                    UP NEXT · CARD NETWORK TOLLBOOTH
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
                  <span>PAYMENT-RAIL ECONOMICS</span>
                  <span>INTERCHANGE TOLLBOOTH</span>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/ep42/dollar_coin_cutout.png"
                items={[
                  { label: "VAULT SURPLUS (2026)", value: "$715M (~14 YRS SUPPLY)" },
                  { label: "CARD RAIL RULE", value: "PAYMENT RAILS COLLECT A TOLL ON EVERY TAP", accent: true },
                  { label: "NEXT BREAKDOWN", value: "CARD NETWORK TOLLBOOTH →", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
