import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DoctrineAuditDossier } from "../../../components/nbe/DoctrineAuditDossier";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { DualPriceStickerTicker } from "../../../components/nbe/DualPriceStickerTicker";
import {
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep13Ui";
import { buildBeatSfx, getBeat, getEp13Chapter, sliceSubShots } from "./chapterHelpers";

const CH04 = getEp13Chapter("ch04");
const B1 = getBeat(CH04, "split_money_jobs");
const B2 = getBeat(CH04, "dual_price_bet");
const B3 = getBeat(CH04, "clock_sync");

const S1 = sliceSubShots(B1, 145); // [125, 125, 124, 124, 124]
const S2 = sliceSubShots(B2, 145); // [136, 135, 135, 135, 135, 135, 135, 135, 135]
const S3 = sliceSubShots(B3, 145); // [129, 129, 129, 129, 128, 128, 128]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](125) + S1[3](124) = 249
 * B2: S2[0](136) + S2[4](135) + S2[7](135) = 406
 * B3: S3[0](129) + S3[4](128) = 257
 * Total = 912f (33.3% of 2738f).
 */
export const brollDurationFrames = 912;

export const Ep13Ch04TheVirtualCurrency: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 22, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.32, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 600, endFrame: 618, fadeFrames: 5 },
          { startFrame: 1815, endFrame: 1833, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: split_money_jobs (0..622) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_06_banknote_fan.mp4"
            mode="fullbleed"
            kicker="LAW 8,880 · RIPPING MONEY'S TWO JOBS APART"
            markerNote="Every normal currency is both a ruler AND physical cash."
          />
          <ContrastPenTag text="Job #1: Unit of Account · Job #2: Paper Payment!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames + S1[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={412}>
              <DoctrineAuditDossier
                dossierTag="THEORY VS. STATUTE · 1984 LARIDA PAPER × 1994 LAW 8,880"
                treatiseRef="ARIDA & LARA RESENDE · 1984"
                treatiseBadge="1984"
                treatiseTitle="THE LARIDA PROPOSAL"
                quoteLead="When inflation becomes purely inertial, decouple the "
                quoteEmphasis="unit of account from physical bills"
                quoteTail=" so contracts coordinate on a clean ruler before a single new note is printed."
                treatiseNote="Drafted 10 years earlier — finally executed under Cardoso in 1994."
                bridgeLabel="ENACTED"
                filingRef="BRAZIL LAW 8,880 · MAR 1994"
                filingBadge="URV"
                filingTitle="UNIDADE REAL DE VALOR"
                filingRows={[
                  { label: "Paper Bills Issued", value: "0 BILLS", tone: "red", highlight: true },
                  { label: "Coins Minted", value: "0 COINS", tone: "red" },
                  { label: "Daily Parity Anchor", value: "~1:1 USD", tone: "ink", highlight: true },
                  { label: "Transition Window", value: "122 DAYS", tone: "muted" },
                ]}
                bottomMetricLabel="PRICE FREEZES USED"
                bottomMetricValue="ZERO"
                verdictLabel="SPLIT THE JOBS"
                verdictTone="red"
                footerCaption="Paper Cruzeiros stayed at checkout — while the virtual URV took over every price tag."
                startFrame={-12}
                stampFrame={16}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_09_clock_gears.mp4"
          mode="split"
          side="right"
          kicker="TWO SEPARATE CLOCKS · ONE ECONOMY"
          markerNote="Fast-spinning Cruzeiros vs rock-steady virtual URV."
        >
          <SafeKicker label="THE RADICAL DECOUPLING" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="LAUNCHED MAR 1, 1994" sub="Virtual ruler · Zero ATM cash" accent="ink" width={500}>
              1.00 URV
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Let the dying paper absorb 100% of inflation!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={415}>
            <SafeKicker label="PEELING BACK THE OLD BILLS · ZERO PHYSICAL URV" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="peel-reveal"
              cutoutSrc="media/ep13/price_gun_cutout.png"
              hiddenCutoutSrc="media/ep13/empty_cash_till_cutout.png"
              cutoutWidth={520}
              revealFrame={20}
              startFrame={0}
            />
            <SourceBadge tag="LAW 8,880" text="Empty till underneath — zero paper bills, zero coins for 4 months" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: dual_price_bet (622..1838) — INNOVATION BET HERO ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_06_banknote_fan.mp4"
            mode="fullbleed"
            kicker="MARCH 1 – JUNE 30, 1994 · 122-DAY DAILY PARITY"
            markerNote="Banco Central published one official CR$/URV exchange rate every morning."
          />
          <ContrastPenTag text="Day 1: CR$ 647.50 → Day 122: CR$ 2,750.00!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={422}>
            <SafeKicker label="OFFICIAL BCB DAILY URV PARITY LEDGER (1994)" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="BCB DAILY URV PARITY"
              subHeader="OFFICIAL EXCHANGE TABLE · MAR–JUN 1994"
              items={[
                { label: "Mar 01, 1994 (Day 1)", price: "CR$ 647.50" },
                { label: "Apr 01, 1994 (Day 32)", price: "CR$ 931.05" },
                { label: "May 01, 1994 (Day 62)", price: "CR$ 1,323.92" },
                { label: "Jun 01, 1994 (Day 93)", price: "CR$ 1,920.00" },
                { label: "Jun 30, 1994 (Day 122)", price: "CR$ 2,750.00" },
              ]}
              circleIndex={4}
              circleStartFrame={18}
              footer="+324.7% JUMP IN CRUZEIROS — 0.0% CHANGE IN URV!"
              x={460}
              y={170}
              width={1000}
              rotationDeg={-0.7}
            />
            <SourceBadge tag="BANCO CENTRAL DO BRASIL" text="Anchored ~1:1 to USD across all 122 days" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* EP13 INNOVATION BET HERO: DualPriceStickerTicker (2 sub-shots = 270f clean showcase!) */}
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames + S2[3].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={423}>
              <SafeKicker label="THE DUAL-TAG MIRACLE · SUPERMARKET EXHIBIT" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 180, top: 196 }}>
                <DualPriceStickerTicker startFrame={-6} stampFrame={32} width={1560} />
              </div>
              <SourceBadge tag="LAW 8,880 · BCB" text="Real BCB parity: CR$ 647.50 → CR$ 2,750 vs fixed 1.00 URV" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_09_clock_gears.mp4"
          mode="split"
          side="left"
          kicker="WATCH THE TWO STICKERS DIVERGE"
          markerNote="One price spun wild every dawn; its neighbor never budged."
        >
          <SafeKicker label="122-DAY DIVERGENCE" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="CR$ JUMP IN 4 MONTHS" sub="While 1.00 URV moved 0.0%" accent="red" width={500}>
              +325%
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Chaos trapped inside dying paper bills!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      {/* Second focused hold on DualPriceStickerTicker mid-escalation to reinforce retention */}
      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames + S2[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={426}>
            <SafeKicker label="WHY SHOPPERS STOPPED PANICKING · PSYCHOLOGICAL ANCHOR" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 180, top: 196 }}>
              <DualPriceStickerTicker
                itemBadge="MONTHLY RENT · RIO APARTMENT"
                headline="PAY IN DYING PAPER · THINK IN CALM VIRTUAL URVs"
                stampLabel="VOLUNTARY SYNC"
                startFrame={-36}
                stampFrame={4}
                width={1560}
              />
            </div>
            <SourceBadge tag="GUSTAVO FRANCO" text="Princeton Essays in International Finance #217" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_09_clock_gears.mp4"
            mode="fullbleed"
            kicker="AT THE CHECKOUT REGISTER"
            markerNote="Multiply 1.00 URV × today's BCB parity → pay in Cruzeiros."
          />
          <ContrastPenTag text="Zero price controls — 100% voluntary adoption!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={429}>
            <SafeKicker label="THE SECRET WEAPON · NO FREEZE REQUIRED" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1040 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                STORES CHOSE DUAL TAGS ON THEIR OWN
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 126, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18, marginBottom: 34 }}>
                <RedPenWrap mode="circle" startFrame={8} padX={18} padY={12} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>0.0%</span>
                </RedPenWrap>{" "}
                URV DRIFT
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper }}>
                Now watch how wages and rents synced onto one clock!
              </div>
            </div>
            <ForensicStamp
              topLabel="NO CONTROLS"
              text="PURE GENIUS"
              subLabel="Zero empty shelves"
              x={1280}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: clock_sync (1838..2738) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_09_clock_gears.mp4"
            mode="fullbleed"
            kicker="WAGE CONVERSION FORMULA · AVOIDING THE +30% SPIKE"
            markerNote="Wages converted at their 4-month real average, not peak payday value."
          />
          <ContrastPenTag text="Earlier freezes blew up from +30% peak-wage jumps!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames + S3[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={432}>
              <SafeKicker label="HOW WAGES SYNCED WITHOUT BLOWING UP COSTS" tone="red" left={88} top={112} />
              <ThermalReceipt
                header="WAGE CONVERSION AUDIT"
                subHeader="LAW 8,880 · 4-MONTH REAL AVERAGE RULE"
                items={[
                  { label: "1986 Cruzado Error", price: "+30% PEAK WAGE!" },
                  { label: "1994 URV Formula", price: "4-MONTH AVERAGE" },
                  { label: "Rent / Tuition / Supply", price: "SYNCED TO URV" },
                  { label: "Staggered Reset Lag", price: "ELIMINATED!" },
                ]}
                circleIndex={1}
                circleStartFrame={18}
                footer="MILLIONS OF CONTRACTS ALIGNED ONTO ONE DAILY CLOCK"
                x={460}
                y={178}
                width={1000}
                rotationDeg={-0.8}
              />
              <SourceBadge tag="BCB REAL PLAN" text="Nov 1993–Feb 1994 real average prevented wage-push rebound" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={434}>
            <SafeKicker label="THE COORDINATION BREAKTHROUGH" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.86)" }}>
                150 MILLION BRAZILIANS · ONE SHARED RULER
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                INERTIA STARVED
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Dying bills absorbed every last drop of inflation panic!
              </div>
            </div>
            <ForensicStamp
              topLabel="JUNE 30, 1994"
              text="CLOCKS SYNCED"
              subLabel="Ready for Day 1"
              x={1280}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_06_banknote_fan.mp4"
          mode="split"
          side="right"
          kicker="NOW STEP INSIDE THE 3D ENGINE"
          markerNote="Watch how the dual clock drained inflation's fuel."
        >
          <SafeKicker label="CHAPTER 05 · 3D DIORAMA" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="DUAL-CLOCK MECHANIC" sub="CR$ chaos left · URV beam right" accent="ink" width={500}>
              2 TRACKS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Let's watch the whole machine run in 3D →" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames + S3[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={436}>
            <SafeKicker label="NEXT CHAPTER · INSIDE THE VIRTUAL ENGINE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 254, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                CR$ 648 → CR$ 2,750 VS FIXED 1.00 URV + $42.9B FX VAULT
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 18 }}>
                3D ENGINE AUDIT
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Two clocks, one vault, and 940 million fresh bills →
              </div>
            </div>
            <ForensicStamp
              topLabel="CHAPTER 05"
              text="THE 3D ENGINE"
              subLabel="Dual Clock + Vault Swap"
              x={1280}
              y={324}
              width={540}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
