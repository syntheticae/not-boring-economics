import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep24Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp24Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp24Chapter("ch03");
const B1 = getBeat(CH03, "secret_short_flip"); // 0..667 (667f)
const B2 = getBeat(CH03, "iowa_repack_loop"); // 667..1483 (816f)
const B3 = getBeat(CH03, "march_1956_crash"); // 1483..2014 (531f)
const B4 = getBeat(CH03, "empty_bag_math"); // 2014..2646 (632f)

const S1 = sliceSubShots(B1, 134); // [134, 134, 133, 133, 133]
const S2 = sliceSubShots(B2, 138); // [136, 136, 136, 136, 136, 136]
const S3 = sliceSubShots(B3, 134); // [133, 133, 133, 132]
const S4 = sliceSubShots(B4, 132); // [127, 127, 126, 126, 126]

/**
 * 7 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch02:
 * S1[0](134, broll_08_trading_desk) + S1[3](133, broll_03_chicago_skyline)
 * + S2[0](136, broll_01_onion_slice) + S2[2](136, broll_07_freight_curve) + S2[4](136, broll_02_farm_crate)
 * + S3[1](133, broll_16_onion_chop) + S4[1](127, broll_09_dollar_count)
 * = 935f (35.3% of 2646f).
 */
export const brollDurationFrames = 935;

export const Ep24Ch03ShortReversal: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 22, src: "audio/sfx/sub_drop.wav", volume: 0.22, durationFrames: 20 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 16, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: secret_short_flip (0..667) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_08_trading_desk.mp4"
          mode="fullbleed"
          kicker="CHAPTER 03 · BEHIND CLOSED BROKERAGE ACCOUNTS"
          badgeText="THE SECRET SHORT FLIP"
          badgeSub="Instead of sitting tight on high prices, Kosuga & Siegel flipped from bulls to massive short sellers."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={312}>
            <SafeKicker label="FEBRUARY 15, 1956 · USDA CEA AUDIT" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 214, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                Over 1,100 Short Carloads in One Delivery Month.
              </div>
              <div style={{ marginTop: 32 }}>
                <SplitFlapCounterNBE
                  label="MARCH 1956 CONTRACT SHORT POSITION (FEB 15)"
                  fromValue="BULL CORNER"
                  toValue="1,161 SHORTS"
                  flipFrame={12}
                  flipDuration={14}
                  tone="ink"
                  width={780}
                  fontSize={62}
                />
              </div>
            </div>
            <ForensicStamp
              topLabel="MARCH OPEN INTEREST"
              text=">44% SHORT"
              subLabel="1,161 CARLOADS HELD BY PAIR"
              x={1245}
              y={354}
              width={560}
              rotationDeg={-4}
              startFrame={10}
            />
            <SourceBadge tag="USDA CEA" text="Docket 72 · Feb 15, 1956 Audited Short Book" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={313}>
            <SafeKicker label="CONCENTRATION OF MARCH OPEN INTEREST · FEB 15, 1956" tone="red" />
            <MarkerSplitBar
              title="TWO MEN HELD *>44%* OF EVERY OPEN MARCH BET"
              subtitle="Kosuga & Siegel held 1,161 short carloads right before flooding Chicago's delivery tracks"
              segments={[
                { label: "Kosuga & Siegel Short Book (1,161 Carloads)", value: 44.5, displayValue: ">44%", isRed: true },
                { label: "All Other Market Participants Combined", value: 55.5, displayValue: "<56%" },
              ]}
              x={88}
              y={196}
              width={1744}
              height={340}
              startFrame={2}
            />
            <SourceBadge tag="CEA DOCKET 72" text="19 Agric. Dec. 603 · March 1956 Short Positions" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_03_chicago_skyline.mp4"
          mode="fullbleed"
          kicker="CHICAGO MARCH CONTRACT · $1.16 PER BAG (FEB 15)"
          badgeText="1,161 SHORT CARS"
          badgeSub="Now they needed Chicago's price to collapse — while winter onions inside storage began to rot."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="MARCH OPEN INTEREST SHARE"
            unitLabel="FEB 15, 1956 · CEA AUDIT"
            bars={[
              { label: "Rest of CME Pit", value: 55.5, displayValue: "55.5%" },
              { label: "Kosuga & Siegel Shorts", value: 44.5, displayValue: ">44% (1,161 cars)", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={315}>
            <SafeKicker label="THE FOUR-STEP DOUBLE-CROSS MACHINE" tone="red" />
            <MarkerFlowDiagram
              title="HOW TO PROFIT *BOTH* WAYS ON ONE VAULT"
              subtitle="Lock high, sell inventory to growers, secretly flip short, then flood Chicago tracks"
              nodes={[
                { id: "s1", label: "1. LOCK 98%", sub: "Defend $2.75 peak" },
                { id: "s2", label: "2. SELL GROWERS", sub: "287 cars offloaded" },
                { id: "s3", label: "3. FLIP SHORT", sub: "1,161 March cars", isRed: true },
                { id: "s4", label: "4. DUMP AT EXPIRY", sub: "Crash tape to 10¢", isRed: true },
              ]}
              edges={[
                { from: "s1", to: "s2", label: "Nov 1955" },
                { from: "s2", to: "s3", label: "Jan-Feb", isRed: true },
                { from: "s3", to: "s4", label: "Mar 1956", isRed: true },
              ]}
              layout="horizontal"
              x={88}
              y={212}
              width={1744}
              height={620}
              startFrame={2}
            />
            <SourceBadge tag="MECHANISM" text="Two-Sided Corner & Short Reversal" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: iowa_repack_loop (667..1483) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_01_onion_slice.mp4"
          mode="fullbleed"
          kicker="BIOLOGICAL COUNTDOWN · COLD STORAGE ROT"
          badgeText="ONIONS WERE ROTTING"
          badgeSub="Stored winter onions were spoiling — so Sam Siegel engineered a slick rail logistics illusion."
          brightness={1.08}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <ForensicMapCanvas
            eyebrow="THE IOWA REPACK ILLUSION · EARLY 1956"
            title="SHIP SPOILING ONIONS OUT — ROLL 'FRESH' CARS BACK IN"
            surface="cream"
            center={[-90.5, 41.8]}
            scale={2400}
            pins={[
              { name: "CHICAGO RAIL DEPOTS", lon: -87.6, lat: 41.9, tag: "ARRIVAL BOARDS SPIKE", isRed: true, labelSide: "right", revealFrame: 4 },
              { name: "IOWA REPACK SHEDS", lon: -93.6, lat: 41.6, tag: "~60 CARS OUT -> ~25 BACK", labelSide: "left", revealFrame: 12 },
            ]}
            arcs={[
              { from: [-87.6, 41.9], to: [-93.6, 41.6], label: "1. ~60 Spoiling Cars Out", labelDy: -18, startFrame: 6, durationFrames: 24 },
              { from: [-93.6, 41.6], to: [-87.6, 41.9], label: "2. ~25 Repacked Cars Back", labelDy: 24, startFrame: 20, durationFrames: 24 },
            ]}
          >
            <SourceBadge tag="USDA CEA" text="Siegel Shipped ~60 Cars to Iowa -> Sent ~25 Back" right={88} bottom={84} />
          </ForensicMapCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_07_freight_curve.mp4"
          mode="fullbleed"
          kicker="CHICAGO <-> IOWA RAIL LOOP · FEB 1956"
          badgeText="PHANTOM GLUT SIGNAL"
          badgeSub="Cleaned boxcars rolled straight back into Chicago rail depots — spiking daily arrival boards."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={980}
            y={280}
            width={480}
            height={340}
            label="REPACKED BOXCARS RETURNING"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={324}>
            <SafeKicker label="THE LOGISTICS ILLUSION · REPACKED SACKS" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="USDA COMMODITY EXCHANGE AUTHORITY · DOCKET 72"
              filingMeta="19 AGRIC. DEC. 603 · RECONDITIONING & RE-SHIPMENT RECORD"
              excerptLines={[
                {
                  text: "Siegel shipped roughly 60 carloads of deteriorating Chicago storage onions out to Iowa facilities for sorting and repacking.",
                  highlightPhrase: "roughly 60 carloads",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Roughly 25 reconditioned carloads were shipped straight back into Chicago rail yards in fresh sacks.",
                  highlightPhrase: "25 reconditioned carloads",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
                {
                  text: "Daily rail-arrival boards showed a surprise surge of incoming produce just as March expiration approached.",
                },
              ]}
              marginNote="Same old onions — brand-new panic on the floor!"
              x={150}
              y={214}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="CEA DOCKET 72" text="Reconditioned Boxcars Triggered Glut Panic" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_02_farm_crate.mp4"
          mode="fullbleed"
          kicker="CLEANED, SORTED & REPACKED IN FRESH SACKS"
          badgeText="FRESH SACKS, OLD CROP"
          badgeSub="Floor traders saw climbing rail arrival numbers and assumed a fresh onion wave was flooding Chicago."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={326}>
            <SafeKicker label="MARCH 1, 1956 · THE VAULT DOOR SLAMS OPEN" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.03 }}>
                Heavy Physical Deliveries Straight Onto the{" "}
                <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>CME</span>
                </RedPenWrap>{" "}
                Floor.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 22 }}>
                Watch what happened on Chicago&apos;s price tape in 30 days...
              </div>
            </div>
            <ForensicStamp
              topLabel="MARCH 1956 EXPIRY"
              text="VAULT FLOODED!"
              subLabel="1,161 SHORTS READY TO COLLECT"
              x={1245}
              y={354}
              width={560}
              rotationDeg={-3.5}
              startFrame={10}
            />
            <SourceBadge tag="MARCH 1956" text="Physical Deliveries Crash CME Tape" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: march_1956_crash (1483..2014) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={331}>
              <SafeKicker label="THE HISTORIC COLLAPSE · CHICAGO MARCH 1956 TAPE" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 186 }}>
                <StagedMarkerLineChart
                  title="FROM *$2.75* TO *$0.10* — A *-91%* SINGLE-MONTH CRASH"
                  subtitle="50-lb Yellow Globe Onion price trajectory (Aug 1955 Peak -> Feb 15 Futures -> Mar 15 Intraday Low)"
                  maxValue={3.0}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={720}
                  calloutText="LOWEST QUOTE IN CME HISTORY: $0.10!"
                  calloutFrame={34}
                  series={[
                    {
                      name: "Chicago 50-lb Onion Price ($)",
                      isRed: true,
                      revealStartFrame: 4,
                      revealDurationFrames: 34,
                      points: [
                        { label: "Aug '55 Peak", value: 2.75, displayValue: "$2.75" },
                        { label: "Feb 15 '56", value: 1.16, displayValue: "$1.16" },
                        { label: "Early Mar", value: 0.55, displayValue: "$0.55" },
                        { label: "Mar 15 Low", value: 0.1, displayValue: "$0.10 (-91%)" },
                      ],
                    },
                    {
                      name: "Empty Burlap Bag Cost ($0.20)",
                      revealStartFrame: 12,
                      revealDurationFrames: 26,
                      points: [
                        { label: "Aug '55 Peak", value: 0.2, displayValue: "$0.20" },
                        { label: "Feb 15 '56", value: 0.2, displayValue: "" },
                        { label: "Early Mar", value: 0.2, displayValue: "" },
                        { label: "Mar 15 Low", value: 0.2, displayValue: "$0.20 BAG" },
                      ],
                    },
                  ]}
                />
              </div>
              <SourceBadge tag="CME RECORD" text="Feb 15 ($1.16) -> Mar 15 Intraday Low ($0.10, -91.4%)" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_16_onion_chop.mp4"
          mode="fullbleed"
          kicker="MARCH 15, 1956 · RECORD EXCHANGE COLLAPSE"
          badgeText="-91% IN ONE MONTH"
          badgeSub="March futures plunged from $1.16 to a 10-cent intraday low — the lowest onion quote ever recorded."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/silver_dime_cutout.png"
            label="$0.10 LOW"
            sublabel="Half the empty sack!"
            position="top-right"
            startFrame={8}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={333}>
            <SafeKicker label="EXCHANGE HISTORY BROKEN · MARCH 15, 1956" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 214, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.01 }}>
                One Dime for Fifty Pounds.
              </div>
              <div style={{ marginTop: 32 }}>
                <SplitFlapCounterNBE
                  label="ONE-MONTH MARCH CONTRACT COLLAPSE"
                  fromValue="$1.16 FEB 15"
                  toValue="$0.10 MAR 15"
                  flipFrame={12}
                  flipDuration={14}
                  tone="ink"
                  width={780}
                  fontSize={64}
                />
              </div>
            </div>
            <ForensicStamp
              topLabel="MARCH 15, 1956"
              text="-91.4% DROP"
              subLabel="CLOSED AT $0.15 · LOW $0.10"
              x={1245}
              y={350}
              width={560}
              rotationDeg={-4}
              startFrame={10}
            />
            <SourceBadge tag="USDA CEA" text="Lowest Onion Futures Quote in CME History" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={334}>
            <SafeKicker label="THE GUT PUNCH ACROSS MIDWEST FARM TOWNS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 228, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Every Harvested Bag Lost Money Before It Left the Barn.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 22 }}>
                Growers dumped crops into ditches rather than pay freight on 10-cent sacks!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 248 }}>
              <HeroMetricCard tag="NET LOSS PER SACK ON PACKAGING ALONE" sub="Before fuel, labor, or rail freight" accent="red" width={490}>
                <RedPenWrap mode="circle" startFrame={10} padX={12} padY={10} color="#FFFFFF">
                  <span>-$0.10</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/onion_sack_cutout.png"
              tag="PACKAGING EXCEEDED PRODUCE"
              caption="An empty 50-lb burlap mesh sack cost ~$0.20 while full March 1956 contracts sank to $0.10."
              left={88}
              bottom={124}
              width={820}
            />
            <SourceBadge tag="FARM FALLOUT" text="Empty Mesh Sack ~$0.20 vs Contract Low $0.10" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: empty_bag_math (2014..2646) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={341}>
              <SafeKicker label="PHYSICAL SPECIMEN · ONE SILVER DIME vs 50 LBS" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/nbe/silver_dime_cutout.png"
                x={124}
                y={214}
                width={650}
                height={720}
                cutoutWidth={410}
                startFrame={0}
                callouts={[
                  {
                    fromX: 290,
                    fromY: 748,
                    toX: 350,
                    toY: 605,
                    label: "Bought 50 lbs of onions!",
                    noteX: 112,
                    noteY: 760,
                    curveOffset: -24,
                    startFrame: 10,
                  },
                ]}
              />
              <div style={{ position: "absolute", left: 770, top: 244, width: 1040 }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
                  Half the Price of an{" "}
                  <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                    <span>Empty</span>
                  </RedPenWrap>{" "}
                  Mesh Bag.
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 22, lineHeight: 1.06 }}>
                  Now check how much Kosuga &amp; Siegel actually made — separating press lore from federal rulings!
                </div>
              </div>
              <SourceBadge tag="SOURCE CHECK" text="Press Bio Estimates vs Official USDA CEA Docket 72" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_09_dollar_count.mp4"
          mode="fullbleed"
          kicker="THE PAYOUT · PRESS LORE vs OFFICIAL REGULATORS"
          badgeText="UP TO $8.5M ESTIMATE"
          badgeSub="Press biographies estimate up to $8.5M — while official USDA rulings confirmed only a profitable short exit."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={343}>
            <SafeKicker label="FORENSIC RIGOR · SEPARATING LORE FROM FEDERAL RECORD" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="PRESS BIOGRAPHY ESTIMATE"
              leftValue={8.5}
              leftPrefix="~$"
              leftSuffix="M"
              leftDecimals={1}
              leftSub="Popular press profiles estimate Kosuga netted up to $8.5M across the long-and-short swing"
              unitCount={16}
              unitShape="coin"
              rightEyebrow="OFFICIAL USDA CEA RULING"
              rightStat="PROFIT"
              rightSub="Narrower legal finding: confirmed both men exited their short book at a profit before prices settled"
              rightCutoutSrc="media/nbe/silver_dime_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="PRIMARY AUDIT" text="Distinguishing Press Estimates from 19 Agric. Dec. 603" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={344}>
            <SafeKicker label="JUNE 1956 · FEDERAL INVESTIGATORS ARRIVE" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 236, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.03 }}>
                Farmers Demanded Blood. Wait Until You See What Courts Actually Did.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.red, marginTop: 22 }}>
                Next: zero jail time, a shocking 7–2 Supreme Court twist, and Congress&apos;s permanent ban!
              </div>
            </div>
            <ForensicStamp
              topLabel="CHAPTER 04 NEXT"
              text="ZERO JAIL TIME"
              subLabel="PLUS A 7-2 SCOTUS SHOCK"
              x={1245}
              y={352}
              width={560}
              rotationDeg={-3}
              startFrame={8}
            />
            <SourceBadge tag="EP24 · CH04" text="Congress Bans Onions While Kosuga Wins in Court" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={345}>
            <SafeKicker label="THE AFTERMATH BEGINS · JUNE 1956" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 244, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                From Chicago&apos;s Trading Pit Straight to Washington &amp; the Supreme Court.
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/onion_sack_cutout.png"
              tag="NEXT: THE LEGAL RECKONING"
              caption="Commodity Exchange Authority Docket 72 · Kelly v. Kosuga · Public Law 85-839."
              left={88}
              bottom={124}
              width={820}
            />
            <SourceBadge tag="CHAPTER 04" text="Federal Charges & Congressional Ban" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
