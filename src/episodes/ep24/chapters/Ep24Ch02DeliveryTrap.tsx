import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerDonutChart, MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { DeliveryBottleneckTrapBoard } from "../../../components/nbe/DeliveryBottleneckTrapBoard";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep24Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp24Chapter, sliceSubShots } from "./chapterHelpers";

const CH02 = getEp24Chapter("ch02");
const B1 = getBeat(CH02, "futures_basics_you"); // 0..481 (481f)
const B2 = getBeat(CH02, "ninety_eight_myth"); // 481..1462 (981f)
const B3 = getBeat(CH02, "bet_delivery_bottleneck"); // 1462..2116 (654f)
const B4 = getBeat(CH02, "grower_squeeze_deal"); // 2116..2748 (632f)

const S1 = sliceSubShots(B1, 132); // [121, 120, 120, 120]
const S2 = sliceSubShots(B2, 142); // [141, 140, 140, 140, 140, 140, 140]
const S3 = sliceSubShots(B3, 142); // [131, 131, 131, 131, 130]
const S4 = sliceSubShots(B4, 132); // [127, 127, 126, 126, 126]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch01:
 * S1[0](121, broll_12_tractor_field) + S1[2](120, broll_04_harvest_crates)
 * + S2[1](140, broll_13_harvester) + S2[4](140, broll_06_winter_train)
 * + S3[1](131, broll_05_freight_farm) + S4[0](127, broll_14_highway_truck)
 * = 779f (28.3% of 2748f).
 */
export const brollDurationFrames = 779;

export const Ep24Ch02DeliveryTrap: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 14, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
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
        silenceDips={[{ startFrame: B3.startFrame - 16, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: futures_basics_you (0..481) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_12_tractor_field.mp4"
          mode="fullbleed"
          kicker="CHAPTER 02 · MICHIGAN GROWER BOOTS · AUTUMN 1955"
          badgeText="HARVEST IN SEPTEMBER"
          badgeSub="You pull onions from the soil in autumn — and store them through a freezing Midwest winter."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={212}>
            <SafeKicker label="HOW A FARMER'S FUTURES HEDGE WORKS · 3 STEPS" tone="red" />
            <MarkerFlowDiagram
              title="LOCKING IN YOUR *MARCH* PRICE IN SEPTEMBER"
              subtitle="Why legitimate Midwest onion growers sold futures contracts on the Chicago Mercantile Exchange"
              nodes={[
                { id: "harvest", label: "SEPT HARVEST", sub: "Put crop in storage" },
                { id: "hedge", label: "SELL MARCH FUTURES", sub: "Lock price on CME", isRed: true },
                { id: "winter", label: "WINTER RISK", sub: "Shielded from drops" },
                { id: "close", label: "CLOSE IN MARCH", sub: "Cash out or deliver" },
              ]}
              edges={[
                { from: "harvest", to: "hedge", label: "Price Insurance", isRed: true },
                { from: "hedge", to: "winter", label: "Oct-Feb" },
                { from: "winter", to: "close", label: "Settle" },
              ]}
              layout="horizontal"
              x={88}
              y={212}
              width={1744}
              height={620}
              startFrame={2}
            />
            <SourceBadge tag="FUTURES 101" text="Commercial Short Hedging on the CME Floor" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_04_harvest_crates.mp4"
          mode="fullbleed"
          kicker="STORING THROUGH WINTER · MARCH UNCERTAINTY"
          badgeText="PRICE INSURANCE"
          badgeSub="Selling a futures contract lets a grower lock in today's March price months ahead of time."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/onion_sack_cutout.png"
            label="SEPT -> MAR"
            sublabel="Lock winter price!"
            position="top-right"
            startFrame={8}
            durationFrames={100}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={214}>
            <SafeKicker label="THE HIDDEN ANCHOR · PHYSICAL CHICAGO DELIVERY" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 220, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Paper Contracts Still Obey{" "}
                <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Physical</span>
                </RedPenWrap>{" "}
                Warehouses.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 22, lineHeight: 1.06 }}>
                Most traders settle for cash before expiry — until someone refuses to let them out!
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/onion_sack_cutout.png"
              tag="THE CME RULEBOOK"
              caption="March contracts settled strictly via approved cold-storage warehouses inside Chicago."
              left={88}
              bottom={126}
              width={780}
            />
            <SourceBadge tag="CME DELIVERY" text="Single-City Physical Settlement Anchor" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: ninety_eight_myth (481..1462) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <ForensicMapCanvas
            eyebrow="DELIVERY GEOGRAPHY · FALL 1955"
            title="TWO INSIDERS CONVERGE ON ONE DELIVERY HUB"
            surface="cream"
            center={[-82.0, 42.0]}
            scale={1750}
            pins={[
              { name: "VINCENT KOSUGA", lon: -74.4, lat: 41.4, tag: "New York Grower", labelSide: "right", revealFrame: 4 },
              { name: "MICHIGAN GROWERS", lon: -85.4, lat: 43.0, tag: "Western MI Storage", labelSide: "top", revealFrame: 12 },
              { name: "CHICAGO COLD STORAGE", lon: -87.6, lat: 41.9, tag: "98% LOCKED (~1,000 CARS)", isRed: true, labelSide: "left", revealFrame: 18 },
            ]}
            arcs={[
              { from: [-74.4, 41.4], to: [-87.6, 41.9], label: "Kosuga Capital", startFrame: 8, durationFrames: 24 },
              { from: [-85.4, 43.0], to: [-87.6, 41.9], label: "Hedger Flow", startFrame: 16, durationFrames: 24 },
            ]}
          >
            <SourceBadge tag="USDA CEA" text="NY Grower (Kosuga) + Chicago Dealer (Siegel)" right={88} bottom={84} />
          </ForensicMapCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_13_harvester.mp4"
          mode="fullbleed"
          kicker="FACT-CHECKING THE VIRAL LEGEND · OCT 15, 1955"
          badgeText="NOT ALL U.S. ONIONS"
          badgeSub="Nationwide U.S. farms held ~32,000 carloads — Kosuga & Siegel didn't buy the entire country."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="U.S. CROP vs CHICAGO VAULTS"
            unitLabel="CARLOADS (WORKING 1960)"
            bars={[
              { label: "Total U.S. Onion Crop", value: 32000, displayValue: "~32,000 cars" },
              { label: "Chicago Cold Storage Lock", value: 1000, displayValue: "~1,000 cars (98% hub!)", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={10}
            durationFrames={118}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={223}>
            <SafeKicker label="THE REAL 98% NUMBER · CHICAGO DELIVERABLE STORAGE" tone="red" />
            <MarkerDonutChart
              title="98% OF *CHICAGO'S* DELIVERABLE ONIONS"
              subtitle="USDA records show ~1,000 rail carloads (~30M lbs) locked inside exchange-approved Chicago sheds"
              slices={[
                { label: "Kosuga & Siegel (~1,000 carloads / 30M lbs)", value: 98, displayValue: "98%", isRed: true },
                { label: "All Other Chicago Deliverable Stock", value: 2, displayValue: "2%" },
              ]}
              centerLabel="98%"
              centerSub="CHICAGO VAULTS"
              x={88}
              y={184}
              width={1660}
              height={720}
              startFrame={2}
              seed={242}
            />
            <SourceBadge tag="USDA RECORD" text="~30M lbs (~1,000 carloads) inside Chicago Cold Storage" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={224}>
            <SafeKicker label="SCALE OF THE HOARD · 30 MILLION POUNDS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 214, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                One Thousand Rail Carloads Parked at the Exchange&apos;s Doorstep.
              </div>
              <div style={{ marginTop: 32 }}>
                <SplitFlapCounterNBE
                  label="KOSUGA & SIEGEL CHICAGO DELIVERABLE HOARD"
                  fromValue="1,000 BOXCARS"
                  toValue="30,000,000 LBS"
                  flipFrame={14}
                  flipDuration={14}
                  tone="red"
                  width={780}
                  fontSize={62}
                />
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 248 }}>
              <HeroMetricCard tag="DELIVERABLE SUPPLY SHARE" sub="Right at CME's physical door" accent="light" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={12} padY={10} color={NBE_COLORS.red}>
                  <span>98%</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="FALL 1955" text="Kosuga + Siegel Accumulated Deliverable Stock" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_06_winter_train.mp4"
          mode="fullbleed"
          kicker="WINTER RAIL LOGISTICS · CHICAGO COLD STORAGE"
          badgeText="~1,000 RAIL CARLOADS"
          badgeSub="By locking deliverable cold storage inside Chicago, two traders controlled every contract's exit."
          brightness={1.04}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={226}>
            <SafeKicker label="THE LEVERAGE MULTIPLIER · 3% OF CROP = 98% OF PIT" tone="red" />
            <MarkerSplitBar
              title="CONTROL *~3%* OF U.S. SUPPLY — LOCK *98%* OF DELIVERY"
              subtitle="Why single-city physical delivery lets a modest stockpile corner an entire national futures board"
              segments={[
                { label: "Locked Chicago Deliverable Sheds (98% of Settlement Pool)", value: 98, displayValue: "98% LOCK", isRed: true },
                { label: "Free Float (2%)", value: 2, displayValue: "2%" },
              ]}
              x={88}
              y={196}
              width={1744}
              height={340}
              startFrame={2}
            />
            <CutoutSpecimenStrip
              src="media/nbe/onion_sack_cutout.png"
              tag="WHY THE MYTH MISSES THE REAL LESSON"
              caption="You don't need every onion in America — you only need the onions sitting inside the delivery city."
              left={88}
              bottom={124}
              width={860}
            />
            <SourceBadge tag="WORKING (1960)" text="32,000 U.S. Carloads vs ~1,000 Chicago Deliverable" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={227}>
            <SafeKicker label="THE CLEARINGHOUSE BOARD · NEXT BEAT" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 236, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                Watch What Happens When Two Men Shut the Delivery Faucet.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.95)", marginTop: 22 }}>
                Here is the exact two-stage clearinghouse trap on one board...
              </div>
            </div>
            <ForensicStamp
              topLabel="STAGE 1 -> STAGE 2"
              text="THE CHOKEPOINT"
              subLabel="SQUEEZE LONG · FLIP SHORT"
              x={1245}
              y={356}
              width={560}
              rotationDeg={-3.5}
              startFrame={8}
            />
            <SourceBadge tag="PROTOTYPE BOARD" text="Delivery Bottleneck Trap Ledger" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: bet_delivery_bottleneck (1462..2116) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={231}>
              <div style={{ position: "absolute", left: 88, top: 76 }}>
                <DeliveryBottleneckTrapBoard width={1744} startFrame={-18} stampFrame={14} />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_05_freight_farm.mp4"
          mode="fullbleed"
          kicker="THE SHORT-SELLER TRAP · NO ONIONS TO DELIVER"
          badgeText="FAUCET HELD SHUT"
          badgeSub="Sold a futures contract and can't find onions in Chicago? You have to buy back at their price."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1080}
            y={250}
            width={680}
            height={320}
            label="CHICAGO DELIVERY CHOKEPOINT"
            startFrame={10}
            durationFrames={108}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={233}>
            <SafeKicker label="STAGE 1 SQUEEZE · DEFENDING $2.75 WINTER PRICES" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="RIVAL SHORT SELLERS (TRAPPED)"
              leftValue={2}
              leftSuffix="%"
              leftSub="Only ~2% free deliverable stock left in Chicago — forced to pay whatever Kosuga & Siegel demand"
              unitCount={8}
              unitShape="card"
              rightEyebrow="AUGUST 1955 WHOLESALE PEAK"
              rightStat="$2.75"
              rightSub="Defending steep winter quotes turned paper shorts into captive buyers across the CME pit"
              rightCutoutSrc="media/nbe/onion_sack_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="STAGE 1" text="Defending Steep Winter Prices Across the CME Pit" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={234}>
            <SafeKicker label="THE SQUEEZE MECHANIC · BUY BACK OR DEFAULT" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 204, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.03 }}>
                No Onions in Chicago?{" "}
                <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Pay</span>
                </RedPenWrap>{" "}
                Whatever They Demand.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 22, lineHeight: 1.06 }}>
                Defending $2.75 bags squeezed rival short sellers across the pit — and handed the pair massive leverage over Midwest farmers!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 236 }}>
              <HeroMetricCard tag="AUGUST 1955 PEAK PRICE" sub="Defended by holding the Chicago faucet shut" accent="red" width={490}>
                <RedPenWrap mode="circle" startFrame={10} padX={12} padY={10} color="#FFFFFF">
                  <span>$2.75</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/onion_sack_cutout.png"
              tag="STAGE 1 LEVERAGE"
              caption="Holding 98% of Chicago deliverable sheds turned every rival short position into a captive buyer."
              left={88}
              bottom={124}
              width={820}
            />
            <SourceBadge tag="FALL 1955" text="Wholesale Peak ~$2.75/50-lb Bag · Rival Shorts Trapped" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={235}>
            <SafeKicker label="NOW WATCH WHO THEY TARGETED NEXT..." tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 1100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                They Turned That Leverage Straight Onto Midwest Farmers.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.95)", marginTop: 22 }}>
                &ldquo;Buy our Chicago stockpile — or we dump it and crush your crop!&rdquo;
              </div>
            </div>
            <ForensicStamp
              topLabel="NOVEMBER 1955"
              text="13 GROWERS BLINKED"
              subLabel="BOUGHT ~287 CARLOADS DIRECT"
              x={1245}
              y={356}
              width={560}
              rotationDeg={-3.5}
              startFrame={10}
            />
            <SourceBadge tag="SCOTUS FILE" text="Kelly v. Kosuga · 358 U.S. 516 (1959)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: grower_squeeze_deal (2116..2748) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_14_highway_truck.mp4"
          mode="fullbleed"
          kicker="NOVEMBER 1955 · MIDWEST GROWER SHOWDOWN"
          badgeText="BUY OR WE DUMP!"
          badgeSub="Kosuga & Siegel warned growers they'd dump their Chicago mountain unless farmers bought inventory."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={242}>
            <SafeKicker label="U.S. SUPREME COURT FACT RECORD · 358 U.S. 516" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="KELLY v. KOSUGA · 358 U.S. 516 · CASE BACKGROUND"
              filingMeta="NOVEMBER 1955 CHICAGO GROWER PURCHASE AGREEMENT"
              excerptLines={[
                {
                  text: "Kosuga & Siegel threatened to deliver ~1,000 carloads onto the futures exchange to depress prices unless growers bought onions.",
                  highlightPhrase: "deliver ~1,000 carloads",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Thirteen Midwest growers agreed to purchase 285–287 carloads, including Michigan grower Jack Kelly (50 carloads).",
                  highlightPhrase: "Jack Kelly (50 carloads)",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
                {
                  text: "In return, Kosuga & Siegel promised not to deliver their remaining Chicago stockpile onto the futures market.",
                },
              ]}
              marginNote="Remember Jack Kelly's 50 carloads — he comes back in Ch04!"
              x={150}
              y={214}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="358 U.S. 516" text="U.S. Supreme Court Record · Kelly v. Kosuga (1959)" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={243}>
              <SafeKicker label="THE FARMER BUY-IN · DEFENDING THE MARKET" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 214, width: 1080 }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                  13 Growers Bought Nearly{" "}
                  <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                    <span>290 Carloads</span>
                  </RedPenWrap>
                  .
                </div>
                <div style={{ marginTop: 32 }}>
                  <SplitFlapCounterNBE
                    label="MICHIGAN GROWER JACK KELLY'S PERSONAL BET"
                    fromValue="13 GROWERS"
                    toValue="KELLY: 50 CARS"
                    flipFrame={12}
                    flipDuration={14}
                    tone="red"
                    width={760}
                    fontSize={62}
                  />
                </div>
              </div>
              <ForensicStamp
                topLabel="THE HANDSHAKE"
                text="287 CARS SOLD"
                subLabel="13 GROWERS · KELLY TOOK 50"
                x={1245}
                y={350}
                width={560}
                rotationDeg={-3.5}
                startFrame={10}
              />
              <CutoutSpecimenStrip
                src="media/nbe/onion_sack_cutout.png"
                tag="THE HANDSHAKE DEAL"
                caption="Farmers bought ~287 carloads so Kosuga & Siegel would keep the remaining mountain off the CME floor."
                left={88}
                bottom={124}
                width={820}
              />
              <SourceBadge tag="NOV 1955" text="285–287 Carloads Sold to 13 Growers" right={88} bottom={84} dark />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={244}>
            <SafeKicker label="THE PROMISE vs WHAT CAME NEXT" tone="red" />
            <MarkerFlowDiagram
              title="THE HANDSHAKE THAT *SET UP* THE CRASH"
              subtitle="Growers absorbed nearly 290 carloads — trusting Kosuga & Siegel to keep Chicago locked"
              nodes={[
                { id: "threat", label: "DUMP THREAT", sub: "1,000 Chicago Cars" },
                { id: "buy", label: "13 GROWERS BUY", sub: "~287 Carloads" },
                { id: "promise", label: "HOLD PROMISE", sub: "Keep Stock Off Pit", isRed: true },
              ]}
              edges={[
                { from: "threat", to: "buy", label: "Coerced" },
                { from: "buy", to: "promise", label: "Deal Struck", isRed: true },
              ]}
              layout="horizontal"
              x={88}
              y={220}
              width={1744}
              height={600}
              startFrame={2}
            />
            <SourceBadge tag="USDA CEA" text="Docket 72 · Non-Delivery Agreement" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={245}>
            <SafeKicker label="NEXT CHAPTER · THE DOUBLE-CROSS" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 244, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                They Promised Not to Dump. Then They Flipped Massively Short.
              </div>
            </div>
            <ForensicStamp
              topLabel="CHAPTER 03 NEXT"
              text="THE DOUBLE-CROSS"
              subLabel="1,161 SHORT CARS · IOWA ILLUSION"
              x={1245}
              y={356}
              width={560}
              rotationDeg={-3.5}
              startFrame={8}
            />
            <SourceBadge tag="EP24 · CH03" text="The Double-Cross and the Iowa Illusion" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
