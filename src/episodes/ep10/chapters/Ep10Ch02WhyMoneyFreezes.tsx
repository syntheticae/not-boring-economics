import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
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

const CH02 = getEp10Chapter("ch02");
const B1 = getBeat(CH02, "gesell_asymmetry"); // 0..679
const B2 = getBeat(CH02, "equation_exchange"); // 679..1521
const B3 = getBeat(CH02, "gesell_keynes"); // 1521..2606

const S1 = sliceSubShots(B1, 145); // [136, 136, 136, 136, 135]
const S2 = sliceSubShots(B2, 145); // [141, 141, 140, 140, 140, 140]
const S3 = sliceSubShots(B3, 145); // [136, 136, 136, 136, 136, 135, 135, 135]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](136) + S1[2](136) = 272
 * B2: S2[0](141) + S2[2](140) + S2[4](140) = 421
 * B3: S3[0](136) + S3[4](136) + S3[7](135) = 407
 * Total = 1100f (42.2% of 2606f).
 */
export const brollDurationFrames = 1100;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep10Ch02WhyMoneyFreezes: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B1.startFrame + S1[3].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[3].startFrame + 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B3.startFrame + S3[5].startFrame + 14, src: "audio/sfx/sfx_card_slap.wav", volume: 0.32, durationFrames: 18 },
  ]);

  // Continuous 3-station DeskCameraCanvas across S3[1] + S3[2] + S3[3] = 408f
  const deskStart = B3.startFrame + S3[1].startFrame;
  const deskDur = S3[1].durationFrames + S3[2].durationFrames + S3[3].durationFrames;

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 646, endFrame: 664, fadeFrames: 5 },
          { startFrame: 1488, endFrame: 1506, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: gesell_asymmetry (0..679) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_04_wheat_harvest.mp4"
          mode="fullbleed"
          kicker="CHAPTER 02 · SILVIO GESELL (1916)"
          markerNote="Wheat rots in the silo — nature taxes every real good."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={202}>
            <SafeKicker label="THE NATURAL ECONOMIC ORDER · BERN, 1916" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="SILVIO GESELL · THE NATURAL ECONOMIC ORDER (1916)"
              filingMeta="CARRYING-COST ASYMMETRY · REAL GOODS VS. PAPER CASH"
              excerptLines={[
                {
                  text: "A farmer's wheat rots in the silo. Fresh milk sours in days. Shoes go out of style, and idle machines rust.",
                  highlightPhrase: "wheat rots in the silo",
                  highlightColor: "red",
                  highlightFrame: 10,
                },
                {
                  text: "Every real physical good carries a storage and decay cost — wait too long to trade, and nature taxes you.",
                  highlightPhrase: "nature taxes you",
                  highlightColor: "red",
                  highlightFrame: 24,
                },
              ]}
              marginNote="Only ONE asset in the economy refuses to rot..."
              x={88}
              y={235}
              width={1020}
              rotationDeg={-0.8}
              startFrame={0}
            />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep10/hourglass_cutout.png"
              cutoutWidth={320}
              x={1160}
              y={185}
              width={660}
              height={680}
              callouts={[
                {
                  fromX: 470,
                  fromY: 165,
                  toX: 350,
                  toY: 190,
                  label: "Wheat & milk decay",
                  noteX: 430,
                  noteY: 112,
                  startFrame: 10,
                },
                {
                  fromX: 480,
                  fromY: 470,
                  toX: 355,
                  toY: 445,
                  label: "Storage cost climbs",
                  noteX: 430,
                  noteY: 505,
                  startFrame: 18,
                },
              ]}
            />
            <SourceBadge tag="1916 TREATISE" text="Silvio Gesell, Die natürliche Wirtschaftsordnung (Bern)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_03_bakery_bread.mp4"
          startFrom={18}
          mode="split"
          side="left"
          kicker="PERISHABLE REAL GOODS"
          markerNote="Hold bread too long and its value drops to zero."
        >
          <SafeKicker label="CARRYING COST REALITY" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="PHYSICAL GOODS" sub="Spoilage, rust, storage & fashion" accent="ink" width={490}>
              DECAYS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Sellers MUST move stock." left={88} bottom={128} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={204}>
              <SafeKicker label="THE ASYMMETRY ON THE TABLE" tone="red" left={88} top={112} />
              <ComparisonScaleBoard
                leftEyebrow="REAL GOODS (WHEAT · MILK · MACHINES)"
                leftValue={100}
                leftPrefix=""
                leftSuffix="% TAXED"
                leftDecimals={0}
                leftSub="Spoilage, storage & depreciation every day"
                unitCount={48}
                unitShape="box"
                rightEyebrow="PAPER CASH IN A VAULT"
                rightStat="0% ROT"
                rightSub="Zero physical decay — can wait forever"
                rightCutoutSrc="media/ep10/hourglass_cutout.png"
                startFrame={0}
                slamFrame={18}
                x={88}
                y={220}
                width={1740}
                height={605}
              />
              <SourceBadge tag="GESELL'S FLAW" text="Zero physical carrying cost gives cash a hoarding edge" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={205}>
            <SafeKicker label="THE ONE GIANT EXCEPTION" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 265, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                DEFLATIONARY CRASH · FALLING PRICES
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 126, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 18 }}>
                IDLE CASH EARNS{" "}
                <RedPenWrap mode="circle" startFrame={12} padX={16} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>FREE</span>
                </RedPenWrap>{" "}
                GAIN
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                When prices fall every month, hoarding bills beats buying today.
              </div>
            </div>
            <SourceBadge tag="DEFLATION TRAP" text="Zero storage cost + falling prices = hoarding freeze" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: equation_exchange (679..1521) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_02_hundred_bills.mp4"
          mode="fullbleed"
          kicker="CASH'S UNFAIR SUPERPOWER"
          markerNote="Bills sit in a vault with zero rust and zero spoilage."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={207}>
              <SafeKicker label="IRVING FISHER · EQUATION OF EXCHANGE" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 88, top: 225, right: 88, backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "40px 54px", boxShadow: "0 24px 48px rgba(17,17,17,0.16)" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, letterSpacing: 2, color: NBE_COLORS.muted, textAlign: "center" }}>
                  THE MACRO IDENTITY THAT EXPLAINS BOTH THE MIRACLE AND THE TRAP
                </div>
                <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 38, marginTop: 26, fontFamily: NBE_FONTS.serif, fontSize: 132, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1 }}>
                  <span>M</span>
                  <span style={{ color: NBE_COLORS.muted, fontSize: 82 }}>×</span>
                  <RedPenWrap mode="circle" startFrame={14} padX={24} padY={10} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>V</span>
                  </RedPenWrap>
                  <span style={{ color: NBE_COLORS.muted, fontSize: 88 }}>=</span>
                  <span>P</span>
                  <span style={{ color: NBE_COLORS.muted, fontSize: 82 }}>×</span>
                  <span>Q</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, marginTop: 42, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 26 }}>
                  {[
                    { sym: "M", lbl: "Money Supply", sub: "Notes & bank deposits" },
                    { sym: "V", lbl: "Velocity", sub: "Hands per year (FREEZES!)", red: true },
                    { sym: "P", lbl: "Price Level", sub: "Inflation or deflation" },
                    { sym: "Q", lbl: "Real Output", sub: "Jobs, bread, roofs built" },
                  ].map((item) => (
                    <div key={item.sym} style={{ textAlign: "center" }}>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 800, color: item.red ? NBE_COLORS.red : NBE_COLORS.ink }}>
                        {item.sym} = {item.lbl}
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, color: item.red ? NBE_COLORS.red : NBE_COLORS.muted, marginTop: 6, fontWeight: item.red ? 700 : 500 }}>
                        {item.sub}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <SourceBadge tag="TRACK 3 · CORE EQUATION" text="Irving Fisher, The Purchasing Power of Money (1911)" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_01_cash_hands.mp4"
          startFrom={24}
          mode="split"
          side="right"
          kicker="VELOCITY COLLAPSE · V -> 0"
          markerNote="Cash doesn't have to disappear for trade to freeze."
        >
          <SafeKicker label="THE HOARDING SPIRAL" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="SAME MONEY SUPPLY (M)" sub="If V drops 50%, trade drops 50%" accent="ink" width={490}>
              V STALLS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Everyone waits for cheaper prices!" left={88} bottom={128} fontSize={38} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={209}>
            <SafeKicker label="HOW DEFLATION LOCKS UP A TOWN" tone="ink" left={88} top={112} />
            <MarkerFlowDiagram
              title="The Deflationary Hoarding Loop (Normal Zero-Decay Cash)"
              subtitle="Why rational savers waiting for lower prices accidentally shut down factories"
              layout="loop"
              nodes={[
                { id: "p", label: "PRICES FALL", sub: "Cheaper next month" },
                { id: "h", label: "CASH HOARDED", sub: "0% carrying cost", isRed: true },
                { id: "v", label: "VELOCITY DROPS", sub: "V freezes in vaults", isRed: true },
                { id: "q", label: "OUTPUT CRASHES", sub: "Factories lay off staff" },
              ]}
              edges={[
                { from: "p", to: "h", label: "WAIT TO BUY", isRed: true },
                { from: "h", to: "v", label: "IDLE BILLS", isRed: true },
                { from: "v", to: "q", label: "NO ORDERS" },
                { from: "q", to: "p", label: "FIRE SALES" },
              ]}
              x={88}
              y={205}
              width={1740}
              height={640}
              seed={209}
            />
            <SourceBadge tag="LIQUIDITY TRAP" text="M unchanged — collapsing V drags real output Q down" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_06_brass_clocks.mp4"
          mode="fullbleed"
          kicker="WAITING BECOMES PROFITABLE"
          markerNote="Every ticking month makes idle cash buy more tomorrow."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={211}>
            <SafeKicker label="ANNUAL CARRYING COST COMPARISON" tone="red" left={88} top={112} />
            <MarkerChart
              title="Gesell's Blueprint: Adding a Carrying Cost to Idle Cash (%/Yr)"
              subtitle="Standard cash (0%/yr) vs. Gesell's Freigeld (5.2%/yr) vs. Wörgl Scrip (12%/yr)"
              data={[
                { label: "Standard Cash", value: 0.2, displayValue: "0.0%" },
                { label: "Gesell Freigeld", value: 5.2, displayValue: "5.2%" },
                { label: "Wörgl Scrip (1932)", value: 12.0, displayValue: "12.0%", isRed: true },
              ]}
              x={88}
              y={215}
              width={1180}
              height={600}
              seed={211}
            />
            <div style={{ position: "absolute", left: 1320, top: 270 }}>
              <HeroMetricCard tag="GESELL'S PROPOSAL" sub="0.1% per week = 5.2% / year" accent="red" width={480}>
                5.2%/YR
              </HeroMetricCard>
            </div>
            <SourceBadge tag="DEMURRAGE RATES" text="Gesell (1916) 0.1%/wk · Wörgl (1932) 1%/mo" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: gesell_keynes (1521..2606) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_12_small_bills_wallet.mp4"
          mode="fullbleed"
          kicker="GESELL'S RADICAL CURE · FREIGELD"
          markerNote="Make paper bills rot just like wheat in a silo."
        />
      </Sequence>

      {/* Continuous 3-Station 6400px DeskCameraCanvas (S3[1] + S3[2] + S3[3] = 408f) */}
      <Sequence from={deskStart} durationInFrames={deskDur}>
        <DeskCameraCanvas
          worldWidth={6400}
          worldHeight={1600}
          keyframes={[
            { frame: 0, fx: 1020, fy: 620, zoom: 1.0 },
            { frame: 108, fx: 1020, fy: 620, zoom: 1.04 },
            { frame: 152, fx: 3180, fy: 620, zoom: 1.0 },
            { frame: 256, fx: 3180, fy: 620, zoom: 1.04 },
            { frame: 300, fx: 5340, fy: 620, zoom: 1.0 },
            { frame: deskDur, fx: 5340, fy: 620, zoom: 1.03 },
          ]}
        >
          {/* Station 1: Freigeld 0.1%/wk */}
          <div style={{ position: "absolute", left: 220, top: 215, width: 1600 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, letterSpacing: 2.2, color: NBE_COLORS.red }}>
              STATION 01 OF 03 · SILVIO GESELL (1916)
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 12 }}>
              &ldquo;Freigeld&rdquo; — Shrinking Money at 0.1% / Week
            </div>
            <div style={{ marginTop: 34, backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "34px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 88, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.96 }}>
                  5.2% / YEAR ROT TAX
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 25, color: NBE_COLORS.inkSoft, marginTop: 18, lineHeight: 1.42 }}>
                  Stamp every bill weekly at 0.1% so paper cash loses its unfair zero-decay privilege over perishable real goods.
                </div>
              </div>
              <Img src={staticFile("media/ep10/stamp_note_cutout.png")} style={{ width: 340 }} />
            </div>
          </div>

          {/* Station 2: Spend or Deposit */}
          <div style={{ position: "absolute", left: 2380, top: 215, width: 1600 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, letterSpacing: 2.2, color: NBE_COLORS.ink }}>
              STATION 02 OF 03 · TWO EXITS FOR EVERY HOLDER
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 12 }}>
              Spend Immediately — Or Deposit at Zero Wait
            </div>
            <div style={{ marginTop: 34, backgroundColor: NBE_COLORS.ink, border: `4px solid ${NBE_COLORS.red}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "34px 40px", color: "#FFFFFF" }}>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 84, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96 }}>
                BANKS MUST LEND FAST TOO
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 25, color: "rgba(255,255,255,0.88)", marginTop: 18, lineHeight: 1.42 }}>
                If you park expiring bills at a bank to dodge the stamp, the bank absorbs the decay unless it lends the cash right back into commerce.
              </div>
            </div>
          </div>

          {/* Station 3: Keynes 1936 Quote */}
          <div style={{ position: "absolute", left: 4540, top: 215, width: 1600 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, letterSpacing: 2.2, color: NBE_COLORS.red }}>
              STATION 03 OF 03 · JOHN MAYNARD KEYNES (1936)
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 12 }}>
              &ldquo;The Idea Behind Stamped Money Is Sound.&rdquo;
            </div>
            <div style={{ marginTop: 34, backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.ink}`, padding: "34px 40px" }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 40, fontStyle: "italic", fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.28 }}>
                &ldquo;The future will learn more from the spirit of Gesell than from that of Marx.&rdquo;
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red, marginTop: 20 }}>
                — THE GENERAL THEORY OF EMPLOYMENT, INTEREST, AND MONEY · CHAPTER 23 (1936)
              </div>
            </div>
          </div>
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_09_bank_colonnade.mp4"
          startFrom={18}
          mode="fullbleed"
          kicker="KEYNES · GENERAL THEORY CH. 23 (1936)"
          markerNote="Even Keynes called Gesell a 'strange, unduly neglected prophet'."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={216}>
            <SafeKicker label="THE 1936 GENERAL THEORY VERBATIM" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="JOHN MAYNARD KEYNES · THE GENERAL THEORY (1936)"
              filingMeta="CHAPTER 23 · NOTES ON MERCANTILISM & STAMPED MONEY"
              excerptLines={[
                {
                  text: "The idea behind stamped money is sound. It is, indeed, possible that means might be found to apply it in practice on a modest scale.",
                  highlightPhrase: "idea behind stamped money is sound",
                  highlightColor: "red",
                  highlightFrame: 10,
                },
                {
                  text: "I believe that the future will learn more from the spirit of Gesell than from that of Marx.",
                  highlightPhrase: "spirit of Gesell than from that of Marx",
                  highlightColor: "red",
                  highlightFrame: 24,
                },
              ]}
              marginNote="Keynes also spotted a fatal escape hatch — coming in Ch. 05!"
              x={88}
              y={235}
              width={1180}
              rotationDeg={-0.6}
              startFrame={0}
            />
            <ForensicStamp
              topLabel="1936 ARCHIVE"
              text="SOUND MATH"
              subLabel="With one huge caveat"
              x={1330}
              y={340}
              width={490}
              startFrame={18}
              rotationDeg={-3}
            />
            <SourceBadge tag="PRIMARY TEXT" text="Keynes, The General Theory (1936), Book VI, Ch. 23" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={217}>
            <SafeKicker label="FOUR YEARS BEFORE KEYNES PUBLISHED" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 270, width: 1200 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 800, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                JULY 1932 · TYROL, AUSTRIA
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                ONE TOWN RAN IT LIVE
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 22 }}>
                Four years before Keynes ever put pen to paper.
              </div>
            </div>
            <SourceBadge tag="NEXT CHAPTER" text="Enter Wörgl, Austria — Summer 1932" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_05_austria_alpine.mp4"
          startFrom={24}
          mode="fullbleed"
          kicker="NEXT · THE MIRACLE OF WÖRGL (1932)"
          markerNote="Population 4,216. Debt 1.3 million Schillings."
        />
      </Sequence>
    </AbsoluteFill>
  );
};
