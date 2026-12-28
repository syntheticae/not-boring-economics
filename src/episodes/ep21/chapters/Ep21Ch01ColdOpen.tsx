import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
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
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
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

const CH01 = getEp21Chapter("ch01");
const B1 = getBeat(CH01, "prison_waitlist_hook"); // 0..392 (392f)
const B2 = getBeat(CH01, "biological_barter_wall"); // 392..1106 (714f)
const B3 = getBeat(CH01, "zero_dollar_solution_roadmap"); // 1106..1752 (646f)

const S1 = sliceSubShots(B1, 105); // 4 shots: [98, 98, 98, 98]
const S2 = sliceSubShots(B2, 125); // 6 shots: [119, 119, 119, 119, 119, 119]
const S3 = sliceSubShots(B3, 132); // 5 shots: [130, 129, 129, 129, 129]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](98, broll_01_crosswalk) + S1[2](98, broll_03_dollars)
 * + S2[1](119, broll_04_lab_clean) + S2[4](119, broll_02_capitol)
 * + S3[1](129, broll_06_study_team) + S3[3](129, broll_12_glass_tower) = 692f (39.5% of 1752f).
 */
export const brollDurationFrames = 692;

/** Opening Archetype: Form10KLineAuditSlam — Live federal statute line-item audit slam over sunlit crosswalk B-roll. */
const FederalStatuteAuditSlam: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leftP = spring({ frame, fps, config: { damping: 14, stiffness: 215, mass: 0.76 } });
  const rightP = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 220, mass: 0.74 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 186,
        display: "flex",
        alignItems: "stretch",
        justifyContent: "space-between",
        gap: 34,
        zIndex: 32,
      }}
    >
      <div
        style={{
          flex: 1.15,
          backgroundColor: "rgba(253,253,251,0.97)",
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `14px solid ${NBE_COLORS.red}`,
          padding: "24px 30px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.44)",
          transform: `translateY(${((1 - leftP) * 28).toFixed(1)}px) rotate(-0.5deg)`,
          opacity: Math.min(1, leftP * 1.6),
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <Img
          src={staticFile("media/ep21/office_stamp_cutout.png")}
          style={{
            width: 176,
            height: 204,
            objectFit: "contain",
            flexShrink: 0,
            filter: "drop-shadow(0 16px 24px rgba(17,17,17,0.34))",
          }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.7, color: NBE_COLORS.red, marginBottom: 10 }}>
            42 U.S.C. § 274e · STATUTE LINE-ITEM AUDIT (1984)
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginBottom: 12 }}>
            PRICE FROZEN AT $0
          </div>
          <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 36, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
            Up to 5 years in prison for buying a kidney — while 90,000 wait!
          </div>
        </div>
      </div>

      <div
        style={{
          width: 492,
          backgroundColor: "rgba(17,17,17,0.95)",
          border: `4px solid ${NBE_COLORS.red}`,
          padding: "24px 28px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.46)",
          transform: `translateY(${((1 - rightP) * 26).toFixed(1)}px) rotate(0.5deg)`,
          opacity: Math.min(1, rightP * 1.6),
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 16,
        }}
      >
        <SplitFlapCounterNBE
          label="LEGAL PRICE CEILING → NATIONAL BACKLOG"
          fromValue="$0 CASH CAP"
          toValue="90,000 WAITING"
          flipFrame={12}
          flipDuration={14}
          tone="red"
          width={428}
          fontSize={62}
        />
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 34, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.04 }}>
          How economists built a lifesaving market with zero dollars.
        </div>
      </div>
    </div>
  );
};

export const Ep21Ch01ColdOpen: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 32 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc={CH01.bgmSrc}
        bgmMode="master"
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 16, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: prison_waitlist_hook (0..392) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_01_crosswalk.mp4"
          mode="fullbleed"
          kicker="MARKET DESIGN FORENSICS · TRACK 2 PRIMARY AUDIT"
          brightness={1.04}
        >
          <FederalStatuteAuditSlam />
          <ContrastPenTag
            text="In any normal shortage, prices climb until supply shows up..."
            left={88}
            bottom={84}
            fontSize={42}
            startFrame={12}
            tone="ink"
          />
          <SourceBadge tag="OPTN / NOTA" text="42 U.S.C. § 274e · OPTN/UNOS (2024)" right={88} bottom={84} dark />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={11}>
            <SafeKicker label="THE FEDERAL CRIMINAL CEILING" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                Every Normal Shortage Uses{" "}
                <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Prices</span>
                </RedPenWrap>{" "}
                to Clear.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26, lineHeight: 1.06 }}>
                Tickets, chips, apartments — rise until buyers and sellers meet. Not kidneys!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="NOTA 1984 PENALTY" sub="Up to $50,000 fine + prison" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color="#FFFFFF">
                  <span>5 YRS</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep21/office_stamp_cutout.png"
              tag="PRICE MECHANISM: BANNED"
              caption="Federal statute locks human organ cash compensation strictly at $0.00."
              left={88}
              bottom={132}
              width={640}
            />
            <SourceBadge tag="STATUTE" text="National Organ Transplant Act (Pub. L. 98-507)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_03_dollars.mp4"
          mode="fullbleed"
          kicker="CASH CLEARING · STRICTLY PROHIBITED"
          badgeText="ZERO DOLLARS ALLOWED"
          badgeSub="Paying a compatible stranger is a federal felony across nearly every nation."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep21/office_stamp_cutout.png"
            label="CASH ILLEGAL"
            sublabel="$0 price cap forever!"
            position="top-right"
            startFrame={8}
            durationFrames={82}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={14}>
            <SafeKicker label="THE ECONOMICS OF A PRICE-FREE SHORTAGE" tone="ink" />
            <MarkerSplitBar
              title="U.S. Kidney Waitlist vs. Annual Living-Donor Supply (2024)"
              subtitle="CASH CANNOT RISE TO CLEAR THE GAP — SO BACKLOGS GROW YEAR AFTER YEAR"
              segments={[
                { label: "Annual Living Donors (6,418)", value: 14, displayValue: "6.4K", isRed: true },
                { label: "Waiting List Patients (~90,000)", value: 86, displayValue: "~90,000" },
              ]}
              x={88}
              y={230}
              width={1744}
              height={380}
              startFrame={-32}
            />
            <SourceBadge tag="OPTN / UNOS" text="2024 National Kidney Transplant Annual Totals" left={88} bottom={84} />
            <ContrastPenTag text="How do you clear a market without a single dollar?" right={88} bottom={84} fontSize={36} tone="red" startFrame={8} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: biological_barter_wall (392..1106) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={21}>
            <SafeKicker label="THE BIOLOGICAL DOOR SLAM" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                You Walk In Ready to Give for{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Free</span>
                </RedPenWrap>{" "}
                — and Get Blocked.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Healthy donor, willing heart, zero pennies asked — yet blood types say no!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="CLINIC CROSSMATCH SCREENING"
                fromValue="FREE GIFT"
                toValue="INCOMPATIBLE"
                flipFrame={16}
                flipDuration={14}
                tone="paper"
                width={520}
                fontSize={58}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep21/swap_chain_links_cutout.png"
              tag="BOTH IN THE SAME ROOM"
              caption="One mismatched blood type or antibody freezes goodwill at zero trade."
              right={88}
              bottom={132}
              width={620}
            />
            <SourceBadge tag="CLINICAL REALITY" text="Blood-type & tissue-antibody compatibility barrier" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_04_lab_clean.mp4"
          mode="fullbleed"
          kicker="COMPATIBILITY SCREENING · BLOOD & TISSUE LAB"
          badgeText="ZERO DIRECT MATCH"
          badgeSub="Routine antibody testing can block a healthy sibling from donating directly."
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={88}
            y={772}
            width={540}
            height={54}
            startFrame={10}
            durationFrames={96}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={23}>
              <SafeKicker label="THE LOCKED-LINK SPECIMEN" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep21/swap_chain_links_cutout.png"
                callouts={[
                  { fromX: 430, fromY: 420, toX: 620, toY: 465, label: "Willing family donor", noteX: 96, noteY: 345, startFrame: 6 },
                  { fromX: 1470, fromY: 425, toX: 1295, toY: 470, label: "Biology locks trade!", noteX: 1320, noteY: 345, startFrame: 12 },
                ]}
                x={575}
                y={285}
                cutoutWidth={770}
                rotationDeg={-1.5}
                startFrame={-8}
                stickerBorderPx={0}
              />
              <SourceBadge tag="DEADLOCK" text="Neither family can bridge the compatibility gap alone" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={24}>
            <SafeKicker label="PRIMARY STATUTE · U.S. CODE TITLE 42" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="98TH UNITED STATES CONGRESS · PUB. L. 98-507"
              filingMeta="NATIONAL ORGAN TRANSPLANT ACT · SECTION 301(a) · 42 U.S.C. § 274e"
              excerptLines={[
                {
                  text: "It shall be unlawful for any person to knowingly acquire, receive, or transfer",
                  highlightPhrase: "unlawful for any person",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "any human organ for valuable consideration for use in human transplantation.",
                  highlightPhrase: "for valuable consideration",
                  highlightColor: "red",
                  highlightFrame: 14,
                },
                {
                  text: "Penalty: fine of not more than $50,000 or imprisonment not more than 5 years.",
                },
              ]}
              marginNote="Cash is locked out forever!"
              x={140}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="PRIMARY LAW" text="42 U.S.C. § 274e (Enacted Oct 19, 1984)" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_02_capitol.mp4"
          mode="fullbleed"
          kicker="WASHINGTON, D.C. · FEDERAL BAN SINCE 1984"
          badgeText="PRICE = $0.00 FOREVER"
          badgeSub="Paying a compatible stranger is strictly off the table under federal law."
        >
          <BrollFloatingStatChartNBE
            title="THE KIDNEY SUPPLY GAP"
            unitLabel="OPTN 2024"
            bars={[
              { label: "Waitlist Backlog", value: 90000, displayValue: "~90,000", isRed: true },
              { label: "Total Transplants/Yr", value: 27759, displayValue: "27,759" },
              { label: "Living Donors/Yr", value: 6418, displayValue: "6,418" },
            ]}
            position="top-right"
            tone="paper"
            startFrame={10}
            durationFrames={96}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={26}>
            <SafeKicker label="THE ZERO-TRADE CLINIC RECEIPT" tone="ink" />
            <ThermalReceipt
              header="INCOMPATIBLE PAIR INTAKE LEDGER"
              subHeader="TWO WILLING PEOPLE · ZERO MATCH"
              items={[
                { label: "WILLING FAMILY DONOR", price: "1 HEALTHY" },
                { label: "ASKING PRICE IN CASH", price: "$0.00" },
                { label: "CROSSMATCH LAB RESULT", price: "BLOCKED" },
                { label: "PAYING A STRANGER (NOTA)", price: "ILLEGAL" },
                { label: "DIRECT TRANSPLANTS UNLOCKED", price: "0" },
              ]}
              circleIndex={4}
              circleStartFrame={8}
              printStartFrame={-45}
              x={88}
              y={204}
              width={780}
              rotationDeg={-1.1}
              footer="SOURCE: 42 U.S.C. § 274e · OPTN/UNOS CLINICAL DATA"
            />
            <div style={{ position: "absolute", right: 88, top: 244 }}>
              <HeroMetricCard tag="LEGAL CASH PRICE" sub="Zero pennies allowed by law" accent="red" width={490}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>$0.00</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="PARADOX" text="How did game theorists break the deadlock?" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: zero_dollar_solution_roadmap (1106..1752) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <DeskCameraCanvas
            worldWidth={2600}
            worldHeight={1480}
            keyframes={[
              { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
              { frame: 68, fx: 1380, fy: 620, zoom: 1.08 },
              { frame: 128, fx: 1520, fy: 660, zoom: 1.04 },
            ]}
          >
            <SafeKicker label="THE 3-PART TRACK 2 FORENSIC AUDIT" tone="red" left={160} top={150} />
            <ThermalReceipt
              header="PART 1 · STATUTE & MATH"
              subHeader="NOTA 1984 → NOBEL 2012"
              items={[
                { label: "LEGAL ORGAN PRICE", price: "$0.00" },
                { label: "10-PAIR COMBINATIONS", price: "3.6M+" },
                { label: "CHAIN 124 (1 STRANGER)", price: "30 LIVES" },
              ]}
              circleIndex={2}
              circleStartFrame={12}
              printStartFrame={-40}
              x={180}
              y={270}
              width={640}
              rotationDeg={-1.4}
              footer="QJE '04 · AER '07 · NEJM '09"
            />
            <PnLStatement
              filingTag="PART 2 · REAL-WORLD RECEIPTS"
              title="Price-Free Market Design at Scale"
              period="PRIMARY PUBLIC LEDGERS"
              rows={[
                { label: "NKR Cumulative Paired Transplants", value: "10,000+", pct: "SINCE 2007" },
                { label: "Medicare Annual Kidney Failure Tab", value: "$57.1B", pct: "5% MEDICARE" },
                { label: "Feeding America Extra Food Supply", value: "+100M lbs", pct: "FAKE SHARES" },
                { label: "Cash Paid for Any Human Kidney", value: "$0.00", pct: "STRICT ZERO", highlightRed: true, isTotal: true },
              ]}
              circleRowIndex={3}
              circleStartFrame={22}
              startFrame={-20}
              x={940}
              y={260}
              width={860}
              rotationDeg={0.8}
              footnote="Sources: OPTN/UNOS, NKR (2024), NIH USRDS (2026), Prendergast (2017 JEP)."
            />
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_06_study_team.mp4"
          mode="fullbleed"
          kicker="MARKET DESIGN · NOBEL-WINNING GAME THEORY"
          badgeText="10,000+ TRANSPLANTS"
          badgeSub="Alvin Roth, Tayfun Sonmez & Utku Unver rebuilt barter into national software."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep21/swap_chain_links_cutout.png"
            label="ZERO-CASH ENGINE"
            sublabel="10,000+ lives linked!"
            position="top-right"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={33}>
            <SafeKicker label="THE ZERO-DOLLAR BREAKTHROUGH" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="CASH PAID PER KIDNEY"
              leftValue={0}
              leftPrefix="$"
              leftSuffix=".00"
              leftDecimals={0}
              leftSub="Federal price cap strictly enforced"
              unitCount={40}
              unitShape="card"
              rightEyebrow="NKR MATCHED TRANSPLANTS"
              rightStat="10,000+"
              rightSub="Unlocked across 300+ U.S. hospitals!"
              rightCutoutSrc="media/ep21/swap_chain_links_cutout.png"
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

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_12_glass_tower.mp4"
          mode="fullbleed"
          kicker="NATIONAL CLEARINGHOUSE · 300+ MEMBER HOSPITALS"
          badgeText="27% OF LIVING DONORS"
          badgeSub="In 2024, NKR paired swaps powered over a quarter of U.S. living kidney transplants."
        >
          <BrollFloatingStatChartNBE
            title="PAIRED SWAP SCALE-UP"
            unitLabel="ANNUAL"
            bars={[
              { label: "U.S. Total (2006)", value: 93, displayValue: "93" },
              { label: "NKR Only (2024)", value: 1744, displayValue: "1,744", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={35}>
            <SafeKicker label="CHAPTER 02 · WHERE THE BAN BEGAN" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 820 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                First, Rewind to 1984 and the Law That Banned Cash.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                And meet the economist who stopped fighting disgust — and designed around it!
              </div>
            </div>
            <ForensicStamp
              topLabel="CHAPTER 02 · REPUGNANT MARKETS"
              text="NOTA 1984"
              subLabel="NO CASH · NO MARKET · UNTIL GAME THEORY"
              startFrame={6}
              x={980}
              y={254}
              width={780}
              rotationDeg={-3.5}
              color={NBE_COLORS.ink}
            />
            <CutoutSpecimenStrip
              src="media/ep21/office_stamp_cutout.png"
              tag="EDUCATIONAL ANALYSIS ONLY"
              caption="Economic market-design forensics — zero medical or financial advice."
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
