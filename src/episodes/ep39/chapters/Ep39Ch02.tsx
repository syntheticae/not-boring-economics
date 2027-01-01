import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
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
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerWaterfallChart,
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

const CH02 = getEp39Chapter("ch02");
const B1 = getBeat(CH02, "b01_public_vs_private_split"); // 0..612 (612f)
const B2 = getBeat(CH02, "b02_private_nonprofit_surge"); // 612..1129 (517f)
const B3 = getBeat(CH02, "b03_cpi_outrun"); // 1129..1636 (507f)
const B4 = getBeat(CH02, "b04_open_loop_one"); // 1636..2319 (683f)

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

const S1 = makeSlices(B1.durationFrames, [152, 155, 155, 150]); // sum = 612f
const S2 = makeSlices(B2.durationFrames, [140, 145, 92, 140]); // sum = 517f
const S3 = makeSlices(B3.durationFrames, [130, 110, 115, 152]); // sum = 507f
const S4 = makeSlices(B4.durationFrames, [150, 145, 138, 125, 125]); // sum = 683f

/**
 * Strictly disjoint B-roll clips for Ch02 (1 mount each, 5 clips):
 * S1[0](152, broll_06) + S2[0](140, broll_07) + S2[3](140, broll_08)
 * + S3[3](152, broll_09 startFrom=48) + S4[0](150, broll_10) = 734f (31.65% of 2319f).
 */
export const brollDurationFrames = 734;

export const Ep39Ch02: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 8, src: "audio/sfx/metal_clank.wav", volume: 0.17, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 6, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[4].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[4].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_public_vs_private_split (0..612) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_06.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="PUBLIC 4-YEAR UNIVERSITIES · BUILT FOR LOCAL AFFORDABILITY"
          badgeText="$804 → $9,872 PUBLIC"
          badgeSub="Public 4-year tuition rose 3.44× even after CPI inflation."
          brightness={1.05}
        >
          <BrollFloatingStatChartNBE
            title="PUBLIC 4-YR TUITION JUMP"
            unitLabel="NCES 330.10"
            bars={[
              { label: "1980-81 Nominal Cash", value: 804, displayValue: "$804" },
              { label: "1980-81 Real (23-24$)", value: 2872, displayValue: "$2,872" },
              { label: "2023-24 Real T&F", value: 9872, displayValue: "$9,872", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={-6}
            durationFrames={152}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3921}>
              <SafeKicker label="SECTOR BREAKDOWN · PUBLIC & PRIVATE SURGED IN LOCKSTEP" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 174 }}>
                <EditorialBarChart
                  title="PUBLIC ROSE *3.44×* REAL · PRIVATE NONPROFIT ROSE *3.05×*"
                  subtitle="Published undergraduate tuition & fees in constant 2023-24 dollars (NCES Table 330.10)"
                  rows={[
                    { label: "Public 4-Yr (1980-81 Real)", value: 2872, displayValue: "$2,872", note: "$804 nominal cash" },
                    { label: "Public 4-Yr (2023-24 Real)", value: 9872, displayValue: "$9,872", isRed: true, note: "3.44× real · 12.28× nominal" },
                    { label: "Private 4-Yr (1980-81 Real)", value: 12925, displayValue: "$12,925", note: "$3,617 nominal cash" },
                    { label: "Private Nonprofit (2023-24)", value: 39408, displayValue: "$39,408", isRed: true, note: "3.05× real vs. 1980-81 private" },
                  ]}
                  maxValue={44000}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={580}
                  startFrame={-12}
                  rowStaggerFrames={5}
                  barDurationFrames={14}
                  seed={3921}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep39/graduation_cap_cutout.png"
                items={[
                  { label: "PUBLIC 4-YR REAL", value: "$2,872 → $9,872 (3.44×)", accent: true },
                  { label: "PRIVATE NP REAL", value: "$12,925 → $39,408 (3.05×)", accent: true },
                  { label: "FEDERAL SOURCE", value: "NCES TABLE 330.10 (23-24$)" },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3922}>
            <SafeKicker label="THE AFFORDABILITY REVERSAL · EVEN STATE FLAGSHIPS TRIPLED" tone="red" />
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
                label="PUBLIC 4-YR NOMINAL BILL"
                fromValue="$804"
                toValue="$9,872"
                flipFrame={8}
                flipDuration={10}
                tone="ink"
                width={548}
                fontSize={88}
              />
              <SplitFlapCounterNBE
                label="PUBLIC REAL MULTIPLE"
                fromValue="1.00×"
                toValue="3.44×"
                flipFrame={16}
                flipDuration={10}
                tone="red"
                width={548}
                fontSize={88}
              />
              <SplitFlapCounterNBE
                label="PRIVATE NP REAL MULTIPLE"
                fromValue="1.00×"
                toValue="3.05×"
                flipFrame={24}
                flipDuration={10}
                tone="paper"
                width={548}
                fontSize={88}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep39/graduation_cap_cutout.png"
              tag="PUBLIC MISSION VS. REAL STICKER"
              caption="State universities were chartered to keep tuition cheap for residents — yet their real sticker jumped 12.28× nominally (3.44× real)."
              left={88}
              bottom={246}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep39/desk_calculator_cutout.png"
              tag="DIFFERENT MODELS · SAME TRAJECTORY"
              caption="Taxpayer-backed public schools and tuition-funded private nonprofits both climbed past 3× constant-dollar pricing."
              right={88}
              bottom={246}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/diploma_scroll_cutout.png"
              items={[
                { label: "1980-81 PUBLIC", value: "$804 NOM / $2,872 REAL" },
                { label: "2023-24 PUBLIC", value: "$9,872 (3.44× REAL)", accent: true },
                { label: "2023-24 PRIVATE NP", value: "$39,408 (3.05× REAL)", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3923}>
            <SafeKicker label="TWO FUNDING MODELS · ONE SHARED PRICE ESCALATOR" tone="ink" />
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
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "28px 32px",
                  boxShadow: "10px 10px 0px rgba(17,17,17,0.12)",
                  minHeight: 440,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                    PUBLIC 4-YEAR INSTITUTIONS · TAXPAYER SUBSIDIZED
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>
                    $9,872 T&amp;F
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 14 }}>
                    Up from $804 nominal ($2,872 in 23-24$) — a 3.44× real increase in published tuition and mandatory fees.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 14, fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red }}>
                  FULL PUBLIC COST W/ ROOM &amp; BOARD: $23,176 (2.54× REAL)
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 32px",
                  boxShadow: "10px 10px 0px rgba(17,17,17,0.16)",
                  minHeight: 440,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    PRIVATE NONPROFIT 4-YR · ENDOWMENT &amp; TUITION
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                    $39,408 T&amp;F
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32, marginTop: 14 }}>
                    Up from $3,617 nominal ($12,925 in 23-24$) — a 3.05× real increase without relying on state appropriations.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(250,250,247,0.22)", paddingTop: 14, fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  FULL PRIVATE NP COST W/ R&amp;B: $54,618 (2.73× REAL)
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/diploma_scroll_cutout.png"
              items={[
                { label: "PUBLIC REAL T&F", value: "3.44× ($9,872)" },
                { label: "PRIVATE NP REAL T&F", value: "3.05× ($39,408)", accent: true },
                { label: "ADD DORM & MEALS", value: "STRETCHES FAR HIGHER", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_private_nonprofit_surge (612..1129) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep39/broll/broll_07.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="split"
            side="left"
            kicker="PRIVATE NONPROFIT SURGE · NCES TABLE 330.10"
            markerNote="Private sticker tripled in real terms!"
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
                  PRIVATE NONPROFIT 4-YEAR RECORDS (2023-24)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                  $39,408 TUITION · $54,618 FULL BILL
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
                    PRIVATE NONPROFIT TUITION &amp; FEES
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                    $39,408 (3.05× REAL VS. 1980-81)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                    Up from $12,925 in constant 2023-24 dollars ($3,617 nominal).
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
                    WITH DORM HOUSING &amp; MEAL PLANS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                    $54,618 PRIVATE · $23,176 PUBLIC
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                    Far beyond what any student summer job could ever pay off.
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
                  src={staticFile("media/ep39/diploma_scroll_cutout.png")}
                  style={{ width: 92, height: 70, objectFit: "contain", flexShrink: 0 }}
                />
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                    2026-27 FULL BUDGETS (COLLEGE BOARD)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                    $32,030 full public budget · $67,610 full private NP budget.
                  </div>
                </div>
              </div>
            </div>
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3924}>
            <SafeKicker label="THE FULL ANNUAL COST STACK · TUITION PLUS DORM & MEALS" tone="red" />
            <MarkerWaterfallChart
              title="PUBLIC 4-YEAR STACK: *$9,872* T&F → *$23,176* TOTAL"
              subtitle="Adding campus housing and meal plans more than doubles the public annual bill (NCES 2023-24)"
              x={88}
              y={174}
              width={1120}
              height={590}
              surface="cream"
              startFrame={-12}
              seed={3924}
              steps={[
                { label: "Published T&F", delta: 9872, displayValue: "$9,872", kind: "start" },
                { label: "Dorm & Meals", delta: 13304, displayValue: "+$13,304", kind: "positive" },
                { label: "Public Total", delta: 23176, displayValue: "$23,176", kind: "total", isRed: true },
              ]}
            />
            <div
              style={{
                position: "absolute",
                right: 88,
                top: 210,
                width: 580,
                backgroundColor: NBE_COLORS.ink,
                border: `3.5px solid ${NBE_COLORS.red}`,
                borderTop: `10px solid ${NBE_COLORS.red}`,
                padding: "26px 30px",
                color: "#FAFAF7",
                boxShadow: "12px 12px 0px rgba(17,17,17,0.18)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                PRIVATE NONPROFIT BENCHMARK (2023-24)
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 72, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                $54,618 / YR
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, color: NBE_SURFACES.ink.accentText, marginTop: 10 }}>
                $39,408 T&amp;F + $15,210 DORM &amp; MEALS
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32, marginTop: 14 }}>
                Up 2.73× in constant 2023-24 dollars from $19,989 in 1980-81 — far beyond summer-job earnings.
              </div>
              <div style={{ marginTop: 18, paddingTop: 14, borderTop: "2px dashed rgba(250,250,247,0.24)", fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, color: "rgba(250,250,247,0.78)" }}>
                ALL 4-YR AVERAGE TOTAL: $31,859 (2.55× REAL)
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "PUBLIC TOTAL (23-24)", value: "$23,176 (2.54× REAL)" },
                { label: "ALL 4-YR TOTAL", value: "$31,859 (2.55× REAL)" },
                { label: "PRIVATE NP TOTAL", value: "$54,618 (2.73× REAL)", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3925}>
            <SafeKicker label="FULL ANNUAL BUDGETS · FAR BEYOND A SUMMER JOB" tone="red" />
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
              <HeroMetricCard tag="PUBLIC 4-YR TOTAL" sub="2.54× real vs. 1980!" accent="light" width={510} startFrame={-12}>
                $23,176
              </HeroMetricCard>
              <HeroMetricCard tag="ALL 4-YR TOTAL" sub="2.55× real vs. 1980!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  $31,859
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="PRIVATE NP TOTAL" sub="2.73× real vs. 1980!" accent="red" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  $54,618
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep39/desk_calculator_cutout.png"
              tag="MEDIAN FAMILY INCOME LAGGED BEHIND"
              caption="Real median family income rose +38% over 30 years ($79,840 → $110,500) while 2026-27 full budgets hit $32,030–$67,610."
              left={88}
              bottom={246}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="HOUSING & MEALS LOCK IN THE SQUEEZE"
              caption="Even after tuition discounts, mandatory living expenses keep the full annual bill out of cash-only reach."
              right={88}
              bottom={246}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              items={[
                { label: "1980-81 PUBLIC TOT", value: "$9,114 REAL" },
                { label: "1980-81 PRIVATE TOT", value: "$19,989 REAL" },
                { label: "FAMILY INCOME (95–25)", value: "+38% REAL ($110.5K)", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_08.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="BEYOND TUITION · HOUSING, MEALS & TEXTBOOKS STACK UP"
          badgeText="$23,176 PUB · $54,618 PRIV"
          badgeSub="Dorms and meal plans push the full annual bill out of reach."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/thermal_receipt_cutout.png"
            label="FULL ANNUAL BILL"
            sublabel="2.54× to 2.73× real total cost!"
            position="top-right"
            stickerSize={188}
            startFrame={8}
            durationFrames={124}
            seed={3926}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_cpi_outrun (1129..1636) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <DeskCameraCanvas
            worldWidth={1920}
            worldHeight={1080}
            keyframes={[
              { frame: 0, fx: 938, fy: 536, zoom: 1.02 },
              { frame: 65, fx: 984, fy: 544, zoom: 1.04 },
              { frame: S3[0].durationFrames - 1, fx: 960, fy: 540, zoom: 1.01 },
            ]}
          >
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
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                    BUREAU OF LABOR STATISTICS · CPI-U SUB-INDEX COMPARISON (2006–2016)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, lineHeight: 1.0, marginTop: 4 }}>
                    EVERY CAMPUS LINE ITEM OUTRAN EVERYDAY INFLATION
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
                  BLS TED · AUG 2016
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
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.4 }}>
                      HOUSEHOLD BASELINE · ALL ITEMS
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>
                      +21% CPI-U
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 12 }}>
                      Overall consumer prices climbed modestly from 100.0 in Jan 2006 to 121.4 in Jul 2016.
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 14 }}>
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>
                      INDEX: 100.0 → 121.4
                    </span>
                    <Img src={staticFile("media/nbe/thermal_receipt_cutout.png")} style={{ width: 68, height: 56, objectFit: "contain" }} />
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
                      COLLEGE TUITION &amp; FEES · 3.0× CPI
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                      +63% TUITION
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(255,255,255,0.94)", lineHeight: 1.32, marginTop: 12 }}>
                      Even during a calmer decade, college tuition raced from 100.0 to 162.7 — 3.0× overall CPI.
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,255,255,0.34)", paddingTop: 14 }}>
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>
                      INDEX: 100.0 → 162.7
                    </span>
                    <Img src={staticFile("media/ep39/graduation_cap_cutout.png")} style={{ width: 74, height: 58, objectFit: "contain" }} />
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
                      BOOKS &amp; CAMPUS HOUSING
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 10 }}>
                      +88% BOOKS · +51% DORM
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32, marginTop: 12 }}>
                      Textbooks jumped +88% and campus housing rose +51% over 2006–16 — both more than double CPI.
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(250,250,247,0.26)", paddingTop: 14 }}>
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                      EVERY CAMPUS LINE OUTRAN CPI
                    </span>
                    <Img src={staticFile("media/ep39/desk_calculator_cutout.png")} style={{ width: 70, height: 56, objectFit: "contain" }} />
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
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>1980–2004 PACE (KC FED)</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.red }}>&gt; 7% / YR VS. ~4% CPI</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>2006–2016 CALMER STRETCH</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink }}>+63% TUITION VS. +21% CPI</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>VERIFIED SOURCES</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink }}>BLS TED &amp; KC FED Q1 2019</div>
                </div>
              </div>
            </div>
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3927}>
            <SafeKicker label="THE CPI DIVERGENCE · BLS OFFICIAL INDEX (JAN 2006 = 100.0)" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <StagedMarkerLineChart
                title="TUITION JUMPED *+63%* WHILE OVERALL CPI CLIMBED *+21%*"
                subtitle="U.S. Bureau of Labor Statistics Consumer Price Index, Jan 2006 = 100.0 to Jul 2016 (BLS TED, Aug 2016)"
                surface="ink"
                width={1744}
                height={580}
                maxValue={185}
                calloutText="TUITION 162.7 (+63%) VS. ALL ITEMS 121.4 (+21%) · 3.0× PACE"
                calloutFrame={-4}
                seed={3927}
                series={[
                  {
                    name: "College Tuition & Fees (BLS)",
                    isRed: true,
                    revealStartFrame: -18,
                    revealDurationFrames: 18,
                    points: [
                      { label: "Jan 2006", value: 100.0, displayValue: "100.0" },
                      { label: "Jul 2016", value: 162.7, displayValue: "162.7 (+63%)" },
                    ],
                  },
                  {
                    name: "Overall CPI-U All Items",
                    isRed: false,
                    revealStartFrame: -18,
                    revealDurationFrames: 18,
                    points: [
                      { label: "Jan 2006", value: 100.0, displayValue: "100.0" },
                      { label: "Jul 2016", value: 121.4, displayValue: "121.4 (+21%)" },
                    ],
                  },
                ]}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/brass_gauge_cutout.png"
              items={[
                { label: "TUITION CPI (06–16)", value: "+63% (100 → 162.7)", accent: true },
                { label: "ALL ITEMS CPI (06–16)", value: "+21% (100 → 121.4)" },
                { label: "TEXTBOOKS & HOUSING", value: "+88% / +51%", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3928}>
            <SafeKicker label="FEDERAL RESERVE RESEARCH · DECADES OF > 7% ANNUAL TUITION GROWTH" tone="ink" />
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
                  backgroundColor: NBE_COLORS.ink,
                  border: `3.5px solid ${NBE_COLORS.red}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "28px 32px",
                  color: "#FAFAF7",
                  boxShadow: "10px 10px 0px rgba(17,17,17,0.16)",
                  minHeight: 368,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    1980–2004 LONG-RUN SURGE · KC FED Q1 2019
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 88, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.94, marginTop: 12 }}>
                    &gt; 7% / YR
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.9)", lineHeight: 1.32, marginTop: 14 }}>
                    College tuition compounded above 7% annually for 24 straight years while general CPI hovered near ~4%.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(250,250,247,0.24)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  NEARLY DOUBLE GENERAL HOUSEHOLD INFLATION
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_COLORS.ink}`,
                  padding: "28px 32px",
                  boxShadow: "10px 10px 0px rgba(17,17,17,0.10)",
                  minHeight: 368,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                    LATER MODERATION · BUNDICK &amp; POLLARD (2019)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 88, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 12 }}>
                    ~2% / YR
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 14 }}>
                    By 2017–18, annual tuition inflation cooled near ~2%, but only after locking in a 3× higher real base.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.ink }}>
                  COMPOUNDING LOCKED THE NEW FLOOR IN PLACE
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/brass_gauge_cutout.png"
              tag="KC FED ECONOMIC REVIEW Q1 2019"
              caption="Bundick & Pollard documented > 7% / yr tuition growth across 1980–2004 — nearly twice ~4% overall inflation."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep39/desk_calculator_cutout.png"
              tag="COMPOUNDING BUILT THE 3× GAP"
              caption="Running 3 percentage points ahead of CPI for decades automatically compounds prices to triple real purchasing power."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              items={[
                { label: "1980–2004 TUITION", value: "> 7% / YR PACE", accent: true },
                { label: "1980–2004 CPI-U", value: "~4% / YR PACE" },
                { label: "2006–2016 RATIO", value: "+63% VS. +21% (3.0×)", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_09.mp4"
          playbackRate={0.72}
          startFrom={0}
          mode="fullbleed"
          kicker="BLS CPI-U AUDIT (2006–2016) · 3.0× GENERAL INFLATION"
          badgeText="+63% VS. +21% CPI"
          badgeSub="Tuition rose 3.0× faster than overall household prices."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep39/graduation_cap_cutout.png"
            label="TEXTBOOKS +88%"
            sublabel="Campus housing +51% · CPI +21%!"
            position="top-right"
            stickerSize={192}
            startFrame={8}
            durationFrames={136}
            seed={3929}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_open_loop_one (1636..2319) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep39/broll/broll_10.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="split"
            side="right"
            kicker="THE COMPETITION PUZZLE · WHY BUYERS NEVER REVOLTED"
            markerNote="Public & private surged in lockstep!"
            brightness={1.04}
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
                  TEXTBOOK ECONOMICS VS. CAMPUS REALITY
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                  WHY DIDN&apos;T COMPETITION BREAK IT?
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
                    IN ANY ORDINARY INDUSTRY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                    3× PRICE HIKE → CUSTOMER REVOLT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                    Shoppers walk away, lean rivals undercut incumbents, and margins snap back.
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
                    IN U.S. HIGHER EDUCATION
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                    MILLIONS KEPT ENROLLING ANYWAY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                    Public (3.44×) and private (3.05×) rose together despite totally different funding models.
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
                    FIRST SUSPECT · CHAPTER 03 NEXT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                    Start inside state capitol budget rooms.
                  </div>
                </div>
              </div>
            </div>
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3930}>
            <SafeKicker label="THE LOCKSTEP ANOMALY · TWO DIFFERENT FUNDING MODELS, SAME SURGE" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="NCES TABLE 330.10 & KANSAS CITY FED ECONOMIC REVIEW (Q1 2019)"
              filingMeta="CROSS-SECTOR TUITION GROWTH COMPARISON · PUBLIC VS. PRIVATE NONPROFIT 4-YEAR UNIVERSITIES"
              excerptLines={[
                {
                  text: "Public 4-year tuition jumped 3.44× in real terms ($2,872 → $9,872) while private nonprofit 4-year tuition rose 3.05× ($12,925 → $39,408) over the exact same decades.",
                  highlightPhrase: "Public 4-year tuition jumped 3.44× in real terms ($2,872 → $9,872) while private nonprofit 4-year tuition rose 3.05×",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Because lean rivals never broke the pricing escalator and families kept enrolling, economists trace the surge to structural forces in state budgets, federal credit, and campus labor.",
                  highlightPhrase: "structural forces in state budgets, federal credit, and campus labor",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Opposite funding models — identical 3× climb!"
              x={140}
              y={174}
              width={1640}
              startFrame={-12}
            />
            <CutoutSpecimenStrip
              src="media/ep39/diploma_scroll_cutout.png"
              tag="NO LOW-COST DISRUPTOR BROKE THE LINE"
              caption="Unlike retail or consumer electronics, aggressive sticker hikes failed to trigger a mass student walkout."
              left={88}
              bottom={236}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/office_stamp_cutout.png"
              tag="FOLLOW THE FUNDING LEDGER"
              caption="To see why public campuses led the real multiple at 3.44×, inspect state appropriations first."
              right={88}
              bottom={236}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              items={[
                { label: "PUBLIC REAL JUMP", value: "3.44× ($9,872)" },
                { label: "PRIVATE REAL JUMP", value: "3.05× ($39,408)" },
                { label: "FIRST MECHANISM", value: "STATE BUDGET ROOMS →", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3931}>
            <SafeKicker label="THE THREE-PART MYSTERY · WHY COMPETITION NEVER SNAPPED PRICES BACK" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep39/diploma_scroll_cutout.png"
              x={710}
              y={215}
              cutoutWidth={460}
              rotationDeg={-3}
              arrowColor={NBE_SURFACES.ink.accentText}
              noteColor="#FAFAF7"
              startFrame={-10}
              callouts={[
                {
                  fromX: 550,
                  fromY: 365,
                  toX: 735,
                  toY: 385,
                  label: "PUBLIC: 3.44× REAL",
                  noteX: 108,
                  noteY: 230,
                  curveOffset: -26,
                  startFrame: -18,
                },
                {
                  fromX: 1270,
                  fromY: 315,
                  toX: 1130,
                  toY: 365,
                  label: "PRIVATE NP: 3.05× REAL",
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
                  label: "WHY NO CUSTOMER REVOLT?",
                  noteX: 1292,
                  noteY: 500,
                  curveOffset: -24,
                  startFrame: -10,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "BLS PACE (06–16)", value: "+63% VS. +21% CPI" },
                { label: "PUBLIC & PRIVATE", value: "CLIMBED IN LOCKSTEP", accent: true },
                { label: "OPEN LOOP #1", value: "START IN STATE CAPITOLS", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3932}>
            <SafeKicker label="OPEN LOOP #1 · WHY DIDN'T COMPETITION BREAK THE SURGE?" tone="ink" />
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
              <HeroMetricCard tag="PUBLIC 4-YR" sub="3.44× real tuition!" accent="light" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={10}>
                  3.44×
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="PRIVATE NP" sub="3.05× real tuition!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  3.05×
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="BUYER REVOLT" sub="Millions still enrolled!" accent="light" width={510} startFrame={-12}>
                NONE
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep39/graduation_cap_cutout.png"
              tag="LOCKSTEP DESPITE DIFFERENT MODELS"
              caption="State-funded schools and private nonprofits climbed together — ruling out a simple single-sector quirk."
              left={88}
              bottom={246}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="STEP ONE: STATE CAPITOL BUDGETS"
              caption="Watch what happened when state lawmakers quietly shifted the public university bill onto students."
              right={88}
              bottom={246}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/desk_calculator_cutout.png"
              items={[
                { label: "TUITION VS. CPI", value: "3.0× GENERAL INFLATION" },
                { label: "BOTH SECTORS", value: "3.05× TO 3.44× REAL", accent: true },
                { label: "NEXT CHAPTER", value: "WHEN STATES STEPPED BACK", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3933}>
              <SafeKicker label="CHAPTER 03 NEXT · START INSIDE STATE CAPITOL BUDGET ROOMS" tone="red" />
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
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3.5px solid ${NBE_COLORS.ink}`,
                    borderTop: `10px solid ${NBE_COLORS.ink}`,
                    padding: "26px 32px",
                    boxShadow: "10px 10px 0px rgba(17,17,17,0.12)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: 454,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                        FY 1980 PUBLIC SHARE · SHEEO
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 8 }}>
                        20.9%
                      </div>
                    </div>
                    <Img
                      src={staticFile("media/nbe/marble_bank_cutout.png")}
                      style={{ width: 196, height: 144, objectFit: "contain" }}
                    />
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, fontWeight: 700, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                    State taxpayers picked up 79.1% of public college operating revenue before students ever arrived on quad.
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: NBE_COLORS.ink, borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 14 }}>
                    TAXPAYERS CARRIED THE BILL IN 1980
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div
                    style={{
                      backgroundColor: NBE_COLORS.red,
                      color: "#FFFFFF",
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 54,
                      fontWeight: 800,
                      padding: "14px 22px",
                      border: `3.5px solid ${NBE_COLORS.ink}`,
                    }}
                  >
                    →
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.ink,
                    border: `3.5px solid ${NBE_COLORS.red}`,
                    borderTop: `10px solid ${NBE_COLORS.red}`,
                    padding: "26px 32px",
                    boxShadow: "10px 10px 0px rgba(215,38,30,0.16)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: 454,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                        FY 2025 PUBLIC 4-YR SHARE
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 8 }}>
                        48.8%
                      </div>
                    </div>
                    <Img
                      src={staticFile("media/ep39/graduation_cap_cutout.png")}
                      style={{ width: 196, height: 144, objectFit: "contain" }}
                    />
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32 }}>
                    State cuts during downturns ratcheted tuition higher — and 18 states now bill students &gt; 50% of revenue.
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "2px dashed rgba(250,250,247,0.22)", paddingTop: 14 }}>
                    OPEN SHEEO STATE FINANCE DATA →
                  </div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/marble_bank_cutout.png"
                items={[
                  { label: "FY 1980 STUDENT", value: "20.9% OF REVENUE" },
                  { label: "FY 2025 4-YR SHARE", value: "48.8% (18 STATES > 50%)", accent: true },
                  { label: "CHAPTER 03 NEXT", value: "WHEN STATES STEPPED BACK", accent: true },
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
