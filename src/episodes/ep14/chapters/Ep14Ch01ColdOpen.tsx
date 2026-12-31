import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep14Ui";
import { buildBeatSfx, getBeat, getEp14Chapter, sliceSubShots } from "./chapterHelpers";

const CH01 = getEp14Chapter("ch01");
const B1 = getBeat(CH01, "backseat_paradox"); // 0..562 (562f)
const B2 = getBeat(CH01, "tenk_turnaround"); // 562..1406 (844f)
const B3 = getBeat(CH01, "vault_reveal"); // 1406..2258 (852f)

const S1 = sliceSubShots(B1, 145); // 4 shots: [141, 141, 140, 140]
const S2 = sliceSubShots(B2, 145); // 6 shots: [141, 141, 141, 141, 140, 140]
const S3 = sliceSubShots(B3, 145); // 6 shots: [142, 142, 142, 142, 142, 142]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations (4 unique clips, 0 repeats):
 * B1: S1[0](141) + S1[3](140) = 281
 * B2: S2[0](141) = 141
 * B3: S3[0](142) + S3[4](142) = 284 (wait: 4 unique clips across 4 B-roll shots = 141 + 140 + 141 + 142 + 142? Let's use 4 shots = 564f or 5 unique clips!)
 * Using 5 unique clips across 5 B-roll shots:
 * S1[0](141, broll_01_nyc_taxi) + S1[3](140, broll_02_cloverleaf_aerial) + S2[0](141, broll_08_downtown_towers) + S2[4](140, broll_06_hundreds_fan) + S3[0](142, broll_18_cab_street_blur) = 704f (31.2% of 2258f).
 */
export const brollDurationFrames = 704;

/** Opening Archetype: Form10KLineAuditSlam — SEC Form 10-K Liability Line Audit Card slams onto live NYC rideshare B-roll in 0-5s. */
const Form10KLineAuditSlamOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardP = spring({ frame, fps, config: { damping: 14, stiffness: 220, mass: 0.78 } });
  const sideP = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 13, stiffness: 235, mass: 0.72 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 196,
        display: "flex",
        alignItems: "stretch",
        justifyContent: "space-between",
        gap: 54,
        zIndex: 32,
      }}
    >
      {/* Left: Tactile Form 10-K Balance Sheet Line Audit */}
      <div
        style={{
          flex: 1.3,
          backgroundColor: "rgba(253,253,251,0.97)",
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `14px solid ${NBE_COLORS.red}`,
          padding: "28px 38px 30px 38px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.44)",
          transform: `translateY(${((1 - cardP) * 36).toFixed(1)}px) rotate(-0.7deg)`,
          opacity: Math.min(1, cardP * 1.6),
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}`,
            paddingBottom: 10,
            marginBottom: 18,
          }}
        >
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
            UBER FORM 10-K & Q3 &apos;26 10-Q · BALANCE SHEET AUDIT
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 13,
              fontWeight: 800,
              color: "#FFFFFF",
              backgroundColor: NBE_COLORS.ink,
              padding: "4px 10px",
            }}
          >
            ITEM 8 · LIABILITIES
          </span>
        </div>

        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.muted, marginBottom: 36 }}>
          CAPTIVE AUTO-INSURANCE RESERVES (ST + LT):
        </div>

        <div
          style={{
            fontFamily: NBE_FONTS.condensed,
            fontSize: 116,
            fontWeight: 700,
            color: NBE_COLORS.ink,
            lineHeight: 0.92,
            paddingLeft: 18,
            paddingTop: 8,
            marginBottom: 46,
          }}
        >
          <RedPenWrap mode="circle" startFrame={10} padX={18} padY={12} color={NBE_COLORS.red}>
            <span style={{ color: NBE_COLORS.red }}>$13.71B</span>
          </RedPenWrap>
        </div>

        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.0 }}>
          Where did your $30 ride fare actually go?
        </div>
      </div>

      {/* Right: Dark Paradox Counter-Card */}
      <div
        style={{
          flex: 0.82,
          backgroundColor: "rgba(17,17,17,0.93)",
          border: `4px solid ${NBE_COLORS.red}`,
          borderTop: `14px solid ${NBE_COLORS.red}`,
          padding: "28px 34px 30px 34px",
          boxShadow: "0 26px 52px rgba(17,17,17,0.42)",
          transform: `translateY(${((1 - sideP) * 32).toFixed(1)}px) rotate(1.0deg)`,
          opacity: Math.min(1, sideP * 1.6),
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.8, color: "rgba(255,255,255,0.82)" }}>
          PASSENGER CARS OWNED BY UBER
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 118, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 12 }}>
          0 CARS
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 40, fontWeight: 700, color: "#FFFFFF", marginTop: 14 }}>
          Yet $193.5B flowed through the app!
        </div>
      </div>
    </div>
  );
};

export const Ep14Ch01ColdOpen: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.24, durationFrames: 36 },
    { frame: 16, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 26 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[3].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B3.startFrame + S3[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.32, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc={CH01.bgmSrc}
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 544, endFrame: 562, fadeFrames: 5 },
          { startFrame: 1386, endFrame: 1406, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: backseat_paradox (0..562) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_01_nyc_taxi.mp4"
            mode="fullbleed"
            kicker="SEC FORM 10-K FORENSIC AUDIT · UBER TECHNOLOGIES (UBER)"
            markerNote="Rider blames surge pricing. Driver blames corporate greed."
          />
          <Form10KLineAuditSlamOpen />
          <SourceBadge tag="SEC FORM 10-K & 10-Q" text="Uber Technologies, Inc. FY2025 & Q3 2026 Filings" right={88} bottom={44} dark />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={141}>
            <SafeKicker label="THE BACKSEAT RECEIPT ARGUMENT" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="UBER TRIP RECEIPT"
              subHeader="DOWNTOWN COMMUTE · BACKSEAT VIEW"
              items={[
                { label: "Rider Tap at Checkout", price: "$30.00" },
                { label: "Rider Assumes App Keeps", price: "~$15.00?" },
                { label: "Driver Swears Cut Shrunk", price: "GAS/REPAIR" },
                { label: "Actual Form 10-K Culprit", price: "VAULT!" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-45}
              footer="BOTH RIDER AND DRIVER ARE LOOKING IN THE WRONG PLACE"
              x={140}
              y={192}
              width={670}
              rotationDeg={-1.1}
            />
            <div style={{ position: "absolute", right: 110, top: 238, width: 670, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Img
                src={staticFile("media/ep14/rideshare_car_cutout.png")}
                style={{ width: 520, filter: "drop-shadow(0 24px 36px rgba(17,17,17,0.22))" }}
              />
              <ContrastPenTag text="Audit the SEC 10-K before picking a side!" bottom={-24} fontSize={36} tone="ink" />
            </div>
            <SourceBadge tag="SEC EDGAR FORENSICS" text="Every metric verified directly from SEC Form 10-K & 10-Q" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={142}>
            <SafeKicker label="TWO-SIDED BLAME PARADOX · RIDESHARE" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep14/rideshare_car_cutout.png"
              x={680}
              y={300}
              cutoutWidth={560}
              rotationDeg={-2}
              callouts={[
                {
                  fromX: 490,
                  fromY: 360,
                  toX: 700,
                  toY: 430,
                  label: "Rider pays 2× post-2021 fares",
                  noteX: 105,
                  noteY: 295,
                  curveOffset: -42,
                  startFrame: 6,
                },
                {
                  fromX: 1365,
                  fromY: 535,
                  toX: 1210,
                  toY: 470,
                  label: "Driver pays gas, depreciation & upkeep",
                  noteX: 1385,
                  noteY: 495,
                  curveOffset: -28,
                  startFrame: 16,
                },
              ]}
            />
            <SourceBadge tag="ITEM 7 MD&A" text="Drivers own & maintain the passenger fleet" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep14/broll/broll_02_cloverleaf_aerial.mp4"
          mode="split"
          side="left"
          kicker="OPENING THE AUDITED LEDGERS"
          markerNote="Zero guesswork — straight into Uber's FY2025 Form 10-K."
        >
          <SafeKicker label="THE THIRD PLAYER IN THE CAR" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="FY2025 TOTAL TRIPS" sub="202M monthly active consumers" accent="ink" width={500}>
              13.57B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="37 million trips dispatched every single day!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: tenk_turnaround (562..1406) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_08_downtown_towers.mp4"
            mode="fullbleed"
            kicker="GLOBAL PLATFORM SCALE · FY2025 FORM 10-K"
            markerNote="202 million monthly users spent $193.5B across Mobility & Delivery."
          />
          <ContrastPenTag text="For a decade Wall Street called Uber a $20B cash furnace!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={145}>
              <SafeKicker label="THE ASSET-LIGHT SCALE PARADOX" tone="red" left={88} top={112} />
              <ComparisonScaleBoard
                leftEyebrow="FY2025 GROSS BOOKINGS"
                leftValue={193.5}
                leftPrefix="$"
                leftSuffix="B"
                leftDecimals={1}
                leftSub="13.57B trips across Rides, Eats & Freight"
                unitCount={64}
                unitShape="ticket"
                rightEyebrow="PASSENGER CARS OWNED"
                rightStat="0 CARS"
                rightSub="$10.05B GAAP net profit · $9.76B free cash flow"
                rightCutoutSrc="media/ep14/rideshare_car_cutout.png"
                startFrame={-12}
                slamFrame={16}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={146}>
            <SafeKicker label="DECADE OF CASH BURN · ACCUMULATED DEFICIT" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 236, width: 1040 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                THE OLD SILICON VALLEY PUNCHLINE (2014–2022)
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 128, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 42, marginBottom: 44 }}>
                <RedPenWrap mode="circle" startFrame={10} padX={18} padY={12} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>-$20B+</span>
                </RedPenWrap>{" "}
                DEFICIT
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper }}>
                Subsidized rides burned billions before the script flipped!
              </div>
            </div>
            <ForensicStamp
              topLabel="UBER 10-K"
              text="SCRIPT FLIPPED"
              subLabel="Profitable since FY2023"
              x={1260}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={147}>
              <SafeKicker label="UBER GAAP OPERATING PROFIT TURNAROUND ($B)" tone="ink" left={88} top={112} />
              <MarkerChart
                title="Uber Real GAAP Operating Income — FY2023 to FY2025 ($B)"
                subtitle="SEC FORM 10-K ITEM 8 · CONSOLIDATED STATEMENTS OF OPERATIONS"
                data={[
                  { label: "FY2023", value: 1.11, displayValue: "$1.11B" },
                  { label: "FY2024", value: 2.8, displayValue: "$2.80B" },
                  { label: "FY2025", value: 5.57, displayValue: "$5.57B", isRed: true },
                ]}
                x={160}
                y={192}
                width={1600}
                height={700}
                startFrame={-28}
              />
              <SourceBadge tag="UBER FY25 10-K" text="Operating income nearly doubled (+99% YoY) in FY2025" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep14/broll/broll_06_hundreds_fan.mp4"
          mode="split"
          side="right"
          kicker="FY2025 FREE CASH FLOW GUSHER"
          markerNote="$9.76B in real spendable free cash flow — +42% YoY."
        >
          <SafeKicker label="HEADLINE BOTTOM LINE" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="FY2025 GAAP NET INCOME" sub="$9.76B real free cash flow" accent="red" width={500}>
              $10.05B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Zero passenger cars on Uber's balance sheet!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={149}>
            <SafeKicker label="FY2025 CONSOLIDATED SNAPSHOT · ITEM 8" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="UBER TECHNOLOGIES 10-K"
              subHeader="FY2025 AUDITED SCORECARD ($ IN BILLIONS)"
              items={[
                { label: "Gross Platform Bookings", price: "$193.45B" },
                { label: "GAAP Top-Line Revenue", price: "$52.02B" },
                { label: "GAAP Operating Income", price: "$5.57B" },
                { label: "Real Free Cash Flow", price: "$9.76B" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-45}
              footer="ACCESSION NO. 0001543151-26-000015 · FILED FEB 13, 2026"
              x={520}
              y={182}
              width={880}
              rotationDeg={0.8}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: vault_reveal (1406..2258) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_18_cab_street_blur.mp4"
            mode="fullbleed"
            kicker="SCROLL HALFWAY DOWN THE BALANCE SHEET"
            markerNote="Uber isn't merely a ride-dispatch app anymore."
          />
          <ContrastPenTag text="A $13.71B reserve vault is hiding inside Uber's liabilities!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={151}>
              <SafeKicker label="THE HIDDEN BALANCE-SHEET GIANT" tone="red" left={88} top={112} />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep14/steel_vault_cutout.png"
                x={690}
                y={255}
                cutoutWidth={520}
                rotationDeg={-1.5}
                callouts={[
                  {
                    fromX: 500,
                    fromY: 360,
                    toX: 710,
                    toY: 430,
                    label: "$12.46B FY25 -> $13.71B Q3 '26",
                    noteX: 105,
                    noteY: 295,
                    curveOffset: -42,
                    startFrame: 6,
                  },
                  {
                    fromX: 1360,
                    fromY: 535,
                    toX: 1190,
                    toY: 470,
                    label: "$11.42B restricted cash & bonds",
                    noteX: 1390,
                    noteY: 495,
                    curveOffset: -28,
                    startFrame: 16,
                  },
                ]}
              />
              <SourceBadge tag="SCHEDULE II · P. 122" text="Captive insurance reserves exceed Uber's $10.52B long-term debt" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={152}>
            <SafeKicker label="CAPTIVE INSURANCE FLOAT GROWTH" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 242, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                FY2025 10-K ($12.46B) → Q3 2026 10-Q ($13.71B)
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                37% OF LIABILITIES
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Warren Buffett&apos;s insurance-float playbook inside a smartphone app!
              </div>
            </div>
            <ForensicStamp
              topLabel="Q3 2026 10-Q"
              text="$13.71B VAULT"
              subLabel="Parked in cash & bonds"
              x={1280}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={153}>
            <SafeKicker label="RESERVES SURGING QUARTER AFTER QUARTER ($B)" tone="red" left={88} top={112} />
            <MarkerChart
              title="Uber Total Insurance Reserves — FY2024 to Q3 2026 ($B)"
              subtitle="SEC FORM 10-K SCHEDULE II & Q3 2026 FORM 10-Q · CURRENT + NON-CURRENT"
              data={[
                { label: "End FY24", value: 9.8, displayValue: "$9.80B" },
                { label: "End FY25", value: 12.46, displayValue: "$12.46B", isRed: true },
                { label: "Q3 2026", value: 13.71, displayValue: "$13.71B", isRed: true },
              ]}
              x={160}
              y={192}
              width={1600}
              height={700}
              startFrame={-28}
            />
            <SourceBadge tag="SEC EDGAR" text="Combines $4.22B current + $9.49B non-current reserves in Q3 2026" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={154}>
            <SafeKicker label="FOUR PRIMARY SEC FILINGS ON THE DESK" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="FORENSIC AUDIT PACKET"
              subHeader="PRIMARY SEC EDGAR FILINGS · UBER, LYFT & DASH"
              items={[
                { label: "1. Uber FY2025 Form 10-K", price: "FEB '26" },
                { label: "2. Uber Q3 2026 Form 10-Q", price: "NOV '26" },
                { label: "3. Lyft FY2025 Form 10-K", price: "-$188M" },
                { label: "4. DoorDash FY2025 10-K", price: "+$723M" },
              ]}
              circleIndex={0}
              circleStartFrame={6}
              printStartFrame={-45}
              footer="FORENSIC ECONOMICS EXPLANATION · NEVER FINANCIAL ADVICE"
              x={510}
              y={180}
              width={900}
              rotationDeg={-0.8}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={155}>
            <SafeKicker label="CHAPTER 02 · ANATOMY OF A $30 RIDE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 252, width: 1050 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                TRACING EVERY CENT OF $193.45 BILLION
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 18 }}>
                $30.00 → $0.86 PROFIT
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                First, separate Gross Bookings from GAAP Revenue →
              </div>
            </div>
            <ForensicStamp
              topLabel="DISCLAIMER"
              text="FORENSIC AUDIT"
              subLabel="Never financial advice"
              x={1280}
              y={324}
              width={520}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
