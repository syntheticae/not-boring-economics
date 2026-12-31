import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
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
} from "../components/ep09Ui";
import { buildBeatSfx, getBeat, getEp09Chapter, sliceSubShots } from "./chapterHelpers";

const CH07 = getEp09Chapter("ch07");
const B1 = getBeat(CH07, "three_orders"); // 0..1225
const B2 = getBeat(CH07, "modern_lesson"); // 1225..1979
const B3 = getBeat(CH07, "next_tease"); // 1979..2621

const S1 = sliceSubShots(B1, 145); // [137, 136×8]
const S2 = sliceSubShots(B2, 145); // [126, 126, 126, 126, 125, 125]
const S3 = sliceSubShots(B3, 145); // [129, 129, 128, 128, 128]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](137) + S1[4](136) + S1[6](136) + S1[8](136) = 545
 * B2: S2[1](126) + S2[3](126) = 252
 * B3: S3[0](129) + S3[2](128) = 257
 * Total = 1054f (40.2% of 2621f).
 */
export const brollDurationFrames = 1054;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep09Ch07SmithCEODecree: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[5].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B1.startFrame + S1[5].startFrame + 20, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.34, durationFrames: 18 },
  ]);

  // Continuous 3-station DeskCameraCanvas across S1[1]+S1[2]+S1[3] = 408f
  const decreeStart = B1.startFrame + S1[1].startFrame;
  const decreeDur = S1[1].durationFrames + S1[2].durationFrames + S1[3].durationFrames;

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.22}
        silenceDips={[
          { startFrame: 1190, endFrame: 1208, fadeFrames: 5 },
          { startFrame: 1945, endFrame: 1963, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: three_orders (0..1225) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_09_glass_skyline.mp4"
          startFrom={8}
          mode="fullbleed"
          kicker="CHAPTER 07 · ADAM SMITH'S SURGICAL CEO DECREE"
          markerNote="Three executive orders signed straight from 1776."
        />
      </Sequence>

      {/* Continuous 3-station 6400px DeskCameraCanvas for Orders 1, 2, 3 */}
      <Sequence from={decreeStart} durationInFrames={decreeDur}>
        <DeskCameraCanvas
          worldWidth={6400}
          worldHeight={1600}
          keyframes={[
            { frame: 0, fx: 1020, fy: 620, zoom: 1.0 },
            { frame: 108, fx: 1020, fy: 620, zoom: 1.04 },
            { frame: 150, fx: 3180, fy: 620, zoom: 1.0 },
            { frame: 256, fx: 3180, fy: 620, zoom: 1.04 },
            { frame: 298, fx: 5340, fy: 620, zoom: 1.0 },
            { frame: decreeDur, fx: 5340, fy: 620, zoom: 1.03 },
          ]}
        >
          {/* Station 1: ORDER 01 */}
          <div style={{ position: "absolute", left: 220, top: 215, width: 1600 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, letterSpacing: 2.2, color: NBE_COLORS.ink }}>
              EXECUTIVE ORDER 01 OF 03 · SCALE PRESERVATION
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 12 }}>
              Keep Logistics &amp; AWS Cloud Canals Unified
            </div>
            <div style={{ marginTop: 34, backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.ink}`, padding: "34px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.96 }}>
                  KEEP $211.8B LOGISTICS + AWS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 25, color: NBE_COLORS.inkSoft, marginTop: 18, lineHeight: 1.4 }}>
                  Preserve division-of-labor shipping speed and modern cloud infrastructure so households keep low prices.
                </div>
              </div>
              <Img src={staticFile("media/nbe/server_rack_cutout.png")} style={{ width: 250 }} />
            </div>
          </div>

          {/* Station 2: ORDER 02 */}
          <div style={{ position: "absolute", left: 2380, top: 215, width: 1600 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, letterSpacing: 2.2, color: NBE_COLORS.red }}>
              EXECUTIVE ORDER 02 OF 03 · THE SURGICAL CUT
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 12 }}>
              Separate the Umpire From the 1P Merchant
            </div>
            <div style={{ marginTop: 34, backgroundColor: NBE_COLORS.ink, border: `4px solid ${NBE_COLORS.red}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "34px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96 }}>
                  RING-FENCE $269.3B 1P STORE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 25, color: "rgba(255,255,255,0.88)", marginTop: 18, lineHeight: 1.4 }}>
                  Spin off or structurally separate house brands so the platform writing search rules never competes with tenants.
                </div>
              </div>
              <Img src={staticFile("media/nbe/gavel_cutout.png")} style={{ width: 250 }} />
            </div>
          </div>

          {/* Station 3: ORDER 03 */}
          <div style={{ position: "absolute", left: 4540, top: 215, width: 1600 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, letterSpacing: 2.2, color: NBE_COLORS.red }}>
              EXECUTIVE ORDER 03 OF 03 · OPEN COMPETITION
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 12 }}>
              Unbundle Prime &amp; Scrap Anti-Discounting
            </div>
            <div style={{ marginTop: 34, backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.red}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "34px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.96 }}>
                  OPEN PRIME TO RIVAL SHIPPERS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 25, color: NBE_COLORS.inkSoft, marginTop: 18, lineHeight: 1.4 }}>
                  Untie the Prime badge from mandatory in-house warehouses so rivals compete strictly on speed and price.
                </div>
              </div>
              <Img src={staticFile("media/nbe/prime_box_cutout.png")} style={{ width: 260 }} />
            </div>
          </div>
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_01_conveyor_boxes.mp4"
          startFrom={64}
          mode="split"
          side="left"
          kicker="ORDER 01 · KEEP SCALE"
          markerNote="Households keep low prices & 24-hour speed."
        >
          <SafeKicker label="SURGICAL — NOT RECKLESS" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="3-PART CEO DECREE" sub="Keep scale · Sever the conflict" accent="ink" width={490}>
              3 ORDERS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Straight from 1776!" left={88} bottom={128} fontSize={42} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={206}>
              <SafeKicker label="THE SIGNED DAY-ONE EXECUTIVE ORDER" tone="red" left={88} top={112} />
              <ThermalReceipt
                header="CEO ADAM SMITH · DECREE"
                subHeader="SEATTLE HQ · DAY ONE DIRECTIVE"
                items={[
                  { label: "Order 1: Logistics + AWS", price: "KEEP" },
                  { label: "Order 2: Ring-Fence 1P", price: "SPLIT" },
                  { label: "Order 3: Unbundle Prime", price: "OPEN" },
                  { label: "Order 3b: Anti-Discounting", price: "SCRAP" },
                ]}
                circleIndex={1}
                circleStartFrame={16}
                printStartFrame={-20}
                footer="Pro-competition · Zero blind demolition"
                framesPerLine={1}
                x={130}
                y={215}
                width={730}
                rotationDeg={-1.3}
              />
              <ForensicStamp
                topLabel="SIGNED · CEO SMITH"
                text="APPROVED"
                subLabel="Three surgical orders from 1776"
                x={1060}
                y={330}
                width={580}
                startFrame={20}
                rotationDeg={-3}
              />
              <SourceBadge tag="CEO DECREE" text="Grounded in Book I, Book IV & Book V" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_06_server_cables.mp4"
          startFrom={42}
          mode="fullbleed"
          kicker="AWS CLOUD CANALS PRESERVED"
          markerNote="Keep the infrastructure scale — ban artificial lock-in."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={208}>
            <SafeKicker label="THE OFFICIAL STAMP" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/nbe/rubber_stamp_cutout.png"
              backgroundWord="DECREE"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={490}
              x={88}
              y={185}
              width={960}
              height={710}
              rotationDeg={-2}
            />
            <div style={{ position: "absolute", left: 1120, top: 270 }}>
              <HeroMetricCard tag="COMPETE ON MERIT" sub="Speed & price — never self-preference" accent="red" width={540}>
                OPEN FIELD
              </HeroMetricCard>
            </div>
            <SourceBadge tag="ORDER 03" text="Unbundle Prime badge · Scrap parity penalties" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[8].startFrame} durationInFrames={S1[8].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_08_container_port.mp4"
          startFrom={50}
          mode="fullbleed"
          kicker="LEVEL PLAYING FIELD"
          markerNote="Rival shippers and stores compete strictly on speed & price."
        />
      </Sequence>

      {/* ==================== BEAT 2: modern_lesson (1225..1979) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={211}>
            <SafeKicker label="SHATTERING THE CARTOON SMITH" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 108, top: 255, maxWidth: 1680 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.72)" }}>
                NOT ANTI-SCALE · NOT PRO-MONOPOLY
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 96, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.06, marginTop: 18 }}>
                Adam Smith was relentlessly{" "}
                <RedPenWrap mode="underline" startFrame={12} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>pro-competition.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 50, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 30 }}>
                Self-interest only serves the public when barriers stay low.
              </div>
            </div>
            <SourceBadge tag="CORE LESSON" text="The Invisible Hand requires open competition" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_03_antique_books.mp4"
          startFrom={54}
          mode="fullbleed"
          kicker="1776 -> 2026"
          markerNote="Nobody should own both the stadium and the scoreboard."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={213}>
              <SafeKicker label="FAR BEYOND AMAZON · THE 1776 TEST TODAY" tone="red" left={88} top={112} />
              <MarkerFlowDiagram
                title="Where Smith's Separation Test Hits Across Modern Big Tech"
                subtitle="Any digital arena where one firm acts as both rule-maker and competing seller"
                layout="triangle"
                nodes={[
                  { id: "a", label: "APP STORES", sub: "30% Toll vs. Own Apps", isRed: true },
                  { id: "d", label: "AD EXCHANGES", sub: "Auctioneer vs. Inventory", isRed: true },
                  { id: "c", label: "CLOUD RAILS", sub: "Open Highway vs. Lock-In" },
                ]}
                edges={[
                  { from: "a", to: "d", label: "UMPIRE + PLAYER", isRed: true },
                  { from: "d", to: "c", label: "OPEN ACCESS RULE" },
                  { from: "c", to: "a", label: "1776 TEST" },
                ]}
                x={88}
                y={205}
                width={1740}
                height={640}
                seed={213}
              />
              <SourceBadge tag="MODERN ECONOMY" text="App Stores · Digital Ad Exchanges · Cloud Rails" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_12_laptop_desk.mp4"
          startFrom={52}
          mode="split"
          side="right"
          kicker="STADIUM VS. SCOREBOARD"
          markerNote="The 1776 test reaches every digital platform."
        >
          <SafeKicker label="THE UNIVERSAL TEST" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="RULE OF OPEN MARKETS" sub="Own the stadium — or play in it" accent="ink" width={490}>
              PICK ONE
            </HeroMetricCard>
          </div>
          <SourceBadge tag="DISCLAIMER" text="Historical economic analysis only · Not advice" left={88} bottom={68} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={215}>
            <SafeKicker label="HISTORICAL ECONOMIC ANALYSIS" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="NOT BORING ECONOMICS · TRACK 3 AUDIT"
              filingMeta="1776 WEALTH OF NATIONS × AMZN FY25 10-K & Q3 2026 10-Q"
              excerptLines={[
                {
                  text: "Every company figure is drawn from audited SEC EDGAR filings; every rule from Adam Smith's 1776 text.",
                  highlightPhrase: "audited SEC EDGAR filings",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "This episode is historical economic analysis only — never financial, legal, or investment advice.",
                  highlightPhrase: "never financial, legal, or investment advice",
                  highlightColor: "red",
                  highlightFrame: 24,
                },
              ]}
              marginNote="Full primary citations linked in description."
              x={88}
              y={235}
              width={1060}
              rotationDeg={-0.7}
              startFrame={0}
            />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep09/adam_smith_bust_cutout.png"
              cutoutWidth={430}
              x={1185}
              y={195}
              width={660}
              height={690}
              callouts={[
                {
                  fromX: 470,
                  fromY: 250,
                  toX: 350,
                  toY: 230,
                  label: "Pro-competition!",
                  noteX: 430,
                  noteY: 180,
                  startFrame: 14,
                },
              ]}
            />
            <SourceBadge tag="PRIMARY SOURCES" text="All links verified in description" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={216}>
            <SafeKicker label="SPEAKING OF WILD THOUGHT EXPERIMENTS..." tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 110, top: 280, maxWidth: 1680 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 800, letterSpacing: 3, color: "rgba(255,255,255,0.88)" }}>
                NEXT TIME ON NOT BORING ECONOMICS
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 94, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.06, marginTop: 22 }}>
                What if your cash literally expired every 30 days?
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 52, fontWeight: 700, color: "#FFFFFF", marginTop: 32 }}>
                One European town actually ran it during the Great Depression...
              </div>
            </div>
            <SourceBadge tag="COMING NEXT · EP10" text="The Great Depression Expiring-Cash Experiment" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: next_tease (1979..2621) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_10_cash_counting.mp4"
          startFrom={42}
          mode="fullbleed"
          kicker="NEXT EPISODE · REAL HISTORY"
          markerNote="Cash that loses value every 30 days unless you spend it."
          badgeText="30 DAYS"
          badgeSub="Expiring Cash Experiment"
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={222}>
              <SafeKicker label="NEXT EPISODE DOSSIER · 1932" tone="red" left={88} top={112} />
              <ThermalReceipt
                header="EXPIRING CASH EXPERIMENT"
                subHeader="EUROPEAN TOWN · GREAT DEPRESSION"
                items={[
                  { label: "Currency Rule", price: "30-DAY STAMP" },
                  { label: "Hoarding Penalty", price: "EXPIRES" },
                  { label: "Velocity Shock", price: "SURGED" },
                  { label: "Central Bank Reaction", price: "STUNNED" },
                ]}
                circleIndex={3}
                circleStartFrame={16}
                printStartFrame={-20}
                footer="Next on Not Boring Economics"
                framesPerLine={1}
                x={140}
                y={220}
                width={730}
                rotationDeg={-1.4}
              />
              <ForensicStamp
                topLabel="EP10 PREVIEW"
                text="NEXT UP"
                subLabel="The town where money expired"
                x={1060}
                y={330}
                width={560}
                startFrame={18}
                rotationDeg={-3}
              />
              <SourceBadge tag="UP NEXT" text="Subscribe for the 1932 expiring-money audit" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_11_hundreds_fan.mp4"
          startFrom={36}
          mode="fullbleed"
          kicker="STUNNED CENTRAL BANKERS"
          markerNote="That's next on Not Boring Economics."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={224}>
            <SafeKicker label="FINAL TAKEAWAY · EP09" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 108, top: 270, maxWidth: 1660 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                THE 1776 RULE FOR MODERN MARKETS
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 86, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.08, marginTop: 20 }}>
                Open competition only survives when the referee has{" "}
                <span style={{ color: NBE_COLORS.red }}>zero financial stake</span> in who wins the game.
              </div>
            </div>
            <SourceBadge tag="NOT BORING ECONOMICS" text="EP09 · Adam Smith × Amazon" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={225}>
            <SafeKicker label="NOT BORING ECONOMICS · EP09 COMPLETE" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 130, top: 280, maxWidth: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.06 }}>
                Keep the scale. Open the tolls. Separate the referee.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28 }}>
                See you in the 1932 expiring-money experiment.
              </div>
            </div>
            <Img
              src={staticFile("media/ep09/adam_smith_bust_cutout.png")}
              style={{
                position: "absolute",
                right: 120,
                bottom: 95,
                width: 410,
                filter: "drop-shadow(0 20px 34px rgba(17,17,17,0.22))",
              }}
            />
            <SourceBadge tag="TRACK 3 AUDIT" text="Wealth of Nations (1776) × AMZN FY25 10-K" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
