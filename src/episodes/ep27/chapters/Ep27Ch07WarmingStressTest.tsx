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
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerDonutChart,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS } from "../../../design/tokens";
import { CommonsTerritoryBoard } from "../../../components/nbe/CommonsTerritoryBoard";
import {
  type BeatSpec,
  type SubBeatSpec,
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp27Chapter,
} from "./chapterHelpers";

const CH07 = getEp27Chapter("ch07");
const B1 = getBeat(CH07, "b01_warming_ocean_shock"); // 0..539 (539f)
const B2 = getBeat(CH07, "b02_2025_squeeze_trips"); // 539..1088 (549f)
const B3 = getBeat(CH07, "b03_whale_gear_clash"); // 1088..1559 (471f)
const B4 = getBeat(CH07, "b04_ostrom_final_verdict"); // 1559..2089 (530f)

function splitLeadBroll(beat: BeatSpec, leadBrollFrames: number, restCount: number): SubBeatSpec[] {
  const lead = Math.min(leadBrollFrames, beat.durationFrames);
  const rem = Math.max(0, beat.durationFrames - lead);
  const out: SubBeatSpec[] = [{ id: `${beat.id}_s01`, startFrame: 0, durationFrames: lead }];
  const base = Math.floor(rem / restCount);
  const extra = rem - base * restCount;
  let cursor = lead;
  for (let i = 0; i < restCount; i++) {
    const dur = base + (i < extra ? 1 : 0);
    out.push({ id: `${beat.id}_s${String(i + 2).padStart(2, "0")}`, startFrame: cursor, durationFrames: dur });
    cursor += dur;
  }
  return out;
}

const S1 = splitLeadBroll(B1, 148, 3); // [148, 131, 130, 130]
const S2 = splitLeadBroll(B2, 148, 3); // [148, 134, 134, 133]

/** Beat 3 (471f): broll_14 (144) + ComparisonScaleBoard (97) + SplitFlap/Hero (90) + broll_15 (140). */
const S3_A = 144;
const S3_B = 97;
const S3_C = 90;
const S3_D = Math.max(60, B3.durationFrames - S3_A - S3_B - S3_C); // 140f

/** Beat 4 (530f): CommonsTerritoryBoard (146) + 3-Pillar Hero (132) + CutoutStage (126) + Final Stamp (126). */
const S4_A = 146;
const S4_B = 132;
const S4_C = 126;
const S4_D = Math.max(60, B4.durationFrames - S4_A - S4_B - S4_C); // 126f

/**
 * 4 unique allocated Ch07 daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch06:
 * S1[0](148, broll_16_coastal_headland) + S2[0](148, broll_13_seafood_ice)
 * + S3_A(144, broll_14_us_capitol) + S3_D(140, broll_15_legislature_hall)
 * = 580f (27.8% of 2089f).
 */
export const brollDurationFrames = 580;

export const Ep27Ch07WarmingStressTest: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.19, durationFrames: 16 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + S4_B + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + S4_B + S4_C + 8, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        bgmMode="master"
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.36}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 14, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_warming_ocean_shock (0..539) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_16_coastal_headland.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · THE ONE SHOCK A POCKETKNIFE CAN'T CUT"
          badgeText="CLIMATE STRESS TEST"
          badgeSub="No harbor buoy line or pocketknife can stop a rapidly warming Gulf of Maine."
          playbackRate={0.92}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep27/lobster_cutout.png"
            label="99% FASTER WARMING"
            sublabel="Gulf of Maine shock!"
            position="top-right"
            stickerSize={188}
            startFrame={8}
            durationFrames={130}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={701}>
              <SafeKicker label="PERSHING ET AL. (SCIENCE) + GMRI · GULF OF MAINE WARMING" tone="red" />
              <MarkerDonutChart
                title="WARMED FASTER THAN *99%* OF GLOBAL OCEANS"
                subtitle="Gulf of Maine warming percentile (2004–2013, Pershing et al., Science) — a macro shock beyond cove borders"
                slices={[
                  { label: "Slower-Warming Global Ocean (99%)", value: 99, displayValue: "99% SLOWER", isRed: true },
                  { label: "Faster (Top 1%)", value: 1, displayValue: "1%" },
                ]}
                centerLabel="99%"
                centerSub="FASTER"
                x={88}
                y={182}
                width={1660}
                height={670}
                startFrame={-8}
                seed={701}
              />
              <SourceBadge
                tag="SCIENCE / GMRI"
                text="Pershing et al. (2015) · Gulf of Maine warmed faster than 99% of global oceans (2004–2013)"
                right={88}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={702}>
            <SafeKicker label="COLD-WATER BIOLOGY · SOUTHERN NEW ENGLAND WARNING" tone="red" />
            <MarkerSplitBar
              title="MAINE HARVEST WEIGHT: *-40.6%* FROM 2016 PEAK"
              subtitle="Maine DMR landings fell from 132.60M lbs (2016 peak) to 78.83M lbs (2025 prelim.) as waters warmed"
              segments={[
                { label: "2025 Prelim Catch (59.4% of Peak)", value: 78.83, displayValue: "78.8M LBS" },
                { label: "Lost Weight Since 2016 (-40.6%)", value: 53.77, displayValue: "-53.8M LBS", isRed: true },
              ]}
              x={88}
              y={214}
              width={1744}
              height={410}
              startFrame={-8}
              seed={702}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_cutout.png"
              items={[
                { label: "SO. NEW ENGLAND", value: "SEVERELY DEPLETED", accent: true },
                { label: "MAINE 2016 PEAK", value: "132.60M LBS" },
                { label: "MAINE 2025 PRELIM", value: "78.83M LBS (-40.6%)", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={703}>
              <SafeKicker label="HARVEST WEIGHT CONTRACTION · 132.6M LBS → 78.8M LBS" tone="ink" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  top: 232,
                  width: 1744,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 40,
                }}
              >
                <SplitFlapCounterNBE
                  label="MAINE LANDING WEIGHT · 2016 PEAK → 2025*"
                  fromValue="132.6M LBS"
                  toValue="78.8M LBS"
                  flipFrame={10}
                  flipDuration={14}
                  tone="ink"
                  width={840}
                  fontSize={84}
                />
                <HeroMetricCard tag="FROM 2016 PEAK" sub="Cold-water stocks shifting north!" accent="light" width={510}>
                  <RedPenWrap mode="circle" padY={12} startFrame={16}>
                    -40.6%
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep27/lobster_trap_cutout.png"
                items={[
                  { label: "2016 ALL-TIME WEIGHT", value: "132.60M LBS" },
                  { label: "2024 REVISED", value: "87.28M LBS" },
                  { label: "2025 PRELIMINARY", value: "78.83M LBS (-40.6%)", accent: true },
                ]}
                bottom={84}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_2025_squeeze_trips (539..1088) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_13_seafood_ice.mp4"
          mode="fullbleed"
          kicker="WORKING DOCKS UNDER SQUEEZE · ASMFC 2025 OVERFISHING FLAG"
          playbackRate={0.92}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="MAINE DOCKSIDE SLIDE"
            unitLabel="MAINE DMR ($M)"
            bars={[
              { label: "2021 All-Time Peak", value: 743, displayValue: "$743M" },
              { label: "2024 Revised Total", value: 536, displayValue: "$536M" },
              { label: "2025 Preliminary", value: 461, displayValue: "$461M", isRed: true },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={8}
            durationFrames={130}
          />
          <ContrastPenTag
            text="ASMFC flagged GoM lobsters as subject to overfishing!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={10}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={721}>
              <SafeKicker label="MAINE DMR (MAR 2026) · DOCKSIDE REVENUE REALITY CHECK" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 204 }}>
                <EditorialBarChart
                  title="MAINE DOCKSIDE *REALITY* CHECK: *$743M → $461M*"
                  subtitle="Maine commercial lobster ex-vessel value (DMR 2021 peak vs 2024 revised vs 2025 preliminary)"
                  rows={[
                    {
                      label: "2021 All-Time Dockside Peak (110.7M lbs)",
                      value: 742.99,
                      displayValue: "$743M",
                      note: "$6.71/lb record",
                    },
                    {
                      label: "2024 Revised Dockside Total (87.3M lbs)",
                      value: 536.47,
                      displayValue: "$536M",
                      note: "$6.15/lb · 5,218 lic.",
                    },
                    {
                      label: "2025 Preliminary Total (78.8M lbs)",
                      value: 461.38,
                      displayValue: "$461M",
                      isRed: true,
                      note: "Near ~2008 real pay",
                    },
                  ]}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={610}
                  startFrame={-12}
                  rowStaggerFrames={8}
                  barDurationFrames={14}
                  seed={721}
                />
              </div>
              <SourceBadge
                tag="MAINE DMR (MAR 2026)"
                text="74.5% of Maine's $619.1M total fisheries · Real value back near ~2008 levels"
                right={88}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={722}>
            <SafeKicker label="THE 2025 BOAT SQUEEZE · BAIT, DIESEL & TRADE TARIFFS" tone="red" />
            <ThermalReceipt
              header="MAINE WHARF SQUEEZE"
              subHeader="2025 PRELIMINARY · BAIT / FUEL / TARIFFS"
              items={[
                { label: "BAIT & DIESEL BILLS", price: "SURGING", sublabel: "Higher per-haul operating floor" },
                { label: "EXPORT TRADE TARIFFS", price: "SQUEEZE", sublabel: "Pressuring live lobster margins" },
                { label: "ACTIVE LICENSES (2025)", price: "5,060", sublabel: "Down from 6,009 in 2016" },
                { label: "TRIPS SKIPPED IN 2025", price: ">21,000", sublabel: "~10% drop in fishing trips!" },
                { label: "2025 PRELIM DOCKSIDE", price: "$461.4M", sublabel: "$5.85/lb · 78.83M lbs landed" },
              ]}
              circleIndex={3}
              circleStartFrame={12}
              highlightIndex={4}
              highlightStartFrame={18}
              printStartFrame={-18}
              framesPerLine={4}
              x={104}
              y={192}
              width={620}
              rotationDeg={-1.6}
              footer="MAINE DMR (MAR 2026) · ASMFC 2025 ASSESSMENT"
            />
            <div
              style={{
                position: "absolute",
                left: 820,
                top: 224,
                width: 1012,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 30,
              }}
            >
              <HeroMetricCard tag="2025 SKIPPED TRIPS" sub="Bait, diesel & tariffs idled boats!" accent="red" width={492}>
                <RedPenWrap mode="circle" padY={12} startFrame={14} color="#FFFFFF">
                  &gt;21,000
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="2025 PRELIM VALUE" sub="Down from $536M in 2024!" accent="light" width={490}>
                $461M
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep27/lobster_buoy_cutout.png"
              tag="2025 COST SQUEEZE · OVER 21,000 SKIPPED TRIPS"
              caption="When bait, diesel, and trade tariffs climb while catch weight falls, family boats stay tied to the pier (~10% fewer trips)."
              left={820}
              bottom={84}
              width={1012}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={723}>
            <SafeKicker label="INTERSTATE REGULATORS · ASMFC STOCK ASSESSMENT (2025)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="ASMFC & MAINE DMR · 2025 FISHERY REALITY CHECK"
              filingMeta="NOAA AMERICAN LOBSTER · MAINE DMR MARCH 2026 RELEASE"
              excerptLines={[
                {
                  text: "Interstate fishery managers flagged the Gulf of Maine lobster stock as subject to overfishing after landings fell 40.6% below the 2016 peak.",
                  highlightPhrase: "subject to overfishing",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "Steep bait bills, diesel costs, and trade tariffs pushed Maine boats to skip over 21,000 trips in 2025, dropping preliminary dockside value to $461.4M.",
                  highlightPhrase: "skip over 21,000 trips in 2025",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Real dockside pay back near 2008 levels!"
              x={140}
              y={196}
              width={1640}
              startFrame={-10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_cutout.png"
              items={[
                { label: "ASMFC 2025 STATUS", value: "OVERFISHING FLAG", accent: true },
                { label: "TRIPS SKIPPED (2025)", value: ">21,000 (-10%)", accent: true },
                { label: "2025 PRELIM VALUE", value: "$461.38M" },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_whale_gear_clash (1088..1559) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_14_us_capitol.mp4"
          mode="fullbleed"
          kicker="LOCAL GANGS vs NATIONAL LAW · ENDANGERED RIGHT WHALE RULES"
          badgeText="FEDERAL COLLISION"
          badgeSub="Endangered whale mandates test where local harbor governance ends and national regulation begins."
          playbackRate={0.92}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gavel_cutout.png"
            label="PAUSED TO DEC 2028"
            sublabel="Pub. L. 117-328 stay!"
            position="top-right"
            stickerSize={186}
            startFrame={8}
            durationFrames={124}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={731}>
              <SafeKicker label="GEAR COST SHOCK · STANDARD TRAP vs ROPELESS MANDATE" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="STANDARD MAINE TRAP ($150–$200)"
                leftValue={200}
                leftPrefix="$"
                leftSuffix="/TRAP"
                leftDecimals={0}
                leftSub="Already rigged with 1,700-lb weak breakaway rope links (May 2022 federal rule)"
                unitCount={25}
                unitShape="box"
                rightEyebrow="EXPERIMENTAL ROPELESS GEAR"
                rightStat="$3K–$5K"
                rightSub="15×–25× cost per unit — Congress paused stricter mandates until Dec 31, 2028!"
                rightCutoutSrc="media/ep27/lobster_trap_cutout.png"
                startFrame={-4}
                slamFrame={12}
                x={88}
                y={192}
                width={1744}
                height={730}
              />
              <SourceBadge
                tag="PUB. L. 117-328"
                text="1,700-lb Weak Rope (May 2022) · New Federal Right Whale Rules Paused to Dec 31, 2028"
                right={88}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B} durationInFrames={S3_C}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={732}>
            <SafeKicker label="FAMILY BOAT MATH · WHY ROPELESS COULD PRICE OUT SMALL CREWS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 232,
                width: 1744,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 40,
              }}
            >
              <SplitFlapCounterNBE
                label="PER-TRAP CAPITAL COST · STANDARD → ROPELESS"
                fromValue="$200 / TRAP"
                toValue="$3K–$5K EACH"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={840}
                fontSize={80}
              />
              <HeroMetricCard tag="CONGRESS PAUSE" sub="Stricter mandates delayed to late 2028!" accent="light" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={14}>
                  DEC 2028
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_trap_cutout.png"
              items={[
                { label: "MAY 2022 RULE", value: "1,700-LB WEAK ROPE" },
                { label: "ROPELESS UNIT COST", value: "$3,000–$5,000", accent: true },
                { label: "STATUTORY PAUSE", value: "DEC 31, 2028", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B + S3_C} durationInFrames={S3_D}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_15_legislature_hall.mp4"
          mode="fullbleed"
          kicker="FEDERAL MANDATES vs SMALL FAMILY BOATS"
          playbackRate={0.92}
          brightness={1.04}
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={140}
            y={530}
            width={780}
            height={130}
            label="$3,000–$5,000 PER ROPELESS TRAP"
            startFrame={8}
            durationFrames={120}
            seed={733}
          />
          <ContrastPenTag
            text="Could price small family boats right off the water!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={10}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_ostrom_final_verdict (1559..2089) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={741}>
              <SafeKicker label="THE HONEST BOUNDARY · OSTROM'S SELF-GOVERNING RULEBOOK" tone="red" />
              <div style={{ position: "absolute", left: 140, top: 186 }}>
                <CommonsTerritoryBoard
                  width={1640}
                  startFrame={-24}
                  stampFrame={16}
                  modelBadge="EP27 FINAL VERDICT · OSTROM RULEBOOK"
                  sourceTag="OSTROM (1990/2009) · ACHESON (1975/1993) · MAINE DMR"
                  headline="HOW *LOCAL* RULES OUTPERFORM DISTANT QUOTAS"
                  stampLabel="BUILT LOCALLY"
                  stampSub="2009 ECONOMICS NOBEL"
                  leftCutoutSrc="media/ep27/lobster_buoy_cutout.png"
                  rightCutoutSrc="media/ep27/lobster_trap_cutout.png"
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={742}>
            <SafeKicker label="OSTROM'S THREE CONDITIONS · WHEN COMMUNITIES BEAT DISTANT QUOTAS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 230,
                width: 1744,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 40,
              }}
            >
              <HeroMetricCard tag="PILLAR 01 · BOUNDARIES" sub="Clear harbor borders keep strangers out!" accent="light" width={510}>
                BORDERS
              </HeroMetricCard>
              <HeroMetricCard tag="PILLAR 02 · OVERSIGHT" sub="Painted buoys spotted cheap on sight!" accent="red" width={510}>
                MONITORING
              </HeroMetricCard>
              <HeroMetricCard tag="PILLAR 03 · SKIN IN GAME" sub="Families pay if the ocean runs dry!" accent="light" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={14}>
                  OWNERSHIP
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep27/lobster_cutout.png"
              tag="OSTROM'S RULEBOOK SUMMARY · CLEAR BORDERS + CHEAP MONITORING + SKIN IN THE GAME"
              caption="Local communities outperform distant regulators whenever users share clear borders, cheap peer monitoring, and real skin in the game."
              left={88}
              bottom={84}
              width={1744}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A + S4_B} durationInFrames={S4_C}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={743}>
              <SafeKicker label="NOT ZERO LAWS · BOTTOM-UP RULES BACKED BY STATUTE" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep27/lobster_trap_cutout.png"
                x={680}
                y={205}
                cutoutWidth={560}
                noteColor="#111111"
                arrowColor="#D7261E"
                callouts={[
                  {
                    fromX: 460,
                    fromY: 575,
                    toX: 705,
                    toY: 435,
                    label: "CLEAR BORDERS",
                    noteX: 118,
                    noteY: 575,
                    curveOffset: -36,
                    startFrame: 2,
                  },
                  {
                    fromX: 1440,
                    fromY: 575,
                    toX: 1215,
                    toY: 435,
                    label: "SKIN IN THE GAME",
                    noteX: 1365,
                    noteY: 575,
                    curveOffset: 36,
                    startFrame: 8,
                  },
                ]}
                startFrame={0}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep27/lobster_buoy_cutout.png"
                items={[
                  { label: "1933 DOUBLE GAUGE", value: "3.25\" TO 5.0\" MAX" },
                  { label: "1948 V-NOTCH LAW", value: "16× EGG MULTIPLIER", accent: true },
                  { label: "1995 ZONE STATUTE", value: "2/3 VOTE = LAW", accent: true },
                ]}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A + S4_B + S4_C} durationInFrames={S4_D}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={744}>
            <SafeKicker label="NOT BORING ECONOMICS · EPISODE 27 FINAL VERDICT" tone="ink" />
            <ForensicStamp
              topLabel="RULES BY PEOPLE WHO PAY THE DOWNSIDE"
              text="OWN THE COMMONS"
              subLabel="CLEAR BORDERS · CHEAP MONITORING · SKIN IN THE GAME"
              x={450}
              y={288}
              width={1020}
              rotationDeg={-2.8}
              startFrame={8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_cutout.png"
              items={[
                { label: "PEAK VALUE (2021)", value: "$742.99M DOCKSIDE" },
                { label: "2025 STRESS TEST", value: "99% WARMING · $461M", accent: true },
                { label: "OSTROM VERDICT", value: "BOTTOM-UP RULES WIN", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
