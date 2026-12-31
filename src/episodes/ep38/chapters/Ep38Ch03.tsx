import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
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
  MarkerLineChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp38Chapter,
} from "./chapterHelpers";

const CH03 = getEp38Chapter("ch03");
const B1 = getBeat(CH03, "b01_thirteen_year_curve"); // 0..460 (460f)
const B2 = getBeat(CH03, "b02_profit_explosion_gap"); // 460..984 (524f)
const B3 = getBeat(CH03, "b03_mix_and_limited_series"); // 984..1486 (502f)
const B4 = getBeat(CH03, "b04_personalization_engine"); // 1486..2318 (832f)

const makeSlices = (total: number, parts: readonly number[]) => {
  const out: Array<{ startFrame: number; durationFrames: number }> = [];
  let cursor = 0;
  parts.forEach((d, idx) => {
    const dur = idx === parts.length - 1 ? total - cursor : d;
    out.push({ startFrame: cursor, durationFrames: dur });
    cursor += dur;
  });
  return out;
};

const S1 = makeSlices(B1.durationFrames, [260, 200]); // sum = 460f
const S2 = makeSlices(B2.durationFrames, [272, 252]); // sum = 524f
const S3 = makeSlices(B3.durationFrames, [325, 177]); // sum = 502f
const S4 = makeSlices(B4.durationFrames, [330, 175, 165, 162]); // sum = 832f

/**
 * Strictly disjoint B-roll clips for Ch03 (1 mount each, 2 clips):
 * S3[0](325, broll_06_metal_lathe_craft) + S4[0](330, broll_08_bespoke_stitching)
 * = 655f (28.26% of 2318f).
 */
export const brollDurationFrames = 655;

/** Two-phase right-side panel for Bespoke Personalization split shot (S4[0], 330f). */
const PersonalizationSplitPanel: React.FC = () => {
  const frame = useCurrentFrame();
  const phaseTwo = frame >= 158;

  return (
    <div
      style={{
        position: "absolute",
        left: 52,
        right: 52,
        top: 112,
        bottom: 98,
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
          LEVER #2 · TAILOR MADE &amp; ATELIER PERSONALIZATION
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
          {phaseTwo ? "~20% OF VEHICLE REVENUE IS OPTIONS" : "100% LEAVE UNIQUELY CONFIGURED"}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: `3px solid ${NBE_COLORS.ink}`,
            padding: "18px 24px",
            boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
            {phaseTwo ? "PAINT, CARBON WEAVE & SADDLE LEATHER" : "ZERO COOKIE-CUTTER DEALER LOTS"}
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
            {phaseTwo ? "$497,000 AVG CARS & PARTS / CAR" : "EVERY FERRARI BUILT TO ORDER"}
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
            {phaseTwo
              ? "€440K ($497K) average car & parts revenue — before F1 sponsorships or financing."
              : "Audited Form 20-F confirms 100% of Ferrari shipments leave Maranello uniquely personalized."}
          </div>
        </div>

        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: `3px solid ${NBE_COLORS.red}`,
            borderTop: `8px solid ${NBE_COLORS.red}`,
            padding: "18px 24px",
            boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
            {phaseTwo ? "PURE MARGIN DROP-THROUGH" : "PERSONALIZATION SHARE CLIMBING"}
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
            {phaseTwo ? "STITCHING COSTS PENNIES VS. STEEL" : "~19–20% (FY25) → >20–21% (2026)"}
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
            {phaseTwo
              ? "Custom trim adds tiny factory overhead, so every bespoke option drops straight into EBIT."
              : "New Maranello paint shop plus 2027 Tokyo & LA Tailor Made hubs expand capacity."}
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
          src={staticFile("media/ep38/tailor_swatch_cutout.png")}
          style={{ width: 92, height: 70, objectFit: "contain", flexShrink: 0 }}
        />
        <div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
            WHERE THE FINAL INVOICE TRULY CLIMBS
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
            Bespoke options lift ticket size without adding a single new chassis.
          </div>
        </div>
      </div>
    </div>
  );
};

export const Ep38Ch03: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: 4, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + 160, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 22 },
    { frame: B4.startFrame + S4[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B2.startFrame - 12, endFrame: B2.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_thirteen_year_curve (0..460) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <DeskCameraCanvas
          worldWidth={2120}
          worldHeight={1160}
          keyframes={[
            { frame: 0, fx: 990, fy: 576, zoom: 1.04 },
            { frame: 125, fx: 1060, fy: 580, zoom: 1.02 },
            { frame: 250, fx: 1130, fy: 582, zoom: 1.04 },
          ]}
        >
          <GraphPaperDesk surface="cream">
            <div style={{ position: "absolute", left: 100, top: 40, width: 1920, height: 1080 }}>
              <SafeKicker label="13-YEAR SEC FORM 20-F ARCHIVE · 2013 → 2019 → 2025 SCARCITY DOSSIERS" tone="red" />

              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 204,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 28,
                }}
              >
                {/* FY13 Dossier */}
                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderTop: `9px solid ${NBE_COLORS.ink}`,
                    padding: "26px 28px",
                    boxShadow: "0 20px 40px rgba(17,17,17,0.12)",
                    minHeight: 540,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                      DOSSIER 01 · PRE-IPO BASELINE
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 8 }}>
                      FY 2013
                    </div>
                    <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 12 }}>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 800, color: NBE_COLORS.ink }}>
                        7,000 SHIPMENTS
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 800, color: NBE_COLORS.red }}>
                        15.6% EBIT MARGIN
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                        €2,335M revenue, €364M operating profit (€52,000 EBIT per vehicle).
                      </div>
                    </div>
                  </div>
                  <div style={{ borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 700, color: NBE_COLORS.muted }}>
                    SOURCE: FY15 FORM 20-F RETROSPECTIVE
                  </div>
                </div>

                {/* FY19 Dossier */}
                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderTop: `9px solid ${NBE_COLORS.ink}`,
                    padding: "26px 28px",
                    boxShadow: "0 20px 40px rgba(17,17,17,0.12)",
                    minHeight: 540,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                      DOSSIER 02 · POST-SPIN DISCIPLINE
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 8 }}>
                      FY 2019
                    </div>
                    <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 12 }}>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 800, color: NBE_COLORS.ink }}>
                        10,131 SHIPMENTS
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 800, color: NBE_COLORS.red }}>
                        24.4% EBIT MARGIN
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                        €3,766M revenue, €917M operating profit (€90,514 EBIT per vehicle).
                      </div>
                    </div>
                  </div>
                  <div style={{ borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 700, color: NBE_COLORS.muted }}>
                    SOURCE: FY19 SEC FORM 20-F
                  </div>
                </div>

                {/* FY25 Dossier */}
                <div
                  style={{
                    backgroundColor: NBE_COLORS.ink,
                    border: `3.5px solid ${NBE_COLORS.red}`,
                    borderTop: `9px solid ${NBE_COLORS.red}`,
                    padding: "26px 28px",
                    boxShadow: "0 24px 48px rgba(17,17,17,0.24)",
                    minHeight: 540,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                      DOSSIER 03 · LUXURY PEAK
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.96, marginTop: 8 }}>
                      FY 2025
                    </div>
                    <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 12 }}>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 800, color: "#FAFAF7" }}>
                        13,640 SHIPMENTS
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                        29.5% EBIT MARGIN
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32 }}>
                        €7,146M revenue, €2,110M EBIT (€154,671 EBIT/car; 9M26 hit 30.2%).
                      </div>
                    </div>
                  </div>
                  <div style={{ borderTop: "2px dashed rgba(250,250,247,0.24)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 700, color: NBE_SURFACES.ink.accentText }}>
                    SOURCE: FY25 FORM 20-F · 9M 2026 6-K
                  </div>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/ep38/red_supercar_cutout.png"
                items={[
                  { label: "13-YR SHIPMENTS", value: "7,000 → 13,640 (1.95×)" },
                  { label: "13-YR REVENUE", value: "€2.34B → €7.15B (3.06×)" },
                  { label: "13-YR EBIT", value: "€364M → €2,110M (5.80×)", accent: true },
                ]}
                bottom={72}
              />
            </div>
          </GraphPaperDesk>
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3832}>
            <SafeKicker label="REFUSING MASS SCALE · SHIPMENTS DIDN'T EVEN DOUBLE IN 12 YEARS" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <EditorialBarChart
                title="MARANELLO VOLUME RESTRAINT: *1.95×* IN 12 YEARS"
                subtitle="Audited annual shipments from Ferrari SEC Form 20-F filings (FY13–FY25) — management refused a mass-market boom"
                rows={[
                  { label: "FY2013 Pre-IPO Baseline", value: 7000, displayValue: "7,000", note: "15.6% EBIT margin" },
                  { label: "FY2015 NYSE IPO Year", value: 7664, displayValue: "7,664", note: "15.6% EBIT margin" },
                  { label: "FY2019 First 10K+ Year", value: 10131, displayValue: "10,131", note: "24.4% EBIT margin" },
                  { label: "FY2025 Audited Output", value: 13640, displayValue: "13,640", isRed: true, note: "29.5% EBIT (-112 vs FY24)" },
                ]}
                maxValue={15800}
                surface="cream"
                framed={false}
                width={1744}
                height={580}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3832}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_clamp_cutout.png"
              items={[
                { label: "VOLUME GROWTH", value: "+95% OVER 12 YEARS" },
                { label: "MARGIN LIFT", value: "15.6% → 29.5% (+13.9 PTS)", accent: true },
                { label: "NEXT · PROFIT GAP", value: "5.8× EBIT VS. 1.95× UNITS", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_profit_explosion_gap (460..984) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3833}>
              <SafeKicker label="THE PROFIT EXPLOSION GAP · INDEXED 2013 = 100 (SEC FORM 20-F)" tone="red" />
              <MarkerLineChart
                title="EBIT SURGED *5.8×* VS. *1.95×* SHIPMENTS"
                subtitle="Indexed Ferrari operating profit vs. vehicle shipments (2013 = 100) — shaded red gap proves price power beat volume"
                surface="ink"
                fillGapBetweenFirstTwo
                x={88}
                y={176}
                width={1744}
                height={600}
                startFrame={-12}
                seed={3833}
                annotation={{ pointIndex: 5, seriesIndex: 0, text: "5.8× EBIT ON 1.95× CARS!" }}
                series={[
                  {
                    name: "Operating Profit Index (EBIT · 5.8×)",
                    isRed: true,
                    points: [
                      { label: "FY13", value: 100, displayValue: "100" },
                      { label: "FY15", value: 122, displayValue: "122" },
                      { label: "FY19", value: 252, displayValue: "252" },
                      { label: "FY22", value: 337, displayValue: "337" },
                      { label: "FY23", value: 444, displayValue: "444" },
                      { label: "FY25", value: 580, displayValue: "580 (5.8×)" },
                    ],
                  },
                  {
                    name: "Shipments Volume Index (Units · 1.95×)",
                    points: [
                      { label: "FY13", value: 100, displayValue: "100" },
                      { label: "FY15", value: 109, displayValue: "109" },
                      { label: "FY19", value: 145, displayValue: "145" },
                      { label: "FY22", value: 189, displayValue: "189" },
                      { label: "FY23", value: 195, displayValue: "195" },
                      { label: "FY25", value: 195, displayValue: "195 (1.95×)" },
                    ],
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep38/red_supercar_cutout.png"
                items={[
                  { label: "UNITS (FY13→FY25)", value: "100 → 195 (1.95×)" },
                  { label: "REVENUE (FY13→FY25)", value: "100 → 306 (3.06×)" },
                  { label: "EBIT (FY13→FY25)", value: "100 → 580 (5.80×)", accent: true },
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
          <MotionHold seed={3834}>
            <SafeKicker label="HOME-CURRENCY UNIT PROFIT · NEARLY TRIPLED WITHOUT MASS PLANTS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <StagedMarkerLineChart
                title="PROFIT PER CAR JUMPED *€52K* → *€155K* (2.97×)"
                subtitle="Ferrari operating profit per vehicle shipped in EUR (FY13–FY25 Form 20-F; 9M 2026 hit €169K)"
                surface="ink"
                width={1744}
                height={580}
                maxValue={185}
                calloutText="2.97× MORE EBIT PER CAR — VOLUME DID LITTLE OF THE WORK"
                calloutFrame={-4}
                seed={3834}
                series={[
                  {
                    name: "Operating Profit per Car (€ Thousands)",
                    isRed: true,
                    revealStartFrame: -18,
                    revealDurationFrames: 18,
                    points: [
                      { label: "FY13", value: 52, displayValue: "€52K" },
                      { label: "FY15", value: 58, displayValue: "€58K" },
                      { label: "FY19", value: 91, displayValue: "€91K" },
                      { label: "FY23", value: 118, displayValue: "€118K" },
                      { label: "FY25", value: 155, displayValue: "€155K" },
                    ],
                  },
                ]}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/brass_gauge_cutout.png"
              items={[
                { label: "FY13 EBIT / CAR", value: "€52,000" },
                { label: "FY25 EBIT / CAR", value: "€154,671 (2.97×)", accent: true },
                { label: "TWO HIGH-MARGIN LEVERS", value: "PRODUCT MIX + BESPOKE", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_mix_and_limited_series (984..1486) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep38/broll/broll_06_metal_lathe_craft.mp4"
            playbackRate={0.49}
            startFrom={0}
            mode="fullbleed"
            kicker="LEVER #1 · PRODUCT MIX & ULTRA-LIMITED FLAGSHIP SERIES"
            badgeText="F80 CAP: 799 UNITS"
            badgeSub="Management caps Special Series runs tightly and reserves flagship icons for tiny production batches."
            brightness={1.06}
          >
            <BrollFloatingStatChartNBE
              title="THE PRICING PYRAMID CAPS"
              unitLabel="CMD 6-K RULES"
              bars={[
                { label: "Range Core Models", value: 75, displayValue: "Badge Entry" },
                { label: "Special Series Tier", value: 30, displayValue: "~10% Cap" },
                { label: "Icona & F80 Supercar", value: 15, displayValue: "<5% (799)", isRed: true },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={170}
            />
            <BrollRedMarkerSpotNBE
              kind="bracket"
              x={1160}
              y={170}
              width={650}
              height={230}
              label="F80 CAP: 799 UNITS · PRICED LIKE FINE ART"
              color={NBE_COLORS.red}
              startFrame={156}
              durationFrames={180}
              seed={3835}
            />
            <BrollStickerPopupNBE
              stickerSrc="media/ep38/red_supercar_cutout.png"
              label="ICONA & SUPERCAR SUMMIT"
              sublabel="Under 5% of total shipments!"
              position="bottom-right"
              stickerSize={180}
              startFrame={170}
              durationFrames={165}
              seed={3836}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3837}>
            <SafeKicker label="FY25 REVENUE MIX · CARS & PARTS DOMINATE WHILE F1 & BRAND SURGE" tone="red" />
            <MarkerDonutChart
              title="FERRARI FY25 MIX: *84.0%* CARS, *11.5%* F1 &amp; BRAND"
              subtitle="Audited FY25 Form 20-F consolidated revenue breakdown (€7,145.8M total)"
              slices={[
                { label: "Cars & Spare Parts (€6,005M)", value: 84.0, displayValue: "84.0%", isRed: true },
                { label: "F1 Sponsorship & Brand (€820M)", value: 11.5, displayValue: "11.5%" },
                { label: "Other · FFS & Engines (€321M)", value: 4.5, displayValue: "4.5%" },
              ]}
              centerLabel="€7.15B"
              centerSub="FY25 REV"
              surface="cream"
              x={88}
              y={174}
              width={1080}
              height={610}
              startFrame={-12}
              seed={3837}
            />
            <div
              style={{
                position: "absolute",
                left: 1200,
                right: 88,
                top: 256,
                display: "flex",
                flexDirection: "column",
                gap: 22,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderLeft: `9px solid ${NBE_COLORS.red}`,
                  padding: "20px 24px",
                  boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.4 }}>
                  CARS &amp; SPARE PARTS · 84.0%
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                  €6,005M (+4.8% YOY)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Limited-batch icons and high-spec range cars lifted average vehicle revenue to €440K ($497K).
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "20px 24px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                  SPONSORSHIP &amp; BRAND · 11.5%
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: "#FFFFFF", marginTop: 4 }}>
                  €820M (+22.4% YOY)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: "rgba(250,250,247,0.86)", marginTop: 4 }}>
                  F1 commercial rights &amp; licensing turn brand awareness into a fast-growing profit center.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep38/red_supercar_cutout.png"
              items={[
                { label: "CARS & PARTS", value: "€6,005M (84.0%)", accent: true },
                { label: "F1 & BRAND", value: "€820M (11.5% · +22.4%)" },
                { label: "OTHER (FFS / F1)", value: "€321M (4.5%)" },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_personalization_engine (1486..2318) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep38/broll/broll_08_bespoke_stitching.mp4"
            playbackRate={0.48}
            startFrom={0}
            mode="split"
            side="left"
            kicker="BESPOKE PERSONALIZATION · PAINT, CARBON WEAVE & SADDLE LEATHER"
            markerNote="Custom stitching drops straight into profit!"
            brightness={1.08}
          >
            <PersonalizationSplitPanel />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3838}>
            <SafeKicker label="THE PERSONALIZATION ENGINE · HOW TAILOR MADE LIFTS EVERY INVOICE" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep38/tailor_swatch_cutout.png"
              x={685}
              y={214}
              cutoutWidth={490}
              rotationDeg={-2}
              startFrame={-10}
              callouts={[
                {
                  fromX: 525,
                  fromY: 344,
                  toX: 720,
                  toY: 378,
                  label: "~20% PERSONALIZATION SHARE",
                  noteX: 98,
                  noteY: 236,
                  curveOffset: -26,
                  startFrame: -18,
                },
                {
                  fromX: 1275,
                  fromY: 320,
                  toX: 1135,
                  toY: 372,
                  label: "$497K AVG VEHICLE REV",
                  noteX: 1288,
                  noteY: 236,
                  curveOffset: 24,
                  startFrame: -14,
                },
                {
                  fromX: 1275,
                  fromY: 540,
                  toX: 1125,
                  toY: 500,
                  label: "100% UNIQUELY CONFIGURED",
                  noteX: 1288,
                  noteY: 500,
                  curveOffset: -24,
                  startFrame: -10,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep38/red_supercar_cutout.png"
              items={[
                { label: "CONFIGURED RATE", value: "100% OF DELIVERIES" },
                { label: "OPTIONS SHARE", value: "~20% OF CAR REVENUE", accent: true },
                { label: "AVG CAR & PARTS", value: "$497,000 (€440K)", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3839}>
            <SafeKicker label="THE BESPOKE INVOICE · PENNIES IN MATERIAL COST, THOUSANDS IN EBIT" tone="ink" />
            <ThermalReceipt
              header="MARANELLO ATELIER"
              subHeader="FY25 AVERAGE VEHICLE ECONOMICS (20-F)"
              items={[
                { label: "BASE CHASSIS & ENGINE", price: "~80%", sublabel: "Standard + Special Series & Icona mix" },
                { label: "BESPOKE PERSONALIZATION", price: "~20%", sublabel: "Custom paint, carbon weave & leather" },
                { label: "CARS & PARTS / UNIT", price: "$497K", sublabel: "€440K avg before F1 or financing" },
                { label: "TOTAL REV / VEHICLE", price: "$592K", sublabel: "€524K incl. sponsorship & other rev" },
              ]}
              footer="FERRARI FY25 FORM 20-F · EARNINGS CALLS"
              highlightIndex={1}
              highlightStartFrame={4}
              circleIndex={2}
              circleStartFrame={8}
              printStartFrame={-18}
              framesPerLine={3}
              x={108}
              y={176}
              width={660}
              rotationDeg={-1.4}
            />
            <div
              style={{
                position: "absolute",
                left: 830,
                right: 88,
                top: 192,
                display: "flex",
                flexDirection: "column",
                gap: 24,
              }}
            >
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "24px 30px",
                  boxShadow: "10px 10px 0px rgba(17,17,17,0.12)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.4 }}>
                  WHY OPTIONS SUPERCHARGE MARGIN
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 62, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 8 }}>
                  ZERO EXTRA STAMPING PLANTS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 10, lineHeight: 1.3 }}>
                  Special paint layers and hand-stitched saddle leather cost a fraction of heavy metal tooling — so extra options drop straight into operating profit.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3px solid ${NBE_COLORS.red}`,
                  padding: "22px 30px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 20,
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.3 }}>
                    THE SHOWROOM CATCH
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "#FAFAF7", marginTop: 6, lineHeight: 1.28 }}>
                    Pricing power vanishes if buyers walk away — so Ferrari guards its doors with a ruthless sorting ladder.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: NBE_SURFACES.ink.accentText, flexShrink: 0 }}>
                  CH04
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep38/tailor_swatch_cutout.png"
              items={[
                { label: "BESPOKE SHARE", value: "~20% (>20–21% IN 2026)" },
                { label: "NEW HUBS 2027", value: "TOKYO & LOS ANGELES" },
                { label: "NEXT GATE", value: "THE ALLOCATION LADDER", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3840}>
              <SafeKicker label="CHAPTER 04 BRIDGE · GUARDING THE SHOWROOM DOOR WITH A SORTING LADDER" tone="ink" />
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
                <HeroMetricCard tag="UNIQUE SPECS" sub="Every car leaving Maranello!" accent="light" width={510} startFrame={-12}>
                  100%
                </HeroMetricCard>
                <HeroMetricCard tag="BESPOKE SHARE" sub="Paint, carbon & leather!" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    ~20%
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="AVG CAR & PARTS" sub="Before F1 or financing!" accent="light" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                    $497K
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep38/tailor_swatch_cutout.png"
                tag="PRICING POWER REQUIRES GATEKEEPING"
                caption="High-margin bespoke invoices only hold when buyers gladly queue instead of haggling down the sticker."
                left={88}
                bottom={248}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/car_key_fob_cutout.png"
                tag="NEXT: WALK IN WITH A CLEAN BANK WIRE"
                caption="In Chapter 04, step into a Ferrari showroom ready to wire cash — and meet the loyalty allocation ladder."
                right={88}
                bottom={248}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/queue_dispenser_cutout.png"
                items={[
                  { label: "LEVER 1 · MIX", value: "F80 CAP: 799 UNITS" },
                  { label: "LEVER 2 · BESPOKE", value: "$497K AVG VEHICLE REV", accent: true },
                  { label: "CHAPTER 04 NEXT", value: "COLLECTOR ALLOCATION LADDER", accent: true },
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
