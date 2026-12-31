import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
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
} from "../components/ep23Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp23Chapter, sliceSubShots } from "./chapterHelpers";

const CH01 = getEp23Chapter("ch01");
const B1 = getBeat(CH01, "drive_thru_hook"); // 0..578 (578f)
const B2 = getBeat(CH01, "systemwide_gap"); // 578..1338 (760f)
const B3 = getBeat(CH01, "rent_beats_burgers"); // 1338..1995 (657f)
const B4 = getBeat(CH01, "audit_setup"); // 1995..2533 (538f)

const S1 = sliceSubShots(B1, 112); // [97, 97, 96, 96, 96, 96] -> 9 visual shifts inside 0-30s!
const S2 = sliceSubShots(B2, 132); // [127, 127, 127, 127, 126, 126]
const S3 = sliceSubShots(B3, 132); // [132, 132, 131, 131, 131]
const S4 = sliceSubShots(B4, 132); // [108, 108, 108, 107, 107]

/**
 * 11 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](97, broll_01_fries_scoop) + S1[2](96, broll_03_burger_fries) + S1[4](96, broll_02_takeout_bags)
 * + S2[1](127, broll_06_suburban_corner) + S2[3](127, broll_04_patty_grill) + S2[5](126, broll_11_dollar_macro)
 * + S3[1](132, broll_09_keys_handoff) + S3[3](131, broll_12_cash_payout)
 * + S4[0](108, broll_07_highway_aerial) + S4[2](108, broll_15_financial_towers) + S4[4](107, broll_08_intersection)
 * = 1255f (49.5% of 2533f).
 */
export const brollDurationFrames = 1255;

/** Opening Archetype: CounterintuitiveNumberReveal — $12 Drive-Thru Combo flipped into $10.44B Rent over live fries B-roll. */
const CounterintuitiveNumberReveal: React.FC = () => {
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
        top: 176,
        display: "flex",
        alignItems: "stretch",
        justifyContent: "space-between",
        gap: 32,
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
          boxShadow: "0 28px 56px rgba(17,17,17,0.42)",
          transform: `translateY(${((1 - leftP) * 28).toFixed(1)}px) rotate(-0.45deg)`,
          opacity: Math.min(1, leftP * 1.6),
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <Img
          src={staticFile("media/nbe/burger_cutout.png")}
          style={{
            width: 178,
            height: 178,
            objectFit: "contain",
            flexShrink: 0,
            filter: "drop-shadow(0 16px 24px rgba(17,17,17,0.34))",
          }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.7, color: NBE_COLORS.red, marginBottom: 10 }}>
            MCDONALD&apos;S CORP · SEC FORM 10-K (FY2025)
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginBottom: 12 }}>
            YOUR $12 COMBO
          </div>
          <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 36, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.05 }}>
            Corporate takes its rent cut BEFORE your owner buys the beef!
          </div>
        </div>
      </div>

      <div
        style={{
          width: 498,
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
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: 2.1,
            color: "#FFFFFF",
          }}
        >
          #1 REVENUE LINE · RENT
        </div>
        <SplitFlapCounterNBE
          label="BURGER SALES → LANDLORD RENT"
          fromValue="$9.69B"
          toValue="$10.44B"
          flipFrame={12}
          flipDuration={14}
          tone="ink"
          width={434}
          fontSize={66}
        />
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 32, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.05 }}>
          Rent beats every burger McDonald&apos;s cooks itself.
        </div>
      </div>
    </div>
  );
};

export const Ep23Ch01ColdOpen: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 30 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 14, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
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

      {/* ==================== BEAT 1: drive_thru_hook (0..578) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_01_fries_scoop.mp4"
          mode="fullbleed"
          kicker="COMPANY FORENSICS · NYSE: MCD SEC AUDIT"
          brightness={1.06}
        >
          <CounterintuitiveNumberReveal />
          <ContrastPenTag
            text="Pull up, tap $12 — and fund fast food's biggest landlord!"
            left={88}
            bottom={84}
            fontSize={39}
            startFrame={10}
            tone="ink"
          />
          <SourceBadge tag="FY2025 10-K" text="McDonald's Corp · Item 8" right={88} bottom={84} dark />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={101}>
            <SafeKicker label="THE DRIVE-THRU PARADOX · WHO GETS PAID FIRST?" tone="red" />
            <ThermalReceipt
              header="CORNER DRIVE-THRU #4092"
              subHeader="BIG MAC COMBO · TOP-LINE SPLIT"
              items={[
                { label: "Big Mac Combo (Gross Sale)", price: "$12.00" },
                { label: "HQ Rent Cut (~11.1% Gross)", price: "-$1.33", sublabel: "Wired straight off top line" },
                { label: "HQ Royalty Cut (~4.6% Gross)", price: "-$0.55" },
                { label: "Local Owner Covers Beef + Staff", price: "AFTER HQ", muted: true },
              ]}
              footer="CHICAGO PRIORITY: $1.88 FIRST — BEFORE KITCHEN PROFIT"
              circleIndex={1}
              circleStartFrame={10}
              printStartFrame={-8}
              framesPerLine={4}
              x={88}
              y={184}
              width={560}
            />
            <div style={{ position: "absolute", right: 88, top: 196, width: 1100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                You Think You&apos;re Buying{" "}
                <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Burgers</span>
                </RedPenWrap>
                .
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 22, lineHeight: 1.06 }}>
                Open the annual SEC filing and a completely different machine hides behind the fryer!
              </div>
              <div style={{ marginTop: 36 }}>
                <HeroMetricCard tag="FRANCHISE RENT (FY25)" sub="Single largest corporate revenue line" accent="red" width={500}>
                  <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                    <span>$10.44B</span>
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/red_fries_cutout.png"
              tag="HIGH-TRAFFIC MAGNET"
              caption="Burgers & fries pull the crowd — the lease underneath collects the margin."
              left={732}
              bottom={124}
              width={660}
            />
            <SourceBadge tag="MCD 10-K" text="Audited FY2025 Filing (Feb 24, 2026)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_03_burger_fries.mp4"
          mode="fullbleed"
          kicker="BEHIND THE FRYER · SEC FORM 10-K AUDIT"
          badgeText="NOT A BURGER MACHINE"
          badgeSub="Open the audited footnotes and McDonald's looks more like a real estate empire."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/property_deed_cutout.png"
            label="AUDITED 10-K"
            sublabel="Real estate core!"
            position="top-right"
            startFrame={8}
            durationFrames={82}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={104}>
            <SafeKicker label="SEC EDGAR · ACCESSION 0000063908-26-000035" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="MCDONALD'S CORPORATION · FORM 10-K (FY2025)"
              filingMeta="CONSOLIDATED STATEMENT OF INCOME · FILED FEB 24, 2026"
              excerptLines={[
                {
                  text: "Systemwide sales across 45,356 restaurants reached $139,365 million in 2025.",
                  highlightPhrase: "$139,365 million",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Total revenues recorded on McDonald's corporate statement: $26,885 million.",
                  highlightPhrase: "$26,885 million",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
                {
                  text: "Franchised revenues ($16,548M) — led by $10,442M in rents — exceed company food sales.",
                },
              ]}
              marginNote="Where did the other $112B go?"
              x={150}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="PRIMARY FILING" text="sec.gov · MCD FY2025 Form 10-K (pp. 20, 41)" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_02_takeout_bags.mp4"
          mode="fullbleed"
          kicker="DINER SPEND vs CORPORATE BOOKS · FY2025"
          badgeText="$139.4B SYSTEMWIDE"
          badgeSub="Diners spent $139.4B under the Golden Arches — yet HQ booked only $26.9B."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="SYSTEMWIDE vs MCD REVENUE"
            unitLabel="USD BILLIONS (FY25)"
            bars={[
              { label: "Diner Spend (All Stores)", value: 139.4, displayValue: "$139.4B" },
              { label: "MCD Corporate Revenue", value: 26.9, displayValue: "$26.9B", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={8}
            durationFrames={80}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={106}>
            <SafeKicker label="THE $112 BILLION REVENUE GAP" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.01 }}>
                $139.4 Billion Spent. Only $26.9 Billion Booked.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.95)", marginTop: 22, lineHeight: 1.05 }}>
                Why did $112.5 billion of burger cash stay with local store owners?
              </div>
              <div style={{ marginTop: 34 }}>
                <SplitFlapCounterNBE
                  label="GLOBAL FRANCHISEE SHARE OF RESTAURANTS"
                  fromValue="45,356 STORES"
                  toValue="95.5% FRANCHISED"
                  flipFrame={12}
                  flipDuration={14}
                  tone="ink"
                  width={760}
                  fontSize={64}
                />
              </div>
            </div>
            <ForensicStamp
              topLabel="OPERATING MODEL"
              text="95.5% FRANCHISED"
              subLabel="43,317 INDEPENDENT OPERATORS"
              x={1245}
              y={350}
              width={560}
              rotationDeg={-4}
              startFrame={10}
            />
            <SourceBadge tag="MCD 10-K" text="FY2025 Store Count Summary (p. 22)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: systemwide_gap (578..1338) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={201}>
              <SafeKicker label="GLOBAL RESTAURANT COUNT · 45,356 LOCATIONS" tone="red" />
              <MarkerSplitBar
                title="WHO ACTUALLY RUNS THE *45,356* KITCHENS?"
                subtitle="Headquarters operates barely 4.5% of its restaurants worldwide (FY2025 Form 10-K)"
                segments={[
                  { label: "Independent Franchisees (43,317)", value: 95.5, displayValue: "95.5%", isRed: true },
                  { label: "Company-Owned (2,039)", value: 4.5, displayValue: "4.5%" },
                ]}
                x={88}
                y={196}
                width={1744}
                height={330}
                startFrame={2}
              />
              <CutoutSpecimenStrip
                src="media/nbe/house_key_cutout.png"
                tag="KEY LEVERAGE"
                caption="Local operators hire the crew and fry the burgers — Chicago focuses on the property rights."
                left={88}
                bottom={128}
                width={790}
              />
              <SourceBadge tag="SYSTEM MIX" text="MCD FY2025 10-K · 45,356 Total Restaurants" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_06_suburban_corner.mp4"
          mode="fullbleed"
          kicker="PRIME REAL ESTATE CORNERS · WORLDWIDE"
          badgeText="43,317 FRANCHISED LOTS"
          badgeSub="Independent franchisees run staff and grills across 95.5% of every Golden Arches corner."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={203}>
            <SafeKicker label="SYSTEMWIDE RECEIPTS vs CORPORATE LEDGER" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="SYSTEMWIDE DINER SPEND (45,356 STORES)"
              leftValue={139.4}
              leftPrefix="$"
              leftSuffix="B"
              leftDecimals={1}
              leftSub="Local franchisees keep food dollars to pay beef, crew & store bills"
              unitCount={18}
              unitShape="coin"
              rightEyebrow="MCD CORPORATE REVENUE BOOKED"
              rightStat="$26.89B"
              rightSub="Skimmed off the top via rent ($10.44B), royalties ($6.02B) & 2,039 stores"
              rightCutoutSrc="media/nbe/property_deed_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="FY2025 10-K" text="Systemwide Sales Disaggregation (p. 20)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_04_patty_grill.mp4"
          mode="fullbleed"
          kicker="COMPANY-OPERATED KITCHENS · SHRINKING SHARE"
          badgeText="ONLY 2,039 HQ KITCHENS"
          badgeSub="Headquarters barely flips patties anymore — local owners shoulder the grills and payroll."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/burger_cutout.png"
            label="4.5% OF STORES"
            sublabel="Staff & grills offloaded!"
            position="top-right"
            startFrame={10}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={205}>
            <SafeKicker label="FRANCHISE FOOTNOTE DISSECTION · FY2025" tone="red" />
            <PnLStatement
              filingTag="MCD FY2025 FORM 10-K · PAGE 52"
              title="MCDONALD'S CORPORATION · CORPORATE REVENUE LINES"
              period="FISCAL YEAR ENDED DEC 31, 2025"
              unitNote="USD MILLIONS"
              rows={[
                { label: "Franchise Rents (Real Estate Layer)", value: "$10,442M", pct: "38.8%", highlightRed: true },
                { label: "Company-Operated Food & Drink Sales", value: "$9,690M", pct: "36.0%" },
                { label: "Franchise Royalties (Brand Fee)", value: "$6,018M", pct: "22.4%" },
                { label: "Initial Franchise Fees + Other", value: "$735M", pct: "2.7%" },
                { label: "TOTAL CORPORATE REVENUE", value: "$26,885M", pct: "100.0%", isTotal: true },
              ]}
              circleRowIndex={0}
              circleStartFrame={12}
              startFrame={-8}
              x={160}
              y={192}
              width={1580}
            />
            <SourceBadge tag="NOTE · P. 52" text="MCD FY2025 Form 10-K Revenue Disaggregation" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_11_dollar_macro.mp4"
          mode="fullbleed"
          kicker="DIG PAST THE HEADLINE · FOLLOW THE RENT"
          badgeText="LOOK ONE LINE DEEPER"
          badgeSub="Inside the franchise footnote sits the engine powering almost all of Chicago's profit."
          brightness={1.06}
        />
      </Sequence>

      {/* ==================== BEAT 3: rent_beats_burgers (1338..1995) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={301}>
              <SafeKicker label="THE REAL CASH ENGINE · AUDITED FY2025 REVENUE LINES" tone="ink" />
              <div style={{ position: "absolute", left: 88, top: 196 }}>
                <EditorialBarChart
                  title="RENT IS MCDONALD&apos;S *#1 REVENUE LINE*"
                  subtitle="FY2025 corporate revenue disaggregation (USD billions · MCD Form 10-K, p. 52)"
                  rows={[
                    { label: "Franchise Rent (Real Estate)", value: 10.44, displayValue: "$10.44B", isRed: true, note: "#1 largest line!" },
                    { label: "Company-Owned Burger Stores", value: 9.69, displayValue: "$9.69B" },
                    { label: "Franchise Royalties", value: 6.02, displayValue: "$6.02B" },
                    { label: "Other & Initial Fees", value: 0.74, displayValue: "$0.74B" },
                  ]}
                  surface="crimson"
                  framed={false}
                  width={1744}
                  height={690}
                  startFrame={2}
                  rowStaggerFrames={14}
                  barDurationFrames={20}
                  seed={231}
                />
              </div>
              <SourceBadge tag="FY2025 10-K" text="Rent $10,442M > Company Sales $9,690M" right={88} bottom={84} dark />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_09_keys_handoff.mp4"
          mode="fullbleed"
          kicker="2026 PACE EVEN HIGHER · Q3 2026 FORM 10-Q"
          badgeText="$8.07B IN 9 MONTHS"
          badgeSub="Through Sept 30, 2026, rent climbed +4.1% YoY — pacing toward ~$10.9B annualized."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="9-MONTH RENT ACCELERATION"
            unitLabel="MCD Q3 2026 10-Q"
            bars={[
              { label: "9M 2025 Rent", value: 7.75, displayValue: "$7.75B" },
              { label: "9M 2026 Rent", value: 8.07, displayValue: "$8.07B (+4.1%)", isRed: true },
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
          <MotionHold seed={303}>
            <SafeKicker label="LANDLORD FIRST · BURGER CHAIN SECOND" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/property_deed_cutout.png"
              x={124}
              y={220}
              width={660}
              height={720}
              cutoutWidth={440}
              startFrame={0}
              callouts={[
                {
                  fromX: 280,
                  fromY: 745,
                  toX: 340,
                  toY: 615,
                  label: "#1 Revenue Line!",
                  noteX: 112,
                  noteY: 758,
                  curveOffset: -26,
                  startFrame: 10,
                },
              ]}
            />
            <div style={{ position: "absolute", left: 770, top: 236, width: 1050 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
                Rent Beats{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Burgers</span>
                </RedPenWrap>{" "}
                By $752 Million.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 22, lineHeight: 1.08 }}>
                And unlike grilling beef, rent checks keep rising without frying a single extra patty!
              </div>
            </div>
            <ForensicStamp
              topLabel="AUDITED REVENUE RANK"
              text="#1: RENT"
              subLabel="$10.44B FY25 · +4.1% IN 9M '26"
              x={770}
              y={604}
              width={520}
              rotationDeg={-3}
              startFrame={14}
            />
            <SourceBadge tag="Q3 2026 10-Q" text="Acc. 0000063908-26-000083 (Nov 6, 2026)" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_12_cash_payout.mp4"
          mode="fullbleed"
          kicker="INDEPENDENT OPERATORS PAY CHICAGO"
          badgeText="$10.44 BILLION RENT"
          badgeSub="Wired every month from 22,570 conventional franchised corners into Chicago."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/house_key_cutout.png"
            label="LOT 1 LANDLORD"
            sublabel="22,570 rent stores"
            position="top-right"
            startFrame={10}
            durationFrames={108}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={305}>
            <SafeKicker label="THE TOP-LINE FLOW · HOW CHICAGO GETS PAID" tone="red" />
            <MarkerFlowDiagram
              title="HOW ONE *DRIVE-THRU* ORDER FEEDS CHICAGO"
              subtitle="Rent and royalties siphon off gross register sales before local store profit"
              nodes={[
                { id: "diner", label: "YOU TAP $12", sub: "$139.4B Systemwide" },
                { id: "owner", label: "LOCAL OWNER", sub: "95.5% Runs Kitchen" },
                { id: "rent", label: "CHICAGO RENT", sub: "$10.44B (~11.1%)", isRed: true },
                { id: "royal", label: "BRAND ROYALTY", sub: "$6.02B (~4.6%)" },
              ]}
              edges={[
                { from: "diner", to: "owner", label: "Gross Sales" },
                { from: "owner", to: "rent", label: "Top-Line Rent", isRed: true },
                { from: "rent", to: "royal", label: "+ Royalty" },
              ]}
              layout="horizontal"
              x={88}
              y={212}
              width={1744}
              height={620}
              startFrame={2}
            />
            <SourceBadge tag="MECHANISM" text="Top-line rent & royalties precede local store profit" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: audit_setup (1995..2533) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_07_highway_aerial.mp4"
          mode="fullbleed"
          kicker="THE 70-YEAR PROPERTY EMPIRE · AUDIT ROADMAP"
          badgeText="FROM MILKSHAKES TO LAND"
          badgeSub="How a cash-strapped 1950s franchise salesman built fast food's biggest landlord."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <DeskCameraCanvas
          worldWidth={2100}
          worldHeight={1160}
          keyframes={[
            { frame: 0, fx: 580, fy: 540, zoom: 1.08 },
            { frame: 48, fx: 1050, fy: 540, zoom: 1.06 },
            { frame: 96, fx: 1520, fy: 540, zoom: 1.08 },
          ]}
        >
          <SafeKicker label="FORENSIC AUDIT ROADMAP · 3 TURNING POINTS" tone="ink" />
          {[
            { x: 140, yr: "1956", title: "THE CASH CRUNCH", desc: "Harry Sonneborn forms Franchise Realty Corp — buying or master-leasing corners." },
            { x: 780, yr: "2015", title: "REIT SPLIT REJECTED", desc: "Wall Street demands a property spin-off. Chicago says NO — and refranchises 4,000+ stores." },
            { x: 1420, yr: "2025", title: "THE $10.4B RATCHET", desc: "71% sales-linked rent lifts operating margins to 46.1% — with real debt & CapEx trade-offs." },
          ].map((card, i) => (
            <div
              key={card.yr}
              style={{
                position: "absolute",
                left: card.x,
                top: 266,
                width: 560,
                backgroundColor: i === 2 ? NBE_COLORS.ink : "#FDFDFB",
                border: `4px solid ${i === 2 ? NBE_COLORS.red : NBE_COLORS.ink}`,
                borderTop: `14px solid ${NBE_COLORS.red}`,
                padding: "30px 30px",
                boxShadow: "0 20px 36px rgba(17,17,17,0.16)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 2 }}>
                EXHIBIT 0{i + 1} · {card.yr}
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 700, color: i === 2 ? "#FFFFFF" : NBE_COLORS.ink, marginTop: 10, lineHeight: 0.98 }}>
                {card.title}
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, fontWeight: 600, color: i === 2 ? "rgba(255,255,255,0.88)" : NBE_COLORS.ink, marginTop: 16, lineHeight: 1.35 }}>
                {card.desc}
              </div>
            </div>
          ))}
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_15_financial_towers.mp4"
          mode="fullbleed"
          kicker="WALL STREET'S BIGGEST QUESTION · 2015–2026"
          badgeText="HALF THE MYTH IS WRONG"
          badgeSub="Viral videos get McDonald's real estate math half wrong — let's inspect the audited books."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={404}>
            <SafeKicker label="THE BALANCE SHEET FOOTPRINT · HISTORICAL COST" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 220, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                $49.3 Billion of Dirt &amp; Concrete on the Books.
              </div>
              <div style={{ marginTop: 32 }}>
                <SplitFlapCounterNBE
                  label="HISTORICAL PP&E COST → ANNUAL RENT ENGINE"
                  fromValue="$49.3B COST"
                  toValue="$10.44B / YR"
                  flipFrame={12}
                  flipDuration={14}
                  tone="red"
                  width={760}
                  fontSize={64}
                />
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/property_deed_cutout.png"
              tag="AUDITED FILING · FY25"
              caption="Includes $8.17B land + $37.71B buildings at historical purchase cost."
              left={88}
              bottom={128}
              width={740}
            />
            <SourceBadge tag="PP&E NOTE" text="MCD FY2025 10-K (p. 53) · Gross $49.3B / Net $28.2B" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_08_intersection.mp4"
          mode="fullbleed"
          kicker="OPENING THE LEDGER · CHAPTER 02 NEXT"
          brightness={1.08}
        >
          <ContrastPenTag
            text="Let's audit the exact filing behind fast food's biggest property empire!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={8}
            tone="red"
          />
          <SourceBadge tag="NYSE: MCD" text="Audited FY2025 10-K + Q3 2026 10-Q" right={88} bottom={84} dark />
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
