import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { AsymmetricLemonCollapseBoard } from "../../../components/nbe/AsymmetricLemonCollapseBoard";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp33Chapter,
} from "./chapterHelpers";

const CH07 = getEp33Chapter("ch07");
const B1 = getBeat(CH07, "b01_health_death_spiral"); // 0..644 (644f)
const B2 = getBeat(CH07, "b02_credit_rationing_trap"); // 644..1119 (475f)
const B3 = getBeat(CH07, "b03_final_curb_lesson"); // 1119..1834 (715f)

/** Beat 1 (644f): broll_16 contract review (160f) + cream StagedMarkerLineChart Harvard PPO (264f) + ink HeroMetricCard 3 YEARS (220f). */
const S1_A = 160;
const S1_B = 264;
const S1_C = Math.max(60, B1.durationFrames - S1_A - S1_B); // 220f

/** Beat 2 (475f): broll_13 counting US bills (148f) + cream ComparisonScaleBoard Stiglitz-Weiss (172f) + crimson CutoutStage marble bank (155f). */
const S2_A = 148;
const S2_B = 172;
const S2_C = Math.max(60, B2.durationFrames - S2_A - S2_B); // 155f

/** Beat 3 (715f): broll_02 keys handover (135f) + cream AsymmetricLemonCollapseBoard callback (225f) + broll_15 aerial highway (128f) + ink Closing HeroMetricCard (227f). */
const S3_A = 135;
const S3_B = 225;
const S3_C = 128;
const S3_D = Math.max(60, B3.durationFrames - S3_A - S3_B - S3_C); // 227f

/**
 * 4 unique allocated Ch07 daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch06 (09,10,11,14):
 * S1_A(160, broll_16) + S2_A(148, broll_13) + S3_A(135, broll_02) + S3_C(128, broll_15)
 * = 571f (31.1% of 1834f).
 */
export const brollDurationFrames = 571;

export const Ep33Ch07BeyondTheCarLot: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + S1_B + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + S1_B + 10, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
    { frame: B2.startFrame + S2_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + S2_B + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + S2_B + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + S3_B + S3_C + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3_A + S3_B + S3_C + 10, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        bgmMode="master"
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.36}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        silenceDips={[{ startFrame: B3.startFrame + S3_A + S3_B + S3_C - 12, endFrame: B3.startFrame + S3_A + S3_B + S3_C, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_health_death_spiral (0..644) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_16.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · THE LEMON TRAP BEYOND CAR DEALERSHIPS"
          badgeText="HEALTH SPIRAL"
          badgeSub="When healthy buyers exit first, insurance pools unravel just like used cars."
          playbackRate={0.9}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/thermal_receipt_cutout.png"
            label="HARVARD PPO (1995)"
            sublabel="Cutler & Reber (1998)"
            position="top-right"
            stickerSize={174}
            startFrame={-8}
            durationFrames={S1_A + 20}
            seed={3371}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3372}>
              <SafeKicker label="CUTLER & REBER (1998, QJE 113:2) · HARVARD PPO DEATH SPIRAL" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 174 }}>
                <StagedMarkerLineChart
                  title="HARVARD PPO *DEATH SPIRAL* (1995–1998)"
                  subtitle="Fixed-voucher switch drove healthy workers out (elasticity ≈ -2), jumping premiums ~$1,000 in 1996 until Year-3 collapse"
                  series={[
                    {
                      name: "Harvard PPO Pool Share (Schematic)",
                      isRed: true,
                      revealStartFrame: -12,
                      revealDurationFrames: 26,
                      points: [
                        { label: "1995 Voucher", value: 20, displayValue: "~20% Share" },
                        { label: "1996 Hike", value: 11, displayValue: "+$1,000/yr" },
                        { label: "1997 Sicker Pool", value: 4, displayValue: "High Claims" },
                        { label: "1998 (Yr 3)", value: 0, displayValue: "Collapsed" },
                      ],
                    },
                  ]}
                  maxValue={25}
                  calloutText="+$1,000 ANNUAL PREMIUM JUMP (1996) → COLLAPSED IN 3 YEARS"
                  calloutFrame={14}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={620}
                  seed={3372}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "1996 PREMIUM JUMP", value: "+$1,000 / YEAR", accent: true },
                  { label: "DEMAND ELASTICITY", value: "≈ -2 (HEALTHY EXIT)" },
                  { label: "WELFARE TRADE-OFF", value: "5–8% SAVE / 2–4% LOSS" },
                ]}
                bottom={108}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A + S1_B} durationInFrames={S1_C}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3373}>
              <SafeKicker label="THE 3-YEAR COLLAPSE · CUTLER & REBER (1998, QJE)" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  top: 208,
                  width: 1744,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 40,
                }}
              >
                <HeroMetricCard
                  tag="TIME TO COLLAPSE"
                  sub="Harvard generous PPO!"
                  accent="red"
                  width={510}
                  startFrame={-12}
                >
                  <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                    3 YEARS
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard
                  tag="1996 PREMIUM JUMP"
                  sub="After 1995 fixed voucher"
                  accent="light"
                  width={510}
                  startFrame={-12}
                >
                  +$1,000
                </HeroMetricCard>
                <HeroMetricCard
                  tag="PRE-SPIRAL SHARE"
                  sub="Healthy staff exited first"
                  accent="ink"
                  width={510}
                  startFrame={-12}
                >
                  <RedPenWrap mode="underline" padY={10} startFrame={6} color={NBE_SURFACES.ink.accentText}>
                    ~20%
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep33/fresh_lemon_cutout.png"
                tag="ADVERSE SELECTION IN HEALTH INSURANCE"
                caption="Healthy workers switched to cheaper plans, concentrating sicker claims inside the generous PPO."
                left={88}
                bottom={252}
                width={846}
              />
              <CutoutSpecimenStrip
                src="media/nbe/thermal_receipt_cutout.png"
                tag="CUTLER & REBER (1998, QJE 113:2)"
                caption="Employer saved 5–8% gross, yet adverse selection inflicted a 2–4% welfare loss and killed the plan."
                right={88}
                bottom={252}
                width={846}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/gavel_cutout.png"
                items={[
                  { label: "HARVARD VOUCHER", value: "1995 FIXED SWITCH" },
                  { label: "PREMIUM SHOCK", value: "+$1,000 IN YEAR 1", accent: true },
                  { label: "PLAN OUTCOME", value: "COLLAPSED IN 3 YRS", accent: true },
                ]}
                bottom={108}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_credit_rationing_trap (644..1119) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={S2_A}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_13.mp4"
          mode="fullbleed"
          kicker="STIGLITZ & WEISS (1981, AER) · CREDIT RATIONING IN BANKING"
          badgeText="CREDIT RATIONING"
          badgeSub="Crank interest rates sky-high, and safe borrowers are the first to walk away."
          playbackRate={0.9}
          brightness={1.02}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/marble_bank_cutout.png"
            label="NOBEL BANKING PROOF"
            sublabel="Higher rates cut profit!"
            position="top-right"
            stickerSize={176}
            startFrame={-8}
            durationFrames={S2_A + 20}
            seed={3374}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A} durationInFrames={S2_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3375}>
              <SafeKicker label="STIGLITZ & WEISS (1981, AER 71:3) · IMPERFECT INFORMATION IN BANKING" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="STIGLITZ & WEISS · AER LANDMARK PROOF"
                leftValue={1981}
                leftDecimals={0}
                leftSub="Raising loan rates repels safe borrowers & worsens default risk"
                unitCount={40}
                unitShape="coin"
                rightEyebrow="EQUILIBRIUM RESPONSE · BANK STRATEGY"
                rightStat="RATIONED"
                rightSub="Banks cap rates & turn borrowers away!"
                rightCutoutSrc="media/nbe/marble_bank_cutout.png"
                startFrame={-10}
                slamFrame={10}
                x={88}
                y={166}
                width={1744}
                height={570}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "RATE HIKE EFFECT", value: "SAFE BORROWERS WALK" },
                  { label: "REMAINING POOL", value: "RISKY APPLICANTS", accent: true },
                  { label: "EQUILIBRIUM", value: "CREDIT RATIONING", accent: true },
                ]}
                bottom={108}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A + S2_B} durationInFrames={S2_C}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3376}>
              <SafeKicker label="ADVERSE SELECTION IN LENDING · WHY BANKS RATION CREDIT" tone="ink" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/nbe/marble_bank_cutout.png"
                cutoutWidth={470}
                rotationDeg={-3}
                x={270}
                y={248}
                startFrame={-10}
                callouts={[
                  {
                    fromX: 1180,
                    fromY: 268,
                    toX: 755,
                    toY: 340,
                    label: "SAFE BORROWERS WALK",
                    noteX: 1210,
                    noteY: 238,
                    curveOffset: -22,
                    startFrame: -8,
                  },
                  {
                    fromX: 1180,
                    fromY: 468,
                    toX: 760,
                    toY: 482,
                    label: "RISKY POOL REMAINS",
                    noteX: 1210,
                    noteY: 438,
                    curveOffset: -8,
                    startFrame: -2,
                  },
                  {
                    fromX: 1180,
                    fromY: 662,
                    toX: 755,
                    toY: 605,
                    label: "BANKS RATION CREDIT",
                    noteX: 1210,
                    noteY: 632,
                    curveOffset: 22,
                    startFrame: 4,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/rubber_stamp_cutout.png"
                items={[
                  { label: "AUTHORS", value: "STIGLITZ & WEISS (1981)" },
                  { label: "PROFIT TRAP", value: "HIGH RATES HURT BANKS" },
                  { label: "OUTCOME", value: "EQUILIBRIUM RATIONING", accent: true },
                ]}
                bottom={108}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_final_curb_lesson (1119..1834) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_02.mp4"
          mode="fullbleed"
          kicker="TRUST ARCHITECTURE · BRIDGING WHAT ONE SIDE KNOWS & THE OTHER FEARS"
          badgeText="TRUST BRIDGES"
          badgeSub="Return policies, credit bureaus, warranties & diplomas solve the same gap."
          playbackRate={0.92}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep33/car_key_fob_cutout.png"
            label="EVERYDAY SIGNALS"
            sublabel="Proof defeats suspicion!"
            position="top-right"
            stickerSize={174}
            startFrame={-8}
            durationFrames={S3_A + 20}
            seed={3377}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3378}>
              <SafeKicker label="THE UNIFIED TAKEAWAY · GEORGE AKERLOF (1970) & TRUST INSTITUTIONS" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 178,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <AsymmetricLemonCollapseBoard
                  sourceTag="AKERLOF (1970) · TRUST INSTITUTIONS SUMMARY"
                  modelBadge="TRUST ARCHITECTURE"
                  headline="The Hidden Cost of *Being a Stranger.*"
                  leftHeader="1. THE INFORMATION GAP"
                  leftBadge="EVERY MARKET"
                  goodTitle="PRIVATE KNOWLEDGE"
                  goodTag="SELLER KNOWS"
                  goodDetail="True car condition, borrower safety, or health risk stays hidden"
                  badTitle="BUYER SUSPICION"
                  badTag="DISCOUNTS ALL"
                  badDetail="Unverified strangers face instant haircuts—even on spotless goods"
                  blindRuleLabel="INSTITUTIONAL BRIDGE"
                  blindRuleValue="WARRANTIES · DATA · LAWS"
                  conduitTopLabel="CREDIBLE SIGNALS"
                  conduitCenterBadge="PROVE QUALITY"
                  conduitBottomLabel="KEEP TRADE ALIVE"
                  rightHeader="2. WHERE THE LEMON TRAP STRIKES"
                  rightBadge="3 MARKETS PROVED"
                  rounds={[
                    {
                      label: "1. USED AUTO LOTS",
                      qualityPct: 83,
                      statusText: "83.3% vs 52.7%",
                      sub: "CPO warranties (+3.6%), CARFAX (35B+ records) & Lemon Laws bridge trust",
                    },
                    {
                      label: "2. HEALTH INSURANCE",
                      qualityPct: 48,
                      statusText: "3-YR COLLAPSE",
                      sub: "Harvard PPO voucher sparked +$1,000 hike & total shutdown (Cutler & Reber)",
                    },
                    {
                      label: "3. BANK LENDING",
                      qualityPct: 24,
                      statusText: "CREDIT RATIONED",
                      sub: "Sky-high interest rates repel safe borrowers first (Stiglitz & Weiss 1981)",
                      isHeroRed: true,
                    },
                  ]}
                  metrics={[
                    { label: "10-FOOT CURB TOLL", value: "$5,100", sub: "~10% off $51,091 KBB avg", isRed: true },
                    { label: "CPO TRUST SIGNAL", value: "+3.6%", sub: "2.61M certified sales (2025)" },
                    { label: "NOBEL LEGACY", value: "2001", sub: "Akerlof · Spence · Stiglitz" },
                  ]}
                  stampLabel="TRUST WINS"
                  stampSub="PROOF BEATS SUSPICION"
                  footerLeft="Return policies, credit bureaus, warranties & diplomas bridge what one side knows and the other fears"
                  footerRight="AKERLOF (1970) · EP33"
                  cutoutSrc="media/ep33/car_key_fob_cutout.png"
                  startFrame={-12}
                  stampFrame={6}
                  width={1560}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B} durationInFrames={S3_C}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_15.mp4"
          mode="fullbleed"
          kicker="THE FINAL CURB LESSON · NOT WORN RUBBER"
          badgeText="10 FEET → -$5,100"
          badgeSub="Mechanically spotless—yet the moment you exit, you become a stranger."
          playbackRate={0.92}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep33/fresh_lemon_cutout.png"
            label="THE STRANGER TOLL"
            sublabel="Asymmetry costs ~10%!"
            position="top-right"
            stickerSize={174}
            startFrame={-8}
            durationFrames={S3_C + 20}
            seed={3379}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B + S3_C} durationInFrames={S3_D}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3380}>
              <SafeKicker label="NOT BORING ECONOMICS · EP33 CLOSING LEDGER (AKERLOF 1970)" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  top: 204,
                  width: 1744,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 40,
                }}
              >
                <HeroMetricCard
                  tag="TOLL OF ASYMMETRIC TRUST"
                  sub="Instant ~10% curb haircut!"
                  accent="red"
                  width={510}
                  startFrame={-12}
                >
                  <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                    $5,100
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard
                  tag="NEW CAR AVG PRICE"
                  sub="KBB / Cox Auto (Nov 2026)"
                  accent="light"
                  width={510}
                  startFrame={-12}
                >
                  $51,091
                </HeroMetricCard>
                <HeroMetricCard
                  tag="NOBEL INSIGHT"
                  sub="Akerlof · Spence · Stiglitz"
                  accent="ink"
                  width={510}
                  startFrame={-12}
                >
                  <RedPenWrap mode="underline" padY={10} startFrame={6} color={NBE_SURFACES.ink.accentText}>
                    2001
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 586,
                  backgroundColor: "#181B22",
                  border: "2px solid rgba(250,250,247,0.22)",
                  borderLeft: `8px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "20px 30px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 28,
                }}
              >
                <Img
                  src={staticFile("media/ep33/car_key_fob_cutout.png")}
                  style={{
                    width: 112,
                    height: 88,
                    objectFit: "contain",
                    flexShrink: 0,
                    filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.4))",
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: "0.08em" }}>
                    THE ECONOMICS BEHIND THE 10-FOOT CURB DROP
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 26, fontWeight: 700, color: "#FAFAF7", marginTop: 6, lineHeight: 1.24 }}>
                    You aren&apos;t paying for worn rubber when a spotless car rolls off the lot—$5,100 is simply the toll for becoming a stranger in a market built on trust.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 38, fontWeight: 900, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                  ~10% DAY 1
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep33/red_sedan_cutout.png"
                items={[
                  { label: "DAY-1 CURB TOLL", value: "~10% ($5,100)", accent: true },
                  { label: "5-YR AVG DROP", value: "41.8% (iSEECARS)" },
                  { label: "CPO TRUST FIX", value: "+3.6% (2.61M)", accent: true },
                ]}
                bottom={108}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
