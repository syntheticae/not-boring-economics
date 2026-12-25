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
} from "../components/ep13Ui";
import { buildBeatSfx, getBeat, getEp13Chapter, sliceSubShots } from "./chapterHelpers";

const CH01 = getEp13Chapter("ch01");
const B1 = getBeat(CH01, "supermarket_chase");
const B2 = getBeat(CH01, "hyperinflation_shock");
const B3 = getBeat(CH01, "central_paradox");

const S1 = sliceSubShots(B1, 145); // [138, 138, 138, 137]
const S2 = sliceSubShots(B2, 145); // [135, 135, 134, 134, 134, 134]
const S3 = sliceSubShots(B3, 145); // [136, 136, 136, 136, 135, 135, 135]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](138) + S1[3](137) = 275
 * B2: S2[0](135) + S2[4](134) = 269
 * B3: S3[0](136) + S3[4](135) = 271
 * Total = 815f (35.3% of 2306f).
 */
export const brollDurationFrames = 815;

/** Opening Archetype: CounterintuitiveNumberReveal — giant IBGE 2,477% vs 0 BILLS slam over live supermarket B-roll in 0-5s. */
const CounterintuitiveNumberOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const numP = spring({ frame, fps, config: { damping: 14, stiffness: 220, mass: 0.78 } });
  const subP = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 13, stiffness: 240, mass: 0.72 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 210,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 64,
        zIndex: 32,
      }}
    >
      <div
        style={{
          flex: 1.25,
          backgroundColor: "rgba(17,17,17,0.92)",
          border: `4px solid ${NBE_COLORS.red}`,
          borderTop: `14px solid ${NBE_COLORS.red}`,
          padding: "30px 40px 34px 40px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.44)",
          transform: `translateY(${((1 - numP) * 36).toFixed(1)}px) rotate(-0.8deg)`,
          opacity: Math.min(1, numP * 1.6),
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2.0, color: "rgba(255,255,255,0.82)", marginBottom: 42 }}>
          IBGE / BANCO CENTRAL DO BRASIL · 1993 ANNUAL IPCA
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.9, paddingLeft: 32, paddingTop: 6, marginBottom: 44 }}>
          <RedPenWrap mode="circle" startFrame={10} padX={16} padY={8} color={NBE_COLORS.red}>
            <span style={{ color: NBE_COLORS.red }}>2,477%</span>
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.0 }}>
          Milk re-stickered twice before lunch!
        </div>
      </div>

      <div
        style={{
          flex: 0.85,
          backgroundColor: "rgba(253,253,251,0.97)",
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `14px solid ${NBE_COLORS.ink}`,
          padding: "28px 34px 32px 34px",
          boxShadow: "0 26px 52px rgba(17,17,17,0.34)",
          transform: `translateY(${((1 - subP) * 32).toFixed(1)}px) rotate(1.1deg)`,
          opacity: Math.min(1, subP * 1.6),
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
          1994 PLANO REAL FIX
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 112, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 14 }}>
          0 BILLS
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 40, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 16 }}>
          A ghost currency you couldn't hold.
        </div>
      </div>
    </div>
  );
};

export const Ep13Ch01ColdOpen: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.24, durationFrames: 36 },
    { frame: 18, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 26 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[3].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B3.startFrame + S3[5].startFrame + 12, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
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
          { startFrame: 528, endFrame: 546, fadeFrames: 5 },
          { startFrame: 1334, endFrame: 1352, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: supermarket_chase (0..551) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_01_grocery_market.mp4"
            mode="fullbleed"
            kicker="FORENSIC MONETARY ARCHIVE · BRAZIL 1993–1994"
            markerNote="Payday meant sprinting straight down the supermarket aisle."
          />
          <CounterintuitiveNumberOpen />
          <SourceBadge tag="IBGE / BCB SGS 433" text="Official Brazil Annual IPCA Consumer Inflation" right={88} bottom={44} dark />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={111}>
            <SafeKicker label="EVERYDAY GROCERY RUN · SÃO PAULO 1993" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="SUPERMERCADO REAL"
              subHeader="PAYDAY RECEIPT · 1993 HYPERINFLATION"
              items={[
                { label: "08:00 AM · Coffee Tin", price: "CR$ 1,240" },
                { label: "08:15 AM · 1L Milk", price: "CR$ 648" },
                { label: "11:45 AM · Re-Stickered", price: "CR$ 690!" },
                { label: "Paycheck Lost / Month", price: "~45% GONE" },
              ]}
              circleIndex={3}
              circleStartFrame={18}
              footer="CLERKS CHASED CARTS WITH PRICE-STICKER GUNS"
              x={140}
              y={192}
              width={660}
              rotationDeg={-1.2}
            />
            <div style={{ position: "absolute", right: 120, top: 214, width: 640, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Img
                src={staticFile("media/ep13/price_gun_cutout.png")}
                style={{ width: 470, filter: "drop-shadow(0 24px 36px rgba(17,17,17,0.22))" }}
              />
              <ContrastPenTag text="Hold cash 2 weeks → lose half your rent!" bottom={-18} fontSize={36} tone="ink" />
            </div>
            <SourceBadge tag="HISTORICAL RECORD" text="Supermarket price tags updated multiple times per day" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={113}>
            <SafeKicker label="PRICE-GUN HYPERINFLATION · ANATOMY" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep13/price_gun_cutout.png"
              x={720}
              y={260}
              cutoutWidth={460}
              rotationDeg={-5}
              callouts={[
                {
                  fromX: 520,
                  fromY: 360,
                  toX: 730,
                  toY: 430,
                  label: "Re-tagged 2× before lunch!",
                  noteX: 110,
                  noteY: 295,
                  curveOffset: -45,
                  startFrame: 6,
                },
                {
                  fromX: 1350,
                  fromY: 535,
                  toX: 1165,
                  toY: 475,
                  label: "2,477% annual IPCA (1993)",
                  noteX: 1395,
                  noteY: 495,
                  curveOffset: -28,
                  startFrame: 18,
                },
              ]}
            />
            <SourceBadge tag="IBGE IPCA" text="Not movie dystopia — daily reality for 150M Brazilians" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_02_rio_bay.mp4"
          mode="split"
          side="left"
          kicker="BRAZIL · LATIN AMERICA'S LARGEST ECONOMY"
          markerNote="150 million citizens trapped inside four-digit inflation."
        >
          <SafeKicker label="THE NATIONAL EMERGENCY" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="JUNE 1994 · 12M TRAILING" sub="Peak consumer inflation before launch" accent="ink" width={500}>
              4,922%
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="How do you stop prices without freezing them?" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: hyperinflation_shock (551..1357) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_01_grocery_market.mp4"
            mode="fullbleed"
            kicker="OFFICIAL BANCO CENTRAL ARCHIVE · 1989–1994"
            markerNote="Four-digit inflation destroyed savings and paychecks alike."
          />
          <ContrastPenTag text="Freezers packed with meat became family bank accounts!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={122}>
              <SafeKicker label="IBGE OFFICIAL ANNUAL CONSUMER INFLATION (IPCA)" tone="red" left={88} top={112} />
              <MarkerChart
                title="Brazil's Runaway Annual Inflation Before Plano Real (%)"
                subtitle="BCB SGS SERIES 433 · OFFICIAL IBGE IPCA · 1991–JUN 1994"
                data={[
                  { label: "1991", value: 472.7, displayValue: "473%" },
                  { label: "1992", value: 1119.1, displayValue: "1,119%" },
                  { label: "1993", value: 2477.2, displayValue: "2,477%", isRed: true },
                  { label: "Jun '94 (12m)", value: 4922.0, displayValue: "4,922%", isRed: true },
                ]}
                x={140}
                y={192}
                width={1640}
                height={700}
                startFrame={-45}
              />
              <SourceBadge tag="IBGE / BCB" text="Annualized H1 1994 rate surpassed 7,249%" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={123}>
            <SafeKicker label="SIX FAILED SHOCK PLANS · 1985–1991" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 240, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                MARCH 16, 1990 · COLLOR PLAN I CONFISCATION
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18, marginBottom: 34 }}>
                <RedPenWrap mode="circle" startFrame={10} padX={20} padY={12} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>80%</span>
                </RedPenWrap>{" "}
                FROZEN
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper }}>
                Bank deposits locked 18 months → GDP plunged -4.35%!
              </div>
            </div>
            <ForensicStamp
              topLabel="BCB WP #163"
              text="6 PLANS FAILED"
              subLabel="Trust completely shattered"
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
            <MotionHold seed={124}>
              <SafeKicker label="THE SURVIVAL MATH · HOUSEHOLD FREEZERS" tone="ink" left={88} top={112} />
              <ThermalReceipt
                header="BRAZIL HOUSEHOLD LEDGER"
                subHeader="PAYDAY SURVIVAL STRATEGY · 1993"
                items={[
                  { label: "Hold Cash in Wallet (14d)", price: "-20% VALUE" },
                  { label: "Buy Chest Freezer of Meat", price: "0% EROSION" },
                  { label: "Overnight Bank Repo", price: "3,060% SELIC" },
                  { label: "Unbanked Families", price: "CRUSHED" },
                ]}
                circleIndex={3}
                circleStartFrame={16}
                footer="HYPERINFLATION TAXED ANYONE WITHOUT AN OVERNIGHT ACCOUNT"
                x={520}
                y={182}
                width={880}
                rotationDeg={1.0}
              />
              <SourceBadge tag="BCB ARCHIVE" text="1993 overnight Selic rate averaged 3,060%" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_02_rio_bay.mp4"
          mode="split"
          side="right"
          kicker="ENTER FOUR ECONOMISTS · 1993–1994"
          markerNote="No midnight price freeze. No frozen bank accounts."
        >
          <SafeKicker label="THE IMPOSSIBLE BRIEF" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="PLANO REAL RULE #1" sub="Zero price freezes · Zero raids" accent="red" width={500}>
              100% OPEN
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Announced every step months in advance!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={126}>
            <SafeKicker label="THE VIRTUAL CURRENCY PARADOX · LAW 8,880" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="OLD DYING CRUZEIRO (JUN 30)"
              leftValue={2750}
              leftPrefix="CR$ "
              leftSub="Physical paper bills — losing value every single morning"
              unitCount={64}
              unitShape="ticket"
              rightEyebrow="NEW VIRTUAL URV (ZERO BILLS)"
              rightStat="1.00 URV"
              rightSub="Couldn't hold it — yet every price tag synced to it"
              rightCutoutSrc="media/ep13/empty_cash_till_cutout.png"
              startFrame={-12}
              slamFrame={16}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: central_paradox (1357..2306) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_01_grocery_market.mp4"
            mode="fullbleed"
            kicker="THE WEIRDEST MONETARY TRICK EVER RECORDED"
            markerNote="Zero bills. Zero coins. Zero bank freezes."
          />
          <ContrastPenTag text="You couldn't withdraw 1 URV from any ATM!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={132}>
              <SafeKicker label="THE EMPTY CASH DRAWER · VIRTUAL MONEY" tone="red" left={88} top={112} />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep13/empty_cash_till_cutout.png"
                x={680}
                y={290}
                cutoutWidth={560}
                rotationDeg={-2}
                callouts={[
                  {
                    fromX: 500,
                    fromY: 365,
                    toX: 700,
                    toY: 430,
                    label: "0 paper bills printed for 122 days",
                    noteX: 110,
                    noteY: 295,
                    curveOffset: -45,
                    startFrame: 6,
                  },
                  {
                    fromX: 1350,
                    fromY: 535,
                    toX: 1195,
                    toY: 465,
                    label: "1.00 URV pure unit of account",
                    noteX: 1395,
                    noteY: 495,
                    curveOffset: -28,
                    startFrame: 18,
                  },
                ]}
              />
              <SourceBadge tag="LAW 8,880" text="URV had zero discharging power — purely a measuring ruler" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={133}>
            <SafeKicker label="THE 60-DAY COLLAPSE · JUNE → AUGUST 1994" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 244, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.86)" }}>
                IBGE MONTHLY IPCA · JUNE 47.43% → AUGUST 1.86%
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 136, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                47% → 1.86%
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                A 96% inflation collapse in 60 days — zero price controls!
              </div>
            </div>
            <ForensicStamp
              topLabel="IBGE OFFICIAL"
              text="-96% IN 60 DAYS"
              subLabel="No freeze · No seizure"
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
          <MotionHold seed={134}>
            <SafeKicker label="THREE-STAGE FORENSIC ROADMAP · PLANO REAL" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="PLANO REAL BLUEPRINT"
              subHeader="BANCO CENTRAL DO BRASIL · 1993–1994"
              items={[
                { label: "Stage 1 · Dec 1993", price: "PLUG BUDGET HOLE" },
                { label: "Stage 2 · Mar 1994", price: "LAUNCH GHOST URV" },
                { label: "Stage 3 · Jul 1 1994", price: "SWAP INTO R$ 1.00" },
                { label: "Result · Aug 1994", price: "1.86% MONTHLY!" },
              ]}
              circleIndex={1}
              circleStartFrame={16}
              footer="FORENSIC ECONOMIC HISTORY · NEVER FINANCIAL ADVICE"
              x={520}
              y={180}
              width={880}
              rotationDeg={-0.8}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_02_rio_bay.mp4"
          mode="split"
          side="left"
          kicker="OPENING THE ARCHIVES · BCB & IBGE"
          markerNote="Every ledger, budget trick, and dual price sticker verified."
        >
          <SafeKicker label="PRIMARY EVIDENCE AUDIT" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="CHAPTERS 02–07" sub="Ledgers · Budget · 3D Engine" accent="light" width={500}>
              3 PHASES
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="First: why 6 earlier plans all blew up →" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={136}>
            <SafeKicker label="THREE-MONTH MIRACLE · MONTHLY IPCA PREVIEW" tone="red" left={88} top={112} />
            <MarkerChart
              title="Monthly Consumer Inflation Before & After July 1, 1994 (%)"
              subtitle="IBGE OFFICIAL MONTHLY IPCA · JUNE PEAK vs JULY & AUGUST"
              data={[
                { label: "Jun 1994", value: 47.43, displayValue: "47.4%", isRed: true },
                { label: "Jul 1994", value: 6.84, displayValue: "6.8%" },
                { label: "Aug 1994", value: 1.86, displayValue: "1.86%" },
              ]}
              x={160}
              y={192}
              width={1600}
              height={700}
              startFrame={-28}
            />
            <SourceBadge tag="IBGE IPCA" text="Forensic economic history — never financial advice" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={137}>
            <SafeKicker label="CHAPTER 02 · THE CURRENCY GRAVEYARD" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 256, width: 1040 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                WHY NOBODY TRUSTED BRASÍLIA BY 1993
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 18 }}>
                5 CURRENCIES · 18 ZEROS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Open the Central Bank's official currency ledger →
              </div>
            </div>
            <ForensicStamp
              topLabel="DISCLAIMER"
              text="ECONOMIC HISTORY"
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
