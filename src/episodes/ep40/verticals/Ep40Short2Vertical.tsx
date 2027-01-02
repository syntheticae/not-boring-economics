import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import {
  CutoutSpecimenStrip,
  MotionHold,
  SourceBadge,
  VerticalEvidenceStrip,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
  VerticalStatCard,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { AsymmetricDecoyMenuBoard } from "../../../components/nbe/AsymmetricDecoyMenuBoard";
import { buildVerticalBlooms, buildVerticalSfx, getEp40Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp40Vertical("short2");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..100 (100f)
const B2 = getVBeat(CLIP, "b02_two_option_base"); // 100..463 (363f)
const B3 = getVBeat(CLIP, "b03_decoy_flip"); // 463..865 (402f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 865..1077 (212f)

// Beat 1 (100f): Hook — "How does a trap make you pay $125 without selling?"
const B1_S0_DUR = B1.durationFrames; // 100f: 0..100 (broll_13 hands fanning US $100 bills + print_bundle_cutout)

// Beat 2 (363f): Two-Option Base — MIT Sloan MBA classroom test ($59 Web 68% vs $125 Print+Web 32% = $8,012)
const B2_S0_DUR = 91; // 100..191 (ink VerticalForensicSlab MIT Sloan MBA setup)
const B2_S1_DUR = 88; // 191..279 (broll_08 sunlit window reading magazine + print_bundle_cutout)
const B2_S2_DUR = 94; // 279..373 (cream ThermalReceipt 2-Option Baseline Menu $59 vs $125)
const B2_S3_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR - B2_S2_DUR; // 90f: 373..463 (broll_11 laptop typing + BrollFloatingStatChartNBE 68% vs 32%)

// Beat 3 (402f): Decoy Flip — Added $125 Print-Only (0% sold) flips Bundle 32% → 84% (+42.8% revenue lift)
const B3_S0_DUR = 74; // 463..537 (ink SplitFlapCounterNBE $125 Print Decoy / 0 of 100 buyers)
const B3_S1_DUR = 82; // 537..619 (broll_09 sunlit library shelves + menu_stamp_cutout)
const B3_S2_DUR = 100; // 619..719 (cream HERO native unscaled AsymmetricDecoyMenuBoard width={760} compact="vertical" at top: 368)
const B3_S3_DUR = 80; // 719..799 (broll_12 white keyboard close-up + BrollFloatingStatChartNBE 84% / 16% / 0%)
const B3_S4_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR - B3_S2_DUR - B3_S3_DUR; // 66f: 799..865 (cream MarkerSplitBar 84% Bundle vs 16% Web)

// Beat 4 (212f): Loop Turn — Revenue lift EditorialBarChart + VerticalStatCard +42.8% + settled crimson payoff slab
const B4_S0_DUR = 72; // 865..937 (ink EditorialBarChart $11,444 vs $8,012 vs +$3,432)
const B4_S1_DUR = 68; // 937..1005 (cream VerticalStatCard +42.8% circled)
const B4_S2_DUR = B4.durationFrames - B4_S0_DUR - B4_S1_DUR; // 72f: 1005..1077 (crimson settled 0 SOLD → +42.8% REV slab)

/**
 * Strictly disjoint Short 2 B-roll pool (ONLY broll_08, broll_09, broll_11, broll_12, broll_13; 1 mount each, zero overlap with Short 1):
 * B1_S0(100, broll_13) + B2_S1(88, broll_08) + B2_S3(90, broll_11) + B3_S1(82, broll_09) + B3_S3(80, broll_12)
 * = 440f (40.9% of 1077f).
 */
export const brollDurationFrames = 440;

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

export const Ep40Short2Vertical: React.FC = () => {
  const b2S1Start = B2.startFrame + B2_S0_DUR;
  const b2S2Start = b2S1Start + B2_S1_DUR;
  const b2S3Start = b2S2Start + B2_S2_DUR;

  const b3S1Start = B3.startFrame + B3_S0_DUR;
  const b3S2Start = b3S1Start + B3_S1_DUR;
  const b3S3Start = b3S2Start + B3_S2_DUR;
  const b3S4Start = b3S3Start + B3_S3_DUR;

  const b4S1Start = B4.startFrame + B4_S0_DUR;
  const b4S2Start = b4S1Start + B4_S1_DUR;

  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b2S2Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 18 },
    { frame: b2S3Start + 2, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 8, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 16 },
    { frame: b3S2Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: b3S4Start + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 16 },
    { frame: b4S1Start + 2, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b4S2Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 440, endFrame: 456, fadeFrames: 4 },
          { startFrame: 849, endFrame: 863, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..100) */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep40/broll/broll_13.mp4"
          kicker="ARIELY 2008 · MIT SLOAN TEST"
          headline="0 SOLD · $125 PAID"
          markerSub="How a zero-sale tier lifts revenue 42.8%."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B1_S0_DUR}
          brightness={1.05}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep40/print_bundle_cutout.png"
            label="ZERO-SALE DECOY TRAP"
            sublabel="0 buyers → +42.8% revenue!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B1_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 2: b02_two_option_base (100..463) */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <VerticalForensicSlab
          revealStartFrame={-14}
          surface="ink"
          eyebrow="MIT SLOAN MBA CLASSROOM TEST"
          title="100 MBAs · 2 PLANS"
          sub="Ariely first tested a clean 2-option menu!"
          sourceRight="ARIELY (2008)"
          rows={[
            { label: "Cohort Size (Per Menu)", value: "N = 100 MBAs" },
            { label: "Plan A: Web Access Only", value: "$59 / YEAR" },
            { label: "Plan B: Print + Web Bundle", value: "$125 / YEAR", accent: true },
          ]}
          footer="DAN ARIELY (2008) · MIT SLOAN MBA CLASSROOM EXPERIMENT"
          bottomCallout={{
            label: "WITHOUT A DECOY",
            note: "Buyers weigh $59 Web directly against the $125 Print + Web jump",
            metric: "$59 VS $125",
          }}
        >
          <SafeEvidenceStrip badge="ARIELY MIT SLOAN 2-OPTION TEST" sourceRight="ARIELY 2008 · N=100" />
        </VerticalForensicSlab>
      </Sequence>

      <Sequence from={b2S1Start} durationInFrames={B2_S1_DUR}>
        <VerticalFullBleedBroll
          src="media/ep40/broll/broll_08.mp4"
          kicker="MAGAZINE PLAN EXPERIMENT"
          headline="$59 VS. $125"
          markerSub="Web-only versus full print + web."
          startFrom={0}
          objectPosition="36% center"
          durationFrames={B2_S1_DUR}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep40/print_bundle_cutout.png"
            label="PRINT + WEB AT $125"
            sublabel="Looked pricey beside $59!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B2_S1_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S2Start} durationInFrames={B2_S2_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="2-OPTION BASELINE: 68% STAY FRUGAL" sourceRight="ARIELY MIT SLOAN TEST" />
            <ThermalReceipt
              header="COHORT A: 2-OPTION MENU"
              subHeader="100 MIT SLOAN MBAs · NO DECOY TIER"
              items={[
                {
                  label: "WEB ACCESS ONLY",
                  price: "$59",
                  sublabel: "68 of 100 students chose frugal digital access",
                },
                {
                  label: "PRINT + WEB BUNDLE",
                  price: "$125",
                  sublabel: "32 of 100 students upgraded to full bundle",
                },
                {
                  label: "BASELINE REVENUE",
                  price: "$8,012",
                  sublabel: "(68 × $59) + (32 × $125) across 100 students",
                },
              ]}
              footer="WITHOUT AN ANCHOR, 68% REJECTED THE $125 TOP TIER"
              highlightIndex={0}
              highlightStartFrame={-4}
              circleIndex={2}
              circleStartFrame={6}
              printStartFrame={-18}
              framesPerLine={3}
              x={SAFE_9X16.left + 48}
              y={372}
              width={720}
              rotationDeg={-1.1}
              showBarcode
            />
            <CutoutSpecimenStrip
              src="media/ep40/print_bundle_cutout.png"
              tag="TRADEOFF FRICTION"
              caption="Comparing $59 digital access against $125 paper delivery kept 68% of students on the cheap tier."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="ARIELY 2008"
              text="MIT Sloan MBA Classroom Test (n=100) · Baseline $8,012"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b2S3Start} durationInFrames={B2_S3_DUR}>
        <VerticalFullBleedBroll
          src="media/ep40/broll/broll_11.mp4"
          kicker="2-OPTION RESULT · N=100 MBAs"
          headline="68% STAYED CHEAP"
          markerSub="Most students stuck with $59 web access."
          startFrom={0}
          objectPosition="48% center"
          durationFrames={B2_S3_DUR}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="2-OPTION SHARE (NO DECOY)"
            unitLabel="MIT SLOAN"
            bars={[
              { label: "Web Only ($59)", value: 68, displayValue: "68%", isRed: true },
              { label: "Print + Web ($125)", value: 32, displayValue: "32%" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B2_S3_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 3: b03_decoy_flip (463..865) */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="INSERTING THE $125 PRINT DECOY" sourceRight="ARIELY 2008 · MIT SLOAN" />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 38,
              top: 394,
              display: "flex",
              flexDirection: "column",
              gap: 34,
            }}
          >
            <SplitFlapCounterNBE
              label="ADDED TIER 2: PRINT-ONLY DECOY"
              fromValue="NO TIER 2"
              toValue="$125 PRINT"
              flipFrame={6}
              flipDuration={10}
              tone="ink"
              width={740}
              fontSize={72}
            />
            <SplitFlapCounterNBE
              label="STUDENTS BUYING PRINT ALONE"
              fromValue="100 TESTED"
              toValue="0 BOUGHT"
              flipFrame={14}
              flipDuration={10}
              tone="red"
              width={740}
              fontSize={72}
            />
          </div>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 856,
              width: SAFE_9X16.width - 16,
              backgroundColor: "#14161C",
              border: "2.5px solid rgba(250,250,247,0.3)",
              borderLeft: "8px solid #FF625B",
              padding: "16px 22px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: 1.4,
                color: "#FF625B",
              }}
            >
              ASYMMETRIC DOMINANCE · HUBER, PAYNE &amp; PUTO (1982)
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.body,
                fontSize: 20,
                fontWeight: 600,
                color: "#FAFAF7",
                marginTop: 8,
                lineHeight: 1.3,
              }}
            >
              Print-only at $125 is strictly dominated by Print + Web at $125 — making web access feel free.
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/ep40/menu_stamp_cutout.png"
            tag="REGULARITY VIOLATION"
            caption="Luce (1959): adding a new option should never raise an existing option's choice share."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="HUBER 1982"
            text="Regularity Broken in 18 of 24 Tests (JCR 1982 · N=153)"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b3S1Start} durationInFrames={B3_S1_DUR}>
        <VerticalFullBleedBroll
          src="media/ep40/broll/broll_09.mp4"
          kicker="ZERO-SALE ANCHOR EFFECT"
          headline="0% BOUGHT PRINT"
          markerSub="Yet the bundle suddenly looked free."
          startFrom={0}
          objectPosition="54% center"
          durationFrames={B3_S1_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep40/menu_stamp_cutout.png"
            label="0 OF 100 PICKED PRINT"
            sublabel="Inferior decoy reframed value!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B3_S1_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Sub 2: HERO Native Unscaled AsymmetricDecoyMenuBoard width={760} compact="vertical" at top: 368 */}
      <Sequence from={b3S2Start} durationInFrames={B3_S2_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="EP40 ASYMMETRIC DECOY BOARD" sourceRight="ARIELY 2008 · HUBER '82" />
            <MotionHold seed={406}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 28,
                  top: 368,
                  width: 760,
                }}
              >
                <AsymmetricDecoyMenuBoard
                  width={760}
                  compact="vertical"
                  startFrame={-20}
                  stampFrame={8}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b3S3Start} durationInFrames={B3_S3_DUR}>
        <VerticalFullBleedBroll
          src="media/ep40/broll/broll_12.mp4"
          kicker="3-OPTION CLASSROOM FLIP"
          headline="84% TOP TIER"
          markerSub="Bundle share surged +52 points."
          startFrom={0}
          objectPosition="55% center"
          durationFrames={B3_S3_DUR}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="3-OPTION SHARE (+ DECOY)"
            unitLabel="N=100 MBAs"
            bars={[
              { label: "Print + Web ($125)", value: 84, displayValue: "84%", isRed: true },
              { label: "Web Only ($59)", value: 16, displayValue: "16%" },
              { label: "Print Decoy ($125)", value: 0, displayValue: "0%" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B3_S3_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b3S4Start} durationInFrames={B3_S4_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="BUNDLE FLIPS 32% → 84% (+52 PP)" sourceRight="ARIELY MIT SLOAN TEST" />
            <MarkerSplitBar
              title="3-OPTION *CHOICE SHARE*"
              subtitle="100 MIT Sloan MBAs after adding 0-sale $125 Print decoy"
              segments={[
                { label: "PRINT + WEB ($125)", value: 84, displayValue: "84%", isRed: true },
                { label: "WEB ($59)", value: 16, displayValue: "16%" },
              ]}
              surface="cream"
              x={SAFE_9X16.left + 8}
              y={376}
              width={SAFE_9X16.width - 16}
              height={356}
              startFrame={-10}
              seed={407}
            />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 762,
                width: SAFE_9X16.width - 16,
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: "18px 22px",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: 1.5,
                  color: NBE_COLORS.red,
                }}
              >
                COHORT REVENUE COMPARISON · PER 100 MIT MBAs
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginTop: 10,
                  borderBottom: "1.5px dashed rgba(17,17,17,0.22)",
                  paddingBottom: 8,
                }}
              >
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: NBE_COLORS.ink }}>
                  3-Option Revenue (16 Web + 84 Bundle)
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_COLORS.red,
                  }}
                >
                  $11,444
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: NBE_COLORS.ink }}>
                  2-Option Baseline (68 Web + 32 Bundle)
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: NBE_COLORS.ink }}>
                  $8,012
                </span>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep40/print_bundle_cutout.png"
              tag="+$3,432 REVENUE JUMP"
              caption="Zero students bought Print alone, yet adding it raised cohort revenue by $3,432 (+42.8%)."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="MIT SLOAN TEST"
              text="Ariely (2008 · n=100/group) · Kivetz (JMR 2004: 43% → 72%)"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 4: b04_loop_turn (865..1077) */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="$8,012 → $11,444 PER 100 MBAs" sourceRight="ARIELY 2008 · MIT SLOAN" />
          <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
            <EditorialBarChart
              title="REVENUE PER *100 MBAs*"
              subtitle="MIT Sloan classroom test before vs. after 0-sale decoy"
              rows={[
                { label: "3-OPT MENU", value: 11444, displayValue: "$11,444", isRed: true, note: "84% pick $125" },
                { label: "2-OPT BASE", value: 8012, displayValue: "$8,012", note: "68% pick $59" },
                { label: "NET LIFT", value: 3432, displayValue: "+$3,432", isRed: true, note: "+42.8% gain" },
              ]}
              maxValue={12500}
              surface="ink"
              framed={false}
              width={SAFE_9X16.width - 12}
              height={510}
              startFrame={-12}
              rowStaggerFrames={4}
              barDurationFrames={12}
              seed={408}
            />
          </div>
          <CutoutSpecimenStrip
            src="media/ep40/print_bundle_cutout.png"
            tag="NUMERIC GRID POWER"
            caption="Frederick et al. (JMR 2014): decoys fire hardest on bare price-and-spec ladders."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="JMR 2014 · 2020"
            text="Frederick, Lee & Baskin (2014) · Wu & Cosguner (+14.3% GP)"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b4S1Start} durationInFrames={B4_S1_DUR}>
        <VerticalStatCard
          kicker="ZERO-SALE DECOY REVENUE LIFT"
          bigNumber="+42.8%"
          unitLabel="HIGHER REVENUE FROM AN OPTION NOBODY BOUGHT"
          subNote="+$3,432 per 100 MIT Sloan MBAs!"
          top={410}
          tickerText="MIT SLOAN CLASSROOM TEST · ASYMMETRIC DOMINANCE · "
          durationFrames={B4_S1_DUR}
        >
          <SafeEvidenceStrip badge="0 COPIES SOLD → +42.8% REVENUE" sourceRight="ARIELY 2008 · MIT SLOAN" />
          <CutoutSpecimenStrip
            src="media/ep40/menu_stamp_cutout.png"
            tag="CONTEXT RESHAPES FAIRNESS"
            caption="Cover the decoy tier on any 3-column grid to test whether you still want the top bundle."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="ARIELY 2008"
            text="32% → 84% Top-Tier Share (+52 pp) · $8,012 → $11,444"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </VerticalStatCard>
      </Sequence>

      <Sequence from={b4S2Start} durationInFrames={B4_S2_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-14}
            surface="crimson"
            eyebrow="ASYMMETRIC DOMINANCE · AUDIT"
            title="0 SOLD → +42.8% LIFT"
            sub="A zero-sale decoy flipped 84% into the top tier!"
            sourceRight="ARIELY 2008 · HUBER '82"
            rows={[
              { label: "Print-Only Decoy ($125)", value: "0% SOLD (0/100)" },
              { label: "Print + Web Bundle ($125)", value: "32% → 84% (+52 pp)", accent: true },
              { label: "Cohort Revenue (Per 100)", value: "$8,012 → $11,444", accent: true },
            ]}
            footer="ARIELY MIT SLOAN MBA TEST (N=100) · HUBER, PAYNE & PUTO (JCR 1982)"
            bottomCallout={{
              label: "THE DECOY FLIP",
              note: "Zero buyers picked Print alone — yet revenue jumped +$3,432",
              metric: "+42.8%",
            }}
          >
            <SafeEvidenceStrip badge="0-SALE DECOY → +42.8% REVENUE" sourceRight="ARIELY 2008 · MIT SLOAN" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
