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
import {
  ContrastPenTag,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  MarkerDonutChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp30Chapter,
} from "./chapterHelpers";

const CH07 = getEp30Chapter("ch07");
const B1 = getBeat(CH07, "b01_obvious_fix_trap"); // 0..412 (412f)
const B2 = getBeat(CH07, "b02_gao_audit_warning"); // 412..977 (565f)
const B3 = getBeat(CH07, "b03_wang_ye_equilibrium"); // 977..1488 (511f)
const B4 = getBeat(CH07, "b04_final_boarding_takeaway"); // 1488..2079 (591f)

/** Beat 1 (412f): broll_08_runway_drone (162f) + cream ComparisonScaleBoard + LowerLedgerAnchor (250f). */
const S1_A = 162;
const S1_B = Math.max(60, B1.durationFrames - S1_A); // 250f

/** Beat 2 (565f): broll_15_spoke_city_river (166f) + cream MarkerDonutChart (249f) + ink GAO quote card (150f). */
const S2_A = 166;
const S2_B = 249;
const S2_C = Math.max(60, B2.durationFrames - S2_A - S2_B); // 150f

/** Beat 3 (511f): broll_02_wing_clouds (162f) + cream MarkerSplitBar (189f) + ink MarkerFlowDiagram (160f). */
const S3_A = 162;
const S3_B = 189;
const S3_C = Math.max(60, B3.durationFrames - S3_A - S3_B); // 160f

/** Beat 4 (591f): broll_16_wing_golden_clouds (166f) + cream CutoutStage boarding pass (225f) + crimson Final Stamp (200f). */
const S4_A = 166;
const S4_B = 225;
const S4_C = Math.max(60, B4.durationFrames - S4_A - S4_B); // 200f

/**
 * 4 unique allocated Ch07 daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch06:
 * S1_A(162, broll_08_runway_drone) + S2_A(166, broll_15_spoke_city_river)
 * + S3_A(162, broll_02_wing_clouds) + S4_A(166, broll_16_wing_golden_clouds)
 * = 656f (31.6% of 2079f >= 30%).
 */
export const brollDurationFrames = 656;

export const Ep30Ch07CrossSubsidyTrap: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + S2_B + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + S3_B + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4_A + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + S4_A + S4_B + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4_A + S4_B + 8, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.36}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 14, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_obvious_fix_trap (0..412) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_08_runway_drone.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · WHY THE OBVIOUS MILEAGE FIX BACKFIRES"
          badgeText="NO FREE LUNCH"
          badgeSub="Forcing airlines to price strictly by miles sounds easy — until hub cross-subsidies react."
          playbackRate={0.88}
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1010}
            y={208}
            width={710}
            height={292}
            label="MILEAGE RULE VS. HUB CROSS-SUBSIDY"
            startFrame={8}
            durationFrames={142}
            seed={3071}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3072}>
              <SafeKicker label="THE POLICY TRADE-OFF · MILEAGE-PRICE FIX VS. HUB CROSS-SUBSIDY" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="CONTESTED CONNECTING FARE (GNV → NYC)"
                leftValue={150}
                leftPrefix="$"
                leftSub="Subsidized by hub traffic density"
                unitCount={30}
                unitShape="ticket"
                rightEyebrow="FORTRESS HUB NONSTOP (GNV → CLT)"
                rightStat="$400+"
                rightSub="Banning rules raises cheap legs!"
                rightCutoutSrc="media/ep30/cutouts/boarding_pass_cutout.png"
                startFrame={-10}
                slamFrame={16}
                x={88}
                y={178}
                width={1744}
                height={620}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/airplane_card_cutout.png"
                items={[
                  { label: "INTUITIVE FIX", value: "PRICE STRICTLY BY MILES" },
                  { label: "HIDDEN MECHANISM", value: "HUB PROFITS FUND SPOKES", accent: true },
                  { label: "ECONOMIC REALITY", value: "NO FREE LUNCHES", accent: true },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_gao_audit_warning (412..977) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={S2_A}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_15_spoke_city_river.mp4"
          mode="fullbleed"
          kicker="U.S. GAO-01-831 FEDERAL AUDIT · SURVEYING DOMESTIC AIRFARES"
          playbackRate={0.88}
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="GAO-01-831 AUDIT"
            unitLabel="DOMESTIC MARKETS"
            bars={[
              { label: "Standard Monotonic Fares", value: 83, displayValue: "83%" },
              { label: "Hidden-City Inversions", value: 17, displayValue: "~17%", isRed: true },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={6}
            durationFrames={150}
          />
          <ContrastPenTag
            text="GAO warned Congress: banning HCT rules would hike connecting fares!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={8}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A} durationInFrames={S2_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3073}>
              <SafeKicker label="U.S. GOVERNMENT ACCOUNTABILITY OFFICE · GAO-01-831 (JUL 2001)" tone="red" />
              <MarkerDonutChart
                title="SURVEYED U.S. MARKETS: *~17% INVERTED FARES*"
                subtitle="U.S. GAO-01-831 federal audit — analysts warned Congress banning hidden-city rules raises connecting fares"
                slices={[
                  { label: "Hidden-City Fare Inversions", value: 17, displayValue: "~17% INVERTED", isRed: true },
                  { label: "Standard Distance-Aligned Markets", value: 83, displayValue: "83% STANDARD" },
                ]}
                centerLabel="~17%"
                centerSub="GAO AUDIT"
                surface="cream"
                x={88}
                y={176}
                width={1660}
                height={630}
                startFrame={-10}
                seed={3073}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "GAO-01-831 FINDING", value: "~17% INVERTED MARKETS" },
                  { label: "GAO WARNING", value: "BANNING HCT HIKES FARES", accent: true },
                  { label: "CARRIER RESPONSE", value: "PROTECT HUB PROFITS FIRST", accent: true },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A + S2_B} durationInFrames={S2_C}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3074}>
              <SafeKicker label="GAO-01-831 CONCLUSION · WHY CONNECTING FLYERS PAY THE PRICE" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="U.S. GENERAL ACCOUNTING OFFICE · REPORT GAO-01-831"
                filingMeta="JULY 2001 FEDERAL AUDIT · HIDDEN-CITY TICKETING POLICY REVIEW"
                excerptLines={[
                  {
                    text: "After documenting inverted fares across roughly 17% of surveyed domestic markets, GAO analysts concluded that banning airline hidden-city rules would likely hurt consumers.",
                    highlightPhrase: "roughly 17% of surveyed domestic markets",
                    highlightColor: "red",
                    highlightFrame: 0,
                  },
                  {
                    text: "Instead of cutting nonstop hub prices down to match discounts, carriers would protect hub profits by raising connecting fares and trimming thin spoke routes.",
                    highlightPhrase: "raising connecting fares",
                    highlightColor: "red",
                    highlightFrame: 12,
                  },
                ]}
                marginNote="Protect hub profits → hike connecting tickets!"
                x={140}
                y={192}
                width={1640}
                startFrame={-10}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/airplane_card_cutout.png"
                items={[
                  { label: "NONSTOP HUB FARES", value: "STAY PROTECTED" },
                  { label: "CONNECTING FARES", value: "HIKED TO COMPENSATE", accent: true },
                  { label: "THIN SPOKE ROUTES", value: "AT RISK OF CUTS", accent: true },
                ]}
                bottom={68}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_wang_ye_equilibrium (977..1488) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_02_wing_clouds.mp4"
          mode="fullbleed"
          kicker="WANG & YE (2016) · TRANSPORTATION SCIENCE EQUILIBRIUM MODEL"
          badgeText="UP TO 50% LOSS"
          badgeSub="Worst-case revenue bound when widespread hidden-city arbitrage erodes hub yields."
          playbackRate={0.88}
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/airplane_card_cutout.png"
            label="SPOKE SQUEEZE"
            sublabel="Cheap buckets pulled first!"
            position="top-right"
            stickerSize={184}
            startFrame={6}
            durationFrames={146}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3075}>
              <SafeKicker label="WANG & YE (2016) · TRANSPORTATION SCIENCE VOL. 50(1)" tone="red" />
              <MarkerSplitBar
                title="WORST-CASE HCT IMPACT: UP TO *50% REVENUE LOSS*"
                subtitle="Tong Wang & Hengqing Ye (2016), Transportation Science — unchecked arbitrage forces carriers to close cheap connecting fare buckets"
                segments={[
                  { label: "Remaining Network Revenue", value: 50, displayValue: "50% KEPT" },
                  { label: "Worst-Case Arbitrage Loss Bound", value: 50, displayValue: "UP TO 50% LOSS", isRed: true },
                ]}
                surface="cream"
                x={88}
                y={192}
                width={1744}
                height={430}
                startFrame={-12}
                seed={3075}
              />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 648,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 28,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `2px solid ${NBE_COLORS.ink}`,
                    borderLeft: `8px solid ${NBE_COLORS.ink}`,
                    padding: "16px 24px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 14,
                      fontWeight: 800,
                      color: NBE_COLORS.muted,
                      letterSpacing: "0.08em",
                    }}
                  >
                    SMALLER SPOKE CITIES LOSE FLIGHTS
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 22,
                      fontWeight: 700,
                      color: NBE_COLORS.ink,
                      marginTop: 6,
                    }}
                  >
                    Thin regional routes rely on fortress hub density to keep frequent jets viable.
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `2px solid ${NBE_COLORS.red}`,
                    borderLeft: `8px solid ${NBE_COLORS.red}`,
                    padding: "16px 24px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 14,
                      fontWeight: 800,
                      color: NBE_COLORS.red,
                      letterSpacing: "0.08em",
                    }}
                  >
                    BUDGET CONNECTING FARES JUMP HIGHER
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 22,
                      fontWeight: 700,
                      color: NBE_COLORS.ink,
                      marginTop: 6,
                    }}
                  >
                    To stop yield bleeding, airlines pull discounted fare buckets off connecting routes.
                  </div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep30/cutouts/luggage_tag_cutout.png"
                items={[
                  { label: "ACADEMIC MODEL", value: "WANG & YE (2016)" },
                  { label: "WORST-CASE BOUND", value: "UP TO 50% REV LOSS", accent: true },
                  { label: "EQUILIBRIUM RESULT", value: "HIGHER CONNECTING FARES", accent: true },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B} durationInFrames={S3_C}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3076}>
              <SafeKicker label="THE CROSS-SUBSIDY EQUILIBRIUM · HOW SPOKE CITIES LOSE FIRST" tone="red" />
              <MarkerFlowDiagram
                title="HOW *UNCHECKED ARBITRAGE* SQUEEZES *SMALLER CITIES*"
                subtitle="When fortress hub yields leak away, legacy carriers close cheap connecting fare buckets and trim spoke service"
                layout="horizontal"
                nodes={[
                  { id: "hct", label: "MASS ARBITRAGE", sub: "Hub flyers buy cheap" },
                  { id: "bleed", label: "YIELD BLEED", sub: "Up to 50% rev bound", isRed: true },
                  { id: "pull", label: "BUCKETS PULLED", sub: "Cheap fares closed" },
                  { id: "spokes", label: "SPOKES PAY MORE", sub: "Fewer jets · ↑ fares", isRed: true },
                ]}
                edges={[
                  { from: "hct", to: "bleed", label: "Hub Leak", isRed: true },
                  { from: "bleed", to: "pull", label: "Defend Yield" },
                  { from: "pull", to: "spokes", label: "Thin Routes Hit", isRed: true },
                ]}
                surface="ink"
                x={88}
                y={184}
                width={1744}
                height={460}
                startFrame={-20}
                seed={3076}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/airplane_card_cutout.png"
                items={[
                  { label: "HUB PREMIUM ROLE", value: "FUNDS NETWORK DENSITY" },
                  { label: "IF LEAKED AWAY", value: "CHEAP BUCKETS CLOSE", accent: true },
                  { label: "SPOKE OUTCOME", value: "SMALL CITIES LOSE FLIGHTS", accent: true },
                ]}
                bottom={76}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 4: b04_final_boarding_takeaway (1488..2079) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_16_wing_golden_clouds.mp4"
          mode="fullbleed"
          kicker="THE FINAL TAKEAWAY · NOT A MILEAGE METER, A COMPETITION MAP"
          badgeText="MARKET POWER MAP"
          badgeSub="Your ticket prices city-pair rivalry, perishable seats, and fortress hub cross-subsidies."
          playbackRate={0.88}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep30/cutouts/boarding_pass_cutout.png"
            label="COMPETITION WINS"
            sublabel="Across the full route!"
            position="top-right"
            stickerSize={184}
            startFrame={6}
            durationFrames={150}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3077}>
              <SafeKicker label="THE ANATOMY OF YOUR BOARDING PASS · WHY FARTHER COSTS LESS" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep30/cutouts/boarding_pass_cutout.png"
                cutoutWidth={470}
                rotationDeg={-3}
                x={725}
                y={230}
                startFrame={-10}
                callouts={[
                  {
                    fromX: 468,
                    fromY: 736,
                    toX: 724,
                    toY: 506,
                    label: "MONOPOLY HUB TOLL",
                    noteX: 112,
                    noteY: 716,
                    curveOffset: -26,
                    startFrame: 0,
                  },
                  {
                    fromX: 1412,
                    fromY: 736,
                    toX: 1190,
                    toY: 506,
                    label: "FULL ROUTE RIVALRY",
                    noteX: 1418,
                    noteY: 716,
                    curveOffset: 26,
                    startFrame: 8,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/airplane_card_cutout.png"
                items={[
                  { label: "NOT A FUEL METER", value: "O&D COMPETITION MAP" },
                  { label: "FULL ROUTE (A→C)", value: "COMPETITION WINS", accent: true },
                  { label: "FORTRESS HUB (A→B)", value: "MONOPOLY HOLDS HUB", accent: true },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A + S4_B} durationInFrames={S4_C}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3078}>
              <SafeKicker label="NOT BORING ECONOMICS · EP30 FORENSIC VERDICT" tone="ink" />
              <ForensicStamp
                topLabel="THE AIRLINE PRICING THESIS"
                text="COMPETITION VS. HUB"
                subLabel="COMPETITION WINS THE FULL ROUTE · MONOPOLY HOLDS THE HUB"
                startFrame={4}
                x={430}
                y={248}
                width={1060}
                rotationDeg={-1.8}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep30/cutouts/boarding_pass_cutout.png"
                items={[
                  { label: "FULL ROUTE (GNV→NYC)", value: "COMPETITION WINS ($150)" },
                  { label: "FORTRESS HUB (CLT)", value: "MONOPOLY HOLDS ($400+)", accent: true },
                  { label: "FINAL THESIS", value: "MARKET POWER > MILES", accent: true },
                ]}
                bottom={76}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
