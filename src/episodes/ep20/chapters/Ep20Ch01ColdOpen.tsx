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
} from "../components/ep20Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp20Chapter, sliceSubShots } from "./chapterHelpers";

const CH01 = getEp20Chapter("ch01");
const B1 = getBeat(CH01, "rejected_deposit_hook"); // 0..518 (518f)
const B2 = getBeat(CH01, "the_two_six_million_trigger"); // 518..1240 (722f)
const B3 = getBeat(CH01, "sec_audit_roadmap"); // 1240..2057 (817f)

const S1 = sliceSubShots(B1, 132); // 4 shots: [130, 130, 129, 129]
const S2 = sliceSubShots(B2, 125); // 6 shots: [121, 121, 120, 120, 120, 120]
const S3 = sliceSubShots(B3, 138); // 6 shots: [137, 136, 136, 136, 136, 136]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](130, broll_01) + S1[2](129, broll_10)
 * + S2[1](121, broll_13) + S2[4](120, broll_14)
 * + S3[1](136, broll_08) + S3[4](136, broll_02) = 772f (37.5% of 2057f).
 */
export const brollDurationFrames = 772;

/** Opening Archetype: LiveWarehouseReceiptHook — Live bank receipt + vault clamp cutout + SplitFlap over 0-4.3s sunlit $100 bills. */
const LiveBankReceiptHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardP = spring({ frame, fps, config: { damping: 14, stiffness: 210, mass: 0.78 } });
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
        gap: 36,
        zIndex: 32,
      }}
    >
      <div
        style={{
          flex: 1.14,
          backgroundColor: "rgba(253,253,251,0.97)",
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `14px solid ${NBE_COLORS.red}`,
          padding: "24px 30px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.44)",
          transform: `translateY(${((1 - cardP) * 28).toFixed(1)}px) rotate(-0.6deg)`,
          opacity: Math.min(1, cardP * 1.6),
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <Img
          src={staticFile("media/ep20/vault_clamp_cutout.png")}
          style={{
            width: 196,
            height: 220,
            objectFit: "contain",
            flexShrink: 0,
            filter: "drop-shadow(0 16px 24px rgba(17,17,17,0.34))",
          }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.7, color: NBE_COLORS.red, marginBottom: 12 }}>
            FEDERAL RESERVE ORDER · FEB 2, 2018
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 80, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginBottom: 14 }}>
            DEPOSIT REJECTED
          </div>
          <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 36, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
            America&apos;s #3 bank had to turn away corporate cash for 7 years!
          </div>
        </div>
      </div>

      <div
        style={{
          width: 486,
          backgroundColor: "rgba(17,17,17,0.95)",
          border: `4px solid ${NBE_COLORS.red}`,
          padding: "24px 28px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.46)",
          transform: `translateY(${((1 - rightP) * 26).toFixed(1)}px) rotate(0.6deg)`,
          opacity: Math.min(1, rightP * 1.6),
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 16,
        }}
      >
        <SplitFlapCounterNBE
          label="TRIGGER → FEDERAL RESERVE PENALTY"
          fromValue="$2.6M FEES"
          toValue="$1.95T CAP"
          flipFrame={8}
          flipDuration={14}
          tone="red"
          width={424}
          fontSize={64}
        />
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 34, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.04 }}>
          750,000× larger than the fake fees that started it.
        </div>
      </div>
    </div>
  );
};

export const Ep20Ch01ColdOpen: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 34 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc={CH01.bgmSrc}
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B2.startFrame - 16, endFrame: B2.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: rejected_deposit_hook (0..518) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_01.mp4"
          mode="fullbleed"
          kicker="NYSE: WFC · FORENSIC BALANCE-SHEET AUDIT (2016–2026)"
          brightness={1.04}
        >
          <LiveBankReceiptHook />
          <ContrastPenTag
            text="Walk in with $100M in cash — and hear 'No, take it elsewhere!'"
            left={88}
            bottom={84}
            fontSize={42}
            startFrame={14}
            tone="ink"
          />
          <SourceBadge tag="SEC 10-K" text="SEC Form 10-K (2017–2025) · Federal Reserve" right={88} bottom={84} dark />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={11}>
            <SafeKicker label="THE BANKING PARADOX" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                Deposits Are a Bank&apos;s{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Oxygen.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26, lineHeight: 1.06 }}>
                Yet for 7.3 years, Wells Fargo&apos;s corporate bankers had to politely send cash away!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="FEDERAL RESERVE GROWTH FREEZE" sub="Feb 2, 2018 → June 3, 2025" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>7.3 YRS</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep20/deposit_stack_cutout.png"
              tag="CORPORATE TREASURY DESK"
              caption="Big business cash above $250K FDIC cap was systematically turned away."
              left={88}
              bottom={132}
              width={620}
            />
            <SourceBadge tag="SEC 10-K" text="Wells Fargo Annual Reports (FY2017–FY2025)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_10.mp4"
          mode="fullbleed"
          kicker="SAN FRANCISCO · WELLS FARGO HEADQUARTERS"
          badgeText="HARD $1.95T CEILING"
          badgeSub="No other U.S. mega-bank has ever been locked under a multi-year Fed asset wall."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep20/marble_bank_cutout.png"
            label="UNPRECEDENTED"
            sublabel="Frozen at 2017 size!"
            position="top-right"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={14}>
            <SafeKicker label="THE TURNED-AWAY CASH SPECIMEN" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep20/deposit_stack_cutout.png"
              callouts={[
                { fromX: 430, fromY: 420, toX: 615, toY: 465, label: "Corporate cash rejected", noteX: 96, noteY: 345, startFrame: 6 },
                { fromX: 1470, fromY: 425, toX: 1300, toY: 470, label: "Capped at $1.95T!", noteX: 1320, noteY: 345, startFrame: 12 },
              ]}
              x={575}
              y={275}
              cutoutWidth={770}
              rotationDeg={-1.6}
              startFrame={-8}
              stickerBorderPx={0}
            />
            <SourceBadge tag="PARADOX" text="Why would a $1.95T bank turn down free deposits?" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: the_two_six_million_trigger (518..1240) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={21}>
            <SafeKicker label="THE $2.6 MILLION SPARK" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                One Retail Quota Triggered the{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Harshest Cap</span>
                </RedPenWrap>{" "}
                in Banking.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                $2.6 million in fake fees — just 0.003% of one year&apos;s revenue!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="FAKE ACCOUNT FEES → FROZEN ASSETS"
                fromValue="$2.6 MILLION"
                toValue="$1.95 TRILLION"
                flipFrame={18}
                flipDuration={14}
                tone="paper"
                width={520}
                fontSize={58}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep20/vault_clamp_cutout.png"
              tag="HISTORIC ASYMMETRY"
              caption="Less than one-third of a single day's revenue froze the whole bank."
              right={88}
              bottom={132}
              width={620}
            />
            <SourceBadge tag="CFPB (2016)" text="$2.6M initial consumer fee refunds (later $6.1M total)" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_13.mp4"
          mode="fullbleed"
          kicker="BRANCH SALES DESK · 'EIGHT IS GREAT'"
          badgeText="~3.5M FAKE ACCOUNTS"
          badgeSub="Independent review expanded 2.0M initial cases to ~3.5M potentially unauthorized accounts."
        >
          <BrollFloatingStatChartNBE
            title="SCALE OF THE TRIGGER"
            unitLabel="2016 AUDIT"
            bars={[
              { label: "Initial Fake Fees", value: 2.6, displayValue: "$2.6M", isRed: true },
              { label: "FY16 Total Revenue", value: 88300, displayValue: "$88.3B" },
            ]}
            position="top-right"
            tone="paper"
            startFrame={10}
            durationFrames={98}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={23}>
              <SafeKicker label="THE 750,000× REGULATORY RATIO" tone="ink" />
              <MarkerSplitBar
                title="Share of FY2016 Revenue vs. Balance-Sheet Freeze"
                subtitle="FAKE ACCOUNT FEES WERE A ROUNDING ERROR — THE PENALTY WAS A TITAN"
                segments={[
                  { label: "Fake Fees ($2.6M)", value: 8, displayValue: "0.003%", isRed: true },
                  { label: "Real Bank Revenue ($88.3B)", value: 92, displayValue: "99.997%" },
                ]}
                x={88}
                y={230}
                width={1744}
                height={380}
                startFrame={-36}
              />
              <SourceBadge tag="STANFORD CLOSER LOOK" text="Total illicit fee gain < $6M across ~3.5M accounts" left={88} bottom={84} />
              <ContrastPenTag text="A rounding error triggered a 7-year balance-sheet prison!" right={88} bottom={84} fontSize={36} tone="red" startFrame={8} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={24}>
            <SafeKicker label="PRIMARY FILING · FEDERAL RESERVE CONSENT ORDER" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="BOARD OF GOVERNORS · FEDERAL RESERVE SYSTEM"
              filingMeta="CEASE & DESIST ORDER · FEBRUARY 2, 2018 (DOCKET 18-007-B-HC)"
              excerptLines={[
                {
                  text: "Wells Fargo shall not permit total consolidated assets to exceed",
                  highlightPhrase: "not permit total consolidated assets",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "the total consolidated assets reported as of December 31, 2017 ($1.95T)",
                  highlightPhrase: "December 31, 2017 ($1.95T)",
                  highlightColor: "red",
                  highlightFrame: 14,
                },
                {
                  text: "until governance and risk management plans pass independent review.",
                },
              ]}
              marginNote="No other U.S. mega-bank ever got this!"
              x={140}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="PRIMARY SOURCE" text="Federal Reserve Press Release · Feb 2, 2018" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_14.mp4"
          mode="fullbleed"
          kicker="REGULATORY ENFORCEMENT · 2016–2022"
          badgeText="$7.9B+ IN FINES"
          badgeSub="CFPB, OCC, DOJ & SEC piled billions in cash penalties onto the asset freeze."
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={88}
            y={772}
            width={560}
            height={54}
            startFrame={10}
            durationFrames={98}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={26}>
            <SafeKicker label="THE PHANTOM ACCOUNT RECEIPT" tone="ink" />
            <ThermalReceipt
              header="CFPB / WFC FEE REFUND LEDGER"
              subHeader="FAKE ACCOUNT AUDIT · 2016–2017"
              items={[
                { label: "INITIAL FEE REFUNDS (2016)", price: "$2.6M" },
                { label: "EXPANDED REFUND POOL", price: "$6.1M" },
                { label: "POTENTIALLY FAKE ACCOUNTS", price: "~3.5 MILLION" },
                { label: "RETAIL EMPLOYEES FIRED", price: "5,300 STAFF" },
                { label: "FED ASSET CAP IMPOSED", price: "$1.95 TRILLION" },
              ]}
              circleIndex={0}
              circleStartFrame={8}
              printStartFrame={-45}
              x={88}
              y={204}
              width={780}
              rotationDeg={-1.1}
              footer="SOURCE: CFPB (2016) · WFC INDEPENDENT BOARD REPORT"
            />
            <div style={{ position: "absolute", right: 88, top: 244 }}>
              <HeroMetricCard tag="PENALTY-TO-FEE RATIO" sub="$1.95T cap / $2.6M fees" accent="red" width={490}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>750,000×</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="AUDIT" text="Every number verified via SEC 10-K & Fed releases" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: sec_audit_roadmap (1240..2057) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <DeskCameraCanvas
            worldWidth={2600}
            worldHeight={1480}
            keyframes={[
              { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
              { frame: 75, fx: 1380, fy: 620, zoom: 1.08 },
              { frame: 136, fx: 1520, fy: 660, zoom: 1.04 },
            ]}
          >
            <SafeKicker label="THE 3-PART SEC 10-K FORENSIC AUDIT" tone="red" left={160} top={150} />
            <ThermalReceipt
              header="PART 1 · THE CAGE"
              subHeader="FY2017–FY2024 FORM 10-K"
              items={[
                { label: "WFC 2017 ASSETS", price: "$1,951.8B" },
                { label: "WFC 2024 ASSETS", price: "$1,929.9B" },
                { label: "7-YEAR CHANGE", price: "-1.1%" },
              ]}
              circleIndex={2}
              circleStartFrame={12}
              printStartFrame={-40}
              x={180}
              y={270}
              width={640}
              rotationDeg={-1.4}
              footer="EDGAR XBRL AUDITED"
            />
            <PnLStatement
              filingTag="PART 2 · PEER COMPOUNDING"
              title="Uncapped Rivals (2017 → 2024)"
              period="SEC 10-K AUDITED"
              rows={[
                { label: "JPMorgan Chase Assets", value: "+58.0%", pct: "$4.00T" },
                { label: "Bank of America Assets", value: "+43.0%", pct: "$3.26T" },
                { label: "Citigroup Assets", value: "+27.7%", pct: "$2.35T" },
                { label: "Wells Fargo (Capped)", value: "-1.1%", pct: "$1.93T", highlightRed: true, isTotal: true },
              ]}
              circleRowIndex={3}
              circleStartFrame={24}
              startFrame={-20}
              x={940}
              y={260}
              width={860}
              rotationDeg={0.8}
              footnote="Plus Part 3: Uninsured cash spillover & Q3 2026 breakout."
            />
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_08.mp4"
          mode="fullbleed"
          kicker="WALL STREET · UNCAPPED RIVALS RAN AWAY"
          badgeText="JPM +58% · BAC +43%"
          badgeSub="While Wells Fargo sat pinned at $1.93T, rivals added trillions in assets."
        >
          <BrollFloatingStatChartNBE
            title="7-YR ASSET GROWTH (2017–24)"
            unitLabel="SEC 10-K"
            bars={[
              { label: "JPMorgan", value: 58, displayValue: "+58.0%" },
              { label: "Bank of America", value: 43, displayValue: "+43.0%" },
              { label: "Wells Fargo", value: 3, displayValue: "-1.1%", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={33}>
            <SafeKicker label="THE THREE THINGS THIS AUDIT PROVES" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="CUMULATIVE WFC NET INCOME (2018–24)"
              leftValue={120.1}
              leftPrefix="$"
              leftSuffix="B"
              leftDecimals={1}
              leftSub="Audited 7-year total under the cap"
              unitCount={60}
              unitShape="card"
              rightEyebrow="JPMORGAN CUMULATIVE NET INCOME"
              rightStat="$292.1B"
              rightSub="-$171.9B profit gap vs JPM alone!"
              rightCutoutSrc="media/ep20/marble_bank_cutout.png"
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
        <GraphPaperDesk surface="ink">
          <MotionHold seed={34}>
            <SafeKicker label="SEC EDGAR XBRL · TEN-YEAR RECEIPT" tone="red" />
            <PnLStatement
              filingTag="WELLS FARGO & COMPANY (NYSE: WFC)"
              title="Audited Balance-Sheet Trajectory"
              period="FY2017 – Q3 2026"
              rows={[
                { label: "FY2017 Total Assets (Cap Baseline)", value: "$1,951.8B" },
                { label: "FY2024 Total Assets (Year 7 Capped)", value: "$1,929.9B", highlightRed: true },
                { label: "FY2025 Total Assets (Cap Lifted Jun 3)", value: "$2,148.6B" },
                { label: "Q3 2026 Total Assets (15 Months Free)", value: "$2,253.3B", isTotal: true, highlightRed: true },
              ]}
              circleRowIndex={3}
              circleStartFrame={14}
              startFrame={-28}
              x={88}
              y={215}
              width={1080}
              footnote="Sources: WFC FY2025 Form 10-K & Q3 2026 Form 10-Q (SEC EDGAR)"
            />
            <div style={{ position: "absolute", right: 88, top: 235 }}>
              <HeroMetricCard tag="15-MONTH POST-CAP SURGE" sub="Unshackled on June 3, 2025" accent="red" width={490}>
                <RedPenWrap mode="circle" startFrame={12} padX={14} padY={10} color="#FFFFFF">
                  <span>+$323B</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="NO ADVICE" text="Forensic accounting & incentive analysis only" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_02.mp4"
          mode="fullbleed"
          kicker="FOLLOWING THE REJECTED DEPOSITS"
          badgeText="2.2% OF U.S. CASH"
          badgeSub="Turned-away corporate cash spilled onto nearby regional banks before 2023."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep20/deposit_stack_cutout.png"
            label="SPILLOVER TWIST"
            sublabel="Shook regional banks!"
            position="top-right"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={36}>
            <SafeKicker label="CHAPTER 02 · WHERE THE FIRE STARTED" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 820 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                First, Let&apos;s Open the Quota That Broke the Bank.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Four words printed on every branch whiteboard: &ldquo;Eight Is Great!&rdquo;
              </div>
            </div>
            <ForensicStamp
              topLabel="GOODHART'S LAW · LIVE CASE"
              text="EIGHT IS GREAT"
              subLabel="QUOTA → 3.5M FAKE ACCOUNTS → $1.95T CAP"
              startFrame={6}
              x={980}
              y={254}
              width={780}
              rotationDeg={-3.5}
              color={NBE_COLORS.ink}
            />
            <CutoutSpecimenStrip
              src="media/nbe/rubber_stamp_cutout.png"
              tag="CHAPTER 02 · NEXT"
              caption="How an innocent cross-selling slogan turned branch tellers into account factories."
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
