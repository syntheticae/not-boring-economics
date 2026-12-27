import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { SeigniorageFloorLedger } from "../components/SeigniorageFloorLedger";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep19Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp19Chapter, sliceSubShots } from "./chapterHelpers";

const CH07 = getEp19Chapter("ch07");
const B1 = getBeat(CH07, "currency_board_roadmap"); // 0..962 (962f)
const B2 = getBeat(CH07, "three_pillars_of_money"); // 962..1783 (821f)
const B3 = getBeat(CH07, "closing_ep20_tease"); // 1783..2470 (687f)

const S1 = sliceSubShots(B1, 125); // 8 shots: [121, 121, 120, 120, 120, 120, 120, 120]
const S2 = sliceSubShots(B2, 140); // 6 shots: [137, 137, 137, 137, 137, 136]
const S3 = sliceSubShots(B3, 140); // 5 shots: [138, 138, 137, 137, 137]

/**
 * 7 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](121, 06_ledger_desk) + S1[3](120, 16_cargo_port) + S1[6](120, 13_phone_texting_b)
 * + S2[0](137, 01_counting_cash) + S2[4](137, 17_pouring_tea)
 * + S3[0](138, 18_london_hub) + S3[3](137, 07_audit_notebook) = 910f (36.8% of 2470f).
 */
export const brollDurationFrames = 910;

export const Ep19Ch07WhatBacksMoney: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1[4].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[3].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        silenceDips={[{ startFrame: B2.startFrame - 16, endFrame: B2.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: currency_board_roadmap (0..962) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/06_ledger_desk.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · THE CENTRAL BANK & IMF PUZZLE"
          badgeText="6.7% INFLATION"
          badgeSub="July 2026 inflation climbed while CBS held zero rate levers."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="CBS MONETARY CONSTRAINTS (2026)"
            unitLabel="STATUS"
            bars={[
              { label: "Old Notes Counterfeit", value: 98, displayValue: "> 98%", isRed: true },
              { label: "Deposits in U.S. Dollars", value: 99, displayValue: "~100%" },
              { label: "July 2026 YoY Inflation", value: 67, displayValue: "6.7%" },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={10}
            durationFrames={98}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={711}>
            <SafeKicker label="WHY CBS CAN'T STEER INTEREST RATES" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Dollarized Wallets Leave{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Zero Rate Levers.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                When inflation hit 6.7% in July 2026, CBS couldn&apos;t cut rates or manage domestic liquidity!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <HeroMetricCard tag="JULY 2026 YOY INFLATION" sub="SNBS / IMF baseline reading" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>6.7%</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/rubber_stamp_cutout.png"
              tag="DOLLARIZATION TRAP"
              caption="With USD deposits & 98% fake notes, CBS has no domestic rate tool."
              right={88}
              bottom={112}
              width={480}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={712}>
            <SafeKicker label="IMF & NATIONAL ECONOMIC COUNCIL ROADMAP" tone="ink" />
            <ThermalReceipt
              header="CURRENCY-BOARD REFORM"
              subHeader="IMF & SOMALIA NEC ROADMAP"
              items={[
                { label: "STEP 1: RETIRE 98% FAKES", price: "SWAP OUT" },
                { label: "STEP 2: SECURE SMALL NOTES", price: "LOW DENOM" },
                { label: "STEP 3: CURRENCY BOARD", price: "100% BACKED" },
                { label: "STEP 4: COEXIST W/ MOBILE $", price: "HYBRID RAIL" },
              ]}
              circleIndex={2}
              circleStartFrame={10}
              printStartFrame={-45}
              x={88}
              y={204}
              width={760}
              rotationDeg={-1.2}
              footer="RESTORE SMALL CHANGE · BLOCK NEW FORGERS"
            />
            <CutoutSpecimenStrip
              src="media/ep19/shilling_note_cutout.png"
              tag="DESIGN GOAL"
              caption="Restore clean small change for low-income buyers beside mobile USD."
              right={88}
              bottom={150}
              width={500}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/16_cargo_port.mp4"
          mode="fullbleed"
          kicker="HARD-BACKED REINTRODUCTION PLAN"
          badgeText="CURRENCY BOARD"
          badgeSub="Secure low-denomination notes circulating beside mobile dollars."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/rubber_stamp_cutout.png"
            label="IMF ROADMAP"
            sublabel="No counterfeit restart!"
            position="bottom-right"
            startFrame={10}
            durationFrames={98}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S1[4]: BEAT 1 MIDPOINT — PnLStatement (2026 CBS & IMF Monetary Balance Sheet) */}
      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={714}>
              <SafeKicker label="2026 MONETARY BALANCE SHEET · CBS & IMF" tone="ink" />
              <PnLStatement
                filingTag="TRACK 2 · IMF & SOMALIA NEC AUDIT (2026)"
                title="Why Rebuilding a Currency Takes a Board"
                period="JULY 2026 BASELINE"
                rows={[
                  { label: "Legacy Cash Counterfeit Share", value: "> 98%", pct: "UNREDEEMABLE", highlightRed: true },
                  { label: "Commercial & Mobile Deposits", value: "~100% USD", pct: "DOLLARIZED" },
                  { label: "Headline Inflation (July 2026)", value: "6.7% YoY", pct: "NO RATE TOOL" },
                  { label: "Proposed Fix · Currency Board", value: "LOW DENOM", pct: "SMALL CHANGE", isTotal: true, highlightRed: true },
                ]}
                startFrame={-28}
                framesPerRow={6}
                circleRowIndex={3}
                circleStartFrame={10}
                x={88}
                y={212}
                width={1180}
                footnote="Source: IMF Somalia Staff Reports · National Economic Council · SNBS (July 2026)"
              />
              <CutoutSpecimenStrip
                src="media/ep19/keypad_phone_cutout.png"
                tag="COEXISTENCE"
                caption="Mobile USD stays for big payments; secure shillings handle small change."
                right={88}
                bottom={150}
                width={500}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={715}>
            <SafeKicker label="PROTECTING SMALL CHANGE WITHOUT RESTARTING PRESSES" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Security Features Beat $0.03 Forgers.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Keep low-value notes cheaper to earn honestly than to counterfeit!
              </div>
            </div>
            <ForensicStamp
              topLabel="IMF & NEC FRAMEWORK"
              text="CLEAN CHANGE"
              subLabel="CURRENCY BOARD + MOBILE USD"
              startFrame={6}
              x={1080}
              y={290}
              width={720}
              rotationDeg={-4}
              color={NBE_COLORS.ink}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/13_phone_texting_b.mp4"
          mode="fullbleed"
          kicker="HYBRID FUTURE · DIGITAL + SMALL CHANGE"
          badgeText="BOTH RAILS NEEDED"
          badgeSub="Mobile dollars handle volume; secure notes protect micro-buyers."
          brightness={1.12}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={760}
            y={300}
            width={400}
            height={280}
            label="HYBRID MONETARY SYSTEM"
            startFrame={10}
            durationFrames={98}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={717}>
            <SafeKicker label="NOW PUT ALL 35 YEARS ON ONE SCOREBOARD" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                State Law vs. Market Habit:{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Both Half-Right.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                Here&apos;s the exact 1991–2026 forensic scoreboard!
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/gavel_cutout.png"
              tag="CENTURY-OLD DEBATE"
              caption="Somalia tested Chartalism vs. Spontaneous Order in live markets."
              right={88}
              bottom={112}
              width={540}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: three_pillars_of_money (962..1783) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/01_counting_cash.mp4"
          mode="fullbleed"
          kicker="1991–2025 · WHAT WORKED WITHOUT A STATE"
          badgeText="HABIT + $0.03 FLOOR"
          badgeSub="Network inertia & print cost kept orphaned paper alive 34 years."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep19/shilling_note_cutout.png"
            label="34-YEAR SURVIVAL"
            sublabel="Zero sovereign power!"
            position="bottom-right"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={721}>
            <SafeKicker label="THE 100-YEAR MONETARY DEBATE · SETTLED" tone="ink" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/gavel_cutout.png"
              callouts={[
                { fromX: 480, fromY: 420, toX: 720, toY: 470, label: "1991–2025: Habit won", noteX: 90, noteY: 350, startFrame: 6 },
                { fromX: 1420, fromY: 430, toX: 1180, toY: 470, label: "2026: Upkeep needed", noteX: 1380, noteY: 350, startFrame: 12 },
              ]}
              x={700}
              y={280}
              cutoutWidth={520}
              startFrame={-10}
              stickerBorderPx={0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={722}>
            <SafeKicker label="WHAT A STATELESS SYSTEM CAN'T DO ALONE" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                No Custodian ={" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Three Blind Spots.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26, lineHeight: 1.08 }}>
                1. Retiring shredded paper · 2. Protecting tiny change · 3. Backstopping telecom servers!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <HeroMetricCard tag="CUSTODIAN FUNCTIONS" sub="Exposed in Aug 2019 & Apr 2026" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>3 GAPS</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/server_rack_cutout.png"
              tag="MISSING BACKSTOP"
              caption="Retiring shredded bills, micro-change & private telecom outages."
              right={88}
              bottom={112}
              width={480}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* S2[3]: BEAT 2 MIDPOINT — PaperTear onto Cream + SeigniorageFloorLedger (35-Year Verdict Reprise) */}
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={723}>
              <SafeKicker label="THE 35-YEAR FORENSIC SCOREBOARD (1991–2026)" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 184 }}>
                <SeigniorageFloorLedger
                  modelBadge="35-YEAR FINAL VERDICT"
                  headline="BOTH STATE LAW AND MARKET HABIT PROVED HALF-RIGHT OVER 35 YEARS"
                  rightStageTitle="STAGE 2 · SOMALIA'S FOUR MONETARY LESSONS (1991–2026)"
                  stampLabel="VERDICT LOGGED"
                  regimes={[
                    {
                      code: "01 · NETWORK INERTIA (1991–98)",
                      regime: "Public habit kept 1990 bills trading daily",
                      mechanism: "Zero tax law needed when everyone expects tomorrow's trade",
                      metricDisplay: "PROVEN",
                      statusBadge: "MARKET",
                    },
                    {
                      code: "02 · COMMODITY FLOOR (1996–2008)",
                      regime: "Crowd cap + $0.03 print cost halted forgers",
                      mechanism: "Fiat turned into cotton-paper commodity money at $0 margin",
                      metricDisplay: "$0.03 LOCK",
                      statusBadge: "FLOOR",
                    },
                    {
                      code: "03 · MOBILE LEAPFROG (2009–25)",
                      regime: "Keypad USD wallets reached 73% of adults",
                      mechanism: "155M transfers/mo ($2.7B) beat 15% traditional banks",
                      metricDisplay: "73% ADULTS",
                      statusBadge: "DIGITAL",
                    },
                    {
                      code: "04 · CUSTODIAN LIMIT (2019–26)",
                      regime: "Shredded notes & server blinks need upkeep",
                      mechanism: "Without clean reprints, micro-change vanished & staples jumped >2×",
                      metricDisplay: "UPKEEP GAP",
                      statusBadge: "LESSON",
                      isWinner: true,
                    },
                  ]}
                  startFrame={-28}
                  stampFrame={4}
                  width={1744}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/17_pouring_tea.mp4"
          mode="fullbleed"
          kicker="APRIL 2026 · THE REAL LESSON FOR EVERY ECONOMY"
          badgeText="UPKEEP MATTERS"
          badgeSub="Money needs habit, marginal discipline, AND physical maintenance."
          brightness={1.08}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={720}
            y={420}
            width={340}
            height={340}
            label="SMALL CHANGE PROTECTS THE POOR"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={725}>
            <SafeKicker label="THE THREE-PART EQUATION OF MONEY" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.04 }}>
                Not Magic Ink. Not Indestructible.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                A fragile coordination loop of public habit, production cost, and physical upkeep!
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep19/keypad_phone_cutout.png"
              tag="COORDINATED TRUST"
              caption="Every currency — paper or digital — rests on those three legs."
              right={88}
              bottom={112}
              width={540}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: closing_ep20_tease (1783..2470) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/18_london_hub.mp4"
          mode="fullbleed"
          kicker="THE UNIVERSAL MONETARY EQUATION"
          badgeText="3 FRAGILE LEGS"
          badgeSub="Public habit + marginal production cost + physical upkeep."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/rubber_stamp_cutout.png"
            label="CASE CLOSED"
            sublabel="Receipts verified!"
            position="bottom-right"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={731}>
            <SafeKicker label="THE THREE PILLARS OF EVERY CURRENCY" tone="ink" />
            <ThermalReceipt
              header="WHAT ACTUALLY BACKS MONEY?"
              subHeader="SOMALIA 1991–2026 FORENSIC TAKEAWAY"
              items={[
                { label: "PILLAR 1: PUBLIC HABIT", price: "INERTIA" },
                { label: "PILLAR 2: SUPPLY DISCIPLINE", price: "COST FLOOR" },
                { label: "PILLAR 3: CREDIBLE UPKEEP", price: "CUSTODIAN" },
                { label: "FINANCIAL ADVICE GIVEN", price: "ZERO" },
              ]}
              circleIndex={2}
              circleStartFrame={10}
              printStartFrame={-45}
              x={88}
              y={204}
              width={760}
              rotationDeg={-1.2}
              footer="NOT BORING ECONOMICS · EPISODE 19"
            />
            <CutoutSpecimenStrip
              src="media/ep19/cash_brick_cutout.png"
              tag="ALL SOURCES LINKED"
              caption="Luther, White, Mubarak, Symes, IMF, World Bank & The Guardian."
              right={88}
              bottom={150}
              width={500}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* S3[2]: BEAT 3 MIDPOINT — RedMarker Wipe onto Cream + MarkerSplitBar (3 Pillars Equal Weight) */}
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={732}>
              <SafeKicker label="THE COORDINATION LOOP BEHIND EVERY CURRENCY" tone="red" />
              <MarkerSplitBar
                title="What Actually Keeps Money Alive?"
                subtitle="THREE INTERLOCKING PILLARS PROVEN BY SOMALIA'S 35-YEAR EXPERIMENT"
                segments={[
                  { label: "Public Habit (Inertia)", value: 34, displayValue: "1. HABIT" },
                  { label: "Marginal Cost Floor", value: 33, displayValue: "2. COST FLOOR" },
                  { label: "Custodian Upkeep", value: 33, displayValue: "3. UPKEEP", isRed: true },
                ]}
                startFrame={-24}
                x={88}
                y={236}
                width={1744}
                height={380}
              />
              <ContrastPenTag
                text="Break any one leg — and even a 35-year currency unwinds!"
                left={88}
                bottom={152}
                fontSize={44}
                tone="ink"
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/07_audit_notebook.mp4"
          mode="fullbleed"
          kicker="NEXT EPISODE · BACK TO CORPORATE FORENSICS"
          badgeText="SEC FORM 10-K"
          badgeSub="Cracking open the hidden financial engine inside a weekly product."
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/rubber_stamp_cutout.png"
            label="EPISODE 20 NEXT"
            sublabel="Audited 10-K receipts!"
            position="bottom-right"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={734}>
            <SafeKicker label="NOT BORING ECONOMICS · SUBSCRIBE FOR RECEIPTS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 960 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Economics With{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Receipts.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                Next episode: cracking open a public company&apos;s SEC Form 10-K!
              </div>
            </div>
            <ForensicStamp
              topLabel="NEXT · CORPORATE FORENSICS"
              text="WITH RECEIPTS"
              subLabel="SUBSCRIBE · NEW AUDIT NEXT"
              startFrame={6}
              x={1040}
              y={260}
              width={760}
              rotationDeg={-4}
              color={NBE_COLORS.red}
            />
            <SourceBadge tag="CREDITS" text="All Primary Track 2 Sources Listed in Description" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
