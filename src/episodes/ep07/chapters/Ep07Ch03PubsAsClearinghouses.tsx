import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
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
} from "../components/ep07Ui";
import { buildBeatSfx, getBeat, getEp07Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp07Chapter("ch03");
const B1 = getBeat(CH03, "pub_density"); // 0..662
const B2 = getBeat(CH03, "dempsey_quote"); // 662..1132
const B3 = getBeat(CH03, "trust_engine"); // 1132..1720
const B4 = getBeat(CH03, "pub_loop"); // 1720..2596

const S1 = sliceSubShots(B1, 145); // [133,133,132,132,132]
const S2 = sliceSubShots(B2, 145); // [118,118,117,117]
const S3 = sliceSubShots(B3, 145); // [118,118,118,117,117]
const S4 = sliceSubShots(B4, 145); // [126,125,125,125,125,125,125]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](133) + S1[3](132) = 265
 * B2: S2[0](118) + S2[3](117) = 235
 * B3: S3[1](118) + S3[4](117) = 235
 * B4: S4[2](125) + S4[5](125) = 250
 * Total = 985f (37.9% of 2596f).
 */
export const brollDurationFrames = 985;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep07Ch03PubsAsClearinghouses: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.3, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 16, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 20 },
    { frame: B4.startFrame + S4[1].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.28, durationFrames: 28 },
    { frame: B4.startFrame + S4[4].startFrame + 10, src: "audio/sfx/seismic_impact.wav", volume: 0.32, durationFrames: 22 },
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
          { startFrame: 628, endFrame: 646, fadeFrames: 5 },
          { startFrame: 1684, endFrame: 1702, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: pub_density (0..662) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_04_pour_beer.mp4"
          brightness={1.2}
          mode="fullbleed"
          kicker="CHAPTER 03 · PUBS AS CLEARINGHOUSES"
          markerNote="1 pub for every 190 adults."
          badgeText="11,000 PUBS"
          badgeSub="Plus 12,000 local shops"
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={71}>
            <SafeKicker label="THE INFORMAL BRANCH NETWORK" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="PUBS + SHOPS ACTING AS BANKS"
              leftValue={11000}
              leftSuffix=" pubs"
              leftSub="Plus ~12,000 local shops across Ireland"
              unitCount={24}
              unitShape="dot"
              rightEyebrow="CREDIT DENSITY"
              rightStat="1 : 190"
              rightSub="1 pub for every 190 adults in 1970"
              rightCutoutSrc="media/ep07/pub_pint_cutout.png"
              startFrame={0}
              slamFrame={18}
              x={88}
              y={220}
              width={1740}
              height={610}
            />
            <SourceBadge tag="CORE ECON" text="Unit 10 · Murphy (1978) network estimate" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={72}>
            <SafeKicker label="DE FACTO TELLERS" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep07/pub_pint_cutout.png"
              backgroundWord="TRUST"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={380}
              x={88}
              y={170}
              width={860}
              height={760}
              rotationDeg={-2}
            />
            <ThermalReceipt
              header="WHY PUBS BEAT STRANGERS"
              subHeader="LOCAL INFORMATION EDGE"
              footer="MURPHY (1978)"
              framesPerLine={1}
              items={[
                { label: "Face-to-face history", price: "YEARS" },
                { label: "Knows employer & payday", price: "YES" },
                { label: "Local reputation cost", price: "HIGH" },
                { label: "Formal credit bureau", price: "ZERO" },
              ]}
              circleIndex={2}
              circleStartFrame={16}
              x={1040}
              y={260}
              width={680}
            />
            <SourceBadge tag="MURPHY 1978" text="Publicans held superior local information" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_05_counter_service.mp4"
          mode="fullbleed"
          kicker="LOCAL KNOWLEDGE"
          markerNote="Bartenders knew who had a job."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={74}>
            <SafeKicker label="NO BANK ACCOUNT NEEDED" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 260 }}>
              <HeroMetricCard tag="ADULTS PER PUB" sub="Social trust on every block" accent="red" width={480}>
                190
              </HeroMetricCard>
            </div>
            <ThermalReceipt
              header="BALBRIGGAN CASE"
              subHeader="BANK OF ENGLAND ARCHIVE"
              footer="NORMAN & ZIMMERMAN (2016)"
              framesPerLine={1}
              items={[
                { label: "Associated bank open", price: "NO" },
                { label: "Local pub open", price: "YES" },
                { label: "Strangers allowed", price: "REFUSED" },
                { label: "Regulars cleared", price: "YES" },
              ]}
              circleIndex={2}
              circleStartFrame={14}
              x={720}
              y={240}
              width={680}
            />
            <SourceBadge tag="BoE ARCHIVE" text="Norman & Zimmerman (2016)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: dempsey_quote (662..1132) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_04_pour_beer.mp4"
          startFrom={24}
          brightness={1.2}
          mode="split"
          side="left"
          kicker="BALBRIGGAN, CO. DUBLIN"
          markerNote="John Dempsey ran a pub."
        >
          <SafeKicker label="PRIMARY WITNESS" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 270 }}>
            <HeroMetricCard tag="CREDIT POLICY" sub="Underwriting in one line" accent="ink" width={480}>
              1 Rule
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Know the person." left={88} bottom={120} tone="red" fontSize={44} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={82}>
              <SafeKicker label="VERBATIM ARCHIVE QUOTE" tone="red" left={88} top={112} />
              <EvidenceHighlightCard
                sourceHeader="PUBLICAN JOHN DEMPSEY · BALBRIGGAN"
                filingMeta="Bank of England Archive · Norman & Zimmerman (2016)"
                excerptLines={[
                  {
                    text: "“I deal only with my regulars ... I refuse strangers.",
                    highlightPhrase: "I refuse strangers",
                    highlightColor: "red",
                    highlightFrame: 18,
                  },
                  {
                    text: "I suppose I've been able to keep a few local factories going.”",
                    highlightPhrase: "keep a few local factories going",
                    highlightColor: "red",
                    highlightFrame: 46,
                  },
                ]}
                marginNote="Manual KYC in 1970!"
                x={140}
                y={260}
                width={1580}
                rotationDeg={-0.8}
              />
              <SourceBadge tag="BoE UNDERGROUND" text="Verbatim quote · John Dempsey (1970)" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={83}>
            <SafeKicker label="RISK CONTROL" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 240, right: 88 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.08 }}>
                A stranger can bounce a cheque and leave town.
                <br />
                <RedPenWrap mode="underline" startFrame={16} padX={8} padY={10} color={NBE_COLORS.red}>
                  A regular sits on your barstool every Friday.
                </RedPenWrap>
              </div>
            </div>
            <ForensicStamp
              topLabel="UNDERWRITING"
              text="SOCIAL COLLATERAL"
              subLabel="Reputation replaced FICO scores"
              x={110}
              y={540}
              width={590}
              startFrame={18}
              rotationDeg={-2.5}
            />
            <SourceBadge tag="TRACK 2" text="Murphy (1978) information asymmetry" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_05_counter_service.mp4"
          mode="fullbleed"
          kicker="LOCAL FACTORIES"
          markerNote="Payrolls kept clearing."
        />
      </Sequence>

      {/* ==================== BEAT 3: trust_engine (1132..1720) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={91}>
              <SafeKicker label="HOW CLEARING MOVED" tone="red" left={88} top={112} />
              <MarkerFlowDiagram
                title="The Neighborhood Cheque Loop (Illustrative)"
                subtitle="How one signed cheque cleared 4 deals without a bank"
                layout="horizontal"
                nodes={[
                  { id: "n1", label: "PAYER", sub: "Writes cheque" },
                  { id: "n2", label: "PUBLICAN", sub: "Signs back", isRed: true },
                  { id: "n3", label: "SUPPLIER", sub: "Re-endorses" },
                  { id: "n4", label: "FARMER", sub: "Buys stock" },
                ]}
                edges={[
                  { from: "n1", to: "n2", label: "Tab / Cash" },
                  { from: "n2", to: "n3", label: "Endorsed", isRed: true },
                  { from: "n3", to: "n4", label: "Re-passed" },
                ]}
                x={88}
                y={220}
                width={1740}
                height={580}
              />
              <SourceBadge tag="BoE / CORE ECON" text="Illustrative multi-endorsement flow" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_04_pour_beer.mp4"
          brightness={1.2}
          mode="fullbleed"
          kicker="CASH + LEDGER"
          markerNote="Half tab, half endorsed note."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={93}>
            <SafeKicker label="CREDIT NETWORK" tone="ink" left={88} top={112} />
            <MarkerFlowDiagram
              title="Reputation Feedback Loop"
              subtitle="Why regulars rarely risked bouncing paper"
              layout="loop"
              nodes={[
                { id: "a", label: "PAYCHECK", sub: "Trusted employer" },
                { id: "b", label: "PUB ACCEPT", sub: "No bank vault", isRed: true },
                { id: "c", label: "TOWN TRADE", sub: "12,000 shops" },
              ]}
              edges={[
                { from: "a", to: "b", label: "Verify" },
                { from: "b", to: "c", label: "Spend", isRed: true },
                { from: "c", to: "a", label: "Honor" },
              ]}
              x={88}
              y={220}
              width={1180}
              height={590}
            />
            <div style={{ position: "absolute", left: 1320, top: 280 }}>
              <HeroMetricCard tag="CHEQUE NETWORK" sub="Pubs + local shops" accent="ink" width={480}>
                23,000
              </HeroMetricCard>
            </div>
            <SourceBadge tag="MURPHY 1978" text="11,000 pubs + 12,000 shops" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={94}>
            <SafeKicker label="WHAT BANKS NORMALLY DO" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="REPLACING A BANK"
              subHeader="INFORMAL CLEARINGHOUSE · 1970"
              footer="SETTLED NOV 1970"
              framesPerLine={1}
              items={[
                { label: "Identity Check (KYC)", price: "Face-to-face" },
                { label: "Balance Check", price: "Job + Reputation" },
                { label: "Ledger Entry", price: "Ink on back" },
                { label: "Final Settlement", price: "DEFERRED" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              x={600}
              y={220}
              width={700}
            />
            <SourceBadge tag="KRUEGER 2018" text="Final settlement delayed until Nov 1970" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_06_fountain_pen.mp4"
          brightness={1.22}
          mode="fullbleed"
          kicker="PEN & INK"
          markerNote="Every endorsement added a name."
        />
      </Sequence>

      {/* ==================== BEAT 4: pub_loop (1720..2596) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={101}>
            <SafeKicker label="THE STACKING TRICK" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 250, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.08 }}>
                Every time a cheque changed hands,
                <div style={{ marginTop: 26 }}>
                  <RedPenWrap mode="underline" startFrame={16} padX={8} padY={14} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>another signature backed it.</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <ThermalReceipt
              header="RISK CHAIN"
              subHeader="ENDORSEMENT LIABILITY"
              footer="BoE ARCHIVE"
              framesPerLine={1}
              items={[
                { label: "Signature 1", price: "Payer" },
                { label: "Signature 2", price: "Publican" },
                { label: "Signature 3", price: "Supplier" },
              ]}
              x={110}
              y={530}
              width={580}
            />
            <SourceBadge tag="BoE ARCHIVE" text="Joint endorsement liability" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={102}>
            <SafeKicker label="TRUST AS CURRENCY" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep07/pub_pint_cutout.png"
              backgroundWord="IOU"
              backgroundWordColor={NBE_COLORS.ink}
              cutoutWidth={380}
              x={100}
              y={170}
              width={860}
              height={760}
              rotationDeg={2}
            />
            <div style={{ position: "absolute", left: 1060, top: 280 }}>
              <HeroMetricCard tag="UNCLEARED AT PEAK" sub="BoE mid-strike count" accent="red" width={500}>
                10M+
              </HeroMetricCard>
            </div>
            <SourceBadge tag="BoE 2016" text=">£3B across ~10 million cheques mid-dispute" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_05_counter_service.mp4"
          mode="split"
          side="right"
          kicker="ZERO COMPUTER NETWORK"
          markerNote="No balance lookup."
        >
          <SafeKicker label="SPEED VS. TRUST" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 270 }}>
            <HeroMetricCard tag="SETTLEMENT DELAY" sub="Until vaults reopened Nov 17" accent="ink" width={480}>
              6.5 mo
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Cleared purely on trust!" left={88} bottom={120} tone="red" fontSize={42} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={104}>
            <SafeKicker label="SHOP NETWORK" tone="ink" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="PUBS"
              leftValue={11000}
              leftSub="Social underwriting hubs"
              unitCount={18}
              unitShape="dot"
              rightEyebrow="LOCAL SHOPS"
              rightStat="12,000"
              rightSub="Grocery, drapery & supply counters"
              x={88}
              y={220}
              width={1740}
              height={600}
            />
            <SourceBadge tag="MURPHY 1978" text="11,000 pubs + 12,000 shops" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={105}>
            <SafeKicker label="ONE FATAL CATCH" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 235, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 62, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.08 }}>
                Nobody could check if a cheque
                <div style={{ marginTop: 24 }}>
                  <RedPenWrap mode="strike" startFrame={16} padX={8} padY={10} color={NBE_COLORS.red}>
                    <span>actually had cash behind it.</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <ForensicStamp
              topLabel="BLIND SPOT"
              text="ZERO CHECKS"
              subLabel="Balances unreadable for 200 days"
              x={110}
              y={545}
              width={560}
              startFrame={12}
              rotationDeg={-2.5}
            />
            <div style={{ position: "absolute", left: 1240, top: 505 }}>
              <HeroMetricCard tag="BLIND DURATION" sub="No live account checks" accent="red" width={480}>
                200d
              </HeroMetricCard>
            </div>
            <SourceBadge tag="NEXT · CH04" text="Watch a single £45 cheque turn into money" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B4.startFrame + S4[5].startFrame} durationInFrames={S4[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_02_town_square.mp4"
          mode="fullbleed"
          kicker="ALL OF IRELAND"
          markerNote="One fragile paper web."
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[6].startFrame} durationInFrames={S4[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={107}>
            <SafeKicker label="NEXT · ENDORSED CHEQUE CHAIN" tone="red" left={88} top={112} />
            <ForensicStamp
              topLabel="CHAPTER 04"
              text="£45 IOU"
              subLabel="How one slip became circulating money"
              x={620}
              y={320}
              width={680}
              startFrame={10}
              rotationDeg={-3}
            />
            <SourceBadge tag="CH03 → CH04" text="BoE Archive & Murphy (1978)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
