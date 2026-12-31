import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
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
  antiFreezeMotion,
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  SafeKicker,
  SourceBadge,
} from "../components/ep12Ui";
import { buildBeatSfx, getBeat, getEp12Chapter, sliceSubShots } from "./chapterHelpers";

const CH01 = getEp12Chapter("ch01");
const B1 = getBeat(CH01, "price_tag_paradox");
const B2 = getBeat(CH01, "all_pay_twist");
const B3 = getBeat(CH01, "central_question");

const S1 = sliceSubShots(B1, 145); // [125, 125, 125, 124, 124]
const S2 = sliceSubShots(B2, 145); // [131, 130, 130, 130, 130, 130, 130]
const S3 = sliceSubShots(B3, 145); // [131x7]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](125) + S1[3](124) = 249
 * B2: S2[0](131) + S2[3](130) + S2[6](130) = 391
 * B3: S3[0](131) + S3[3](131) + S3[6](131) = 393
 * Total = 1033f (42.1% of 2451f).
 */
export const brollDurationFrames = 1033;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

/** Opening Archetype: PriceTagParadoxSplit — twin archival vs. auction price tags over live cash B-roll in 0–5s. */
const PriceTagParadoxHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leftP = spring({ frame, fps, config: { damping: 14, stiffness: 215, mass: 0.78 } });
  const rightP = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 12, stiffness: 250, mass: 0.72 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 230,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 44,
        zIndex: 32,
      }}
    >
      {/* Left Price Tag: Face Value */}
      <div
        style={{
          backgroundColor: "rgba(253,253,251,0.97)",
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `14px solid ${NBE_COLORS.ink}`,
          padding: "28px 36px 32px 36px",
          boxShadow: "0 26px 52px rgba(17,17,17,0.34)",
          transform: `translateY(${((1 - leftP) * 32).toFixed(1)}px) rotate(-1.1deg)`,
          opacity: Math.min(1, leftP * 1.6),
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: NBE_COLORS.muted }}>
            LOT #01 · U.S. CURRENCY
          </span>
          <span style={{ width: 16, height: 16, borderRadius: "50%", border: `3px solid ${NBE_COLORS.ink}` }} />
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 18 }}>
          $1.00 BILL
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 16 }}>
          Exact printed value — never grows a cent.
        </div>
      </div>

      {/* Right Price Tag: Winning Bid */}
      <div
        style={{
          backgroundColor: "rgba(17,17,17,0.94)",
          border: `4px solid ${NBE_COLORS.red}`,
          borderTop: `14px solid ${NBE_COLORS.red}`,
          padding: "28px 36px 32px 36px",
          boxShadow: "0 26px 52px rgba(17,17,17,0.44)",
          transform: `translateY(${((1 - rightP) * 34).toFixed(1)}px) rotate(1.1deg)`,
          opacity: Math.min(1, rightP * 1.6),
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          gap: 18,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: "rgba(255,255,255,0.84)" }}>
            SHUBIK (1971) · ALL-PAY AUCTION
          </span>
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: "#FFFFFF", backgroundColor: NBE_COLORS.red, padding: "4px 10px" }}>
            BOTH PAY
          </span>
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 112, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, paddingTop: 6 }}>
          <RedPenWrap mode="circle" startFrame={12} padX={16} padY={10} color={NBE_COLORS.red}>
            <span style={{ color: NBE_COLORS.red }}>$3.40</span>
          </RedPenWrap>{" "}
          PAID
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: "#FFFFFF" }}>
          + Runner-up pays $3.35 for $0!
        </div>
      </div>
    </div>
  );
};

export const Ep12Ch01ColdOpen: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.24, durationFrames: 36 },
    { frame: 16, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 26 },
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B3.startFrame + S3[2].startFrame + 14, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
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
          { startFrame: 594, endFrame: 612, fadeFrames: 5 },
          { startFrame: 1504, endFrame: 1522, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: price_tag_paradox (0..623) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_01_cash_fan.mp4"
            mode="fullbleed"
            kicker="PRICE-TAG PARADOX · GAME THEORY AUDIT"
            markerNote="One crisp $1 bill — why do smart bidders pay over $3?"
          />
          <PriceTagParadoxHook />
          <SourceBadge tag="SHUBIK (1971)" text="Journal of Conflict Resolution · Vol. 15, No. 1" right={88} bottom={44} dark />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={111}>
            <SafeKicker label="THE TWO SIMPLE AUCTION RULES" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="YALE DOLLAR AUCTION"
              subHeader="MARTIN SHUBIK · 1971 RULE CARD"
              items={[
                { label: "Prize on the Table", price: "$1.00 BILL" },
                { label: "Minimum Bid Increment", price: "+$0.05" },
                { label: "Highest Bidder Gets", price: "$1.00" },
                { label: "2nd-Highest Bidder Pays", price: "FULL BID!" },
              ]}
              circleIndex={3}
              circleStartFrame={18}
              footer="ONE TINY TWIST → SECOND PLACE PAYS FOR $0"
              x={140}
              y={192}
              width={660}
              rotationDeg={-1.3}
            />
            <div style={{ position: "absolute", right: 120, top: 224, width: 640, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Img
                src={staticFile("media/ep12/dollar_bill_cutout.png")}
                style={{ width: 540, filter: "drop-shadow(0 24px 36px rgba(17,17,17,0.22))" }}
              />
              <ContrastPenTag text="Nobody would ever pay past 95¢... right?" bottom={-22} fontSize={36} tone="ink" />
            </div>
            <SourceBadge tag="ALL-PAY RULE" text="Runner-up loses 100% of their bid & walks away empty" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <DarkLedgerGrid />
            <MotionHold seed={113}>
              <SafeKicker label="THE ONE-SENTENCE TRAP" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 100, top: 248, width: 1080 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                  ADD ONE LINE TO A STANDARD AUCTION
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                  2ND PLACE{" "}
                  <RedPenWrap mode="underline" startFrame={12} padX={8} padY={10} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>ALSO PAYS</span>
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                  And walks away with literally $0.00 in hand.
                </div>
              </div>
              <ForensicStamp
                topLabel="RULE #4"
                text="ALL-PAY RULE"
                subLabel="Losing is never free"
                x={1280}
                y={316}
                width={540}
                startFrame={14}
                rotationDeg={-3}
              />
              <SourceBadge tag="SHUBIK (1971)" text="Non-cooperative escalation game · Yale University" right={88} bottom={44} dark />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_03_gavel_desk.mp4"
          mode="split"
          side="left"
          kicker="THE AUCTIONEER'S SECRET"
          markerNote="Two bidders enter — only the gavel walks out rich."
        >
          <SafeKicker label="THE RULE TWIST" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="2ND PLACE PAYS" sub="And gets absolutely nothing" accent="red" width={490}>
              100% LOSS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="One sentence rewires human logic!" left={88} bottom={124} fontSize={38} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={115}>
            <SafeKicker label="ANATOMY OF AN ALL-PAY AUCTION" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep12/auction_paddle_cutout.png"
              cutoutWidth={380}
              x={88}
              y={160}
              width={1744}
              height={790}
              rotationDeg={-2}
              callouts={[
                { fromX: 460, fromY: 220, toX: 720, toY: 260, label: "5¢ INCREMENT PER RAISE", noteX: 110, noteY: 165, startFrame: 4 },
                { fromX: 1290, fromY: 240, toX: 1020, toY: 310, label: "2ND HIGHEST STILL PAYS", noteX: 1120, noteY: 165, startFrame: 12 },
                { fromX: 1270, fromY: 600, toX: 980, toY: 540, label: "NO COLLUSION ALLOWED", noteX: 1090, noteY: 590, startFrame: 20 },
              ]}
            />
            <SourceBadge tag="GAME RULES" text="Every raised paddle creates a sunk cost you lose if you quit" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: all_pay_twist (623..1534) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_04_gavel_contract.mp4"
            mode="fullbleed"
            kicker="MARTIN SHUBIK · JOURNAL OF CONFLICT RESOLUTION (1971)"
            markerNote="Sharp, rational adults turned into financial kamikazes."
          />
          <ContrastPenTag text="Routine party bids: $3 to $5 for a $1 bill!" left={88} bottom={124} fontSize={44} tone="red" />
          <SourceBadge tag="SHUBIK (1971)" text="Journal of Conflict Resolution 15(1):109–111" right={88} bottom={44} dark />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={122}>
              <SafeKicker label="PRIMARY ACADEMIC RECORD · 1971 & 2002" tone="ink" left={88} top={112} />
              <EvidenceHighlightCard
                sourceHeader="MARTIN SHUBIK (1971) & J. KEITH MURNIGHAN (2002)"
                filingMeta="JOURNAL OF CONFLICT RESOLUTION 15(1) · JOURNAL OF MANAGEMENT EDUCATION 26(1)"
                excerptLines={[
                  { text: "Shubik (1971): Auctions of a single $1 bill routinely drew total payments of $3.00 to $5.00.", highlightPhrase: "$3.00 to $5.00", highlightColor: "red", highlightFrame: 8 },
                  { text: "Murnighan (2002): Kellogg executive MBA classes regularly pushed a $20 bill past $50.", highlightPhrase: "pushed a $20 bill past $50", highlightColor: "red", highlightFrame: 18 },
                  { text: "Extreme documented executive MBA case: two bidders escalated one $20 bill to $2,000 (100×!).", highlightPhrase: "$2,000 (100×!)", highlightColor: "red", highlightFrame: 28 },
                ]}
                marginNote="Executive MBAs — not amateurs!"
                x={140}
                y={224}
                width={1620}
                rotationDeg={-0.6}
              />
              <SourceBadge tag="PEER-REVIEWED" text="Shubik (1971) DOI 10.1177/002200277101500111 · Murnighan (2002)" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={123}>
            <SafeKicker label="DOCUMENTED OVERPAYMENT MULTIPLES" tone="red" left={88} top={112} />
            <MarkerChart
              title="Price Paid vs. Actual Face Value (Multiple)"
              subtitle="EMPIRICAL ALL-PAY AUCTION RESULTS · FACE VALUE = 1.0×"
              data={[
                { label: "Face Value", value: 1.0, displayValue: "1.0×" },
                { label: "Cash Penny (2K+)", value: 2.04, displayValue: "2.04×" },
                { label: "Typical $1 Game", value: 3.4, displayValue: "3.4×" },
                { label: "UK 3G Spectrum", value: 7.5, displayValue: "7.5×", isRed: true },
              ]}
              x={140}
              y={192}
              width={1620}
              height={700}
              startFrame={-28}
            />
            <SourceBadge tag="EMPIRICAL RECORD" text="Augenblick (2016) · Shubik (1971) · UK NAO (2001)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_05_classroom.mp4"
          mode="split"
          side="right"
          kicker="NORTHWESTERN KELLOGG · EXECUTIVE MBA"
          markerNote="Seasoned executives bidding live for one $20 bill."
        >
          <SafeKicker label="MURNIGHAN (2002)" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="PAID FOR ONE $20 BILL" sub="100× literal face value!" accent="red" width={490}>
              $2,000
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Kellogg execs — not rookies!" left={88} bottom={124} fontSize={38} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={125}>
            <SafeKicker label="THE $20 BILL RECORD · KELLOGG MBA" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                JOURNAL OF MANAGEMENT EDUCATION (2002)
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 126, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                $20 → $2,000
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                One hundred times face value — in front of an entire MBA class.
              </div>
            </div>
            <ForensicStamp
              topLabel="DOCUMENTED PEAK"
              text="100× OVERPAY"
              subLabel="Keith Murnighan (2002)"
              x={1280}
              y={316}
              width={540}
              startFrame={10}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={126}>
            <SafeKicker label="THE AUCTIONEER'S WINDFALL" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/nbe/gavel_cutout.png"
              backgroundWord="ALL-PAY"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={540}
              x={88}
              y={140}
              width={1744}
              height={800}
              rotationDeg={-5}
            />
            <SourceBadge tag="SHUBIK PARADOX" text="Both bidders lose — only the auctioneer is guaranteed profit" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_02_dollar_calc.mp4"
            mode="fullbleed"
            kicker="WAIT — WHY DOESN'T ANYONE JUST STOP?"
            markerNote="Because past one penny line, raising becomes mathematically rational."
          />
          <ContrastPenTag text="A trap a 5th-grader sees on paper — yet boards fall in!" left={88} bottom={124} fontSize={42} />
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: central_question (1534..2451) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_11_phone_bid.mp4"
            mode="fullbleed"
            kicker="FROM CLASSROOMS TO ONLINE PENNY AUCTIONS"
            markerNote="166,000 real-world Swoopo auctions audited by UC Berkeley."
          />
          <ContrastPenTag text="Not a parlor trick — a multi-billion-dollar engine!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={132}>
              <SafeKicker label="THE RAZOR-THIN THRESHOLD" tone="red" left={88} top={112} />
              <ThermalReceipt
                header="THE 95¢ INFLECTION POINT"
                subHeader="LOCAL RATIONALITY AUDIT"
                items={[
                  { label: "Prize Face Value", price: "$1.00" },
                  { label: "Your Current Sunk Bid", price: "$0.95" },
                  { label: "Rival's Leading Bid", price: "$1.00" },
                  { label: "Quit Now (Guaranteed)", price: "-$0.95" },
                  { label: "Bid $1.05 & Win", price: "-$0.05" },
                ]}
                circleIndex={4}
                circleStartFrame={16}
                footer="OVERPAYING $1.05 FOR $1 SAVES YOU 90¢!"
                x={540}
                y={170}
                width={840}
                rotationDeg={-1.0}
              />
              <SourceBadge tag="SHUBIK ARITHMETIC" text="Once past $0.95, every loss-making bid looks cheaper than quitting" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={133}>
            <SafeKicker label="TODAY'S THREE-STAGE AUDIT" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 238, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)", marginBottom: 34 }}>
                FROM $1 BILLS TO $81.17B SPECTRUM WARS
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 26, fontFamily: NBE_FONTS.condensed, fontSize: 112, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.0 }}>
                <span>166K AUCTIONS ·</span>
                <RedPenWrap mode="circle" startFrame={12} padX={16} padY={8} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>$81B</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 32 }}>
                Same escalation trap — just eleven extra zeros on the check.
              </div>
            </div>
            <ForensicStamp
              topLabel="FORENSIC AUDIT"
              text="ZERO ADVICE"
              subLabel="Pure economic forensics"
              x={1280}
              y={316}
              width={540}
              startFrame={14}
              rotationDeg={-3}
            />
            <SourceBadge tag="PRIMARY LEDGERS" text="Shubik (1971) · Augenblick (2016) · UK NAO · FCC Auction 107" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_07_cell_tower.mp4"
          mode="split"
          side="left"
          kicker="FCC AUCTION 107 · 5G C-BAND (2021)"
          markerNote="57 bidders blew past Wall Street estimates to $81.17B."
        >
          <SafeKicker label="SPECTRUM SCALE" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="FCC 5G C-BAND GROSS BIDS" sub="Double Wall Street's $30–40B forecast" accent="ink" width={490}>
              $81.17B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Verizon alone pledged $45.45B!" left={88} bottom={124} fontSize={38} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={135}>
            <SafeKicker label="PRIMARY EVIDENCE DOSSIER" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="EPISODE 12 · VERIFIED PRIMARY RECORDS"
              filingMeta="GAME THEORY ARCHIVES · REVIEW OF ECONOMIC STUDIES · UK NAO · U.S. FCC"
              excerptLines={[
                { text: "1. Formal Math — Shubik (1971) & O'Neill (1986) in Journal of Conflict Resolution.", highlightPhrase: "Journal of Conflict Resolution", highlightColor: "red", highlightFrame: 8 },
                { text: "2. Real Shoppers — Augenblick (2016): 166,000 penny auctions, 204% cash-prize revenue.", highlightPhrase: "204% cash-prize revenue", highlightColor: "red", highlightFrame: 18 },
                { text: "3. Telecom Wars — UK 3G £22.5B (7.5× forecast), Germany €50.8B, U.S. FCC $81.17B." },
              ]}
              marginNote="Forensic economic analysis — never financial advice!"
              x={140}
              y={224}
              width={1620}
              rotationDeg={0.5}
            />
            <SourceBadge tag="PRIMARY SOURCES" text="All citations listed verbatim in video description" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={136}>
            <SafeKicker label="HOW TO BEAT THE TRAP" tone="red" left={88} top={112} />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep12/dollar_bill_cutout.png"
              backgroundWord="TRAP"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={640}
              x={88}
              y={140}
              width={1744}
              height={800}
              rotationDeg={-4}
            />
            <SourceBadge tag="NEXT CHAPTER" text="Step onto the bidding ladder one nickel at a time" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_08_boardroom.mp4"
            mode="fullbleed"
            kicker="NEXT: THE $0.95 MATHEMATICAL SNARE"
            markerNote="Let's climb the ladder 5 cents at a time and watch it lock."
          />
          <ContrastPenTag text="Watch how bidding $1.05 becomes rational →" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
