import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import {
  EditorialBarChart,
  MarkerDonutChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp38Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH06 = getEp38Chapter("ch06");
const B1 = getBeat(CH06, "b01_porsche_cautionary_tale"); // 0..649 (649f)
const B2 = getBeat(CH06, "b02_porsche_margin_crash"); // 649..1248 (599f)
const B3 = getBeat(CH06, "b03_ferrari_china_firewall"); // 1248..1645 (397f)
const B4 = getBeat(CH06, "b04_hermes_ceiling_and_risks"); // 1645..2263 (618f)

/** Beat 1 (649f): S0 broll_11 (200f) + S1 ComparisonScaleBoard (185f) + S2 DeskCameraCanvas (135f) + S3 crimson shock (129f). */
const B1_S0_DUR = 200;
const B1_S1_DUR = 185;
const B1_S2_DUR = 135;
const B1_S3_DUR = Math.max(60, B1.durationFrames - B1_S0_DUR - B1_S1_DUR - B1_S2_DUR); // 129f

/** Beat 2 (599f): sliceSubShots(B2, 150) -> [150, 150, 150, 149]. */
const S2 = sliceSubShots(B2, 150);

/** Beat 3 (397f): S0 broll_09 (198f, lands on "941 cars all year") + S1 MarkerSplitBar (100f) + S2 MarkerDonutChart (99f). */
const B3_S0_DUR = 198;
const B3_S1_DUR = 100;
const B3_S2_DUR = Math.max(60, B3.durationFrames - B3_S0_DUR - B3_S1_DUR); // 99f

/** Beat 4 (618f): S0 EditorialBarChart (165f) + S1 Hermès ceiling (130f) + S2 EvidenceHighlightCard (165f) + S3 crimson warning (158f). */
const B4_S0_DUR = 165;
const B4_S1_DUR = 130;
const B4_S2_DUR = 165;
const B4_S3_DUR = Math.max(60, B4.durationFrames - B4_S0_DUR - B4_S1_DUR - B4_S2_DUR); // 158f

/**
 * 2 unique disjoint Ch06 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch05 or Ch07:
 * B1_S0(200, broll_11_highway_bridge_cars) + B3_S0(198, broll_09_financial_skyline) = 398f (17.6% of 2263f).
 */
export const brollDurationFrames = 398;

export const Ep38Ch06: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + B1_S0_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + B1_S0_DUR + B1_S1_DUR + 8, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 4, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
    { frame: B2.startFrame + S2[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + B3_S0_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + B4_S0_DUR + B4_S1_DUR + 8, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + B4_S0_DUR + B4_S1_DUR + B4_S2_DUR + 6, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        silenceDips={[{ startFrame: B2.startFrame - 10, endFrame: B2.startFrame, fadeFrames: 4 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_porsche_cautionary_tale (0..649, 649f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <SplitFootageDesk
          src="media/ep38/broll/broll_11_highway_bridge_cars.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · THE PORSCHE WARNING SHOT"
          badgeText="20.5× VOLUME"
          badgeSub="Why couldn't Porsche copy Ferrari's 30% margin engine? It chose scale."
          playbackRate={0.81}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/red_sedan_cutout.png"
            label="PORSCHE: 279,449 CARS"
            sublabel="20.5× Ferrari volume!"
            position="top-right"
            stickerSize={164}
            startFrame={-6}
            durationFrames={B1_S0_DUR + 16}
            seed={3861}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR} durationInFrames={B1_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3862}>
              <SafeKicker label="THE VOLUME CHASM · FERRARI FY25 VS. PORSCHE AG FY25" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="FERRARI FY25 (FORM 20-F)"
                leftValue={13640}
                leftDecimals={0}
                leftSub="Capped Maranello output · €154,671 EBIT / car (29.5% margin)"
                unitCount={20}
                unitShape="box"
                rightEyebrow="PORSCHE AG FY25 ANNUAL REPORT"
                rightStat="279,449"
                rightSub="20.5× Ferrari volume!"
                rightCutoutSrc="media/ep38/red_supercar_cutout.png"
                x={88}
                y={176}
                width={1744}
                height={616}
                startFrame={-12}
                slamFrame={4}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/red_sedan_cutout.png"
                items={[
                  { label: "FERRARI FY25", value: "13,640 CARS (29.5% EBIT)" },
                  { label: "PORSCHE FY25", value: "279,449 CARS (20.5× SCALE)", accent: true },
                  { label: "STRATEGIC FORK", value: "CAP OUTPUT VS. CHASE SCALE", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR + B1_S1_DUR} durationInFrames={B1_S2_DUR}>
        <DeskCameraCanvas
          worldWidth={1920}
          worldHeight={1080}
          keyframes={[
            { frame: 0, fx: 938, fy: 536, zoom: 1.02 },
            { frame: 68, fx: 984, fy: 544, zoom: 1.04 },
            { frame: B1_S2_DUR - 1, fx: 960, fy: 540, zoom: 1.01 },
          ]}
        >
          {/* Strictly inside [96..1820] horizontal and [112..968] vertical bounds */}
          <div
            style={{
              position: "absolute",
              left: 96,
              top: 112,
              width: 1724,
              height: 856,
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
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                borderLeft: `10px solid ${NBE_COLORS.red}`,
                padding: "16px 26px",
                boxShadow: "0 14px 28px rgba(17,17,17,0.18)",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    color: NBE_SURFACES.ink.accentText,
                    letterSpacing: 1.6,
                  }}
                >
                  STUTTGART CASE FILE · WHY MASS LUXURY LOOKED EASY
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, lineHeight: 1.0, marginTop: 4 }}>
                  THE BOOM-TO-VISE TIMELINE
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NBE_COLORS.red,
                  color: "#FFFFFF",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  padding: "8px 16px",
                  letterSpacing: 1.1,
                }}
              >
                PORSCHE AG FY25
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, alignItems: "stretch" }}>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `9px solid ${NBE_COLORS.ink}`,
                  padding: "24px 26px",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.10)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 14,
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.4 }}>
                    STAGE 01 · EASY SCALE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 10 }}>
                    CROSSOVERS &amp; CHINA BOOM
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 12 }}>
                    High-volume luxury SUVs and surging Chinese showroom orders made sprawling plant expansion look effortless.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>
                    FY24 MARGIN: 14.1%
                  </span>
                  <Img src={staticFile("media/nbe/red_sedan_cutout.png")} style={{ width: 74, height: 60, objectFit: "contain" }} />
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.red,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "24px 26px",
                  color: "#FFFFFF",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.14)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 14,
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.4, backgroundColor: NBE_COLORS.ink, display: "inline-block", padding: "4px 10px" }}>
                    STAGE 02 · DOUBLE SHOCK
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.0, marginTop: 12 }}>
                    CHINA COOLS · EV STUMBLES
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(255,255,255,0.92)", lineHeight: 1.32, marginTop: 12 }}>
                    Showroom demand cooled sharply right as expensive electric rollouts and battery retooling hit the P&amp;L.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,255,255,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>
                    279,449 UNITS · €36.27B REV
                  </span>
                  <Img src={staticFile("media/nbe/steel_clamp_cutout.png")} style={{ width: 72, height: 60, objectFit: "contain" }} />
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `9px solid ${NBE_COLORS.red}`,
                  padding: "24px 26px",
                  color: "#FAFAF7",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.14)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 14,
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                    STAGE 03 · MARGIN SNAP
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: "#FAFAF7", lineHeight: 1.0, marginTop: 10 }}>
                    FIXED-COST VISE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32, marginTop: 12 }}>
                    Giant factories keep billing overhead even when buyers pause — crushing FY25 EBIT down to €413M.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(250,250,247,0.26)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    FY25 MARGIN: 1.1%
                  </span>
                  <Img src={staticFile("media/nbe/thermal_receipt_cutout.png")} style={{ width: 70, height: 60, objectFit: "contain" }} />
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: NBE_COLORS.receipt,
                border: `3px solid ${NBE_COLORS.ink}`,
                borderTop: `6px solid ${NBE_COLORS.red}`,
                padding: "14px 26px",
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>PORSCHE SCALE</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink }}>279,449 VEHICLES (20.5×)</div>
              </div>
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>FY24 → FY25 EBIT</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.red }}>€5,637M → €413M (-92.7%)</div>
              </div>
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>PRIMARY FILING</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink }}>PORSCHE AG FY25 REPORT</div>
              </div>
            </div>
          </div>
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR + B1_S1_DUR + B1_S2_DUR} durationInFrames={B1_S3_DUR}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3863}>
            <SafeKicker label="THE VOLUME TRAP · WHEN DEMAND COOLS ON MASS LUXURY" tone="ink" />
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
                tag="PORSCHE VS. FERRARI VOLUME"
                sub="279,449 vs. 13,640 cars"
                accent="ink"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  20.5×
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
                  WHEN CHINA COOLED &amp; EV ROLLOUTS STUMBLED
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12 }}>
                  Rapid factory scale looked like easy growth during the boom — until showroom demand suddenly cooled.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                  Look straight at Porsche AG&apos;s audited FY25 income statement to see the brutal cost of chasing volume.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/steel_clamp_cutout.png"
              tag="MASS-LUXURY OPERATING LEVERAGE"
              caption="High-volume tooling works wonders at 100% plant capacity — and snaps violently the instant demand slips."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_sedan_cutout.png"
              items={[
                { label: "VOLUME BET", value: "279,449 VEHICLES (20.5×)" },
                { label: "DUAL SHOCK", value: "CHINA COOLING + EV STUMBLE", accent: true },
                { label: "NEXT EXHIBIT", value: "14.1% → 1.1% MARGIN CRASH", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_porsche_margin_crash (649..1248, 599f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3864}>
              <SafeKicker label="PORSCHE AG ANNUAL REPORT (MAR 2026) · OPERATING MARGIN COLLAPSE" tone="red" />
              <MarkerChart
                title="PORSCHE OPERATING MARGIN: *14.1% → 1.1%* IN ONE YEAR"
                subtitle="Audited Porsche AG operating return on sales (FY24 €5,637M EBIT → FY25 €413M EBIT on €36.27B revenue)"
                data={[
                  { label: "Porsche FY24 (€5,637M EBIT)", value: 14.1, displayValue: "14.1%" },
                  { label: "Porsche FY25 (€413M EBIT)", value: 1.1, displayValue: "1.1%", isRed: true },
                ]}
                maxValue={17}
                surface="ink"
                x={120}
                y={170}
                width={1680}
                height={595}
                startFrame={-24}
                seed={3864}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "PORSCHE FY24 EBIT", value: "€5,637M (14.1% MARGIN)" },
                  { label: "PORSCHE FY25 EBIT", value: "€413M (1.1% MARGIN)", accent: true },
                  { label: "EBIT PER CAR", value: "€18,142 → €1,478 / CAR", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3865}>
            <SafeKicker label="THE FIXED-COST VISE · PER-CAR PROFIT COLLAPSE" tone="red" />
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
                tag="PORSCHE FY25 EBIT DROP"
                sub="€5,637M → €413M · Fixed-cost vise"
                accent="red"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  -92.7%
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderLeft: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "30px 36px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 14,
                  boxShadow: "0 20px 44px rgba(0,0,0,0.40)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: NBE_SURFACES.ink.accentText }}>
                  FIXED-COST VISE · PER-VEHICLE REALITY
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98 }}>
                  €1,478 EBIT / CAR
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.86)", lineHeight: 1.32 }}>
                  Down from €18,142 per car in FY24 — less than 1% of Ferrari&apos;s audited €154,671 operating profit per vehicle.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/steel_clamp_cutout.png"
              tag="RELENTLESS FIXED PLANT BILLS"
              caption="Sprawling multi-hundred-thousand-unit factories carry fixed depreciation and labor bills the moment volume dips."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep38/red_supercar_cutout.png"
              items={[
                { label: "PORSCHE EBIT / CAR", value: "€1,478 (FY25)", accent: true },
                { label: "FERRARI EBIT / CAR", value: "€154,671 (FY25 · 105×)", accent: true },
                { label: "TOTAL EBIT DROP", value: "-92.7% (€5.64B → €413M)" },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3866}>
            <SafeKicker label="THE OPERATING LEVERAGE TRAP · WHY SCALE CAN'T SHRINK BACK" tone="red" />
            <MarkerFlowDiagram
              title="WHY MASS-LUXURY MARGINS *SNAP* WHEN VOLUME DIPS"
              subtitle="Once you tool factories for 280,000+ cars, fixed plant overhead turns any demand dip into an earnings cliff"
              layout="horizontal"
              nodes={[
                { id: "tool", label: "SCALE PLANTS", sub: "279,449 cars" },
                { id: "dip", label: "VOLUME DIPS", sub: "Fixed bills stay", isRed: true },
                { id: "snap", label: "1.1% MARGIN", sub: "€1,478 / car", isRed: true },
              ]}
              edges={[
                { from: "tool", to: "dip", label: "HIGH FIXED COST" },
                { from: "dip", to: "snap", label: "-92.7% EBIT", isRed: true },
                { from: "snap", to: "tool", label: "HARD TO SHRINK" },
              ]}
              surface="cream"
              x={88}
              y={168}
              width={1744}
              height={545}
              startFrame={-12}
              seed={3866}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_clamp_cutout.png"
              items={[
                { label: "STEP 1", value: "BUILD FOR 280K+ SCALE" },
                { label: "STEP 2", value: "FIXED OVERHEAD LOCKS IN", accent: true },
                { label: "STEP 3", value: "SHRINKING BACK IS BRUTAL", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3867}>
            <SafeKicker label="ONE-WAY RATCHET · SCALE IS HARD TO REVERSE" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/steel_clamp_cutout.png"
              cutoutWidth={490}
              rotationDeg={-3}
              x={186}
              y={224}
              arrowColor={NBE_SURFACES.ink.accentText}
              noteColor="#FAFAF7"
              startFrame={-10}
              callouts={[
                {
                  fromX: 1125,
                  fromY: 274,
                  toX: 730,
                  toY: 348,
                  label: "279,449 UNIT TOOLING",
                  noteX: 1155,
                  noteY: 242,
                  curveOffset: -18,
                  startFrame: -8,
                },
                {
                  fromX: 1125,
                  fromY: 466,
                  toX: 745,
                  toY: 478,
                  label: "€5.64B → €413M EBIT",
                  noteX: 1155,
                  noteY: 434,
                  curveOffset: -4,
                  startFrame: -4,
                },
                {
                  fromX: 1125,
                  fromY: 646,
                  toX: 725,
                  toY: 590,
                  label: "CAN'T SHRINK BACK",
                  noteX: 1155,
                  noteY: 614,
                  curveOffset: 16,
                  startFrame: 0,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_sedan_cutout.png"
              items={[
                { label: "LOCKED CAPACITY", value: "SPRAWLING VOLUME PLANTS" },
                { label: "EARNINGS SHOCK", value: "14.1% → 1.1% MARGIN", accent: true },
                { label: "NEXT AUDIT", value: "HOW FERRARI DODGED IT", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_ferrari_china_firewall (1248..1645, 397f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <SplitFootageDesk
          src="media/ep38/broll/broll_09_financial_skyline.mp4"
          mode="fullbleed"
          kicker="FERRARI FY25 GEOGRAPHIC FIREWALL · FORM 20-F"
          badgeText="6.9% CHINA"
          badgeSub="Management kept Mainland China, HK & Taiwan to just 941 cars."
          playbackRate={0.82}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/tollgate_booth_cutout.png"
            label="941 CARS ONLY"
            sublabel="6.9% Greater China share"
            position="top-right"
            stickerSize={164}
            startFrame={-6}
            durationFrames={B3_S0_DUR + 16}
            seed={3868}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_S0_DUR} durationInFrames={B3_S1_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3869}>
              <SafeKicker label="THE CHINA & POWERTRAIN FIREWALL · FY25 20-F & CMD 2030" tone="red" />
              <MarkerSplitBar
                title="GREATER CHINA CAPPED AT *6.9%* (941 CARS ALL YEAR)"
                subtitle="Audited FY25 shipment mix (13,640 total): EMEA 46.5% · Americas 28.9% · Rest of APAC 17.7% · Greater China 6.9%"
                segments={[
                  { label: "EMEA (6,346)", value: 46.5, displayValue: "46.5%" },
                  { label: "Americas (3,937)", value: 28.9, displayValue: "28.9%" },
                  { label: "APAC (2,416)", value: 17.7, displayValue: "17.7%" },
                  { label: "China (941)", value: 6.9, displayValue: "6.9%", isRed: true },
                ]}
                surface="cream"
                x={88}
                y={174}
                width={1744}
                height={310}
                startFrame={-12}
                seed={3869}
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
                    GEOGRAPHIC FIREWALL · FY25 20-F
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 6 }}>
                    93.1% EX-CHINA BALANCE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 8, lineHeight: 1.28 }}>
                    Mainland China was just 4.3% of shipments — insulating Maranello from single-market cooling.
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
                    2030 CMD TARGET · HALVED EV GOAL
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 1.0, marginTop: 6 }}>
                    40% ICE · 40% HYBRID · 20% EV
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 8, lineHeight: 1.28 }}>
                    Cut its 2030 EV target in half (from 40% down to 20%) so combustion and hybrid stay core.
                  </div>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/tollgate_booth_cutout.png"
                items={[
                  { label: "GREATER CHINA", value: "6.9% (941 CARS)", accent: true },
                  { label: "FY25 POWERTRAIN", value: "58% ICE / 42% HYBRID" },
                  { label: "2030 CMD MIX", value: "40% ICE · 40% HYB · 20% EV", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + B3_S0_DUR + B3_S1_DUR} durationInFrames={B3_S2_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3870}>
            <SafeKicker label="2030 CAPITAL MARKETS DAY · POWERTRAIN DISCIPLINE" tone="red" />
            <MarkerDonutChart
              title="FERRARI *HALVED* ITS 2030 EV TARGET TO 20%"
              subtitle="Capital Markets Day 2030 6-K (Oct 2025) vs. 2022 plan (40% EV) — keeping ICE and hybrids at 80% of the catalog"
              slices={[
                { label: "Internal Combustion (ICE)", value: 40, displayValue: "40% ICE" },
                { label: "Hybrid Powertrains", value: 40, displayValue: "40% HYBRID" },
                { label: "Full Electric (Halved from 40%)", value: 20, displayValue: "20% EV", isRed: true },
              ]}
              centerLabel="20%"
              centerSub="2030 EV CAP"
              surface="ink"
              x={140}
              y={170}
              width={1640}
              height={595}
              startFrame={-24}
              seed={3870}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep38/red_supercar_cutout.png"
              items={[
                { label: "2022 PLAN", value: "40% FULL EV BY 2030" },
                { label: "2030 REVISED", value: "20% EV (CUT IN HALF)", accent: true },
                { label: "CATALOG CORE", value: "80% ICE + HYBRID ENGINES", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_hermes_ceiling_and_risks (1645..2263, 618f) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3871}>
              <SafeKicker label="THE MARGIN LADDER · LUXURY HOUSE VS. MASS AUTOMAKERS" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 170 }}>
                <EditorialBarChart
                  title="CLOSER TO *HERMÈS* THAN TO DETROIT OR STUTTGART"
                  subtitle="Audited operating margins across luxury & auto filings (Hermès URD · RACE 9M 26 · TM FY26 · F FY25 Adj · Porsche FY25)"
                  rows={[
                    {
                      label: "Hermès (FY25 Recurring EBIT)",
                      value: 41.0,
                      displayValue: "41.0%",
                      note: "€6,569M EBIT on €16.00B revenue",
                    },
                    {
                      label: "Ferrari (9M 26 · FY25 29.5%)",
                      value: 30.2,
                      displayValue: "30.2%",
                      isRed: true,
                      note: "€1,716M EBIT on €5,682M (9M 26)",
                    },
                    {
                      label: "Toyota Cons. (FY26 20-F)",
                      value: 7.4,
                      displayValue: "7.4%",
                      note: "9.60M cars · $2,599 EBIT/car",
                    },
                    {
                      label: "Ford Adjusted (FY25 Non-GAAP)",
                      value: 3.6,
                      displayValue: "3.6%",
                      note: "4.40M wholesales (GAAP -4.9%)",
                    },
                    {
                      label: "Porsche AG (FY25 Annual Report)",
                      value: 1.1,
                      displayValue: "1.1%",
                      note: "279,449 cars · down from 14.1%",
                    },
                  ]}
                  maxValue={46}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={600}
                  startFrame={-12}
                  rowStaggerFrames={4}
                  barDurationFrames={14}
                  seed={3871}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/watch_box_cutout.png"
                items={[
                  { label: "LUXURY CEILING", value: "HERMÈS 41.0% EBIT" },
                  { label: "FERRARI ZONE", value: "29.5% FY25 → 30.2% 9M 26", accent: true },
                  { label: "AUTO GRAVITY", value: "TOYOTA 7.4% · FORD 3.6% · PORSCHE 1.1%", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + B4_S0_DUR} durationInFrames={B4_S1_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3872}>
            <SafeKicker label="THE LUXURY BENCHMARK · DISCIPLINE ≠ INVINCIBILITY" tone="red" />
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
                tag="HERMÈS FY25 RECURRING EBIT"
                sub="€6,569M on €16.00B revenue"
                accent="red"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  41.0%
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderLeft: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "30px 36px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 14,
                  boxShadow: "0 20px 44px rgba(0,0,0,0.40)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: NBE_SURFACES.ink.accentText }}>
                  STRICT DISCIPLINE IS NOT INVINCIBILITY
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: "#FAFAF7", lineHeight: 1.12 }}>
                  Ferrari escaped auto-industry margin gravity — yet three real macro and execution risks still sit on its 20-F.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.84)", lineHeight: 1.32 }}>
                  Even a two-year waitlist into 2028 can tighten fast if external shocks collide with volume temptation.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/watch_box_cutout.png"
              tag="LUXURY PEER TERRITORY"
              caption="At 29.5%–30.2% EBIT, Ferrari trades in Parisian luxury territory — where brand discipline is the entire moat."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep38/tailor_swatch_cutout.png"
              items={[
                { label: "HERMÈS BENCHMARK", value: "41.0% OPERATING MARGIN" },
                { label: "FERRARI ORDER BOOK", value: "~2+ YEARS (INTO 2028)" },
                { label: "AUDIT CHECK", value: "3 REAL RISKS ON 20-F", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_S0_DUR + B4_S1_DUR} durationInFrames={B4_S2_DUR}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3873}>
            <SafeKicker label="FERRARI FORM 20-F · THREE REAL RISK FACTORS" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="Ferrari N.V. · FY25 Form 20-F Risk Factors & Capital Markets Day 2030"
              filingMeta="ITEM 3.D RISK FACTORS · TARIFFS, COLLECTOR WEALTH CYCLES & ELECTRIFICATION EXECUTION"
              excerptLines={[
                {
                  text: "1. Global Trade Tariffs: Cross-border duties on European luxury vehicles (U.S. = 24.9% of shipments) can pressure pricing or export margins.",
                  highlightPhrase: "Global Trade Tariffs",
                  highlightColor: "red",
                  highlightFrame: -6,
                },
                {
                  text: "2. Collector-Wealth Recession: A deep asset downturn could cool high-net-worth demand and narrow bespoke personalization orders.",
                  highlightPhrase: "Collector-Wealth Recession",
                  highlightColor: "red",
                  highlightFrame: 2,
                },
                {
                  text: "3. EV Transition Execution: A rocky electric launch risks diluting acoustic heritage or eroding secondary collectible resale values.",
                  highlightPhrase: "EV Transition Execution",
                  highlightColor: "red",
                  highlightFrame: 10,
                },
              ]}
              marginNote="Not invincible — 3 real risks!"
              x={140}
              y={170}
              width={1640}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "RISK 01", value: "GLOBAL TRADE TARIFFS", accent: true },
                { label: "RISK 02", value: "COLLECTOR-WEALTH SLUMP", accent: true },
                { label: "RISK 03", value: "EV LAUNCH EXECUTION", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_S0_DUR + B4_S1_DUR + B4_S2_DUR} durationInFrames={B4_S3_DUR}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3874}>
            <SafeKicker label="CHAPTER 06 VERDICT · THE PRICE OF LOOSENING THE CAP" tone="ink" />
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
                tag="PORSCHE'S WARNING SHOT"
                sub="FY24 → FY25 operating margin"
                accent="ink"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="underline" padY={12} startFrame={2} color="#FFFFFF">
                  14.1% → 1.1%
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
                  GRAVITY RETURNS THE MOMENT YOU LOOSEN THE CAP
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12 }}>
                  If Ferrari ever chases quick revenue by opening the floodgates, Porsche&apos;s ledger proves how fast prestige margins snap back to earth.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                  Put the entire ledger together — and Ferrari turns textbook auto economics completely upside down.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep38/red_supercar_cutout.png"
              tag="CAP DISCIPLINE = MARGIN MOAT"
              caption="13,640 guarded deliveries keep Maranello at 30% margins while 279,449 cars pulled Stuttgart to 1.1%."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_clamp_cutout.png"
              items={[
                { label: "PORSCHE WARNING", value: "14.1% → 1.1% (-92.7% EBIT)", accent: true },
                { label: "FERRARI SHIELD", value: "6.9% CHINA · 20% 2030 EV" },
                { label: "FINALE NEXT", value: "THE SCARCITY FLYWHEEL →", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
