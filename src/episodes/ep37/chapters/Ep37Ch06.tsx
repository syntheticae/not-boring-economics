import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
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
import {
  EditorialBarChart,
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
  getEp37Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH06 = getEp37Chapter("ch06");
const B1 = getBeat(CH06, "b01_three_backfire_triggers"); // 0..625 (625f)
const B2 = getBeat(CH06, "b02_third_trigger_latent_demand"); // 625..1222 (597f)
const B3 = getBeat(CH06, "b03_what_stops_backfire"); // 1222..1727 (505f)
const B4 = getBeat(CH06, "b04_iea_2035_fork"); // 1727..2261 (534f)

/** Beat 1 (625f): 5×125f; B-roll on S0 (broll_07, 125f) & S3 (broll_08, 125f). */
const S1 = sliceSubShots(B1, 136);
/** Beat 2 (597f): [150, 149, 149, 149]; B-roll on S1 (broll_13, 149f). */
const S2 = sliceSubShots(B2, 150);
/** Beat 3 (505f): [127, 126, 126, 126]; B-roll on S1 (broll_10, 126f). */
const S3 = sliceSubShots(B3, 136);
/** Beat 4 (534f): [134, 134, 133, 133]; B-roll on S0 (broll_16, 134f). */
const S4 = sliceSubShots(B4, 136);

/**
 * 5 unique disjoint Ch06 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch05 or Ch07:
 * S1[0](125, broll_07) + S1[3](125, broll_08) + S2[1](149, broll_13) + S3[1](126, broll_10) + S4[0](134, broll_16)
 * = 659f (29.15% of 2261f).
 */
export const brollDurationFrames = 659;

export const Ep37Ch06: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 6, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 8, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[3].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        silenceDips={[{ startFrame: B4.startFrame + S4[1].startFrame - 10, endFrame: B4.startFrame + S4[1].startFrame, fadeFrames: 4 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_three_backfire_triggers (0..625, 625f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_07.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · THE 3-TRIGGER BACKFIRE DIAGNOSTIC"
          badgeText="3 TRIGGERS"
          badgeSub="Spot Jevons backfire before it ever hits your bill."
          playbackRate={1.0}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep37/brass_gauge_cutout.png"
            label="DIAGNOSTIC AUDIT"
            sublabel="Steam · Light · Silicon!"
            position="top-right"
            stickerSize={164}
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 16}
            seed={3761}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <DeskCameraCanvas
          worldWidth={1920}
          worldHeight={1080}
          keyframes={[
            { frame: 0, fx: 936, fy: 536, zoom: 1.02 },
            { frame: 62, fx: 984, fy: 544, zoom: 1.04 },
            { frame: S1[1].durationFrames - 1, fx: 960, fy: 540, zoom: 1.01 },
          ]}
        >
          {/* Strictly inside [96..1820] horizontal bounds and [112..968] vertical bounds */}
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
            {/* Top header bar */}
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
                  JEVONS PARADOX DIAGNOSTIC · THREE REQUIRED INGREDIENTS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, lineHeight: 1.0, marginTop: 4 }}>
                  THE 3-TRIGGER BACKFIRE CHECKLIST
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
                ALL 3 MUST FIRE
              </div>
            </div>

            {/* 3-column checklist */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 24,
                alignItems: "stretch",
              }}
            >
              {/* Trigger 1 */}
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
                    TRIGGER 01 · UNIT ECONOMICS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 10 }}>
                    CORE COST SLASHED
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 12 }}>
                    Efficiency must cut the main cost of doing the job — not a minor side expense.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>
                    WATT -75% · AI &gt;200×
                  </span>
                  <Img src={staticFile("media/ep37/brass_gauge_cutout.png")} style={{ width: 72, height: 64, objectFit: "contain" }} />
                </div>
              </div>

              {/* Trigger 2 */}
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
                    TRIGGER 02 · PLATFORM INPUT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.0, marginTop: 12 }}>
                    GENERAL-PURPOSE INPUT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(255,255,255,0.92)", lineHeight: 1.32, marginTop: 12 }}>
                    Cheaper operation unlocks brand-new workflows nobody even attempted when pricey.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,255,255,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>
                    STEAM · LIGHT · SILICON
                  </span>
                  <Img src={staticFile("media/nbe/gpu_chip_cutout.png")} style={{ width: 72, height: 64, objectFit: "contain" }} />
                </div>
              </div>

              {/* Trigger 3 */}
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
                    TRIGGER 03 · ELASTIC DEMAND
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: "#FAFAF7", lineHeight: 1.0, marginTop: 10 }}>
                    UNSATISFIED APPETITE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32, marginTop: 12 }}>
                    Buyers still carry deep latent demand (|Ed| &gt; 1), unlike satiated household appliances.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(250,250,247,0.26)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    AGENTS · VIDEO · SCALE
                  </span>
                  <Img src={staticFile("media/nbe/ai_keycap_cutout.png")} style={{ width: 72, height: 64, objectFit: "contain" }} />
                </div>
              </div>
            </div>

            {/* Grounded footer bar */}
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
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>FRIDGES (MISSES #2 &amp; #3)</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink }}>-75% NET ENERGY SAVED</div>
              </div>
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>STEAM &amp; SILICON (3/3 HIT)</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.red }}>JEVONS BACKFIRE (&gt;100%)</div>
              </div>
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>EMPIRICAL SOURCE</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink }}>SORRELL · GILLINGHAM · IEA</div>
              </div>
            </div>
          </div>
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3762}>
            <SafeKicker label="TRIGGERS 01 & 02 · CORE COST + GENERAL-PURPOSE INPUT" tone="red" />
            <MarkerFlowDiagram
              title="HOW ONE COST DROP *UNLOCKS NEW INDUSTRIES*"
              subtitle="When efficiency cuts the main bottleneck of a general-purpose input, demand spills far outside its original niche"
              layout="horizontal"
              nodes={[
                { id: "cost", label: "CORE COST CUT", sub: "-75% to >200×" },
                { id: "uses", label: "NEW WORKFLOWS", sub: "General-purpose", isRed: true },
                { id: "surge", label: "TOTAL SURGE", sub: "Rebound >100%", isRed: true },
              ]}
              edges={[
                { from: "cost", to: "uses", label: "OPENS MARKETS" },
                { from: "uses", to: "surge", label: "MULTIPLIES LOAD", isRed: true },
                { from: "surge", to: "cost", label: "SCALE LEARNING" },
              ]}
              surface="cream"
              x={88}
              y={168}
              width={1744}
              height={555}
              startFrame={-12}
              seed={3762}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep37/brass_gauge_cutout.png"
              items={[
                { label: "WATT STEAM (1776)", value: "MINE PUMPS → FACTORIES & RAIL" },
                { label: "LIGHTING (1800–2000)", value: "CANDLES → 24/7 CITIES", accent: true },
                { label: "AI SILICON (2025)", value: "TEXT CHAT → AUTONOMOUS AGENTS", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_08.mp4"
          mode="split"
          side="left"
          kicker="GENERAL-PURPOSE INPUT · NEW WORKFLOWS"
          markerNote="Cheaper inputs invent jobs nobody tried before!"
          playbackRate={1.0}
          brightness={1.18}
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
                padding: "16px 22px",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                TRIGGER 02 · PLATFORM VS SINGLE-USE
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                NARROW TOOL VS GENERAL INPUT
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ backgroundColor: "#FFFFFF", border: `2.5px solid ${NBE_COLORS.ink}`, padding: "18px 22px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  SINGLE-PURPOSE APPLIANCE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4, lineHeight: 1.28 }}>
                  A leaner refrigerator chills food and nothing else — savings stay locked on your utility bill.
                </div>
              </div>
              <div style={{ backgroundColor: "#FFFFFF", border: `3px solid ${NBE_COLORS.red}`, borderTop: `8px solid ${NBE_COLORS.red}`, padding: "18px 22px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  GENERAL-PURPOSE ENGINE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4, lineHeight: 1.28 }}>
                  Steam powered mills, iron, and rail. Silicon powers phones, factories, video, and reasoning agents.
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
              <Img src={staticFile("media/nbe/gpu_chip_cutout.png")} style={{ width: 84, height: 68, objectFit: "contain", flexShrink: 0 }} />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  THE SPILLOVER TEST
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Ask: does cutting unit cost invent brand-new workflows?
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3763}>
            <SafeKicker label="DIAGNOSTIC FILTER · WHY ONLY CERTAIN INPUTS BACKFIRE" tone="red" />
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
                  borderTop: "8px solid rgba(250,250,247,0.65)",
                  padding: "28px 34px",
                  minHeight: 400,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.8, color: "rgba(250,250,247,0.72)" }}>
                    MINOR COST OR NARROW USE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 700, color: "#FAFAF7", lineHeight: 0.98, marginTop: 12 }}>
                    SAVINGS STICK
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.84)", lineHeight: 1.34, marginTop: 14 }}>
                    When efficiency trims a small line item or feeds a single fixed task, total consumption drops cleanly.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  DIRECT REBOUND: 5%–30% (APPLIANCES &lt;5%)
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  minHeight: 400,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.8, color: NBE_SURFACES.ink.accentText }}>
                    CORE COST + GENERAL-PURPOSE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 700, color: NBE_SURFACES.ink.accentText, lineHeight: 0.98, marginTop: 12 }}>
                    FIELD EXPLODES
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 14 }}>
                    When a universal bottleneck drops 10×–200× in cost, entire new industries plug into it overnight.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  NOW ADD TRIGGER 03: LATENT DEMAND
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/gpu_chip_cutout.png"
              tag="TWO DOWN · ONE TO GO"
              caption="Core cost + general-purpose input sets the dry kindling. Trigger 3 — deep unsatisfied appetite — lights the match."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep37/brass_gauge_cutout.png"
              items={[
                { label: "TRIGGER 01", value: "SLASHES CORE JOB COST" },
                { label: "TRIGGER 02", value: "GENERAL-PURPOSE INPUT", accent: true },
                { label: "TRIGGER 03 (NEXT)", value: "UNSATISFIED APPETITE", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_third_trigger_latent_demand (625..1222, 597f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3764}>
              <SafeKicker label="TRIGGER 03 · LATENT DEMAND & SATYA NADELLA (JAN 27, 2025)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="Satya Nadella (Microsoft CEO) · Public Post on X, January 27, 2025"
                filingMeta="EPOCH AI (MAR 2025): MEDIAN 50×/YR INFERENCE COST COLLAPSE ACROSS 6 BENCHMARKS (9×–900×/YR)"
                excerptLines={[
                  {
                    text: "\"Jevons paradox strikes again! As AI gets more efficient and accessible, we will see its use skyrocket, turning it into a commodity we just can't get enough of.\"",
                    highlightPhrase: "we will see its use skyrocket",
                    highlightColor: "red",
                    highlightFrame: -6,
                  },
                  {
                    text: "When leading-benchmark inference gets roughly 50x cheaper every year (Epoch AI), software teams immediately wrap hidden reasoning loops around every click.",
                    highlightPhrase: "roughly 50x cheaper every year",
                    highlightColor: "red",
                    highlightFrame: 4,
                  },
                ]}
                marginNote="Elastic demand intuition — not market prediction!"
                x={140}
                y={174}
                width={1640}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/ai_keycap_cutout.png"
                items={[
                  { label: "PRIMARY QUOTE", value: "SATYA NADELLA (JAN 27, 2025)" },
                  { label: "EPOCH AI MEDIAN", value: "50× / YR INFERENCE DROP", accent: true },
                  { label: "LATENT DEMAND", value: "HIDDEN LOOPS ON EVERY CLICK", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_13.mp4"
          mode="split"
          side="right"
          kicker="EPOCH AI (MAR 2025) · 50×/YR INFERENCE DROP"
          markerNote="Hidden reasoning loops on every click!"
          playbackRate={0.94}
          brightness={1.14}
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
                padding: "16px 22px",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                STANFORD HAI (2025) · EPOCH AI (MAR 2025)
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                HOW 50×/YR FEEDS LATENT APPETITE
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ backgroundColor: "#FFFFFF", border: `2.5px solid ${NBE_COLORS.ink}`, padding: "16px 20px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  GPT-3.5 LEVEL (MMLU ≥64.8%)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.02, marginTop: 4 }}>
                  $20.00 → $0.07 / 1M TOKENS (&gt;280×)
                </div>
              </div>
              <div style={{ backgroundColor: "#FFFFFF", border: `2.5px solid ${NBE_COLORS.ink}`, padding: "16px 20px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  GPT-4 LEVEL (MAR 2023–FEB 2025)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.02, marginTop: 4 }}>
                  $37.50 → $0.18 / 1M TOKENS (&gt;200×)
                </div>
              </div>
              <div style={{ backgroundColor: "#FFFFFF", border: `3px solid ${NBE_COLORS.red}`, borderTop: `7px solid ${NBE_COLORS.red}`, padding: "16px 20px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  6-BENCHMARK MEDIAN DROP
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 1.02, marginTop: 4 }}>
                  50× / YEAR (RANGE 9×–900×/YR)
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
                padding: "13px 18px",
              }}
            >
              <Img src={staticFile("media/nbe/gpu_chip_cutout.png")} style={{ width: 82, height: 66, objectFit: "contain", flexShrink: 0 }} />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  UNSATISFIED SOFTWARE APPETITE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 18, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Every price cut invites hidden agents behind normal clicks.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3765}>
            <SafeKicker label="THE PRICE COLLAPSE LEDGER · STANFORD HAI & EPOCH AI (2025)" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 170 }}>
              <EditorialBarChart
                title="INFERENCE PRICE COLLAPSE *AWAKENED* LATENT DEMAND"
                subtitle="Verified cost-per-million-tokens decline & benchmark drop speed (Stanford HAI 2025 · Epoch AI Mar 2025)"
                rows={[
                  {
                    label: "GPT-3.5 Equivalent (Nov 22–Oct 24)",
                    value: 280,
                    displayValue: ">280× DROP",
                    isRed: true,
                    note: "$20.00 → $0.07 / 1M tokens (MMLU ≥64.8%)",
                  },
                  {
                    label: "GPT-4 Equivalent (Mar 23–Feb 25)",
                    value: 208,
                    displayValue: ">200× DROP",
                    note: "$37.50 → $0.18 / 1M tokens",
                  },
                  {
                    label: "6-Benchmark Median Annual Pace",
                    value: 50,
                    displayValue: "50× / YEAR",
                    note: "Range: 9× to 900×/yr across leading tasks",
                  },
                ]}
                maxValue={315}
                surface="cream"
                framed={false}
                width={1744}
                height={590}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3765}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ai_keycap_cutout.png"
              items={[
                { label: "GPT-3.5 EQUIVALENT", value: "$20.00 → $0.07 (>280×)", accent: true },
                { label: "GPT-4 EQUIVALENT", value: "$37.50 → $0.18 (>200×)" },
                { label: "ENTERPRISE ADOPTION", value: "55% → 78% IN 1 YEAR", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3766}>
            <SafeKicker label="SATIATED FREEZER VS HUNGRY SOFTWARE · TRIGGER 03" tone="ink" />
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
                tag="EPOCH AI BENCHMARK MEDIAN"
                sub="Annual inference cost collapse"
                accent="ink"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  50× / YR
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
                  APPETITE SEPARATES SAVINGS FROM BACKFIRE
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12 }}>
                  Cheap cold air never makes you buy an extra freezer — yet 50× cheaper compute fills every click.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                  Even so, no rebound spiral climbs forever. Two hard physical ceilings always catch up.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/ai_keycap_cutout.png"
              tag="ALL 3 TRIGGERS ACTIVE IN AI"
              caption="Core cost slashed (>200×) + general-purpose input + deep unsatisfied software appetite = textbook rebound."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gpu_chip_cutout.png"
              items={[
                { label: "SATIATED TASK", value: "NO EXTRA FREEZER" },
                { label: "HUNGRY COMPUTE", value: "50×/YR PRICE DROP", accent: true },
                { label: "NEXT QUESTION", value: "WHAT STOPS THE SPIRAL?", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_what_stops_backfire (1222..1727, 505f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3767}>
              <SafeKicker label="THE TWO HARD CEILINGS · WHY NO SPIRAL CLIMBS TO INFINITY" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="WALL 01 · HUMAN SATIATION (US EIA RECS)"
                leftPrefix="$"
                leftValue={91}
                leftSuffix="/yr"
                leftDecimals={0}
                leftSub="US lighting spend fell from $147 (2015) → $91 (2020) once LED rooms saturated"
                unitCount={30}
                unitShape="box"
                rightEyebrow="WALL 02 · GRID & PHYSICAL SCARCITY"
                rightStat="2 WALLS"
                rightSub="Land · Substations · Transformers · Generation"
                rightCutoutSrc="media/ep37/led_bulb_cutout.png"
                x={88}
                y={176}
                width={1744}
                height={616}
                startFrame={-12}
                slamFrame={4}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/steel_clamp_cutout.png"
                items={[
                  { label: "WALL 01 · SATIATION", value: "US LED BILL: $147 → $91", accent: true },
                  { label: "WALL 02 · PHYSICS", value: "LAND · SUBSTATIONS · GRID", accent: true },
                  { label: "NET EFFECT", value: "NO INFINITE SPIRAL" },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_10.mp4"
          mode="split"
          side="left"
          kicker="HARD CEILINGS · SATIATION & GRID LIMITS"
          markerNote="Every Jevons wave slams into a ceiling!"
          playbackRate={1.0}
          brightness={1.16}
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
                padding: "16px 22px",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                TWO BRAKES ON BACKFIRE
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                WHERE REBOUND HITS A WALL
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ backgroundColor: "#FFFFFF", border: `2.5px solid ${NBE_COLORS.ink}`, padding: "18px 22px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  WALL 01 · HUMAN SATIATION
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4, lineHeight: 1.28 }}>
                  Once rooms are bright enough, LEDs stop driving extra lumen demand — US residential lighting spend fell $147 → $91.
                </div>
              </div>
              <div style={{ backgroundColor: "#FFFFFF", border: `3px solid ${NBE_COLORS.red}`, borderTop: `8px solid ${NBE_COLORS.red}`, padding: "18px 22px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  WALL 02 · PHYSICAL SCARCITY
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4, lineHeight: 1.28 }}>
                  Land, substations, transformers, and power generation choke supply and push effective power costs right back up.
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
                padding: "13px 18px",
              }}
            >
              <Img src={staticFile("media/ep37/led_bulb_cutout.png")} style={{ width: 78, height: 70, objectFit: "contain", flexShrink: 0 }} />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  REALITY CHECK
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 18, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Even giant booms hit biological satiation or grid bottlenecks.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3768}>
            <SafeKicker label="WALL 01 PROOF · RICH-WORLD LIGHTING SATIATION (US EIA RECS)" tone="red" />
            <MarkerSplitBar
              title="ONCE ROOMS SATURATED, LEDS *SHRANK* US LIGHTING BILLS"
              subtitle="US residential lighting electricity spending dropped 38% (EIA RECS: $147 in 2015 → $91 in 2020)"
              segments={[
                { label: "2020 Post-LED Annual Spend", value: 91, displayValue: "$91 / YR" },
                { label: "Net Household Savings (-38%)", value: 56, displayValue: "-$56 SAVED", isRed: true },
              ]}
              surface="ink"
              x={88}
              y={174}
              width={1744}
              height={310}
              startFrame={-12}
              seed={3768}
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
                  borderTop: "8px solid rgba(250,250,247,0.65)",
                  padding: "22px 28px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.5 }}>
                  1800–2000 · HUNGRY ERA
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 700, color: "#FAFAF7", lineHeight: 1.0, marginTop: 6 }}>
                  6,500× / CAPITA LIGHT
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: "rgba(250,250,247,0.82)", marginTop: 8, lineHeight: 1.28 }}>
                  Dark homes craved illumination — cutting real price &lt;1/3,000th triggered massive expansion (OWID).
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
                  2015–2020 · SATIATED ERA
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 700, color: NBE_SURFACES.ink.accentText, lineHeight: 1.0, marginTop: 6 }}>
                  $147 → $91 (-38%)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: "rgba(250,250,247,0.86)", marginTop: 8, lineHeight: 1.28 }}>
                  Once rooms hit comfortable brightness, LEDs (100–166 lm/W) cut total lighting bills cleanly.
                </div>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/ep37/led_bulb_cutout.png"
              items={[
                { label: "LED EFFICACY", value: "100–166 LM/W (DOE)" },
                { label: "US LIGHTING SPEND", value: "$147 (2015) → $91 (2020)", accent: true },
                { label: "LESSON", value: "SATIATION ENDS BACKFIRE", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3769}>
            <SafeKicker label="WALL 02 MECHANISM · PHYSICAL SCARCITY PUSHES COSTS BACK UP" tone="red" />
            <MarkerFlowDiagram
              title="SCARCITY PUSHES *EFFECTIVE POWER COST* BACK UP"
              subtitle="Land, substations, transformers, and generation bottlenecks tighten power supply and brake elastic rebound"
              layout="horizontal"
              nodes={[
                { id: "cheap", label: "CHEAP SILICON", sub: "Demand spikes" },
                { id: "wall", label: "GRID WALL", sub: "Substations & land", isRed: true },
                { id: "price", label: "HIGHER Pe", sub: "Brakes rebound", isRed: true },
              ]}
              edges={[
                { from: "cheap", to: "wall", label: "LOAD SURGE" },
                { from: "wall", to: "price", label: "BOTTLENECK", isRed: true },
                { from: "price", to: "cheap", label: "CAPS EXPANSION" },
              ]}
              surface="ink"
              x={88}
              y={168}
              width={1744}
              height={555}
              startFrame={-12}
              seed={3769}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_clamp_cutout.png"
              items={[
                { label: "CHOKE POINTS", value: "LAND · SUBSTATIONS · TRANSFORMERS" },
                { label: "PRICE FEEDBACK", value: "EFFECTIVE POWER COST RISES", accent: true },
                { label: "NEXT AUDIT", value: "IEA 2035 SCENARIO FORK", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_iea_2035_fork (1727..2261, 534f) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_16.mp4"
          mode="fullbleed"
          kicker="IEA ENERGY & AI (APR 2025) · THE 2035 SCENARIO FORK"
          badgeText="700 vs 1,700+"
          badgeSub="Better engineering moves the choke point — it never cancels physics."
          playbackRate={0.96}
          brightness={1.16}
        >
          <BrollFloatingStatChartNBE
            title="IEA 2035: 700 VS 1,700+ TWh"
            unitLabel="GLOBAL DC · EXCL. CRYPTO"
            bars={[
              { label: "2035 Headwinds (Grid Wall)", value: 700, displayValue: "~700 TWh" },
              { label: "2030 Base Trajectory", value: 945, displayValue: "~945 TWh" },
              { label: "2035 Lift-Off (Unconstrained)", value: 1700, displayValue: ">1,700 TWh", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={-6}
            durationFrames={S4[0].durationFrames + 16}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3770}>
              <SafeKicker label="IEA GLOBAL DATA CENTER SCENARIO FORK · 2030–2035 (EXCL. CRYPTO)" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 170 }}>
                <EditorialBarChart
                  title="A *1,000+ TWh* SPLIT DEPENDS ON GRID BOTTLENECKS"
                  subtitle="IEA Energy & AI (Apr 2025) — global data center electricity scenarios (excluding crypto mining)"
                  rows={[
                    {
                      label: "2035 Headwinds (Tight Grid Bottlenecks)",
                      value: 700,
                      displayValue: "~700 TWh",
                      note: "Substations, permits & transformer delays cap buildout",
                    },
                    {
                      label: "2030 Base Case (Current Path)",
                      value: 945,
                      displayValue: "~945 TWh",
                      note: "~3% of global electricity (up from ~415 TWh in 2024)",
                    },
                    {
                      label: "2035 Lift-Off (Unconstrained Boom)",
                      value: 1700,
                      displayValue: ">1,700 TWh",
                      isRed: true,
                      note: "Fast grid supply + AI workloads unleash full rebound",
                    },
                  ]}
                  maxValue={1920}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={595}
                  startFrame={-12}
                  rowStaggerFrames={5}
                  barDurationFrames={14}
                  seed={3770}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/server_rack_cutout.png"
                items={[
                  { label: "2035 HEADWINDS", value: "~700 TWh (TIGHT GRID)" },
                  { label: "2030 BASE CASE", value: "~945 TWh (~3% GLOBAL)" },
                  { label: "2035 LIFT-OFF", value: ">1,700 TWh (UNCONSTRAINED)", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3771}>
            <SafeKicker label="TWO 2035 FUTURES · BOTTLENECK CEILING VS UNCONSTRAINED REBOUND" tone="red" />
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
                  minHeight: 400,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 18px 36px rgba(17,17,17,0.10)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.6 }}>
                    IEA 2035 · HEADWINDS SCENARIO
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 72, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 10 }}>
                    ~700 TWh
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.34, marginTop: 14 }}>
                    Tight transmission queues, substation delays, and generation bottlenecks cap how fast data centers can expand.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: NBE_COLORS.ink, borderTop: "1.5px dashed rgba(17,17,17,0.22)", paddingTop: 12 }}>
                  PHYSICAL SCARCITY SETS THE CEILING
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `9px solid ${NBE_COLORS.red}`,
                  padding: "28px 34px",
                  minHeight: 400,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 18px 36px rgba(17,17,17,0.10)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.6 }}>
                    IEA 2035 · LIFT-OFF SCENARIO
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 72, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.98, marginTop: 10 }}>
                    &gt;1,700 TWh
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.34, marginTop: 14 }}>
                    With rapid grid buildout and falling inference costs, elastic demand compounds past 4× 2024 levels.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: NBE_COLORS.red, borderTop: "1.5px dashed rgba(215,38,30,0.32)", paddingTop: 12 }}>
                  MORE THAN 1,000 TWh BETWEEN TWO PATHS
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/steel_clamp_cutout.png"
              tag="CHOKE POINT MIGRATION"
              caption="Better engineering never deletes physical scarcity — it moves the bottleneck from chips down to substations and wires."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/server_rack_cutout.png"
              items={[
                { label: "HEADWINDS (2035)", value: "~700 TWh (GRID WALL)" },
                { label: "LIFT-OFF (2035)", value: ">1,700 TWh (BOOM)", accent: true },
                { label: "SPREAD", value: ">1,000 TWh POLICY/GRID GAP", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3772}>
            <SafeKicker label="CHAPTER 06 VERDICT · ENGINEERING MOVES THE CHOKE POINT" tone="red" />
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
                tag="IEA 2035 SCENARIO SPREAD"
                sub="Headwinds ~700 vs Lift-Off >1,700 TWh"
                accent="red"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  &gt;1,000 TWh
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
                  boxShadow: "0 20px 44px rgba(0,0,0,0.38)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: NBE_SURFACES.ink.accentText }}>
                  PHYSICS STILL SETS THE CEILING
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: "#FAFAF7", lineHeight: 1.12 }}>
                  Better engineering never cancels physical limits — it simply moves the choke point down the chain.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.84)", lineHeight: 1.32 }}>
                  From silicon efficiency to substations and transformers — next, the single 160-year rule that unifies it all.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/server_rack_cutout.png"
              tag="CHIPS → TRANSFORMERS → BILLS"
              caption="When compute gets 200× cheaper, the scarce bottleneck shifts straight onto the electric grid."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_clamp_cutout.png"
              items={[
                { label: "ALL 3 TRIGGERS", value: "CORE COST + PLATFORM + APPETITE" },
                { label: "2 HARD WALLS", value: "SATIATION + GRID SCARCITY", accent: true },
                { label: "FINALE NEXT", value: "EFFICIENCY = PRICE CUT", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
