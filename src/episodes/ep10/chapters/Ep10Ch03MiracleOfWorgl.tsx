import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerDonutChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { StampScripDecayCard } from "../components/StampScripDecayCard";
import {
  antiFreezeMotion,
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  SafeKicker,
  SourceBadge,
} from "../components/ep10Ui";
import { buildBeatSfx, getBeat, getEp10Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp10Chapter("ch03");
const B1 = getBeat(CH03, "worgl_crisis"); // 0..988
const B2 = getBeat(CH03, "stamp_scrip_card"); // 988..1844
const B3 = getBeat(CH03, "one_percent_rule"); // 1844..2738

const S1 = sliceSubShots(B1, 145); // [142, 141, 141, 141, 141, 141, 141]
const S2 = sliceSubShots(B2, 145); // [143, 143, 143, 143, 142, 142]
const S3 = sliceSubShots(B3, 145); // [128, 128, 128, 128, 128, 127, 127]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](142) + S1[2](141) + S1[5](141) = 424
 * B2: S2[0](143) + S2[3](143) = 286
 * B3: S3[0](128) + S3[3](128) + S3[6](127) = 383
 * Total = 1093f (39.9% of 2738f).
 */
export const brollDurationFrames = 1093;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep10Ch03MiracleOfWorgl: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 26 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 16, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 14, src: "audio/sfx/seismic_impact.wav", volume: 0.32, durationFrames: 20 },
    { frame: B3.startFrame + S3[4].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 954, endFrame: 972, fadeFrames: 5 },
          { startFrame: 1810, endFrame: 1828, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: worgl_crisis (0..988) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_05_austria_alpine.mp4"
          startFrom={10}
          mode="fullbleed"
          kicker="CHAPTER 03 · WÖRGL, AUSTRIA (SUMMER 1932)"
          markerNote="Population 4,216 — watching its entire livelihood collapse."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={302}>
            <SafeKicker label="1932 MUNICIPAL COLLAPSE LEDGER" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="WÖRGL TOWN HALL · 1932"
              subHeader="TYROL RAILWAY TOWN · POP. 4,216"
              items={[
                { label: "Cellulose Factory", price: "~400 -> 4" },
                { label: "Cement Plant Staff", price: "~50 -> 2" },
                { label: "Town Unemployed", price: "350–400" },
                { label: "Valley Unemployed", price: "1,500" },
                { label: "Municipal Debt", price: "1.3M S" },
                { label: "1931 Town Revenue", price: "55,111 S" },
              ]}
              circleIndex={4}
              circleStartFrame={14}
              printStartFrame={-20}
              footer="Debt = 23.6× annual municipal revenue"
              framesPerLine={1}
              x={100}
              y={190}
              width={740}
              rotationDeg={-1.1}
            />
            <div style={{ position: "absolute", left: 940, top: 240 }}>
              <HeroMetricCard tag="DEBT TO REVENUE RATIO" sub="1.3M Schillings owed vs 55,111 S income" accent="red" width={510}>
                23.6×
              </HeroMetricCard>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 32, maxWidth: 820 }}>
                Zero tax cash left to fix a single pothole.
              </div>
            </div>
            <SourceBadge tag="ARCHIVE DATA" text="Unterguggenberger Institute · 1931–1932 Wörgl Records" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_08_stone_paving.mp4"
          mode="split"
          side="left"
          kicker="FACTORIES NEAR ZERO"
          markerNote="400 cellulose workers cut down to 4 guards."
        >
          <SafeKicker label="PAYROLL COLLAPSE" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="CELLULOSE FACTORY" sub="400 workers -> 4 caretakers" accent="red" width={490}>
              -99%
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Cement plant fell 50 -> 2!" left={88} bottom={128} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={304}>
            <SafeKicker label="LOCAL FACTORY EMPLOYMENT COLLAPSE (1930 -> 1933)" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Wörgl's Two Anchor Plants Before vs. During the Depression"
              subtitle="Verified municipal archive headcount collapse inside Wörgl, Tyrol"
              data={[
                { label: "Cellulose (1930)", value: 400, displayValue: "~400" },
                { label: "Cellulose (1933)", value: 4, displayValue: "4", isRed: true },
                { label: "Cement (1930)", value: 50, displayValue: "~50" },
                { label: "Cement (1933)", value: 2, displayValue: "2", isRed: true },
              ]}
              x={88}
              y={215}
              width={1180}
              height={600}
              seed={304}
            />
            <div style={{ position: "absolute", left: 1320, top: 270 }}>
              <HeroMetricCard tag="VALLEY JOBLESS" sub="350–400 inside town · 1,500 valley" accent="ink" width={480}>
                1,500
              </HeroMetricCard>
            </div>
            <SourceBadge tag="EMPLOYMENT AUDIT" text="IJCCR Wörgl Archive · Cellulose & Cement Payrolls" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={305}>
            <SafeKicker label="TOWN HALL INSOLVENCY · 1931" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 265, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                MUNICIPAL DEBT VS. ANNUAL TAX INCOME
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 128, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 18 }}>
                <RedPenWrap mode="circle" startFrame={12} padX={16} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>1.3M S</span>
                </RedPenWrap>{" "}
                DEBT
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Against just 55,111 Schillings of 1931 municipal revenue.
              </div>
            </div>
            <ForensicStamp
              topLabel="JULY 1932"
              text="BROKE TOWN"
              subLabel="No bailout coming from Vienna"
              x={1290}
              y={330}
              width={520}
              startFrame={16}
              rotationDeg={-3}
            />
            <SourceBadge tag="TOWN BUDGET" text="Wörgl 1931 Fiscal Ledger (55,111 S revenue)" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_11_euro_cash.mp4"
          startFrom={10}
          mode="fullbleed"
          kicker="RAIFFEISEN SAVINGS BANK · 100% BACKING"
          markerNote="Mayor Unterguggenberger parked hard Schillings as collateral."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={307}>
            <SafeKicker label="JULY 8, 1932 · UNANIMOUS COUNCIL VOTE" tone="red" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="MUNICIPAL COUNCIL RESOLUTION · WÖRGL"
              filingMeta="JULY 8, 1932 · MAYOR MICHAEL UNTERGUGGENBERGER"
              excerptLines={[
                {
                  text: "Instead of spending the town's remaining Austrian Schillings once and watching them vanish out of the valley...",
                  highlightPhrase: "vanish out of the valley",
                  highlightColor: "red",
                  highlightFrame: 10,
                },
                {
                  text: "Council unanimously backed 32,000 Schillings of local Labor Certificates deposited 100% in the local Raiffeisen savings bank.",
                  highlightPhrase: "32,000 Schillings of local Labor Certificates",
                  highlightColor: "red",
                  highlightFrame: 24,
                },
              ]}
              marginNote="Launched July 31, 1932 — in 1, 5 & 10 Schilling notes!"
              x={88}
              y={235}
              width={1180}
              rotationDeg={-0.6}
              startFrame={0}
            />
            <div style={{ position: "absolute", left: 1320, top: 280 }}>
              <HeroMetricCard tag="COUNCIL VOTE" sub="Mayor Michael Unterguggenberger" accent="ink" width={490}>
                100% YES
              </HeroMetricCard>
            </div>
            <SourceBadge tag="PRIMARY RECORD" text="Wörgl Council Minutes · July 8, 1932" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: stamp_scrip_card (988..1844) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_12_small_bills_wallet.mp4"
          startFrom={10}
          mode="fullbleed"
          kicker="1, 5 & 10 SCHILLING CERTIFICATES"
          markerNote="32,000 S printed · ~12,000 S released · ~5.5k–8k active."
        />
      </Sequence>

      {/* SCOPED INNOVATION BET HERO #1: StampScripDecayCard (Mid-Stamping 6/12 Demo) */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={309}>
              <SafeKicker label="EXHIBIT A · WÖRGL LABOR CERTIFICATE (1932)" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 320, top: 215 }}>
                <StampScripDecayCard
                  issuer="MUNICIPALITY OF WÖRGL · ARBEITSWERTSCHEIN"
                  serialTag="SERIES 1932 · 1 / 5 / 10 SCHILLINGS"
                  denomination="100"
                  unitLabel="SCHILLINGS (ILLUSTRATIVE SCALE)"
                  monthlyDecayPct={1}
                  startFrame={4}
                  stampIntervalFrames={10}
                  maxStamps={12}
                  hoardNote="HOLD 12 MO: -12% LOST"
                  spendNote="SPEND TODAY: 0% FEE"
                  sourceLabel="RAIFFEISEN BANK BACKED · 1%/MO PARISH RELIEF STAMP"
                  width={1280}
                />
              </div>
              <SourceBadge tag="INNOVATION EXHIBIT" text="32,000 S Printed · 12-Month Perforated Stamp Grid" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={310}>
            <SafeKicker label="WHERE THE 32,000 PRINTED SCHILLINGS WENT" tone="ink" left={88} top={112} />
            <MarkerDonutChart
              title="Wörgl Labor Certificates: Printed vs. Actively Circulating"
              subtitle="Only ~5,500–8,000 S actively circulated (exact tally ~7,443 S) — ~4,000 S were kept as souvenirs!"
              slices={[
                { label: "Active Circulation (~7.4k S)", value: 7.4, displayValue: "~7.4k S", isRed: true },
                { label: "Kept as Souvenirs (~4.0k S)", value: 4.0, displayValue: "~4.0k S" },
                { label: "Held Unissued in Vault (~20.6k S)", value: 20.6, displayValue: "~20.6k S" },
              ]}
              centerLabel="~7.4k S"
              centerSub="ACTIVE POOL"
              x={88}
              y={210}
              width={1180}
              height={620}
              seed={310}
            />
            <div style={{ position: "absolute", left: 1320, top: 270 }}>
              <HeroMetricCard tag="SOUVENIR HOARD" sub="Collectors kept ~4,000 S bills!" accent="ink" width={480}>
                ~4,000 S
              </HeroMetricCard>
            </div>
            <SourceBadge tag="SUPPLY AUDIT" text="IJCCR Archive · 32k printed / ~12k released / ~5.5–8k active" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_01_cash_hands.mp4"
          startFrom={40}
          mode="split"
          side="right"
          kicker="TINY POOL · MASSIVE PUNCH"
          markerNote="Just 5,500 to 8,000 Schillings powered an entire Alpine town."
        >
          <SafeKicker label="ACTIVE CIRCULATION" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="ACTIVELY CIRCULATING" sub="Out of 32,000 S printed" accent="red" width={490}>
              5.5–8K S
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Velocity did the heavy lifting!" left={88} bottom={128} fontSize={38} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={312}>
            <SafeKicker label="ANATOMY OF THE 1932 STAMP NOTE" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep10/stamp_note_cutout.png"
              cutoutWidth={560}
              x={80}
              y={210}
              width={1060}
              height={630}
              callouts={[
                {
                  fromX: 735,
                  fromY: 165,
                  toX: 605,
                  toY: 245,
                  label: "1% Parish Relief Stamp",
                  noteX: 640,
                  noteY: 96,
                  startFrame: 8,
                },
                {
                  fromX: 720,
                  fromY: 485,
                  toX: 615,
                  toY: 385,
                  label: "12 Monthly Stamp Boxes",
                  noteX: 625,
                  noteY: 525,
                  startFrame: 16,
                },
              ]}
            />
            <div style={{ position: "absolute", left: 1240, top: 255 }}>
              <HeroMetricCard tag="REDEMPTION FEE" sub="Convert back to Austrian Schillings" accent="ink" width={520}>
                2% FEE
              </HeroMetricCard>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 38, fontWeight: 700, color: NBE_COLORS.red, marginTop: 26, maxWidth: 520 }}>
                Cheaper to spend locally than cash out!
              </div>
            </div>
            <SourceBadge tag="NOTE DESIGN" text="Right-margin stamp grid · 2% Schilling conversion fee" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={313}>
            <SafeKicker label="THE BUILT-IN CATCH · RIGHT MARGIN" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 265, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                12 STAMP BOXES PRINTED ON EVERY CERTIFICATE
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                <RedPenWrap mode="circle" startFrame={12} padX={16} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>-1%</span>
                </RedPenWrap>{" "}
                ON DAY 31
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Twelve percent a year — unless you buy the Parish Hall relief stamp.
              </div>
            </div>
            <SourceBadge tag="DEMURRAGE RULE" text="1%/mo adhesive stamp funded municipal poor relief" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: one_percent_rule (1844..2738) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_06_brass_clocks.mp4"
          startFrom={18}
          mode="fullbleed"
          kicker="COUNTDOWN TO MONTH-END"
          markerNote="Hold a bill on the 31st — and you buy the relief stamp."
        />
      </Sequence>

      {/* SCOPED INNOVATION BET HERO #2: StampScripDecayCard FULL 12/12 STAMP SLAM */}
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={315}>
              <SafeKicker label="FULL-YEAR PENALTY · IF YOU HOARD IT FOR 12 MONTHS" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 320, top: 215 }}>
                <StampScripDecayCard
                  issuer="WÖRGL STAMP SCRIP · 12-MONTH DECAY AUDIT"
                  serialTag="1% MONTHLY RELIEF STAMP = -12%/YR"
                  denomination="100"
                  unitLabel="SCHILLINGS"
                  monthlyDecayPct={1}
                  startFrame={-24}
                  stampIntervalFrames={4}
                  maxStamps={12}
                  hoardNote="HOARD 12 MO: 88 LEFT (-12%)"
                  spendNote="PASS IT ON: 9–10× VELOCITY"
                  sourceLabel="UNTERGUGGENBERGER ARCHIVE · PARISH HALL RELIEF STAMPS"
                  width={1280}
                />
              </div>
              <SourceBadge tag="FULL 12/12 STAMP AUDIT" text="Hoarders lose 12%/yr; spenders pay zero" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={316}>
            <SafeKicker label="THE BURNING MATCH PSYCHOLOGY" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/rubber_stamp_cutout.png"
              cutoutWidth={420}
              x={110}
              y={195}
              width={780}
              height={640}
              callouts={[
                {
                  fromX: 620,
                  fromY: 165,
                  toX: 470,
                  toY: 225,
                  label: "Parish Hall Stamp = 1%",
                  noteX: 520,
                  noteY: 105,
                  startFrame: 8,
                },
                {
                  fromX: 640,
                  fromY: 470,
                  toX: 485,
                  toY: 425,
                  label: "Cash-Out Fee = 2%",
                  noteX: 540,
                  noteY: 505,
                  startFrame: 16,
                },
              ]}
            />
            <div style={{ position: "absolute", left: 960, top: 235, width: 850, backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "32px 38px", boxShadow: "0 22px 44px rgba(17,17,17,0.16)" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                THE THREE CHOICES ON DAY 28
              </div>
              {[
                { k: "Option 1 · Hold past Day 31", v: "PAY 1% STAMP", red: true },
                { k: "Option 2 · Convert to Schillings", v: "PAY 2% FEE", red: true },
                { k: "Option 3 · Spend in Wörgl Today", v: "0% COST", red: false },
              ].map((r) => (
                <div
                  key={r.k}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    padding: "18px 0",
                    borderBottom: "1.5px dashed rgba(17,17,17,0.22)",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 23,
                    fontWeight: 800,
                    color: r.red ? NBE_COLORS.red : NBE_COLORS.ink,
                  }}
                >
                  <span>{r.k}</span>
                  <span>{r.v}</span>
                </div>
              ))}
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 40, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 20 }}>
                Every merchant &amp; worker chose Option 3 the same day!
              </div>
            </div>
            <SourceBadge tag="INCENTIVE DESIGN" text="Spending locally strictly dominated hoarding or cashing out" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_03_bakery_bread.mp4"
          startFrom={40}
          mode="fullbleed"
          kicker="SAME-DAY CIRCULATION"
          markerNote="Holding a bill on the 31st felt like holding a burning match."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
            <DarkLedgerGrid opacity={0.75} />
            <MotionHold seed={318}>
              <SafeKicker label="THE RESULT INSIDE ONE ALPINE VALLEY" tone="ink" left={88} top={112} />
              <div style={{ position: "absolute", left: 100, top: 270, width: 1120 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 800, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                  NOBODY WANTED TO BUY THAT STAMP
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                  PASSED THE SAME DAY
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 22 }}>
                  Open the 13.5-month audit — the velocity jump leaps off the page.
                </div>
              </div>
              <ForensicStamp
                topLabel="WÖRGL 1932"
                text="0% FEE"
                subLabel="When spent before Day 31"
                x={1300}
                y={330}
                width={510}
                startFrame={12}
                rotationDeg={-3}
              />
              <SourceBadge tag="NEXT CHAPTER" text="9–10× Velocity · >100,000 S Public Works" right={88} bottom={44} dark />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={319}>
            <SafeKicker label="WHERE THE STAMP REVENUE WENT" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 245, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 58, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.15 }}>
                Even when someone forgot to spend on Day 31, their 1% stamp funded municipal poor relief.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28 }}>
                Hoarders subsidized the unemployed — spenders kept 100%.
              </div>
            </div>
            <ForensicStamp
              topLabel="POOR RELIEF FUND"
              text="1% STAMP"
              subLabel="Paid in hard Schillings"
              x={1300}
              y={320}
              width={510}
              startFrame={14}
              rotationDeg={-3}
            />
            <SourceBadge tag="PARISH HALL LEDGER" text="Wörgl Relief Stamp Fund (1932–1933)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_01_cash_hands.mp4"
          startFrom={60}
          mode="fullbleed"
          kicker="NEXT · NINE TIMES FASTER — THEN BANNED"
          markerNote="Watch what ~7,400 Schillings built in 13.5 months."
        />
      </Sequence>
    </AbsoluteFill>
  );
};
