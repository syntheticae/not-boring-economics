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
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerDonutChart, MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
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

const CH02 = getEp21Chapter("ch02");
const B1 = getBeat(CH02, "nota_1984_statute"); // 0..680 (680f)
const B2 = getBeat(CH02, "repugnance_constraint"); // 680..1477 (797f)
const B3 = getBeat(CH02, "waitlist_shortage_receipt"); // 1477..2103 (626f)
const B4 = getBeat(CH02, "jevons_barter_deadlock"); // 2103..2990 (887f)

const S1 = sliceSubShots(B1, 140); // 5 shots: [136, 136, 136, 136, 136]
const S2 = sliceSubShots(B2, 138); // 6 shots: [133, 133, 133, 133, 133, 132]
const S3 = sliceSubShots(B3, 130); // 5 shots: [126, 125, 125, 125, 125]
const S4 = sliceSubShots(B4, 132); // 7 shots: [127, 127, 127, 127, 127, 126, 126]

/**
 * 8 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](136, broll_02_capitol) + S1[3](136, broll_03_dollars)
 * + S2[1](133, broll_14_library_books) + S2[4](133, broll_07_desk_notes)
 * + S3[1](125, broll_01_crosswalk) + S3[3](125, broll_04_lab_clean)
 * + S4[1](127, broll_06_study_team) + S4[4](127, broll_12_glass_tower) = 1042f (34.8% of 2990f).
 */
export const brollDurationFrames = 1042;

export const Ep21Ch02RepugnantMarket: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 16, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: nota_1984_statute (0..680) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_02_capitol.mp4"
          mode="fullbleed"
          kicker="CHAPTER 02 · OCTOBER 19, 1984"
          badgeText="PUB. L. 98-507 (NOTA)"
          badgeSub="Congress outlawed buying or selling human organs for valuable consideration."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep21/office_stamp_cutout.png"
            label="U.S. CONGRESS 1984"
            sublabel="Cash permanently banned!"
            position="top-right"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={201}>
            <SafeKicker label="THE CORE RULE · SECTION 301(a)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="NATIONAL ORGAN TRANSPLANT ACT · 1984"
              filingMeta="TITLE III — PROHIBITION OF ORGAN PURCHASES (42 U.S.C. § 274e)"
              excerptLines={[
                {
                  text: "Prohibits transferring any human kidney, liver, heart, lung, or organ",
                  highlightPhrase: "transferring any human kidney",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "for valuable consideration — cash, property, or payment in kind.",
                  highlightPhrase: "valuable consideration",
                  highlightColor: "red",
                  highlightFrame: 14,
                },
                {
                  text: "Enforced across the United States and mirrored by nearly every nation.",
                },
              ]}
              marginNote="Zero cash market permitted!"
              x={140}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="PRIMARY STATUTE" text="Public Law 98-507 (Oct 19, 1984)" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={203}>
            <SafeKicker label="THE CRIMINAL PENALTY" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 226, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Offer Cash for a Kidney — Face{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Federal Prison.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Up to $50,000 in fines, 5 years behind bars, or both!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="STATUTORY FELONY MAXIMUM"
                fromValue="$50,000 FINE"
                toValue="5 YRS PRISON"
                flipFrame={18}
                flipDuration={14}
                tone="paper"
                width={510}
                fontSize={58}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep21/office_stamp_cutout.png"
              tag="GLOBAL CONSENSUS"
              caption="Almost every country on earth enforces a near-identical prohibition on cash organ sales."
              right={88}
              bottom={132}
              width={620}
            />
            <SourceBadge tag="42 U.S.C. § 274e" text="National Organ Transplant Act Penalty Clause" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_03_dollars.mp4"
          mode="fullbleed"
          kicker="CASH LOCKED OUT OF THE CLINIC"
          badgeText="NO PRICE DISCOVERY"
          badgeSub="Standard supply-and-demand pricing is legally switched off worldwide."
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1060}
            y={220}
            width={620}
            height={160}
            label="PRICE SIGNAL SWITCHED OFF"
            startFrame={10}
            durationFrames={110}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={205}>
            <SafeKicker label="THE GLOBAL ZERO-PRICE LEDGER" tone="ink" />
            <ThermalReceipt
              header="ORGAN COMPENSATION LAW AUDIT"
              subHeader="GLOBAL PRICE-CEILING SURVEY"
              items={[
                { label: "UNITED STATES (NOTA 1984)", price: "$0 LEGAL CAP" },
                { label: "EUROPEAN UNION & UK", price: "$0 LEGAL CAP" },
                { label: "CANADA & AUSTRALIA", price: "$0 LEGAL CAP" },
                { label: "WORLD HEALTH ORG GUIDANCE", price: "BAN CASH" },
                { label: "U.S. STATUTORY PENALTY", price: "$50K / 5 YRS" },
              ]}
              circleIndex={0}
              circleStartFrame={8}
              printStartFrame={-45}
              x={88}
              y={204}
              width={800}
              rotationDeg={-1.0}
              footer="SOURCE: 42 U.S.C. § 274e · WHO GUIDING PRINCIPLES"
            />
            <div style={{ position: "absolute", right: 88, top: 244 }}>
              <HeroMetricCard tag="LEGAL PRICE CEILING" sub="Enforced almost everywhere" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>$0 CAP</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="NEXT" text="Why Alvin Roth stopped arguing with the law" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: repugnance_constraint (680..1477) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={211}>
            <SafeKicker label="ALVIN ROTH · STANFORD & HARVARD (2007)" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1050 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Treat Moral Disgust Like{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Gravity.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                Wishing for a cash market won&apos;t help anyone waiting on dialysis today!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="JOURNAL OF ECON PERSPECTIVES" sub="Repugnance as a market boundary" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>2007</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep21/office_stamp_cutout.png"
              tag="REPUGNANT MARKETS"
              caption="Transactions some people want to make, but third parties refuse to allow."
              left={88}
              bottom={132}
              width={640}
            />
            <SourceBadge tag="ROTH (2007)" text="Journal of Economic Perspectives, Vol. 21, No. 3" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_14_library_books.mp4"
          mode="fullbleed"
          kicker="ECONOMIC THEORY VS. REAL-WORLD CONSTRAINTS"
          badgeText="ENGINEER AROUND IT"
          badgeSub="Textbook theory argued for cash; Roth treated public repugnance as a hard design limit."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep21/office_stamp_cutout.png"
            label="REPUGNANCE RULE"
            sublabel="Real as a budget limit!"
            position="top-right"
            startFrame={10}
            durationFrames={108}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={213}>
              <SafeKicker label="LANDMARK PAPER · ALVIN E. ROTH (2007)" tone="ink" />
              <EvidenceHighlightCard
                sourceHeader="JOURNAL OF ECONOMIC PERSPECTIVES · SUMMER 2007"
                filingMeta="ALVIN E. ROTH — 'REPUGNANCE AS A CONSTRAINT ON MARKETS'"
                excerptLines={[
                  {
                    text: "Some kinds of transactions are repugnant — even when both parties",
                    highlightPhrase: "transactions are repugnant",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "would willingly agree. Repugnance acts as a real constraint on market design,",
                    highlightPhrase: "real constraint on market design",
                    highlightColor: "red",
                    highlightFrame: 14,
                  },
                  {
                    text: "shaping which institutions can legally operate and scale.",
                  },
                ]}
                marginNote="Design inside the boundary!"
                x={140}
                y={220}
                width={1420}
                startFrame={-8}
              />
              <SourceBadge tag="PRIMARY PAPER" text="Roth (2007), J. Econ. Perspectives 21(3): 37–58" left={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={214}>
            <SafeKicker label="MARKET-DESIGN MINDSET SHIFT" tone="red" />
            <MarkerFlowDiagram
              title="Textbook Critique vs. Market-Design Engineering"
              subtitle="STOP ARGUING WITH THE CONSTRAINT — REBUILD THE EXCHANGE RULES"
              layout="horizontal"
              nodes={[
                { id: "n1", label: "Cash Banned", sub: "NOTA $0 law", isRed: true },
                { id: "n2", label: "Public Boundary", sub: "Repugnance limit" },
                { id: "n3", label: "New Rules", sub: "In-kind matching", isRed: true },
              ]}
              edges={[
                { from: "n1", to: "n2", label: "Hard Constraint" },
                { from: "n2", to: "n3", label: "Design Around", isRed: true },
              ]}
              x={88}
              y={195}
              width={1744}
              height={660}
              startFrame={-12}
            />
            <SourceBadge tag="MARKET DESIGN" text="Treat social boundaries like engineering specs" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_07_desk_notes.mp4"
          mode="fullbleed"
          kicker="ENGINEER THE RULES · NOT THE VOTERS"
          badgeText="DESIGN AROUND $0"
          badgeSub="If money cannot coordinate voluntary donors, what mechanism can?"
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={216}>
            <SafeKicker label="THE HUMAN COST OF WAITING" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 226, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                While Economists Debated, the{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Waitlist</span>
                </RedPenWrap>{" "}
                Exploded.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Let&apos;s open the national OPTN registry ledger for 2024.
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="U.S. KIDNEY BACKLOG" sub="Median wait nearly 4 years" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>~90,000</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep21/swap_chain_links_cutout.png"
              tag="OPTN / UNOS (2024)"
              caption="Healthy loved ones stood ready to give — yet fewer than 1 in 4 transplants came from living donors."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: waitlist_shortage_receipt (1477..2103) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={221}>
            <SafeKicker label="OPTN / UNOS 2024 · LIVING VS. DECEASED DONORS" tone="red" />
            <MarkerDonutChart
              title="U.S. Kidney Transplants by Donor Source (2024)"
              subtitle="FEWER THAN ONE QUARTER COME FROM LIVING DONORS"
              slices={[
                { label: "Living Donors (6,418)", value: 23.1, displayValue: "23.1%", isRed: true },
                { label: "Deceased Donors (21,341)", value: 76.9, displayValue: "76.9%" },
              ]}
              centerLabel="27,759"
              centerSub="2024 TOTAL"
              x={140}
              y={192}
              width={1420}
              height={680}
              startFrame={-22}
            />
            <SourceBadge tag="OPTN / UNOS" text="2024 U.S. National Transplant Registry" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_01_crosswalk.mp4"
          mode="fullbleed"
          kicker="WHY LIVING DONATION MATTERS"
          badgeText="2× LONGER LIFESPAN"
          badgeSub="Living-donor kidneys function 15–20 years on average vs. 8–12 years from deceased donors."
        >
          <BrollFloatingStatChartNBE
            title="AVERAGE KIDNEY LONGEVITY"
            unitLabel="NKF / OPTN"
            bars={[
              { label: "Living Donor", value: 18, displayValue: "15–20 YRS", isRed: true },
              { label: "Deceased Donor", value: 10, displayValue: "8–12 YRS" },
            ]}
            position="top-right"
            tone="paper"
            startFrame={10}
            durationFrames={100}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={223}>
            <SafeKicker label="THE NATIONAL SHORTAGE RECEIPT" tone="red" />
            <PnLStatement
              filingTag="OPTN / UNOS · NATIONAL KIDNEY LEDGER"
              title="U.S. Kidney Supply vs. Backlog (2024)"
              period="PRIMARY PUBLIC REGISTRY"
              rows={[
                { label: "Active U.S. Kidney Waitlist", value: "~90,000", pct: "PATIENTS" },
                { label: "Median Wait Time on Registry", value: "~3.6–4 YRS", pct: "DIALYSIS" },
                { label: "Total Kidney Transplants (2024)", value: "27,759", pct: "100%" },
                { label: "Living-Donor Share (Lasts ~2× Longer)", value: "6,418", pct: "23.1%", highlightRed: true, isTotal: true },
              ]}
              circleRowIndex={3}
              circleStartFrame={14}
              startFrame={-24}
              x={88}
              y={215}
              width={1080}
              footnote="Sources: OPTN/UNOS 2024 National Totals & National Kidney Foundation."
            />
            <div style={{ position: "absolute", right: 88, top: 235 }}>
              <HeroMetricCard tag="LIVING DONOR SHARE" sub="Less than 1 in 4 transplants" accent="red" width={490}>
                <RedPenWrap mode="circle" startFrame={12} padX={14} padY={10} color="#FFFFFF">
                  <span>23.1%</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="OPTN / UNOS" text="2024 Verified Registry Audit" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_04_lab_clean.mp4"
          mode="fullbleed"
          kicker="THE BOTTLENECK INSIDE THE CLINIC"
          badgeText="SENT HOME EMPTY-HANDED"
          badgeSub="Thousands of healthy, willing donors couldn't donate directly to their loved ones."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={225}>
            <SafeKicker label="THE WAITLIST REALITY" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="ACTIVE KIDNEY WAITLIST"
              leftValue={90}
              leftPrefix="~"
              leftSuffix="K"
              leftDecimals={0}
              leftSub="Americans waiting for a kidney"
              unitCount={60}
              unitShape="card"
              rightEyebrow="MEDIAN WAIT TIME"
              rightStat="~4 YRS"
              rightSub="Years tied to clinic dialysis!"
              rightCutoutSrc="media/ep21/priority_voucher_cutout.png"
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

      {/* ==================== BEAT 4: jevons_barter_deadlock (2103..2990) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={231}>
              <SafeKicker label="1875 ECONOMICS · WILLIAM STANLEY JEVONS" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 224, width: 1050 }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                  The{" "}
                  <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                    <span>Double Coincidence</span>
                  </RedPenWrap>{" "}
                  of Wants.
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                  Without money as a middleman, barter only works if both sides hold what the other needs!
                </div>
              </div>
              <div style={{ position: "absolute", right: 88, top: 226 }}>
                <HeroMetricCard tag="CLASSIC BARTER TRAP" sub="Money & the Mechanism of Exchange" accent="red" width={480}>
                  <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                    <span>1875</span>
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep21/swap_chain_links_cutout.png"
                tag="WHY MONEY EXISTS"
                caption="Cash normally breaks barter — ban cash, and Jevons's 1875 trap snaps back!"
                left={88}
                bottom={132}
                width={660}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_06_study_team.mp4"
          mode="fullbleed"
          kicker="PAIRING TWO INCOMPATIBLE FAMILIES"
          badgeText="TYPE A ↔ TYPE B"
          badgeSub="Separately, both families sit stuck. Pair them together, and both unlock."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep21/swap_chain_links_cutout.png"
            label="2-WAY EXCHANGE"
            sublabel="Both families saved!"
            position="top-right"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={233}>
            <SafeKicker label="THE 2-FAMILY CROSSOVER SWAP" tone="red" />
            <MarkerFlowDiagram
              title="How a Two-Way Swap Breaks Blood-Type Deadlock"
              subtitle="FAMILY 1 (DONOR A → NEEDS B) MEETS FAMILY 2 (DONOR B → NEEDS A)"
              layout="loop"
              nodes={[
                { id: "d1", label: "Donor 1 (Type A)", sub: "Can't help sister" },
                { id: "p2", label: "Patient 2 (Needs A)", sub: "Family 2 unlocked!", isRed: true },
                { id: "d2", label: "Donor 2 (Type B)", sub: "Can't help parent" },
                { id: "p1", label: "Patient 1 (Needs B)", sub: "Family 1 unlocked!", isRed: true },
              ]}
              edges={[
                { from: "d1", to: "p2", label: "Gives Type A", isRed: true },
                { from: "d2", to: "p1", label: "Gives Type B", isRed: true },
              ]}
              x={88}
              y={180}
              width={1744}
              height={680}
              startFrame={-12}
            />
            <SourceBadge tag="BARTER MATCH" text="Zero cash · Two compatible transplants unlocked at once" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={234}>
            <SafeKicker label="SEPARATELY STUCK → TOGETHER UNLOCKED" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 226, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Pair Both Strangers Together — and{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Two Lives</span>
                </RedPenWrap>{" "}
                Unlock.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                No dollars changed hands — only who gets matched with whom!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="INCOMPATIBLE PAIRS OUTCOME"
                fromValue="0 MATCHES"
                toValue="2 TRANSPLANTS"
                flipFrame={16}
                flipDuration={14}
                tone="paper"
                width={510}
                fontSize={58}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep21/swap_chain_links_cutout.png"
              tag="THE SIMPLE IDEA"
              caption="Simple on a napkin — yet for a decade, almost nobody could make it scale."
              right={88}
              bottom={132}
              width={620}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_12_glass_tower.mp4"
          mode="fullbleed"
          kicker="FROM NAPKIN SKETCH TO HOSPITAL SCALE"
          badgeText="WHY DID IT STALL?"
          badgeSub="If two-way swaps were this obvious, why did U.S. hospitals log under 100 a year?"
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[5].startFrame} durationInFrames={S4[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={236}>
            <SafeKicker label="LINKING ACROSS TOWN" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep21/swap_chain_links_cutout.png"
              callouts={[
                { fromX: 430, fromY: 420, toX: 620, toY: 465, label: "Family 1: Donor A", noteX: 96, noteY: 345, startFrame: 6 },
                { fromX: 1470, fromY: 425, toX: 1295, toY: 470, label: "Family 2: Donor B", noteX: 1320, noteY: 345, startFrame: 12 },
              ]}
              x={575}
              y={285}
              cutoutWidth={770}
              rotationDeg={1.4}
              startFrame={-8}
              stickerBorderPx={0}
            />
            <ContrastPenTag text="Next: the 3.6 million-combination math wall!" left={88} bottom={84} fontSize={38} tone="ink" startFrame={8} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[6].startFrame} durationInFrames={S4[6].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={237}>
            <SafeKicker label="CHAPTER 03 · THE MATCHING ENGINE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 820 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                One Whiteboard Fails at Ten Couples.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                Enter Top Trading Cycles — and a Congress vote that cleared the law!
              </div>
            </div>
            <ForensicStamp
              topLabel="CHAPTER 03 · NEXT"
              text="2-WAY → 3-WAY"
              subLabel="COOPERATIVE GAME THEORY ENTERS THE CLINIC"
              startFrame={6}
              x={980}
              y={254}
              width={780}
              rotationDeg={-3.5}
              color={NBE_COLORS.red}
            />
            <CutoutSpecimenStrip
              src="media/ep21/swap_chain_links_cutout.png"
              tag="ROTH, SONMEZ & UNVER (2004)"
              caption="How cooperative game theory turned scarce local pairs into a national matching engine."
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
