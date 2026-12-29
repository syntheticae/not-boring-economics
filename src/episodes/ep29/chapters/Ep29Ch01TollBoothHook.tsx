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
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp29Chapter, sliceSubShots } from "./chapterHelpers";

const CH01 = getEp29Chapter("ch01");
const B1 = getBeat(CH01, "b01_swipe_paradox_hook"); // 0..384 (384f)
const B2 = getBeat(CH01, "b02_margin_headline"); // 384..916 (532f)
const B3 = getBeat(CH01, "b03_zero_loans_twist"); // 916..1309 (393f)
const B4 = getBeat(CH01, "b04_thesis_question"); // 1309..1811 (502f)

const S1 = sliceSubShots(B1, 136); // [128, 128, 128]
const S2 = sliceSubShots(B2, 136); // [133, 133, 133, 133]
const S3 = sliceSubShots(B3, 136); // [131, 131, 131]
const S4 = sliceSubShots(B4, 136); // [126, 126, 125, 125]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch02:
 * S1[0](128, broll_01_cash_fan) + S2[0](133, broll_02_dollar_count)
 * + S2[3](133, broll_03_white_shirt_cash) + S3[2](131, broll_04_barista_counter)
 * + S4[1](126, broll_05_pourover_cafe)
 * = 651f (35.9% of 1811f).
 */
export const brollDurationFrames = 651;

/** Opening Archetype: PhysicalObjectTearDown — Visa plastic card + contactless terminal teardown over daylight cash footage. */
const PhysicalObjectTearDown: React.FC = () => {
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
          flex: 1.14,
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
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, flexShrink: 0 }}>
          <Img
            src={staticFile("media/nbe/card_cutout.png")}
            style={{
              width: 176,
              height: 112,
              objectFit: "contain",
              filter: "drop-shadow(0 12px 18px rgba(17,17,17,0.32))",
            }}
          />
          <Img
            src={staticFile("media/ep29/contactless_terminal_cutout.png")}
            style={{
              width: 124,
              height: 102,
              objectFit: "contain",
              filter: "drop-shadow(0 10px 16px rgba(17,17,17,0.28))",
            }}
          />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: 1.7,
              color: NBE_COLORS.red,
              marginBottom: 10,
            }}
          >
            PHYSICAL OBJECT TEARDOWN · VISA FY2026 FORM 10-K
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 72,
              fontWeight: 700,
              color: NBE_COLORS.ink,
              lineHeight: 0.94,
              marginBottom: 12,
            }}
          >
            $0 LENT → 61.2% MARGIN
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.hand,
              fontSize: 36,
              fontWeight: 700,
              color: NBE_COLORS.ink,
              lineHeight: 1.06,
            }}
          >
            Every tap on your Visa plastic pays a toll — yet Visa refuses to lend you $1!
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
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: 2.0,
            color: "#FFFFFF",
          }}
        >
          SEC AUDITED BALANCE SHEET
        </div>
        <SplitFlapCounterNBE
          label="CARDHOLDER CREDIT EXPOSURE"
          fromValue="EVERY TAP PAYS"
          toValue="$0 VISA LOANS"
          flipFrame={12}
          flipDuration={14}
          tone="ink"
          width={442}
          fontSize={52}
        />
        <div
          style={{
            fontFamily: NBE_FONTS.hand,
            fontSize: 32,
            fontWeight: 700,
            color: "#FFFFFF",
            lineHeight: 1.05,
          }}
        >
          $45.9B net revenue → $28.1B operating profit.
        </div>
      </div>
    </div>
  );
};

export const Ep29Ch01TollBoothHook: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[3].startFrame + 10, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 12, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_swipe_paradox_hook (0..384) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_01_cash_fan.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="EVERYDAY PARADOX · VISA PRINTS 61% MARGINS LENDING $0"
          brightness={1.08}
        >
          <PhysicalObjectTearDown />
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/card_cutout.png"
            label="EVERY TAP PAYS"
            sublabel="Yet Visa lends $0!"
            position="bottom-right"
            stickerSize={192}
            startFrame={14}
            durationFrames={106}
            seed={2901}
          />
          <ContrastPenTag
            text="Every Visa tap collects a fee — yet Visa refuses to lend you $1!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={10}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2902}>
            <SafeKicker label="PULL THAT PLASTIC OUT · WHAT SHOPPERS ASSUME vs. REALITY" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/card_cutout.png"
              x={548}
              y={224}
              cutoutWidth={440}
              rotationDeg={-4}
              callouts={[
                {
                  fromX: 416,
                  fromY: 718,
                  toX: 642,
                  toY: 468,
                  label: "BANK OWNS DEBT",
                  noteX: 112,
                  noteY: 726,
                  curveOffset: -42,
                  startFrame: 4,
                },
                {
                  fromX: 1384,
                  fromY: 718,
                  toX: 1196,
                  toY: 476,
                  label: "0% VISA LOANS",
                  noteX: 1372,
                  noteY: 726,
                  curveOffset: 42,
                  startFrame: 12,
                },
              ]}
              startFrame={0}
            />
            <Img
              src={staticFile("media/ep29/contactless_terminal_cutout.png")}
              style={{
                position: "absolute",
                left: 1036,
                top: 212,
                width: 312,
                height: "auto",
                transform: "rotate(4.5deg)",
                filter: "drop-shadow(0 22px 30px rgba(17,17,17,0.24))",
                zIndex: 6,
              }}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep29/thermal_receipt_cutout.png"
              items={[
                { label: "ISSUES THE CARD", value: "YOUR BANK (NOT VISA)" },
                { label: "OWNS CREDIT LINE", value: "YOUR BANK (NOT VISA)" },
                { label: "RUNS THE RAIL", value: "VISA TOLL BOOTH", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2903}>
            <SafeKicker label="THREE COMMON WALLET MYTHS · THEY'RE WRONG" tone="red" />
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
              <HeroMetricCard
                tag="MYTH #1 · CREDIT LINE"
                sub="Visa does not fund your balance!"
                accent="light"
                width={510}
              >
                <RedPenWrap mode="x-strike" padY={10} startFrame={6}>
                  NO LOAN
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="MYTH #2 · MONTHLY BILL"
                sub="Your bank mails statements & APR!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="x-strike" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={10}>
                  NO BILL
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="MYTH #3 · FULL FEE"
                sub="Banks grab ~80% of checkout fees!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={14}>
                  WRONG!
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/card_cutout.png"
              tag="LOGO ON THE FRONT ≠ LENDER"
              caption="Most shoppers assume the Visa badge owns the debt, sets the APR, and keeps the full swipe fee."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/tollgate_booth_cutout.png"
              tag="PURE DIGITAL TURNSTILE"
              caption="Visa skips the risky lending business completely — collecting small network tolls across 281.3B annual taps."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_margin_headline (384..916) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_02_dollar_count.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="AUDITED SEC FORM 10-K · VISA FY2026 INCOME STATEMENT"
          badgeText="PURE TOLL MATH"
          badgeSub="Open Visa's audited annual report filed with the SEC: $45.9B in net revenue turns into $28.1B in operating profit."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="VISA FY2026 AUDITED P&L"
            unitLabel="USD BILLIONS"
            bars={[
              { label: "Net Revenue", value: 45.9, displayValue: "$45.9B" },
              { label: "GAAP Operating Income", value: 28.1, displayValue: "$28.1B", isRed: true },
              { label: "GAAP Net Income", value: 23.5, displayValue: "$23.5B" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-8}
            durationFrames={124}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2905}>
              <SafeKicker label="VISA INC. FY2026 FORM 10-K · AUDITED PROFIT ENGINE" tone="red" />
              <PnLStatement
                filingTag="FORM 10-K · AUDITED (FILED NOV 5, 2026)"
                title="Visa Inc. — Consolidated Operations"
                period="FY2026 (9/30/26)"
                unitNote="(USD in billions)"
                valueColLabel="FY2026"
                pctColLabel="% NET REV"
                rows={[
                  { label: "Gross Operating Revenue", value: "$64.2B", pct: "139.9%" },
                  { label: "Less: Client Incentives (Contra-Rev)", value: "-$18.3B", pct: "-39.9%", indent: true },
                  { label: "Audited Net Revenue", value: "$45.9B", pct: "100.0%", isSubtotal: true },
                  { label: "GAAP Operating Income", value: "$28.1B", pct: "61.2%", isSubtotal: true, highlightRed: true },
                  { label: "GAAP Net Income (After Tax)", value: "$23.5B", pct: "51.2%", isTotal: true, highlightRed: true },
                ]}
                circleRowIndex={3}
                circleStartFrame={16}
                x={88}
                y={178}
                width={1130}
                startFrame={-8}
                framesPerRow={5}
                rotationDeg={-0.3}
              />
              <div style={{ position: "absolute", right: 88, top: 204 }}>
                <HeroMetricCard
                  tag="FY2026 GAAP OP INCOME"
                  sub="$28.11B out of $45.90B net rev!"
                  accent="red"
                  width={510}
                >
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                    61.2%
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/tollgate_booth_cutout.png"
                tag="AFTER-TAX NET MARGIN: 51.2%"
                caption="Even after taxes and $1.76B in litigation accruals, Visa kept $23.5B — more than 51¢ of every net dollar."
                right={88}
                bottom={152}
                width={570}
              />
              <SourceBadge
                tag="VISA FY26 10-K"
                text="Items 7–8 · Gross $64.22B · Net $45.90B · Op Inc $28.11B"
                right={88}
                bottom={72}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2906}>
            <SafeKicker label="THREE-YEAR AUDITED FLOOR · 60%+ OPERATING MARGIN EVERY YEAR" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 182 }}>
              <StagedMarkerLineChart
                title="VISA KEEPS *60%+* GAAP OP MARGIN YEAR AFTER YEAR"
                subtitle="Audited FY2024–FY2026 Form 10-K (%): GAAP Operating Margin vs. Client Incentives (% of Gross Revenue)"
                surface="ink"
                framed={false}
                width={1744}
                height={540}
                maxValue={80}
                series={[
                  {
                    name: "Client Incentives (% Gross)",
                    isRed: false,
                    revealStartFrame: -14,
                    revealDurationFrames: 22,
                    points: [
                      { label: "FY2024", value: 27.7, displayValue: "27.7%" },
                      { label: "FY2025", value: 28.3, displayValue: "28.3%" },
                      { label: "FY2026", value: 28.5, displayValue: "28.5%" },
                    ],
                  },
                  {
                    name: "GAAP Operating Margin (% Net)",
                    isRed: true,
                    revealStartFrame: 4,
                    revealDurationFrames: 24,
                    points: [
                      { label: "FY2024", value: 65.7, displayValue: "65.7%" },
                      { label: "FY2025", value: 60.0, displayValue: "60.0%" },
                      { label: "FY2026", value: 61.2, displayValue: "61.2%" },
                    ],
                  },
                ]}
                calloutText="65.1% EX-LITIGATION CORE OPERATING MARGIN IN FY2026"
                calloutFrame={16}
                seed={2906}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "FY2024 GAAP MARGIN", value: "65.7% ($23.6B)" },
                { label: "FY2025 GAAP MARGIN", value: "60.0% ($24.0B)" },
                { label: "FY2026 GAAP MARGIN", value: "61.2% ($28.1B)", accent: true },
              ]}
              bottom={68}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_03_white_shirt_cash.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="BOTTOM-LINE CONVERSION · OVER HALF OF EVERY NET DOLLAR"
          badgeText="51.2% AFTER-TAX PROFIT"
          badgeSub="After paying global taxes, salaries, servers, and legal charges, Visa still pocketed $23.5B in GAAP net profit."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={600}
            y={220}
            width={720}
            height={320}
            label="$23.5B PURE PROFIT · 51.2¢ ON EVERY $1"
            startFrame={10}
            durationFrames={112}
            seed={2907}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_zero_loans_twist (916..1309) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2908}>
              <SafeKicker label="THE BALANCE SHEET TWIST · VISA FY2026 FORM 10-K, NOTE 1" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="VISA INC. FY2026 FORM 10-K · NOTE 1 (BUSINESS OVERVIEW)"
                filingMeta="AUDITED BALANCE SHEET (SEPT 30, 2026) · ZERO CONSUMER CREDIT BOOK"
                excerptLines={[
                  {
                    text: "Visa is not a financial institution and does not issue cards, extend credit, or set rates and fees for account holders.",
                    highlightPhrase: "does not issue cards, extend credit",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Consumer credit card loans held on balance sheet: $0. Cardholder credit-loss default reserves: $0.",
                    highlightPhrase: "Cardholder credit-loss default reserves: $0",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Not a single dime in cardholder loans!"
                x={140}
                y={192}
                width={1540}
                startFrame={-8}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/marble_bank_cutout.png"
                items={[
                  { label: "CONSUMER CARD LOANS", value: "$0.00 ON BOOKS", accent: true },
                  { label: "DEFAULT RESERVES", value: "$0.00 SET ASIDE", accent: true },
                  { label: "WHO LENDS TO YOU?", value: "YOUR ISSUING BANK" },
                ]}
                bottom={72}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2909}>
            <SafeKicker label="ZERO LOANS · ZERO CARDHOLDER DEFAULT RESERVES" tone="ink" />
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
              <HeroMetricCard
                tag="VISA FY26 GAAP MARGIN"
                sub="65.1% excluding legal accruals!"
                accent="light"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} startFrame={8}>
                  61.2%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="CONSUMER CARD LOANS"
                sub="Not a single dime lent to shoppers!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  $0 LENT
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="CARD DEFAULT RESERVES"
                sub="Zero unpaid consumer bill write-offs!"
                accent="light"
                width={510}
              >
                $0
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/card_cutout.png"
              tag="NO CREDIT UNDERWRITING"
              caption="Visa never checks your credit score, prints your plastic, sets your 24% APR, or mails a late notice."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/vault_wheel_cutout.png"
              tag="ZERO CONSUMER LOAN LOSSES"
              caption="While giant issuers reserve billions for unpaid balances, Visa's cardholder credit-loss line stays at $0."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_04_barista_counter.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="ZERO PLASTIC ISSUED · ZERO INTEREST RATES · ZERO COLLECTIONS"
          badgeText="BANKS CARRY THE DEBT"
          badgeSub="Visa doesn't issue plastic, set your interest rate, or chase a single unpaid monthly credit card bill."
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep29/contactless_terminal_cutout.png"
            label="$0 DEFAULT RESERVE"
            sublabel="Your bank chases bills!"
            position="top-right"
            stickerSize={192}
            startFrame={8}
            durationFrames={112}
            seed={2910}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_thesis_question (1309..1811) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={2911}>
              <SafeKicker label="THE PRIVATE DIGITAL HIGHWAY · 200+ COUNTRIES & TERRITORIES" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="JPMORGAN CHASE · MEGA CARD ISSUER"
                leftValue={247.8}
                leftPrefix="$"
                leftSuffix="B"
                leftDecimals={1}
                leftSub="Carries $247.8B in card loans & booked $14.2B in credit-loss provisions (FY25)"
                unitCount={30}
                unitShape="card"
                rightEyebrow="VISA · PRIVATE DIGITAL HIGHWAY"
                rightStat="200+ CTYS"
                rightSub="Connects >5B cards & >400M seller locations — lending $0 to shoppers!"
                rightCutoutSrc="media/nbe/tollgate_booth_cutout.png"
                startFrame={0}
                slamFrame={12}
                x={88}
                y={184}
                width={1744}
                height={630}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/server_rack_cutout.png"
                items={[
                  { label: "ACTIVE CREDENTIALS", value: ">5 BILLION CARDS" },
                  { label: "MERCHANT ACCEPTANCE", value: ">400M LOCATIONS" },
                  { label: "CONSUMER LOAN BOOK", value: "$0 ON BALANCE SHEET", accent: true },
                ]}
                bottom={68}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_05_pourover_cafe.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="WHO EATS UNPAID BILLS? · ASYMMETRIC RISK ARCHITECTURE"
          badgeText="YOUR BANK EATS THE LOSS"
          badgeSub="When a borrower defaults, the issuing bank writes off the loan — while Visa still beats Wall Street on margins."
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="GAAP NET PROFIT MARGIN"
            unitLabel="AUDITED 10-K"
            bars={[
              { label: "Visa (Pure Rail)", value: 51.2, displayValue: "51.2%", isRed: true },
              { label: "JPMorgan Chase", value: 31.3, displayValue: "31.3%" },
              { label: "American Express", value: 15.0, displayValue: "15.0%" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-8}
            durationFrames={118}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2912}>
            <SafeKicker label="WALL STREET MARGIN GAP · PURE RAIL vs. GIANT LENDERS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 186 }}>
              <EditorialBarChart
                title="VISA BEATS WALL STREET'S *BIGGEST LENDERS* BY A MILE"
                subtitle="Audited GAAP after-tax net profit margin (% of net revenue, SEC Form 10-K: V FY26; MA/JPM/AXP FY25)"
                rows={[
                  {
                    label: "Visa (Pure Rail)",
                    value: 51.2,
                    displayValue: "51.2%",
                    isRed: true,
                    note: "$0 loans · $23.5B net",
                  },
                  {
                    label: "Mastercard (Pure Rail)",
                    value: 45.6,
                    displayValue: "45.6%",
                    note: "$0 loans · $15.0B net",
                  },
                  {
                    label: "JPMorgan Chase",
                    value: 31.3,
                    displayValue: "31.3%",
                    note: "$247.8B card book",
                  },
                  {
                    label: "American Express",
                    value: 15.0,
                    displayValue: "15.0%",
                    note: "$151.8B card book",
                  },
                ]}
                surface="cream"
                framed={false}
                width={1744}
                height={620}
                startFrame={-10}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={2912}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "VISA GAAP NET MARGIN", value: "51.2% ($0 LOANS)", accent: true },
                { label: "JPMORGAN NET MARGIN", value: "31.3% ($1.49T LOANS)" },
                { label: "AMEX NET MARGIN", value: "15.0% ($151.8B LOANS)" },
              ]}
              bottom={68}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2913}>
            <SafeKicker label="THE CORE QUESTION · FROM EVERYDAY PLASTIC TO FINANCIAL TOLL BOOTH" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 248 }}>
              <SplitFlapCounterNBE
                label="HOW VISA REWROTE CARD ECONOMICS"
                fromValue="EVERYDAY PLASTIC"
                toValue="61.2% TOLL BOOTH"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={860}
                fontSize={68}
              />
            </div>
            <ForensicStamp
              topLabel="VISA FY2026 FORM 10-K"
              text="61.2% MARGIN"
              subLabel="$0 CONSUMER LOANS · ZERO DEBT"
              startFrame={10}
              x={1020}
              y={248}
              width={810}
              rotationDeg={-3}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "FY2026 NET REVENUE", value: "$45.9 BILLION" },
                { label: "GAAP OP INCOME", value: "$28.1 BILLION (61.2%)", accent: true },
                { label: "UP NEXT (CH02)", value: "1958 FRESNO DROP ORIGIN", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
