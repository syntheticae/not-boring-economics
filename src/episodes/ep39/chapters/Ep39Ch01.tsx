import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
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

const CH01 = getEp39Chapter("ch01");
const B1 = getBeat(CH01, "b01_tuition_paradox_hook"); // 0..626 (626f)
const B2 = getBeat(CH01, "b02_tripled_real_bill"); // 626..1216 (590f)
const B3 = getBeat(CH01, "b03_economic_contradiction"); // 1216..1580 (364f)
const B4 = getBeat(CH01, "b04_open_loop_setup"); // 1580..2309 (729f)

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

const S1 = makeSlices(B1.durationFrames, [170, 150, 154, 152]); // sum = 626f
const S2 = makeSlices(B2.durationFrames, [145, 150, 150, 145]); // sum = 590f
const S3 = makeSlices(B3.durationFrames, [115, 104, 145]); // sum = 364f
const S4 = makeSlices(B4.durationFrames, [150, 150, 145, 142, 142]); // sum = 729f

/**
 * Strictly disjoint B-roll clips for Ch01 (1 mount each, 5 clips):
 * S1[0](170, broll_01) + S2[0](145, broll_02) + S2[3](145, broll_03)
 * + S3[2](145, broll_04) + S4[1](150, broll_05) = 755f (32.70% of 2309f).
 */
export const brollDurationFrames = 755;

/** Opening Archetype: PhysicalObjectTearDown — 1980 Fall Invoice vs. 2023-24 Real Tuition Invoice. */
const TuitionInvoiceSplitCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame + 6),
    fps,
    config: { damping: 15, stiffness: 205, mass: 0.78 },
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 192,
        display: "grid",
        gridTemplateColumns: "1fr 116px 1fr",
        alignItems: "stretch",
        gap: 16,
        transform: `translateY(${((1 - enter) * 20).toFixed(1)}px)`,
        opacity: Math.min(1, enter * 1.4),
      }}
    >
      {/* Left: Fall 1980 Invoice */}
      <div
        style={{
          backgroundColor: "#181B22",
          border: "3.5px solid rgba(250,250,247,0.34)",
          borderTop: "10px solid rgba(250,250,247,0.72)",
          padding: "26px 32px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          minHeight: 372,
        }}
      >
        <div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.76)", letterSpacing: 1.8 }}>
            FALL 1980 UNIVERSITY INVOICE · ALL 4-YR
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 98, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.94, marginTop: 14 }}>
            $1,679 NOM
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, fontWeight: 600, color: "rgba(250,250,247,0.88)", marginTop: 14, lineHeight: 1.32 }}>
            Even adjusted for 3.57× CPI-U consumer inflation, 1980-81 tuition &amp; fees equaled just $5,999 in constant 2023-24 dollars.
          </div>
        </div>
        <div
          style={{
            marginTop: 16,
            paddingTop: 12,
            borderTop: "2px dashed rgba(250,250,247,0.22)",
            fontFamily: NBE_FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            color: "rgba(250,250,247,0.74)",
          }}
        >
          CONST. 2023-24$ BASELINE: $5,999 T&amp;F · $12,506 TOTAL
        </div>
      </div>

      {/* Center 3.00x Divider */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            backgroundColor: NBE_COLORS.red,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.condensed,
            fontSize: 44,
            fontWeight: 800,
            padding: "12px 16px",
            border: "3px solid #FAFAF7",
            whiteSpace: "nowrap",
          }}
        >
          3.00×
        </div>
      </div>

      {/* Right: 2023-24 Invoice */}
      <div
        style={{
          backgroundColor: "#181B22",
          border: `3.5px solid ${NBE_SURFACES.ink.accentText}`,
          borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
          padding: "26px 32px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          minHeight: 372,
        }}
      >
        <div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.8 }}>
            2023-24 FEDERAL LEDGER · NCES TABLE 330.10
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 98, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.94, marginTop: 14 }}>
            <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
              $17,996
            </RedPenWrap>
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, fontWeight: 600, color: "rgba(250,250,247,0.92)", marginTop: 14, lineHeight: 1.32 }}>
            Strip general consumer inflation completely out, and average 4-year sticker tuition still costs 3.00× more in real purchasing power.
          </div>
        </div>
        <div
          style={{
            marginTop: 16,
            paddingTop: 12,
            borderTop: "2px dashed rgba(255,98,91,0.36)",
            fontFamily: NBE_FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            color: NBE_SURFACES.ink.accentText,
          }}
        >
          10.72× NOMINAL · 3.00× REAL T&amp;F · $31,859 W/ R&amp;B
        </div>
      </div>
    </div>
  );
};

export const Ep39Ch01: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 8, src: "audio/sfx/metal_clank.wav", volume: 0.17, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + S2[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[4].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[4].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_tuition_paradox_hook (0..626) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_01.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="NCES TABLE 330.10 · U.S. 4-YEAR UNIVERSITY TUITION AUDIT"
          badgeText="3.00× REAL TUITION"
          badgeSub="1980 tuition tripled after inflation — same lecture hall."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="ALL 4-YR TUITION & FEES"
            unitLabel="CONST. 23-24$"
            bars={[
              { label: "1980-81 Nominal Cash", value: 1679, displayValue: "$1,679" },
              { label: "1980-81 Real (23-24$)", value: 5999, displayValue: "$5,999" },
              { label: "2023-24 Real Tuition", value: 17996, displayValue: "$17,996", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={98}
          />
          <BrollStickerPopupNBE
            stickerSrc="media/ep39/graduation_cap_cutout.png"
            label="SAME LECTURE HALL"
            sublabel="3.00× the real tuition price!"
            position="top-right"
            stickerSize={192}
            startFrame={84}
            durationFrames={90}
            seed={3901}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3902}>
              <SafeKicker label="PHYSICAL OBJECT TEARDOWN · 1980 FALL UNIVERSITY INVOICE VS. TODAY" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep39/graduation_cap_cutout.png"
                x={710}
                y={215}
                cutoutWidth={460}
                rotationDeg={-3}
                startFrame={-10}
                callouts={[
                  {
                    fromX: 550,
                    fromY: 365,
                    toX: 735,
                    toY: 385,
                    label: "1980-81 CASH: $1,679 / YR",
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
                    label: "REAL BASELINE: $5,999",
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
                    label: "2023-24 REAL: $17,996 (3.00×)",
                    noteX: 1292,
                    noteY: 500,
                    curveOffset: -24,
                    startFrame: -10,
                  },
                ]}
              />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  bottom: 242,
                  backgroundColor: NBE_COLORS.ink,
                  borderLeft: `9px solid ${NBE_COLORS.red}`,
                  padding: "16px 26px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 20,
                  boxShadow: "0 14px 30px rgba(17,17,17,0.22)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 28, fontStyle: "italic", fontWeight: 700, color: "#FAFAF7" }}>
                  Same wooden lecture hall — triple the inflation-adjusted tuition bill.
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                  NCES TABLE 330.10 · 2024
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "1980-81 NOMINAL", value: "$1,679 / YEAR" },
                  { label: "1980-81 REAL (23-24$)", value: "$5,999 / YEAR" },
                  { label: "2023-24 REAL T&F", value: "$17,996 (3.00×)", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3903}>
            <SafeKicker label="THE 1980 INVOICE TEARDOWN · ADJUSTING FOR DECADES OF CPI INFLATION" tone="red" />
            <TuitionInvoiceSplitCard />
            <CutoutSpecimenStrip
              src="media/ep39/desk_calculator_cutout.png"
              tag="CPI-U INFLATION ADJUSTMENT (3.57×)"
              caption="General academic-year consumer prices rose 3.57× (+257.3%) from 1980-81 to 2023-24 — converting $1,679 into $5,999."
              left={88}
              bottom={236}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep39/diploma_scroll_cutout.png"
              tag="EXCESS SURGE ABOVE INFLATION"
              caption="Nominal 4-year tuition jumped 10.72× over the same period — leaving a 3.00× real price leap above everyday inflation."
              right={88}
              bottom={236}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              items={[
                { label: "CPI-U MULTIPLIER", value: "3.57× (1980–2024)" },
                { label: "NOMINAL TUITION", value: "10.72× ($1,679 → $17,996)" },
                { label: "REAL TUITION JUMP", value: "3.00× PURCHASING POWER", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3904}>
            <SafeKicker label="THE REAL PURCHASING-POWER STACK · 3× THE 1980 REAL BILL" tone="ink" />
            <CutoutStage
              mode="stack-multiply"
              cutoutSrc="media/ep39/desk_calculator_cutout.png"
              stackCount={3}
              multiplierBadge="3.00×"
              x={88}
              y={160}
              width={1744}
              height={460}
              cutoutWidth={380}
              startFrame={-12}
            />
            <CutoutSpecimenStrip
              src="media/ep39/graduation_cap_cutout.png"
              tag="NOT JUST MIDDLE-CLASS INFLATION"
              caption="At $5,999 in today's dollars, the 1980-81 average tuition bill still sat comfortably inside a middle-class budget."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="TOTAL ANNUAL COST ALSO SURGED"
              caption="Adding room and board pushed average 4-year total cost from $12,506 real in 1980-81 to $31,859 (2.55× real)."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/diploma_scroll_cutout.png"
              items={[
                { label: "1980-81 REAL T&F", value: "$5,999 (1.00×)" },
                { label: "2023-24 REAL T&F", value: "$17,996 (3.00×)", accent: true },
                { label: "2023-24 FULL BILL", value: "$31,859 (2.55× REAL)" },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_tripled_real_bill (626..1216) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep39/broll/broll_02.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="split"
            side="left"
            kicker="NCES TABLE 330.10 · CONSTANT 2023-24 DOLLARS"
            markerNote="Inflation stripped out — still 3.00×!"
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
                  NATIONAL CENTER FOR EDUCATION STATISTICS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                  REAL BILL TRIPLED SINCE 1980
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
                    1980-81 ALL 4-YEAR TUITION (CONST. 2023-24$)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                    $5,999 REAL ($1,679 NOMINAL)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                    Adjusted directly via academic-year CPI-U in federal NCES records.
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
                    2023-24 ALL 4-YEAR TUITION (CONST. 2023-24$)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                    $17,996 REAL (3.00× PURCHASING POWER)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                    Far beyond ordinary price creep beside groceries or gasoline.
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
                    OFFICIAL FEDERAL VERIFICATION
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                    3.00× real tuition &amp; fees · 2.55× total cost with room &amp; board.
                  </div>
                </div>
              </div>
            </div>
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3905}>
            <SafeKicker label="FEDERAL DATA COMPARISON · 1980-81 VS. 2023-24 ALL 4-YEAR COLLEGES" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <EditorialBarChart
                title="REAL 4-YEAR TUITION JUMPED *3.00×*: *$5,999* → *$17,996*"
                subtitle="Average undergraduate charges at all U.S. 4-year institutions in constant 2023-24 dollars (NCES Table 330.10)"
                rows={[
                  { label: "1980-81 Nominal Tuition & Fees", value: 1679, displayValue: "$1,679", note: "Unadjusted cash invoice" },
                  { label: "1980-81 Real Tuition & Fees", value: 5999, displayValue: "$5,999", note: "Constant 2023-24 dollars (1.00×)" },
                  { label: "2023-24 Real Tuition & Fees", value: 17996, displayValue: "$17,996", isRed: true, note: "3.00× real · 10.72× nominal" },
                  { label: "2023-24 Full Cost w/ Room & Board", value: 31859, displayValue: "$31,859", note: "2.55× vs. $12,506 real in 1980-81" },
                ]}
                maxValue={36000}
                surface="cream"
                framed={false}
                width={1744}
                height={580}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3905}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              items={[
                { label: "ALL 4-YR REAL T&F", value: "$5,999 → $17,996 (3.00×)", accent: true },
                { label: "ALL 4-YR TOTAL W/ R&B", value: "$12,506 → $31,859 (2.55×)" },
                { label: "PRIMARY RECORD", value: "NCES DIGEST TABLE 330.10" },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3906}>
            <SafeKicker label="PRIMARY FEDERAL RECORD · NCES DIGEST OF EDUCATION STATISTICS" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="U.S. DEPT. OF EDUCATION · NCES TABLE 330.10 (2024 DIGEST)"
              filingMeta="ALL 4-YEAR DEGREE-GRANTING INSTITUTIONS · CONSTANT 2023-24 CPI-U ADJUSTED DOLLARS"
              excerptLines={[
                {
                  text: "Average undergraduate tuition and required fees across all 4-year U.S. institutions climbed from $5,999 in 1980-81 to $17,996 in 2023-24 — an exact 3.00× increase in real purchasing power.",
                  highlightPhrase: "climbed from $5,999 in 1980-81 to $17,996 in 2023-24 — an exact 3.00× increase",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Because academic-year CPI-U rose 3.57× (+257.3%) over the same span, nominal tuition rose 10.72× while total charges including dorm and board climbed 2.55× in real terms to $31,859.",
                  highlightPhrase: "nominal tuition rose 10.72× while total charges including dorm and board climbed 2.55×",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Strip inflation out — still 3.00× higher!"
              x={140}
              y={174}
              width={1640}
              startFrame={-12}
            />
            <CutoutSpecimenStrip
              src="media/ep39/diploma_scroll_cutout.png"
              tag="ALL 4-YEAR AVERAGE CONFIRMED"
              caption="Both public (3.44×) and private nonprofit (3.05×) tuition tripled after adjusting for 43 years of general inflation."
              left={88}
              bottom={236}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/office_stamp_cutout.png"
              tag="ZERO ORDINARY INFLATION ILLUSION"
              caption="Converting both years into constant 2023-24 dollars isolates pure excess tuition growth above everyday goods."
              right={88}
              bottom={236}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/rubber_stamp_cutout.png"
              items={[
                { label: "1980-81 REAL T&F", value: "$5,999 (23-24$)" },
                { label: "2023-24 REAL T&F", value: "$17,996 (3.00×)", accent: true },
                { label: "CPI-U SPAN", value: "+257.3% (3.57×)" },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_03.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="REAL PURCHASING POWER · BEYOND ORDINARY INFLATION"
          badgeText="$5,999 → $17,996"
          badgeSub="Real 4-year tuition tripled even after stripping CPI-U."
          brightness={1.05}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1140}
            y={170}
            width={670}
            height={230}
            label="10.72× NOMINAL · 3.00× REAL (NCES 330.10)"
            color={NBE_COLORS.red}
            startFrame={8}
            durationFrames={130}
            seed={3907}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_economic_contradiction (1216..1580) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3908}>
              <SafeKicker label="THE ECONOMIC CONTRADICTION · TUITION VS. GENERAL INFLATION BASELINE" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 174 }}>
                <StagedMarkerLineChart
                  title="REAL 4-YEAR TUITION DIVERGED SHARPLY FROM *GENERAL CPI-U*"
                  subtitle="Real purchasing-power multiple indexed to 1980-81 = 1.00× (NCES Table 330.10 constant 2023-24 dollars)"
                  surface="ink"
                  width={1744}
                  height={580}
                  maxValue={3.8}
                  calloutText="PEAKED 3.34× ($20,034) IN 2019-20 · 3.00× ($17,996) IN 2023-24"
                  calloutFrame={-4}
                  seed={3908}
                  series={[
                    {
                      name: "All 4-Yr Real Tuition Multiple (NCES)",
                      isRed: true,
                      revealStartFrame: -18,
                      revealDurationFrames: 18,
                      points: [
                        { label: "1980-81", value: 1.0, displayValue: "1.00× ($5,999)" },
                        { label: "2019-20 Peak", value: 3.34, displayValue: "3.34× ($20,034)" },
                        { label: "2023-24 Latest", value: 3.0, displayValue: "3.00× ($17,996)" },
                      ],
                    },
                    {
                      name: "General CPI-U Constant-Dollar Baseline",
                      isRed: false,
                      revealStartFrame: -18,
                      revealDurationFrames: 18,
                      points: [
                        { label: "1980-81", value: 1.0, displayValue: "1.00× CPI" },
                        { label: "2019-20 Peak", value: 1.0, displayValue: "1.00× CPI" },
                        { label: "2023-24 Latest", value: 1.0, displayValue: "1.00× CPI" },
                      ],
                    },
                  ]}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep39/desk_calculator_cutout.png"
                items={[
                  { label: "1980-81 BASELINE", value: "1.00× ($5,999 REAL)" },
                  { label: "2019-20 REAL PEAK", value: "3.34× ($20,034 REAL)", accent: true },
                  { label: "2023-24 REAL LEVEL", value: "3.00× ($17,996 REAL)", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3909}>
            <SafeKicker label="THE PRODUCTIVITY INVERSION · WHY TECH FELL WHILE TUITION TRIPLED" tone="ink" />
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
              <HeroMetricCard tag="TVs & COMPUTERS" sub="Faster & far cheaper!" accent="light" width={510} startFrame={-12}>
                FELL
              </HeroMetricCard>
              <HeroMetricCard tag="LECTURE MODEL" sub="1 professor, wooden chairs!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  1980
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="REAL TUITION" sub="Sprinted opposite way!" accent="light" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                  3.00×
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/server_rack_cutout.png"
              tag="MANUFACTURED TECH COLLAPSED IN PRICE"
              caption="Automation and chip scaling slashed real costs for flat-screen TVs and personal computers decade after decade."
              left={88}
              bottom={246}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep39/graduation_cap_cutout.png"
              tag="LIVE TEACHING NEVER AUTOMATED"
              caption="A freshman lecture still depends on live hours from educated specialists standing before rows of wooden chairs."
              right={88}
              bottom={246}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/diploma_scroll_cutout.png"
              items={[
                { label: "CONSUMER TECH", value: "REAL PRICES COLLAPSED" },
                { label: "LECTURE FORMAT", value: "UNCHANGED SINCE 1980" },
                { label: "REAL TUITION", value: "3.00× HIGHER (NCES)", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_04.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="THE CLASSROOM PARADOX · SAME WOODEN CHAIRS, TRIPLE PRICE"
          badgeText="TECH FELL · TUITION TRIPLED"
          badgeSub="Computers got cheaper; a live lecture still costs 3.00×."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep39/desk_calculator_cutout.png"
            label="OPPOSITE DIRECTION"
            sublabel="Same chairs, triple real price!"
            position="top-right"
            stickerSize={188}
            startFrame={8}
            durationFrames={128}
            seed={3910}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_open_loop_setup (1580..2309) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3911}>
              <SafeKicker label="THE HIDDEN TWIST · 84.4% AVG DISCOUNT & FLAT FACULTY PAY" tone="red" />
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
                  label="IN-STATE PUBLIC GRANT DISCOUNT"
                  fromValue="0.0%"
                  toValue="84.4%"
                  flipFrame={8}
                  flipDuration={10}
                  tone="red"
                  width={548}
                  fontSize={88}
                />
                <SplitFlapCounterNBE
                  label="PUBLIC IN-STATE STICKER → NET"
                  fromValue="$12,290"
                  toValue="$1,920"
                  flipFrame={16}
                  flipDuration={10}
                  tone="ink"
                  width={548}
                  fontSize={88}
                />
                <SplitFlapCounterNBE
                  label="FT FACULTY REAL PAY (2002–10)"
                  fromValue="3.1%"
                  toValue="0.6%/YR"
                  flipFrame={24}
                  flipDuration={10}
                  tone="paper"
                  width={548}
                  fontSize={88}
                />
              </div>
              <CutoutSpecimenStrip
                src="media/ep39/diploma_scroll_cutout.png"
                tag="COLLEGE BOARD TRENDS 2026"
                caption="Combined federal, state, and campus grants knock 84.4% off average in-state public sticker tuition ($12,290 → $1,920)."
                left={88}
                bottom={248}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/cash_brick_cutout.png"
                tag="DELTA COST / AIR IPEDS AUDIT"
                caption="Real full-time faculty pay grew just 0.0–0.6% per year in the 2000s while sticker tuition surged 3.1–5.4% per year."
                right={88}
                bottom={248}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep39/desk_calculator_cutout.png"
                items={[
                  { label: "AVG PUBLIC DISCOUNT", value: "84.4% OFF STICKER", accent: true },
                  { label: "AVG PUBLIC NET T&F", value: "$1,920 (2026-27)" },
                  { label: "FT FACULTY REAL PAY", value: "0.0–0.6% / YR (2002–10)" },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_05.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="split"
          side="right"
          kicker="PACKED CAMPUSES · DEBT CLIMBED PAST $1.7 TRILLION"
          markerNote="Campuses stayed packed anyway!"
          brightness={1.03}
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
                U.S. DEPT. OF ED. FSA DATA CENTER · SEP 30, 2026
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                HIGH PRICES DIDN&apos;T EMPTY CAMPUSES
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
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
                  TOTAL FEDERAL STUDENT DEBT (SEP 2026)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                  &gt; $1.7 TRILLION · 42.8M RECIPIENTS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                  Up 4.56× nominally since 2004 ($364B NY Fed baseline) as families kept signing.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "18px 24px",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  THE FORENSIC QUESTION
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                  WHERE DID EVERY EXTRA DOLLAR GO?
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                  Four interlocking forces wired an automatic tuition escalator into U.S. higher ed.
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
                src={staticFile("media/ep39/graduation_cap_cutout.png")}
                style={{ width: 92, height: 70, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  OFFICIAL FEDERAL DATA ROADMAP
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                  NCES, BLS, SHEEO, NY Fed &amp; IPEDS expose all four gears.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3912}>
            <SafeKicker label="THE AUTOMATIC TUITION ESCALATOR · FOUR INTERLOCKING FORCES" tone="red" />
            <MarkerFlowDiagram
              title="FOUR GEARS BEHIND THE *3.00×* *TUITION ESCALATOR*"
              subtitle="Why college prices rose together across public and private campuses despite opposite funding models"
              layout="loop"
              surface="ink"
              x={88}
              y={170}
              width={1744}
              height={570}
              startFrame={-12}
              seed={3912}
              nodes={[
                { id: "state", label: "01 · STATE CUTS", sub: "Student share 20.9% → 48.8%" },
                { id: "credit", label: "02 · LOAN LOOP", sub: "~60¢ / $1 sub pass-through", isRed: true },
                { id: "baumol", label: "03 · COST DISEASE", sub: "70–80% labor + staff surge" },
                { id: "wage", label: "04 · WAGE MAGNET", sub: "+63.4% BA pay premium" },
              ]}
              edges={[
                { from: "state", to: "credit", label: "Shifted Bill to Families" },
                { from: "credit", to: "baumol", label: "Captured Fresh Credit", isRed: true },
                { from: "baumol", to: "wage", label: "Sticker Up · Net Discounted" },
                { from: "wage", to: "state", label: "Inelastic Student Demand" },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_clamp_cutout.png"
              items={[
                { label: "STATE SHIFT", value: "20.9% → 48.8% (4-YR)" },
                { label: "CREDIT CAPTURE", value: "~60¢ / $1 SUB CAP", accent: true },
                { label: "BA PAY PREMIUM", value: "+$612 / WK (+63.4%)", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3913}>
            <SafeKicker label="THE PARADOX SETUP · FOLLOW THE OFFICIAL FEDERAL DATA" tone="ink" />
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
              <HeroMetricCard tag="REAL 4-YR TUITION" sub="Since 1980-81 (NCES)!" accent="light" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={10}>
                  3.00×
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="FEDERAL DEBT" sub="42.8M recipients (Sep 26)!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  &gt; $1.7T
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="GRANT DISCOUNT" sub="Avg in-state public off!" accent="light" width={510} startFrame={-12}>
                84.4%
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep39/graduation_cap_cutout.png"
              tag="HIGH STICKER · PACKED LECTURE HALLS"
              caption="Normally a 3× real price jump empties a market overnight — higher education kept growing instead."
              left={88}
              bottom={246}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep39/diploma_scroll_cutout.png"
              tag="NEXT: SPLIT PUBLIC VS. PRIVATE"
              caption="Break the national average apart and watch both funding models climb above 3× inflation in lockstep."
              right={88}
              bottom={246}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "ALL 4-YR REAL", value: "$5,999 → $17,996" },
                { label: "PUBLIC 4-YR REAL", value: "3.44× ($9,872)", accent: true },
                { label: "PRIVATE NP REAL", value: "3.05× ($39,408)", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3914}>
              <SafeKicker label="CHAPTER 02 NEXT · SPLIT THE NATIONAL AVERAGE APART" tone="red" />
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
                    border: `3.5px solid ${NBE_COLORS.red}`,
                    borderTop: `10px solid ${NBE_COLORS.red}`,
                    padding: "26px 32px",
                    boxShadow: "10px 10px 0px rgba(215,38,30,0.14)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: 454,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                        PUBLIC 4-YEAR UNIVERSITIES
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 8 }}>
                        3.44× REAL
                      </div>
                    </div>
                    <Img
                      src={staticFile("media/ep39/graduation_cap_cutout.png")}
                      style={{ width: 200, height: 144, objectFit: "contain" }}
                    />
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, fontWeight: 700, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                    From $804 nominal ($2,872 real) up to $9,872 in NCES federal records — built for local affordability.
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: NBE_COLORS.red, borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 14 }}>
                    AUDIT NEXT: STICKER VS. CPI-U →
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div
                    style={{
                      backgroundColor: NBE_COLORS.ink,
                      color: "#FFFFFF",
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 50,
                      fontWeight: 800,
                      padding: "14px 20px",
                      border: `3.5px solid ${NBE_COLORS.red}`,
                    }}
                  >
                    AND
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.ink,
                    border: `3.5px solid ${NBE_COLORS.ink}`,
                    borderTop: "10px solid rgba(250,250,247,0.72)",
                    padding: "26px 32px",
                    boxShadow: "10px 10px 0px rgba(17,17,17,0.16)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: 454,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                        PRIVATE NONPROFIT 4-YR
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 8 }}>
                        3.05× REAL
                      </div>
                    </div>
                    <Img
                      src={staticFile("media/ep39/diploma_scroll_cutout.png")}
                      style={{ width: 200, height: 144, objectFit: "contain" }}
                    />
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32 }}>
                    Published tuition climbed from $12,925 real ($3,617 nom.) to $39,408 — $54,618 with dorm &amp; meals.
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "2px dashed rgba(250,250,247,0.22)", paddingTop: 14 }}>
                    BOTH SECTORS JUMPED IN LOCKSTEP →
                  </div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep39/desk_calculator_cutout.png"
                items={[
                  { label: "PUBLIC 4-YR", value: "$2,872 → $9,872 (3.44×)" },
                  { label: "PRIVATE NP 4-YR", value: "$12,925 → $39,408 (3.05×)" },
                  { label: "CHAPTER 02 NEXT", value: "STICKER PRICE VS. INFLATION", accent: true },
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
