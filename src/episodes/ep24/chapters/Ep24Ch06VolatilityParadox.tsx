import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  CutoutSpecimenStrip,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep24Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp24Chapter, sliceSubShots } from "./chapterHelpers";

const CH06 = getEp24Chapter("ch06");
const B1 = getBeat(CH06, "working_gray_evidence"); // 0..833 (833f)
const B2 = getBeat(CH06, "johnson_1973_twist"); // 833..1533 (700f)
const B3 = getBeat(CH06, "modern_2006_whipsaw"); // 1533..2101 (568f)
const B4 = getBeat(CH06, "son_regrets_ban"); // 2101..2637 (536f)

const S1 = sliceSubShots(B1, 140); // [139, 139, 139, 139, 139, 138]
const S2 = sliceSubShots(B2, 140); // [140, 140, 140, 140, 140]
const S3 = sliceSubShots(B3, 142); // [142, 142, 142, 142]
const S4 = sliceSubShots(B4, 134); // [134, 134, 134, 134]

/**
 * 7 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch05:
 * S1[0](139, broll_12_tractor_field) + S1[4](139, broll_04_harvest_crates)
 * + S2[0](140, broll_14_highway_truck) + S2[3](140, broll_13_harvester)
 * + S3[0](142, broll_06_winter_train) + S3[3](142, broll_16_onion_chop)
 * + S4[0](134, broll_05_freight_farm) = 976f (37.0% of 2637f).
 */
export const brollDurationFrames = 976;

export const Ep24Ch06VolatilityParadox: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 10, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        bgmMode="master"
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 16, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: working_gray_evidence (0..833) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_12_tractor_field.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · THE RARE LIVE LABORATORY TEST"
          badgeText="DID THE BAN CALM PRICES?"
          badgeSub="Stanford economists Holbrook Working & Roger Gray audited decades of Western Michigan farm prices."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={612}>
              <SafeKicker label="HOLBROOK WORKING (1960) · WESTERN MICHIGAN FARM PRICES" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 196 }}>
                <EditorialBarChart
                  title="ACTIVE FUTURES SHRANK SEASONAL SWINGS *NEARLY 3X*"
                  subtitle="Inflation-adjusted Western Michigan autumn-to-spring seasonal price index (Working 1960, Stanford FRI)"
                  rows={[
                    { label: "Pre-Futures Era (No Active Hedging)", value: 62.6, displayValue: "62.6 pts", note: "Max swing: $7.24/bag!" },
                    { label: "Active 1950s Futures Trading Era", value: 21.5, displayValue: "21.5 pts", isRed: true, note: "2.91x calmer (max $3.13)!" },
                  ]}
                  maxValue={75}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={620}
                  startFrame={2}
                  rowStaggerFrames={14}
                  barDurationFrames={22}
                  seed={261}
                />
              </div>
              <SourceBadge tag="WORKING (1960)" text="American Economic Review 50(2) · Table 1 & Seasonal Index" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={613}>
            <SafeKicker label="MAX AUTUMN-TO-SPRING SWING · INFLATION ADJUSTED" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="PRE-FUTURES WORST SEASON"
              leftValue={7.24}
              leftPrefix="$"
              leftDecimals={2}
              leftSub="Brutal autumn-to-spring swing per 50-lb bag in Western Michigan before active CME hedging"
              unitCount={14}
              unitShape="coin"
              rightEyebrow="ACTIVE FUTURES MAX SWING"
              rightStat="$3.13"
              rightSub="Working (1960) & Gray (1963) found futures calmed seasonal spikes — and volatility ticked UP right after the 1958 ban!"
              rightCutoutSrc="media/nbe/onion_sack_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="GRAY (1963)" text="Roger Gray (1963) · Post-Ban Volatility Rebound" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={614}>
            <SafeKicker label="ROGER GRAY (1963) · IMMEDIATELY AFTER THE BAN" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="HOLBROOK WORKING (1960) & ROGER GRAY (1963) · STANFORD FRI"
              filingMeta="AMERICAN ECONOMIC REVIEW & JOURNAL OF FARM ECONOMICS"
              excerptLines={[
                {
                  text: "Average seasonal price range in Western Michigan dropped from 62.6 index points pre-futures to 21.5 during active futures (2.91x drop).",
                  highlightPhrase: "62.6 index points",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Roger Gray (1963) tracked spot onion markets immediately after the 1958 prohibition and documented volatility ticking back upward.",
                  highlightPhrase: "volatility ticking back upward",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Open-and-shut Wall Street win? NOT SO FAST..."
              x={150}
              y={216}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="STANFORD FRI" text="Working (1960) · Gray (1963) Early Evidence" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_04_harvest_crates.mp4"
          mode="fullbleed"
          kicker="HOLD OFF ON THE TEXTBOOK VICTORY LAP"
          badgeText="CHECK THE COUNTER-STUDY"
          badgeSub="Most Wall Street op-eds stop in 1963 — skipping the landmark 1973 USDA counter-study!"
          brightness={1.08}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={616}>
            <SafeKicker label="THE COUNTER-STUDY OP-EDS SKIP · 1973" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 204, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                Surprise: The 1960s Were the Calmest Decade on Record.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: "rgba(255,255,255,0.95)", marginTop: 18 }}>
                With ZERO onion futures trading anywhere in America!
              </div>
              <div style={{ marginTop: 28 }}>
                <SplitFlapCounterNBE
                  label="USDA ERS TECH. BULL. 1470 · FULL 1960s AUDIT"
                  fromValue="1950s: FUTURES"
                  toValue="1960s: CALMEST!"
                  flipFrame={12}
                  flipDuration={14}
                  tone="ink"
                  width={760}
                  fontSize={58}
                />
              </div>
            </div>
            {/* Right-side high-contrast counter-study comparison ledger card */}
            <div
              style={{
                position: "absolute",
                right: 88,
                top: 204,
                width: 650,
                backgroundColor: "#FDFDFB",
                border: `4px solid ${NBE_COLORS.ink}`,
                borderTop: `12px solid ${NBE_COLORS.ink}`,
                padding: "24px 28px",
                boxShadow: "0 24px 48px rgba(17,17,17,0.34)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingBottom: 10, marginBottom: 18 }}>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.7, color: NBE_COLORS.red }}>
                  SEASONAL VOLATILITY COMPARISON
                </span>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, color: NBE_COLORS.muted }}>
                  USDA ERS 1470
                </span>
              </div>
              {[
                { label: "Pre-Futures Era (Wild Swings)", val: "62.6 pts", pct: 95, isRed: false },
                { label: "1950s Active Futures (Working 1960)", val: "21.5 pts", pct: 46, isRed: false },
                { label: "1960s Zero Futures (Johnson 1973)", val: "RECORD LOW", pct: 28, isRed: true },
              ].map((bar) => (
                <div key={bar.label} style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: bar.isRed ? NBE_COLORS.red : NBE_COLORS.ink, marginBottom: 6 }}>
                    <span>{bar.label}</span>
                    <span>{bar.val}</span>
                  </div>
                  <div style={{ width: "100%", height: 22, backgroundColor: "#ECECE6", border: `2px solid ${NBE_COLORS.ink}` }}>
                    <div style={{ width: `${bar.pct}%`, height: "100%", backgroundColor: bar.isRed ? NBE_COLORS.red : NBE_COLORS.ink }} />
                  </div>
                </div>
              ))}
              <div style={{ marginTop: 14, backgroundColor: NBE_COLORS.ink, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 17, fontWeight: 700, color: "#FFFFFF" }}>
                  Interstates + Reefers + Year-Round Farms
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 700, color: NBE_COLORS.red }}>
                  1973
                </span>
              </div>
            </div>
            <ForensicStamp
              topLabel="USDA ERS · 1973"
              text="AARON JOHNSON"
              subLabel="TECH. BULL. 1470 COUNTER-STUDY"
              x={1184}
              y={668}
              width={560}
              rotationDeg={-3.2}
              startFrame={8}
            />
            <CutoutSpecimenStrip
              src="media/nbe/onion_sack_cutout.png"
              tag="FAIRNESS CHECK · FULL 1960s DATA"
              caption="Most Wall Street op-eds cite Working (1960) and stop in 1963 — skipping Aaron Johnson's 1973 USDA record."
              left={88}
              bottom={124}
              width={820}
            />
            <SourceBadge tag="USDA ERS" text="Aaron C. Johnson Jr. · Tech. Bull. 1470 (1973)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: johnson_1973_twist (833..1533) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_14_highway_truck.mp4"
          mode="fullbleed"
          kicker="AARON JOHNSON (1973) · REAL-WORLD LOGISTICS SHIFT"
          badgeText="INTERSTATES & REEFERS"
          badgeSub="Faster interstate highways and refrigerated trucks smoothed seasonal onion crunches without Chicago's pit."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/onion_sack_cutout.png"
            label="1960s CALM"
            sublabel="Interstates smoothed supply!"
            position="top-right"
            startFrame={10}
            durationFrames={118}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={622}>
              <SafeKicker label="USDA TECHNICAL BULLETIN 1470 · AARON C. JOHNSON JR. (1973)" tone="ink" />
              <EvidenceHighlightCard
                sourceHeader="USDA ECONOMIC RESEARCH SERVICE · TECH. BULL. 1470 (1973)"
                filingMeta="EFFECTS OF FUTURES TRADING ON PRICE PERFORMANCE IN THE CASH ONION MARKET"
                excerptLines={[
                  {
                    text: "Extending the series through the entire 1960s revealed the LOWEST seasonal cash onion price volatility on record — with zero futures trading.",
                    highlightPhrase: "LOWEST seasonal cash onion price volatility",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Interstate highway expansion, refrigerated trucking, and staggered regional harvests flattened seasonal spikes independently.",
                    highlightPhrase: "Interstate highway expansion",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Honest economics: the academic jury wasn't one-sided!"
                x={150}
                y={214}
                width={1420}
                startFrame={-8}
              />
              <SourceBadge tag="USDA ERS 1470" text="Aaron C. Johnson Jr. (1973) · Full 1960s Extension" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={623}>
            <SafeKicker label="THE HONEST ACADEMIC VERDICT · TWO SIDES OF THE LAB" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="WORKING (1960) & GRAY (1963)"
              leftValue={2.91}
              leftSuffix="X CALMER"
              leftSub="Futures trimmed 1950s seasonal swings nearly 3x; post-ban volatility initially ticked back up"
              unitCount={10}
              unitShape="card"
              rightEyebrow="JOHNSON (1973 USDA ERS)"
              rightStat="1960s CALMEST"
              rightSub="Interstates, reefers & year-round farms delivered the calmest decade on record with zero futures"
              rightCutoutSrc="media/nbe/onion_sack_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="PEER REVIEW" text="Working/Gray vs Johnson (1973) — Not One-Sided" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_13_harvester.mp4"
          mode="fullbleed"
          kicker="YEAR-ROUND REGIONAL FARMS · 1960S LOGISTICS"
          badgeText="SUPPLY SMOOTHED OUT"
          badgeSub="Better roads and cold chains absorbed normal seasons — yet couldn't prevent modern spot crashes."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={625}>
            <SafeKicker label="YET REMOVING FUTURES DIDN'T STOP MODERN CRASHES" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.03 }}>
                Fast-Forward to the{" "}
                <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>2006–2008</span>
                </RedPenWrap>{" "}
                Commodity Boom.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 22 }}>
                Oil and corn made Wall Street headlines — yet unhedged cash onions out-swung them BOTH!
              </div>
            </div>
            <ForensicStamp
              topLabel="USDA SPOT RECORDS"
              text="+400% -> -96%"
              subLabel="OUT-SWUNG OIL & CORN (2006–08)"
              x={1245}
              y={354}
              width={560}
              rotationDeg={-3.5}
              startFrame={8}
            />
            <SourceBadge tag="2006–2008 SPOT" text="USDA AMS Spot Onion Prices vs Oil & Corn" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: modern_2006_whipsaw (1533..2101) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_06_winter_train.mp4"
          mode="fullbleed"
          kicker="LATE-2000S COMMODITY BOOM · SPOT ONIONS vs OIL & CORN"
          badgeText="OUT-SWUNG OIL & CORN"
          badgeSub="With zero futures market to signal oversupply, spot onions exploded +400% in six months!"
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="2006–2008 PEAK SURGE"
            unitLabel="USDA SPOT / COMMODITY BOOM"
            bars={[
              { label: "Crude Oil Futures", value: 100, displayValue: "+100%" },
              { label: "Corn Futures", value: 300, displayValue: "+300%" },
              { label: "Cash Onions (NO Futures!)", value: 400, displayValue: "+400%!", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={10}
            durationFrames={120}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={632}>
              <SafeKicker label="2006–2008 SPOT WHIPSAW · ZERO FUTURES CUSHION" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 186 }}>
                <StagedMarkerLineChart
                  title="CASH ONIONS EXPLODED *+400%*, THEN CRASHED *-96%*"
                  subtitle="USDA spot onion index (Oct 2006 = 100) vs hedged crude oil across the 2006–2008 boom"
                  maxValue={540}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={720}
                  calloutText="OVERPRODUCTION CRUSHED PRICES -96%!"
                  calloutFrame={34}
                  series={[
                    {
                      name: "Spot Onions (Banned Futures · Index)",
                      isRed: true,
                      revealStartFrame: 4,
                      revealDurationFrames: 36,
                      points: [
                        { label: "Oct '06", value: 100, displayValue: "100" },
                        { label: "Apr '07 Peak", value: 500, displayValue: "+400%" },
                        { label: "Mar '08 Bust", value: 20, displayValue: "-96%" },
                        { label: "Late '08", value: 80, displayValue: "+300%" },
                      ],
                    },
                    {
                      name: "Crude Oil (Active Futures · Index)",
                      revealStartFrame: 12,
                      revealDurationFrames: 30,
                      points: [
                        { label: "Oct '06", value: 100, displayValue: "100" },
                        { label: "Apr '07 Peak", value: 112, displayValue: "+12%" },
                        { label: "Mar '08 Bust", value: 180, displayValue: "+80%" },
                        { label: "Late '08", value: 200, displayValue: "+100%" },
                      ],
                    },
                  ]}
                />
              </div>
              <SourceBadge tag="USDA SPOT" text="2006–2008 Onion Spike (+400%) -> Bust (-96%) -> Rebound (+300%)" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={633}>
            <SafeKicker label="THE COBWEB ROLLERCOASTER · FLYING BLIND" tone="red" />
            <MarkerWaterfallChart
              title="WITHOUT A FUTURES CURVE, FARMERS *OVER-PLANT* AFTER SPIKES"
              subtitle="Why unhedged cash onions swing harder than hedged crude oil or corn (2006–2008 spot cycle)"
              steps={[
                { label: "2006 Base", delta: 100, displayValue: "100", kind: "start" },
                { label: "6-Mo Spike", delta: 400, displayValue: "+400%", kind: "positive", isRed: true },
                { label: "2008 Glut", delta: -480, displayValue: "-96%", kind: "negative" },
                { label: "Snapback", delta: 60, displayValue: "+300%", kind: "total", isRed: true },
              ]}
              x={110}
              y={192}
              width={1680}
              height={700}
              startFrame={0}
              seed={263}
            />
            <SourceBadge tag="COBWEB CYCLE" text="No Forward Price Signal -> Boom-Bust Overplanting" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_16_onion_chop.mp4"
          mode="fullbleed"
          kicker="ZERO PUBLIC FORWARD CURVE · CROP TO CROP"
          badgeText="FLYING BLIND"
          badgeSub="Neither farmers nor food buyers can see next season's supply crunch coming or lock in costs."
          brightness={1.06}
        />
      </Sequence>

      {/* ==================== BEAT 4: son_regrets_ban (2101..2637) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_05_freight_farm.mp4"
          mode="fullbleed"
          kicker="FIFTY YEARS AFTER THE BAN · MICHIGAN GROWERS"
          badgeText="THE ROLLERCOASTER HURTS"
          badgeSub="Without a forward curve, food buyers and farmers ride unhedged cash swings every season."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={642}>
            <SafeKicker label="FIFTY YEARS LATER · THE ULTIMATE IRONY (2008)" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="BOB DEBRUYN · MICHIGAN ONION GROWER (2008 INTERVIEW)"
              filingMeta="SON OF MICHIGAN GROWER WHO LOBBIED HARD FOR THE 1958 BAN"
              excerptLines={[
                {
                  text: "Bob Debruyn's father led Michigan farmers campaigning Congress to outlaw onion futures in 1958.",
                  highlightPhrase: "lobbied hard for the 1958 ban",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "By 2008, amid relentless unhedged cash swings, Bob Debruyn publicly admitted that bringing onion futures back could make sense again.",
                  highlightPhrase: "bringing onion futures back",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Even the ban lobbyist's own son questioned it 50 years later!"
              x={150}
              y={216}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="2008 RECORD" text="Bob Debruyn (DeBruyn Produce Co.) · 50th Anniversary of Ban" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={643}>
            <SafeKicker label="THE 50-YEAR FULL CIRCLE · 1958 → 2008" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 220, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                Outlawing the Futures Pit Never Outlawed Price Risk.
              </div>
              <div style={{ marginTop: 32 }}>
                <SplitFlapCounterNBE
                  label="AND NOW FOR THE WILDEST CHAIN REACTION..."
                  fromValue="1958 BAN"
                  toValue="MODERN WALL ST"
                  flipFrame={12}
                  flipDuration={14}
                  tone="ink"
                  width={780}
                  fontSize={62}
                />
              </div>
            </div>
            <ForensicStamp
              topLabel="CHAPTER 07 NEXT"
              text="THE CME PIVOT"
              subLabel="PLUS HOLLYWOOD'S 2010 TWIN BAN"
              x={1245}
              y={354}
              width={560}
              rotationDeg={-3.5}
              startFrame={10}
            />
            <SourceBadge tag="EP24 · CH07" text="How Rotten Onions Built Modern Wall Street" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={644}>
            <SafeKicker label="FINALE PREVIEW · CHAPTER 07" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 236, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                How Losing Onions Forced Chicago to Invent{" "}
                <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Global</span>
                </RedPenWrap>{" "}
                Finance.
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cinema_ticket_cutout.png"
              tag="AND THE 2010 HOLLYWOOD SHOCK"
              caption="How movie box office receipts became the only other futures contract banned by federal law!"
              left={88}
              bottom={124}
              width={820}
            />
            <SourceBadge tag="CHAPTER 07" text="CME Group Pivot & Dodd-Frank Twin Ban" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
