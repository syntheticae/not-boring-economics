import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  CutoutSpecimenStrip,
  MotionHold,
  SourceBadge,
  VerticalEvidenceStrip,
} from "../../../components/nbe/EpisodeEditorialKit";
import { FlatFeeAdverseSelectionBoard } from "../../../components/nbe/FlatFeeAdverseSelectionBoard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { OversoldCapacityGridBoard } from "../../../components/nbe/OversoldCapacityGridBoard";
import { buildVerticalBlooms, buildVerticalSfx, getEp35Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp35Vertical("short1");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..270 (270f)
const B2 = getVBeat(CLIP, "b02_bath_mat_math"); // 270..707 (437f)
const B3 = getVBeat(CLIP, "b03_paying_not_to_go"); // 707..1397 (690f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 1397..1567 (170f)

// Beat 1 (270f): [90, 90, 90] (<= 3.00s)
const S1 = sliceVSubShots(B1, 90);

// Beat 2 (437f): 5 tightly paced sub-shots aligned to spoken clauses (all <= 104f / 3.47s)
const B2_S0_DUR = 88; // 270..358 (broll_02)
const B2_S1_DUR = 104; // 358..462 (HERO 9:16 OversoldCapacityGridBoard)
const B2_S2_DUR = 84; // 462..546 (broll_03)
const B2_S3_DUR = 83; // 546..629 (2.78 sq ft division exhibit)
const B2_S4_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR - B2_S2_DUR - B2_S3_DUR; // 78f: 629..707

// Beat 3 (690f): 7 tightly paced sub-shots (all <= 104f / 3.47s)
const B3_S0_DUR = 100; // 707..807 (broll_06)
const B3_S1_DUR = 104; // 807..911 (REUSED FlatFeeAdverseSelectionBoard inverted to Positive Selection)
const B3_S2_DUR = 90; // 911..1001 (broll_07)
const B3_S3_DUR = 104; // 1001..1105 (EditorialBarChart: 9.5× EST vs 4.3× REAL)
const B3_S4_DUR = 98; // 1105..1203 (broll_08 + wide dumbbell cutout bottom-left)
const B3_S5_DUR = 100; // 1203..1303 (crimson CutoutStage callout-pin 87% ACH)
const B3_S6_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR - B3_S2_DUR - B3_S3_DUR - B3_S4_DUR - B3_S5_DUR; // 94f: 1303..1397 (broll_05)

// Beat 4 (170f): [85, 85] (<= 2.83s)
const S4 = sliceVSubShots(B4, 85);

/**
 * 8 unique daylight B-roll shots (broll_01..broll_08, 0 within-vertical duplicates, disjoint from Short 2, all <= 3.33s):
 * S1[0](90, broll_01) + S1[2](90, broll_04)
 * + B2_S0(88, broll_02) + B2_S2(84, broll_03)
 * + B3_S0(100, broll_06) + B3_S2(90, broll_07) + B3_S4(98, broll_08) + B3_S6(94, broll_05)
 * = 734f (46.8% of 1567f).
 */
export const brollDurationFrames = 734;

/** Aligns VerticalEvidenceStrip cleanly inside SAFE_9X16 (x: 72..888) below VerticalProgressBar (top: 298). */
const SafeEvidenceStrip: React.FC<{ badge: string; sourceRight: string }> = ({ badge, sourceRight }) => (
  <div
    style={{
      position: "absolute",
      left: 12,
      top: 0,
      width: SAFE_9X16.width + 120,
      height: 380,
      pointerEvents: "none",
      zIndex: 34,
    }}
  >
    <VerticalEvidenceStrip badge={badge} sourceRight={sourceRight} top={298} />
  </div>
);

export const Ep35Short1Vertical: React.FC = () => {
  const b2S1Start = B2.startFrame + B2_S0_DUR;
  const b2S2Start = b2S1Start + B2_S1_DUR;
  const b2S3Start = b2S2Start + B2_S2_DUR;
  const b2S4Start = b2S3Start + B2_S3_DUR;

  const b3S1Start = B3.startFrame + B3_S0_DUR;
  const b3S2Start = b3S1Start + B3_S1_DUR;
  const b3S3Start = b3S2Start + B3_S2_DUR;
  const b3S4Start = b3S3Start + B3_S3_DUR;
  const b3S5Start = b3S4Start + B3_S4_DUR;
  const b3S6Start = b3S5Start + B3_S5_DUR;

  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b2S1Start + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b2S3Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: b2S4Start + 2, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: b3S1Start + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b3S3Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: b3S5Start + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.26}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 686, endFrame: 701, fadeFrames: 4 },
          { startFrame: 1374, endFrame: 1389, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..270) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep35/broll/broll_01.mp4"
          kicker="PLNT FY2025 SEC 10-K · 2,896 CLUBS"
          headline="7,182 / CLUB"
          markerSub="One suburban floor. Zero treadmill wait."
          durationFrames={S1[0].durationFrames}
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="7,182 MEMBERS / CLUB"
            unitLabel="FY25 10-K"
            bars={[
              { label: "Total PLNT Members", value: 20.8, displayValue: "20.8M", isRed: true },
              { label: "Avg Members / Box", value: 7.18, displayValue: "7,182", isRed: true },
              { label: "Standard Club Size", value: 20.0, displayValue: "20K sq ft" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-12}
          surface="ink"
          eyebrow="THE EMPTY TREADMILL PARADOX"
          title="2.78 SQ FT"
          sub="One 20,000 sq ft floor sold to 7,182 members!"
          sourceRight="PLNT FY25 10-K"
          rows={[
            { label: "System Members (FY25)", value: "20.8M PAYERS" },
            { label: "Average per Club Box", value: "7,182 MEMBERS", accent: true },
            { label: "If All Showed Up", value: "2.78 SQ FT", accent: true },
          ]}
          footer="2,896 CLUBS · 20,000 SQ FT FLOOR · AUDITED FY25 10-K"
          bottomCallout={{
            label: "FLOOR GEOMETRY",
            note: "Smaller than a bath mat if everyone walked in",
            metric: "2.78 SQ FT",
          }}
        >
          <SafeEvidenceStrip badge="THE EMPTY TREADMILL PARADOX" sourceRight="PLNT FY25 10-K" />
        </VerticalForensicSlab>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep35/broll/broll_04.mp4"
          kicker="SUBURBAN CLUB REALITY"
          headline="OPEN BELTS"
          markerSub="Yet you almost never wait for a treadmill."
          durationFrames={S1[2].durationFrames}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep35/gym_treadmill_cutout.png"
            label="ZERO TREADMILL WAIT"
            sublabel="7,182 payers, empty rows!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={S1[2].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 2: b02_bath_mat_math (270..707) */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep35/broll/broll_02.mp4"
          kicker="AUDITED SEC FILING · FY2025"
          headline="$10 → $15 DUES"
          markerSub="Legacy $10 · New $15 · $19.51 blended avg."
          durationFrames={B2_S0_DUR}
          brightness={1.03}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="$1.32B GAAP REVENUE"
            sublabel="$5.3B system billings!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B2_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S1Start} durationInFrames={B2_S1_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="EP35 HERO BOARD · OVERSOLD FLOOR" sourceRight="PLNT FY25 10-K" />
            <MotionHold seed={351}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 4,
                  top: 358,
                  width: 940,
                  transform: "scale(0.86)",
                  transformOrigin: "top left",
                }}
              >
                <OversoldCapacityGridBoard
                  width={940}
                  compact="vertical"
                  startFrame={-12}
                  stampFrame={4}
                  sourceTag="PLNT FY2025 10-K + NPR (2014) · CAPACITY OVERSELL"
                  modelBadge="20×+ OVERSELL"
                  headline="One 20K Sq Ft Floor. *7,182 Members.*"
                  gridHeader="1. FLOOR CAPACITY MATRIX (~4% FIT)"
                  gridBadge="~4% FLOOR FIT"
                  activeDots={4}
                  activeLegend="PHYSICAL FLOOR (~300 EST.)"
                  sleepingLegend="NON-ATTENDING FLOAT (~96%)"
                  densityFormulaLabel="FULL-HOUSE DENSITY"
                  densityFormulaValue="2.78 SQ FT / MEMBER"
                  rightHeader="2. MARGIN INVERSION"
                  rightBadge="LOW-USE ENGINE"
                  stampLabel="PAID NOT TO GO"
                  stampSub="EMPTY BELTS = MARGIN"
                  footerLeft="Selling one 20,000 sq ft room 20×+ over works only while payers stay home"
                  footerRight="POSITIVE SELECTION"
                />
              </div>
            </MotionHold>
            <SourceBadge
              tag="PLNT 10-K"
              text="20.8M Members ÷ 2,896 Clubs · 20,000 Sq Ft Standard Box"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b2S2Start} durationInFrames={B2_S2_DUR}>
        <VerticalFullBleedBroll
          src="media/ep35/broll/broll_03.mp4"
          kicker="20,000 SQ FT STANDARD BOX"
          headline="IF ALL SHOWED"
          markerSub="7,182 people packed inside one gym floor."
          durationFrames={B2_S2_DUR}
          brightness={1.1}
        >
          <BrollFloatingStatChartNBE
            title="CLUB FLOOR DENSITY"
            unitLabel="FY25 10-K"
            bars={[
              { label: "Billed Members / Club", value: 7182, displayValue: "7,182", isRed: true },
              { label: "NPR '14 Est. Cap", value: 300, displayValue: "~300" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B2_S2_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S3Start} durationInFrames={B2_S3_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="20,000 SQ FT ÷ 7,182 = 2.78 SQ FT" sourceRight="PLNT FY25 10-K" />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 374,
                width: SAFE_9X16.width - 16,
                backgroundColor: "#181B22",
                border: "2.5px solid rgba(250,250,247,0.28)",
                borderTop: `8px solid ${NBE_COLORS.red}`,
                padding: "22px 24px",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: 1.5,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  ARCHITECTURAL FOOTPRINT SCALE
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: "#D5D2CA",
                  }}
                >
                  20,000 ÷ 7,182
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                {/* Proportional visual scale: 4.17 sq ft bath mat (20×30 in) vs 2.78 sq ft member share */}
                <div
                  style={{
                    width: 310,
                    height: 224,
                    border: "3px dashed rgba(250,250,247,0.68)",
                    backgroundColor: "rgba(250,250,247,0.06)",
                    position: "relative",
                    flexShrink: 0,
                    padding: 14,
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 13,
                      fontWeight: 800,
                      letterSpacing: 1.1,
                      color: "#D5D2CA",
                    }}
                  >
                    STANDARD BATH MAT (4.2 SQ FT)
                  </div>
                  <div
                    style={{
                      width: 214,
                      height: 150,
                      backgroundColor: NBE_COLORS.red,
                      border: "2.5px solid #FFFFFF",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                      textAlign: "center",
                      padding: 8,
                      boxSizing: "border-box",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: 48,
                        fontWeight: 800,
                        color: "#FFFFFF",
                        lineHeight: 0.96,
                      }}
                    >
                      2.78 SQ FT
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 13,
                        fontWeight: 800,
                        letterSpacing: 1.1,
                        color: "#FFFFFF",
                        marginTop: 6,
                      }}
                    >
                      YOUR CARPET SHARE
                    </div>
                  </div>
                </div>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.96 }}>
                      ~4% FIT
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: "#D5D2CA", marginTop: 6, lineHeight: 1.25 }}>
                      NPR (2014) estimated ~300 floor capacity vs. 7,182 average billed members today.
                    </div>
                  </div>
                  <div
                    style={{
                      borderTop: "1.5px dashed rgba(250,250,247,0.24)",
                      paddingTop: 12,
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      color: NBE_SURFACES.ink.accentText,
                    }}
                  >
                    ~96% MUST STAY HOME
                  </div>
                </div>
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 786,
                width: SAFE_9X16.width - 16,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "6px solid #FAFAF7",
                  padding: "16px 18px",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    color: "#D5D2CA",
                  }}
                >
                  STANDARD FLOOR
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 48,
                    fontWeight: 700,
                    lineHeight: 0.98,
                    color: "#FAFAF7",
                    marginTop: 6,
                  }}
                >
                  20,000 SQ FT
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 6 }}>
                  Divided by 7,182 payers
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: `6px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "16px 18px",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  SPACE / MEMBER
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 48,
                    fontWeight: 700,
                    lineHeight: 0.98,
                    color: NBE_SURFACES.ink.accentText,
                    marginTop: 6,
                  }}
                >
                  2.78 SQ FT
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 6 }}>
                  Smaller than a bath mat
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep35/gym_treadmill_cutout.png"
              tag="BATH-MAT GEOMETRY"
              caption="20,000 sq ft divided by 7,182 members leaves 2.78 sq ft of carpet — less than a standard bath mat."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="SEC · NPR"
              text="PLNT FY25 10-K (20K sq ft / 7,182) · NPR #590 (2014 est.)"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b2S4Start} durationInFrames={B2_S4_DUR}>
        <VerticalForensicSlab
          revealStartFrame={-12}
          surface="crimson"
          eyebrow="20,000 SQ FT ÷ 7,182 MEMBERS"
          title="SMALLER THAN A MAT"
          sub="The box only works because almost nobody shows up!"
          sourceRight="PLNT FY25 10-K"
          rows={[
            { label: "Standard Club Box", value: "20,000 SQ FT" },
            { label: "Full-House Carpet", value: "2.78 SQ FT EACH", accent: true },
            { label: "Standard Bath Mat", value: "~4.0 SQ FT", accent: true },
          ]}
          footer="AUDITED FY25 10-K · 20.8M MEMBERS ACROSS 2,896 LOCATIONS"
          bottomCallout={{
            label: "OVERSOLD BY DESIGN",
            note: "Low attendance keeps rows open & wear near zero",
            metric: "2.78 SQ FT",
          }}
        >
          <SafeEvidenceStrip badge="20,000 SQ FT ÷ 7,182 = 2.78 SQ FT" sourceRight="PLNT FY25 10-K" />
        </VerticalForensicSlab>
      </Sequence>

      {/* Beat 3: b03_paying_not_to_go (707..1397) */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep35/broll/broll_06.mp4"
          kicker="LTH FY25 10-K · LUXURY CONTRAST"
          headline="$294/MO LUXURY"
          markerSub="High-end gyms need heavy daily spenders."
          durationFrames={B3_S0_DUR}
          brightness={1.12}
        >
          <BrollFloatingStatChartNBE
            title="LUXURY VS. LOW-USE"
            unitLabel="FY25 10-K"
            bars={[
              { label: "Life Time Avg Dues", value: 294, displayValue: "$294/mo" },
              { label: "Planet Fitness Avg", value: 19.51, displayValue: "$19.51/mo", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B3_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b3S1Start} durationInFrames={B3_S1_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="INVERTED FLAT-FEE MODEL" sourceRight="AER 2006 · PLNT 10-K" />
            <MotionHold seed={353}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 4,
                  top: 374,
                  width: 940,
                  transform: "scale(0.86)",
                  transformOrigin: "top left",
                }}
              >
                <FlatFeeAdverseSelectionBoard
                  width={940}
                  compact="vertical"
                  startFrame={-12}
                  stampFrame={4}
                  cutoutSrc="media/ep35/gym_treadmill_cutout.png"
                  sourceTag="DELLAVIGNA & MALMENDIER (2006) · AER + PLNT FY25 10-K"
                  modelBadge="POSITIVE SELECTION"
                  headline="Keep Dues Low. *Light Users Stay.*"
                  leftHeader="1. INVERTED FLAT-FEE POOL"
                  leftBadge="LOW-USE MOAT"
                  lightTitle="LIGHT / NO-SHOW PAYER"
                  lightTag="+MARGIN FUNDER"
                  lightDetail="Barely visits · near-zero machine wear · drafts checking on the 17th"
                  lightBarPct={87}
                  heavyTitle="DAILY HEAVY LIFTER"
                  heavyTag="HIGH WEAR"
                  heavyDetail="Daily traffic crowds rooms & wears belts — luxury clubs charge $294/mo"
                  heavyBarPct={22}
                  ruleLabel="GYM SOLVENCY LAW"
                  ruleValue="Light-User Float ≫ Floor Wear"
                  rightHeader="2. POSITIVE-SELECTION ENGINE"
                  rightBadge="3-STEP LOCK"
                  stages={[
                    { label: "1. LOW $10–$15 ENTRY", lightSharePct: 80, statusText: "80% OVERPAY" },
                    { label: "2. 87% ACH DRAFT", lightSharePct: 87, statusText: "NO EXPIRY" },
                    { label: "3. EMPTY MACHINES", lightSharePct: 96, statusText: "ZERO WEAR", isHeroRed: true },
                  ]}
                  metrics={[
                    { label: "AER OVERPAY", value: "80%" },
                    { label: "ACH DRAFT", value: "~87%" },
                    { label: "PLNT OP MGN", value: "29.8%", isRed: true },
                  ]}
                  stampLabel="POSITIVE SELECTION"
                  stampSub="LIGHT USERS REMAIN"
                  footerLeft="Unlike buffets, low flat gym dues + ACH keep low-cost light users enrolled"
                  footerRight="AER 2006 · 10-K"
                />
              </div>
            </MotionHold>
            <SourceBadge
              tag="MODEL FLIP"
              text="Positive Selection: Low Dues Retain Light Users · 29.8% Op Mgn"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b3S2Start} durationInFrames={B3_S2_DUR}>
        <VerticalFullBleedBroll
          src="media/ep35/broll/broll_07.mp4"
          kicker="AMERICAN ECONOMIC REVIEW · 2006"
          headline="9.5× EXPECTED"
          markerSub="New members swear they'll visit twice a week."
          durationFrames={B3_S2_DUR}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep35/gym_treadmill_cutout.png"
            label="7,752 MEMBERS AUDITED"
            sublabel="80% overpaid vs. per-visit!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B3_S2_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b3S3Start} durationInFrames={B3_S3_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="EXPECTED VS. ACTUAL GYM VISITS" sourceRight="AER 2006 · 7,752 MBRS" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="PAID *NOT TO GO*"
                subtitle="Monthly gym visits per member (DellaVigna & Malmendier 2006)"
                rows={[
                  { label: "EXPECTED / MO", value: 9.5, displayValue: "9.5× EST", note: "Survey guess" },
                  { label: "BREAKEVEN", value: 7.0, displayValue: "7.0× EVEN", note: "$70 ÷ $10 pass" },
                  { label: "ACTUAL / MO", value: 4.3, displayValue: "4.3× REAL", isRed: true, note: ">$17 / visit" },
                ]}
                maxValue={11}
                surface="cream"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={510}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={354}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep35/gym_dumbbell_cutout.png"
              tag="2.31-MONTH CANCEL DELAY"
              caption="Members visited less than half as often as forecast — and waited ~70 days after quitting to cancel."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="AER 2006"
              text="DellaVigna & Malmendier · Vol. 96(3), pp. 694–719"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b3S4Start} durationInFrames={B3_S4_DUR}>
        <VerticalFullBleedBroll
          src="media/ep35/broll/broll_08.mp4"
          kicker="PLNT FY25 10-K · BILLING MOAT"
          headline="87% VIA ACH"
          markerSub="Direct checking drafts bypass card expiry."
          durationFrames={B3_S4_DUR}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep35/gym_dumbbell_cutout.png"
            label="CHECKING AUTO-DRAFT"
            sublabel="Expired cards never stop it!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B3_S4_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b3S5Start} durationInFrames={B3_S5_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="crimson" vertical>
            <SafeEvidenceStrip badge="87% ACH DIRECT BANK DEBIT" sourceRight="PLNT FY25 10-K" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep35/gym_padlock_cutout.png"
              x={108}
              y={408}
              cutoutWidth={228}
              rotationDeg={-4}
              startFrame={-10}
              arrowColor="#FFFFFF"
              noteColor="#FFFFFF"
              callouts={[
                {
                  label: "87% ACH\nBANK DRAFT",
                  noteX: 472,
                  noteY: 422,
                  fromX: 456,
                  fromY: 470,
                  toX: 342,
                  toY: 496,
                  curveOffset: -18,
                  startFrame: -10,
                },
                {
                  label: "NO EXPIRY\nNO CHURN",
                  noteX: 472,
                  noteY: 604,
                  fromX: 456,
                  fromY: 650,
                  toX: 342,
                  toY: 626,
                  curveOffset: 20,
                  startFrame: -8,
                },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 850,
                width: SAFE_9X16.width - 16,
                backgroundColor: "#14161C",
                border: "2.5px solid rgba(255,255,255,0.34)",
                borderLeft: "8px solid #FFFFFF",
                padding: "18px 22px",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: 1.5,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                ROUTING-NUMBER BILLING LOCK · ITEM 1
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginTop: 10,
                  borderBottom: "1.5px dashed rgba(255,255,255,0.22)",
                  paddingBottom: 8,
                }}
              >
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                  System Dues via Checking ACH
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FAFAF7" }}>
                  ~87% (92% CORP)
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                  Monthly Auto-Draft Date
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  NEAR THE 17TH
                </span>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="LESS EXPIRATION"
              caption="10-K notes ACH avoids card expiration and cuts subjective chargeback or dispute claims."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="PLNT 10-K"
              text="Item 1: ~87% System / 92% Corp Clubs Draft via ACH"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b3S6Start} durationInFrames={B3_S6_DUR}>
        <VerticalFullBleedBroll
          src="media/ep35/broll/broll_05.mp4"
          kicker="ZERO CARD EXPIRY · 17TH DRAFT"
          headline="STREAK INTACT"
          markerSub="Checking accounts outlast plastic debit cards."
          durationFrames={B3_S6_DUR}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep35/gym_padlock_cutout.png"
            label="ROUTING-NUMBER MOAT"
            sublabel="92% corp clubs bill via ACH!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B3_S6_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 4: b04_loop_turn (1397..1567) — ZERO promo outro; seamless loop back to empty treadmills */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="ZERO WEAR · FULL CASH FLOW" sourceRight="PLNT FY25 10-K" />
          <CutoutStage
            mode="z-depth-sandwich"
            cutoutSrc="media/ep35/gym_treadmill_cutout.png"
            backgroundWord="0 WEAR"
            x={SAFE_9X16.left + 8}
            y={386}
            width={SAFE_9X16.width - 16}
            height={388}
            cutoutWidth={330}
            rotationDeg={-4}
            startFrame={-10}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 816,
              width: SAFE_9X16.width - 16,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                backgroundColor: "#FFFFFF",
                border: `2.5px solid ${NBE_COLORS.ink}`,
                borderTop: `6px solid ${NBE_COLORS.ink}`,
                padding: "16px 18px",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.4, color: NBE_COLORS.muted }}>
                SLEEPING PAYERS
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 700, lineHeight: 0.98, color: NBE_COLORS.ink, marginTop: 6 }}>
                NEAR-0 WEAR
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: NBE_COLORS.muted, marginTop: 6 }}>
                Empty belts cut upkeep costs
              </div>
            </div>
            <div
              style={{
                backgroundColor: "#FFFFFF",
                border: `2.5px solid ${NBE_COLORS.red}`,
                borderTop: `6px solid ${NBE_COLORS.red}`,
                padding: "16px 18px",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.4, color: NBE_COLORS.red }}>
                OPERATING MARGIN
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 700, lineHeight: 0.98, color: NBE_COLORS.red, marginTop: 6 }}>
                29.8% FY25
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: NBE_COLORS.muted, marginTop: 6 }}>
                $394.7M op inc on $1.32B rev
              </div>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/ep35/gym_padlock_cutout.png"
            tag="FUNDING EMPTY ROOMS"
            caption="Every no-show keeps treadmill wear near zero while direct checking drafts fund the box."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="SEC 10-K"
            text="PLNT FY25: $1,324.1M Rev · $394.7M Op Inc (29.8%)"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-20}
            surface="ink"
            eyebrow="THE NO-SHOW ENGINE"
            title="PAID NOT TO GO"
            sub="Empty machines keep wear near zero — which is why..."
            sourceRight="PLNT 10-K · AER 2006"
            rows={[
              { label: "Avg Members per Floor", value: "7,182 (2.78 SQ FT)" },
              { label: "AER Overpay Share", value: "80% (4.3× REAL)", accent: true },
              { label: "Checking ACH Debit", value: "87% SYSTEM DUES", accent: true },
            ]}
            footer="PLNT FY25 FORM 10-K · DELLAVIGNA & MALMENDIER (AER 2006)"
            bottomCallout={{
              label: "POSITIVE SELECTION",
              note: "Sleeping payers fund rows of empty treadmills",
              metric: "7,182",
            }}
          >
            <SafeEvidenceStrip badge="PAID NOT TO GO" sourceRight="PLNT 10-K · AER" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
