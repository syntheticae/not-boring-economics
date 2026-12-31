import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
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

const CH04 = getEp10Chapter("ch04");
const B1 = getBeat(CH04, "velocity_ledger"); // 0..726
const B2 = getBeat(CH04, "public_works_spread"); // 726..1565
const B3 = getBeat(CH04, "central_bank_ban"); // 1565..2649

const S1 = sliceSubShots(B1, 145); // [121, 121, 121, 121, 121, 121]
const S2 = sliceSubShots(B2, 145); // [140, 140, 140, 140, 140, 139]
const S3 = sliceSubShots(B3, 145); // [136, 136, 136, 136, 135, 135, 135, 135]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](121) + S1[3](121) = 242
 * B2: S2[0](140) + S2[2](140) + S2[5](139) = 419
 * B3: S3[0](136) + S3[3](136) + S3[6](135) = 407
 * Total = 1068f (40.3% of 2649f).
 */
export const brollDurationFrames = 1068;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep10Ch04NineTimesFaster: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[4].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 26 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[3].startFrame + 14, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[4].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B3.startFrame + S3[5].startFrame + 16, src: "audio/sfx/seismic_impact.wav", volume: 0.36, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 692, endFrame: 710, fadeFrames: 5 },
          { startFrame: 1532, endFrame: 1550, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: velocity_ledger (0..726) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_01_cash_hands.mp4"
          startFrom={12}
          mode="fullbleed"
          kicker="CHAPTER 04 · THE 13.5-MONTH AUDIT"
          markerNote="Open the ledgers — the velocity jump leaps off the page."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={402}>
              <SafeKicker label="CIRCULATION VELOCITY MULTIPLIER (1932–1933)" tone="red" left={88} top={112} />
              <MarkerChart
                title="Annual Circulation Speed: Standard Schilling vs. Wörgl Scrip"
                subtitle="Unterguggenberger Institute records: active pool changed hands 9× to 10× faster"
                data={[
                  { label: "Standard Schilling", value: 1.0, displayValue: "1.0×" },
                  { label: "Wörgl Stamp Scrip", value: 9.5, displayValue: "9–10×", isRed: true },
                ]}
                x={88}
                y={215}
                width={1180}
                height={600}
                seed={402}
              />
              <div style={{ position: "absolute", left: 1320, top: 270 }}>
                <HeroMetricCard tag="VELOCITY JUMP" sub="7–8k active Schillings in motion" accent="red" width={480}>
                  9–10×
                </HeroMetricCard>
              </div>
              <SourceBadge tag="VELOCITY AUDIT" text="Unterguggenberger Institute · Wörgl 1932–1933" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={403}>
            <SafeKicker label="ONE REVOLVING POOL · ZERO IDLE HANDS" tone="ink" left={88} top={112} />
            <MarkerFlowDiagram
              title="How ~7,400 Schillings Financed >100,000 Schillings of Work"
              subtitle="Every time a worker spent a note, it cycled back to town hall and funded the next paycheck"
              layout="loop"
              nodes={[
                { id: "t", label: "TOWN HALL", sub: "Pays road crews" },
                { id: "w", label: "WORKERS", sub: "Buy bread & tools" },
                { id: "m", label: "LOCAL SHOPS", sub: "Pay suppliers fast", isRed: true },
                { id: "x", label: "PRE-PAID TAXES", sub: "Beat Day-31 stamp", isRed: true },
              ]}
              edges={[
                { from: "t", to: "w", label: "WAGES" },
                { from: "w", to: "m", label: "SAME-DAY SPEND", isRed: true },
                { from: "m", to: "x", label: "TAX ARREARS", isRed: true },
                { from: "x", to: "t", label: "RE-SPENT" },
              ]}
              x={88}
              y={205}
              width={1740}
              height={640}
              seed={403}
            />
            <SourceBadge tag="CIRCULATION LOOP" text="Residents even pre-paid future local taxes to avoid the stamp" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_03_bakery_bread.mp4"
          startFrom={28}
          mode="split"
          side="left"
          kicker="PRE-PAYING TAXES EARLY"
          markerNote="Citizens actually lined up at town hall to pay taxes ahead of time."
        >
          <SafeKicker label="THE TAX SURPRISE" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="OVERDUE TAX ARREARS" sub="Cleared & even pre-paid early!" accent="ink" width={490}>
              CLEARED
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="First town with early tax lines!" left={88} bottom={128} fontSize={38} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={405}>
            <SafeKicker label="13.5-MONTH MUNICIPAL WORKS RECEIPT" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="WÖRGL PUBLIC WORKS LEDGER"
              subHeader="FINANCED BY ~7.4K ACTIVE SCHILLINGS"
              items={[
                { label: "Total Works Funded", price: ">100,000 S" },
                { label: "Rebuilt Streets", price: "7 (4 MI)" },
                { label: "Concrete Bridge", price: "BUILT" },
                { label: "Waterworks & Ski Jump", price: "UPGRADED" },
                { label: "Workers Back On Job", price: "~100 JOBS" },
              ]}
              circleIndex={0}
              circleStartFrame={14}
              printStartFrame={-20}
              footer="Bridge plaque: Built with Free Money (1933)"
              framesPerLine={1}
              x={100}
              y={195}
              width={740}
              rotationDeg={-1.1}
            />
            <div style={{ position: "absolute", left: 940, top: 250 }}>
              <HeroMetricCard tag="PUBLIC WORKS OUTPUT" sub="From ~7,400 S revolving pool" accent="red" width={510}>
                &gt;100K S
              </HeroMetricCard>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 40, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 28, maxWidth: 820 }}>
                7 paved streets, concrete bridge, waterworks &amp; ski jump.
              </div>
            </div>
            <SourceBadge tag="PUBLIC WORKS" text="Unterguggenberger Institute · 1932–1933 Works Inventory" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={406}>
            <SafeKicker label="THE VELOCITY LEVERAGE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 265, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                ~7,400 S ACTIVE POOL → &gt;100,000 S REAL OUTPUT
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                <RedPenWrap mode="circle" startFrame={12} padX={16} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>~100</span>
                </RedPenWrap>{" "}
                JOBS RESTORED
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Directly on municipal crews and across local valley suppliers.
              </div>
            </div>
            <SourceBadge tag="EMPLOYMENT IMPACT" text="Direct municipal payrolls + local trade spillover" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: public_works_spread (726..1565) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_07_road_paving.mp4"
          startFrom={12}
          mode="fullbleed"
          kicker="SEVEN REBUILT STREETS · FOUR MILES"
          markerNote="Real asphalt, real waterworks, real roofs — not paper wealth."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={408}>
              <SafeKicker label="THE GREAT DEPRESSION SCOREBOARD (1932–1933)" tone="red" left={88} top={112} />
              <ComparisonScaleBoard
                leftEyebrow="AUSTRIA NATIONAL UNEMPLOYMENT"
                leftValue={19}
                leftPrefix="+"
                leftSuffix="%"
                leftDecimals={0}
                leftSub="Surged higher under frozen regular Schillings"
                unitCount={38}
                unitShape="box"
                rightEyebrow="WÖRGL TOWN UNEMPLOYMENT"
                rightStat="-16%"
                rightSub="35 percentage-point divergence in 13.5 months"
                rightCutoutSrc="media/ep10/stamp_note_cutout.png"
                startFrame={0}
                slamFrame={18}
                x={88}
                y={220}
                width={1740}
                height={605}
              />
              <SourceBadge tag="DIVERGENCE PROOF" text="Wörgl -16% vs. Austria +19% (35pp spread)" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_08_stone_paving.mp4"
          startFrom={20}
          mode="split"
          side="right"
          kicker="IDLE HANDS BACK TO WORK"
          markerNote="Masons, carpenters, and road crews hired back inside weeks."
        >
          <SafeKicker label="35-POINT SPREAD" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="WÖRGL VS. AUSTRIA" sub="-16% local vs +19% national" accent="red" width={490}>
              35 PTS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Inside the exact same depression!" left={88} bottom={128} fontSize={38} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={410}>
            <SafeKicker label="DIVERGENCE LEDGER · JULY 1932 -> SEPT 1933" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 235, width: 1744, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44 }}>
              <div style={{ backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.red}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "36px 42px", boxShadow: "0 22px 44px rgba(17,17,17,0.16)" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8 }}>
                  WÖRGL · 1%/MO STAMP SCRIP
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 142, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.94, marginTop: 18 }}>
                  -16%
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, color: NBE_COLORS.ink, marginTop: 22, lineHeight: 1.45 }}>
                  9–10× circulation velocity unlocked idle labor without waiting for Vienna credit.
                </div>
              </div>
              <div style={{ backgroundColor: NBE_COLORS.ink, border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.muted}`, padding: "36px 42px", boxShadow: "0 22px 44px rgba(17,17,17,0.28)" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: "rgba(255,255,255,0.75)", letterSpacing: 1.8 }}>
                  AUSTRIA NATIONAL AVERAGE
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 142, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                  +19%
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, color: "rgba(255,255,255,0.88)", marginTop: 22, lineHeight: 1.45 }}>
                  Zero-decay Schillings stayed frozen in deflation while joblessness climbed higher.
                </div>
              </div>
            </div>
            <SourceBadge tag="PRIMARY COMPARISON" text="Unterguggenberger Institute · Fed. Reserve Bank of Cleveland (2008)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={411}>
            <SafeKicker label="THE TRANSATLANTIC SHOCKWAVE · 1933" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="IRVING FISHER · STAMP SCRIP (1933) & U.S. CONGRESS"
              filingMeta="BANKHEAD-PETTENGILL BILL · FEBRUARY 17, 1933"
              excerptLines={[
                {
                  text: "Yale economist Irving Fisher sent an investigator straight to Wörgl, published Stamp Scrip in 1933, and championed nationwide dated bills.",
                  highlightPhrase: "published Stamp Scrip in 1933",
                  highlightColor: "red",
                  highlightFrame: 10,
                },
                {
                  text: "The Bankhead-Pettengill Bill proposed issuing up to $1 billion in United States dated stamp scrip to jump-start Depression spending.",
                  highlightPhrase: "$1 billion in United States dated stamp scrip",
                  highlightColor: "red",
                  highlightFrame: 24,
                },
              ]}
              marginNote="170–200 Austrian towns + a $1B U.S. Senate bill!"
              x={88}
              y={235}
              width={1180}
              rotationDeg={-0.6}
              startFrame={0}
            />
            <div style={{ position: "absolute", left: 1320, top: 275 }}>
              <HeroMetricCard tag="U.S. BILL PROPOSAL" sub="Bankhead-Pettengill (Feb 1933)" accent="red" width={490}>
                $1.0B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="CONGRESSIONAL RECORD" text="Bankhead-Pettengill Bill (Feb 17, 1933) · Irving Fisher" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_05_austria_alpine.mp4"
          startFrom={45}
          mode="fullbleed"
          kicker="170 TO 200 AUSTRIAN TOWNS READY"
          markerNote="Mayors across Austria lined up to copy Wörgl's model."
        />
      </Sequence>

      {/* ==================== BEAT 3: central_bank_ban (1565..2649) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_09_bank_colonnade.mp4"
          startFrom={36}
          mode="fullbleed"
          kicker="BOTH WAVES HIT A BRICK WALL"
          markerNote="March 1933 in Washington · September 1933 in Vienna."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={414}>
            <SafeKicker label="THE TWO 1933 SHUTDOWNS" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 235, width: 1744, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44 }}>
              <div style={{ backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.ink}`, padding: "34px 40px", boxShadow: "0 20px 42px rgba(17,17,17,0.16)" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8 }}>
                  MARCH 1933 · UNITED STATES
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 14, lineHeight: 1.12 }}>
                  FDR Bars Local Scrip Issues
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, color: NBE_COLORS.inkSoft, marginTop: 18, lineHeight: 1.45 }}>
                  The $1B Bankhead-Pettengill dated-scrip bill never reached a floor vote; emergency banking orders halted private &amp; municipal scrip.
                </div>
              </div>
              <div style={{ backgroundColor: NBE_COLORS.ink, border: `4px solid ${NBE_COLORS.red}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "34px 40px", boxShadow: "0 20px 42px rgba(17,17,17,0.28)" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#F3D3CF", letterSpacing: 1.8 }}>
                  SEPTEMBER 15, 1933 · AUSTRIA
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 48, fontWeight: 800, color: "#FFFFFF", marginTop: 14, lineHeight: 1.12 }}>
                  Austrian National Bank Court Ban
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, color: "rgba(255,255,255,0.88)", marginTop: 18, lineHeight: 1.45 }}>
                  Enforced its statutory banknote monopoly through Austria&apos;s administrative courts, shutting Wörgl&apos;s certificates down permanently.
                </div>
              </div>
            </div>
            <SourceBadge tag="LEGAL SHUTDOWN" text="Federal Reserve Bank of Cleveland (2008) · OeNB 1933 Ruling" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={415}>
            <SafeKicker label="CENTRAL BANK MONOPOLY ENFORCED" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/gavel_cutout.png"
              cutoutWidth={480}
              x={100}
              y={195}
              width={860}
              height={640}
              callouts={[
                {
                  fromX: 660,
                  fromY: 165,
                  toX: 500,
                  toY: 225,
                  label: "Statutory Note Monopoly",
                  noteX: 540,
                  noteY: 105,
                  startFrame: 8,
                },
                {
                  fromX: 675,
                  fromY: 470,
                  toX: 520,
                  toY: 425,
                  label: "170+ Towns Blocked",
                  noteX: 560,
                  noteY: 505,
                  startFrame: 16,
                },
              ]}
            />
            <ForensicStamp
              topLabel="AUSTRIAN COURTS · 1933"
              text="BANNED SEPT 1933"
              subLabel="Wörgl scrip terminated"
              x={1060}
              y={325}
              width={740}
              startFrame={14}
              rotationDeg={-3}
            />
            <SourceBadge tag="MONETARY MONOPOLY" text="Oesterreichische Nationalbank v. Municipality of Wörgl" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_02_hundred_bills.mp4"
          startFrom={28}
          mode="fullbleed"
          kicker="ENDED ON A HIGH NOTE"
          markerNote="Which hid what happens if you scale expiring cash nationwide."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <DarkLedgerGrid />
            <MotionHold seed={417}>
              <SafeKicker label="THE HIDDEN SCALING TRAP" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 100, top: 265, width: 1180 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                  WHY WÖRGL DIDN&apos;T HIT THE WALL
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 126, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 18 }}>
                  TINY TOWN ≠{" "}
                  <RedPenWrap mode="underline" startFrame={12} padX={8} padY={12} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>WHOLE NATION</span>
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                  Wörgl had idle workers &amp; 0% inflation — what happens at full employment?
                </div>
              </div>
              <SourceBadge tag="SCALE STRESS-TEST" text="Moving from 1932 depression town to full-capacity economy" right={88} bottom={44} dark />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={418}>
            <SafeKicker label="TWO ECONOMIC TRAPS WAITING AT SCALE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 245, width: 1744, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44 }}>
              <div style={{ backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "36px 40px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8 }}>
                  TRAP #01 · FULL EMPLOYMENT CEILING
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 50, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 16 }}>
                  Hot-Potato Inflation
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, color: NBE_COLORS.inkSoft, marginTop: 18, lineHeight: 1.45 }}>
                  Once factories run at 100%, forcing V upward inside M × V = P × Q pushes straight into prices P.
                </div>
              </div>
              <div style={{ backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.ink}`, padding: "36px 40px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, letterSpacing: 1.8 }}>
                  TRAP #02 · KEYNES&apos;S 1936 CAVEAT
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 50, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 16 }}>
                  Day-29 Escape Hatch
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, color: NBE_COLORS.inkSoft, marginTop: 18, lineHeight: 1.45 }}>
                  Holders dump expiring bills into non-decaying gold, foreign currency, equities &amp; property.
                </div>
              </div>
            </div>
            <SourceBadge tag="NEXT · 3D MODEL" text="Inside the Velocity Machine (Bright Studio 3D)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_06_brass_clocks.mp4"
          startFrom={42}
          mode="fullbleed"
          kicker="NEXT · INSIDE THE VELOCITY MACHINE"
          markerNote="Let's put both economies side by side in Bright Studio 3D."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={420}>
            <SafeKicker label="CHAPTER 05 PREVIEW · 3D VELOCITY ENGINE" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 275, width: 1200 }}>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94 }}>
                DEPRESSION VS. BOOM
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Exact same 1%/mo rule — completely opposite physics.
              </div>
            </div>
            <SourceBadge tag="3D SIMULATION" text="M × V = P × Q under idle labor vs. full capacity" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
