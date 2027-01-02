import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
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
  getEp40Chapter,
} from "./chapterHelpers";

const CH06 = getEp40Chapter("ch06");
const B1 = getBeat(CH06, "b01_limits_of_attraction"); // 0..494 (494f)
const B2 = getBeat(CH06, "b02_zero_for_twenty_seven"); // 494..1011 (517f)
const B3 = getBeat(CH06, "b03_yang_lynn_skepticism"); // 1011..1428 (417f)
const B4 = getBeat(CH06, "b04_numeric_grid_reconciliation"); // 1428..2084 (656f)

/** Beat 1 (494f): S0 broll_09 (155f) + S1 MarkerSplitBar cream (175f) + S2 ink spreadsheet vs real shelf (164f) = 494f. */
const B1_S0_DUR = 155;
const B1_S1_DUR = 175;
const B1_S2_DUR = B1.durationFrames - B1_S0_DUR - B1_S1_DUR; // 164f

/** Beat 2 (517f): S0 broll_11 (155f) + S1 EvidenceHighlightCard cream (185f) + S2 crimson 0/27 repulsion (177f) = 517f. */
const B2_S0_DUR = 155;
const B2_S1_DUR = 185;
const B2_S2_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR; // 177f

/** Beat 3 (417f): S0 broll_12 (155f) + S1 MarkerDonutChart ink (135f) + S2 cream missed clue card (127f) = 417f. */
const B3_S0_DUR = 155;
const B3_S1_DUR = 135;
const B3_S2_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR; // 127f

/** Beat 4 (656f): S0 broll_04 coffee (155f) + S1 sensory vs numeric boundary (165f) + S2 EditorialBarChart ink (180f) + S3 crimson bridge (156f) = 656f. */
const B4_S0_DUR = 155;
const B4_S1_DUR = 165;
const B4_S2_DUR = 180;
const B4_S3_DUR = B4.durationFrames - B4_S0_DUR - B4_S1_DUR - B4_S2_DUR; // 156f

/**
 * 4 unique disjoint Ch06 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch05 or Ch07:
 * B1_S0(155, broll_09) + B2_S0(155, broll_11) + B3_S0(155, broll_12) + B4_S0(155, broll_04)
 * = 620f (29.8% of 2084f).
 */
export const brollDurationFrames = 620;

export const Ep40Ch06: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + B1_S0_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + B1_S0_DUR + B1_S1_DUR + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + B2_S0_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + B2_S0_DUR + 14, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + B2_S0_DUR + B2_S1_DUR + 6, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
    { frame: B3.startFrame + B3_S0_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + B3_S0_DUR + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + B4_S0_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + B4_S0_DUR + B4_S1_DUR + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + B4_S0_DUR + B4_S1_DUR + B4_S2_DUR + 6, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        bgmUnderVoVol={0.28}
        totalFrames={CH06.durationFrames}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_limits_of_attraction (0..494, 494f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <SplitFootageDesk
          src="media/ep40/broll/broll_09.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · WHEN DECOYS BACKFIRE"
          badgeText="REAL LIMITS"
          badgeSub="Copying textbook decoys blindly has sunk plenty of sloppy launches."
          playbackRate={0.86}
          brightness={1.05}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep40/print_bundle_cutout.png"
            label="JMR 2014 REALITY CHECK"
            sublabel="Frederick, Lee & Baskin (38 studies)!"
            position="top-right"
            stickerSize={160}
            startFrame={-6}
            durationFrames={B1_S0_DUR + 16}
            seed={4061}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR} durationInFrames={B1_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4062}>
              <SafeKicker label="FREDERICK, LEE & BASKIN (JMR 2014) · NUMERIC GRIDS VS. PERCEPTUAL GOODS" tone="red" />
              <MarkerSplitBar
                title="CLEAN NUMBER GRIDS WORKED IN *4 OF 5* LAB TRIALS"
                subtitle="Journal of Marketing Research (2014): Abstract numeric spreadsheets produced classic decoy shifts — before real photos entered"
                segments={[
                  { label: "Pure Numeric Grids Worked (4 of 5 Trials)", value: 80, displayValue: "4 / 5 WORKED", isRed: true },
                  { label: "No Decoy Shift (1 of 5)", value: 20, displayValue: "1 / 5 NULL" },
                ]}
                surface="cream"
                x={88}
                y={174}
                width={1744}
                height={310}
                startFrame={-12}
                seed={4062}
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
                    ABSTRACT SPREADSHEET TRIALS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 6 }}>
                    4 OF 5 WORKED (80%)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 8, lineHeight: 1.28 }}>
                    Gambles and bare numeric TV spec tables reproduced Huber, Payne &amp; Puto&apos;s classic decoy jump.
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
                    PHOTOS · SAMPLES · TASTE TESTS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 1.0, marginTop: 6 }}>
                    0 OF 27 WORKED (0%)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 8, lineHeight: 1.28 }}>
                    The moment shoppers inspected real photos or tasted physical drinks, attraction vanished overnight.
                  </div>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/ep40/menu_stamp_cutout.png"
                items={[
                  { label: "NUMERIC GRIDS", value: "4 OF 5 TRIALS WORKED" },
                  { label: "SENSORY & PHOTO", value: "0 OF 27 TRIALS WORKED", accent: true },
                  { label: "STUDY SCOPE", value: "38 EXPERIMENTS (JMR 2014)", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR + B1_S1_DUR} durationInFrames={B1_S2_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4063}>
            <SafeKicker label="THE PERCEPTUAL DIVIDE · SPREADSHEETS VS. PHYSICAL INSPECTION" tone="red" />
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
                    NAKED NUMBER TABLES (FREDERICK ET AL. &apos;14)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 10 }}>
                    33% → 57% TV LIFT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.86)", lineHeight: 1.34, marginTop: 14 }}>
                    When shoppers saw only abstract pixel counts and screen numbers on a grid, dominated decoys reliably steered buyers upward.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  PURE NUMERIC HIT RATE: 4 OF 5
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
                    REAL TV PHOTOS &amp; LIVE SAMPLES (&apos;14)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.98, marginTop: 10 }}>
                    53% → 35% BACKFIRE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.34, marginTop: 14 }}>
                    Swap bare numbers for actual product photos or physical cups and shoppers trust their own eyes and taste buds over menu tricks.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  PERCEPTUAL HIT RATE: 0 OF 27
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep40/print_bundle_cutout.png"
              tag="JMR VOL. 51, NO. 4 (AUGUST 2014)"
              caption="Shane Frederick, Leonard Lee & Ernest Baskin tested 38 studies to find out where textbook decoys break down."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep40/menu_stamp_cutout.png"
              items={[
                { label: "NUMERIC TV GRID", value: "33% → 57% TARGET LIFT" },
                { label: "PHOTO TV DISPLAY", value: "53% → 35% REPULSION", accent: true },
                { label: "REAL SHOPPERS", value: "PUSH BACK ON BAD DECOYS", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_zero_for_twenty_seven (494..1011, 517f) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <SplitFootageDesk
          src="media/ep40/broll/broll_11.mp4"
          mode="fullbleed"
          kicker="27 PERCEPTUAL EXPERIMENTS · ZERO WINS"
          badgeText="0 FOR 27"
          badgeSub="Swapping naked spreadsheets for real photos & taste tests killed the lift."
          playbackRate={0.86}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="FREDERICK ET AL. (JMR 2014)"
            unitLabel="38 LAB TRIALS"
            bars={[
              { label: "Pure Numeric Grids (4/5)", value: 80, displayValue: "80% WORKED" },
              { label: "Photos & Taste Tests (0/27)", value: 3, displayValue: "0 / 27 WINS", isRed: true },
              { label: "Bad Decoy Repulsion", value: 18, displayValue: "-18 pp DROP", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={-6}
            durationFrames={B2_S0_DUR + 16}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_S0_DUR} durationInFrames={B2_S1_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4064}>
              <SafeKicker label="ACTIVE REPULSION ON CLUMSY DECOYS · FREDERICK, LEE & BASKIN (2014)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="JOURNAL OF MARKETING RESEARCH · VOL. 51, NO. 4 (AUG 2014)"
                filingMeta="Shane Frederick, Leonard Lee & Ernest Baskin — The Limits of Attraction (pp. 487–507)"
                excerptLines={[
                  {
                    text: "Across 27 perceptual experiments using product photos, physical samples, and taste tests, attraction scored zero wins.",
                    highlightPhrase: "scored zero wins",
                    highlightColor: "red",
                    highlightFrame: 8,
                  },
                  {
                    text: "Clumsy decoys triggered active repulsion — driving target choice down by up to 18 percentage points on bad drink options.",
                    highlightPhrase: "active repulsion",
                    highlightColor: "red",
                    highlightFrame: 38,
                  },
                  {
                    text: "Annoyed buyers backed away from the target item whenever a retail menu looked openly manipulative or defective.",
                    highlightPhrase: "backed away from the target",
                    highlightColor: "red",
                    highlightFrame: 68,
                  },
                ]}
                marginNote="Sloppy decoys actively repel buyers!"
                startFrame={-10}
                x={88}
                y={182}
                width={1184}
                rotationDeg={-0.8}
                seed={4064}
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
                    REPULSION PENALTY (TASTE TESTS)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 8 }}>
                    -13 TO -18 PP
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", marginTop: 10, lineHeight: 1.3 }}>
                    Adding an obviously bad water or Kool-Aid option tainted the neighboring target instead of boosting it.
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
                    src={staticFile("media/ep40/popcorn_tub_cutout.png")}
                    style={{ width: 88, height: 76, objectFit: "contain", flexShrink: 0 }}
                  />
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                      MANIPULATION ALARM
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 3 }}>
                      Shoppers punish menus that look rigged in plain sight.
                    </div>
                  </div>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/ep40/menu_stamp_cutout.png"
                items={[
                  { label: "PERCEPTUAL TESTS", value: "0 WINS IN 27 TRIALS" },
                  { label: "TASTE REPULSION", value: "-13 TO -18 PP TARGET DROP", accent: true },
                  { label: "BUYER REACTION", value: "PUNISH OBVIOUS RIGGING", accent: true },
                ]}
                bottom={68}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + B2_S0_DUR + B2_S1_DUR} durationInFrames={B2_S2_DUR}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4065}>
            <SafeKicker label="THE SENSORY COLLAPSE · WHY REAL PHOTOS KILLED TEXTBOOK ATTRACTION" tone="ink" />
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
                tag="PERCEPTUAL EXPERIMENTS"
                sub="Zero classic decoy wins!"
                accent="ink"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  0 OF 27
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
                  WHEN MENUS LOOK MANIPULATIVE
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12 }}>
                  Clumsy decoys triggered active repulsion — annoyed buyers backed away from the target item.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                  And in that exact same August 2014 journal issue, a 91-study replication sweep deepened the skepticism even further.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep40/menu_stamp_cutout.png"
              tag="NEXT IN JMR 51(4): YANG & LYNN (2014)"
              caption="91 replications across 23 consumer categories tested how often attraction actually holds outside clean worksheets."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep40/print_bundle_cutout.png"
              items={[
                { label: "SPREADSHEET GRIDS", value: "4 / 5 WORKED" },
                { label: "PHOTO & TASTE", value: "0 / 27 WORKED", accent: true },
                { label: "CLUMSY DECOYS", value: "ACTIVE REPULSION (-18 PP)", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_yang_lynn_skepticism (1011..1428, 417f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <SplitFootageDesk
          src="media/ep40/broll/broll_12.mp4"
          mode="fullbleed"
          kicker="91 REPLICATIONS · YANG & LYNN (JMR 2014)"
          badgeText="12.1% HITS"
          badgeSub="Across 91 tests in 23 categories, only 11 produced reliable decoy lifts."
          playbackRate={0.86}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep40/menu_stamp_cutout.png"
            label="11 OF 91 TESTS"
            sublabel="87.9% null or noise with photos!"
            position="top-right"
            stickerSize={158}
            startFrame={-6}
            durationFrames={B3_S0_DUR + 16}
            seed={4066}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_S0_DUR} durationInFrames={B3_S1_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4067}>
              <SafeKicker label="YANG & LYNN (JMR 2014) · 91 REPLICATIONS ACROSS 23 CONSUMER CLASSES" tone="red" />
              <MarkerDonutChart
                title="ONLY *12.1%* OF 91 REPLICATIONS SHOWED RELIABLE LIFTS"
                subtitle="Sybil Yang & Michael Lynn (JMR 2014): 80 of 91 replications returned null or noise once images or verbal copy appeared"
                slices={[
                  { label: "Reliable Decoy Gains (11 of 91 Trials)", value: 12.1, displayValue: "12.1% (11/91)", isRed: true },
                  { label: "Null or Noise Outcomes (80 of 91 Trials)", value: 87.9, displayValue: "87.9% (80/91)" },
                ]}
                centerLabel="12.1%"
                centerSub="11 OF 91"
                surface="ink"
                x={120}
                y={170}
                width={1680}
                height={595}
                startFrame={-24}
                seed={4067}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep40/print_bundle_cutout.png"
                items={[
                  { label: "REPLICATION POOL", value: "91 TESTS · 23 CLASSES" },
                  { label: "RELIABLE DECOY GAINS", value: "11 OF 91 (12.1%)", accent: true },
                  { label: "NULL OR NOISE", value: "80 OF 91 (87.9%)", accent: true },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + B3_S0_DUR + B3_S1_DUR} durationInFrames={B3_S2_DUR}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4068}>
            <SafeKicker label="THE SKEPTICS' BLIND SPOT · WHAT DIVIDED FAILURE FROM PROFIT?" tone="red" />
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
                tag="YANG & LYNN (2014)"
                sub="Chance-level with photos!"
                accent="red"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  11 / 91
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderLeft: `10px solid ${NBE_COLORS.red}`,
                  padding: "30px 36px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 14,
                  boxShadow: "0 18px 36px rgba(17,17,17,0.14)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                  SKEPTICS MISSED A CRUCIAL CLUE
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12 }}>
                  Critics argued decoy pricing barely survived outside classroom worksheets — yet missed the medium divide.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                  Huber, Payne, and Puto pointed straight to the boundary separating sensory failure from digital profit.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep40/popcorn_tub_cutout.png"
              tag="HUBER, PAYNE & PUTO (JMR 2014, PP. 520–525)"
              caption="Decoys fail when buyers taste or touch directly — and snap right back shut whenever screens strip goods to numbers."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep40/menu_stamp_cutout.png"
              items={[
                { label: "WITH PHOTOS / COPY", value: "87.9% NULL OR NOISE" },
                { label: "WITH COLD SPECS", value: "ASYMMETRY SNAPS SHUT", accent: true },
                { label: "2020 FIELD PROOF", value: "ONLINE DIAMOND 4C GRIDS →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_numeric_grid_reconciliation (1428..2084, 656f) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <SplitFootageDesk
          src="media/ep40/broll/broll_04.mp4"
          mode="fullbleed"
          kicker="SENSORY OVERRIDE · SIP COFFEE OR FEEL WOOL FABRIC"
          badgeText="SENSES WIN"
          badgeSub="Direct taste and touch override menu geometry — until screens flatten specs."
          playbackRate={0.88}
          brightness={1.05}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep40/popcorn_tub_cutout.png"
            label="BOUNDARY RULE"
            sublabel="Senses beat menus; numbers restore traps!"
            position="top-right"
            stickerSize={158}
            startFrame={-6}
            durationFrames={B4_S0_DUR + 16}
            seed={4069}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_S0_DUR} durationInFrames={B4_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4070}>
              <SafeKicker label="THE RECONCILIATION BOUNDARY · HUBER ET AL. (2014) & WU-COSGUNER (2020)" tone="red" />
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
                      PHYSICAL SENSORY INSPECTION
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 62, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 10 }}>
                      TASTE &amp; TOUCH OVERRIDE
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.34, marginTop: 14 }}>
                      Sip roast coffee, feel wool fabric, or test a loyal brand in person and your own sensory preferences ignore decoy framing.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 12 }}>
                    OUTCOME: 0 OF 27 SENSORY WINS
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
                      COLD NUMERIC SPEC TABLES
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 62, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 0.98, marginTop: 10 }}>
                      TRAP SNAPS SHUT (+14.3%)
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.34, marginTop: 14 }}>
                      Flatten a purchase into columns of carats, clarity, ounces, or gigabytes and visible decoy pairs drive sharp profit gains.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, borderTop: "2px dashed rgba(215,38,30,0.32)", paddingTop: 12 }}>
                    OUTCOME: +14.3% DIAMOND GROSS PROFIT
                  </div>
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/ep40/menu_stamp_cutout.png"
                tag="THE MEDIUM IS THE MECHANISM"
                caption="E-commerce spec tables recreate the exact clean numeric grids where decoys worked 4 out of 5 times."
                left={88}
                bottom={246}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/ep40/print_bundle_cutout.png"
                items={[
                  { label: "ROAST COFFEE / WOOL", value: "SENSES DEFEAT MENU TRICKS" },
                  { label: "COLD SPEC COLUMNS", value: "NUMBERS RESTORE DOMINANCE", accent: true },
                  { label: "REAL RETAIL TEST", value: "WU & COSGUNER (2020)", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + B4_S0_DUR + B4_S1_DUR} durationInFrames={B4_S2_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4071}>
              <SafeKicker label="WU & COSGUNER (MARKETING SCIENCE 2020) · ONLINE DIAMOND 4C GRIDS" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 170 }}>
                <EditorialBarChart
                  title="ONLINE DIAMOND DECOYS BOOSTED GROSS PROFIT *+14.3%*"
                  subtitle="Chunhua Wu & Koray Cosguner (Marketing Science 2020): Visible decoy pairs on 4C numeric grids accelerated target sales"
                  rows={[
                    { label: "Decoy-Dominant Pairs Detected in Listings", value: 18, displayValue: "11%–25%" },
                    { label: "Retailer Gross Profit Lift (Counterfactual)", value: 14.3, displayValue: "+14.3% GP", isRed: true, note: "Marketing Sci. '20" },
                    { label: "Dominant Diamond Sale Hazard Multiplier", value: 32, displayValue: "1.8×–3.2×", isRed: true, note: "faster sale rate" },
                  ]}
                  maxValue={36}
                  surface="ink"
                  width={1744}
                  height={585}
                  startFrame={-24}
                  seed={4071}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep40/menu_stamp_cutout.png"
                items={[
                  { label: "4C SPEC TABLE", value: "CARAT · CUT · COLOR · CLARITY" },
                  { label: "SALE HAZARD", value: "1.8×–3.2× FASTER TURNOVER", accent: true },
                  { label: "GROSS PROFIT LIFT", value: "+14.3% RETAILER GAIN", accent: true },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + B4_S0_DUR + B4_S1_DUR + B4_S2_DUR} durationInFrames={B4_S3_DUR}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4072}>
            <SafeKicker label="CHAPTER 06 PAYOFF · WHY MODERN CHECKOUTS LOOK LIKE SPREADSHEETS" tone="ink" />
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
                tag="ONLINE 4C DIAMOND PROFIT"
                sub="Wu & Cosguner (2020)!"
                accent="ink"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  +14.3%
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
                  COLD NUMERIC SPECS RE-ARM THE TRAP
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12 }}>
                  Flatten any purchase back into bare columns of numbers, and asymmetric dominance snaps right back shut.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                  That boundary explains why smartphones, cloud software, and checkout screens strip every decision down to specs.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep40/popcorn_tub_cutout.png"
              tag="NEXT: APPLE, SAAS & THE THUMB-COVER DEFENSE"
              caption="How digital sellers engineer $100 step ladders — and the one-second thumb test that breaks any decoy sign."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep40/print_bundle_cutout.png"
              items={[
                { label: "SENSORY TRIALS", value: "0 / 27 (FREDERICK ET AL.)" },
                { label: "ONLINE 4C GRIDS", value: "+14.3% GROSS PROFIT LIFT", accent: true },
                { label: "CHAPTER 07", value: "DIGITAL LADDERS & DEFENSE →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
