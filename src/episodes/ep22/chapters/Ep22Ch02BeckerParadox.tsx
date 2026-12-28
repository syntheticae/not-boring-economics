import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerDonutChart, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep22Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp22Chapter, sliceSubShots } from "./chapterHelpers";

const CH02 = getEp22Chapter("ch02");
const B1 = getBeat(CH02, "textbook_pricing_rule"); // 0..548 (548f)
const B2 = getBeat(CH02, "becker_1991_paper"); // 548..1142 (594f)
const B3 = getBeat(CH02, "social_proof_cliff"); // 1142..2057 (915f)
const B4 = getBeat(CH02, "rolex_supply_discipline"); // 2057..2728 (671f)

const S1 = sliceSubShots(B1, 138); // 4 shots: [137, 137, 137, 137]
const S2 = sliceSubShots(B2, 125); // 5 shots: [119, 119, 119, 119, 118]
const S3 = sliceSubShots(B3, 135); // 7 shots: [131, 131, 131, 131, 131, 130, 130]
const S4 = sliceSubShots(B4, 138); // 5 shots: [135, 134, 134, 134, 134]

/**
 * 8 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](137, broll_07_bright_desk) + S1[2](137, broll_05_cash_count)
 * + S2[1](119, broll_01_watch_green) + S2[4](118, broll_04_cash_fan)
 * + S3[1](131, broll_14_pocket_watches) + S3[4](131, broll_03_gold_movement)
 * + S4[0](135, broll_13_boardroom_charts) + S4[3](134, broll_12_lake_geneva) = 1042f (38.2% of 2728f).
 */
export const brollDurationFrames = 1042;

export const Ep22Ch02BeckerParadox: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 16, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: textbook_pricing_rule (0..548) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_07_bright_desk.mp4"
          mode="fullbleed"
          kicker="CHAPTER 02 · ECONOMICS 101 VS LUXURY"
          badgeText="THE TEXTBOOK RULE"
          badgeSub="When buyers line up around the block, raise prices until the line disappears."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="SURGE PRICING"
            sublabel="Airlines · Hotels · Concerts"
            position="top-right"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={202}>
            <SafeKicker label="STANDARD MARKET CLEARING · ECON 101" tone="ink" />
            <ThermalReceipt
              header="DYNAMIC SURGE PRICING"
              subHeader="HOW NORMAL MARKETS CLEAR"
              items={[
                { label: "PEAK AIRLINE SEATS", price: "2.8× FARE" },
                { label: "WEEKEND HOTELS", price: "2.4× RATE" },
                { label: "CONCERT TICKET APPS", price: "LIVE SURGE" },
                { label: "REMAINING QUEUE", price: "0 PEOPLE" },
              ]}
              circleIndex={3}
              circleStartFrame={10}
              printStartFrame={-40}
              x={88}
              y={214}
              width={810}
              rotationDeg={-0.9}
              footer="SO WHY DOESN'T ROLEX DOUBLE THE DAYTONA STICKER?"
            />
            <div style={{ position: "absolute", right: 88, top: 238 }}>
              <HeroMetricCard tag="DAYTONA PUZZLE" sub="Trades 2× retail outside today" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>$30K+</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_05_cash_count.mp4"
          mode="fullbleed"
          kicker="LEFT ON THE TABLE?"
          badgeText="2× RESALE TAG"
          badgeSub="If a steel Daytona sells instantly for double, why keep retail at $16,900?"
        >
          <BrollRedMarkerSpotNBE
            x={940}
            y={320}
            width={460}
            height={170}
            label="Why not raise retail 2×?"
            startFrame={10}
            durationFrames={110}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={204}>
            <SafeKicker label="THE MULTIBILLION-DOLLAR QUESTION" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1030 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Why Leave{" "}
                <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Billions</span>
                </RedPenWrap>{" "}
                of Spread on the Table?
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                A 1991 Nobel-winning economist solved the exact math behind permanent lines!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 228 }}>
              <SplitFlapCounterNBE
                label="STEEL DAYTONA STICKER TEST"
                fromValue="$16,900 TAG"
                toValue="QUEUE = ASSET"
                flipFrame={20}
                flipDuration={14}
                tone="red"
                width={470}
                fontSize={52}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep22/steel_watch_cutout.png"
              tag="NOBEL ECONOMIC PARADOX"
              caption="Gary S. Becker (1991 JPE): when queues create value, clearing the line destroys demand."
              left={88}
              bottom={124}
              width={680}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: becker_1991_paper (548..1142) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={211}>
              <SafeKicker label="PRIMARY ACADEMIC ARCHIVE · JPE 1991" tone="ink" />
              <EvidenceHighlightCard
                sourceHeader="JOURNAL OF POLITICAL ECONOMY · VOL. 99, NO. 5 (1991)"
                filingMeta="GARY S. BECKER (1992 NOBEL LAUREATE) · PP. 1109–1116"
                excerptLines={[
                  {
                    text: "Why do popular restaurants, hit Broadway shows, and luxury icons refuse to",
                    highlightPhrase: "refuse to",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "raise prices despite permanent queues? Because individual demand rises",
                    highlightPhrase: "individual demand rises",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                  {
                    text: "directly with the visible excess demand of everyone else waiting outside.",
                  },
                ]}
                marginNote="The crowd IS the demand!"
                x={140}
                y={220}
                width={1420}
                startFrame={-8}
              />
              <SourceBadge tag="BECKER 1991" text="Journal of Political Economy 99(5): 1109–1116" left={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_01_watch_green.mp4"
          mode="fullbleed"
          kicker="SOCIAL-PROOF DEMAND · BECKER MECHANISM"
          badgeText="STATUS EXTERNALITY"
          badgeSub="When your desire rises because others can't get it, normal economics flips."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep22/watch_box_cutout.png"
            label="SOCIAL PROOF"
            sublabel="Others want it = you want it!"
            position="top-right"
            startFrame={8}
            durationFrames={96}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={213}>
            <SafeKicker label="THE FLIPPED DEMAND CURVE · BECKER (1991)" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 210 }}>
              <StagedMarkerLineChart
                title="Normal Commodity vs. Becker Social-Proof Status Demand"
                subtitle="STATUS DEMAND RISES WITH SCARCITY — THEN SNAPS OFF A CLIFF IF OVERPRICED"
                surface="cream"
                width={1720}
                height={660}
                maxValue={118}
                calloutText="Queue gone → demand snaps!"
                calloutFrame={22}
                series={[
                  {
                    name: "Normal Good (Downward)",
                    isRed: false,
                    revealStartFrame: 0,
                    revealDurationFrames: 12,
                    points: [
                      { label: "Low Price", value: 88, displayValue: "High" },
                      { label: "Fair MSRP", value: 60, displayValue: "Mid" },
                      { label: "High Tag", value: 44, displayValue: "Low" },
                      { label: "Surge 2×", value: 34, displayValue: "Clears" },
                    ],
                  },
                  {
                    name: "Becker Status Good (Upward → Cliff)",
                    isRed: true,
                    revealStartFrame: 4,
                    revealDurationFrames: 18,
                    points: [
                      { label: "Low Price", value: 42, displayValue: "Line" },
                      { label: "Fair MSRP", value: 86, displayValue: "Hot" },
                      { label: "High Tag", value: 98, displayValue: "Peak Wait" },
                      { label: "Surge 2×", value: 10, displayValue: "CLIFF!" },
                    ],
                  },
                ]}
              />
            </div>
            <SourceBadge tag="BECKER 1991" text="Social Influences on Price (JPE) · Conceptual Curve" left={88} bottom={62} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={214}>
            <SafeKicker label="WHY THE DEMAND CURVE FLIPS UPWARD" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                When Everyone Wants What Nobody Can{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Walk In</span>
                </RedPenWrap>{" "}
                and Buy...
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                The velvet rope stops being friction — it becomes the prestige badge itself!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="BECKER PROOF" sub="Excess demand fuels status" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>QUEUE</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/queue_dispenser_cutout.png"
              tag="VISIBLE WAITLIST"
              caption="Restaurants, Broadway shows, and steel sports watches obey the same social math."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_04_cash_fan.mp4"
          mode="fullbleed"
          kicker="THE DANGEROUS TIPPING POINT"
          badgeText="OVERPRICE = CRASH"
          badgeSub="Push the sticker too far and the waiting line disappears overnight."
        />
      </Sequence>

      {/* ==================== BEAT 3: social_proof_cliff (1142..2057) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={221}>
              <SafeKicker label="THE SOCIAL-PROOF CLIFF · ASYMMETRIC RISK" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 224, width: 1030 }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                  Once Every Shelf Sits Full on a Quiet{" "}
                  <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                    <span>Tuesday,</span>
                  </RedPenWrap>{" "}
                  the Magic Snaps.
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                  Nobody brags about buying a watch collecting dust in a mall display case!
                </div>
              </div>
              <div style={{ position: "absolute", right: 88, top: 226 }}>
                <HeroMetricCard tag="PRESTIGE TRAP" sub="Easy to go 'out' — brutal to recover" accent="red" width={480}>
                  <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                    <span>IN → OUT</span>
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep22/steel_watch_cutout.png"
                tag="BECKER'S WARNING"
                caption="Flipping from scarce 'in' icon to abundant 'out' shelf item destroys decades of pricing power."
                left={88}
                bottom={132}
                width={680}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_14_pocket_watches.mp4"
          mode="fullbleed"
          kicker="PRESTIGE FRAGILITY · BRAND MEMORY"
          badgeText="DUST ON THE SHELF"
          badgeSub="Abundance kills the bragging rights that justify five-figure steel watches."
        >
          <BrollFloatingStatChartNBE
            title="BRAND PERCEPTION FLIP"
            unitLabel="STATUS INDEX"
            bars={[
              { label: "Waitlist Icon", value: 94, displayValue: "COVETED", isRed: true },
              { label: "Full Mall Shelf", value: 28, displayValue: "COLD" },
            ]}
            position="top-right"
            tone="paper"
            startFrame={10}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <DeskCameraCanvas
          worldWidth={2400}
          worldHeight={1320}
          keyframes={[
            { frame: 0, fx: 960, fy: 600, zoom: 0.96 },
            { frame: 65, fx: 1360, fy: 640, zoom: 1.04 },
            { frame: 128, fx: 1460, fy: 660, zoom: 1.06 },
          ]}
        >
          <ThermalReceipt
            header="GARY BECKER (1991 JPE)"
            subHeader="SINGLE-PERIOD QUEUE PROOF"
            items={[
              { label: "VISIBLE EXCESS DEMAND", price: "SIGNALS STATUS" },
              { label: "RAISE PRICE TO CLEAR", price: "KILLS QUEUE" },
              { label: "RECOVERY COST", price: "DECADES LOST" },
            ]}
            circleIndex={1}
            circleStartFrame={8}
            printStartFrame={-45}
            x={160}
            y={220}
            width={760}
            rotationDeg={-1.2}
            footer="WAITLIST ACTS AS SOCIAL INSURANCE"
          />
          <EvidenceHighlightCard
            sourceHeader="AMERICAN ECONOMIC ASSOCIATION · 2024 CONFERENCE PAPER"
            filingMeta="OKHUNJANOV, MCCLUSKEY & MITTELHAMMER · 'UNDERPRICING & PERCEIVED SCARCITY'"
            excerptLines={[
              {
                text: "Dynamic multi-period optimization proves setting official retail prices",
                highlightPhrase: "official retail prices",
                highlightColor: "red",
                highlightFrame: 22,
              },
              {
                text: "visibly below secondary resale levels raises future willingness-to-pay,",
                highlightPhrase: "raises future willingness-to-pay",
                highlightColor: "red",
                highlightFrame: 42,
              },
              {
                text: "maximizing cumulative long-run profits over years instead of one quarter.",
              },
            ]}
            marginNote="Underpricing TODAY raises tomorrow's demand!"
            x={1020}
            y={260}
            width={1180}
            startFrame={10}
          />
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={224}>
            <SafeKicker label="2024 AEA DYNAMIC PROOF · MULTI-YEAR PAYOFF" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="UNDERPRICING AND PERCEIVED SCARCITY (AEA 2024)"
              filingMeta="BOTIR OKHUNJANOV · JILL MCCLUSKEY · RON MITTELHAMMER"
              excerptLines={[
                {
                  text: "Keeping primary sticker prices visibly beneath secondary clearing rates",
                  highlightPhrase: "visibly beneath secondary clearing rates",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "sustains persistent excess demand — lifting buyer willingness-to-pay",
                  highlightPhrase: "lifting buyer willingness-to-pay",
                  highlightColor: "red",
                  highlightFrame: 18,
                },
                {
                  text: "for years down the road across every future catalog release.",
                },
              ]}
              marginNote="Intentional gap = compound brand equity!"
              x={140}
              y={222}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="AEA 2024" text="Okhunjanov, McCluskey & Mittelhammer (2024)" left={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_03_gold_movement.mp4"
          mode="fullbleed"
          kicker="COMPOUNDING DESIRE · YEAR AFTER YEAR"
          badgeText="LONG-RUN PAYOFF"
          badgeSub="A visible secondary premium makes every buyer value the retail badge even higher."
        >
          <ContrastPenTag
            text="Retail < Resale = permanent brand heat!"
            left={88}
            bottom={84}
            fontSize={42}
            tone="red"
            startFrame={10}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={226}>
            <SafeKicker label="THE ROLEX EXECUTION · 2025 RESULTS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1030 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Fewer Watches Shipped.{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Higher</span>
                </RedPenWrap>{" "}
                Revenue Record.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                Watch how Geneva played Gary Becker&apos;s exact curve in 2025!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="2025 VOLUME CUT" sub="2nd straight annual trim — +4% sales!" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>−2%</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep22/watch_box_cutout.png"
              tag="PRICING POWER IN ACTION"
              caption="Trimmed shipments 2% YoY while average price climbed +6% to CHF 14,000 wholesale."
              left={88}
              bottom={132}
              width={680}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={227}>
            <SafeKicker label="ROLEX 2025 REVENUE BRIDGE (EST.)" tone="ink" />
            <MarkerWaterfallChart
              title="How Cutting Units (−2%) Still Drove Record Revenue (+4%)"
              subtitle="MORGAN STANLEY & LUXECONSULT ESTIMATES (2024 → 2025 WHOLESALE CHF)"
              steps={[
                { label: "2024 Base", delta: 10.58, displayValue: "10.58B", kind: "start" },
                { label: "Unit Trim (−2%)", delta: -0.21, displayValue: "−0.21B", kind: "negative" },
                { label: "Price / Mix (+6%)", delta: 0.63, displayValue: "+0.63B", kind: "positive", isRed: true },
                { label: "2025 Record", delta: 11.0, displayValue: "11.00B", kind: "total", isRed: true },
              ]}
              x={88}
              y={212}
              width={1720}
              height={640}
              startFrame={-12}
            />
            <SourceBadge tag="ESTIMATE" text="Morgan Stanley & LuxeConsult Ninth Annual Report (Feb 2026)" left={88} bottom={62} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: rolex_supply_discipline (2057..2728) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep22/broll/broll_13_boardroom_charts.mp4"
            mode="fullbleed"
            kicker="SWISS WATCH INDUSTRY DOMINANCE · 2025"
            badgeText="33% OF SWITZERLAND"
            badgeSub="One private brand outweighs the next several Swiss watchmakers combined."
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep22/steel_watch_cutout.png"
              label="1/3 OF SWISS VALUE"
              sublabel="32.9% market share!"
              position="top-right"
              startFrame={10}
              durationFrames={112}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={232}>
            <SafeKicker label="SWISS WATCH MARKET SHARE BY VALUE (2025 EST.)" tone="ink" />
            <MarkerDonutChart
              title="Rolex Alone Captures ~33% of All Swiss Watch Value"
              subtitle="MORGAN STANLEY & LUXECONSULT TOP 50 SWISS BRANDS (FEB 2026)"
              centerLabel="~33%"
              centerSub="ROLEX SHARE"
              slices={[
                { label: "Rolex (CHF 11.0B)", value: 33, displayValue: "33%", isRed: true },
                { label: "Cartier + AP + Patek + Omega", value: 32, displayValue: "32%" },
                { label: "All Other Swiss Brands (300+)", value: 35, displayValue: "35%" },
              ]}
              x={88}
              y={204}
              width={1620}
              height={660}
              startFrame={-14}
            />
            <SourceBadge tag="FEB 2026" text="Morgan Stanley & LuxeConsult Ninth Annual Report" left={88} bottom={62} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={233}>
            <SafeKicker label="ESTIMATED RETAIL FOOTPRINT · LUXURY VS BIG TECH" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="EST. ROLEX RETAIL VALUE (2025)"
              leftValue={20.6}
              leftPrefix="$"
              leftSuffix="B"
              leftDecimals={1}
              leftSub="Each tile = ~$320M est. retail footprint (CHF 16.06B · ~1.15M units)"
              unitCount={64}
              unitShape="box"
              rightEyebrow="APPLE WATCH BENCHMARK"
              rightStat="~$19B"
              rightSub="Rolex implied retail footprint edges past Apple Watch!"
              rightCutoutSrc="media/nbe/cash_brick_cutout.png"
              startFrame={-10}
              slamFrame={16}
              y={178}
              height={740}
            />
            <SourceBadge tag="ANALYST EST." text="Morgan Stanley Implied Retail Value vs Apple Watch Estimate (2026)" left={88} bottom={62} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_12_lake_geneva.mp4"
          mode="fullbleed"
          kicker="DISCIPLINE AT MASSIVE SCALE"
          badgeText="SMALLER SUPPLY · BIGGER BILL"
          badgeSub="Yet if Rolex isn't selling directly to you — who actually controls the waitlist?"
        >
          <ContrastPenTag
            text="Wait: 90%+ of stores aren't even owned by Rolex!"
            left={88}
            bottom={84}
            fontSize={40}
            tone="red"
            startFrame={10}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={235}>
            <SafeKicker label="NEXT CHAPTER · INSIDE THE DEALER SAFE" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                The Queue Protects the{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Brand.</span>
                </RedPenWrap>{" "}
                Now Watch Who Monetizes It.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Step behind the marble counter of an independent authorized dealer!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="INDEPENDENT DOORS" sub="Of ~1,360 boutiques worldwide" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>90%+</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep22/steel_watch_cutout.png"
              tag="CHAPTER 03 TEASE"
              caption="Opening the real public accounts of Watches of Switzerland Group (£1.83B)."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
