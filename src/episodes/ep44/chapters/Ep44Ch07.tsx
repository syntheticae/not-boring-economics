import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EditorialHeadlineReveal } from "../../../components/nbe/EditorialTextReveal";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerDonutChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp44Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH07 = getEp44Chapter("ch07");
const B1 = getBeat(CH07, "b01_business_model_swap"); // 0..568 (568f)
const B2 = getBeat(CH07, "b02_risk_asymmetry"); // 568..998 (430f)
const B3 = getBeat(CH07, "b03_structural_lesson"); // 998..1493 (495f)
const B4 = getBeat(CH07, "b04_forward_curiosity_bridge"); // 1493..2257 (764f)

const B1_BROLL_DUR = 156;
const S1 = sliceSubShots({ ...B1, durationFrames: B1.durationFrames - B1_BROLL_DUR }, 138); // [138, 137, 137]

const B2_BROLL_DUR = 156;
const S2 = sliceSubShots({ ...B2, durationFrames: B2.durationFrames - B2_BROLL_DUR }, 138); // [137, 137]

const B3_BROLL_DUR = 156;
const S3 = sliceSubShots({ ...B3, durationFrames: B3.durationFrames - B3_BROLL_DUR }, 135); // [113, 113, 113]

/** Beat 4 (764f): 156f B-roll lead + 5 crisp curiosity-bridge sub-shots (122 + 122 + 122 + 121 + 121 = 608f). */
const B4_BROLL_DUR = 156;
const B4_S1_DUR = 122;
const B4_S2_DUR = 122;
const B4_S3_DUR = 122;
const B4_S4_DUR = 121;
const B4_S5_DUR = B4.durationFrames - B4_BROLL_DUR - B4_S1_DUR - B4_S2_DUR - B4_S3_DUR - B4_S4_DUR; // 121f

/**
 * 4 unique disjoint Ch07 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch06:
 * B1_S0(156, broll_11) + B2_S0(156, broll_15) + B3_S0(156, broll_14) + B4_S0(156, broll_16)
 * = 624f (27.6% of 2257f).
 */
export const brollDurationFrames = 624;

export const Ep44Ch07: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + B1_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + B1_BROLL_DUR + S1[1].startFrame + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + B2_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + B2_BROLL_DUR + S2[1].startFrame + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + B3_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + B3_BROLL_DUR + S3[2].startFrame + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + B4_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + B4_BROLL_DUR + B4_S1_DUR + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + B4_BROLL_DUR + B4_S1_DUR + B4_S2_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B4.startFrame + B4_BROLL_DUR + B4_S1_DUR + B4_S2_DUR + B4_S3_DUR + B4_S4_DUR + 4, src: "audio/sfx/paper_snap.wav", volume: 0.18, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        bgmUnderVoVol={0.28}
        bgmIntroVol={0.36}
        bgmOutroVol={0.32}
        totalFrames={CH07.durationFrames}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_business_model_swap (0..568, 568f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={B1_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep44/broll/broll_11.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · THE HIDDEN COST OF BECOMING A UTILITY"
          badgeText="UTILITY MATH"
          badgeSub="Pure software copies for pennies — heavy cloud infrastructure already carries $6.1B in annualized interest expense."
          playbackRate={0.88}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep44/ep44_bond_certificate_cutout.png"
            label="$6.12B ANNUAL INTEREST"
            sublabel="Up from $3.51B in FY24!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={82}
            seed={4471}
          />
          <BrollFloatingStatChartNBE
            title="ANNUAL INTEREST EXPENSE"
            unitLabel="ORCL 10-K / 10-Q"
            bars={[
              { label: "FY24 Full Year", value: 3.51, displayValue: "$3.51B" },
              { label: "FY26 Full Year", value: 4.6, displayValue: "$4.60B" },
              { label: "Q2 FY27 Annualized", value: 6.12, displayValue: "$6.12B", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={76}
            durationFrames={82}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_BROLL_DUR + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4472}>
              <SafeKicker label="SEC FILING EVIDENCE · INTEREST EXPENSE BEFORE REFINANCING ROLLOVERS" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="ORACLE FORM 10-Q (Q2 FY27 · 11/30/26) & FY26 FORM 10-K"
                filingMeta="INTEREST EXPENSE RUN-RATE · CORPORATE FINANCE LESSON"
                excerptLines={[
                  {
                    text: "Q2 FY27 interest expense hit $1.53B — an annualized run-rate of $6.12B, surging +74% above the $3.51B booked in FY24.",
                    highlightPhrase: "$6.12B",
                    highlightColor: "red",
                    highlightFrame: -8,
                  },
                  {
                    text: "In November 2026, Oracle had to price $10.0B of senior notes at 7.00% to 8.65%, up 210 to 250 bps in nine months.",
                    highlightPhrase: "7.00% to 8.65%",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "That $6.12B interest burden already weighs on cash flow before older lower-coupon bonds even roll over at higher rates.",
                    highlightPhrase: "older lower-coupon bonds",
                    highlightColor: "red",
                    highlightFrame: 18,
                  },
                ]}
                marginNote="Before refis hit!"
                x={140}
                y={188}
                width={1640}
                rotationDeg={-0.5}
                startFrame={-12}
                seed={4472}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
                items={[
                  { label: "FY24 INTEREST", value: "$3.51B FULL YEAR" },
                  { label: "Q2 FY27 RUN-RATE", value: "$6.12B ANNUALIZED (+74%)", accent: true },
                  { label: "NOV 2026 LONG BOND", value: "8.65% COUPON ('46)", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + B1_BROLL_DUR + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4473}>
            <SafeKicker label="THE INTEREST RATCHET · FIXED DEBT SERVICE NEVER SLEEPS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 32,
              }}
            >
              <SplitFlapCounterNBE
                label="FY24 INTEREST EXPENSE"
                fromValue="$3.51B"
                toValue="$3.51B"
                flipFrame={-12}
                flipDuration={8}
                tone="paper"
                width={560}
                fontSize={106}
              />
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <Img
                  src={staticFile("media/ep44/ep44_bond_certificate_cutout.png")}
                  style={{ width: 170, height: 170, objectFit: "contain" }}
                />
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    color: NBE_SURFACES.ink.accentText,
                    letterSpacing: 1.4,
                  }}
                >
                  +74% RUN-RATE JUMP
                </span>
              </div>
              <SplitFlapCounterNBE
                label="Q2 FY27 ANNUALIZED PACE"
                fromValue="$4.60B"
                toValue="$6.12B"
                flipFrame={-6}
                flipDuration={10}
                tone="red"
                width={560}
                fontSize={106}
              />
            </div>

            <CutoutSpecimenStrip
              src="media/ep44/ep44_database_cylinder_cutout.png"
              tag="PURE SOFTWARE VALUATIONS VS. CAPITAL-HEAVY UTILITY MATH"
              caption="Software earns rich multiples because incremental copies cost near zero — utility-scale AI infrastructure pays interest and power every day."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_datacenter_chiller_cutout.png"
              items={[
                { label: "TOTAL DEBT (11/26)", value: "$134.85B NOTES & DEBT" },
                { label: "TTM INTEREST PAID", value: "$5.58B TRAILING 12M" },
                { label: "Q2 FY27 PACE", value: "$6.12B / YR BEFORE REFIS", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_BROLL_DUR + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4474}>
            <SafeKicker label="THE CORPORATE FINANCE LESSON · TWO DIFFERENT BUSINESS MODELS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 192,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 36,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_COLORS.ink}`,
                  padding: "28px 34px",
                  minHeight: 386,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "10px 10px 0 rgba(17,17,17,0.12)",
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.4 }}>
                      OLD ORACLE · SOFTWARE TOLL BOOTH
                    </span>
                    <Img
                      src={staticFile("media/ep44/ep44_database_cylinder_cutout.png")}
                      style={{ width: 90, height: 90, objectFit: "contain" }}
                    />
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 8 }}>
                    ZERO MARGINAL COST
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.35, marginTop: 12 }}>
                    Sticky relational databases earned 78.8% GAAP gross margins and +$11.8B FY24 free cash flow with minimal factories.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.ink, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 12 }}>
                  FY24 CAPEX: JUST 13.0% OF SALES
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "28px 34px",
                  minHeight: 386,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "10px 10px 0 rgba(215,38,30,0.14)",
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.4 }}>
                      NEW ORACLE · LEVERAGED GPU UTILITY
                    </span>
                    <Img
                      src={staticFile("media/ep44/ep44_datacenter_chiller_cutout.png")}
                      style={{ width: 90, height: 90, objectFit: "contain" }}
                    />
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 0.96, marginTop: 8 }}>
                    UNFORGIVING UTILITY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.35, marginTop: 12 }}>
                    Power grids, $263B off-BS leases, 6-year chip decay, and $6.12B annualized interest demand relentless utilization.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, borderTop: `2px dashed ${NBE_COLORS.red}`, paddingTop: 12 }}>
                  6M27 CAPEX: 143.2% OF TOTAL SALES
                </div>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_watch_cutout.png"
              items={[
                { label: "ASSET-LIGHT ERA", value: "78.8% GM · +$11.8B FCF" },
                { label: "UTILITY ERA", value: "61.0% GM · -$43.2B TTM FCF", accent: true },
                { label: "NEXT CHECK", value: "THE $638B TIMING GAP →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_risk_asymmetry (568..998, 430f) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={B2_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep44/broll/broll_15.mp4"
          mode="fullbleed"
          kicker="REMAINING PERFORMANCE OBLIGATIONS · 11/30/26 TIMING FOOTNOTE"
          badgeText="ONLY 15% YR-1"
          badgeSub="Only 15% of Oracle's $638B backlog converts into revenue in 12 months, while leases and chip decay tick every quarter."
          playbackRate={0.88}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/steel_watch_cutout.png"
            label="85% CLEARS PAST YEAR 1"
            sublabel="Fixed bills tick every quarter!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={160}
            seed={4475}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_BROLL_DUR + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4476}>
              <SafeKicker label="$638B RPO RECOGNITION TIMING · ORACLE Q2 FY27 10-Q (11/30/26)" tone="red" />
              <MarkerDonutChart
                title="$638B RPO TIMING: *ONLY 15%* CONVERTS IN YEAR ONE"
                subtitle="Oracle Q2 FY27 10-Q (11/30/26) — 85% of backlog sits 13 to 60+ months out while leases, power & chip decay tick today"
                slices={[
                  { label: "0–12 Months (~$95.7B)", value: 15, displayValue: "15%", isRed: true },
                  { label: "13–36 Months (~$248.8B)", value: 39, displayValue: "39%" },
                  { label: "37–60 Months (~$210.5B)", value: 33, displayValue: "33%" },
                  { label: "> 60 Months (~$82.9B)", value: 13, displayValue: "13%" },
                ]}
                centerLabel="$638B"
                centerSub="RPO TIMING (11/26)"
                surface="ink"
                x={88}
                y={168}
                width={1744}
                height={596}
                startFrame={-24}
                seed={4476}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/steel_watch_cutout.png"
                items={[
                  { label: "NEXT 12 MONTHS", value: "15% (~$95.7B)", accent: true },
                  { label: "YEARS 2 TO 5+", value: "85% (~$542.2B STILL OUT)" },
                  { label: "MARGIN FOR ERROR", value: "THIN AGAINST FIXED BILLS", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + B2_BROLL_DUR + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4477}>
            <SafeKicker label="THE CASH TIMING ASYMMETRY · SLOW COLLECTIONS VS. RIGID QUARTERLY BILLS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 192,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 36,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_COLORS.ink}`,
                  padding: "30px 36px",
                  minHeight: 386,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "10px 10px 0 rgba(17,17,17,0.12)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                    INCOMING CASH CLOCK
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 88, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 12 }}>
                    15% IN YR 1
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.35, marginTop: 14 }}>
                    85% of signed RPO sits years ahead — and $13.3B in customer prepayments became refundable under a Nov 2026 U.S. rule.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.ink, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 12 }}>
                  BACKLOG FLAT AT $638B (5/26 → 11/26)
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "30px 36px",
                  minHeight: 386,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "10px 10px 0 rgba(215,38,30,0.14)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                    OUTGOING OBLIGATIONS CLOCK
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 88, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 0.96, marginTop: 12 }}>
                    EVERY QUARTER
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.35, marginTop: 14 }}>
                    Data center rent, $62.2B power &amp; gear commitments, $16.8B depreciation pace, and $6.12B interest never wait for renewals.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, borderTop: `2px dashed ${NBE_COLORS.red}`, paddingTop: 12 }}>
                  THIN ROOM FOR CUSTOMER CHURN OR DELAYS
                </div>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/property_deed_cutout.png"
              items={[
                { label: "DEFERRED REV (11/26)", value: "$14.32B ON LEDGER" },
                { label: "REFUNDABLE PREPAY", value: "$13.3B (NOV 2026 RULE)", accent: true },
                { label: "NEXT INSIGHT", value: "EQUITY VS. CREDIT DESKS →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_structural_lesson (998..1493, 495f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep44/broll/broll_14.mp4"
          mode="fullbleed"
          kicker="SAME $638B ORDER BOOK · TWO COMPLETELY DIFFERENT VERDICTS"
          badgeText="UPSIDE VS. FLOOR"
          badgeSub="Equity buyers price tenant renewal upside — bondholders ask what happens if GPU rental rates fall before leases expire."
          playbackRate={0.88}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/property_deed_cutout.png"
            label="8.65% BOND FLOOR"
            sublabel="Lenders price downside first!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={160}
            seed={4478}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4479}>
              <SafeKicker label="THE STRUCTURAL LESSON · EQUITY HEADLINES VS. CREDIT DESK MATH" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="EQUITY UPSIDE · TENANT RENEWAL GROWTH"
                leftValue={638}
                leftPrefix="$"
                leftSuffix="B"
                leftDecimals={0}
                leftSub="Stock headlines price blue-sky OCI expansion (+146% YoY) if every giant AI customer renews on schedule."
                unitCount={60}
                unitShape="server"
                rightEyebrow="BONDHOLDER FLOOR · FIXED LEASES VS. GPU DECAY"
                rightStat="8.65% YIELD"
                rightSub="Lenders ask one blunt question: what if GPU rental rates drop before 15–19 yr building leases expire?"
                rightCutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
                startFrame={-12}
                slamFrame={6}
                x={88}
                y={170}
                width={1744}
                height={560}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
                items={[
                  { label: "EQUITY LENS", value: "BLUE-SKY RENEWAL UPSIDE" },
                  { label: "CREDIT LENS", value: "DOWNSIDE FLOOR AT 8.65%", accent: true },
                  { label: "WHY SPREADS JUMPED", value: "+210–250 BPS IN 9 MONTHS", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4480}>
            <SafeKicker label="TWO DESKS, ONE SEC FILING · ASYMMETRIC PAYOFFS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 192,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 36,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "10px solid #FAFAF7",
                  padding: "30px 36px",
                  minHeight: 392,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.74)", letterSpacing: 1.5 }}>
                    WHAT EQUITY HEADLINES PRICE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 80, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.96, marginTop: 12 }}>
                    RENEWAL UPSIDE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.35, marginTop: 14 }}>
                    Shareholders capture uncapped upside if AI compute demand stays tight and every hyperscale tenant renews smoothly for a decade.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  UPSIDE CAP: UNLIMITED · DOWNSIDE: DILUTABLE
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "30px 36px",
                  minHeight: 392,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    WHAT BOND DESKS PRICE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 80, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.96, marginTop: 12 }}>
                    RATE DECAY FLOOR
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.35, marginTop: 14 }}>
                    Lenders earn a capped coupon — so they demand 7.00% to 8.65% compensation for 19-year fixed leases backing 6-year silicon.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  UPSIDE CAP: COUPON · RISK: PRICE DECAY &amp; CONCENTRATION
                </div>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/property_deed_cutout.png"
              items={[
                { label: "SUPPLIER CREDIT LINE", value: "$15.7B WITH GEAR LIENS" },
                { label: "NOV 2026 OFFERING", value: "$10.0B AT 7.00%–8.65%", accent: true },
                { label: "YIELD SHOCK", value: "+210–250 BPS IN 9 MONTHS", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4481}>
            <SafeKicker label="THE CREDIT SIGNAL · WHY NOV 2026 YIELDS JUMPED TO 8.65%" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              callouts={[
                {
                  label: "FEB 2026 LONG PAPER: 6.85%",
                  fromX: 460,
                  fromY: 266,
                  toX: 748,
                  toY: 374,
                  noteX: 112,
                  noteY: 228,
                  startFrame: -10,
                },
                {
                  label: "NOV 2026 LONG PAPER: 8.65%!",
                  fromX: 1190,
                  fromY: 274,
                  toX: 985,
                  toY: 452,
                  noteX: 1190,
                  noteY: 236,
                  startFrame: 4,
                },
              ]}
              x={88}
              y={162}
              width={1744}
              height={572}
              cutoutWidth={390}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_watch_cutout.png"
              items={[
                { label: "FEB 2026 LONG BOND", value: "6.85% TOP COUPON" },
                { label: "NOV 2026 LONG BOND", value: "8.65% TOP COUPON (+180–250 BPS)", accent: true },
                { label: "WHAT IF YOU FLIP IT?", value: "0% CUSTOMER FLOAT NEXT →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_forward_curiosity_bridge (1493..2257, 764f) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={B4_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep44/broll/broll_16.mp4"
          mode="fullbleed"
          kicker="FLIPPING THE CASH CLOCK BACKWARD · FROM 8.65% DEBT TO 0% FLOAT"
          badgeText="FLIP THE CLOCK"
          badgeSub="Oracle pays up to 8.65% waiting years on customers — yet a booking marketplace holds billions at 0% interest."
          playbackRate={0.88}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/booking_calendar_cutout.png"
            label="0% CUSTOMER FLOAT"
            sublabel="Paid months before stay!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={160}
            seed={4482}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* Subshot 2: HeroMetricCard — BORROWING AT 8.65% vs 0% CUSTOMER FLOAT */}
      <Sequence from={B4.startFrame + B4_BROLL_DUR} durationInFrames={B4_S1_DUR}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4483}>
              <SafeKicker label="THE CASH-CLOCK CONTRAST · PAYING 8.65% VS. HOLDING 0% FLOAT" tone="ink" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 184,
                  display: "flex",
                  alignItems: "stretch",
                  gap: 36,
                }}
              >
                <HeroMetricCard
                  tag="ORACLE CASH CLOCK"
                  sub="Borrow upfront, wait years"
                  accent="light"
                  startFrame={-12}
                  width={500}
                >
                  <RedPenWrap mode="circle" startFrame={-6} padX={18} padY={10}>
                    8.65% DEBT
                  </RedPenWrap>
                </HeroMetricCard>

                <div
                  style={{
                    flex: 1,
                    backgroundColor: NBE_COLORS.receipt,
                    border: `4px solid ${NBE_COLORS.ink}`,
                    borderTop: `12px solid ${NBE_COLORS.ink}`,
                    padding: "30px 38px",
                    boxShadow: "12px 12px 0 rgba(17,17,17,0.24)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.6 }}>
                    THE INVERSE TECH BUSINESS MODEL · 0% CUSTOMER FLOAT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12, marginTop: 10 }}>
                    Oracle borrowed billions upfront and paid rising yields while waiting years for customer checks — yet a few platforms flip that cash clock backward.
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 12, marginTop: 12 }}>
                    BORROWING AT 8.65% VS. 0% CUSTOMER FLOAT →
                  </div>
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/ep44/ep44_bond_certificate_cutout.png"
                tag="BORROW FIRST, COLLECT LATER · ORACLE'S $135B CLOUD MORTGAGE"
                caption="Paying bondholders rising yields to build physical factories is the exact opposite of holding customer deposits upfront."
                left={88}
                bottom={246}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/booking_calendar_cutout.png"
                items={[
                  { label: "ORACLE MODEL", value: "BORROW UPFRONT AT UP TO 8.65%" },
                  { label: "INVERSE MODEL", value: "COLLECT DEPOSITS AT 0% INTEREST", accent: true },
                  { label: "TIME ADVANTAGE", value: "MONTHS OF FREE FLOAT", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Subshot 3: SplitFlapCounterNBE flipping 8.65% -> 0.00% */}
      <Sequence from={B4.startFrame + B4_BROLL_DUR + B4_S1_DUR} durationInFrames={B4_S2_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4484}>
            <SafeKicker label="THE FUNDING RATE REVERSAL · FROM BORROWER TO FREE BANK" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 32,
              }}
            >
              <SplitFlapCounterNBE
                label="ORACLE NOV 2026 LONG BOND"
                fromValue="6.85%"
                toValue="8.65%"
                flipFrame={-12}
                flipDuration={8}
                tone="red"
                width={560}
                fontSize={106}
              />
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <Img
                  src={staticFile("media/nbe/vault_wheel_cutout.png")}
                  style={{ width: 170, height: 170, objectFit: "contain" }}
                />
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    color: NBE_SURFACES.ink.accentText,
                    letterSpacing: 1.4,
                  }}
                >
                  CASH CLOCK FLIPPED
                </span>
              </div>
              <SplitFlapCounterNBE
                label="CUSTOMER DEPOSIT FLOAT COST"
                fromValue="8.65%"
                toValue="0.00%"
                flipFrame={-6}
                flipDuration={10}
                tone="paper"
                width={560}
                fontSize={106}
              />
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/booking_calendar_cutout.png"
              tag="HOLDING BILLIONS OF OTHER PEOPLE'S DEPOSITS FOR MONTHS AT ZERO INTEREST"
              caption="When travelers pay upfront months before check-in, the booking marketplace sits on a self-refilling cash vault."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_wheel_cutout.png"
              items={[
                { label: "ORACLE CASH COST", value: "UP TO 8.65% TO LENDERS" },
                { label: "BOOKING FLOAT COST", value: "0.00% TO GUESTS", accent: true },
                { label: "NEXT BREAKDOWN", value: "THE GIANT FREE BANK →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* Subshot 4: EditorialHeadlineReveal + 3-Cutout Specimen Trio (bond, booking_calendar, vault_wheel) */}
      <Sequence from={B4.startFrame + B4_BROLL_DUR + B4_S1_DUR + B4_S2_DUR} durationInFrames={B4_S3_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4485}>
              <SafeKicker label="THE THREE-STAGE CASH CLOCK FLIP · DEBT BOND TO DEPOSIT VAULT" tone="red" />
              <div style={{ position: "absolute", left: 88, right: 88, top: 176 }}>
                <EditorialHeadlineReveal
                  text="How a Booking Marketplace Turns Upfront Cash Into a *Giant Free Bank*"
                  fontSize={48}
                  fontWeight={800}
                  lineHeight={1.08}
                  color={NBE_COLORS.ink}
                  italicColor={NBE_COLORS.red}
                  startFrame={-14}
                />
              </div>

              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 288,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 28,
                }}
              >
                {[
                  {
                    src: "media/ep44/ep44_bond_certificate_cutout.png",
                    tag: "TODAY'S CASE · BORROW FIRST",
                    head: "8.65% BONDS",
                    body: "Oracle borrows billions upfront at rising coupons while waiting years for RPO backlog to convert.",
                    accent: false,
                  },
                  {
                    src: "media/nbe/booking_calendar_cutout.png",
                    tag: "THE FLIP · COLLECT UPFRONT",
                    head: "BOOKING FLOAT",
                    body: "Guests pay in full months before check-in — wiring billions in deposits directly to the platform.",
                    accent: true,
                  },
                  {
                    src: "media/nbe/vault_wheel_cutout.png",
                    tag: "THE PAYOFF · 0% FREE BANK",
                    head: "0% INTEREST",
                    body: "Holding billions of customer deposits at zero interest turns working capital into a profit engine.",
                    accent: true,
                  },
                ].map((card) => (
                  <div
                    key={card.tag}
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `3px solid ${card.accent ? NBE_COLORS.red : NBE_COLORS.ink}`,
                      borderTop: `10px solid ${card.accent ? NBE_COLORS.red : NBE_COLORS.ink}`,
                      padding: "24px 28px",
                      minHeight: 420,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "10px 10px 0 rgba(17,17,17,0.12)",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14 }}>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: card.accent ? NBE_COLORS.red : NBE_COLORS.muted, letterSpacing: 1.3 }}>
                        {card.tag}
                      </div>
                      <Img
                        src={staticFile(card.src)}
                        style={{ width: 108, height: 108, objectFit: "contain", flexShrink: 0, filter: "drop-shadow(0 8px 14px rgba(17,17,17,0.22))" }}
                      />
                    </div>
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 60, fontWeight: 800, color: card.accent ? NBE_COLORS.red : NBE_COLORS.ink, lineHeight: 0.98 }}>
                        {card.head}
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.34, marginTop: 12 }}>
                        {card.body}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/booking_calendar_cutout.png"
                items={[
                  { label: "ORACLE CLOCK", value: "PAY LENDERS FIRST (UP TO 8.65%)" },
                  { label: "MARKETPLACE CLOCK", value: "COLLECT DEPOSITS FIRST (0%)", accent: true },
                  { label: "UP NEXT", value: "THE HIDDEN FLOAT BREAKDOWN →", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Subshot 5: Crimson Curiosity Bridge Hero + CutoutSpecimenStrip */}
      <Sequence from={B4.startFrame + B4_BROLL_DUR + B4_S1_DUR + B4_S2_DUR + B4_S3_DUR} durationInFrames={B4_S4_DUR}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4486}>
            <SafeKicker label="NEXT FORENSIC AUDIT · THE HIDDEN FLOAT INSIDE A BOOKING MARKETPLACE" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 184,
                display: "flex",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard
                tag="NEXT CASE FILE"
                sub="Zero-interest customer deposits"
                accent="light"
                startFrame={-12}
                width={500}
              >
                <RedPenWrap mode="circle" startFrame={-6} padX={18} padY={10}>
                  0% FLOAT
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  flex: 1,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `4px solid ${NBE_COLORS.ink}`,
                  borderTop: `12px solid ${NBE_COLORS.ink}`,
                  padding: "30px 38px",
                  boxShadow: "12px 12px 0 rgba(17,17,17,0.24)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.6 }}>
                  WAIT UNTIL YOU SEE THE OTHER SIDE OF THE BALANCE SHEET
                </div>
                <div style={{ marginTop: 10 }}>
                  <EditorialHeadlineReveal
                    text="Want to see how a booking marketplace turns upfront cash into a *giant free bank*?"
                    fontSize={42}
                    fontWeight={800}
                    lineHeight={1.12}
                    color={NBE_COLORS.ink}
                    italicColor={NBE_COLORS.red}
                    startFrame={-14}
                  />
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 12, marginTop: 12 }}>
                  THAT&apos;S THE HIDDEN FLOAT WAITING IN OUR NEXT BREAKDOWN →
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/booking_calendar_cutout.png"
              tag="FROM $135B CLOUD MORTGAGE TO BILLIONS IN 0% DEPOSIT FLOAT"
              caption="Oracle pays steep interest waiting on future checks — our next breakdown audits a platform paid months in advance at 0%."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_wheel_cutout.png"
              items={[
                { label: "EP44 LESSON", value: "LEVERAGE AMPLIFIES UTILITY CYCLES" },
                { label: "INVERSE MODEL", value: "0% UPFRONT CUSTOMER FLOAT", accent: true },
                { label: "WATCH NEXT", value: "THE GIANT FREE BANK →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* Subshot 6: Clean Crimson End-Screen Bridge (YouTube 16:9 End-Card target frame) */}
      <Sequence from={B4.startFrame + B4_BROLL_DUR + B4_S1_DUR + B4_S2_DUR + B4_S3_DUR + B4_S4_DUR} durationInFrames={B4_S5_DUR}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4487}>
            <SafeKicker label="UP NEXT · HOW A BOOKING MARKETPLACE BUILT A GIANT FREE BANK" tone="ink" />

            {/* Left Column: Curiosity Teaser Card */}
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 184,
                width: 820,
                height: 496,
                backgroundColor: NBE_COLORS.receipt,
                border: `3px solid ${NBE_COLORS.ink}`,
                borderTop: `10px solid ${NBE_COLORS.ink}`,
                padding: "30px 34px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "12px 12px 0px rgba(17,17,17,0.22)",
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                  NEXT BREAKDOWN · THE 0% DEPOSIT FLOAT ENGINE
                </div>
                <div style={{ marginTop: 14 }}>
                  <EditorialHeadlineReveal
                    text="The Booking Marketplace That Built a *Giant Free Bank*"
                    fontSize={46}
                    fontWeight={800}
                    lineHeight={1.08}
                    color={NBE_COLORS.ink}
                    italicColor={NBE_COLORS.red}
                    startFrame={-14}
                  />
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.35, marginTop: 16 }}>
                  Instead of borrowing billions at up to 8.65% while waiting on customers, see how upfront booking deposits create billions in zero-interest float.
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderTop: "2px dashed rgba(17,17,17,0.22)",
                  paddingTop: 16,
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.ink, letterSpacing: 0.8 }}>
                  UNPACK THE HIDDEN FLOAT
                </div>
                <div
                  style={{
                    backgroundColor: NBE_COLORS.ink,
                    color: "#FFFFFF",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 17,
                    fontWeight: 800,
                    padding: "8px 18px",
                    letterSpacing: 1.2,
                  }}
                >
                  CONTINUE →
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/vault_wheel_cutout.png"
              tag="BORROWING AT 8.65% → HOLDING DEPOSITS AT 0% INTEREST"
              caption="Two opposite balance-sheet clocks: leveraged hardware landlord vs. upfront customer float bank."
              left={88}
              bottom={242}
              width={820}
            />

            {/* Right Column: Clean 16:9 Registration Frame for YouTube End-Screen Video Card */}
            <div
              style={{
                position: "absolute",
                right: 88,
                top: 184,
                width: 840,
                height: 654,
                backgroundColor: "rgba(17,17,17,0.26)",
                border: "3px dashed rgba(250,250,247,0.68)",
                boxSizing: "border-box",
                padding: "22px 34px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.8, color: "#FFFFFF" }}>
                  UP NEXT · THE HIDDEN FLOAT BREAKDOWN
                </span>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 1.4, color: "rgba(250,250,247,0.82)" }}>
                  16:9 END-SCREEN TARGET
                </span>
              </div>

              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: 432,
                  border: "2px solid rgba(250,250,247,0.34)",
                  backgroundColor: "rgba(17,17,17,0.18)",
                }}
              >
                <div style={{ position: "absolute", top: -3, left: -3, width: 26, height: 26, borderTop: "5px solid #FFFFFF", borderLeft: "5px solid #FFFFFF" }} />
                <div style={{ position: "absolute", top: -3, right: -3, width: 26, height: 26, borderTop: "5px solid #FFFFFF", borderRight: "5px solid #FFFFFF" }} />
                <div style={{ position: "absolute", bottom: -3, left: -3, width: 26, height: 26, borderBottom: "5px solid #FFFFFF", borderLeft: "5px solid #FFFFFF" }} />
                <div style={{ position: "absolute", bottom: -3, right: -3, width: 26, height: 26, borderBottom: "5px solid #FFFFFF", borderRight: "5px solid #FFFFFF" }} />
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  color: "rgba(250,250,247,0.86)",
                  letterSpacing: 1.1,
                }}
              >
                <span>CORPORATE FINANCE FORENSICS</span>
                <span>0% CUSTOMER FLOAT ENGINE</span>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/booking_calendar_cutout.png"
              items={[
                { label: "EP44 TAKEAWAY", value: "UTILITY CAPEX NEEDS EQUITY PADS" },
                { label: "INVERSE CLOCK", value: "0% UPFRONT DEPOSIT FLOAT", accent: true },
                { label: "UP NEXT", value: "THE GIANT FREE BANK →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
