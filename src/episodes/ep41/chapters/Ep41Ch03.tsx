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
  type BeatSpec,
  type SubBeatSpec,
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp41Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH03 = getEp41Chapter("ch03"); // 2479f (82.6s)
const B1 = getBeat(CH03, "b01_terms_clause_reveal"); // 0..506 (506f)
const B2 = getBeat(CH03, "b02_rate_cycle_jump"); // 506..980 (474f)
const B3 = getBeat(CH03, "b03_interest_rocket"); // 980..1518 (538f)
const B4 = getBeat(CH03, "b04_pool_share_audit"); // 1518..1921 (403f)
const B5 = getBeat(CH03, "b05_winter_profit_cushion"); // 1921..2479 (558f)

function sliceWithLead(beat: BeatSpec, leadFrames: number, maxLen = 135): SubBeatSpec[] {
  const rest = sliceSubShots(
    { ...beat, durationFrames: Math.max(1, beat.durationFrames - leadFrames) },
    maxLen,
  );
  return [
    { id: `${beat.id}_s01`, startFrame: 0, durationFrames: leadFrames },
    ...rest.map((s, idx) => ({
      id: `${beat.id}_s${String(idx + 2).padStart(2, "0")}`,
      startFrame: s.startFrame + leadFrames,
      durationFrames: s.durationFrames,
    })),
  ];
}

const S1 = sliceWithLead(B1, 135); // [135, 124, 124, 123] = 506f
const S2 = sliceWithLead(B2, 135); // [135, 113, 113, 113] = 474f
const S3 = sliceSubShots(B3, 135); // [135, 135, 134, 134] = 538f
const S4 = sliceSubShots(B4, 135); // [135, 134, 134] = 403f
const S5 = sliceWithLead(B5, 135); // [135, 106, 106, 106, 105] = 558f

/**
 * Disjoint single-mount fullbleed daylight B-roll clips for Ep41Ch03 (5 clips x 135f = 675f, 27.23% of 2479f):
 * S1[0](135f, 14) + S2[0](135f, 13) + S3[0](135f, 15) + S4[0](135f, 11) + S5[0](135f, 12) = 675f.
 */
export const brollDurationFrames = 675;

export const Ep41Ch03: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 8, src: "audio/sfx/metal_clank.wav", volume: 0.17, durationFrames: 18 },
    { frame: B2.startFrame + S2[3].startFrame + 8, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + S5[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + S5[4].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B5.startFrame + S5[4].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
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
        silenceDips={[{ startFrame: B5.startFrame - 12, endFrame: B5.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_terms_clause_reveal (0..506) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep41/broll/14_reading_terms_daylight.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="AIRBNB PAYMENTS TERMS OF SERVICE · SECTION 3.9 (HANDLING OF FUNDS)"
          badgeText="TERMS SECTION 3.9"
          badgeSub="Airbnb prints who keeps the interest in black and white inside Section 3.9."
          brightness={1.05}
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={1040}
            y={220}
            width={760}
            height={110}
            label="SECTION 3.9: RETAIN ANY INTEREST EARNED"
            color={NBE_COLORS.red}
            startFrame={8}
            durationFrames={120}
            seed={4140}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4141}>
              <SafeKicker label="PRIMARY CONTRACT EXHIBIT · AIRBNB PAYMENTS TERMS §3.9" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="AIRBNB PAYMENTS TERMS OF SERVICE · SECTION 3.9 (HANDLING OF FUNDS)"
                filingMeta="AIRBNB.COM/HELP/ARTICLE/2909 · VERIFIED PAYMENT AGREEMENT CLAUSE"
                excerptLines={[
                  {
                    text: "Airbnb Payments may combine amounts that it collects from Guests and invest them in accordance with applicable laws governing safeguarded customer funds.",
                    highlightPhrase: "combine amounts that it collects from Guests and invest them",
                    highlightColor: "red",
                    highlightFrame: 4,
                  },
                  {
                    text: "Airbnb Payments will retain any interest it earns on those investments — neither the paying Guest nor the waiting Host receives interest on held deposits.",
                    highlightPhrase: "retain any interest it earns on those investments",
                    highlightColor: "red",
                    highlightFrame: 12,
                  },
                ]}
                marginNote="Combine → Invest → Retain 100%!"
                x={116}
                y={178}
                width={1688}
                rotationDeg={-0.6}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/gavel_cutout.png"
                items={[
                  { label: "CONTRACT CLAUSE", value: "PAYMENTS TERMS §3.9" },
                  { label: "PERMITTED ACTION", value: "COMBINE & INVEST FUNDS" },
                  { label: "INTEREST RECIPIENT", value: "AIRBNB RETAINS 100%", accent: true },
                ]}
                bottom={88}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4142}>
            <SafeKicker label="THE THREE-VERB CLAUSE · HOW SECTION 3.9 MONETIZES THE GAP" tone="red" />
            <MarkerFlowDiagram
              title="TERMS §3.9 GRANTS THREE POWERS: *COMBINE*, *INVEST*, AND *RETAIN*"
              subtitle="Legal mechanics turning millions of prepaid vacation bookings into a liquid treasury yield engine"
              layout="horizontal"
              surface="ink"
              x={88}
              y={174}
              width={1744}
              height={540}
              startFrame={-12}
              seed={4142}
              nodes={[
                { id: "combine", label: "01 · COMBINE", sub: "Pool guest deposits" },
                { id: "invest", label: "02 · INVEST", sub: "MMFs & G-SIB banks" },
                { id: "retain", label: "03 · RETAIN", sub: "Airbnb keeps yield!", isRed: true },
                { id: "settle", label: "04 · SETTLE", sub: "Host gets principal" },
              ]}
              edges={[
                { from: "combine", to: "invest", label: "Safeguarded Pool" },
                { from: "invest", to: "retain", label: "Section 3.9 Right", isRed: true },
                { from: "retain", to: "settle", label: "Check-In + 24h" },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/office_stamp_cutout.png"
              items={[
                { label: "GUEST DEPOSIT YIELD", value: "0.00% PAID" },
                { label: "HOST WAITING YIELD", value: "0.00% PAID" },
                { label: "AIRBNB RETAINS", value: "100% OF INVESTMENT YIELD", accent: true },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4143}>
            <SafeKicker label="THE THREE VERBS IN BLACK AND WHITE · PAYMENTS TERMS §3.9" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 198,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard tag="VERB 01 · POOLING" sub="Aggregates global guest cash" accent="light" width={510} startFrame={-12}>
                COMBINE
              </HeroMetricCard>
              <HeroMetricCard tag="VERB 02 · DEPLOYMENT" sub="Liquid MMFs & G-SIB banks" accent="light" width={510} startFrame={-12}>
                INVEST
              </HeroMetricCard>
              <HeroMetricCard tag="VERB 03 · OWNERSHIP" sub="Airbnb keeps every dollar" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  RETAIN
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/gavel_cutout.png"
              tag="DISCLOSED IN PLAIN ENGLISH"
              caption="Section 3.9 sits openly inside Airbnb Payments Terms — accepted every time a traveler clicks confirm."
              left={88}
              bottom={236}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="DORMANT AT 0% RATES — EXPLOSIVE AT 5%"
              caption="When central bank interest rates climbed after 2021, those massive liquid cash pools woke up."
              right={88}
              bottom={236}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/rubber_stamp_cutout.png"
              items={[
                { label: "CLAUSE SOURCE", value: "PAYMENTS TERMS §3.9" },
                { label: "FY21 INTEREST FLOOR", value: "$13M (NEAR-ZERO RATES)" },
                { label: "FY24 INTEREST PEAK", value: "$818M (63× SURGE)", accent: true },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_rate_cycle_jump (506..980) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep41/broll/13_keyboard_checkout_hands.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="THE RATE-CYCLE IGNITION · FROM $13M FLOOR TO AN EARNINGS ENGINE"
            badgeText="0% TO GUEST & HOST"
            badgeSub="You earn 0% on your summer deposit; when rates climbed, Airbnb's pool ignited."
            brightness={1.04}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/deposit_stack_cutout.png"
              label="FY21 FLOOR: $13M"
              sublabel="Rates climbed → 63× surge!"
              position="top-right"
              stickerSize={190}
              startFrame={6}
              durationFrames={120}
              seed={4144}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4145}>
            <SafeKicker label="ZERO-COST FUNDING · WHAT GUESTS & HOSTS EARN ON HELD DEPOSITS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "3px solid rgba(250,250,247,0.30)",
                  borderTop: "10px solid rgba(250,250,247,0.72)",
                  padding: "28px 34px",
                  color: "#FAFAF7",
                  minHeight: 356,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.78)" }}>
                    GUEST &amp; HOST INTEREST RATE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.94, marginTop: 12 }}>
                    0.00% APY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32, marginTop: 14 }}>
                    You earn zero interest on your summer deposit. Your host earns zero while waiting for July check-in.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.76)", borderTop: "2px dashed rgba(250,250,247,0.22)", paddingTop: 12 }}>
                  COST OF CUSTOMER FLOAT: 0.00%
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  color: "#FAFAF7",
                  minHeight: 356,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    AIRBNB COMBINED INTEREST INCOME
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.94, marginTop: 12 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      $13M → $818M
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.32, marginTop: 14 }}>
                    When central bank rates jumped off near-zero floors, Airbnb&apos;s combined corporate + customer cash pool turned into a massive yield engine.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 12 }}>
                  NOTE: COMBINED CORP CASH + CUSTOMER FUNDS (10-K)
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "FY21 FLOOR (LOW RATES)", value: "$13M COMBINED" },
                { label: "FY22 RATE HIKE YEAR", value: "$186M (14.3×)" },
                { label: "FY24 PEAK CYCLE", value: "$818M (63× SURGE)", accent: true },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <DeskCameraCanvas
          worldWidth={1920}
          worldHeight={1080}
          keyframes={[
            { frame: 0, fx: 940, fy: 536, zoom: 1.02 },
            { frame: 56, fx: 980, fy: 544, zoom: 1.04 },
            { frame: S2[2].durationFrames - 1, fx: 960, fy: 540, zoom: 1.01 },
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
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  MACRO RATE CYCLE AUDIT · AIRBNB COMBINED INTEREST INCOME (FY21–FY24)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, lineHeight: 1.0, marginTop: 4 }}>
                  HOW HIGHER INTEREST RATES TURNED IDLE CASH INTO AN EARNINGS ENGINE
                </div>
              </div>
              <div style={{ backgroundColor: NBE_COLORS.red, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, padding: "8px 16px" }}>
                63× EXPANSION
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, alignItems: "stretch" }}>
              <div style={{ backgroundColor: "#FFFFFF", border: `3px solid ${NBE_COLORS.ink}`, borderTop: `9px solid ${NBE_COLORS.ink}`, padding: "24px 26px", boxShadow: "8px 8px 0px rgba(17,17,17,0.10)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted }}>FY2021 · NEAR-ZERO RATES</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 72, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>$13M</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 12 }}>
                    With central bank benchmark rates pinned near floor levels, billions in liquid cash generated tiny treasury returns.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>DORMANT ENGINE</span>
                  <Img src={staticFile("media/nbe/deposit_stack_cutout.png")} style={{ width: 68, height: 56, objectFit: "contain" }} />
                </div>
              </div>

              <div style={{ backgroundColor: NBE_COLORS.ink, border: `3px solid ${NBE_COLORS.ink}`, borderTop: `9px solid ${NBE_SURFACES.ink.accentText}`, padding: "24px 26px", color: "#FAFAF7", boxShadow: "8px 8px 0px rgba(17,17,17,0.14)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>FY2022–2023 · RATE HIKES</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 72, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.96, marginTop: 10 }}>$721M</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32, marginTop: 12 }}>
                    Interest jumped from $186M in FY22 to $721M in FY23 as money market yields and bank deposit rates soared.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(250,250,247,0.26)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>55× ABOVE FY21</span>
                  <Img src={staticFile("media/nbe/marble_bank_cutout.png")} style={{ width: 68, height: 56, objectFit: "contain" }} />
                </div>
              </div>

              <div style={{ backgroundColor: NBE_COLORS.red, border: `3px solid ${NBE_COLORS.ink}`, padding: "24px 26px", color: "#FFFFFF", boxShadow: "8px 8px 0px rgba(17,17,17,0.14)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, backgroundColor: NBE_COLORS.ink, display: "inline-block", padding: "4px 10px" }}>FY2024 · CYCLE PEAK</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 72, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>$818M</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(255,255,255,0.94)", lineHeight: 1.32, marginTop: 12 }}>
                    Combined interest income hit $818M in FY24 (63× FY21) before settling at $705M in FY25.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,255,255,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>FY25 SETTLED: $705M</span>
                  <Img src={staticFile("media/nbe/cash_brick_cutout.png")} style={{ width: 68, height: 56, objectFit: "contain" }} />
                </div>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.ink}`, borderTop: `6px solid ${NBE_COLORS.red}`, padding: "14px 26px" }}>
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>ACCOUNTING FOOTNOTE</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 800, color: NBE_COLORS.ink }}>COMBINED CORP CASH + CUSTOMER FUNDS — 10-K DOES NOT SPLIT</div>
              </div>
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>PEAK JUMP</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.red }}>63× (FY21 → FY24)</div>
              </div>
            </div>
          </div>
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4146}>
            <SafeKicker label="THE 63× MULTIPLIER · COMBINED TREASURY + CUSTOMER POOL YIELD" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 208,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 32,
              }}
            >
              <SplitFlapCounterNBE
                label="ANNUAL INTEREST INCOME"
                fromValue="$13M"
                toValue="$818M"
                flipFrame={6}
                flipDuration={10}
                tone="paper"
                width={490}
                fontSize={86}
              />
              <SplitFlapCounterNBE
                label="GROWTH MULTIPLE"
                fromValue="1.0×"
                toValue="63×"
                flipFrame={12}
                flipDuration={10}
                tone="red"
                width={420}
                fontSize={86}
              />
              <div
                style={{
                  flex: 1,
                  backgroundColor: "#181B22",
                  border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "24px 28px",
                  color: "#FAFAF7",
                  minHeight: 208,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  STRICT 10-K DENOMINATOR GUARDRAIL
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.04 }}>
                  REPORTED COMBINED ACROSS BOTH POOLS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.3 }}>
                  Combined corp cash + customer funds — Airbnb&apos;s Form 10-K does NOT split the two interest streams apart.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="FY2025 FULL-YEAR INTEREST: $705M"
              caption="After peaking at $818M in FY24, combined interest settled at $705M in FY25 ($520M through 9M 26)."
              left={88}
              bottom={236}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/desk_calculator_cutout.png"
              items={[
                { label: "FY21 FLOOR", value: "$13M" },
                { label: "FY24 PEAK", value: "$818M (63×)", accent: true },
                { label: "FY25 AUDITED", value: "$705M (COMBINED POOL)" },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_interest_rocket (980..1518) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep41/broll/15_filing_archive_folders.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="AUDITED FORM 10-K SERIES · FIVE-YEAR INTEREST INCOME TRAJECTORY"
            badgeText="63× INTEREST SURGE"
            badgeSub="Combined interest income jumped from $13M (FY21) to $818M (FY24) and $705M (FY25)."
            brightness={1.04}
          >
            <BrollFloatingStatChartNBE
              title="COMBINED INTEREST INCOME"
              unitLabel="10-K (POOLED)"
              bars={[
                { label: "FY2021 Floor", value: 13, displayValue: "$13M" },
                { label: "FY2024 Peak", value: 818, displayValue: "$818M", isRed: true },
                { label: "FY2025 Audited", value: 705, displayValue: "$705M", isRed: true },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={128}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4147}>
            <SafeKicker label="THE 63× INTEREST ROCKET SHIP · FY2021 – FY2025 AUDITED SEC 10-K" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 172 }}>
              <StagedMarkerLineChart
                title="AIRBNB INTEREST INCOME SURGED *63×* FROM *$13M* TO *$818M* PEAK"
                subtitle="Combined corp cash + customer funds — 10-K does not split ($M, ABNB FY25 Form 10-K)"
                surface="cream"
                width={1744}
                height={578}
                maxValue={920}
                calloutText="COMBINED CORP CASH + CUSTOMER FUNDS — 10-K DOES NOT SPLIT (FY25: $705M)"
                calloutFrame={-4}
                seed={4147}
                series={[
                  {
                    name: "Combined Interest Income ($M)",
                    isRed: true,
                    revealStartFrame: -18,
                    revealDurationFrames: 18,
                    points: [
                      { label: "FY21", value: 13, displayValue: "$13M" },
                      { label: "FY22", value: 186, displayValue: "$186M" },
                      { label: "FY23", value: 721, displayValue: "$721M" },
                      { label: "FY24", value: 818, displayValue: "$818M" },
                      { label: "FY25", value: 705, displayValue: "$705M" },
                    ],
                  },
                ]}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "FY21 → FY24 PEAK", value: "$13M → $818M (63×)", accent: true },
                { label: "FY25 FULL YEAR", value: "$705M (-14% OFF PEAK)" },
                { label: "DISCLOSURE RULE", value: "COMBINED POOL · NOT SPLIT" },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4148}>
            <SafeKicker label="STRICT ACCOUNTING BOUNDARY · WHAT THE 10-K DOES AND DOES NOT SPLIT" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="ACCOUNTING GUARDRAIL · AIRBNB INC. FY2025 FORM 10-K (INCOME STATEMENT)"
              filingMeta="SEC EDGAR 0001559720-26-000004 · INTEREST INCOME DISCLOSURE SCOPE"
              excerptLines={[
                {
                  text: "Airbnb reports total Interest Income ($818M in FY24; $705M in FY25) as a SINGLE combined line across corporate cash/short-term investments AND customer funds held on behalf of travelers.",
                  highlightPhrase: "SINGLE combined line across corporate cash/short-term investments AND customer funds",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "The Form 10-K does NOT disaggregate how many dollars came solely from host float vs. corporate cash — so forensic rigor demands keeping both pools clearly labeled.",
                  highlightPhrase: "does NOT disaggregate how many dollars came solely from host float",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
              ]}
              marginNote="Keep the denominator 100% honest!"
              x={116}
              y={178}
              width={1688}
              rotationDeg={-0.6}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gavel_cutout.png"
              items={[
                { label: "CORP CASH + STI AVG", value: "~$11.4B (57% OF POOL)" },
                { label: "CUSTOMER FUNDS AVG", value: "~$8.6B (43% OF POOL)", accent: true },
                { label: "10-K REPORTING", value: "COMBINED ($705M FY25)" },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4149}>
            <SafeKicker label="THE $20.0B LIQUID POOL · HOW BIG IS CUSTOMER FLOAT INSIDE THE TOTAL?" tone="red" />
            <MarkerSplitBar
              title="FY25 AVG COMBINED CASH POOL (~$20.0B): *57%* CORP CASH · *43%* CUSTOMER FUNDS"
              subtitle="Combined corp cash + customer funds — 10-K does not split interest income (FY25 quarterly avg pool audit)"
              x={88}
              y={170}
              width={1744}
              height={320}
              surface="cream"
              startFrame={-12}
              seed={4149}
              segments={[
                { label: "Corporate Cash & STI (~$11.4B Avg)", value: 57, displayValue: "57% (~$11.4B)" },
                { label: "Customer Funds Held (~$8.6B Avg)", value: 43, displayValue: "43% (~$8.6B)", isRed: true },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 242,
                backgroundColor: NBE_COLORS.ink,
                border: `3.5px solid ${NBE_COLORS.red}`,
                borderTop: `8px solid ${NBE_COLORS.red}`,
                padding: "20px 28px",
                color: "#FAFAF7",
                boxShadow: "0 16px 34px rgba(17,17,17,0.22)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                  WHERE CUSTOMER FUNDS ARE PARKED · YE25 FORM 10-K NOTE 4
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>
                  $6,959M = $4,727M G-SIB BANKS + $2,164M MMFs + $68M TRANSIT
                </div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.92)", lineHeight: 1.32 }}>
                Even under strict accounting boundaries, customer deposits averaged ~43% of Airbnb&apos;s ~$20B liquid pool across FY25 — parked in money market funds and G-SIB bank deposits.
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "AVG COMBINED POOL", value: "~$20.0B ACROSS FY25" },
                { label: "CUSTOMER FLOAT SHARE", value: "~43% (~$8.6B AVG)", accent: true },
                { label: "CUSTODY VEHICLES", value: "MMFs + G-SIB BANK DEPOSITS" },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_pool_share_audit (1518..1921) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep41/broll/11_aerial_apartment_blocks.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="EARNINGS IMPACT AUDIT · COMBINED INTEREST VS. FY25 NET INCOME"
            badgeText="28.1% OF NET INCOME"
            badgeSub="Combined interest income ($705M) equaled 28.1% of Airbnb's $2.51B FY25 net income."
            brightness={1.06}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/marble_bank_cutout.png"
              label="43% OF $20B POOL"
              sublabel="MMFs + major bank deposits!"
              position="top-right"
              stickerSize={190}
              startFrame={6}
              durationFrames={120}
              seed={4150}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4151}>
            <SafeKicker label="POOL COMPOSITION AUDIT · CUSTOMER FUNDS AVERAGED 43% OF $20B POOL" tone="red" />
            <MarkerDonutChart
              title="*43%* OF AIRBNB'S *$20B* POOL WAS *CUSTOMER FLOAT*"
              subtitle="FY25 quarterly average combined cash pool (Corp Cash+STI ~$11.4B vs Customer Funds ~$8.6B)"
              x={88}
              y={170}
              width={1060}
              height={600}
              surface="cream"
              centerLabel="43%"
              centerSub="AVG FLOAT SHARE"
              startFrame={-12}
              seed={4151}
              slices={[
                { label: "Customer Funds Held (~$8.6B Avg)", value: 43, displayValue: "43% (~$8.6B)", isRed: true },
                { label: "Corporate Cash & STI (~$11.4B Avg)", value: 57, displayValue: "57% (~$11.4B)" },
              ]}
            />
            <div
              style={{
                position: "absolute",
                right: 88,
                top: 214,
                width: 620,
                backgroundColor: NBE_COLORS.ink,
                border: `3px solid ${NBE_COLORS.ink}`,
                borderTop: `9px solid ${NBE_COLORS.red}`,
                padding: "26px 30px",
                color: "#FAFAF7",
                boxShadow: "10px 10px 0px rgba(17,17,17,0.14)",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                YE2025 SEGREGATED CUSTODY MIX (10-K)
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 46, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.0 }}>
                100% LIQUID · ZERO ILLIQUID LOANS
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: "#FAFAF7", borderTop: "2px dashed rgba(250,250,247,0.22)", paddingTop: 12 }}>
                • $4,727M — Major G-SIB Bank Deposits
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: "#FAFAF7" }}>
                • $2,164M — Liquid Money Market Funds
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: "rgba(250,250,247,0.78)" }}>
                • $68M — Payment Receivables in Transit
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 17, fontWeight: 600, color: "rgba(250,250,247,0.82)", borderTop: "2px dashed rgba(250,250,247,0.22)", paddingTop: 10 }}>
                Footnote: Interest income reported combined across corp cash + customer funds; 10-K does not split.
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_wheel_cutout.png"
              items={[
                { label: "AVG CUSTOMER FLOAT", value: "~$8.6B (43% OF POOL)", accent: true },
                { label: "G-SIB BANK DEPOSITS", value: "$4.73B (YE25)" },
                { label: "MONEY MARKET FUNDS", value: "$2.16B (YE25)" },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4152}>
            <SafeKicker label="BOTTOM-LINE WEIGHT · $705M INTEREST = 28.1% OF $2.51B FY25 NET INCOME" tone="red" />
            <MarkerDonutChart
              title="COMBINED INTEREST EQUALED *28.1%* OF *$2.51B* FY25 NET INCOME"
              subtitle="Combined corp cash + customer funds ($705M) vs $2,511M FY25 Net Income — 10-K does not split"
              x={88}
              y={170}
              width={1060}
              height={600}
              surface="ink"
              centerLabel="28.1%"
              centerSub="OF $2.51B NI"
              startFrame={-12}
              seed={4152}
              slices={[
                { label: "Combined Interest Income ($705M)", value: 705, displayValue: "28.1% ($705M)", isRed: true },
                { label: "Remaining Net Income ($1,806M)", value: 1806, displayValue: "71.9% ($1.81B)" },
              ]}
            />
            <div
              style={{
                position: "absolute",
                right: 88,
                top: 214,
                width: 620,
                backgroundColor: "#181B22",
                border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                borderTop: `9px solid ${NBE_SURFACES.ink.accentText}`,
                padding: "26px 30px",
                color: "#FAFAF7",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                FY2025 PROFITABILITY RATIOS (ABNB 10-K)
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.0 }}>
                NOT POCKET CHANGE
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "2px dashed rgba(250,250,247,0.22)", paddingTop: 12 }}>
                • 28.1% of Net Income ($2,511M)
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, color: "#FAFAF7" }}>
                • 27.7% of Operating Income ($2,544M)
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, color: "#FAFAF7" }}>
                • 22.5% of Pre-Tax Income ($3,137M)
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 17, fontWeight: 600, color: "rgba(250,250,247,0.82)", borderTop: "2px dashed rgba(250,250,247,0.22)", paddingTop: 10 }}>
                Combined corp cash + customer funds — 10-K does not split.
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/desk_calculator_cutout.png"
              items={[
                { label: "COMBINED INTEREST (FY25)", value: "$705M", accent: true },
                { label: "FY25 NET INCOME", value: "$2.51B ($2,511M)" },
                { label: "SHARE OF NET INCOME", value: "28.1% (COMBINED)", accent: true },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_winter_profit_cushion (1921..2479) ==================== */}
      <Sequence from={B5.startFrame + S5[0].startFrame} durationInFrames={S5[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep41/broll/12_aerial_city_rooftops.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="OFF-SEASON WINTER QUARTERS · WHEN INTEREST DWARFS OPERATING PROFIT"
          badgeText="4.6× WINTER CUSHION"
          badgeSub="In slow Q1 2025, Airbnb earned $173M in interest vs just $38M in operating profit."
          brightness={1.05}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1100}
            y={170}
            width={720}
            height={224}
            label="Q1 25: $173M INTEREST VS $38M OP INCOME (4.6×)"
            color={NBE_COLORS.red}
            startFrame={8}
            durationFrames={120}
            seed={4153}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[1].startFrame} durationInFrames={S5[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4154}>
            <SafeKicker label="OFF-SEASON CUSHION · WINTER INTEREST VS. OPERATING PROFIT (10-Q)" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <EditorialBarChart
                title="IN SLOW WINTER QUARTERS, *INTEREST* TOWERED OVER *OPERATING PROFIT*"
                subtitle="Combined corp cash + customer funds interest income vs GAAP Operating Income (ABNB Q1 2025 & Q1 2026 Form 10-Q)"
                rows={[
                  {
                    label: "Q1 2025 Combined Interest Income",
                    value: 173,
                    displayValue: "$173M (4.6×)",
                    isRed: true,
                    note: "4.6× Q1 2025 operating profit",
                  },
                  {
                    label: "Q1 2025 GAAP Operating Income",
                    value: 38,
                    displayValue: "$38M",
                    note: "Slow winter travel quarter",
                  },
                  {
                    label: "Q1 2026 Combined Interest Income",
                    value: 155,
                    displayValue: "$155M (1.8×)",
                    isRed: true,
                    note: "1.8× Q1 2026 operating profit",
                  },
                  {
                    label: "Q1 2026 GAAP Operating Income",
                    value: 86,
                    displayValue: "$86M",
                    note: "Improved off-season operations",
                  },
                ]}
                maxValue={195}
                surface="cream"
                framed={false}
                width={1744}
                height={575}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={4154}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "Q1 25 RATIO", value: "$173M VS $38M (4.6×)", accent: true },
                { label: "Q1 26 RATIO", value: "$155M VS $86M (1.8×)", accent: true },
                { label: "SCOPE NOTE", value: "COMBINED CASH + FLOAT" },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[2].startFrame} durationInFrames={S5[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4155}>
            <SafeKicker label="Q1 2025 WINTER SHOCK · INTEREST CARRIED THE SLOWEST QUARTER" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard tag="Q1 2025 INTEREST" sub="Combined cash + float pool" accent="red" width={510} startFrame={-12}>
                $173M
              </HeroMetricCard>
              <HeroMetricCard tag="Q1 2025 OP INCOME" sub="Core off-season operations" accent="light" width={510} startFrame={-12}>
                $38M
              </HeroMetricCard>
              <HeroMetricCard tag="WINTER MULTIPLIER" sub="Interest beat OpInc 4.6×!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  4.6×
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/desk_calculator_cutout.png"
              tag="REPEATED IN WINTER Q1 2026"
              caption="One year later in Q1 2026, $155M of combined interest still ran 1.8× higher than $86M of operating profit."
              left={88}
              bottom={236}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="COUNTER-SEASONAL BALLAST"
              caption="Exactly when winter travel slows down, early summer bookings refill the vault and cushion quarterly earnings."
              right={88}
              bottom={236}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "Q1 25 INTEREST / OPINC", value: "4.6× ($173M / $38M)", accent: true },
                { label: "Q1 26 INTEREST / OPINC", value: "1.8× ($155M / $86M)" },
                { label: "NEXT PUZZLE", value: "RIVAL DEBT DRAG?" },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[3].startFrame} durationInFrames={S5[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4156}>
            <SafeKicker label="THE YIELD CUSHION SUMMARY · THREE AUDITED RATIOS" tone="ink" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              x={724}
              y={204}
              cutoutWidth={432}
              rotationDeg={-2.5}
              startFrame={-10}
              callouts={[
                {
                  fromX: 548,
                  fromY: 356,
                  toX: 742,
                  toY: 382,
                  label: "FY25 NET INCOME SHARE: 28.1%",
                  noteX: 96,
                  noteY: 224,
                  curveOffset: -24,
                  startFrame: -16,
                },
                {
                  fromX: 1270,
                  fromY: 308,
                  toX: 1126,
                  toY: 358,
                  label: "Q1 25 CUSHION: 4.6× OP INCOME",
                  noteX: 1292,
                  noteY: 222,
                  curveOffset: 24,
                  startFrame: -12,
                },
                {
                  fromX: 1260,
                  fromY: 528,
                  toX: 1110,
                  toY: 492,
                  label: "Q1 26 CUSHION: 1.8× OP INCOME",
                  noteX: 1292,
                  noteY: 492,
                  curveOffset: -24,
                  startFrame: -8,
                },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 238,
                backgroundColor: NBE_COLORS.ink,
                borderLeft: `9px solid ${NBE_COLORS.red}`,
                padding: "16px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 27, fontStyle: "italic", fontWeight: 700, color: "#FAFAF7" }}>
                Rival travel giants hold $10B–$15B in customer float too — yet their balance sheets bleed net interest.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                CHAPTER 04 SHOWDOWN
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/mint_scale_cutout.png"
              items={[
                { label: "AIRBNB FY25 INTEREST", value: "$705M (COMBINED)" },
                { label: "RIVAL FLOAT SCALE", value: "BKNG $10.1B · EXPE $15.4B" },
                { label: "THE PARADOX", value: "WHY ONLY ABNB KEEPS SURPLUS", accent: true },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[4].startFrame} durationInFrames={S5[4].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4157}>
              <SafeKicker label="OPEN LOOP #2 · BOOKING & EXPEDIA HOLD BILLIONS TOO — SO WHY DO THEY BLEED?" tone="ink" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 202,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "stretch",
                  gap: 36,
                }}
              >
                <HeroMetricCard tag="AIRBNB (ABNB)" sub="Keeps its interest surplus!" accent="light" width={510} startFrame={-12}>
                  +$703M
                </HeroMetricCard>
                <HeroMetricCard tag="BOOKING (BKNG)" sub="$10.12B peak float — still red" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    -$696M
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="MARRIOTT (MAR)" sub="Heavy borrowing wipes yield" accent="light" width={510} startFrame={-12}>
                  -$767M
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/mint_scale_cutout.png"
                tag="NEXT CHAPTER: THE TRAVEL GIANT SHOWDOWN"
                caption="Compare ABNB, EXPE, BKNG, and MAR side by side — the secret hides on the liability side of the ledger."
                left={88}
                bottom={236}
                width={1744}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/vault_clamp_cutout.png"
                items={[
                  { label: "ABNB FY25 NET INT", value: "+$703M SURPLUS", accent: true },
                  { label: "RIVAL NET INTEREST", value: "ALL THREE NEGATIVE" },
                  { label: "UP NEXT", value: "CH04 · LIABILITY SHOWDOWN" },
                ]}
                bottom={88}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
