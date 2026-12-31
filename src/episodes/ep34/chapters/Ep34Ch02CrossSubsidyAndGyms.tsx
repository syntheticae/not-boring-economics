import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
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
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp34Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH02 = getEp34Chapter("ch02");
const B1 = getBeat(CH02, "b01_gym_benchmark"); // 0..592 (592f)
const B2 = getBeat(CH02, "b02_zero_marginal_cost"); // 592..972 (380f)
const B3 = getBeat(CH02, "b03_buffet_inversion"); // 972..1596 (624f)

const S1 = [
  { id: "b01_aer_study", startFrame: 0, durationFrames: 154 },
  { id: "b01_broll_table", startFrame: 154, durationFrames: 172 },
  { id: "b01_gym_bar", startFrame: 326, durationFrames: 134 },
  { id: "b01_gym_metrics", startFrame: 460, durationFrames: B1.durationFrames - 460 }, // 132f
];

const S2 = sliceSubShots(B2, 130); // [127, 127, 126] = 380f

const S3 = [
  { id: "b03_broll_sushi", startFrame: 0, durationFrames: 170 },
  { id: "b03_sushi_chart", startFrame: 170, durationFrames: 160 },
  { id: "b03_siniver_evidence", startFrame: 330, durationFrames: 148 },
  { id: "b03_inversion_verdict", startFrame: 478, durationFrames: B3.durationFrames - 478 }, // 146f
];

/**
 * 2 unique assigned daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch01/Ch03:
 * S1[1](172, broll_05) + S3[0](170, broll_04) = 342f (21.4% of 1596f).
 */
export const brollDurationFrames = 342;

export const Ep34Ch02CrossSubsidyAndGyms: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 16, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 12, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_gym_benchmark (0..592) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3420}>
            <SafeKicker label="THE GYM BENCHMARK · AMERICAN ECONOMIC REVIEW (2006)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="DELLAVIGNA & MALMENDIER (2006) · AMERICAN ECONOMIC REVIEW 96(3)"
              filingMeta="DOI: 10.1257/aer.96.3.694 · 7,752 HEALTH-CLUB MEMBERS · 3 CLUBS · 3 YEARS"
              excerptLines={[
                {
                  text: "Tracked 7,752 health-club members paying >$70/month on flat contracts who showed up only 4.3 times per month.",
                  highlightPhrase: "7,752 health-club members paying >$70/month",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Those light users spent over $17 per actual visit — far above a $10 casual day pass — funding the gym's heavy regulars.",
                  highlightPhrase: "spent over $17 per actual visit — far above a $10 casual day pass",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Light users quietly fund heavy users!"
              x={140}
              y={176}
              width={1540}
              startFrame={-10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "STUDY SAMPLE", value: "7,752 MEMBERS (3 YRS)" },
                { label: "AVG ATTENDANCE", value: "4.3 VISITS / MONTH" },
                { label: "ACTUAL VISIT COST", value: ">$17 VS. $10 PASS", accent: true },
              ]}
              bottom={104}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep34/broll/broll_05.mp4"
          playbackRate={0.85}
          mode="fullbleed"
          kicker="CROSS-SUBSIDY ENGINE · WHY FLAT-FEE GYMS PRINT CASH"
          badgeText=">$17 PER GYM VISIT"
          badgeSub="7,752 members paid >$70/mo yet showed up only 4.3 times a month."
          brightness={1.0}
        >
          <BrollFloatingStatChartNBE
            title="AER 2006 GYM OVERPAY"
            unitLabel="PER WORKOUT"
            bars={[
              { label: "Casual Day Pass", value: 10, displayValue: "$10 / visit" },
              { label: "Flat Member Actual", value: 17.5, displayValue: ">$17 / visit", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S1[1].durationFrames + 24}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3421}>
            <SafeKicker label="THE OVERPAY SPREAD · HOW LIGHT USERS SUBSIDIZE HEAVY REGULARS" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <EditorialBarChart
                title="FLAT-FEE GYM MATH: *>$17/VISIT* VS. $10 PASS"
                subtitle="DellaVigna & Malmendier (2006, AER): 7,752 flat-contract members paid >$70/mo while averaging 4.3 visits/mo"
                rows={[
                  { label: "Casual Day Pass", value: 10, displayValue: "$10 / visit", note: "Pay-as-you-go walk-in benchmark" },
                  { label: "Monthly Member Rate", value: 17.5, displayValue: ">$17 / visit", isRed: true, note: "Over 70% above walk-in rate on 4.3 visits/mo" },
                ]}
                maxValue={22}
                surface="cream"
                framed={false}
                width={1744}
                height={570}
                startFrame={-10}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3421}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "MONTHLY FLAT FEE", value: ">$70 / MONTH" },
                { label: "WALK-IN DAY PASS", value: "$10 / VISIT" },
                { label: "SUBSIDY SPREAD", value: "+70% PER VISIT", accent: true },
              ]}
              bottom={104}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3422}>
              <SafeKicker label="CROSS-SUBSIDY SCOREBOARD · WHY UNLIMITED GYMS THRIVE" tone="red" />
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
                <HeroMetricCard tag="GYM STUDY SAMPLE" sub="3 health clubs, 3 years!" accent="light" width={510} startFrame={-10}>
                  7,752
                </HeroMetricCard>
                <HeroMetricCard tag="ACTUAL VISITS" sub="Barely once a week!" accent="ink" width={510} startFrame={-10}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    4.3×/MO
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="EFFECTIVE PRICE" sub="Vs. $10 casual pass!" accent="red" width={510} startFrame={-10}>
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                    &gt;$17
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/cash_brick_cutout.png"
                tag="ABSENTEE REVENUE"
                caption="Gym owners collect predictable monthly dues even when light members skip three weeks in a row."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/thermal_receipt_cutout.png"
                tag="BUILT-IN CUSHION"
                caption="Light members who overpay per visit create the exact profit surplus that pays for heavy users."
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep34/buffet_plate_cutout.png"
                items={[
                  { label: "GYM DUES", value: ">$70 / MONTH FLAT" },
                  { label: "LIGHT USERS", value: "STAY & KEEP PAYING" },
                  { label: "NEXT FACTOR", value: "MARGINAL USAGE COST", accent: true },
                ]}
                bottom={104}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_zero_marginal_cost (592..972) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3423}>
              <SafeKicker label="THE MARGINAL-COST DIVIDE · TREADMILL RUN VS. CARVING STATION" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="GYM EXTRA WORKOUT"
                leftValue={0}
                leftPrefix="~$"
                leftSub="Extra jog on a treadmill costs the owner almost nothing"
                unitCount={36}
                unitShape="card"
                rightEyebrow="BUFFET EXTRA PLATE"
                rightStat="REAL COST"
                rightSub="Wholesale beef & shrimp drain cash!"
                rightCutoutSrc="media/ep34/buffet_plate_cutout.png"
                startFrame={-12}
                slamFrame={16}
                x={88}
                y={176}
                width={1744}
                height={636}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep34/chafing_dish_cutout.png"
                items={[
                  { label: "GYM EXTRA VISIT", value: "~$0 MARGINAL COST" },
                  { label: "BUFFET EXTRA TRIP", value: "WHOLESALE PROTEIN HIT", accent: true },
                  { label: "FLAT-FEE RULE", value: "NEEDS DIRT-CHEAP USAGE", accent: true },
                ]}
                bottom={104}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3424}>
            <SafeKicker label="WHY GYMS WIN TWICE · RECURRING DUES PLUS NEAR-ZERO WEAR" tone="ink" />
            <MarkerFlowDiagram
              title="HOW GYMS *PRINT CASH* ON FLAT-FEE CONTRACTS"
              subtitle="Recurring monthly revenue stays steady while extra treadmill usage costs the owner pennies"
              layout="horizontal"
              surface="cream"
              nodes={[
                { id: "g1", label: "FLAT $70+ DUES", sub: "Paid every month" },
                { id: "g2", label: "LIGHT SKIP", sub: "4.3 visits/mo avg" },
                { id: "g3", label: "~$0 MARGINAL", sub: "Extra jog is cheap" },
                { id: "g4", label: "CASH ENGINE", sub: "Double advantage", isRed: true },
              ]}
              edges={[
                { from: "g1", to: "g2", label: "Steady Dues" },
                { from: "g2", to: "g3", label: "Low Cost" },
                { from: "g3", to: "g4", label: "Locks Margin", isRed: true },
              ]}
              x={88}
              y={176}
              width={1744}
              height={450}
              startFrame={-12}
              seed={3424}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 656,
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
                  WIN #1 · STEADY LIGHT-USER DUES
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.ink, marginTop: 6, lineHeight: 1.28 }}>
                  Light members keep paying monthly contracts even when workouts drop off.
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
                  WIN #2 · NEAR-ZERO MARGINAL USAGE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.ink, marginTop: 6, lineHeight: 1.28 }}>
                  One more mile on a treadmill drains electricity pennies — not wholesale meat.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "REVENUE SIDE", value: "PREDICTABLE DUES" },
                { label: "COST SIDE", value: "~$0 PER EXTRA JOG" },
                { label: "VERDICT", value: "FLAT-FEE SWEET SPOT", accent: true },
              ]}
              bottom={104}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3425}>
            <SafeKicker label="THE BUFFET INVERSION · REAL WHOLESALE INVENTORY ON EVERY TRIP" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep34/chafing_dish_cutout.png"
              x={690}
              y={216}
              cutoutWidth={480}
              rotationDeg={-2.5}
              startFrame={-10}
              callouts={[
                {
                  fromX: 520,
                  fromY: 344,
                  toX: 730,
                  toY: 382,
                  label: "REAL MEAT COST",
                  noteX: 112,
                  noteY: 256,
                  curveOffset: -26,
                  startFrame: -6,
                },
                {
                  fromX: 1280,
                  fromY: 312,
                  toX: 1120,
                  toY: 368,
                  label: "ZERO NO-SHOWS",
                  noteX: 1296,
                  noteY: 236,
                  curveOffset: 26,
                  startFrame: -2,
                },
                {
                  fromX: 1280,
                  fromY: 548,
                  toX: 1120,
                  toY: 506,
                  label: "INVERTED MATH",
                  noteX: 1296,
                  noteY: 498,
                  curveOffset: -24,
                  startFrame: 2,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep34/serving_tongs_cutout.png"
              items={[
                { label: "GYM TREADMILL", value: "REUSABLE HARDWARE" },
                { label: "BUFFET STEAM PAN", value: "GONE ONCE EATEN", accent: true },
                { label: "UPFRONT PSYCHOLOGY", value: "TRIGGERS OVEREATING", accent: true },
              ]}
              bottom={104}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_buffet_inversion (972..1596) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep34/broll/broll_04.mp4"
            playbackRate={0.8}
            mode="fullbleed"
            kicker="SUNK-COST SALIENCE · CONTROLLED AYCE SUSHI EXPERIMENTS (2013)"
            badgeText="PAY FIRST → +18% MORE"
            badgeSub="Prepaying triggers sunk-cost hunting for your money's worth."
            brightness={1.08}
          >
            <BrollFloatingStatChartNBE
              title="AYCE SUSHI EXPERIMENT (2013)"
              unitLabel="PIECES EATEN"
              bars={[
                { label: "Paid After Meal", value: 21, displayValue: "~21 pcs" },
                { label: "Paid Before Meal", value: 25, displayValue: "~25 pcs (+18%)", isRed: true },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={S3[0].durationFrames + 24}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3426}>
            <SafeKicker label="THE PREPAY EFFECT · SINIVER, MEALEM & YANIV (2013)" tone="red" />
            <MarkerChart
              title="PAY UPFRONT: *~25 PIECES* VS. ~21 PAYING AFTER"
              subtitle="Controlled unlimited sushi experiments (Applied Economics, 2013): upfront payment drove ~4.5 extra pieces (~18% more)"
              data={[
                { label: "Pay-Before Diners", value: 25, displayValue: "~25 pcs", isRed: true },
                { label: "Pay-After Diners", value: 21, displayValue: "~21 pcs" },
              ]}
              maxValue={30}
              surface="cream"
              x={120}
              y={176}
              width={1680}
              height={610}
              startFrame={-24}
              seed={3426}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep34/buffet_plate_cutout.png"
              items={[
                { label: "PAY-BEFORE GROUP", value: "~25 SUSHI PIECES", accent: true },
                { label: "PAY-AFTER GROUP", value: "~21 SUSHI PIECES" },
                { label: "SUNK-COST SURGE", value: "+4.5 PIECES (~18%)", accent: true },
              ]}
              bottom={104}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3427}>
            <SafeKicker label="PEER-REVIEWED EVIDENCE · APPLIED ECONOMICS 45(35)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="SINIVER, MEALEM & YANIV (2013) · APPLIED ECONOMICS"
              filingMeta="DOI: 10.1080/00036846.2013.808309 · 2 CONTROLLED AYCE SUSHI EXPERIMENTS"
              excerptLines={[
                {
                  text: "In two controlled unlimited sushi experiments, diners who paid before sitting down ate roughly 25 pieces vs. 21 when paying after.",
                  highlightPhrase: "ate roughly 25 pieces vs. 21 when paying after",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Once cash leaves your hand at the door, sunk-cost salience drives ~4.5 extra pieces (~18% higher consumption) to get your money's worth.",
                  highlightPhrase: "drives ~4.5 extra pieces (~18% higher consumption)",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Pay at the door → hunt every dollar back!"
              x={140}
              y={176}
              width={1540}
              startFrame={-10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep34/serving_tongs_cutout.png"
              items={[
                { label: "PREPAY TRIGGER", value: "SUNK-COST SALIENCE" },
                { label: "MEASURED JUMP", value: "21 → 25 PIECES (+18%)", accent: true },
                { label: "BUFFET OUTCOME", value: "DOUBLE INVERSION", accent: true },
              ]}
              bottom={104}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3428}>
              <SafeKicker label="THE DOUBLE INVERSION · BOTH HALVES OF GYM MATH FLIP" tone="ink" />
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
                <HeroMetricCard tag="GYM MARGINAL COST" sub="Extra jog costs pennies!" accent="light" width={510} startFrame={-10}>
                  ~$0
                </HeroMetricCard>
                <HeroMetricCard tag="PREPAY SUSHI JUMP" sub="25 vs. 21 pieces eaten!" accent="ink" width={510} startFrame={-10}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    +18%
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="CARVING STATION" sub="Real wholesale meat!" accent="light" width={510} startFrame={-10}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                    BLEED
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep34/buffet_plate_cutout.png"
                tag="BOTH HALVES FLIPPED"
                caption="Unlike gyms, buffets face real wholesale meat cost on every plate AND diners actively hunt their money's worth."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/chicken_cutout.png"
                tag="NEXT · THE 1976 EQUATION"
                caption="Watch what happens to that fragile cross-subsidy the instant management raises the flat door ticket."
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep34/chafing_dish_cutout.png"
                items={[
                  { label: "GYM ENGINE", value: "LIGHT PAYS + ~$0 USE" },
                  { label: "BUFFET REALITY", value: "REAL MEAT + +18% EAT", accent: true },
                  { label: "NEXT CHAPTER", value: "ADVERSE SELECTION SPIRAL", accent: true },
                ]}
                bottom={104}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
