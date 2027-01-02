import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { FloatYieldLedgerBoard } from "../../../components/nbe/FloatYieldLedgerBoard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerSplitBar,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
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

const CH04 = getEp41Chapter("ch04"); // 2563f (85.4s)
const B1 = getBeat(CH04, "b01_open_loop_two"); // 0..580 (580f)
const B2 = getBeat(CH04, "b02_debt_load_contrast"); // 580..1100 (520f)
const B3 = getBeat(CH04, "b03_net_interest_scoreboard"); // 1100..1546 (446f)
const B4 = getBeat(CH04, "b04_airbnb_clean_sheet"); // 1546..2047 (501f)
const B5 = getBeat(CH04, "b05_segregated_safety_check"); // 2047..2563 (516f)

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

const S1 = sliceWithLead(B1, 135); // [135, 112, 111, 111, 111] = 580f
const S2 = sliceWithLead(B2, 135); // [135, 129, 128, 128] = 520f
const S3 = sliceWithLead(B3, 135); // [135, 104, 104, 103] = 446f
const S4 = sliceWithLead(B4, 135); // [135, 122, 122, 122] = 501f
const S5 = sliceWithLead(B5, 135); // [135, 127, 127, 127] = 516f

/**
 * Disjoint single-mount fullbleed daylight B-roll clips for Ep41Ch04 (5 clips x 135f = 675f, 26.34% of 2563f):
 * S1[0](135f, 04) + S2[0](135f, 16) + S3[0](135f, 03) + S4[0](135f, 01) + S5[0](135f, 02) = 675f.
 * Zero overlap with Ch03 (11..15) and zero overlap with Ch05 (05..08).
 */
export const brollDurationFrames = 675;

export const Ep41Ch04: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[4].startFrame + 8, src: "audio/sfx/metal_clank.wav", volume: 0.17, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 8, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 8, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[3].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + S5[1].startFrame + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B5.startFrame + S5[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B5.startFrame + S5[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B5.startFrame - 12, endFrame: B5.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_open_loop_two (0..580) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep41/broll/04_resort_pool_umbrellas.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="TRAVEL GIANT SHOWDOWN · ALL THREE OTAS HOLD $10B+ AT SUMMER PEAK"
          badgeText="$15.4B · $12.2B · $10.1B"
          badgeSub="Expedia and Booking hold massive prepaid float too — yet only Airbnb nets positive interest."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="Q2 2026 PEAK CUSTOMER FLOAT"
            unitLabel="SEC 10-Q"
            bars={[
              { label: "Expedia Deferred Bookings", value: 15.43, displayValue: "$15.43B" },
              { label: "Airbnb Funds Held", value: 12.22, displayValue: "$12.22B", isRed: true },
              { label: "Booking Deferred Bookings", value: 10.12, displayValue: "$10.12B" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={128}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4160}>
              <SafeKicker label="THE TRAVEL FLOAT LEAGUE TABLE · Q2 2026 PEAK PREPAID BALANCES" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 174 }}>
                <EditorialBarChart
                  title="RIVALS HOLD *$10B–$15B* IN *PREPAID BOOKINGS* TOO"
                  subtitle="Deferred merchant bookings (EXPE, BKNG) & customer funds held (ABNB) as of Q2 2026 10-Q; MAR current loyalty (YE25 10-K)"
                  rows={[
                    {
                      label: "Expedia (EXPE) — Deferred Merchant Bookings",
                      value: 15.43,
                      displayValue: "$15.43B",
                      note: "Largest prepaid booking float in travel",
                    },
                    {
                      label: "Airbnb (ABNB) — Customer Funds Held",
                      value: 12.22,
                      displayValue: "$12.22B",
                      isRed: true,
                      note: "100% segregated 1:1 cash & MMFs",
                    },
                    {
                      label: "Booking (BKNG) — Deferred Merchant Bookings",
                      value: 10.12,
                      displayValue: "$10.12B",
                      note: "Up from $5.27B at YE25",
                    },
                    {
                      label: "Marriott (MAR) — Current Loyalty Float (YE25)",
                      value: 3.5,
                      displayValue: "$3.50B",
                      note: "Franchisor · owns/leases 51 of 9,805 hotels",
                    },
                  ]}
                  maxValue={17.5}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={575}
                  startFrame={-12}
                  rowStaggerFrames={5}
                  barDurationFrames={14}
                  seed={4160}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/boarding_pass_cutout.png"
                items={[
                  { label: "EXPEDIA PEAK FLOAT", value: "$15.43B (Q2 26)" },
                  { label: "AIRBNB PEAK FLOAT", value: "$12.22B (Q2 26)", accent: true },
                  { label: "BOOKING PEAK FLOAT", value: "$10.12B (Q2 26)" },
                ]}
                bottom={88}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4161}>
            <SafeKicker label="THE INDUSTRY PUZZLE · SAME PREPAID FLOAT, OPPOSITE INTEREST OUTCOME" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 26,
              }}
            >
              <div style={{ backgroundColor: "#181B22", border: "3px solid rgba(250,250,247,0.30)", borderTop: "9px solid rgba(250,250,247,0.72)", padding: "24px 26px", color: "#FAFAF7", minHeight: 376, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.76)" }}>EXPEDIA (EXPE)</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>$15.43B FLOAT</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32, marginTop: 12 }}>
                    Holds more summer prepaid bookings than Airbnb — yet finished FY25 at negative -$44M net interest.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: "rgba(250,250,247,0.82)", borderTop: "2px dashed rgba(250,250,247,0.22)", paddingTop: 12 }}>
                  FY25 NET INTEREST: -$44M
                </div>
              </div>

              <div style={{ backgroundColor: "#181B22", border: "3px solid rgba(250,250,247,0.30)", borderTop: "9px solid rgba(250,250,247,0.72)", padding: "24px 26px", color: "#FAFAF7", minHeight: 376, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.76)" }}>BOOKING (BKNG)</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>$10.12B FLOAT</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32, marginTop: 12 }}>
                    Earned $921M of interest income in FY25 — yet still finished deep in the red at -$696M net interest.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: "rgba(250,250,247,0.82)", borderTop: "2px dashed rgba(250,250,247,0.22)", paddingTop: 12 }}>
                  FY25 NET INTEREST: -$696M
                </div>
              </div>

              <div style={{ backgroundColor: "#181B22", border: `3.5px solid ${NBE_SURFACES.ink.accentText}`, borderTop: `9px solid ${NBE_SURFACES.ink.accentText}`, padding: "24px 26px", color: "#FAFAF7", minHeight: 376, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>AIRBNB (ABNB)</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>$12.22B FLOAT</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.92)", lineHeight: 1.32, marginTop: 12 }}>
                    The ONLY giant in this peer group keeping a positive net interest surplus (+$703M in FY25).
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 12 }}>
                  FY25 NET INTEREST: +$703M
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/mint_scale_cutout.png"
              items={[
                { label: "ALL THREE OTAS", value: "$10B+ PEAK FLOAT" },
                { label: "ONLY NET EARNER", value: "AIRBNB (+$703M FY25)", accent: true },
                { label: "WHERE THE ANSWER HIDES", value: "LIABILITY SIDE OF LEDGER" },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4162}>
            <SafeKicker label="THE PREPAID PARADOX · COLLECTING FLOAT ISN'T ENOUGH BY ITSELF" tone="ink" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/boarding_pass_cutout.png"
              x={724}
              y={204}
              cutoutWidth={432}
              rotationDeg={-3}
              startFrame={-10}
              callouts={[
                {
                  fromX: 548,
                  fromY: 356,
                  toX: 742,
                  toY: 382,
                  label: "EXPE Q2 26: $15.43B DEFERRED",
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
                  label: "BKNG Q2 26: $10.12B DEFERRED",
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
                  label: "YET BOTH POST NEGATIVE NET INT!",
                  noteX: 1292,
                  noteY: 492,
                  curveOffset: -24,
                  startFrame: -8,
                },
              ]}
            />
            <div style={{ position: "absolute", left: 88, right: 88, bottom: 238, backgroundColor: NBE_COLORS.ink, borderLeft: `9px solid ${NBE_COLORS.red}`, padding: "16px 26px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 27, fontStyle: "italic", fontWeight: 700, color: "#FAFAF7" }}>
                Flip the balance sheet over to corporate debt, and the entire mystery resolves instantly.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                LIABILITY SIDE AUDIT
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_clamp_cutout.png"
              items={[
                { label: "BKNG DEBT LOAD", value: "$18.74B (FY25 10-K)" },
                { label: "MAR DEBT LOAD", value: "$16.20B (FY25 10-K)" },
                { label: "ABNB YE25 DEBT", value: "$2.00B (0% CONVERTIBLES)", accent: true },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4163}>
            <SafeKicker label="THE FLOAT PARADOX · WHY PREPAID BILLIONS STILL TURN NEGATIVE" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 32,
              }}
            >
              <SplitFlapCounterNBE
                label="RIVAL PREPAID FLOAT"
                fromValue="$10B–$15B"
                toValue="NEGATIVE"
                flipFrame={6}
                flipDuration={10}
                tone="ink"
                width={520}
                fontSize={78}
              />
              <div
                style={{
                  flex: 1,
                  backgroundColor: NBE_COLORS.ink,
                  border: "3.5px solid #FFFFFF",
                  padding: "26px 32px",
                  color: "#FAFAF7",
                  minHeight: 208,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  THE HIDDEN DIFFERENCE
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
                  FLOAT EARNS YIELD — CORPORATE DEBT EATS IT ALIVE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.90)" }}>
                  Heavy borrowing bills chew straight through rival treasury income before a single dollar reaches net profit.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/mint_scale_cutout.png"
              tag="CHECK THE LIABILITY SIDE NEXT"
              caption="Compare Airbnb's $2M cash interest bill against Booking's $1.62B and Marriott's $809M annual debt drag."
              left={88}
              bottom={236}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_clamp_cutout.png"
              items={[
                { label: "ABNB CASH INT (FY25)", value: "$2M ON $2B DEBT", accent: true },
                { label: "BKNG INT EXPENSE", value: "-$1.62B ON $18.74B DEBT" },
                { label: "MAR INT EXPENSE", value: "-$809M ON $16.20B DEBT" },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_debt_load_contrast (580..1100) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep41/broll/16_sunlit_library_corridor.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="THE LIABILITY SIDE OF THE LEDGER · DEBT BILLS VS. FLOAT YIELD"
            badgeText="$1.62B DEBT BILL"
            badgeSub="Booking earned $921M on cash — then paid $1.62B in interest on $18.74B of debt."
            brightness={1.06}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/vault_clamp_cutout.png"
              label="DEBT WIPED OUT FLOAT"
              sublabel="BKNG paid $1.62B on $18.74B debt!"
              position="top-right"
              stickerSize={190}
              startFrame={6}
              durationFrames={120}
              seed={4164}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* PROMOTED VAULT BOARD REUSE: FloatYieldLedgerBoard adapted to EP41 peer debt vs float spread */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4165}>
            <SafeKicker label="PROMOTED FORENSIC BOARD · AIRBNB CLEAN SHEET VS. RIVAL DEBT BILLS (FY25)" tone="red" />
            <div style={{ position: "absolute", left: 130, top: 150 }}>
              <FloatYieldLedgerBoard
                auditFileTag="AUDIT FILE · EP41"
                sourceTag="FY2025 SEC FORM 10-K FILINGS · ABNB · EXPE · BKNG · MAR"
                modelBadge="FLOAT YIELD VS. DEBT DRAG"
                headline="Airbnb Paid *$2M* Cash Interest vs. Rival *$809M–$1.62B* Debt Bills"
                leftStageTitle="STAGE 1 · AIRBNB CLEAN SHEET (YE25)"
                rightStageTitle="STAGE 2 · PEER DEBT & INTEREST BILLS"
                conduitTop="$2M INT"
                conduitBottom="0% NOTES"
                floatRows={[
                  {
                    label: "AIRBNB YE25 DEBT LOAD",
                    value: "$2.00B",
                    sub: "$1,999M carrying value · 0% convertible notes",
                    accent: true,
                  },
                  {
                    label: "FY25 CASH INTEREST PAID",
                    value: "$2M / YR",
                    sub: "Minimal cash debt service (FY24–FY25 10-K)",
                    accent: true,
                  },
                  {
                    label: "FY25 COMBINED INTEREST INC.",
                    value: "+$705M",
                    sub: "Corp cash + 43% avg float → +$703M net surplus",
                  },
                ]}
                spreadBars={[
                  {
                    label: "AIRBNB (ABNB)",
                    sublabel: "$2.00B 0% convertibles",
                    ratePct: 0.1,
                    rateLabel: "0.1%",
                    annualCostLabel: "$2M / YR",
                    isHeroZero: true,
                  },
                  {
                    label: "EXPEDIA (EXPE)",
                    sublabel: "$6.16B total debt",
                    ratePct: 4.85,
                    rateLabel: "$6.16B",
                    annualCostLabel: "-$299M / YR",
                  },
                  {
                    label: "MARRIOTT (MAR)",
                    sublabel: "$16.20B total debt",
                    ratePct: 6.4,
                    rateLabel: "$16.20B",
                    annualCostLabel: "-$809M / YR",
                    isRed: true,
                  },
                  {
                    label: "BOOKING (BKNG)",
                    sublabel: "$18.74B total debt",
                    ratePct: 8.6,
                    rateLabel: "$18.74B",
                    annualCostLabel: "-$1.62B / YR",
                    isRed: true,
                  },
                ]}
                settlementMetrics={[
                  { label: "ABNB NET INTEREST", value: "+$703M", sub: "Only net earner in peer group", isRed: true },
                  { label: "BKNG DEBT EXPENSE", value: "-$1.62B", sub: "Wiped out $921M interest income" },
                  { label: "MAR DEBT EXPENSE", value: "-$809M", sub: "Only $42M interest income offset", isRed: true },
                ]}
                stampLabel="DEBT WIPES OUT FLOAT"
                stampSub="FY2025 AUDITED 10-K"
                footerLeft="ABNB FY25 10-K: $2M cash interest on $2B 0% convertibles (refinanced Mar 2026)"
                footerRight="BKNG -$1,617M · MAR -$809M · EXPE -$299M INT. EXPENSE"
                leftCutoutSrc="media/ep41/key_lockbox_cutout.png"
                rightCutoutSrc="media/nbe/vault_wheel_cutout.png"
                startFrame={-24}
                stampFrame={10}
                width={1660}
              />
            </div>
            <ContrastPenTag
              text="808× higher debt bill at Booking!"
              right={88}
              top={106}
              fontSize={34}
              rotateDeg={-1.2}
              startFrame={10}
              tone="red"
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
            { frame: 64, fx: 980, fy: 544, zoom: 1.04 },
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
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: NBE_COLORS.ink, color: "#FFFFFF", borderLeft: `10px solid ${NBE_COLORS.red}`, padding: "16px 26px" }}>
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  BOOKING HOLDINGS (BKNG) · FY2025 FORM 10-K INTEREST LEDGER
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, lineHeight: 1.0, marginTop: 4 }}>
                  EARNED $921M ON CASH — LOST IT ALL TO $18.74B OF DEBT
                </div>
              </div>
              <div style={{ backgroundColor: NBE_COLORS.red, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, padding: "8px 16px" }}>
                NET: -$696M
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, alignItems: "stretch" }}>
              <div style={{ backgroundColor: "#FFFFFF", border: `3px solid ${NBE_COLORS.ink}`, borderTop: `9px solid ${NBE_COLORS.ink}`, padding: "24px 26px", boxShadow: "8px 8px 0px rgba(17,17,17,0.10)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted }}>LINE 01 · INTEREST INCOME</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 70, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>+$921M</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 12 }}>
                    Booking actually earned MORE gross interest income than Airbnb ($921M vs $705M) from its cash &amp; float pool.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 12 }}>
                  GROSS TREASURY RETURN
                </div>
              </div>

              <div style={{ backgroundColor: NBE_COLORS.ink, border: `3px solid ${NBE_COLORS.red}`, borderTop: `9px solid ${NBE_COLORS.red}`, padding: "24px 26px", color: "#FAFAF7", boxShadow: "8px 8px 0px rgba(17,17,17,0.14)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>LINE 02 · INTEREST EXPENSE</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 70, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.96, marginTop: 10 }}>-$1,617M</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32, marginTop: 12 }}>
                    Carrying $18.74 billion of corporate debt generated a $1.62 billion annual interest expense bill to bondholders.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 12 }}>
                  $18.74B CORPORATE DEBT LOAD
                </div>
              </div>

              <div style={{ backgroundColor: NBE_COLORS.red, border: `3px solid ${NBE_COLORS.ink}`, padding: "24px 26px", color: "#FFFFFF", boxShadow: "8px 8px 0px rgba(17,17,17,0.14)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, backgroundColor: NBE_COLORS.ink, display: "inline-block", padding: "4px 10px" }}>LINE 03 · NET RESULT</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 70, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>-$696M</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(255,255,255,0.94)", lineHeight: 1.32, marginTop: 12 }}>
                    The debt bill swallowed 100% of Booking&apos;s float yield — plus another $696 million on top.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF", borderTop: "2px dashed rgba(255,255,255,0.34)", paddingTop: 12 }}>
                  FLOAT COMPLETELY WIPED OUT
                </div>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.ink}`, borderTop: `6px solid ${NBE_COLORS.red}`, padding: "14px 26px" }}>
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>BKNG INTEREST EARNED</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink }}>+$921M (FY25)</div>
              </div>
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>BKNG INTEREST PAID</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.red }}>-$1,617M ($1.62B)</div>
              </div>
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>NET INTEREST LINE</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.red }}>-$696M DEFICIT</div>
              </div>
            </div>
          </div>
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4166}>
            <SafeKicker label="THE DEBT-TO-FLOAT OFFSET · WHY BORROWING ERASED BOOKING'S YIELD" tone="red" />
            <MarkerSplitBar
              title="BOOKING FY25 INTEREST BILL ($1,617M): *57%* OFFSET BY YIELD · *43%* NET BLEED"
              subtitle="Booking Holdings FY25 Form 10-K: +$921M interest income covered only 57% of -$1,617M interest expense, leaving -$696M net drain"
              x={88}
              y={170}
              width={1744}
              height={320}
              surface="ink"
              startFrame={-12}
              seed={4166}
              segments={[
                { label: "Offset by Interest Income ($921M)", value: 921, displayValue: "57% OFFSET ($921M)" },
                { label: "Net Interest Deficit (-$696M)", value: 696, displayValue: "43% BLEED (-$696M)", isRed: true },
              ]}
            />
            <div style={{ position: "absolute", left: 88, right: 88, bottom: 242, backgroundColor: "#181B22", border: `3px solid ${NBE_SURFACES.ink.accentText}`, padding: "20px 28px", color: "#FAFAF7" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, marginBottom: 6 }}>
                SAME PATTERN AT EXPEDIA &amp; MARRIOTT
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.92)", lineHeight: 1.32 }}>
                Expedia earned $255M but paid $299M on $6.16B debt (-$44M net). Marriott earned $42M but paid $809M on $16.20B debt (-$767M net).
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_clamp_cutout.png"
              items={[
                { label: "BKNG NET INTEREST", value: "-$696M DEFICIT" },
                { label: "EXPE NET INTEREST", value: "-$44M DEFICIT" },
                { label: "MAR NET INTEREST", value: "-$767M DEFICIT", accent: true },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_net_interest_scoreboard (1100..1546) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep41/broll/03_coastal_cliff_villas.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="FY2025 SEC 10-K SCOREBOARD · FOUR TRAVEL GIANTS SIDE BY SIDE"
            badgeText="+$703M VS -$767M"
            badgeSub="Put audited FY25 net interest side by side and a $1.47B swing jumps off the page."
            brightness={1.06}
          >
            <BrollRedMarkerSpotNBE
              kind="circle"
              x={1140}
              y={176}
              width={660}
              height={224}
              label="ONLY ONE GIANT IN POSITIVE TERRITORY"
              color={NBE_COLORS.red}
              startFrame={8}
              durationFrames={120}
              seed={4167}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4168}>
            <SafeKicker label="FY2025 AUDITED NET INTEREST SCOREBOARD · ABNB VS. EXPE, BKNG & MAR" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <EditorialBarChart
                title="AIRBNB WAS THE *ONLY TRAVEL GIANT* WITH *POSITIVE* NET INTEREST"
                subtitle="FY2025 Net Interest Income / (Expense) from audited SEC Form 10-K filings (magnitude shown; sign labeled)"
                rows={[
                  {
                    label: "Airbnb (ABNB)",
                    value: 703,
                    displayValue: "+$703M",
                    isRed: true,
                    note: "+$705M Inc / -$2M Exp · ONLY positive",
                  },
                  {
                    label: "Expedia (EXPE)",
                    value: 44,
                    displayValue: "-$44M",
                    note: "+$255M Inc / -$299M Exp ($6.16B debt)",
                  },
                  {
                    label: "Booking (BKNG)",
                    value: 696,
                    displayValue: "-$696M",
                    note: "+$921M Inc / -$1.62B Exp ($18.74B debt)",
                  },
                  {
                    label: "Marriott (MAR)",
                    value: 767,
                    displayValue: "-$767M",
                    note: "+$42M Inc / -$809M Exp ($16.20B debt)",
                  },
                ]}
                maxValue={860}
                surface="cream"
                framed={false}
                width={1744}
                height={575}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={4168}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/mint_scale_cutout.png"
              items={[
                { label: "AIRBNB (ABNB)", value: "+$703M SURPLUS", accent: true },
                { label: "BOOKING / EXPEDIA", value: "-$696M / -$44M" },
                { label: "MARRIOTT (MAR)", value: "-$767M NET BLEED" },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4169}>
            <SafeKicker label="FULL FOUR-COMPANY AUDIT TABLE · DEBT LOAD DRIVES NET INTEREST" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 192,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
              }}
            >
              {[
                { name: "AIRBNB (ABNB)", debt: "$2.00B (0% Conv.)", inc: "+$705M", exp: "-$2M cash", net: "+$703M", accent: true, note: "Combined corp cash + customer float" },
                { name: "EXPEDIA (EXPE)", debt: "$6.16B Debt", inc: "+$255M", exp: "-$299M", net: "-$44M", accent: false, note: "$15.43B Q2 26 deferred bookings" },
                { name: "BOOKING (BKNG)", debt: "$18.74B Debt", inc: "+$921M", exp: "-$1,617M", net: "-$696M", accent: false, note: "$10.12B Q2 26 deferred bookings" },
                { name: "MARRIOTT (MAR)", debt: "$16.20B Debt", inc: "+$42M", exp: "-$809M", net: "-$767M", accent: false, note: "Franchisor: owns/leases 51 of 9,805 hotels" },
              ].map((co) => (
                <div
                  key={co.name}
                  style={{
                    backgroundColor: "#181B22",
                    border: `3px solid ${co.accent ? NBE_SURFACES.ink.accentText : "rgba(250,250,247,0.26)"}`,
                    borderLeft: `10px solid ${co.accent ? NBE_SURFACES.ink.accentText : "rgba(250,250,247,0.65)"}`,
                    padding: "20px 26px",
                    color: "#FAFAF7",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: 246,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: co.accent ? NBE_SURFACES.ink.accentText : "#FFFFFF" }}>
                      {co.name}
                    </span>
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, color: "rgba(250,250,247,0.74)" }}>
                      {co.debt}
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 10 }}>
                    <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 800, color: co.accent ? NBE_SURFACES.ink.accentText : "#FFFFFF", lineHeight: 0.96 }}>
                      {co.net}
                    </span>
                    <div style={{ textAlign: "right", fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: "rgba(250,250,247,0.86)" }}>
                      <div>INC: {co.inc}</div>
                      <div>EXP: {co.exp}</div>
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 18, fontWeight: 600, color: "rgba(250,250,247,0.78)", borderTop: "1.5px dashed rgba(250,250,247,0.20)", paddingTop: 10 }}>
                    {co.note}
                  </div>
                </div>
              ))}
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/desk_calculator_cutout.png"
              items={[
                { label: "ABNB VS BKNG SWING", value: "+$1.40B / YR ADVANTAGE", accent: true },
                { label: "ABNB VS MAR SWING", value: "+$1.47B / YR ADVANTAGE", accent: true },
                { label: "DATA SOURCE", value: "FY2025 SEC FORM 10-K" },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4170}>
            <SafeKicker label="THE $1.47 BILLION SPREAD · WHY AIRBNB STANDS ALONE" tone="ink" />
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
              <HeroMetricCard tag="AIRBNB (ABNB)" sub="Only net interest winner!" accent="light" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={8}>
                  +$703M
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="BOOKING (BKNG)" sub="$18.74B debt wipes yield" accent="ink" width={510} startFrame={-12}>
                -$696M
              </HeroMetricCard>
              <HeroMetricCard tag="MARRIOTT (MAR)" sub="$16.20B debt drains cash" accent="ink" width={510} startFrame={-12}>
                -$767M
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="AIRBNB COLLECTS INTEREST"
              caption="Minimal debt service let Airbnb pocket $703M of net interest surplus across FY25."
              left={88}
              bottom={236}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/vault_clamp_cutout.png"
              tag="RIVALS PAY BONDHOLDERS"
              caption="Booking, Expedia, and Marriott combined bled more than $1.5B in net interest over the exact same year."
              right={88}
              bottom={236}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/mint_scale_cutout.png"
              items={[
                { label: "ABNB NET INTEREST", value: "+$703M", accent: true },
                { label: "BKNG + EXPE + MAR", value: "-$1,507M COMBINED BLEED" },
                { label: "NEXT AUDIT", value: "ABNB 0% CONVERTIBLE NOTES" },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_airbnb_clean_sheet (1546..2047) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep41/broll/01_white_villa_daylight.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="AIRBNB'S CLEAN BALANCE SHEET · $2B OF 0% CONVERTIBLE NOTES (YE25)"
            badgeText="$2M CASH INTEREST"
            badgeSub="Against $705M in interest income, Airbnb paid only $2M cash interest all year."
            brightness={1.06}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/cash_brick_cutout.png"
              label="0.00% CONVERTIBLES"
              sublabel="Only $2M cash interest in FY25!"
              position="top-right"
              stickerSize={190}
              startFrame={6}
              durationFrames={120}
              seed={4171}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4172}>
            <SafeKicker label="SEC 10-K DEBT FOOTNOTE · HOW AIRBNB PAID JUST $2M CASH INTEREST" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="AIRBNB INC. FY2025 FORM 10-K · DEBT & CASH FLOW SUPPLEMENTAL DISCLOSURES"
              filingMeta="SEC EDGAR 0001559720-26-000004 · 0.00% CONVERTIBLE SENIOR NOTES DUE MAR 2026"
              excerptLines={[
                {
                  text: "As of December 31, 2025, Airbnb's primary balance-sheet debt consisted of $2.00 billion ($1,999M carrying value) in 0.00% Convertible Senior Notes maturing March 15, 2026.",
                  highlightPhrase: "$2.00 billion ($1,999M carrying value) in 0.00% Convertible Senior Notes",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "Cash paid for interest totaled just $2 million across FY24 and FY25 — letting Airbnb pocket a +$703 million net interest surplus instead of paying bondholders.",
                  highlightPhrase: "Cash paid for interest totaled just $2 million across FY24 and FY25",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
              ]}
              marginNote="$705M earned vs $2M cash paid!"
              x={116}
              y={178}
              width={1688}
              rotationDeg={-0.6}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/office_stamp_cutout.png"
              items={[
                { label: "YE25 MAIN DEBT", value: "$2.00B AT 0.00% COUPON" },
                { label: "FY25 CASH INT PAID", value: "$2M TOTAL ALL YEAR", accent: true },
                { label: "FY25 NET SURPLUS", value: "+$703M KEPT IN-HOUSE", accent: true },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4173}>
            <SafeKicker label="THE MODEL FLIP · RECEIVING INTEREST INSTEAD OF PAYING BONDHOLDERS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 206,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 32,
              }}
            >
              <SplitFlapCounterNBE
                label="ANNUAL CASH INT PAID"
                fromValue="$809M"
                toValue="$2M"
                flipFrame={6}
                flipDuration={10}
                tone="paper"
                width={470}
                fontSize={86}
              />
              <SplitFlapCounterNBE
                label="FY25 NET INTEREST"
                fromValue="-$767M"
                toValue="+$703M"
                flipFrame={12}
                flipDuration={10}
                tone="red"
                width={500}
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
                  STRUCTURAL FINANCING EDGE
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.0 }}>
                  +$1.47B ANNUAL SWING VS. MARRIOTT
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.3 }}>
                  While leveraged peers send hundreds of millions to lenders, Airbnb&apos;s clean balance sheet turns treasury cash into pure profit ballast.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="BONDHOLDERS GOT $2M — AIRBNB KEPT $703M"
              caption="Note: Airbnb refinanced its $2B 0% convertibles in Mar 2026 via $2.5B senior notes — audited in Chapter 06."
              left={88}
              bottom={236}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "FY25 INTEREST INCOME", value: "+$705M (COMBINED)" },
                { label: "FY25 CASH INTEREST", value: "-$2M (0% CONVERTIBLES)" },
                { label: "FY25 NET INTEREST", value: "+$703M SURPLUS", accent: true },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4174}>
            <SafeKicker label="THE SURPLUS BRIDGE · HOW AIRBNB KEPT 99.7% OF GROSS INTEREST (FY25)" tone="red" />
            <MarkerWaterfallChart
              title="AIRBNB KEPT *99.7%* OF ITS *$705M* INTEREST INCOME IN FY25"
              subtitle="Audited FY2025 SEC Form 10-K bridge: +$705M combined interest income minus $2M cash interest paid = +$703M surplus"
              surface="cream"
              x={88}
              y={174}
              width={1744}
              height={572}
              startFrame={-12}
              seed={4174}
              steps={[
                { label: "Combined Int. Inc.", delta: 705, displayValue: "+$705M", kind: "start" },
                { label: "Cash Int. Paid", delta: -2, displayValue: "-$2M", kind: "negative" },
                { label: "FY25 Net Surplus", delta: 703, displayValue: "+$703M", kind: "total", isRed: true },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "GROSS INTEREST (COMBINED)", value: "+$705M (FY25)" },
                { label: "CASH DEBT SERVICE", value: "-$2M (0.3% DRAIN)" },
                { label: "NET INTEREST KEPT", value: "+$703M (99.7% KEPT)", accent: true },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_segregated_safety_check (2047..2563) ==================== */}
      <Sequence from={B5.startFrame + S5[0].startFrame} durationInFrames={S5[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep41/broll/02_courtyard_villa_pool.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="SEGREGATED CUSTODY CHECK · EXPEDIA VS. AIRBNB 1:1 VAULT (Q2 2026)"
          badgeText="100% 1:1 SEGREGATED"
          badgeSub="Airbnb locks $12.22B customer cash 1:1 — completely apart from its $12.07B corporate war chest."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="Q2 2026 CASH COVERAGE CHECK"
            unitLabel="SEC 10-Q"
            bars={[
              { label: "EXPE Deferred Bookings", value: 15.43, displayValue: "$15.43B" },
              { label: "EXPE Cash + Restr. + STI", value: 9.53, displayValue: "$9.53B" },
              { label: "ABNB 1:1 Dedicated Vault", value: 12.22, displayValue: "$12.22B", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={128}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[1].startFrame} durationInFrames={S5[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4175}>
            <SafeKicker label="BALANCE-SHEET SAFETY CHECK · EXPEDIA COVERAGE VS. AIRBNB 1:1 VAULT" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="EXPEDIA (EXPE) · Q2 2026 10-Q"
              leftValue={15.43}
              leftPrefix="$"
              leftSuffix="B"
              leftDecimals={2}
              leftSub="Deferred bookings ($15.43B) topped $9.53B cash + restr. + STI"
              unitCount={64}
              unitShape="card"
              rightEyebrow="AIRBNB (ABNB) · 100% 1:1 SEGREGATED VAULT"
              rightStat="$12.22B"
              rightSub="Dedicated 1:1 customer cash + $12.07B separate corporate war chest"
              rightCutoutSrc="media/nbe/vault_wheel_cutout.png"
              startFrame={-12}
              slamFrame={14}
              x={88}
              y={178}
              width={1744}
              height={620}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep41/key_lockbox_cutout.png"
              items={[
                { label: "EXPE DEFERRED VS CASH", value: "$15.43B VS $9.53B" },
                { label: "ABNB SEGREGATED VAULT", value: "$12.22B (100% 1:1)", accent: true },
                { label: "ABNB SEPARATE CORP CASH", value: "+$12.07B WAR CHEST" },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[2].startFrame} durationInFrames={S5[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4176}>
            <SafeKicker label="THE TWO-WALL FORTRESS · $24.29B TOTAL LIQUID POOL AT Q2 2026 PEAK" tone="red" />
            <MarkerSplitBar
              title="AIRBNB Q2 2026 LIQUID POOL ($24.29B): *50.3%* 1:1 VAULT + *49.7%* CORP CASH"
              subtitle="Airbnb Q2 2026 Form 10-Q: $12,224M segregated customer funds held apart from $12,069M corporate cash & short-term investments"
              x={88}
              y={170}
              width={1744}
              height={320}
              surface="ink"
              startFrame={-12}
              seed={4176}
              segments={[
                { label: "1:1 Segregated Customer Vault ($12.22B)", value: 12.224, displayValue: "$12.22B (1:1 VAULT)", isRed: true },
                { label: "Separate Corporate Cash & STI ($12.07B)", value: 12.069, displayValue: "$12.07B (CORP CASH)" },
              ]}
            />
            <div style={{ position: "absolute", left: 88, right: 88, bottom: 242, backgroundColor: "#181B22", border: `3px solid ${NBE_SURFACES.ink.accentText}`, padding: "20px 28px", color: "#FAFAF7", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24 }}>
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, marginBottom: 4 }}>
                  CONTRAST: EXPEDIA Q2 2026 COVERAGE RATIO
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.92)", lineHeight: 1.32 }}>
                  Expedia&apos;s $15.43B deferred bookings exceeded its $9.53B total cash + restricted + STI (61.8% coverage). Airbnb backs every host dollar 1:1 — then stacks $12.07B of its own cash on top.
                </div>
              </div>
              <Img src={staticFile("media/nbe/vault_wheel_cutout.png")} style={{ width: 92, height: 84, objectFit: "contain", flexShrink: 0 }} />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "ABNB CUSTOMER BACKING", value: "100% (1:1 SEGREGATED)", accent: true },
                { label: "ABNB CORP WAR CHEST", value: "$12.07B SEPARATE CASH" },
                { label: "COMBINED LIQUIDITY", value: "$24.29B (Q2 2026)" },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[3].startFrame} durationInFrames={S5[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4177}>
              <SafeKicker label="THE SEGREGATED VAULT VERDICT · CLEANEST CASH SHEET IN TRAVEL" tone="ink" />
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
                <HeroMetricCard tag="CUSTOMER ESCROW" sub="100% 1:1 dedicated accounts" accent="light" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={8}>
                    $12.22B
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="CORP WAR CHEST" sub="Completely separate cash + STI" accent="ink" width={510} startFrame={-12}>
                  $12.07B
                </HeroMetricCard>
                <HeroMetricCard tag="FY25 NET INTEREST" sub="Only net earner vs peers" accent="light" width={510} startFrame={-12}>
                  +$703M
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/vault_wheel_cutout.png"
                tag="NEXT CHAPTER: INSIDE THE ZERO-HOTEL CASH MACHINE"
                caption="Float interest is only half the edge — wait until you hunt for Airbnb's property & equipment line on the 10-K."
                left={88}
                bottom={236}
                width={1744}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/marble_bank_cutout.png"
                items={[
                  { label: "SEGREGATED CUSTODY", value: "100% DOLLAR-FOR-DOLLAR", accent: true },
                  { label: "Q2 26 TOTAL LIQUID POOL", value: "$24.29B ($12.22B + $12.07B)" },
                  { label: "UP NEXT", value: "CH05 · ZERO-HOTEL MACHINE" },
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
