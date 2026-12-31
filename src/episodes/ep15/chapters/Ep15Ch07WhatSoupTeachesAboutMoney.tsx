import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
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

const CH07 = getEp15Chapter("ch07");
const B1 = getBeat(CH07, "commodity_vs_fiat"); // 0..699 (699f)
const B2 = getBeat(CH07, "credit_and_deflation_risk"); // 699..1661 (962f)
const B3 = getBeat(CH07, "closing_takeaway"); // 1661..2490 (829f)

const S1 = sliceSubShots(B1, 145); // 5 shots: [140, 140, 140, 140, 139]
const S2 = sliceSubShots(B2, 145); // 7 shots: [138, 138, 138, 137, 137, 137, 137]
const S3 = sliceSubShots(B3, 145); // 6 shots: [139, 138, 138, 138, 138, 138]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](140, broll_10_counting_twenties) + S1[3](140, broll_04_pot_noodles)
 * + S2[0](138, broll_01_steaming_ramen_plate) + S2[4](137, broll_11_dollar_fan)
 * + S3[0](139, broll_03_fresh_noodles) + S3[3](138, broll_13_hundred_bills_pile)
 * Total = 832f (33.4% of 2490f).
 */
export const brollDurationFrames = 832;

export const Ep15Ch07WhatSoupTeachesAboutMoney: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[5].startFrame + 8, src: "audio/sfx/sub_drop.wav", volume: 0.3, durationFrames: 22 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.22}
        silenceDips={[
          { startFrame: 683, endFrame: 699, fadeFrames: 5 },
          { startFrame: 1645, endFrame: 1661, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: commodity_vs_fiat (0..699) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_10_counting_twenties.mp4"
            mode="fullbleed"
            kicker="CHAPTER 07 · FIAT PAPER TRUST vs. EDIBLE COMMODITY MONEY"
            markerNote="If banking froze tomorrow, you could not boil a $20 bill for dinner."
          />
          <ContrastPenTag text="Fiat dollars rely on state trust — ramen carries an edible survival floor!" left={88} bottom={124} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={701}>
            <SafeKicker label="INTRINSIC SURVIVAL FLOOR · 20-SOUP LOCKER RESERVE" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="20-SOUP LOCKER RESERVE"
              leftValue={7600}
              leftPrefix=""
              leftSuffix=" KCAL"
              leftDecimals={0}
              leftSub="20 packs × 380 calories — feeds you even if all trade halts"
              unitCount={40}
              unitShape="box"
              rightEyebrow="$20 PAPER BANKNOTE"
              rightStat="0 KCAL"
              rightSub="Pure fiat decree & social trust — zero edible intrinsic floor"
              rightCutoutSrc="media/ep15/crossed_fiat_note.svg"
              startFrame={-12}
              slamFrame={16}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <DarkLedgerGrid />
            <MotionHold seed={702}>
              <SafeKicker label="MONETARY CLASSIFICATION · PURE COMMODITY MONEY" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 100, top: 236, width: 1060 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)", marginBottom: 44 }}>
                  IF YARD TRADE FROZE TONIGHT, 20 SOUPS STILL DELIVER
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginBottom: 44 }}>
                  <RedPenWrap mode="circle" startFrame={10} padX={18} padY={12} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>7,600</span>
                  </RedPenWrap>{" "}
                  CALORIES
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: NBE_COLORS.paper }}>
                  Every monetary unit doubles as an emergency midnight meal!
                </div>
              </div>
              <ForensicStamp
                topLabel="INTRINSIC FLOOR"
                text="EDIBLE RESERVE"
                subLabel="Zero counterparty default risk"
                x={1260}
                y={320}
                width={550}
                startFrame={8}
                rotationDeg={-2.8}
              />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep15/broll/broll_04_pot_noodles.mp4"
          mode="fullbleed"
          kicker="THE DOUBLE-EDGED SWORD OF COMMODITY MONEY · MONETARY DRAIN"
        >
          <div style={{ position: "absolute", left: 88, top: 244, zIndex: 30 }}>
            <HeroMetricCard tag="NIGHTLY SUPPLY SHRINKAGE" sub="Hungry inmates boil their base money" accent="red" width={500}>
              EATEN DAILY
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Same deflation trap as Radford's 1944 smokers!" left={88} bottom={96} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={704}>
            <SafeKicker label="FIAT DOLLAR vs. PRISON RAMEN SPECIMEN" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="FIAT vs. SOUP STANDARD"
              subHeader="MONETARY ARCHITECTURE COMPARISON"
              items={[
                { label: "U.S. Dollar Intrinsic Floor", price: "0 KCAL" },
                { label: "1 Ramen Soup Intrinsic Floor", price: "380 KCAL" },
                { label: "U.S. Money Supply Elasticity", price: "FED PRINT" },
                { label: "Yard Money Supply Drain", price: "EATEN!" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-45}
              footer="CONSUMING BASE MONEY CREATES CHRONIC LIQUIDITY CRUNCHES"
              x={520}
              y={184}
              width={880}
              rotationDeg={-0.6}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: credit_and_deflation_risk (699..1661) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_01_steaming_ramen_plate.mp4"
            mode="fullbleed"
            kicker="INFORMAL INMATE 'STORES' · TWO-FOR-ONE SOUP CREDIT"
          />
          <ContrastPenTag text="Borrow 1 soup today → repay 2 soups on commissary day!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={711}>
            <SafeKicker label="INFORMAL YARD CREDIT MARKET · '2-FOR-1' STORES" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 236, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)", marginBottom: 44 }}>
                BORROW 1 SOUP MONDAY → REPAY 2 SOUPS FRIDAY
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginBottom: 44 }}>
                <RedPenWrap mode="circle" startFrame={10} padX={18} padY={12} color="#FFFFFF">
                  <span style={{ color: "#FFFFFF" }}>100%</span>
                </RedPenWrap>{" "}
                / WEEK
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: "#FFFFFF" }}>
                Credit markets and high-interest lending emerge even with zero dollars!
              </div>
            </div>
            <ForensicStamp
              topLabel="YARD BANKING"
              text="2-FOR-1 CREDIT"
              subLabel="Spontaneous soup lending"
              x={1260}
              y={320}
              width={550}
              startFrame={8}
              rotationDeg={-2.8}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={712}>
              <SafeKicker label="INFORMAL INMATE 'STORE' LOAN TICKET" tone="ink" left={88} top={112} />
              <ThermalReceipt
                header="CELLBLOCK 'STORE' I.O.U."
                subHeader="STANDARD 2-FOR-1 WEEKLY SOUP CREDIT"
                items={[
                  { label: "Principal Drawn Mid-Week", price: "1 SOUP" },
                  { label: "Due Next Commissary Day", price: "2 SOUPS" },
                  { label: "Net Weekly Interest Paid", price: "+1 SOUP" },
                  { label: "Effective Weekly Rate", price: "100%!" },
                ]}
                circleIndex={3}
                circleStartFrame={8}
                printStartFrame={-45}
                footer="LIQUIDITY SCARCITY BREEDS HIGH-INTEREST INFORMAL BANKING"
                x={520}
                y={184}
                width={880}
                rotationDeg={0.7}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={713}>
            <SafeKicker label="RECENT STATE COMMISSARY MARKUP CAPS (2024–2028)" tone="red" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="STATE COMMISSARY REFORM CAPS · THE APPEAL & STATE DOC POLICIES"
              filingMeta="MICHIGAN DOC & CALIFORNIA CDCR STATUTORY / POLICY CAPS"
              excerptLines={[
                {
                  text: "Michigan trimmed commissary food markups down to a 14 percent ceiling over wholesale cost.",
                  highlightPhrase: "14 percent ceiling over wholesale cost",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "California capped state prison canteen markups at 35 percent through 2028 to curb price spikes.",
                  highlightPhrase: "capped state prison canteen markups at 35 percent through 2028",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "Most U.S. state systems still allow uncapped vendor pricing tied to site-commission bids.",
                  highlightPhrase: "uncapped vendor pricing tied to site-commission bids",
                  highlightColor: "red",
                  highlightFrame: 20,
                },
              ]}
              marginNote="Capping canteen markups directly lowers the family tax on supplemental calories."
              x={210}
              y={210}
              width={1500}
              rotationDeg={0.3}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep15/broll/broll_11_dollar_fan.mp4"
          mode="fullbleed"
          kicker="REFORM BENCHMARK · MICHIGAN & CALIFORNIA CAPS"
        >
          <div style={{ position: "absolute", left: 88, top: 244, zIndex: 30 }}>
            <HeroMetricCard tag="MICHIGAN FOOD CAP" sub="California capped at 35% thru 2028" accent="ink" width={500}>
              14% MAX
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Compare 14% to Florida's 203% ramen markup!" left={88} bottom={96} fontSize={40} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={715}>
            <SafeKicker label="MARKUP CEILINGS vs. UNREGULATED FLORIDA RAMEN MARKUP" tone="red" left={88} top={112} />
            <MarkerChart
              title="Reform State Canteen Markup Caps vs. Florida Ramen Retail Markup"
              subtitle="MICHIGAN (14%) & CALIFORNIA (35% THRU 2028) vs. FLORIDA $1.06 OVER $0.35 RETAIL (+203%)"
              data={[
                { label: "Michigan Food Cap", value: 14, displayValue: "14%" },
                { label: "California Cap", value: 35, displayValue: "35%" },
                { label: "Missouri vs Target", value: 63, displayValue: "+63%" },
                { label: "Florida vs Target", value: 203, displayValue: "+203%", isRed: true },
              ]}
              x={140}
              y={192}
              width={1580}
              height={690}
              startFrame={-28}
            />
            <SourceBadge tag="THE APPEAL 2024" text="$1.06 Florida price vs. $0.35 Target retail baseline = +202.9% markup" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={716}>
            <SafeKicker label="THE UNIVERSAL LAW OF CURRENCY REGIMES" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                WHENEVER A SOCIETY&apos;S MONEY CHANGES, PAY ATTENTION
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 112, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.95, marginTop: 18 }}>
                MONEY MIRRORS SCARCITY
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Currency always reflects what people fear running out of most!
              </div>
            </div>
            <ForensicStamp
              topLabel="MONETARY AXIOM"
              text="SURVIVAL > ESCAPE"
              subLabel="1944 tobacco → 2018 ramen"
              x={1250}
              y={322}
              width={560}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: closing_takeaway (1661..2490) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_03_fresh_noodles.mp4"
            mode="fullbleed"
            kicker="FROM ESCAPE TOKEN TO 380-CALORIE SURVIVAL STANDARD"
          />
          <ContrastPenTag text="A 59¢ block of wheat dethroned a 100-year cigarette standard!" left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={721}>
            <SafeKicker label="THE COMPLETE EPISODE 15 FORENSIC RECEIPT" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="EPISODE 15 AUDIT SUMMARY"
              subHeader="WHY 59¢ RAMEN BECAME CAPTIVE MONEY"
              items={[
                { label: "Dining Tray Cut ($2.00 → $1.25)", price: "-37.5%" },
                { label: "2-Soup Sweatshirt Multiplier", price: "9.2X" },
                { label: "Work Hours @ 14¢/hr (1 Soup)", price: "4.2 HRS" },
                { label: "Florida Canteen Sticker / Cut", price: "$1.06" },
              ]}
              circleIndex={1}
              circleStartFrame={8}
              printStartFrame={-45}
              footer="SOURCES: GIBSON-LIGHT (2018) · RADFORD (1945) · THE APPEAL · PPI · ACLU"
              x={520}
              y={184}
              width={880}
              rotationDeg={-0.6}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={722}>
              <SafeKicker label="THE 59-CENT MONETARY SPECIMEN" tone="ink" left={88} top={112} />
              <CutoutStage
                mode="peel-reveal"
                cutoutSrc="media/ep15/ramen_pack_cutout.png"
                hiddenCutoutSrc="media/ep15/noodle_brick_cutout.png"
                revealFrame={14}
                x={200}
                y={235}
                cutoutWidth={470}
              />
              <div style={{ position: "absolute", left: 820, top: 256 }}>
                <HeroMetricCard tag="YARD PURCHASING JUMP" sub="$1.18 in soup buys $10.81 sweatshirt" accent="red" width={520}>
                  9.2× POWER
                </HeroMetricCard>
              </div>
              <SourceBadge tag="FORENSIC ECONOMICS" text="Educational institutional analysis only — never financial or investment advice" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep15/broll/broll_13_hundred_bills_pile.mp4"
          mode="fullbleed"
          kicker="COMING NEXT ON NOT BORING ECONOMICS · EPISODE 16"
        >
          <div style={{ position: "absolute", left: 88, top: 244, zIndex: 30 }}>
            <HeroMetricCard tag="SPATIAL GAME THEORY" sub="CVS vs Walgreens · Home Depot vs Lowe's" accent="ink" width={500}>
              RIVAL CORNERS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Next episode: Why CVS opens directly across from Walgreens!" left={88} bottom={96} fontSize={40} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={724}>
            <SafeKicker label="EPISODE 16 PREVIEW · EVERYDAY GAME THEORY" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                STEP BACK OUTSIDE TO ANY AMERICAN INTERSECTION
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 112, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.95, marginTop: 18 }}>
                CVS ACROSS WALGREENS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Why splitting up loses customers — and clustering captures the middle!
              </div>
            </div>
            <ForensicStamp
              topLabel="UP NEXT"
              text="HOTELLING'S LAW"
              subLabel="Spatial competition with receipts"
              x={1250}
              y={322}
              width={560}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={725}>
            <SafeKicker label="NOT BORING ECONOMICS · ECONOMICS WITH RECEIPTS" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                PRIMARY ARCHIVES · ZERO FLUFF · ZERO FINANCIAL ADVICE
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.95, marginTop: 18 }}>
                <RedPenWrap mode="underline" startFrame={8} padX={8} padY={12} color={NBE_COLORS.red}>
                  <span>SUBSCRIBE FOR EP16</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 28 }}>
                Subscribe if you like your economics backed by primary receipts.
              </div>
            </div>
            <ForensicStamp
              topLabel="CASE CLOSED"
              text="59¢ NEW DOLLAR"
              subLabel="All sources linked in description"
              x={1250}
              y={322}
              width={560}
              startFrame={6}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
