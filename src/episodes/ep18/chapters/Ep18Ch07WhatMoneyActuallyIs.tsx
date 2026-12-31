import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { PositionalScarcityBoard } from "../components/PositionalScarcityBoard";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  DarkLedgerGrid,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep18Ui";
import { buildBeatSfx, getBeat, getEp18Chapter, sliceSubShots } from "./chapterHelpers";

const CH07 = getEp18Chapter("ch07");
const B1 = getBeat(CH07, "four_currencies_scoreboard"); // 0..1102 (1102f)
const B2 = getBeat(CH07, "money_is_a_priority_protocol"); // 1102..1933 (831f)
const B3 = getBeat(CH07, "closing_ep19_tease"); // 1933..2637 (704f)

const S1 = sliceSubShots(B1, 138); // 8 shots: [138,138,138,138,138,138,137,137]
const S2 = sliceSubShots(B2, 139); // 6 shots: [139,139,139,138,138,138]
const S3 = sliceSubShots(B3, 141); // 5 shots: [141,141,141,141,140]

/**
 * 7 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](138, broll_01_coast_aerial) + S1[4](138, broll_14_waterfront_apartments)
 * + S1[7](137, broll_11_ocean_waves_calm) + S2[0](139, broll_04_robot_arm)
 * + S2[3](138, broll_12_coastal_hourglass) + S3[0](141, broll_02_sandy_shore)
 * + S3[3](141, broll_18_coastal_cliffs) = 972f (36.9% of 2637f).
 */
export const brollDurationFrames = 972;

export const Ep18Ch07WhatMoneyActuallyIs: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.19}
        bgmUnderVoVol={0.1}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 1086, endFrame: 1102, fadeFrames: 5 },
          { startFrame: 1917, endFrame: 1933, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: four_currencies_scoreboard (0..1102) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_01_coast_aerial.mp4"
            mode="fullbleed"
            kicker="CHAPTER 07 · ALL FOUR POST-ABUNDANCE WORLDS ON ONE SCOREBOARD"
          />
          <div style={{ position: "absolute", right: 88, top: 238, zIndex: 32 }}>
            <HeroMetricCard tag="FINAL AUDIT" sub="Time vs. Luck vs. Rank vs. Commons Lease!" accent="ink" width={480}>
              4 WORLDS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Put every post-money proposal side-by-side on one forensic ledger!" left={88} bottom={118} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: 88, top: 132 }}>
              <PositionalScarcityBoard
                width={1744}
                startFrame={-20}
                stampFrame={6}
                stampLabel="WINNER: MODEL #4"
                headline="FOUR CURRENCIES TESTED ON 45,000 BEACHFRONT LOTS: ONLY RECYCLED LEASES PAY ALL 2,999 OTHERS"
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={77}>
            <SafeKicker label="WORLD 1 & WORLD 2 RECAP · BURNED DECADES vs. LOTTERY MISMATCH" tone="red" />
            <PnLStatement
              filingTag="TRACK 3  ·  FINAL VERDICT LEDGER"
              title="POST-MONEY RATIONING FAILURES (WORLDS 01–03)"
              period="WHY KILLING PRICE SIGNALS BACKFIRES"
              x={88}
              y={202}
              width={1090}
              rows={[
                { label: "World 01 · Public Waitlist (Stockholm Model)", value: "21.0 YRS BURNED" },
                { label: "World 02a · Locked Lottery (BLM Wave Model)", value: "SURFERS LOCKED OUT" },
                { label: "World 02b · Tradeable Lottery (Radford 1945)", value: "SHADOW $ IN <24H" },
                { label: "World 03 · Merit Committee (Soviet Dacha)", value: "CAPTURED", highlightRed: true },
              ]}
              circleRowIndex={3}
              circleStartFrame={8}
            />
            <div style={{ position: "absolute", right: 88, top: 260 }}>
              <HeroMetricCard tag="EXCLUDED FAMILIES" sub="Get $0 compensation in Worlds 1–3!" accent="red" width={470}>
                0 PAID BACK
              </HeroMetricCard>
            </div>
            <SourceBadge tag="EMPIRICAL RECORD" text="BOSTADSFÖRMEDLINGEN (2026) · ROTH (2015) · RADFORD (1945) · KORNAI (1980)" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={78}>
            <SafeKicker label="WORLD 4 · TWO SIMULTANEOUS WINS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 232, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 94, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96 }}>
                WIN #1: THE DECK GOES TO THE PERSON WHO LOVES THE WAVES MOST.
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 90, fontWeight: 700, color: NBE_COLORS.red, backgroundColor: "#FFFFFF", display: "inline-block", padding: "6px 22px", marginTop: 18 }}>
                WIN #2: ALL 2,999 OTHERS GET PAID DIRECTLY.
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 220 }}>
              <HeroMetricCard tag="RENT RECYCLED" sub="Equal dividend + Vickrey lease auction!" accent="red" width={470}>
                <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color="#FFFFFF">
                  <span>100% BACK</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep18/house_key_cutout.png"
              tag="COMMONS DIVIDEND"
              caption="2,999 non-winners paid directly every lease cycle"
              width={470}
            />
            <SourceBadge dark tag="PARETO + ENVY-FREE" text="GEORGE (1879) · VICKREY (1961) · VARIAN (1974)" left={88} bottom={64} />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_14_waterfront_apartments.mp4"
            mode="fullbleed"
            kicker="NO 21-YEAR WAITLIST · NO COMMITTEE FAVORS"
          />
          <div style={{ position: "absolute", right: 88, top: 242, zIndex: 32 }}>
            <HeroMetricCard tag="QUEUE WAIT TIME" sub="Move in immediately by trading luxury credits!" accent="light" width={480}>
              0.0 YRS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="You pay by giving up other scarce luxuries — never by burning your twenties!" left={88} bottom={118} fontSize={40} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={79}>
            <SafeKicker label="THE DOUBLE WIN ON ONE RECEIPT" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep18/beach_house_cutout.png"
              backgroundWord="RECYCLE"
              backgroundWordColor={NBE_COLORS.red}
              x={88}
              y={178}
              width={1060}
              height={738}
              cutoutWidth={400}
            />
            <div style={{ position: "absolute", right: 88, top: 262 }}>
              <HeroMetricCard tag="STEPPING ASIDE PAYS" sub="Every non-winner collects higher dividends!" accent="ink" width={480}>
                +DIVIDEND
              </HeroMetricCard>
            </div>
            <SourceBadge tag="COMMONS SYMMETRY" text="PRIVATE EFFORT IS UNTAXED · FIXED POSITIONAL SCARCITY IS SHARED" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <DeskCameraCanvas
          worldWidth={1920}
          worldHeight={1080}
          keyframes={[
            { frame: 0, fx: 945, fy: 540, zoom: 1.01 },
            { frame: S1[6].durationFrames - 8, fx: 975, fy: 540, zoom: 1.025 },
          ]}
        >
          <SafeKicker label="FOUR-CURRENCY HEAD-TO-HEAD AUDIT" tone="red" left={104} />
          <ThermalReceipt
            header="POST-ABUNDANCE SCORECARD"
            subHeader="MALIBU BEACH HOUSE TEST"
            items={[
              { label: "01 Queue (Time)", price: "21Y LOST" },
              { label: "02 Lottery (Luck)", price: "MISMATCH" },
              { label: "03 Board (Rank)", price: "INSIDERS" },
              { label: "04 Dividend Lease", price: "100% BACK" },
            ]}
            circleIndex={3}
            circleStartFrame={8}
            printStartFrame={-45}
            x={108}
            y={202}
            width={580}
            rotationDeg={-1.3}
          />
          <ForensicStamp
            topLabel="TRACK 3 · MECHANISM VERDICT"
            text="PRICES SURVIVE"
            subLabel="DECOUPLED FROM HUMAN WAGES"
            x={1240}
            y={324}
            width={520}
            startFrame={6}
            rotationDeg={-3.5}
          />
          <SourceBadge tag="CORE INSIGHT" text="KILLING PAYCHECKS DOES NOT KILL THE NEED FOR PRICE SIGNALS" left={108} bottom={66} />
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_11_ocean_waves_calm.mp4"
            mode="fullbleed"
            kicker="THIS FLIPS HOW MOST PEOPLE THINK ABOUT MONEY"
          />
          <div style={{ position: "absolute", right: 88, top: 242, zIndex: 32 }}>
            <HeroMetricCard tag="OLD MYTH" sub="Money = factory receipt & boss paycheck?" accent="red" width={480}>
              MYTH ≠ $
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Money was never just a factory receipt — here is what money actually is!" left={88} bottom={118} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: money_is_a_priority_protocol (1102..1933) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_04_robot_arm.mp4"
            mode="fullbleed"
            kicker="WHAT ROBOTS WIPE OUT vs. WHAT NEVER DISAPPEARS"
          />
          <div style={{ position: "absolute", right: 88, top: 240, zIndex: 32 }}>
            <HeroMetricCard tag="HUMAN DRUDGERY" sub="Repetitive factory toil drops toward zero!" accent="light" width={480}>
              WIPED OUT
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Robots can abolish drudgery — they cannot abolish rival human desires!" left={88} bottom={118} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <DarkLedgerGrid />
            <MotionHold seed={80}>
              <SafeKicker label="THE TRUE DEFINITION OF MONEY" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 236, width: 1120 }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.08 }}>
                  {"Money isn't a factory receipt. Money is a "}
                  <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                    <span>decentralized priority protocol</span>
                  </RedPenWrap>
                  {" whenever two humans want 1 scarce spot."}
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: "#FFFFFF", marginTop: 28 }}>
                  Without a price protocol, only lines, dice, or committees remain!
                </div>
              </div>
              <CutoutSpecimenStrip
                src="media/ep18/house_key_cutout.png"
                tag="PRIORITY PROTOCOL"
                caption="Decentralized preference signal without coercion"
                width={470}
              />
              <SourceBadge dark tag="PROTOCOL DEFINITION" text="INFORMATION SIGNAL FOR EXPRESSING PREFERENCE INTENSITY WITHOUT CENTRAL COERCION" left={88} bottom={64} />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={81}>
            <SafeKicker label="WHY PRICE SIGNALS MATTER MORE — NOT LESS — IN AN AI WORLD" tone="ink" />
            <MarkerSplitBar
              title="Where Scarcity Lives After Full Factory Automation"
              subtitle="SHARE OF HOUSEHOLD BIDDING BUDGET IN A $0-MARGINAL-COST ECONOMY"
              segments={[
                { label: "Manufactured Stuff", value: 8, displayValue: "~0% Cost" },
                { label: "Positional Space, Time & Originals", value: 92, displayValue: "~100% Priority", isRed: true },
              ]}
              x={88}
              y={210}
              width={1160}
              height={420}
              startFrame={-18}
            />
            <div style={{ position: "absolute", right: 88, top: 252 }}>
              <HeroMetricCard tag="FUTURE ECONOMY" sub="100% positional: land, live seats, originals!" accent="red" width={470}>
                POSITIONAL
              </HeroMetricCard>
            </div>
            <SourceBadge tag="HIRSCH PROJECTION" text="AS MATERIAL COST APPROACHES ZERO, THE ECONOMY CONVERGES ON POSITIONAL ALLOCATION" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_12_coastal_hourglass.mp4"
            mode="fullbleed"
            kicker="LIMITED COASTLINES · 24 HOURS IN A DAY · ONE FRONT ROW"
          />
          <div style={{ position: "absolute", right: 88, top: 240, zIndex: 32 }}>
            <HeroMetricCard tag="HOURS IN A DAY" sub="Physics locks time & space at 0% growth!" accent="ink" width={470}>
              24.0 HRS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Limited coastlines, 24 hours in a day, and one front row at tip-off!" left={88} bottom={118} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.78} />
          <MotionHold seed={82}>
            <SafeKicker label="THE ONE QUESTION FOR EVERY UTOPIA PITCH" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 238, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96 }}>
                {"\"WHO GETS THE BEACH HOUSE — AND WHO PAYS THE WAIT?\""}
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.ink, backgroundColor: "#FFFFFF", display: "inline-block", padding: "8px 22px", marginTop: 28 }}>
                Ask that whenever anyone promises the death of money!
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep18/queue_dispenser_cutout.png"
              tag="THE MALIBU TEST"
              caption="Time queue vs. lottery vs. rank vs. commons lease"
              width={470}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={83}>
            <SafeKicker label="EPISODE 18 TAKEAWAY · FORENSIC RECEIPT LOCKED" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep18/house_key_cutout.png"
              backgroundWord="PRIORITY"
              backgroundWordColor={NBE_COLORS.ink}
              x={88}
              y={180}
              width={1060}
              height={732}
              cutoutWidth={480}
            />
            <div style={{ position: "absolute", right: 88, top: 258 }}>
              <HeroMetricCard tag="MONEY'S REAL JOB" sub="Fair priority without queues or Politburos!" accent="light" width={480}>
                PROTOCOL
              </HeroMetricCard>
            </div>
            <SourceBadge tag="PRIMARY SOURCES" text="ALL 11 ACADEMIC & STATISTICAL ARCHIVES LINKED IN DESCRIPTION" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: closing_ep19_tease (1933..2637) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_02_sandy_shore.mp4"
            mode="fullbleed"
            kicker="NEXT EPISODE · MONETARY HISTORY'S WILDEST NATURAL EXPERIMENT"
          />
          <div style={{ position: "absolute", right: 88, top: 242, zIndex: 32 }}>
            <HeroMetricCard tag="YEAR OF COLLAPSE" sub="Central bank & state vanished overnight!" accent="ink" width={470}>
              1991
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Next episode: what happened when a central bank vanished overnight in 1991?" left={88} bottom={118} fontSize={40} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={84}>
            <SafeKicker label="EPISODE 19 DOSSIER PREVIEW · ORPHAN FIAT CURRENCY" tone="red" />
            <ThermalReceipt
              header="EPISODE 19 ARCHIVE TEASE"
              subHeader="1991–2016 MONETARY PARADOX"
              items={[
                { label: "National Government", price: "COLLAPSED" },
                { label: "Central Bank Vaults", price: "DESTROYED" },
                { label: "Tax Collector Backing", price: "ZERO" },
                { label: "Orphan Paper Banknotes", price: "25 YRS" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-45}
              x={108}
              y={198}
              width={560}
              rotationDeg={-1.3}
            />
            <div style={{ position: "absolute", right: 88, top: 256 }}>
              <HeroMetricCard tag="ORPHAN NOTE LIFESPAN" sub="Paper bills traded with zero government!" accent="red" width={490}>
                <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color="#FFFFFF">
                  <span>25 YEARS</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="COMING NEXT" text="WHY ORPHAN PAPER MONEY KEPT WORKING FOR A QUARTER CENTURY" left={108} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <DarkLedgerGrid />
            <MotionHold seed={85}>
              <SafeKicker label="NOT BORING ECONOMICS · EPISODE 19 NEXT" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 238, width: 1050 }}>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96 }}>
                  NO STATE. NO CENTRAL BANK. YET PAPER NOTES CIRCULATED FOR 25 YEARS.
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                  Subscribe if you like your economics with primary-source receipts!
                </div>
              </div>
              <ThermalReceipt
                header="1991 CENTRAL BANK COLLAPSE"
                subHeader="EPISODE 19 FORENSIC PREVIEW"
                items={[
                  { label: "Central Bank & Treasury", price: "VANISHED" },
                  { label: "New Official Note Issue", price: "0 PRINTED" },
                  { label: "Tax-Enforcement Backing", price: "$0.00" },
                  { label: "Orphan Note Circulation", price: "25 YRS" },
                ]}
                circleIndex={3}
                circleStartFrame={6}
                printStartFrame={-45}
                x={1240}
                y={202}
                width={560}
                rotationDeg={1.4}
              />
              <SourceBadge dark tag="NEXT EPISODE" text="1991–2016 MONETARY NATURAL EXPERIMENT · SUBSCRIBE FOR RECEIPTS" left={88} bottom={64} />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_18_coastal_cliffs.mp4"
            mode="fullbleed"
            kicker="NOT BORING ECONOMICS · TRACK 3 MECHANISM FORENSICS"
          />
          <div style={{ position: "absolute", right: 88, top: 242, zIndex: 32 }}>
            <HeroMetricCard tag="SOURCES LINKED BELOW" sub="Hirsch · Barzel · Roth · George · Vickrey!" accent="light" width={480}>
              11 PAPERS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Subscribe if you like your economics with receipts!" left={88} bottom={118} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={86}>
            <div style={{ position: "absolute", left: 88, top: 132 }}>
              <PositionalScarcityBoard
                width={1744}
                startFrame={-40}
                stampFrame={-20}
                stampLabel="ECONOMICS W/ RECEIPTS"
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
