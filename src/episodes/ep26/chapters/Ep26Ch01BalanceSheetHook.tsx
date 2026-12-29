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
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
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
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp26Chapter, sliceSubShots } from "./chapterHelpers";

const CH01 = getEp26Chapter("ch01");
const B1 = getBeat(CH01, "app_reload_hook"); // 0..601 (601f)
const B2 = getBeat(CH01, "sec_line_slam"); // 601..1241 (640f)
const B3 = getBeat(CH01, "fdic_bank_scale"); // 1241..1929 (688f)
const B4 = getBeat(CH01, "shadow_bank_question"); // 1929..2459 (530f)

const S1 = sliceSubShots(B1, 152); // [151, 150, 150, 150]
const S2 = sliceSubShots(B2, 162); // [160, 160, 160, 160]
const S3 = sliceSubShots(B3, 174); // [172, 172, 172, 172]
const S4 = sliceSubShots(B4, 134); // [133, 133, 132, 132]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch02:
 * S1[0](151, broll_01_latte_pour) + S1[2](150, broll_03_barista_counter)
 * + S2[2](160, broll_02_coffee_pour) + S3[0](172, broll_04_pourover_brew)
 * + S4[0](133, broll_05_espresso_triple)
 * = 766f (31.2% of 2459f).
 */
export const brollDurationFrames = 766;

/** Opening Archetype: LiveAppReloadHook — two-panel forensic reload card slamming over latte pour footage. */
const LiveAppReloadHook: React.FC = () => {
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
        top: 174,
        display: "flex",
        alignItems: "stretch",
        justifyContent: "space-between",
        gap: 32,
        zIndex: 32,
      }}
    >
      <div
        style={{
          flex: 1.12,
          backgroundColor: "rgba(253,253,251,0.97)",
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `14px solid ${NBE_COLORS.red}`,
          padding: "24px 30px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.42)",
          transform: `translateY(${((1 - leftP) * 28).toFixed(1)}px) rotate(-0.45deg)`,
          opacity: Math.min(1, leftP * 1.6),
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <Img
          src={staticFile("media/ep26/green_coffee_cup_cutout.png")}
          style={{
            width: 142,
            height: 204,
            objectFit: "contain",
            flexShrink: 0,
            filter: "drop-shadow(0 16px 24px rgba(17,17,17,0.34))",
          }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.7, color: NBE_COLORS.red, marginBottom: 10 }}>
            PREPAID APP RELOAD · FORM 10-K AUDIT
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 76, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginBottom: 12 }}>
            $1.7B AT 0% INTEREST
          </div>
          <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 36, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.05 }}>
            Your leftover latte cash sleeps inside Starbucks&apos; corporate vault — earning you zero!
          </div>
        </div>
      </div>

      <div
        style={{
          width: 506,
          backgroundColor: "rgba(17,17,17,0.96)",
          border: `4px solid ${NBE_COLORS.red}`,
          padding: "24px 28px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.46)",
          transform: `translateY(${((1 - rightP) * 26).toFixed(1)}px) rotate(0.45deg)`,
          opacity: Math.min(1, rightP * 1.6),
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            backgroundColor: NBE_COLORS.red,
            border: "2.5px solid #FFFFFF",
            padding: "8px 16px",
            textAlign: "center",
            fontFamily: NBE_FONTS.mono,
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: 2.0,
            color: "#FFFFFF",
          }}
        >
          STORED VALUE AUDIT
        </div>
        <SplitFlapCounterNBE
          label="WHAT YOUR COFFEE APP ACTUALLY FUNDS"
          fromValue="MORNING LATTE"
          toValue="$1.68B FLOAT"
          flipFrame={14}
          flipDuration={14}
          tone="ink"
          width={442}
          fontSize={56}
        />
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 32, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.05 }}>
          FY2026 Form 10-K · Note 11 Stored Value Liability.
        </div>
      </div>
    </div>
  );
};

export const Ep26Ch01BalanceSheetHook: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 30 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 14, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 12, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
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
        silenceDips={[{ startFrame: B3.startFrame - 14, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: app_reload_hook (0..601) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_01_latte_pour.mp4"
          mode="fullbleed"
          kicker="COMPANY FORENSICS · STARBUCKS FY2026 BALANCE SHEET"
          brightness={1.08}
        >
          <LiveAppReloadHook />
          <ContrastPenTag
            text="Follow the balance sheet — not the espresso machine!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={10}
            tone="ink"
          />
          <SourceBadge tag="SBUX FY26 10-K" text="Note 11 Float: $1,678.7M · BS Line: $1,758.4M" right={88} bottom={84} dark />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2601}>
            <SafeKicker label="THE WEEKDAY MORNING RELOAD · WHERE LEFTOVER CASH SLEEPS" tone="ink" />
            <ThermalReceipt
              header="STARBUCKS APP RELOAD"
              subHeader="PREPAID DIGITAL WALLET · WEEKDAY ROUTINE"
              items={[
                { label: "Morning App Reload", price: "$25.00", sublabel: "Pulled from checking upfront" },
                { label: "Iced Latte Scan", price: "-$6.25", sublabel: "Barcode checkout at counter" },
                { label: "Leftover App Balance", price: "$18.75", sublabel: "Sleeps inside corporate cash" },
                { label: "Interest Paid to You", price: "0.00%", sublabel: "Zero yield · zero FDIC cover" },
              ]}
              footer="MILLIONS OF STRAY BALANCES POOL INTO $1.68 BILLION"
              circleIndex={3}
              circleStartFrame={18}
              x={108}
              y={188}
              width={650}
              printStartFrame={-18}
              framesPerLine={4}
            />
            <div style={{ position: "absolute", left: 836, top: 204, width: 996 }}>
              <HeroMetricCard tag="INTEREST EARNED BY YOU" sub="Leftover coffee cash earns nothing!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={10}>0.00%</RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/iced_coffee_cup_cutout.png"
              tag="MORNING HABIT POOL"
              caption="You feel like you just paid for breakfast — never noticing your $18.75 balance funds Seattle's treasury."
              right={88}
              bottom={156}
              width={996}
            />
            <SourceBadge tag="SBUX CARD TERMS" text="Nonrefundable · 0.00% Interest · Not FDIC Insured" right={88} bottom={76} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_03_barista_counter.mp4"
          mode="fullbleed"
          kicker="DAILY COMMUTER RITUAL · 16,781 U.S. STORES"
          badgeText="PREPAID BEFORE YOU SIP"
          badgeSub="Tap reload in line, scan a barcode, and walk out with an iced latte while spare dollars stay behind."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep26/green_coffee_cup_cutout.png"
            label="LEFT IN APP"
            sublabel="0% paid to you!"
            position="top-right"
            stickerSize={204}
            startFrame={8}
            durationFrames={130}
            seed={2602}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2603}>
            <SafeKicker label="THE HIDDEN TREASURY BEHIND EVERY MORNING CUP" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep26/green_coffee_cup_cutout.png"
              backgroundWord="$1.7B"
              backgroundWordColor="#FFFFFF"
              x={88}
              y={128}
              width={1744}
              height={660}
              cutoutWidth={380}
              startFrame={0}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep26/vault_wheel_cutout.png"
              items={[
                { label: "BALANCE SHEET CURRENT LINE", value: "$1,758.4M" },
                { label: "NOTE 11 CARD + STARS FLOAT", value: "$1,678.7M", accent: true },
                { label: "INTEREST PAID TO HOLDERS", value: "0.00%", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: sec_line_slam (601..1241) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2604}>
              <SafeKicker label="AUDITED SEC FILING · FY2026 FORM 10-K (FILED NOV 12, 2026)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="STARBUCKS CORPORATION · FY2026 FORM 10-K · BALANCE SHEET & NOTE 11"
                filingMeta="FISCAL YEAR ENDED SEPT 27, 2026 · SEC ACCESSION 0000829224-26-000162"
                excerptLines={[
                  {
                    text: "Current balance sheet line 'Stored value card liability and current portion of deferred revenue' stood at $1,758.4 million.",
                    highlightPhrase: "$1,758.4 million",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Stripping out the Nestlé grocery deal ($177.0M current), Note 11 global stored value cards and loyalty balances total $1,678.7 million.",
                    highlightPhrase: "$1,678.7 million",
                    highlightColor: "red",
                    highlightFrame: 18,
                  },
                ]}
                marginNote="Audited 10-K — rounds to $1.7B!"
                x={140}
                y={200}
                width={1460}
                startFrame={-8}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep26/green_coffee_cup_cutout.png"
                items={[
                  { label: "BS CURRENT LIABILITY", value: "$1,758.4M" },
                  { label: "LESS NESTLÉ CUR. DEF.", value: "-$177.0M" },
                  { label: "NOTE 11 GLOBAL FLOAT", value: "$1,678.7M", accent: true },
                ]}
                bottom={76}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2605}>
            <SafeKicker label="FOOTNOTE RECONCILIATION · STRIPPING OUT THE NESTLÉ DEAL" tone="red" />
            <MarkerSplitBar
              title="INSIDE THE *$1,758.4M* CURRENT LIABILITY"
              subtitle="SBUX FY2026 Balance Sheet split plus $97.3M noncurrent stored value = $1,678.7M Note 11 total"
              surface="ink"
              segments={[
                { label: "Current Stored Value Cards & Stars (~$1.58B)", value: 89.9, displayValue: "$1,581.4M", isRed: true },
                { label: "Nestlé Cur. Def.", value: 10.1, displayValue: "$177.0M" },
              ]}
              x={88}
              y={216}
              width={1744}
              height={420}
              startFrame={4}
              seed={2605}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/card_cutout.png"
              items={[
                { label: "CURRENT CARD + STARS", value: "$1,581.4M" },
                { label: "NONCURRENT CARD + STARS", value: "+$97.3M" },
                { label: "GLOBAL NOTE 11 FLOAT", value: "$1,678.7M", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_02_coffee_pour.mp4"
          mode="fullbleed"
          kicker="ZERO CUSTOMER ESCROW · STRAIGHT INTO CORPORATE CASH"
          brightness={1.08}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={480}
            y={224}
            width={960}
            height={360}
            label="NO CUSTOMER ESCROW · UNRESTRICTED TREASURY CASH"
            startFrame={10}
            durationFrames={136}
            seed={2606}
          />
          <ContrastPenTag
            text="No escrow wall — lands straight inside Seattle's treasury!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={14}
            tone="ink"
          />
          <SourceBadge tag="NOTE 11" text="SBUX FY26 10-K · Cards + Unredeemed Stars Combined" right={88} bottom={84} dark />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2607}>
            <SafeKicker label="FOLLOW THE MONEY · FROM YOUR CHECKING TO SEATTLE" tone="ink" />
            <MarkerFlowDiagram
              title="WHERE YOUR *PREPAID LATTE* CASH LANDS"
              subtitle="Direct path from customer bank accounts into Starbucks' unrestricted corporate treasury"
              layout="horizontal"
              nodes={[
                { id: "n1", label: "YOUR BANK", sub: "Checking / debit" },
                { id: "n2", label: "SBUX APP", sub: "Prepaid balance", isRed: true },
                { id: "n3", label: "SEATTLE CASH", sub: "$3.68B reserve", isRed: true },
                { id: "n4", label: "YOUR YIELD", sub: "0.00% · No FDIC" },
              ]}
              edges={[
                { from: "n1", to: "n2", label: "Tap Reload" },
                { from: "n2", to: "n3", label: "$1.68B Float", isRed: true },
                { from: "n3", to: "n4", label: "Zero Escrow" },
              ]}
              x={88}
              y={184}
              width={1744}
              height={460}
              startFrame={-24}
              seed={2607}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep26/vault_wheel_cutout.png"
              items={[
                { label: "SBUX CASH RESERVE", value: "$3,679.9M" },
                { label: "FLOAT % OF CASH", value: "45.6% OF CASH", accent: true },
                { label: "CUSTOMER RETURN", value: "0.00% INTEREST", accent: true },
              ]}
              bottom={76}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: fdic_bank_scale (1241..1929) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_04_pourover_brew.mp4"
          playbackRate={0.93}
          mode="fullbleed"
          kicker="OFFICIAL BANKING BENCHMARK · FDIC Q3 2026 LEDGER"
          badgeText="4,190 INSURED U.S. BANKS"
          badgeSub="Thousands of chartered American lenders fight for deposits — yet one coffee app holds $1.68B."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="FDIC DEPOSIT DISTRIBUTION"
            unitLabel="Q3 2026 DATA"
            bars={[
              { label: "U.S. Banks ≤ $1.68B", value: 3579, displayValue: "3,579 (85.4%)", isRed: true },
              { label: "U.S. Banks > $1.68B", value: 611, displayValue: "611 (14.6%)" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={8}
            durationFrames={150}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={2608}>
              <SafeKicker label="FDIC BANKFIND LEDGER · SEPTEMBER 30, 2026" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 196 }}>
                <EditorialBarChart
                  title="STARBUCKS' FLOAT BEATS *85.4%* OF U.S. BANKS"
                  subtitle="Share of all 4,190 active FDIC-insured banks compared to SBUX Note 11 float ($1,678.7M)"
                  rows={[
                    { label: "FDIC Banks Holding ≤ $1.68B Deposits (3,579 Banks)", value: 85.4, displayValue: "85.4% (3.6K)", isRed: true, note: "Smaller than SBUX!" },
                    { label: "FDIC Banks Holding ≤ $1.00B Total Assets (3,140 Banks)", value: 74.9, displayValue: "74.9% (3.1K)", note: "Community banks" },
                    { label: "FDIC Banks Holding > $1.68B Deposits (611 Banks)", value: 14.6, displayValue: "14.6% (611)", note: "Regional & mega" },
                  ]}
                  surface="ink"
                  framed={false}
                  width={1744}
                  height={530}
                  startFrame={2}
                  rowStaggerFrames={9}
                  barDurationFrames={16}
                  seed={2608}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/marble_bank_cutout.png"
                items={[
                  { label: "ACTIVE U.S. BANKS", value: "4,190 INSURED" },
                  { label: "SMALLER THAN SBUX", value: "3,579 (85.4%)", accent: true },
                  { label: "SBUX FLOAT", value: "$1.68B @ 0%", accent: true },
                ]}
                bottom={84}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2609}>
            <SafeKicker label="DEPOSIT CONCENTRATION · COFFEE APP vs. CHARTERED BANKS" tone="ink" />
            <MarkerDonutChart
              title="*85.4%* OF AMERICAN BANKS HOLD LESS"
              subtitle="All 4,190 active FDIC-insured institutions as of Sept 30, 2026 vs. Starbucks' $1.68B prepaid float"
              slices={[
                { label: "FDIC Banks ≤ $1.68B Deposits (3,579)", value: 85.4, displayValue: "85.4%", isRed: true },
                { label: "FDIC Banks > $1.68B Deposits (611)", value: 14.6, displayValue: "14.6%" },
              ]}
              centerLabel="85.4%"
              centerSub="OF U.S. BANKS"
              x={88}
              y={184}
              width={1660}
              height={660}
              startFrame={2}
              seed={2609}
            />
            <SourceBadge tag="FDIC QBP" text="4,205 QBP Banks (4,190 Active BankFind) · Sept 30, 2026" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2610}>
            <SafeKicker label="NEIGHBORHOOD COFFEE CHAIN vs. HOMETOWN LENDERS" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="CHARTERED HOMETOWN LENDERS"
              leftValue={3579}
              leftSuffix=" BANKS"
              leftSub="85.4% of FDIC banks hold fewer deposits despite paying savings rates & reserve compliance"
              unitCount={36}
              unitShape="box"
              rightEyebrow="STARBUCKS COFFEE FLOAT"
              rightStat="$1.68B"
              rightSub="One Seattle espresso chain holds more prepaid cash than 3,579 chartered American banks!"
              rightCutoutSrc="media/nbe/marble_bank_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="FDIC + 10-K" text="SBUX FY26 Note 11 ($1,678.7M) vs. FDIC Q3 2026 Deposits" right={88} bottom={76} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: shadow_bank_question (1929..2459) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_05_espresso_triple.mp4"
          mode="fullbleed"
          kicker="ZERO CHARTER · ZERO RESERVE RULES · 0.00% INTEREST"
          badgeText="NOT A CHARTERED BANK"
          badgeSub="Starbucks holds no bank charter, pays savers nothing, and never answers to bank reserve rules."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep26/vault_wheel_cutout.png"
            label="ZERO RULES"
            sublabel="No charter · 0% yield!"
            position="top-right"
            stickerSize={196}
            startFrame={8}
            durationFrames={112}
            seed={2611}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2612}>
            <SafeKicker label="THE SEATTLE PARADOX · NEARLY HALF OF ALL CORPORATE CASH" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep26/green_coffee_cup_cutout.png"
              x={800}
              y={188}
              cutoutWidth={320}
              noteColor="#FAFAF7"
              arrowColor={NBE_SURFACES.ink.accentText}
              callouts={[
                {
                  fromX: 460,
                  fromY: 696,
                  toX: 792,
                  toY: 430,
                  label: "45.6% of SBUX cash!",
                  noteX: 112,
                  noteY: 706,
                  curveOffset: -42,
                  startFrame: 4,
                },
                {
                  fromX: 1410,
                  fromY: 696,
                  toX: 1128,
                  toY: 430,
                  label: "0% interest, no FDIC",
                  noteX: 1360,
                  noteY: 706,
                  curveOffset: 42,
                  startFrame: 12,
                },
              ]}
              startFrame={0}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep26/vault_wheel_cutout.png"
              items={[
                { label: "BANK CHARTER", value: "NONE" },
                { label: "RESERVE REQUIREMENT", value: "0%" },
                { label: "FLOAT % OF CASH", value: "45.6% OF $3.68B", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2613}>
            <SafeKicker label="PEEL BACK THE COFFEE SLEEVE · LOOK INSIDE THE VAULT" tone="red" />
            <CutoutStage
              mode="peel-reveal"
              cutoutSrc="media/ep26/green_coffee_cup_cutout.png"
              hiddenCutoutSrc="media/ep26/vault_wheel_cutout.png"
              x={88}
              y={136}
              width={1744}
              height={660}
              cutoutWidth={380}
              revealFrame={14}
              startFrame={0}
            />
            <LowerLedgerAnchor
              items={[
                { label: "STORED VALUE FLOAT", value: "$1,678.7M" },
                { label: "SBUX TOTAL CASH", value: "$3,679.9M" },
                { label: "UNSPENT BREAKAGE", value: "$222.2M / YR FREE", accent: true },
              ]}
              bottom={72}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2614}>
            <SafeKicker label="TWO QUESTIONS WE'RE AUDITING NEXT" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 236, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <SplitFlapCounterNBE
                label="UNSPENT BALANCES ABANDONED BY CUSTOMERS"
                fromValue="$222.2M / YR"
                toValue="$652.2M 3-YR"
                flipFrame={12}
                flipDuration={14}
                tone="ink"
                width={840}
                fontSize={82}
              />
              <HeroMetricCard tag="NEXT: ORIGIN FILE" sub="How a 2001 card built a $15B funnel!" accent="light" width={500}>
                <RedPenWrap mode="circle" padY={10} startFrame={16}>2001</RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/card_cutout.png"
              items={[
                { label: "FY26 BREAKAGE", value: "$222.2M" },
                { label: "3-YEAR BREAKAGE", value: "$652.2M", accent: true },
                { label: "CHAPTER 02", value: "2001 PLASTIC CARD → $15B", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
