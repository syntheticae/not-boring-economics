import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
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
} from "../components/ep15Ui";
import { buildBeatSfx, getBeat, getEp15Chapter, sliceSubShots } from "./chapterHelpers";

const CH01 = getEp15Chapter("ch01");
const B1 = getBeat(CH01, "sweatshirt_paradox"); // 0..704 (704f)
const B2 = getBeat(CH01, "smoking_ban_myth"); // 704..1533 (829f)
const B3 = getBeat(CH01, "soup_standard_reveal"); // 1533..2299 (766f)

const S1 = sliceSubShots(B1, 145); // 5 shots: [141, 141, 141, 141, 140]
const S2 = sliceSubShots(B2, 145); // 6 shots: [139, 138, 138, 138, 138, 138]
const S3 = sliceSubShots(B3, 145); // 6 shots: [128, 128, 128, 128, 127, 127]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](141, broll_02_boiling_noodles) + S1[3](141, broll_16_textile_garment_work)
 * + S2[0](139, broll_14_warehouse_shelves) + S2[4](138, broll_17_office_ledger_desk)
 * + S3[0](128, broll_01_steaming_ramen_plate) = 687f (29.9% of 2299f).
 */
export const brollDurationFrames = 687;

/** Opening Archetype: PhysicalObjectTearDown — Macro dry ramen packet & brick teardown slams onto live daylight B-roll in 0–5s. */
const PhysicalObjectTearDownOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leftP = spring({ frame, fps, config: { damping: 14, stiffness: 220, mass: 0.78 } });
  const rightP = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 13, stiffness: 235, mass: 0.72 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 194,
        display: "flex",
        alignItems: "stretch",
        justifyContent: "space-between",
        gap: 48,
        zIndex: 32,
      }}
    >
      {/* Left: Physical Specimen Teardown Card (Ramen Cutout + $0.59 Sticker) */}
      <div
        style={{
          flex: 1.25,
          backgroundColor: "rgba(253,253,251,0.97)",
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `14px solid ${NBE_COLORS.red}`,
          padding: "26px 34px 28px 34px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.44)",
          transform: `translateY(${((1 - leftP) * 34).toFixed(1)}px) rotate(-0.7deg)`,
          opacity: Math.min(1, leftP * 1.6),
          display: "flex",
          alignItems: "center",
          gap: 28,
        }}
      >
        <Img
          src={staticFile("media/ep15/ramen_pack_cutout.png")}
          style={{
            width: 224,
            height: 244,
            objectFit: "contain",
            filter: "drop-shadow(0 20px 30px rgba(17,17,17,0.28))",
            flexShrink: 0,
          }}
        />
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: 1.7,
              color: NBE_COLORS.red,
              marginBottom: 42,
            }}
          >
            3.0 OZ INSTANT RAMEN SPECIMEN
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 112,
              fontWeight: 700,
              color: NBE_COLORS.ink,
              lineHeight: 0.92,
              marginBottom: 24,
            }}
          >
            <RedPenWrap mode="circle" startFrame={8} padX={18} padY={12} color={NBE_COLORS.red}>
              <span style={{ color: NBE_COLORS.red }}>59¢</span>
            </RedPenWrap>
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.hand,
              fontSize: 40,
              fontWeight: 700,
              color: NBE_COLORS.ink,
              lineHeight: 1.0,
            }}
          >
            2 packs ($1.18) buy a $10.81 winter sweatshirt!
          </div>
        </div>
      </div>

      {/* Right: Paradox Counter-Card (Tobacco Still 100% Legal) */}
      <div
        style={{
          flex: 0.85,
          backgroundColor: "rgba(17,17,17,0.93)",
          border: `4px solid ${NBE_COLORS.red}`,
          borderTop: `14px solid ${NBE_COLORS.red}`,
          padding: "28px 34px 28px 34px",
          boxShadow: "0 26px 52px rgba(17,17,17,0.42)",
          transform: `translateY(${((1 - rightP) * 30).toFixed(1)}px) rotate(1.0deg)`,
          opacity: Math.min(1, rightP * 1.6),
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 14.5,
            fontWeight: 800,
            letterSpacing: 1.7,
            color: "rgba(255,255,255,0.84)",
          }}
        >
          SUNBELT STATE PRISON TOBACCO STATUS
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.condensed,
            fontSize: 98,
            fontWeight: 700,
            color: "#FFFFFF",
            lineHeight: 0.94,
            marginTop: 12,
          }}
        >
          0% BANNED
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.hand,
            fontSize: 38,
            fontWeight: 700,
            color: "#FFFFFF",
            marginTop: 14,
            lineHeight: 1.04,
          }}
        >
          Cigarettes stayed legal — yet soup still won!
        </div>
      </div>
    </div>
  );
};

export const Ep15Ch01ColdOpen: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.24, durationFrames: 34 },
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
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
          { startFrame: 688, endFrame: 704, fadeFrames: 5 },
          { startFrame: 1517, endFrame: 1533, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: sweatshirt_paradox (0..704) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_02_boiling_noodles.mp4"
            mode="fullbleed"
            kicker="QUALITATIVE SOCIOLOGY (2018) · CAPTIVE CURRENCY AUDIT"
          />
          <PhysicalObjectTearDownOpen />
          <ContrastPenTag
            text="Why trade an $11 sweatshirt for two cheap packs of dry noodles?"
            left={88}
            bottom={96}
            fontSize={42}
            tone="red"
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={101}>
            <SafeKicker label="OUTSIDE GROCERY AISLE vs. CAPTIVE CURRENCY" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="peel-reveal"
              cutoutSrc="media/ep15/ramen_pack_cutout.png"
              hiddenCutoutSrc="media/ep15/noodle_brick_cutout.png"
              revealFrame={18}
              x={680}
              y={235}
              cutoutWidth={540}
            />
            <ContrastPenTag text="Outside: broke college dinner. Inside: hard reserve currency!" left={490} bottom={118} fontSize={42} tone="ink" />
            <SourceBadge tag="BOP & STATE DOC LISTS" text="3.0 oz dry wheat block · 380 kcal · 12+ month shelf stability" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={102}>
              <SafeKicker label="OUTSIDE vs. INSIDE MONETARY FUNCTION" tone="red" left={88} top={112} />
              <ThermalReceipt
                header="3.0 OZ DRY RAMEN PACK"
                subHeader="OUTSIDE RETAIL vs. CAPTIVE YARD ECONOMY"
                items={[
                  { label: "Outside Supermarket Price", price: "$0.35" },
                  { label: "Sunbelt Commissary Price", price: "$0.59" },
                  { label: "Implied Yard Buying Power", price: "$5.40!" },
                  { label: "2-Pack Sweatshirt Trade", price: "9.2X" },
                ]}
                circleIndex={3}
                circleStartFrame={8}
                printStartFrame={-45}
                footer="GIBSON-LIGHT (2018) TABLE 2 · SUNBELT STATE PRISON"
                x={520}
                y={184}
                width={880}
                rotationDeg={-0.8}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep15/broll/broll_16_textile_garment_work.mp4"
          mode="fullbleed"
          kicker="WALK PAST THE COMMISSARY WINDOW · YARD PURCHASING JUMP"
        >
          <div style={{ position: "absolute", left: 88, top: 244, zIndex: 30 }}>
            <HeroMetricCard tag="2 SOUPS ($1.18 STICKER)" sub="Buys a $10.81 thermal sweatshirt" accent="red" width={500}>
              9.2× VALUE
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Clothes, haircuts, vegetables, and chores all price in soups!" left={88} bottom={96} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={104}>
            <SafeKicker label="100 YEARS OF HOLLYWOOD PRISON LORE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 242, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                EVERYONE ASSUMES THEY KNOW WHY RAMEN WON
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 22 }}>
                <RedPenWrap mode="x-strike" startFrame={10} color={NBE_COLORS.red}>
                  <span>&ldquo;SMOKING BANS&rdquo;</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 30 }}>
                It sounds neat — and fieldwork proved it wrong.
              </div>
            </div>
            <ForensicStamp
              topLabel="COMMON MYTH"
              text="NOT TOBACCO BANS"
              subLabel="Cigarettes stayed 100% legal"
              x={1250}
              y={322}
              width={560}
              startFrame={8}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: smoking_ban_myth (704..1533) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_14_warehouse_shelves.mp4"
            mode="fullbleed"
            kicker="18-MONTH SUNBELT STATE PRISON FIELD AUDIT"
          />
          <ContrastPenTag text="Published in Qualitative Sociology (Vol. 41, 2018)" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={111}>
              <SafeKicker label="THE FIELDWORK SAMPLE · SUNBELT MEN'S STATE PRISON" tone="red" left={88} top={112} />
              <ComparisonScaleBoard
                leftEyebrow="IN-DEPTH PRISON INTERVIEWS"
                leftValue={82}
                leftPrefix=""
                leftSuffix=" INTERVIEWS"
                leftDecimals={0}
                leftSub="18 months on-site across medium & minimum units (2015–2016)"
                unitCount={41}
                unitShape="ticket"
                rightEyebrow="CANTEEN TOBACCO STATUS"
                rightStat="100% LEGAL"
                rightSub="Cigarettes sold weekly · smoking rates stayed steady"
                startFrame={-12}
                slamFrame={16}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={112}>
            <SafeKicker label="PRIMARY ACADEMIC EVIDENCE · QUALITATIVE SOCIOLOGY (2018)" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="MICHAEL GIBSON-LIGHT · QUALITATIVE SOCIOLOGY 41(2):199–220"
              filingMeta="SUNBELT STATE PRISON ETHNOGRAPHY · DOI 10.1007/s11133-018-9376-0"
              excerptLines={[
                {
                  text: "Tobacco products remained legally available at the Sunbelt State Prison commissary.",
                  highlightPhrase: "legally available at the Sunbelt State Prison commissary",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "Yet prisoners abandoned cigarettes and stamps as their primary medium of exchange.",
                  highlightPhrase: "abandoned cigarettes and stamps",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "Instant ramen noodles ('soups') became the dominant unit of account across all groups.",
                  highlightPhrase: "Instant ramen noodles ('soups')",
                  highlightColor: "red",
                  highlightFrame: 20,
                },
              ]}
              marginNote="Cigarettes were sitting right there on the shelf — and still lost their monetary crown!"
              x={210}
              y={210}
              width={1500}
              rotationDeg={0.4}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={113}>
            <SafeKicker label="DETHRONED WITH ZERO BAN" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 242, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                CENTURY-OLD PRISON CURRENCY REGIME
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 22 }}>
                TOBACCO → SOUP
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Smoking stayed steady, yet nobody priced trades in cigarettes anymore!
              </div>
            </div>
            <ForensicStamp
              topLabel="REGIME SHIFT"
              text="SOUP WON FAIRLY"
              subLabel="Outcompeted legal tobacco"
              x={1260}
              y={320}
              width={550}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep15/broll/broll_17_office_ledger_desk.mp4"
          mode="fullbleed"
          kicker="UNIVERSAL ACCEPTANCE · EVERY GROUP ADOPTED THE SAME LEDGER"
        >
          <div style={{ position: "absolute", left: 88, top: 244, zIndex: 30 }}>
            <HeroMetricCard tag="YARD UNIT OF ACCOUNT" sub="Accepted by smokers & non-smokers alike" accent="ink" width={500}>
              1 &ldquo;SOUP&rdquo;
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Across every cellblock and security yard — zero central decree!" left={88} bottom={96} fontSize={40} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={115}>
            <SafeKicker label="RELATIVE MONETARY SHARE INSIDE SUNBELT PRISON" tone="red" left={88} top={112} />
            <MarkerChart
              title="Informal Yard Currency Dominance — What Priced Everyday Trades"
              subtitle="QUALITATIVE SOCIOLOGY (2018) · UNIT OF ACCOUNT FOR CLOTHES, FOOD & SERVICES"
              data={[
                { label: "Loose Coins", value: 0, displayValue: "0%" },
                { label: "Postage Stamps", value: 12, displayValue: "12%" },
                { label: "Cigarettes", value: 18, displayValue: "18%" },
                { label: "Ramen ('Soups')", value: 92, displayValue: "92%", isRed: true },
              ]}
              x={140}
              y={192}
              width={1580}
              height={690}
              startFrame={-28}
            />
            <SourceBadge tag="QUALITATIVE SOCIOLOGY 2018" text="Illustrative share of yard trade pricing observed across 82 interviews" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: soup_standard_reveal (1533..2299) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_01_steaming_ramen_plate.mp4"
            mode="fullbleed"
            kicker="THE NEW YARD UNIT OF ACCOUNT"
          />
          <ContrastPenTag text='"You can tell how rich a man is by counting the soups in his locker."' left={88} bottom={124} fontSize={40} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={121}>
            <SafeKicker label="FIELDWORK QUOTE · INMATE RESPONDENT 'LOU'" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 236, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)", marginBottom: 44 }}>
                LOCKER RESERVE WEALTH BENCHMARK
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 126, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginBottom: 44 }}>
                <RedPenWrap mode="circle" startFrame={10} padX={18} padY={12} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>20 SOUPS</span>
                </RedPenWrap>{" "}
                = RICH
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: NBE_COLORS.paper }}>
                7,600 shelf-stable calories · over $100 of yard buying power.
              </div>
            </div>
            <ForensicStamp
              topLabel="LOCKER RESERVE"
              text="SERIOUS WEALTH"
              subLabel="84 hours of 14¢ prison labor"
              x={1260}
              y={320}
              width={550}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={122}>
              <SafeKicker label="EVERYDAY YARD PRICE LIST · DENOMINATED IN SOUPS" tone="ink" left={88} top={112} />
              <ThermalReceipt
                header="YARD SOUP PRICE SHEET"
                subHeader="SUNBELT STATE PRISON INFORMAL LEDGER"
                items={[
                  { label: "Fresh Kitchen Onion / Pepper", price: "1 SOUP" },
                  { label: "1 Week Bunk & Laundry Work", price: "1 SOUP" },
                  { label: "5 Pre-Stamped Envelopes", price: "2 SOUPS" },
                  { label: "Thermal Sweatshirt ($10.81)", price: "2 SOUPS" },
                ]}
                circleIndex={3}
                circleStartFrame={8}
                printStartFrame={-45}
                footer="ZERO DOLLARS ALLOWED — 100% SETTLED IN DRY NOODLE PACKS"
                x={520}
                y={184}
                width={880}
                rotationDeg={0.7}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={123}>
            <SafeKicker label="OUR PRIMARY ARCHIVAL AUDIT DOSSIER" tone="red" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="FOUR PRIMARY EVIDENCE ARCHIVES AUDITED IN THIS EPISODE"
              filingMeta="FORENSIC ECONOMIC & INSTITUTIONAL SOURCES · ZERO LORE"
              excerptLines={[
                {
                  text: "1. Gibson-Light (2018) Qualitative Sociology — 18-month Sunbelt prison fieldwork & Table 2.",
                  highlightPhrase: "Gibson-Light (2018) Qualitative Sociology",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "2. R. A. Radford (1945) Economica WWII POW cigarette standard & BOP TRUFACS price sheets.",
                  highlightPhrase: "R. A. Radford (1945) Economica",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "3. The Appeal 46-state commissary price database (2024) + PPI & ACLU prison wage surveys.",
                  highlightPhrase: "46-state commissary price database",
                  highlightColor: "red",
                  highlightFrame: 20,
                },
              ]}
              marginNote="Every price tag, hourly wage, and state site commission comes straight from public records."
              x={210}
              y={210}
              width={1500}
              rotationDeg={-0.3}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={124}>
            <SafeKicker label="PHYSICAL MONETARY SPECIMEN · DRY WHEAT BRICK" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="stack-multiply"
              cutoutSrc="media/ep15/noodle_brick_cutout.png"
              stackCount={4}
              multiplierBadge="380 KCAL"
              x={180}
              y={240}
              cutoutWidth={380}
            />
            <div style={{ position: "absolute", left: 820, top: 256 }}>
              <HeroMetricCard tag="CALORIC SURVIVAL FLOOR" sub="1+ year shelf life without refrigeration" accent="light" width={520}>
                380 KCAL
              </HeroMetricCard>
            </div>
            <SourceBadge tag="EDITORIAL DISCLAIMER" text="Forensic economic explanation only — never financial, legal, or investment advice" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={125}>
            <SafeKicker label="CHAPTER 02 ·REWIND TO 1942 WWII POW CAMPS" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                TO SEE WHY A CURRENCY DIES, ASK FIRST:
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 118, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.95, marginTop: 20 }}>
                WHY TOBACCO RULED
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Richard Radford&apos;s 1945 classic paper inside a German POW camp →
              </div>
            </div>
            <ForensicStamp
              topLabel="ECONOMICA (1945)"
              text="THE CIGARETTE MINT"
              subLabel="80 years of captive monetary history"
              x={1240}
              y={322}
              width={570}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
