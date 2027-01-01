import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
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
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp39Chapter,
} from "./chapterHelpers";

const CH03 = getEp39Chapter("ch03");
const B1 = getBeat(CH03, "b01_taxpayer_shift_intro"); // 0..608 (608f)
const B2 = getBeat(CH03, "b02_revenue_flip_ledger"); // 608..1141 (533f)
const B3 = getBeat(CH03, "b03_recession_ratchet"); // 1141..1837 (696f)
const B4 = getBeat(CH03, "b04_open_loop_two"); // 1837..2505 (668f)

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

const S1 = makeSlices(B1.durationFrames, [152, 152, 152, 152]); // sum = 608f
const S2 = makeSlices(B2.durationFrames, [145, 128, 115, 145]); // sum = 533f
const S3 = makeSlices(B3.durationFrames, [145, 145, 130, 140, 136]); // sum = 696f
const S4 = makeSlices(B4.durationFrames, [152, 132, 132, 126, 126]); // sum = 668f

/**
 * Strictly disjoint B-roll clips for Ch03 (1 mount each, 5 clips):
 * S1[0](152, broll_11) + S2[0](145, broll_12) + S2[3](145, broll_13)
 * + S3[1](145, broll_14) + S4[0](152, broll_15) = 739f (29.50% of 2505f).
 */
export const brollDurationFrames = 739;

export const Ep39Ch03: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 8, src: "audio/sfx/metal_clank.wav", volume: 0.17, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + S2[2].startFrame + 6, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 6, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[4].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[4].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_taxpayer_shift_intro (0..608) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_11.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="SHEEO SHEF FY 2025 REPORT · PUBLIC HIGHER-ED FINANCE"
          badgeText="FY 1980: 20.9% STUDENT"
          badgeSub="State taxpayers once covered 79.1% of public college bills."
          brightness={1.05}
        >
          <BrollFloatingStatChartNBE
            title="PUBLIC STUDENT REVENUE SHARE"
            unitLabel="SHEEO FY 2025"
            bars={[
              { label: "FY 1980 All Public", value: 20.9, displayValue: "20.9%" },
              { label: "FY 2025 All Public", value: 38.4, displayValue: "38.4%" },
              { label: "FY 2025 Public 4-Yr", value: 48.8, displayValue: "48.8%", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={152}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3941}>
              <SafeKicker label="THE TAXPAYER HANDOFF · SHEEO STATE HIGHER EDUCATION FINANCE" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 174 }}>
                <StagedMarkerLineChart
                  title="STUDENT SHARE JUMPED FROM *20.9%* TO *48.8%* AT PUBLIC 4-YRS"
                  subtitle="Net tuition share of public higher-education educational revenue (SHEEO SHEF FY 2025)"
                  surface="cream"
                  width={1744}
                  height={580}
                  maxValue={60}
                  calloutText="ALL PUBLIC: 20.9% → 38.4% (+17.5 pp) · PUBLIC 4-YR: 48.8%"
                  calloutFrame={-4}
                  seed={3941}
                  series={[
                    {
                      name: "Public 4-Year Student Share (%)",
                      isRed: true,
                      revealStartFrame: -18,
                      revealDurationFrames: 18,
                      points: [
                        { label: "FY 1980 Baseline", value: 20.9, displayValue: "20.9%" },
                        { label: "FY 2025 Public 4-Yr", value: 48.8, displayValue: "48.8%" },
                      ],
                    },
                    {
                      name: "All Public Higher-Ed Student Share (%)",
                      isRed: false,
                      revealStartFrame: -18,
                      revealDurationFrames: 18,
                      points: [
                        { label: "FY 1980 Baseline", value: 20.9, displayValue: "20.9%" },
                        { label: "FY 2025 All Public", value: 38.4, displayValue: "38.4%" },
                      ],
                    },
                  ]}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/marble_bank_cutout.png"
                items={[
                  { label: "FY 1980 STUDENT SHARE", value: "20.9% (79.1% STATE)" },
                  { label: "FY 2025 ALL PUBLIC", value: "38.4% (+17.5 PP)" },
                  { label: "FY 2025 PUBLIC 4-YR", value: "48.8% STUDENT SHARE", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3942}>
            <SafeKicker label="PRIMARY STATE FINANCE RECORD · SHEEO SHEF FY 2025" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="STATE HIGHER EDUCATION EXECUTIVE OFFICERS · SHEF FY 2025 REPORT"
              filingMeta="PUBLIC HIGHER-EDUCATION EDUCATIONAL REVENUE · NET TUITION VS. STATE APPROPRIATIONS"
              excerptLines={[
                {
                  text: "In fiscal 1980, student net tuition supplied just 20.9% of public educational revenue while state appropriations covered nearly all remaining operating expenses.",
                  highlightPhrase: "student net tuition supplied just 20.9% of public educational revenue",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "By FY 2025, student share reached 38.4% across all public institutions and 48.8% at public four-year universities — crossing > 50% in 18 states as real HECA$ net tuition per FTE rose +165.7%.",
                  highlightPhrase: "48.8% at public four-year universities — crossing > 50% in 18 states",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Taxpayers stepped back — families filled the gap!"
              x={140}
              y={174}
              width={1640}
              startFrame={-12}
            />
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="1980 TAXPAYER CUSHION"
              caption="Before you ever walked onto a public quad in 1980, state legislatures had already paid 79.1% of the educational bill."
              left={88}
              bottom={236}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/office_stamp_cutout.png"
              tag="REAL NET TUITION MORE THAN DOUBLED"
              caption="Inflation-adjusted net tuition revenue per FTE student climbed +165.7% in real HECA dollars between FY 1980 and FY 2025."
              right={88}
              bottom={236}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              items={[
                { label: "ALL PUBLIC NET / FTE", value: "$7,459 (FY 2025)" },
                { label: "4-YR NET / FTE", value: "$10,505 (FY 2025)", accent: true },
                { label: "REAL HECA$ CHANGE", value: "+165.7% SINCE FY80", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3943}>
            <SafeKicker label="THE LONG-RUN REVENUE TILT · EVERY METRIC SHIFTED TOWARD FAMILIES" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 214,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 36,
              }}
            >
              <SplitFlapCounterNBE
                label="ALL PUBLIC STUDENT SHARE"
                fromValue="20.9%"
                toValue="38.4%"
                flipFrame={8}
                flipDuration={10}
                tone="ink"
                width={548}
                fontSize={88}
              />
              <SplitFlapCounterNBE
                label="PUBLIC 4-YR STUDENT SHARE"
                fromValue="20.9%"
                toValue="48.8%"
                flipFrame={16}
                flipDuration={10}
                tone="red"
                width={548}
                fontSize={88}
              />
              <SplitFlapCounterNBE
                label="REAL NET TUITION / FTE"
                fromValue="1.00×"
                toValue="+165.7%"
                flipFrame={24}
                flipDuration={10}
                tone="paper"
                width={548}
                fontSize={88}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="NET TUITION PER FTE HIT $10,505"
              caption="At public four-year universities, net tuition collected per full-time equivalent student reached $10,505 in FY 2025."
              left={88}
              bottom={246}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep39/graduation_cap_cutout.png"
              tag="NEARLY HALF OF 4-YR OPERATING REVENUE"
              caption="What started as a 20.9% student co-pay grew into nearly half of public four-year educational budgets nationwide."
              right={88}
              bottom={246}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "FY 1980 CO-PAY", value: "20.9% STUDENT SHARE" },
                { label: "FY 2025 4-YR SHARE", value: "48.8% STUDENT SHARE", accent: true },
                { label: "MAJORITY-STUDENT STATES", value: "18 STATES > 50%", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_revenue_flip_ledger (608..1141) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep39/broll/broll_12.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="split"
            side="left"
            kicker="THE FUNDING FLIP · FAMILIES PICKED UP THE TAB"
            markerNote="18 states now > 50% student-funded!"
            brightness={1.06}
          >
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
                  SHEEO SHEF FY 2025 · REVENUE SPLIT AUDIT
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                  FAMILIES NOW CARRY NEARLY HALF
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
                    ALL PUBLIC INSTITUTIONS (FY 2025)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                    38.4% STUDENT ($7,459 NET / FTE)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                    Up +17.5 percentage points since fiscal 1980 across all public systems.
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
                    PUBLIC 4-YEAR UNIVERSITIES (FY 2025)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                    48.8% STUDENT ($10,505 NET / FTE)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                    Across 18 states, student tuition supplies &gt; 50% of public educational revenue.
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
                  src={staticFile("media/ep39/desk_calculator_cutout.png")}
                  style={{ width: 92, height: 70, objectFit: "contain", flexShrink: 0 }}
                />
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                    REAL NET TUITION PER FTE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                    Up +165.7% in constant HECA dollars since FY 1980.
                  </div>
                </div>
              </div>
            </div>
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3944}>
            <SafeKicker label="THE REVENUE FLIP LEDGER · FY 1980 VS. FY 2025 PUBLIC 4-YEAR SPLIT" tone="red" />
            <MarkerSplitBar
              title="FY 1980 BASELINE: *79.1%* STATE TAXPAYERS · *20.9%* STUDENTS"
              subtitle="Public higher-education educational revenue split before four decades of state disinvestment (SHEEO)"
              x={88}
              y={170}
              width={1744}
              height={320}
              surface="cream"
              startFrame={-12}
              seed={3944}
              segments={[
                { label: "State Appropriations (79.1%)", value: 79.1, displayValue: "79.1% STATE" },
                { label: "Student Net Tuition (20.9%)", value: 20.9, displayValue: "20.9%", isRed: true },
              ]}
            />
            {/* Mid-lower comparative FY 2025 4-Yr bar card */}
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 244,
                backgroundColor: NBE_COLORS.ink,
                border: `3.5px solid ${NBE_COLORS.red}`,
                borderTop: `8px solid ${NBE_COLORS.red}`,
                padding: "20px 28px",
                color: "#FAFAF7",
                boxShadow: "0 16px 34px rgba(17,17,17,0.22)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                  FY 2025 PUBLIC 4-YEAR SPLIT (SHEEO SHEF) · STUDENTS NEARLY MATCH TAXPAYERS
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>
                  +27.9 PP JUMP AT 4-YR CAMPUSES
                </div>
              </div>
              <div style={{ display: "flex", height: 64, width: "100%", border: "2.5px solid rgba(250,250,247,0.34)", overflow: "hidden" }}>
                <div
                  style={{
                    width: "51.2%",
                    backgroundColor: "rgba(250,250,247,0.16)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 24,
                    fontWeight: 800,
                    color: "#FFFFFF",
                  }}
                >
                  51.2% STATE APPROPRIATIONS
                </div>
                <div
                  style={{
                    width: "48.8%",
                    backgroundColor: NBE_COLORS.red,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 26,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  48.8% STUDENT NET TUITION
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              items={[
                { label: "FY 1980 SPLIT", value: "79.1% STATE / 20.9% STUDENT" },
                { label: "FY 2025 4-YR SPLIT", value: "51.2% STATE / 48.8% STUDENT", accent: true },
                { label: "ALL PUBLIC FY 2025", value: "61.6% STATE / 38.4% STUDENT" },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3945}>
            <SafeKicker label="THE 18-STATE TIPPING POINT · STUDENTS SUPPLY > 50% OF REVENUE" tone="red" />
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
              <HeroMetricCard tag="> 50% STUDENT SHARE" sub="Tuition exceeds state aid!" accent="red" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={10}>
                  18 STATES
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="4-YR NET / FTE" sub="Collected per student!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  $10,505
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="REAL HECA$ JUMP" sub="More than doubled!" accent="light" width={510} startFrame={-12}>
                +165.7%
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="TUITION BECAME THE PRIMARY ENGINE"
              caption="In 18 U.S. states, public colleges now pull more than half of their educational revenue directly from families."
              left={88}
              bottom={246}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep39/diploma_scroll_cutout.png"
              tag="WHY DID LEGISLATURES STEP BACK?"
              caption="To understand why appropriations fell and never fully returned, look at where higher ed sits in state budgets."
              right={88}
              bottom={246}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "ALL PUBLIC NET / FTE", value: "$7,459 (FY 2025)" },
                { label: "4-YR NET / FTE", value: "$10,505 (FY 2025)", accent: true },
                { label: "MAJORITY TUITION", value: "18 STATES > 50%", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_13.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="SHEEO FY 2025 · REAL NET TUITION PER FTE MORE THAN DOUBLED"
          badgeText="48.8% STUDENT SHARE"
          badgeSub="Real net tuition per FTE rose +165.7% since FY 1980."
          brightness={1.04}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1140}
            y={170}
            width={670}
            height={230}
            label="18 STATES > 50% STUDENT-FUNDED (SHEEO)"
            color={NBE_COLORS.red}
            startFrame={8}
            durationFrames={130}
            seed={3946}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_recession_ratchet (1141..1837) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3947}>
              <SafeKicker label="THE RECESSION RATCHET · HIGHER ED AS THE STATE FISCAL BALANCE WHEEL" tone="red" />
              <MarkerFlowDiagram
                title="HOW *DOWNTURNS* RATCHET PUBLIC *TUITION PERMANENTLY HIGHER*"
                subtitle="Higher education absorbs 8.8% of state budgets — making it the easiest line to cut when tax receipts fall"
                layout="horizontal"
                surface="cream"
                x={88}
                y={174}
                width={1744}
                height={560}
                startFrame={-12}
                seed={3947}
                nodes={[
                  { id: "drop", label: "01 · TAX DROP", sub: "Recession hits states" },
                  { id: "cut", label: "02 · CUT HIGHER ED", sub: "8.8% flexible budget line" },
                  { id: "hike", label: "03 · HIKE TUITION", sub: "Campuses plug funding hole" },
                  { id: "stick", label: "04 · NEVER REVERTS", sub: "24 states still < FY08", isRed: true },
                ]}
                edges={[
                  { from: "drop", to: "cut", label: "Rigid Mandates Protected" },
                  { from: "cut", to: "hike", label: "Campuses Raise Sticker", isRed: true },
                  { from: "hike", to: "stick", label: "Recovery Skips Rollback", isRed: true },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/steel_clamp_cutout.png"
                items={[
                  { label: "STATE BUDGET LINE", value: "8.8% ($149.2B TOTAL)" },
                  { label: "ENROLLMENT BASE", value: "10.8M FTE ($12,082 / FTE)" },
                  { label: "BELOW FY08 REAL", value: "24 STATES IN FY 2025", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_14.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="split"
          side="right"
          kicker="THE FISCAL BALANCE WHEEL · 8.8% OF STATE BUDGETS"
          markerNote="First line cut — tuition stays up!"
          brightness={1.06}
        >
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
                STATE CAPITOL ARITHMETIC · SHEEO FY 2025
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                CAMPUSES ABSORB RECESSION SHOCKS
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
                  TOTAL STATE HIGHER-ED APPROPRIATIONS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                  $149.2B · 8.8% OF STATE BUDGETS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                  Covers 10.8M FTE students ($12,082 per FTE) — unlike Medicaid or K-12, campuses can raise tuition.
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
                  2008 RECESSION SCAR STILL VISIBLE IN FY 2025
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                  24 STATES STILL BELOW FY 2008 REAL
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                  Even 17 years after 2008, nearly half of states fund less per FTE after inflation.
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
                src={staticFile("media/nbe/marble_bank_cutout.png")}
                style={{ width: 92, height: 70, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  ONE-WAY TUITION RATCHET
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Appropriations drop in recessions; tuition rarely drops back.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3948}>
            <SafeKicker label="THE 2008 SCAR · 24 STATES STILL BELOW PRE-GREAT RECESSION FUNDING" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <EditorialBarChart
                title="DEEPEST REAL PER-FTE FUNDING CUTS SINCE *FY 2008*"
                subtitle="Inflation-adjusted state funding per FTE in FY 2025 vs. FY 2008 — 24 states remain below pre-2008 levels (SHEEO)"
                rows={[
                  { label: "Arizona (FY 2008 → FY 2025 Real)", value: 47.4, displayValue: "-47.4%", isRed: true, note: "Deepest per-FTE real decline" },
                  { label: "Louisiana (FY 2008 → FY 2025 Real)", value: 37.1, displayValue: "-37.1%", note: "Still > 37% below pre-2008" },
                  { label: "Iowa (FY 2008 → FY 2025 Real)", value: 29.2, displayValue: "-29.2%", note: "Part of 24 states < FY08 real" },
                ]}
                maxValue={55}
                surface="ink"
                framed={false}
                width={1744}
                height={580}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3948}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_clamp_cutout.png"
              items={[
                { label: "ARIZONA VS. FY08", value: "-47.4% REAL / FTE", accent: true },
                { label: "LOUISIANA / IOWA", value: "-37.1% / -29.2% REAL" },
                { label: "TOTAL STATES < FY08", value: "24 OF 50 STATES", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3949}>
            <SafeKicker label="THE BALANCE-WHEEL MECHANIC · WHY HIGHER ED TAKES THE HIT" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_COLORS.ink}`,
                  padding: "26px 32px",
                  boxShadow: "10px 10px 0px rgba(17,17,17,0.12)",
                  minHeight: 368,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                    RIGID STATE SPENDING MANDATES · ~91.2%
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 74, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>
                    LOCKED IN DOWNTURNS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 12 }}>
                    Medicaid caseloads rise in recessions and K-12 formulas stay protected by statutory funding floors.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.ink }}>
                  BALANCED-BUDGET RULES FORCE CUTS ELSEWHERE
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3.5px solid ${NBE_COLORS.red}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "26px 32px",
                  color: "#FAFAF7",
                  boxShadow: "10px 10px 0px rgba(215,38,30,0.16)",
                  minHeight: 368,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    HIGHER EDUCATION LINE · 8.8% ($149.2B)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 74, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                    HAS ITS OWN REVENUE LEVER
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.9)", lineHeight: 1.32, marginTop: 12 }}>
                    Because campuses can hike tuition to cover budget holes, lawmakers cut appropriations first — and tuition never rolls back.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(250,250,247,0.24)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  KC FED REGRESSION: -0.47 PUBLIC TUITION EFFECT
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/vault_clamp_cutout.png"
              tag="EVERY RECESSION LEAVES A HIGHER FLOOR"
              caption="Tuition hikes enacted during downturns become permanent baselines when tax receipts recover."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/office_stamp_cutout.png"
              tag="10.8M PUBLIC FTE STUDENTS EXPOSED"
              caption="Average state funding stood at $12,082 per FTE in FY 2025 — still trailing FY08 real dollars in 24 states."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "STATE SHARE OF BUDGET", value: "8.8% ($149.2B)" },
                { label: "PUBLIC ENROLLMENT", value: "10.8M FTE STUDENTS" },
                { label: "BELOW FY08 REAL", value: "24 STATES (SHEEO FY25)", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3950}>
            <SafeKicker label="THE RECESSION RATCHET VERDICT · CUTS STICK, TUITION STAYS UP" tone="ink" />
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
              <HeroMetricCard tag="STATE BUDGET LINE" sub="Flexible balance wheel!" accent="light" width={510} startFrame={-12}>
                8.8%
              </HeroMetricCard>
              <HeroMetricCard tag="STATES < FY08 REAL" sub="17 yrs after 2008!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={10}>
                  24 STATES
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="ARIZONA DROP" sub="Real per-FTE vs FY08!" accent="light" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                  -47.4%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="CAMPUSES HUNTED NEW TUITION CASH"
              caption="Facing shrinking state dollars, public flagships turned toward higher-paying out-of-state freshmen."
              left={88}
              bottom={246}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep39/desk_calculator_cutout.png"
              tag="OUT-OF-STATE STICKER: $32,730"
              caption="Nonresident public tuition ($32,730) is nearly triple the in-state public sticker ($12,290 in 2026-27)."
              right={88}
              bottom={246}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              items={[
                { label: "IN-STATE STICKER", value: "$12,290 (2026-27)" },
                { label: "OUT-OF-STATE STICKER", value: "$32,730 (2026-27)", accent: true },
                { label: "IN-STATE FRESHMEN", value: "82% → 76% (2010–24)", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_open_loop_two (1837..2505) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep39/broll/broll_15.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="OUT-OF-STATE RECRUITMENT · COLLEGE BOARD TRENDS 2026"
            badgeText="82% → 76% IN-STATE"
            badgeSub="Public campuses recruited OOS freshmen paying $32,730."
            brightness={1.03}
          >
            <BrollFloatingStatChartNBE
              title="PUBLIC STICKER GAP (2026-27)"
              unitLabel="COLLEGE BOARD"
              bars={[
                { label: "Public In-State Sticker", value: 12290, displayValue: "$12,290" },
                { label: "Public Out-of-State", value: 32730, displayValue: "$32,730", isRed: true },
              ]}
              position="top-right"
              tone="paper"
              startFrame={-6}
              durationFrames={152}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3951}>
            <SafeKicker label="OPEN LOOP #2 · STATE CUTS CANNOT EXPLAIN PRIVATE COLLEGES" tone="ink" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              x={710}
              y={215}
              cutoutWidth={460}
              rotationDeg={-3}
              arrowColor="#FFFFFF"
              noteColor="#FFFFFF"
              startFrame={-10}
              callouts={[
                {
                  fromX: 550,
                  fromY: 365,
                  toX: 735,
                  toY: 385,
                  label: "IN-STATE SHARE: 82% → 76%",
                  noteX: 98,
                  noteY: 230,
                  curveOffset: -26,
                  startFrame: -18,
                },
                {
                  fromX: 1270,
                  fromY: 315,
                  toX: 1130,
                  toY: 365,
                  label: "OOS STICKER: $32,730",
                  noteX: 1292,
                  noteY: 226,
                  curveOffset: 24,
                  startFrame: -14,
                },
                {
                  fromX: 1260,
                  fromY: 535,
                  toX: 1110,
                  toY: 495,
                  label: "PRIVATE NP: $0 STATE AID — 3.05×!",
                  noteX: 1292,
                  noteY: 500,
                  curveOffset: -24,
                  startFrame: -10,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/diploma_scroll_cutout.png"
              items={[
                { label: "IN-STATE FRESHMEN", value: "82% → 76% (2010–24)" },
                { label: "PRIVATE STATE AID", value: "$0 APPROPRIATIONS" },
                { label: "YET PRIVATE ROSE", value: "3.05× REAL ($39,408)", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3952}>
            <SafeKicker label="THE PRIVATE-SECTOR COUNTEREXAMPLE · ZERO STATE APPROPRIATIONS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 120px 1fr",
                gap: 20,
                alignItems: "stretch",
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "3.5px solid rgba(250,250,247,0.34)",
                  borderTop: "10px solid rgba(250,250,247,0.72)",
                  padding: "26px 32px",
                  minHeight: 372,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.76)", letterSpacing: 1.5 }}>
                    PUBLIC 4-YEAR UNIVERSITIES
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                    STATE CUTS HIT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32, marginTop: 12 }}>
                    Student share jumped from 20.9% to 48.8% as state budgets stepped back — explaining a huge slice of 3.44× public tuition.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(250,250,247,0.22)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.78)" }}>
                  EXPLAINS PUBLIC — NOT PRIVATE
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div
                  style={{
                    backgroundColor: NBE_COLORS.red,
                    color: "#FFFFFF",
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 48,
                    fontWeight: 800,
                    padding: "12px 18px",
                    border: "3px solid #FAFAF7",
                  }}
                >
                  YET
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "26px 32px",
                  minHeight: 372,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    PRIVATE NONPROFIT UNIVERSITIES
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                    $0 STATE AID
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.92)", lineHeight: 1.32, marginTop: 12 }}>
                    Private colleges don&apos;t rely on state appropriations at all — yet their real tuition tripled (3.05×) right alongside public schools.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(255,98,91,0.36)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  SOMETHING LIFTED BOTH SECTORS AT ONCE
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="STATE DISINVESTMENT IS PART ONE"
              caption="Budget cuts shifted public funding onto families — but left private tuition's 3.05× climb completely unexplained."
              left={88}
              bottom={236}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep39/diploma_scroll_cutout.png"
              tag="BOTH SECTORS SHARE ONE FUEL LINE"
              caption="Every Title IV public and private campus plugged into the exact same federal student credit faucet."
              right={88}
              bottom={236}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/desk_calculator_cutout.png"
              items={[
                { label: "PUBLIC REAL T&F", value: "3.44× (STATE CUTS + CREDIT)" },
                { label: "PRIVATE REAL T&F", value: "3.05× ($0 STATE AID)", accent: true },
                { label: "SHARED LIFT", value: "FEDERAL CREDIT FAUCET →", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3953}>
            <SafeKicker label="THE SHARED LIFT QUESTION · WHAT PUSHED PUBLIC & PRIVATE TOGETHER?" tone="red" />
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
              <HeroMetricCard tag="PUBLIC 4-YR" sub="3.44× real (NCES)!" accent="light" width={510} startFrame={-12}>
                3.44×
              </HeroMetricCard>
              <HeroMetricCard tag="PRIVATE NP" sub="3.05× real · $0 state aid!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={10}>
                  3.05×
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="SHARED FUEL" sub="Title IV federal credit!" accent="red" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  LOANS
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="FOLLOW THE FEDERAL CREDIT FAUCET"
              caption="Unlike groceries or rent, both public and private campuses sit directly downstream of federal student loan caps."
              left={88}
              bottom={246}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep39/graduation_cap_cutout.png"
              tag="NEXT: THE NY FED 5,560-COLLEGE TEST"
              caption="Watch what happened to sticker tuition the moment Congress raised subsidized federal loan maximums."
              right={88}
              bottom={246}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/diploma_scroll_cutout.png"
              items={[
                { label: "STATE CUTS EXPLAIN", value: "PUBLIC SHIFT (20.9% → 48.8%)" },
                { label: "MISSING DRIVER", value: "WHY PRIVATE TRIPLED TOO?" },
                { label: "CHAPTER 04 NEXT", value: "THE LOAN LOOP (~60¢ / $1)", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3954}>
              <SafeKicker label="CHAPTER 04 NEXT · FOLLOW THE FEDERAL CREDIT FAUCET" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 204,
                  backgroundColor: "#181B22",
                  border: `3.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "36px 44px",
                  boxShadow: "0 20px 44px rgba(0,0,0,0.44)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 36,
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.8 }}>
                    UP NEXT · NEW YORK FED SR 733 / RFS 2019 (5,560 COLLEGES)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 84, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    THE LOAN LOOP: ~60¢ PER $1
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, fontWeight: 600, color: "rgba(250,250,247,0.9)", lineHeight: 1.32, marginTop: 16 }}>
                    How guaranteed federal credit broke the paycheck ceiling — and why campuses captured roughly 60 cents of every extra dollar in subsidized loan limits.
                  </div>
                </div>
                <Img
                  src={staticFile("media/ep39/desk_calculator_cutout.png")}
                  style={{ width: 250, height: 220, objectFit: "contain", flexShrink: 0 }}
                />
              </div>
              <CutoutSpecimenStrip
                src="media/ep39/graduation_cap_cutout.png"
                tag="5,560 TITLE IV COLLEGES AUDITED"
                caption="Lucca, Nadauld & Shen tested exact HERA & ECASLA loan-cap increases across the entire U.S. college market."
                left={88}
                bottom={236}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/cash_brick_cutout.png"
                tag="ZERO OFFSETTING GRANT RISE"
                caption="Sticker tuition absorbed ~60¢ per $1 subsidized cap hike without offsetting institutional aid increases."
                right={88}
                bottom={236}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep39/desk_calculator_cutout.png"
                items={[
                  { label: "SUBSIDIZED CAP HIKE", value: "~60¢ / $1 PASS-THROUGH", accent: true },
                  { label: "UNSUBSIDIZED CAP HIKE", value: "~20¢ / $1 PASS-THROUGH" },
                  { label: "MACRO SHARE (87–10)", value: "~40% OF TUITION GROWTH", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
