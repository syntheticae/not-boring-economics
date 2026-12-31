import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PriceTagFlipCompare } from "../../../components/nbe/PriceTagFlipCompare";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp34Chapter,
} from "./chapterHelpers";

const CH07 = getEp34Chapter("ch07");
const B1 = getBeat(CH07, "b01_soda_cross_subsidy"); // 0..576 (576f)
const B2 = getBeat(CH07, "b02_luxury_time_limits"); // 576..1115 (539f)
const B3 = getBeat(CH07, "b03_tableside_future"); // 1115..1843 (728f)

/** Beat 1 (576f): broll_05 sunlit dining table + BrollFloatingStatChartNBE 90% Soda GM (180f) + cream MarkerWaterfallChart $3.99 soda bridge (396f). */
const S1_A = 180;
const S1_B = Math.max(60, B1.durationFrames - S1_A); // 396f

/** Beat 2 (539f): broll_12 counting US cash bills (180f) + ink PriceTagFlipCompare 1946 $1 vs 2026 $87.99 (359f). */
const S2_A = 180;
const S2_B = Math.max(60, B2.durationFrames - S2_A); // 359f

/** Beat 3 (728f): broll_16 washing white plates (192f) + cream EvidenceHighlightCard Korean BBQ/Hot Pot (224f) + ink Closing HeroMetricCard + 3 CutoutSpecimenStrips (312f). */
const S3_A = 192;
const S3_B = 224;
const S3_C = Math.max(60, B3.durationFrames - S3_A - S3_B); // 312f

/**
 * 3 unique allocated Ch07 daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch06 (14,13,07):
 * S1_A(180, broll_05) + S2_A(180, broll_12) + S3_A(192, broll_16) = 552f (30.0% of 1843f).
 */
export const brollDurationFrames = 552;

export const Ep34Ch07HowSurvivorsRewriteMath: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 22 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + S3_B + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3_A + S3_B + 10, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.36}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        silenceDips={[
          {
            startFrame: B3.startFrame + S3_A + S3_B - 12,
            endFrame: B3.startFrame + S3_A + S3_B,
            fadeFrames: 5,
          },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_soda_cross_subsidy (0..576) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep34/broll/broll_05.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · HOW SURVIVING BUFFETS REWRITE THE MATH"
          badgeText="UNBUNDLED CUP"
          badgeSub="Separate $3.99 fountain drinks carry the meal's real profit."
          playbackRate={0.86}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="FOUNTAIN SODA ECONOMICS"
            unitLabel="5-GAL BIB"
            bars={[
              { label: "Fountain Soda Gross Margin", value: 90, displayValue: "90% Soda GM", isRed: true },
              { label: "Wholesale Syrup + CO2 Cost", value: 10, displayValue: "~7–10%" },
              { label: "Full-Service Avg Net Margin", value: 2.8, displayValue: "2.8% NET" },
            ]}
            position="top-right"
            tone="paper"
            startFrame={-8}
            durationFrames={S1_A + 20}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3472}>
              <SafeKicker label="RULE 1 · UNBUNDLED FOUNTAIN SODA CROSS-SUBSIDY (5-GAL BIB)" tone="red" />
              <MarkerWaterfallChart
                title="HOW A *$3.99 SODA* SUBSIDIZES YOUR BUFFET PLATE"
                subtitle="5-gallon bag-in-box yields 342 16-oz cups (30% ice) — wholesale syrup + CO2 costs mere cents (~90% GM)"
                steps={[
                  { label: "Menu Fountain Soda", delta: 3.99, displayValue: "$3.99", kind: "start" },
                  { label: "Wholesale Syrup & CO2", delta: -0.28, displayValue: "-$0.28", kind: "negative" },
                  { label: "Gross Profit (~90% GM)", delta: 3.71, displayValue: "$3.71 (~90%)", kind: "total", isRed: true },
                ]}
                surface="cream"
                x={140}
                y={168}
                width={1640}
                height={610}
                startFrame={-12}
                seed={3472}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/iced_coffee_cup_cutout.png"
                items={[
                  { label: "5-GAL BIB YIELD", value: "342 CUPS (16 OZ)" },
                  { label: "WHOLESALE SYRUP/CO2", value: "$0.23–$0.28 / CUP" },
                  { label: "GROSS MARGIN", value: "~85–90% (1.4× REFILL)", accent: true },
                ]}
                bottom={104}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_luxury_time_limits (576..1115) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={S2_A}>
        <SplitFootageDesk
          src="media/ep34/broll/broll_12.mp4"
          mode="fullbleed"
          kicker="RULE 2 · LUXURY SCREENING & 90-MINUTE CLOCKS"
          badgeText="$87.99 · 90M"
          badgeSub="Caesars lost $3M/yr — Strip survivors switched to luxury pricing."
          playbackRate={0.86}
          brightness={1.0}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="CAESARS -$3M/YR"
            sublabel="No more loss leader!"
            position="top-right"
            stickerSize={176}
            startFrame={-8}
            durationFrames={S2_A + 20}
            seed={3473}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A} durationInFrames={S2_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3474}>
              <SafeKicker label="THE VEGAS BUFFET REWRITE · 1946 LOSS LEADER VS 2026 LUXURY TICKET" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 204,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <PriceTagFlipCompare
                  leftTagLabel="1946 · EL RANCHO VEGAS"
                  leftItemTitle="CHUCK WAGON"
                  leftBaseYear="1946"
                  leftEndYear="LOSS LEADER"
                  leftDelta="$1.00"
                  leftEquivLine="CAESARS -$3M/YR PRE-2020"
                  leftNote="Built to keep gamblers near slots"
                  gapRatio="88×"
                  gapLabel="TICKET SHIFT"
                  rightTagLabel="2026 · LUXURY SCREEN"
                  rightItemTitle="BACCHANAL"
                  rightBaseYear="DINNER"
                  rightEndYear="90-MIN LIMIT"
                  rightDelta="$87.99"
                  rightEquivLine="STRICT 90-MINUTE CLOCK"
                  rightNote="Wynn $79.99–$84.99 · Bellagio $69.99"
                  rightFooterNote="Screens for spenders, not bargain hunters."
                  sourceLabel="LAS VEGAS STRIP SURVIVORS · CASINO.ORG (2026)"
                  startFrame={-10}
                  width={1360}
                  playSfx={false}
                  onDarkSurface
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "PRE-COVID LOSS", value: "CAESARS -$3M / YR", accent: true },
                  { label: "2026 TOP TICKET", value: "$87.99 BACCHANAL", accent: true },
                  { label: "SEATING RULE", value: "STRICT 90-MIN LIMIT" },
                ]}
                bottom={104}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_tableside_future (1115..1843) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep34/broll/broll_16.mp4"
          mode="fullbleed"
          kicker="RULE 3 · DITCHING THE OPEN STEAM TABLE"
          badgeText="ZERO STEAM PANS"
          badgeSub="Korean BBQ & hot pot serve small plates — wiping out line waste."
          playbackRate={0.82}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep34/buffet_plate_cutout.png"
            label="SMALL PLATES"
            sublabel="Servers pace the meat!"
            position="top-right"
            stickerSize={176}
            startFrame={-8}
            durationFrames={S3_A + 20}
            seed={3475}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3476}>
              <SafeKicker label="THE TABLESIDE AYCE MODEL · KOREAN BBQ & HOT POT ARCHITECTURE" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="MODERN AYCE DESIGN · TABLESIDE PACING VS OPEN STEAM TABLE"
                filingMeta="KOREAN BBQ · HOT POT · COOK-TO-ORDER SMALL PLATES + LEFTOVER FEE"
                excerptLines={[
                  {
                    text: "Ditching open chafing trays eliminates the 11.3% serving-line discard penalty: kitchens only plate fresh meat and broth after your table orders each round.",
                    highlightPhrase: "eliminates the 11.3% serving-line discard penalty",
                    highlightColor: "red",
                    highlightFrame: -4,
                  },
                  {
                    text: "Servers naturally pace protein delivery while uneaten food triggers a leftover fee — wiping out serving-line waste without ruining the unlimited experience.",
                    highlightPhrase: "uneaten food triggers a leftover fee",
                    highlightColor: "red",
                    highlightFrame: 12,
                  },
                ]}
                marginNote="Same unlimited fun — zero untouched steam-pan bleed!"
                x={140}
                y={170}
                width={1640}
                startFrame={-10}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep34/serving_tongs_cutout.png"
                items={[
                  { label: "STEAM-LINE WASTE", value: "11.3% → ~0% LOSS", accent: true },
                  { label: "PORTION PACING", value: "SERVERS PACE MEAT" },
                  { label: "PLATE DETERRENT", value: "LEFTOVER PLATE FEE", accent: true },
                ]}
                bottom={104}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B} durationInFrames={S3_C}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3477}>
              <SafeKicker label="NOT BORING ECONOMICS · EP34 CLOSING LEDGER ($12 BUFFET AUTOPSY)" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  top: 192,
                  width: 1744,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 40,
                }}
              >
                <HeroMetricCard
                  tag="FLAT-FEE BREAKPOINT"
                  sub="Light diners quit first!"
                  accent="red"
                  width={510}
                  startFrame={-12}
                >
                  <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                    $12 → $20
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard
                  tag="STEAM-TABLE WASTE"
                  sub="11.3% dumped untouched"
                  accent="light"
                  width={510}
                  startFrame={-12}
                >
                  17.5%
                </HeroMetricCard>
                <HeroMetricCard
                  tag="SURVIVOR PLAYBOOK"
                  sub="Plus $87.99 & tableside"
                  accent="ink"
                  width={510}
                  startFrame={-12}
                >
                  <RedPenWrap mode="underline" padY={10} startFrame={6} color={NBE_SURFACES.ink.accentText}>
                    90% SODA
                  </RedPenWrap>
                </HeroMetricCard>
              </div>

              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 488,
                  backgroundColor: "#181B22",
                  border: "2px solid rgba(250,250,247,0.22)",
                  borderLeft: `8px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "18px 28px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 28,
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: "0.08em" }}>
                    THE ECONOMICS THAT KILLED THE $12 BUFFET
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 25, fontWeight: 700, color: "#FAFAF7", marginTop: 6, lineHeight: 1.24 }}>
                    The $12 buffet didn&apos;t die because you stopped loving bargains — inflation broke a flat-fee model that collapses the moment light eaters walk out.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 34, fontWeight: 900, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                  35 → 7 STRIP
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/ep34/buffet_plate_cutout.png"
                tag="1. ADVERSE SELECTION"
                caption="Price hikes expel light eaters first, driving average food cost up."
                left={88}
                bottom={246}
                width={560}
              />
              <CutoutSpecimenStrip
                src="media/ep34/chafing_dish_cutout.png"
                tag="2. ABUNDANCE PENALTY"
                caption="17.5% prepared food wasted; 11.3% dumped straight from pans."
                left={680}
                bottom={246}
                width={560}
              />
              <CutoutSpecimenStrip
                src="media/ep34/serving_tongs_cutout.png"
                tag="3. SURVIVOR REWRITE"
                caption="90% soda GM, $87.99 90m clocks & tableside Korean BBQ."
                right={88}
                bottom={246}
                width={560}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "CPI DINING SCALE", value: "$12 → $18.82 (+56.8%)" },
                  { label: "VEGAS STRIP COUNT", value: "35 → 7 BUFFETS", accent: true },
                  { label: "SURVIVOR ENGINE", value: "90% SODA · TABLESIDE", accent: true },
                ]}
                bottom={104}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
