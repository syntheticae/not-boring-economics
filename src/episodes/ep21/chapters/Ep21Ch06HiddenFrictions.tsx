import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep21Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp21Chapter, sliceSubShots } from "./chapterHelpers";

const CH06 = getEp21Chapter("ch06");
const B1 = getBeat(CH06, "hospital_hoarding_game"); // 0..664 (664f)
const B2 = getBeat(CH06, "bonus_point_fix"); // 664..1416 (752f)
const B3 = getBeat(CH06, "medicare_57b_receipt"); // 1416..2104 (688f)
const B4 = getBeat(CH06, "family_voucher_innovation"); // 2104..3111 (1007f)

const S1 = sliceSubShots(B1, 136); // 5 shots: [133, 133, 133, 133, 132]
const S2 = sliceSubShots(B2, 128); // 6 shots: [126, 126, 125, 125, 125, 125]
const S3 = sliceSubShots(B3, 140); // 5 shots: [138, 138, 138, 137, 137]
const S4 = sliceSubShots(B4, 128); // 8 shots: [126, 126, 126, 126, 126, 126, 126, 125]

/**
 * 9 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](133, broll_12_glass_tower) + S1[3](133, broll_13_city_skyline)
 * + S2[1](126, broll_10_airplane_sky) + S2[4](125, broll_06_study_team)
 * + S3[1](138, broll_03_dollars) + S3[3](137, broll_02_capitol)
 * + S4[1](126, broll_17_spring_park) + S4[4](126, broll_04_lab_clean)
 * + S4[6](126, broll_07_desk_notes) = 1170f (37.6% of 3111f).
 */
export const brollDurationFrames = 1170;

export const Ep21Ch06HiddenFrictions: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        bgmMode="master"
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 16, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: hospital_hoarding_game (0..664) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_12_glass_tower.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · ASHLAGI & ROTH (THEORETICAL ECONOMICS 2014)"
          badgeText="THE HOSPITAL HOARDING TRAP"
          badgeSub="Even with zero cash, game theorists caught transplant centers withholding easy pairs."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep21/office_stamp_cutout.png"
            label="INCENTIVE AUDIT"
            sublabel="Easy pairs kept in-house!"
            position="top-right"
            startFrame={10}
            durationFrames={108}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={602}>
            <SafeKicker label="GAME-THEORY AUDIT · ASHLAGI & ROTH (2014)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="THEORETICAL ECONOMICS · VOL. 9 (2014)"
              filingMeta="ITAI ASHLAGI & ALVIN E. ROTH — 'FREE RIDING & PARTICIPATION IN LARGE SCALE, MULTI-HOSPITAL KIDNEY EXCHANGE'"
              excerptLines={[
                {
                  text: "Hospitals face a strategic temptation to match easy pairs internally",
                  highlightPhrase: "match easy pairs internally",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "and submit only their hardest-to-match Type O patients to the national pool,",
                  highlightPhrase: "only their hardest-to-match Type O patients",
                  highlightColor: "red",
                  highlightFrame: 14,
                },
                {
                  text: "thinning out the shared clearinghouse for every other hospital.",
                },
              ]}
              marginNote="Classic free-rider trap!"
              x={140}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="PRIMARY PAPER" text="Ashlagi & Roth (2014), Theoretical Economics 9:817–863" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={603}>
            <SafeKicker label="THE TRANSPLANT DIRECTOR'S TEMPTATION" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Keep Easy Swaps In-House — Dump{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Hard Cases</span>
                </RedPenWrap>{" "}
                Into the Pool.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Faster &amp; simpler locally — disastrous when 300 clinics do it at once!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="LOCAL INCENTIVE" sub="Guarantee 2 quick wins today" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>HOARD</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep21/swap_chain_links_cutout.png"
              tag="FREE-RIDING MECHANISM"
              caption="When clinics hoard easy pairs, hard-to-match patients sit trapped nationwide."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_13_city_skyline.mp4"
          mode="fullbleed"
          kicker="MULTIPLIED ACROSS HUNDREDS OF CLINICS"
          badgeText="THE NATIONAL POOL STARVES"
          badgeSub="A clearinghouse is a public good: if everyone withholds easy trades, liquidity dries up."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={605}>
            <SafeKicker label="THE PUBLIC-GOOD COLLAPSE LOOP" tone="red" />
            <MarkerFlowDiagram
              title="How Hospital Free-Riding Starves Hard-to-Match Patients"
              subtitle="INDIVIDUAL RATIONALITY AT EACH CLINIC BREAKS THE NATIONAL MARKET"
              layout="horizontal"
              nodes={[
                { id: "h1", label: "Easy Pairs", sub: "Swapped in-house" },
                { id: "h2", label: "National Pool", sub: "Only hard Type O", isRed: true },
                { id: "h3", label: "Pool Starves", sub: "Patients stranded!", isRed: true },
              ]}
              edges={[
                { from: "h1", to: "h2", label: "Withheld Locally" },
                { from: "h2", to: "h3", label: "Liquidity Dies", isRed: true },
              ]}
              x={88}
              y={195}
              width={1744}
              height={660}
              startFrame={-12}
            />
            <SourceBadge tag="ASHLAGI & ROTH" text="Public-good liquidity needs explicit participation incentives" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: bonus_point_fix (664..1416) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={611}>
              <SafeKicker label="THE AIRLINE LOYALTY FIX · BONUS-POINT CREDITS" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                  Market Designers Borrowed an{" "}
                  <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                    <span>Airline Loyalty</span>
                  </RedPenWrap>{" "}
                  Trick.
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                  Share easy pairs into the national pool → earn priority points for your toughest cases!
                </div>
              </div>
              <div style={{ position: "absolute", right: 88, top: 230 }}>
                <SplitFlapCounterNBE
                  label="HOSPITAL STRATEGY FLIP"
                  fromValue="HOARD PAIRS"
                  toValue="EARN PRIORITY"
                  flipFrame={16}
                  flipDuration={14}
                  tone="red"
                  width={500}
                  fontSize={58}
                />
              </div>
              <CutoutSpecimenStrip
                src="media/ep21/priority_voucher_cutout.png"
                tag="INCENTIVE COMPATIBILITY"
                caption="Cooperation suddenly beats hoarding — without spending a single dollar of cash."
                left={88}
                bottom={132}
                width={660}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_10_airplane_sky.mp4"
          mode="fullbleed"
          kicker="FREQUENT-FLYER MECHANICS · HOSPITAL EDITION"
          badgeText="PRIORITY POINTS"
          badgeSub="Contributing an easy pair or altruistic donor bumps a center's hardest patients to #1."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep21/priority_voucher_cutout.png"
            label="BONUS CREDITS"
            sublabel="Jump to front of line!"
            position="top-right"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={613}>
            <SafeKicker label="THE PARTICIPATION SCOREBOARD" tone="ink" />
            <PnLStatement
              filingTag="MULTI-HOSPITAL CLEARINGHOUSE RULES"
              title="How Bonus Credits Realigned 300+ Hospitals"
              period="INCENTIVE DESIGN LEDGER"
              rows={[
                { label: "Hospital Contributes Easy Pair to Pool", value: "+PRIORITY", pct: "CREDIT" },
                { label: "Hospital Contributes Altruistic Spark", value: "+TOP RANK", pct: "CHAIN LEAD" },
                { label: "Hospital's Hardest Type O Patient", value: "FRONT OF LINE", pct: "MATCHED", highlightRed: true },
                { label: "Dominant Equilibrium Strategy", value: "COOPERATE", pct: "BEATS HOARDING", highlightRed: true, isTotal: true },
              ]}
              circleRowIndex={3}
              circleStartFrame={14}
              startFrame={-24}
              x={88}
              y={215}
              width={1080}
              footnote="Credits replace cash with institutional priority — keeping the national pool thick."
            />
            <div style={{ position: "absolute", right: 88, top: 235 }}>
              <HeroMetricCard tag="EQUILIBRIUM FLIP" sub="Sharing beats local hoarding" accent="red" width={490}>
                <RedPenWrap mode="circle" startFrame={12} padX={14} padY={10} color="#FFFFFF">
                  <span>1ST UP</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="ASHLAGI & ROTH" text="Points-based clearinghouse incentive mechanism" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={614}>
            <SafeKicker label="WHY MARKET DESIGN NEVER STOPS AT V1" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 226, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Fix the Incentives, and{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Cooperation</span>
                </RedPenWrap>{" "}
                Becomes Self-Interest.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                And every unlocked swap hits a $57.1 billion federal receipt nobody talks about!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="HIDDEN FISCAL STAKE" sub="2024 Medicare ESKD tab" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>$57.1B</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep21/office_stamp_cutout.png"
              tag="USRDS 2026 NIH REPORT"
              caption="Next: open Medicare's actual End-Stage Kidney Disease spending ledger."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_06_study_team.mp4"
          mode="fullbleed"
          kicker="FROM HOSPITAL GAMES TO FEDERAL BUDGETS"
          badgeText="LIVES + TAXPAYERS"
          badgeSub="Every stalled kidney swap doesn't just delay recovery — it extends costly clinic dialysis."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={616}>
            <SafeKicker label="THE REGISTRY CREDIT RULEBOOK" tone="ink" />
            <ThermalReceipt
              header="HOSPITAL PRIORITY LEDGER"
              subHeader="ANTI-HOARDING RULES"
              items={[
                { label: "CONTRIBUTE EASY PAIR", price: "+PRIORITY PTS" },
                { label: "CONTRIBUTE ALTRUISTIC DONOR", price: "+CHAIN CREDIT" },
                { label: "KEEP ALL EASY PAIRS LOCAL", price: "0 PRIORITY" },
                { label: "NET EFFECT ON POOL DEPTH", price: "THICK & LIQUID" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-45}
              x={88}
              y={214}
              width={800}
              rotationDeg={-1.0}
              footer="SOURCE: ASHLAGI & ROTH (2014) · NKR POINT RULES"
            />
            <div style={{ position: "absolute", right: 88, top: 244 }}>
              <HeroMetricCard tag="SYSTEM UPGRADE" sub="Liquidity protected without cash" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>THICK</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: medicare_57b_receipt (1416..2104) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={621}>
              <SafeKicker label="NIH / USRDS 2026 ANNUAL DATA REPORT" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                  Medicare Spends{" "}
                  <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                    <span>$57.1 Billion</span>
                  </RedPenWrap>{" "}
                  a Year on Kidney Failure.
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                  5% of the entire Medicare budget — covering permanent kidney failure at any age!
                </div>
              </div>
              <div style={{ position: "absolute", right: 88, top: 230 }}>
                <SplitFlapCounterNBE
                  label="ANNUAL COST PER PATIENT (USRDS)"
                  fromValue="$111K DIALYSIS"
                  toValue="$41.6K TRANSPLANT"
                  flipFrame={16}
                  flipDuration={14}
                  tone="red"
                  width={510}
                  fontSize={54}
                />
              </div>
              <CutoutSpecimenStrip
                src="media/ep21/office_stamp_cutout.png"
                tag="2.67× COST DROP"
                caption="Transplantation saves Medicare ~$69,484 per patient every single year."
                left={88}
                bottom={132}
                width={660}
              />
              <SourceBadge tag="NIH / USRDS" text="2026 Annual Data Report (2024 Medicare ESKD Spend)" right={88} bottom={84} dark />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_03_dollars.mp4"
          mode="fullbleed"
          kicker="FEDERAL TAXPAYER LEDGER · DIALYSIS VS. TRANSPLANT"
          badgeText="~$70,000 SAVED / YR"
          badgeSub="In-center hemodialysis runs $111,070/yr vs. $41,586/yr for a functioning transplant."
        >
          <BrollFloatingStatChartNBE
            title="MEDICARE COST PER PATIENT/YR"
            unitLabel="USRDS 2026"
            bars={[
              { label: "Clinic Hemodialysis", value: 111070, displayValue: "$111,070", isRed: true },
              { label: "Functioning Transplant", value: 41586, displayValue: "$41,586" },
            ]}
            position="top-right"
            tone="paper"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={623}>
            <SafeKicker label="THE $69,484 ANNUAL TAXPAYER BRIDGE" tone="red" />
            <MarkerWaterfallChart
              title="Medicare Annual Per-Patient Spend: Dialysis vs. Transplant"
              subtitle="NIH / USRDS 2026 ANNUAL DATA REPORT (PER-PERSON PER-YEAR COST)"
              steps={[
                { label: "Clinic Dialysis", delta: 111.1, displayValue: "$111.1K", kind: "start" },
                { label: "Annual Savings", delta: -69.5, displayValue: "-$69.5K", kind: "negative", isRed: true },
                { label: "Transplant Care", delta: 41.6, displayValue: "$41.6K", kind: "total" },
              ]}
              x={140}
              y={192}
              width={1560}
              height={660}
              startFrame={-24}
            />
            <SourceBadge tag="USRDS 2026" text="Hemodialysis $111,070 vs. Transplant $41,586 PPPY" left={88} bottom={84} />
            <ContrastPenTag text="Nearly $70K saved per patient EVERY year!" right={88} bottom={84} fontSize={36} tone="red" startFrame={8} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_02_capitol.mp4"
          mode="fullbleed"
          kicker="5% OF THE ENTIRE MEDICARE BUDGET"
          badgeText="$57.1 BILLION / YR"
          badgeSub="Zero-cash matching algorithms unlock both human longevity and billions in fiscal relief."
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={88}
            y={772}
            width={560}
            height={54}
            startFrame={10}
            durationFrames={110}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={625}>
            <SafeKicker label="THE FISCAL REALITY OF MATCHING MATH" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="MEDICARE ANNUAL ESKD BILL"
              leftValue={57.1}
              leftPrefix="$"
              leftSuffix="B"
              leftDecimals={1}
              leftSub="5% of total Medicare spending"
              unitCount={57}
              unitShape="card"
              rightEyebrow="SAVINGS PER TRANSPLANT"
              rightStat="~$70K/YR"
              rightSub="Every year in ongoing care saved!"
              rightCutoutSrc="media/ep21/office_stamp_cutout.png"
              startFrame={-18}
              slamFrame={10}
              x={88}
              y={184}
              width={1744}
              height={760}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: family_voucher_innovation (2104..3111) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={631}>
            <SafeKicker label="THE FINAL BARRIER · TIME ITSELF" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1050 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                How Do You Trade a Kidney Across{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Fifteen Years?</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                Grandpa is healthy today — but his grandson won&apos;t need a transplant until college!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="UCLA FAMILY VOUCHER" sub="Dr. Jeffrey Veale & NKR (2014)" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>15 YRS</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep21/priority_voucher_cutout.png"
              tag="GENERATIONAL TIME GAP"
              caption="You can't freeze a living kidney in a vault — so UCLA invented a priority voucher."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_17_spring_park.mp4"
          mode="fullbleed"
          kicker="UCLA HEALTH & NATIONAL KIDNEY REGISTRY (2014–2021)"
          badgeText="DONATE NOW · CLAIM LATER"
          badgeSub="A healthy grandparent donates today to start a chain; their grandchild holds a priority voucher."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep21/priority_voucher_cutout.png"
            label="FAMILY VOUCHER"
            sublabel="Time barrier broken!"
            position="top-right"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={633}>
            <SafeKicker label="THE PRIORITY VOUCHER SPECIMEN" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep21/priority_voucher_cutout.png"
              callouts={[
                { fromX: 430, fromY: 420, toX: 620, toY: 465, label: "Grandpa donates today", noteX: 96, noteY: 345, startFrame: 6 },
                { fromX: 1470, fromY: 425, toX: 1295, toY: 470, label: "Claimed in ~5 months!", noteX: 1320, noteY: 345, startFrame: 12 },
              ]}
              x={575}
              y={280}
              cutoutWidth={770}
              rotationDeg={-1.6}
              startFrame={-8}
              stickerBorderPx={0}
            />
            <SourceBadge tag="UCLA / NKR" text="Veale & Gritsch (2021 JAMA Surgery / AJT Audit)" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={634}>
            <SafeKicker label="7-YEAR UCLA CLINICAL AUDIT (2014–2021)" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                250 Voucher Donors Triggered{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>573 Transplants.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                2.3× downstream yield — and cut months off registry wait times for everyone!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="UCLA 7-YEAR VOUCHER MULTIPLIER"
                fromValue="250 DONORS"
                toValue="573 TRANSPLANTS"
                flipFrame={16}
                flipDuration={14}
                tone="paper"
                width={510}
                fontSize={54}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep21/priority_voucher_cutout.png"
              tag="EVERY REDEEMED VOUCHER"
              caption="Matched in 36 to 155 days (~5 months) vs. a ~4-year standard waitlist!"
              right={88}
              bottom={132}
              width={620}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_04_lab_clean.mp4"
          mode="fullbleed"
          kicker="SHAVING MONTHS OFF THE NATIONAL QUEUE"
          badgeText="36–155 DAYS TO MATCH"
          badgeSub="Every single redeemed family voucher in the 7-year audit matched within about 5 months."
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[5].startFrame} durationInFrames={S4[5].durationFrames}>
        <DeskCameraCanvas
          worldWidth={2600}
          worldHeight={1480}
          keyframes={[
            { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
            { frame: 64, fx: 1380, fy: 620, zoom: 1.08 },
            { frame: 124, fx: 1520, fy: 660, zoom: 1.04 },
          ]}
        >
          <SafeKicker label="UCLA 7-YEAR VOUCHER AUDIT RECEIPT" tone="red" left={160} top={150} />
          <ThermalReceipt
            header="UCLA / NKR VOUCHER AUDIT"
            subHeader="2014 – 2021 PEER-REVIEWED DATA"
            items={[
              { label: "VOUCHER DONATIONS MADE", price: "250 DONORS" },
              { label: "DOWNSTREAM TRANSPLANTS", price: "573 LIVES" },
              { label: "MEAN CHAIN MULTIPLIER", price: "2.3× YIELD" },
            ]}
            circleIndex={1}
            circleStartFrame={12}
            printStartFrame={-40}
            x={180}
            y={270}
            width={640}
            rotationDeg={-1.4}
            footer="VEALE & GRITSCH · UCLA HEALTH"
          />
          <PnLStatement
            filingTag="REDEMPTION SPEED COMPARISON"
            title="Beating the Biological Clock"
            period="STANDARD WAIT VS. VOUCHER"
            rows={[
              { label: "Standard U.S. Kidney Waitlist Median", value: "~48 MONTHS", pct: "4 YEARS" },
              { label: "Pool Wait-Time Cut from Vouchers", value: "> 3 MONTHS", pct: "FOR ALL" },
              { label: "Redeemed Vouchers Matched (6 of 6)", value: "36–155 DAYS", pct: "~5 MONTHS", highlightRed: true, isTotal: true },
            ]}
            circleRowIndex={2}
            circleStartFrame={22}
            startFrame={-20}
            x={940}
            y={260}
            width={860}
            rotationDeg={0.8}
            footnote="Zero-cash temporal arbitrage: swap across decades when biology won't wait."
          />
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B4.startFrame + S4[6].startFrame} durationInFrames={S4[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_07_desk_notes.mp4"
          mode="fullbleed"
          kicker="BLOOD · OPERATING ROOMS · HOARDING · TIME"
          badgeText="4 BARRIERS SOLVED"
          badgeSub="Not a single dollar paid — yet market design solved four seemingly impossible walls."
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[7].startFrame} durationInFrames={S4[7].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={638}>
            <SafeKicker label="CHAPTER 07 · BEYOND HOSPITALS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 820 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Now Watch This Same $0 Math Run Food Banks &amp; Schools.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                2012 Nobel Prize → 100 million extra pounds of food for $0!
              </div>
            </div>
            <ForensicStamp
              topLabel="UCLA 7-YEAR AUDIT"
              text="2.3× YIELD"
              subLabel="250 VOUCHERS → 573 TRANSPLANTS"
              startFrame={6}
              x={980}
              y={254}
              width={780}
              rotationDeg={-3.5}
              color={NBE_COLORS.red}
            />
            <CutoutSpecimenStrip
              src="media/ep21/priority_voucher_cutout.png"
              tag="CHAPTER 07 · FINAL VERDICT"
              caption="Where else does price-free market design turn deadlocked goodwill into abundance?"
              right={88}
              bottom={132}
              width={620}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
