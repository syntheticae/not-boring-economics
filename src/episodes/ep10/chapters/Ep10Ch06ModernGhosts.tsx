import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { DoctrineAuditDossier } from "../../../components/nbe/DoctrineAuditDossier";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  antiFreezeMotion,
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  SafeKicker,
  SourceBadge,
} from "../components/ep10Ui";
import { buildBeatSfx, getBeat, getEp10Chapter, sliceSubShots } from "./chapterHelpers";

const CH06 = getEp10Chapter("ch06");
const B1 = getBeat(CH06, "chiemgauer_test"); // 0..1428
const B2 = getBeat(CH06, "negative_rates"); // 1428..2090
const B3 = getBeat(CH06, "digital_coupons"); // 2090..3189

const S1 = sliceSubShots(B1, 145); // [143×8, 142, 142]
const S2 = sliceSubShots(B2, 145); // [133, 133, 132, 132, 132]
const S3 = sliceSubShots(B3, 145); // [138, 138, 138, 137, 137, 137, 137, 137]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](143) + S1[3](143) + S1[6](143) + S1[8](142) = 571
 * B2: S2[0](133) + S2[3](132) = 265
 * B3: S3[0](138) + S3[3](137) + S3[6](137) = 412
 * Total = 1248f (39.1% of 3189f).
 */
export const brollDurationFrames = 1248;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep10Ch06ModernGhosts: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B1.startFrame + S1[4].startFrame + 20, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B3.startFrame + S3[4].startFrame + 16, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 1394, endFrame: 1412, fadeFrames: 5 },
          { startFrame: 2056, endFrame: 2074, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: chiemgauer_test (0..1428) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_11_euro_cash.mp4"
          startFrom={12}
          mode="fullbleed"
          kicker="CHAPTER 06 · THREE REAL MODERN TESTS"
          markerNote="Expiring money never vanished in 1933 — modern data settles it."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={602}>
              <SafeKicker label="TEST #1 OF 3 · CHIEMGAUER (BAVARIA, 2003–PRESENT)" tone="ink" left={88} top={112} />
              <ThermalReceipt
                header="CHIEMGAUER REGIOMONEY"
                subHeader="BAVARIA, GERMANY · PEGGED 1:1 TO EURO"
                items={[
                  { label: "Active Since", price: "2003" },
                  { label: "Grace Window", price: "90 DAYS" },
                  { label: "Annual Demurrage", price: "6.0% / YR" },
                  { label: "Digital Decay Rate", price: "0.016%/DAY" },
                  { label: "Circulation Speed", price: "2.5–3× EUR" },
                  { label: "Annual Turnover", price: "~€7 MILLION" },
                ]}
                circleIndex={2}
                circleStartFrame={14}
                printStartFrame={-20}
                footer="3% stamp every 6 months (since 2021)"
                framesPerLine={1}
                x={100}
                y={190}
                width={740}
                rotationDeg={-1.1}
              />
              <div style={{ position: "absolute", left: 940, top: 245 }}>
                <HeroMetricCard tag="CHIEMGAUER VELOCITY" sub="Circulates 2.5–3× faster than Euro" accent="red" width={510}>
                  2.5–3×
                </HeroMetricCard>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 40, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 28, maxWidth: 820 }}>
                  Real living proof just across the Austrian border!
                </div>
              </div>
              <SourceBadge tag="TEST #1 · BAVARIA" text="IJCCR Chiemgauer Audit · Pegged 1:1 to Euro since 2003" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={603}>
            <SafeKicker label="CHIEMGAUER VELOCITY VS. EURO" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Measured Circulation Velocity: Euro vs. Bavaria's Chiemgauer"
              subtitle="6%/yr demurrage (3%/6mo or 0.016%/day digital) boosts local velocity 2.5–3×"
              data={[
                { label: "Standard Euro", value: 1.0, displayValue: "1.0×" },
                { label: "Chiemgauer (6%/yr)", value: 2.75, displayValue: "2.5–3×", isRed: true },
              ]}
              x={88}
              y={215}
              width={1180}
              height={600}
              seed={603}
            />
            <div style={{ position: "absolute", left: 1320, top: 270 }}>
              <HeroMetricCard tag="ANNUAL TURNOVER" sub="Across regional Bavarian shops" accent="ink" width={480}>
                ~€7M/YR
              </HeroMetricCard>
            </div>
            <SourceBadge tag="EMPIRICAL SPEED" text="Chiemgauer Association & IJCCR Regional Currency Data" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_05_austria_alpine.mp4"
          startFrom={18}
          mode="split"
          side="left"
          kicker="JUST ACROSS THE BORDER"
          markerNote="Runs smoothly as an opt-in local voucher — tiny at macro scale."
        >
          <SafeKicker label="THE BUNDESBANK REALITY CHECK" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="SHARE OF BAVARIAN GDP" sub="Deutsche Bundesbank study (2014)" accent="red" width={490}>
              &lt;0.002%
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Opt-in niche — not the whole Euro!" left={88} bottom={128} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      {/* Promoted EP09 Component: DoctrineAuditDossier adapted for Gesell vs Bundesbank! */}
      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={605}>
            <SafeKicker label="THEORY VS. CENTRAL BANK AUDIT" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 190, right: 88 }}>
              <DoctrineAuditDossier
                dossierTag="THEORY VS. REALITY · GESELL (1916) × DEUTSCHE BUNDESBANK (2014)"
                treatiseRef="GESELL · FREIGELD (1916)"
                treatiseBadge="1916"
                treatiseTitle="UNIVERSAL DEMURRAGE"
                quoteLead="Put a shrinking stamp on all currency and "
                quoteEmphasis="velocity climbs permanently"
                quoteTail=" while hoarding vanishes from the economy."
                treatiseNote="Works inside voluntary regional clubs like Bavaria's Chiemgauer (~€7M/yr)."
                bridgeLabel="SCALE AUDIT"
                filingRef="BUNDESBANK · RÖSL (2014)"
                filingBadge="2014"
                filingTitle="GERMAN REALITY CHECK"
                filingRows={[
                  { label: "Chiemgauer Share of Bavarian GDP", value: "<0.002%", tone: "red", highlight: true },
                  { label: "Universal Euro Welfare Cost", value: "€130 / PERSON", tone: "red", highlight: true },
                  { label: "Economic Effect At Scale", value: "CASH TAX", tone: "ink" },
                  { label: "Voluntary Participation", value: "OPT-IN ONLY", tone: "muted" },
                ]}
                bottomMetricLabel="UNIVERSAL WELFARE COST"
                bottomMetricValue="€130/YR"
                verdictLabel="TINY NICHE"
                verdictTone="red"
                footerCaption="Deutsche Bundesbank (2014) citing Gerhard Rösl: universal demurrage acts like a permanent cash tax."
                startFrame={0}
                stampFrame={24}
              />
            </div>
            <SourceBadge tag="BUNDESBANK AUDIT" text="Deutsche Bundesbank (2014) & Gerhard Rösl (2006)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={606}>
            <SafeKicker label="GERHARD RÖSL · BUNDESBANK ESTIMATE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 265, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                IF FORCED UNIVERSALLY ONTO THE EURO
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                <RedPenWrap mode="circle" startFrame={12} padX={16} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>€130</span>
                </RedPenWrap>{" "}
                / PERSON / YR
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Deadweight welfare loss — acting like a permanent tax on cash holders.
              </div>
            </div>
            <SourceBadge tag="WELFARE COST" text="Deutsche Bundesbank — The Future of Community Currencies (2014)" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_09_bank_colonnade.mp4"
          startFrom={14}
          mode="fullbleed"
          kicker="TEST #2 OF 3 · CENTRAL BANK NEGATIVE RATES"
          markerNote="Europe & Switzerland ran digital demurrage for nearly a decade."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={608}>
            <SafeKicker label="WHY OPT-IN WORKS WHERE MANDATES BREAK" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 240, width: 1744, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44 }}>
              <div style={{ backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.ink}`, padding: "36px 40px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, letterSpacing: 1.8 }}>
                  VOLUNTARY CLUB (CHIEMGAUER)
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 14 }}>
                  You Only Load Spending Cash
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, color: NBE_COLORS.inkSoft, marginTop: 18, lineHeight: 1.45 }}>
                  Households keep long-term savings safe in Euros, while loading pocket money into Chiemgauer for local shops.
                </div>
              </div>
              <div style={{ backgroundColor: NBE_COLORS.ink, border: `4px solid ${NBE_COLORS.red}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "36px 40px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#F3D3CF", letterSpacing: 1.8 }}>
                  UNIVERSAL NATIONAL MANDATE
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 48, fontWeight: 800, color: "#FFFFFF", marginTop: 14 }}>
                  No Safe Cash Shelter Left
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, color: "rgba(255,255,255,0.88)", marginTop: 18, lineHeight: 1.45 }}>
                  Force demurrage onto every Euro and ordinary savers pay the €130/yr welfare cost — or bolt into non-cash assets.
                </div>
              </div>
            </div>
            <SourceBadge tag="SCALE LESSON" text="Opt-in local circulation ≠ universal national currency" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[8].startFrame} durationInFrames={S1[8].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_12_small_bills_wallet.mp4"
          startFrom={20}
          mode="fullbleed"
          kicker="NOW ENTER THE CENTRAL BANKS (2015–2022)"
          markerNote="ECB and Swiss National Bank actually tried negative interest rates."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[9].startFrame} durationInFrames={S1[9].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={610}>
            <SafeKicker label="DIGITAL DEMURRAGE ON BANK RESERVES" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 240, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 58, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.15 }}>
                Negative interest rates are literally Silvio Gesell&apos;s demurrage — digitized inside central-bank computers.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28 }}>
                Park reserves at the central bank? Pay a storage fee every year!
              </div>
            </div>
            <ForensicStamp
              topLabel="2015–2022"
              text="NIRP LIVE"
              subLabel="ECB & Swiss National Bank"
              x={1300}
              y={320}
              width={510}
              startFrame={14}
              rotationDeg={-3}
            />
            <SourceBadge tag="TEST #2 · NIRP" text="ECB Deposit Facility & SNB Sight Deposit Rates" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: negative_rates (1428..2090) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_09_bank_colonnade.mp4"
          startFrom={48}
          mode="fullbleed"
          kicker="ECB (-0.50%) · SWISS NATIONAL BANK (-0.75%)"
          markerNote="Commercial banks paid to park idle reserves — savers didn't."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={612}>
              <SafeKicker label="NEGATIVE POLICY RATES · DEPTH BELOW ZERO (2015–2022)" tone="red" left={88} top={112} />
              <MarkerChart
                title="Peak Annual Carrying Fee Charged on Commercial Bank Reserves"
                subtitle="ECB held -0.50% (2019–2022); Swiss National Bank held -0.75% (2015–2022)"
                data={[
                  { label: "Paper Banknotes", value: 0.05, displayValue: "0.00%" },
                  { label: "ECB (2019–2022)", value: 0.50, displayValue: "-0.50%" },
                  { label: "SNB (2015–2022)", value: 0.75, displayValue: "-0.75%", isRed: true },
                ]}
                x={88}
                y={215}
                width={1180}
                height={600}
                seed={612}
              />
              <div style={{ position: "absolute", left: 1320, top: 270 }}>
                <HeroMetricCard tag="SWISS NATIONAL BANK" sub="Held -0.75% for 7+ straight years" accent="red" width={480}>
                  -0.75%
                </HeroMetricCard>
              </div>
              <SourceBadge tag="OFFICIAL RATES" text="ECB Key Rates (ECBDFR) & SNB Monetary Policy Decisions" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={613}>
            <SafeKicker label="THE ZERO LOWER BOUND WALL" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="CENTRAL BANK NIRP LESSON · 2014–2022"
              filingMeta="WHY RETAIL BANKS REFUSED TO PASS NEGATIVE RATES TO SAVERS"
              excerptLines={[
                {
                  text: "Commercial banks paid -0.50% at the ECB and -0.75% at the Swiss National Bank on digital reserve balances.",
                  highlightPhrase: "-0.50% at the ECB and -0.75% at the Swiss National Bank",
                  highlightColor: "red",
                  highlightFrame: 10,
                },
                {
                  text: "Yet banks refused to charge ordinary savers negative rates — because 0% paper banknotes offered an immediate escape hatch.",
                  highlightPhrase: "0% paper banknotes offered an immediate escape hatch",
                  highlightColor: "red",
                  highlightFrame: 24,
                },
              ]}
              marginNote="Keynes's 1936 substitute critique proven live 80 years later!"
              x={88}
              y={235}
              width={1180}
              rotationDeg={-0.6}
              startFrame={0}
            />
            <ForensicStamp
              topLabel="PAPER ESCAPE HATCH"
              text="0% CASH"
              subLabel="Stopped retail negative rates"
              x={1330}
              y={330}
              width={490}
              startFrame={16}
              rotationDeg={-3}
            />
            <SourceBadge tag="ZERO LOWER BOUND" text="Paper cash at 0% prevented deep negative retail deposit rates" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_02_hundred_bills.mp4"
          startFrom={12}
          mode="split"
          side="right"
          kicker="WHY SAVERS DIDN'T PAY -0.75%"
          markerNote="Pull cash out of the ATM and earn 0% instead of negative."
        >
          <SafeKicker label="KEYNES PROVEN RIGHT" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="PAPER BILL FLOOR" sub="Immediate escape from negative bank rates" accent="ink" width={490}>
              0.00%
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="So what actually worked?" left={88} bottom={128} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={615}>
            <SafeKicker label="TEST #3 OF 3 · WHAT ACTUALLY WORKED" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 270, width: 1200 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 800, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                HANGZHOU, 2020 · &gt;1,000,000 USERS ANALYZED
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 128, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                EXPIRING VOUCHERS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 22 }}>
                Short-window use-it-or-lose-it coupons — without touching savings!
              </div>
            </div>
            <SourceBadge tag="U. CHICAGO × PEKING U." text="AEJ: Macroeconomics (2023) · NBER Working Paper w32376" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: digital_coupons (2090..3189) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_10_mobile_voucher.mp4"
          startFrom={8}
          mode="fullbleed"
          kicker="HANGZHOU DIGITAL CONSUMPTION COUPONS (2020)"
          markerNote="Short expiration window — spend at local merchants or lose it."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={617}>
              <SafeKicker label="EXTRA SPENDING TRIGGERED PER 1 UNIT OF SUBSIDY" tone="red" left={88} top={112} />
              <MarkerChart
                title="Expiring Digital Coupons vs. Non-Expiring Cash Stimulus"
                subtitle="Hangzhou (UChicago BFI / AEJ 2023), Multi-City NBER w32376, vs. U.S. CARES Cash (Coibion et al. 2020)"
                data={[
                  { label: "U.S. CARES Cash", value: 0.4, displayValue: "~0.4×" },
                  { label: "Multi-City NBER", value: 3.2, displayValue: "3.1–3.3×" },
                  { label: "Hangzhou Coupons", value: 4.6, displayValue: "3.4–5.8×", isRed: true },
                ]}
                x={88}
                y={215}
                width={1180}
                height={600}
                seed={617}
              />
              <div style={{ position: "absolute", left: 1320, top: 270 }}>
                <HeroMetricCard tag="HANGZHOU MULTIPLIER" sub="Per ¥1 expiring digital voucher" accent="red" width={480}>
                  ¥3.4–5.8
                </HeroMetricCard>
              </div>
              <SourceBadge tag="EMPIRICAL PROOF" text="Liu et al. (UChicago BFI / AEJ 2023) · >1M Users" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={618}>
            <SafeKicker label="REPLICATED ACROSS MULTIPLE CITIES" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="NBER WORKING PAPER w32376 & U. CHICAGO BFI (2023)"
              filingMeta="OVER 1,000,000 USERS · USE-IT-OR-LOSE-IT DIGITAL COUPONS"
              excerptLines={[
                {
                  text: "Every ¥1 of Hangzhou expiring digital voucher triggered ¥3.4 to ¥5.8 in immediate out-of-pocket extra spending.",
                  highlightPhrase: "¥3.4 to ¥5.8 in immediate out-of-pocket extra spending",
                  highlightColor: "red",
                  highlightFrame: 10,
                },
                {
                  text: "Multi-city replication in NBER Working Paper 32376 confirmed a 3.1× to 3.3× average spending multiplier per yuan.",
                  highlightPhrase: "3.1× to 3.3× average spending multiplier",
                  highlightColor: "red",
                  highlightFrame: 24,
                },
              ]}
              marginNote="Short clock + minimum spend unlocked household cash fast!"
              x={88}
              y={235}
              width={1180}
              rotationDeg={-0.6}
              startFrame={0}
            />
            <div style={{ position: "absolute", left: 1320, top: 275 }}>
              <HeroMetricCard tag="NBER w32376 REPLICATION" sub="Weighted multi-city multiplier" accent="ink" width={480}>
                3.1–3.3×
              </HeroMetricCard>
            </div>
            <SourceBadge tag="PEER-REVIEWED" text="AEJ: Macroeconomics (2023) · NBER Working Paper 32376" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_01_cash_hands.mp4"
          startFrom={50}
          mode="split"
          side="left"
          kicker="COMPARE WITH REGULAR CASH CHECKS"
          markerNote="U.S. CARES Act 2020 cash checks never expired."
        >
          <SafeKicker label="COIBION ET AL. (2020)" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="CARES CASH SAVED/DEBT" sub="Only ~40% went to immediate spend" accent="ink" width={490}>
              ~60%
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Huge contrast vs. expiring vouchers!" left={88} bottom={128} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={620}>
            <SafeKicker label="HEAD-TO-HEAD · EXPIRING COUPON VS. REGULAR CASH" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="HANGZHOU EXPIRING VOUCHER (PER ¥1)"
              leftValue={4.6}
              leftPrefix="¥"
              leftSuffix=" mid"
              leftDecimals={1}
              leftSub="¥3.4–¥5.8 extra spending across >1M users"
              unitCount={46}
              unitShape="box"
              rightEyebrow="U.S. CARES ACT CASH CHECK"
              rightStat="~40%"
              rightSub="Spent immediately (~60% saved or paid debt)"
              rightCutoutSrc="media/ep10/stamp_note_cutout.png"
              startFrame={0}
              slamFrame={18}
              x={88}
              y={220}
              width={1740}
              height={605}
            />
            <SourceBadge tag="EMPIRICAL COMPARISON" text="UChicago BFI (2023) vs. Coibion, Gorodnichenko & Weber (2020)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={621}>
            <SafeKicker label="WHERE U.S. CARES ACT CASH CHECKS WENT (2020)" tone="ink" left={88} top={112} />
            <MarkerSplitBar
              title="Non-Expiring Cash Transfers: Immediate Spending vs. Savings & Debt"
              subtitle="Coibion, Gorodnichenko & Weber (2020) survey of U.S. stimulus check recipients"
              segments={[
                { label: "Spent Immediately (~40%)", value: 40, displayValue: "~40%", isRed: true },
                { label: "Saved or Paid Off Debt (~60%)", value: 60, displayValue: "~60%" },
              ]}
              x={88}
              y={245}
              width={1220}
              height={460}
              seed={621}
            />
            <div style={{ position: "absolute", left: 1355, top: 270 }}>
              <HeroMetricCard tag="IMMEDIATE SPEND" sub="Non-expiring cash checks" accent="ink" width={460}>
                ~40%
              </HeroMetricCard>
            </div>
            <SourceBadge tag="CARES ACT DATA" text="Coibion, Gorodnichenko & Weber (2020)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_10_mobile_voucher.mp4"
          startFrom={44}
          mode="fullbleed"
          kicker="TARGETED EXPIRATION · INTACT SAVINGS"
          markerNote="Expiration dates worked because regular paychecks stayed durable."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={623}>
            <SafeKicker label="90 YEARS OF EVIDENCE · ONE CLOSING LEDGER" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 265, width: 1200 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                FINAL CHAPTER · THE TWO JOBS OF MONEY
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 126, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 18 }}>
                EXCHANGE VS.{" "}
                <RedPenWrap mode="underline" startFrame={12} padX={8} padY={12} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>STORAGE</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Why one currency struggles to supercharge both jobs at once.
              </div>
            </div>
            <SourceBadge tag="NEXT CHAPTER" text="Chapter 07 — The Two Jobs Money Can't Do at Once" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
