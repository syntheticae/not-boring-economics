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
  getEp35Chapter,
} from "./chapterHelpers";

const CH03 = getEp35Chapter("ch03");
const B1 = getBeat(CH03, "b01_aer_gym_study"); // 0..643 (643f)
const B2 = getBeat(CH03, "b02_overpay_and_delay"); // 643..1233 (590f)
const B3 = getBeat(CH03, "b03_optimism_trap"); // 1233..1611 (378f)
const B4 = getBeat(CH03, "b04_false_assumption_reversal"); // 1611..2365 (754f)

const S1 = [
  { id: "b01_broll_plaza", startFrame: 0, durationFrames: 142 },
  { id: "b01_aer_evidence", startFrame: 142, durationFrames: 190 },
  { id: "b01_aer_metrics", startFrame: 332, durationFrames: 170 },
  { id: "b01_broll_contract", startFrame: 502, durationFrames: B1.durationFrames - 502 }, // 141f
];

const S2 = [
  { id: "b02_expected_vs_actual_line", startFrame: 0, durationFrames: 226 },
  { id: "b02_broll_boardroom", startFrame: 226, durationFrames: 138 },
  { id: "b02_inertia_bar", startFrame: 364, durationFrames: B2.durationFrames - 364 }, // 226f
];

const S3 = [
  { id: "b03_optimism_flow", startFrame: 0, durationFrames: 240 },
  { id: "b03_broll_warehouse", startFrame: 240, durationFrames: B3.durationFrames - 240 }, // 138f
];

const S4 = [
  { id: "b04_broll_finance", startFrame: 0, durationFrames: 141 },
  { id: "b04_black_card_splitflap", startFrame: 141, durationFrames: 218 },
  { id: "b04_tier_mix_splitbar", startFrame: 359, durationFrames: 201 },
  { id: "b04_crimson_bridge", startFrame: 560, durationFrames: B4.durationFrames - 560 }, // 194f
];

/**
 * 5 unique daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch02/Ch04:
 * S1[0](142, broll_11) + S1[3](141, broll_12) + S2[1](138, broll_13)
 * + S3[1](138, broll_14) + S4[0](141, broll_15)
 * = 700f (29.6% of 2365f).
 */
export const brollDurationFrames = 700;

export const Ep35Ch03PayingNotToGo: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 14, src: "audio/sfx/sfx_card_slap.wav", volume: 0.19, durationFrames: 16 },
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
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_aer_gym_study (0..643) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_15.mp4"
          playbackRate={0.85}
          mode="fullbleed"
          kicker="CHAPTER 03 · AMERICAN ECONOMIC REVIEW (2006) STUDY"
          badgeText="7,752 MEMBERS"
          badgeSub="Economists audited 3 years of real gym swipe logs and billing."
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/thermal_receipt_cutout.png"
            label="AER 96(3): 694–719"
            sublabel="Swipe logs vs. bills!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
            seed={3530}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3531}>
              <SafeKicker label="LANDMARK FIELD STUDY · DELLAVIGNA & MALMENDIER (2006, AER)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="DELLAVIGNA & MALMENDIER (2006) · AMERICAN ECONOMIC REVIEW 96(3)"
                filingMeta="PAYING NOT TO GO TO THE GYM · DOI: 10.1257/aer.96.3.694 · 7,752 MEMBERS · 3 CLUBS · 3 YRS"
                excerptLines={[
                  {
                    text: "Surveyed monthly gym members predicted 9.5 visits per month upfront, yet swipe logs recorded just 4.3 actual visits — less than half their forecast.",
                    highlightPhrase: "predicted 9.5 visits per month upfront, yet swipe logs recorded just 4.3",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Roughly 80% would have saved money paying per visit (>$17/visit vs. $10 ten-visit pass), and inactive members waited 2.31 months (~70 days) to cancel.",
                    highlightPhrase: "80% would have saved money paying per visit",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="We budget for our future athlete self!"
                x={140}
                y={176}
                width={1640}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "TRACKED SAMPLE", value: "7,752 MEMBERS (3 YRS)" },
                  { label: "UPFRONT FORECAST", value: "9.5 VISITS / MONTH" },
                  { label: "ACTUAL SWIPE LOGS", value: "4.3 VISITS / MONTH", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3532}>
            <SafeKicker label="THE OVERCONFIDENCE GAP · SURVEY PREDICTION VS. REALITY" tone="red" />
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
              <HeroMetricCard tag="SWIPE LOG SAMPLE" sub="3 health clubs, 3 years!" accent="light" width={510} startFrame={-12}>
                7,752
              </HeroMetricCard>
              <HeroMetricCard tag="SURVEY FORECAST" sub="Predicted visits / month!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  9.5×/MO
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="ACTUAL SWIPES" sub="Less than half predicted!" accent="red" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  4.3×/MO
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep35/gym_treadmill_cutout.png"
              tag="ACTUAL COST PER WORKOUT"
              caption="At >$70/mo flat dues, averaging 4.3 visits meant paying >$17 per workout — 70% above a $10 casual ten-visit pass."
              left={88}
              bottom={246}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/card_cutout.png"
              tag="AUTO-RENEWAL STAYING POWER"
              caption="Monthly auto-renew members were 17% more likely to stay past year one than people buying prepaid annual plans."
              right={88}
              bottom={246}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "OVERPAY SHARE", value: "80% BETTER PER-VISIT", accent: true },
                { label: "CANCEL DELAY", value: "2.31 MOS (~$187 UNUSED)", accent: true },
                { label: "YEAR-1 RENEWAL", value: "+17% VS. ANNUAL PLANS" },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_12.mp4"
          playbackRate={0.85}
          mode="fullbleed"
          kicker="OVERCONFIDENCE GAP · FORECAST VS. SWIPE LOGS"
          badgeText="9.5 → 4.3 VISITS"
          badgeSub="Members predicted nearly 10 visits/mo — then went 4.3 times."
          brightness={1.1}
        >
          <BrollFloatingStatChartNBE
            title="EXPECTED VS. ACTUAL VISITS"
            unitLabel="PER MONTH (AER)"
            bars={[
              { label: "Upfront Survey Forecast", value: 9.5, displayValue: "9.5 visits" },
              { label: "Actual Swipe Average", value: 4.3, displayValue: "4.3 visits", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S1[3].durationFrames + 24}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_overpay_and_delay (643..1233) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3533}>
              <SafeKicker label="THE ATTENDANCE CLIFF · EXPECTED 9.5 VS. ACTUAL 4.3 & 2.3-MO DELAY" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 176 }}>
                <StagedMarkerLineChart
                  title="EXPECTED *9.5* VS. ACTUAL *4.3* VISITS — THEN A 2.3-MONTH LAG"
                  subtitle="DellaVigna & Malmendier (2006, AER): monthly members forecasted 9.5/mo, logged 4.3/mo, and paid 2.31 months post-final visit"
                  surface="cream"
                  width={1744}
                  height={600}
                  maxValue={14.5}
                  calloutText="80% OVERPAID · 2.31 MONTHS (~70 DAYS) PAID AFTER LAST SWIPE"
                  calloutFrame={-4}
                  seed={3533}
                  series={[
                    {
                      name: "Upfront Survey Forecast (Visits/Mo)",
                      isRed: false,
                      revealStartFrame: -18,
                      revealDurationFrames: 16,
                      points: [
                        { label: "At Signup Survey", value: 9.5, displayValue: "9.5 / mo" },
                        { label: "Monthly Benchmark", value: 9.5, displayValue: "9.5 goal" },
                        { label: "Post-Last-Swipe", value: 9.5, displayValue: "9.5 expected" },
                      ],
                    },
                    {
                      name: "Actual Swipe Logs (Visits/Mo)",
                      isRed: true,
                      revealStartFrame: -10,
                      revealDurationFrames: 20,
                      points: [
                        { label: "At Signup Survey", value: 4.3, displayValue: "4.3 actual" },
                        { label: "Monthly Benchmark", value: 4.2, displayValue: "~4.2 survey" },
                        { label: "Post-Last-Swipe", value: 0.0, displayValue: "0 (+2.3 mo lag)" },
                      ],
                    },
                  ]}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep35/gym_padlock_cutout.png"
                items={[
                  { label: "EFFECTIVE PRICE", value: ">$17 VS. $10 PASS", accent: true },
                  { label: "OVERPAYING SHARE", value: "80% OF MEMBERS" },
                  { label: "INERTIA CANCEL LAG", value: "2.31 MOS (~70 DAYS)", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_13.mp4"
          playbackRate={0.85}
          mode="fullbleed"
          kicker="PAYING NOT TO GO · 80% WOULD SAVE PAYING PER VISIT"
          badgeText=">$17 PER WORKOUT"
          badgeSub="80% of monthly payers spent over $17/visit vs. a $10 casual pass."
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="AER 2006 COST REALITY"
            unitLabel="PER WORKOUT"
            bars={[
              { label: "10-Visit Casual Pass", value: 10, displayValue: "$10 / visit" },
              { label: "Monthly Flat Actual", value: 17.5, displayValue: ">$17 / visit", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S2[1].durationFrames + 24}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3534}>
            <SafeKicker label="THE FOUR MEASURED BEHAVIORAL LEAKS · AER 2006 AUDIT" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <EditorialBarChart
                title="HOW *INERTIA* TURNS GOOD INTENTIONS INTO BILLINGS"
                subtitle="Empirical behavioral metrics from DellaVigna & Malmendier (2006, AER 96:3, N = 7,752 gym contracts)"
                rows={[
                  { label: "Better Off Per-Visit", value: 80, displayValue: "80% SHARE", isRed: true, note: "4 in 5 monthly payers lost vs. $10 pass" },
                  { label: "Per-Visit Overpay", value: 70, displayValue: "+70% COST", note: ">$17/visit actual vs. $10 casual pass" },
                  { label: "Cancel Delay (Days)", value: 70, displayValue: "70 DAYS", isRed: true, note: "2.31 months (~$187) paid after last visit" },
                  { label: "Yr-1 Stay Advantage", value: 17, displayValue: "+17% STAY", note: "Monthly auto-renew vs. prepaid annual" },
                ]}
                maxValue={92}
                surface="ink"
                framed={false}
                width={1744}
                height={580}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3534}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "UNUSED DELAY BILL", value: "~$187 PER QUIT" },
                { label: "AVG WAIT TO CANCEL", value: "2.31 MONTHS", accent: true },
                { label: "ROOT DRIVER", value: "OPTIMISM + INERTIA" },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_optimism_trap (1233..1611) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3535}>
              <SafeKicker label="THE OPTIMISM LOOP · WHY CANCELING FEELS LIKE ADMITTING DEFEAT" tone="red" />
              <MarkerFlowDiagram
                title="WHY NOBODY HITS *CANCEL* ON A TIRED TUESDAY"
                subtitle="You sign up for next Monday's disciplined athlete — then treat canceling as quitting on yourself"
                layout="horizontal"
                surface="cream"
                nodes={[
                  { id: "o1", label: "HOPEFUL SIGNUP", sub: "9.5 visits goal" },
                  { id: "o2", label: "TIRED TUESDAY", sub: "4.3 visits real" },
                  { id: "o3", label: "NEXT MONDAY", sub: "Cancel = defeat", isRed: true },
                  { id: "o4", label: "AUTO-DRAFT", sub: "+2.3 mo delay", isRed: true },
                ]}
                edges={[
                  { from: "o1", to: "o2", label: "Reality" },
                  { from: "o2", to: "o3", label: "Self-Promise", isRed: true },
                  { from: "o3", to: "o4", label: "Inertia", isRed: true },
                ]}
                x={88}
                y={176}
                width={1744}
                height={438}
                startFrame={-12}
                seed={3535}
              />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 644,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 24,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `2px solid ${NBE_COLORS.ink}`,
                    borderLeft: `6px solid ${NBE_COLORS.ink}`,
                    padding: "16px 22px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.2 }}>
                    PRESENT BIAS AT SIGNUP
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.ink, marginTop: 6, lineHeight: 1.28 }}>
                    You price the membership for your ambitious Monday morning self, not your exhausted weekday evening self.
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `2px solid ${NBE_COLORS.red}`,
                    borderLeft: `6px solid ${NBE_COLORS.red}`,
                    padding: "16px 22px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.2 }}>
                    THE EMOTIONAL LOCK-IN
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.ink, marginTop: 6, lineHeight: 1.28 }}>
                    Canceling feels like admitting personal failure — so one more billing cycle slides by effortlessly.
                  </div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep35/gym_padlock_cutout.png"
                items={[
                  { label: "SIGNUP PERSONA", value: "FUTURE ATHLETE SELF" },
                  { label: "CANCEL FRICTION", value: "EMOTIONAL DEFEAT", accent: true },
                  { label: "BILLING RESULT", value: "ANOTHER SILENT DRAFT", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_14.mp4"
          playbackRate={0.85}
          mode="fullbleed"
          kicker="BEHAVIORAL INERTIA · NEXT WEEK WILL BE DIFFERENT"
          badgeText="2.3-MONTH DELAY"
          badgeSub="Inactive members kept paying ~70 days after their last workout."
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep35/gym_padlock_cutout.png"
            label="PSYCHOLOGICAL LOCK-IN"
            sublabel="Cancel feels like defeat!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S3[1].durationFrames + 24}
            seed={3536}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_false_assumption_reversal (1611..2365) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep35/broll/broll_11.mp4"
            playbackRate={0.85}
            mode="fullbleed"
            kicker="THE 10-K REVERSAL · NOT JUST FORGOTTEN $10 PLANS"
            badgeText="66.5% BLACK CARD"
            badgeSub="Two-thirds of members upgrade to the $24.99 PF Black Card tier."
            brightness={1.16}
          >
            <BrollFloatingStatChartNBE
              title="PF BLACK CARD MIX CLIMB"
              unitLabel="PLNT FILINGS"
              bars={[
                { label: "FY2021 Mix", value: 62.6, displayValue: "62.6%" },
                { label: "FY2025 10-K", value: 66.5, displayValue: "66.5%", isRed: true },
                { label: "Q3 2026 Call", value: 68.0, displayValue: "68.0%" },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={S4[0].durationFrames + 24}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3537}>
              <SafeKicker label="THE 10-K REVERSAL · AVERAGE MONTHLY DUES DOUBLED PAST $10" tone="red" />

              {/* Top Split-Flap Counter + Black Card Reversal Slab */}
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 190,
                  display: "flex",
                  alignItems: "stretch",
                  justifyContent: "space-between",
                  gap: 36,
                }}
              >
                <div style={{ display: "flex", alignItems: "center" }}>
                  <SplitFlapCounterNBE
                    label="PLNT AVERAGE MONTHLY DUES"
                    fromValue="$10.00"
                    toValue="$19.51"
                    flipFrame={14}
                    flipDuration={12}
                    tone="ink"
                    width={490}
                    fontSize={80}
                  />
                </div>
                <div
                  style={{
                    flex: 1,
                    backgroundColor: "#181B22",
                    border: "3px solid rgba(250,250,247,0.28)",
                    borderLeft: `10px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "22px 28px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 24,
                    boxShadow: "0 18px 36px rgba(0,0,0,0.42)",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                      AUDITED FY2025 FORM 10-K · THE $10 MYTH BREAKS DOWN
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 700, color: "#FAFAF7", lineHeight: 1.04, marginTop: 6 }}>
                      66.5% PAY $24.99 BLACK CARD (68% IN Q3 &apos;26)
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.84)", lineHeight: 1.28, marginTop: 8 }}>
                      Most members aren&apos;t on the entry Classic card at all — lifting average dues from $17.63 (&apos;21) to $19.51 before the $49 annual fee.
                    </div>
                  </div>
                  <Img
                    src={staticFile("media/nbe/card_cutout.png")}
                    style={{ width: 132, height: 108, objectFit: "contain", flexShrink: 0, filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.36))" }}
                  />
                </div>
              </div>

              {/* Grounded mid-lower 3-tier breakdown ledger on ink surface */}
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 464,
                  backgroundColor: "#181B22",
                  border: "3px solid rgba(250,250,247,0.24)",
                  borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "24px 32px",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 28,
                  boxShadow: "0 20px 42px rgba(0,0,0,0.38)",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 224 }}>
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: "#D5D2CA", letterSpacing: 1.4 }}>
                      TIER 1 · CLASSIC ENTRY (33.5%)
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 700, color: "#FAFAF7", lineHeight: 1.0, marginTop: 8 }}>
                      $10 / $15 MO
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.82)", lineHeight: 1.28, marginTop: 10 }}>
                    Legacy members grandfathered at $10; new U.S. signups pay $15/mo — the door-opening marketing anchor.
                  </div>
                </div>

                <div
                  style={{
                    borderLeft: "2px dashed rgba(250,250,247,0.22)",
                    paddingLeft: 28,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: 224,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                      TIER 2 · PF BLACK CARD (66.5%)
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 700, color: NBE_SURFACES.ink.accentText, lineHeight: 1.0, marginTop: 8 }}>
                      $24.99 / MO
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.82)", lineHeight: 1.28, marginTop: 10 }}>
                    Two-thirds of the entire roster upgrades for multi-club access, guest passes, and massage chairs.
                  </div>
                </div>

                <div
                  style={{
                    borderLeft: "2px dashed rgba(255,98,91,0.42)",
                    paddingLeft: 28,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: 224,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                      BLENDED EFFECTIVE BILL
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 700, color: NBE_SURFACES.ink.accentText, lineHeight: 1.0, marginTop: 8 }}>
                      ~$23.59 / MO
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.82)", lineHeight: 1.28, marginTop: 10 }}>
                    $19.51 average monthly dues plus the $49 annual fee — more than double the famous $10 headline.
                  </div>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/card_cutout.png"
                items={[
                  { label: "BLACK CARD MIX", value: "66.5% (68% Q3 '26)", accent: true },
                  { label: "AVG MONTHLY DUES", value: "$19.51 BEFORE FEES", accent: true },
                  { label: "ANNUAL FEE", value: "+$49 / YR (~$23.59 EFF.)" },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3538}>
            <SafeKicker label="THE ROSTER MIX · TWO-THIRDS PAY $24.99 BLACK CARD" tone="ink" />
            <MarkerSplitBar
              title="TWO-THIRDS UPGRADE PAST THE *$10–$15* CLASSIC DOOR"
              subtitle="Audited PLNT FY2025 Form 10-K membership mix — climbing from 62.6% (2021) to 66.5% (FY25) and 68% (Q3 '26)"
              segments={[
                { label: "PF Black Card ($24.99/mo)", value: 66.5, displayValue: "66.5% BLACK CARD", isRed: true },
                { label: "Classic ($10 Legacy / $15 New)", value: 33.5, displayValue: "33.5% CLASSIC" },
              ]}
              surface="cream"
              x={88}
              y={176}
              width={1744}
              height={340}
              startFrame={-12}
              seed={3538}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 552,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `2.5px solid ${NBE_COLORS.red}`,
                  borderTop: `6px solid ${NBE_COLORS.red}`,
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.3 }}>
                  1. UPSELL ENGINE · HIGH-MARGIN PERKS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: NBE_COLORS.red, marginTop: 6 }}>
                  +$10/MO FOR ZERO EXTRA FLOOR SPACE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 6, lineHeight: 1.3 }}>
                  Black Card lifts monthly yield toward $24.99 while relying on the same low-cost suburban box and fixed machines.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `6px solid ${NBE_COLORS.ink}`,
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.3 }}>
                  2. THE NEXT LAYER · PAYMENT PLUMBING
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6 }}>
                  CORPORATE BARELY WANTS YOUR CREDIT CARD
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 6, lineHeight: 1.3 }}>
                  Even bigger than the Black Card upsell is how Planet Fitness pulls dues straight from your checking account.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "FY21 → FY25 DUES", value: "$17.63 → $19.51/MO" },
                { label: "BLACK CARD SHARE", value: "66.5% (FY25 10-K)", accent: true },
                { label: "PAYMENT RAIL", value: "BYPASSES CREDIT CARDS", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3539}>
              <SafeKicker label="THE REVERSAL VERDICT · HIGHER DUES & CHECKING-ACCOUNT PLUMBING" tone="ink" />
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
                <HeroMetricCard tag="BLACK CARD MIX" sub="Paying $24.99/mo!" accent="light" width={510} startFrame={-12}>
                  66.5%
                </HeroMetricCard>
                <HeroMetricCard tag="AVG MONTHLY DUES" sub="Before $49 annual fee!" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    $19.51
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="PAYMENT RAIL" sub="Skip expiring plastic!" accent="light" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                    BANK ACH
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/card_cutout.png"
                tag="NOT JUST $10 BARGAIN HUNTERS"
                caption="Optimism gets members inside — then two-thirds upgrade to $24.99 Black Cards, lifting blended dues to ~$23.59/mo."
                left={88}
                bottom={246}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep35/gym_padlock_cutout.png"
                tag="NEXT · 87% ACH & THE 71.9% TOLLBOOTH"
                caption="How direct bank routing numbers slash churn — and how corporate collects 7% off the top of 2,604 franchised clubs."
                right={88}
                bottom={246}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/tollgate_booth_cutout.png"
                items={[
                  { label: "EFFECTIVE AVG BILL", value: "~$23.59/MO W/ FEE" },
                  { label: "DIRECT BANK ACH", value: "~87% SYSTEM (92% CORP)", accent: true },
                  { label: "NEXT CHAPTER", value: "ACH & 71.9% TOLLBOOTH", accent: true },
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
