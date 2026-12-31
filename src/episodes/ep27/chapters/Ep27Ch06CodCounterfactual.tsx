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
  MarkerDonutChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS } from "../../../design/tokens";
import {
  type BeatSpec,
  type SubBeatSpec,
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp27Chapter,
} from "./chapterHelpers";

const CH06 = getEp27Chapter("ch06");
const B1 = getBeat(CH06, "b01_1990_split_screen"); // 0..404 (404f)
const B2 = getBeat(CH06, "b02_cod_collapse_stats"); // 404..1024 (620f)
const B3 = getBeat(CH06, "b03_lobster_surge_nuance"); // 1024..1735 (711f)
const B4 = getBeat(CH06, "b04_matinicus_failure_limit"); // 1735..2271 (536f)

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

const S1 = splitLeadBroll(B1, 146, 2); // [146, 129, 129]
const S2 = splitLeadBroll(B2, 150, 4); // [150, 118, 118, 117, 117]
const S3 = splitLeadBroll(B3, 150, 5); // [150, 113, 112, 112, 112, 112]
const S4 = splitLeadBroll(B4, 150, 3); // [150, 129, 129, 128]

/**
 * 4 unique allocated Ch06 daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch05 or Ch07:
 * S1[0](146, broll_09_wooden_pier) + S2[0](150, broll_10_overfishing_net)
 * + S3[0](150, broll_11_coastal_bay) + S4[0](150, broll_12_wooden_skiff)
 * = 596f (26.2% of 2271f).
 */
export const brollDurationFrames = 596;

export const Ep27Ch06CodCounterfactual: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.19, durationFrames: 16 },
    { frame: B2.startFrame + S2[4].startFrame + 8, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[3].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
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
        silenceDips={[{ startFrame: B4.startFrame - 14, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_1990_split_screen (0..404) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_09_wooden_pier.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · 1990: TWO $61 MILLION FISHERIES, OPPOSITE FATES"
          badgeText="1990 DEAD HEAT"
          badgeSub="Anchored side by side on New England docks: Atlantic cod ($61.3M) and Maine lobster ($61.6M)."
          playbackRate={0.92}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep27/lobster_cutout.png"
            label="1990 DOCKSIDE TIE"
            sublabel="Both ~$61M/yr!"
            position="top-right"
            stickerSize={188}
            startFrame={8}
            durationFrames={128}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={601}>
              <SafeKicker label="1990 NATURAL EXPERIMENT · SAME WATERS, OPPOSITE GOVERNANCE" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="U.S. ATLANTIC COD (1990 · FEDERAL QUOTAS)"
                leftValue={61.3}
                leftPrefix="$"
                leftSuffix="M"
                leftDecimals={1}
                leftSub="95.9M lbs landed under federal permits, rolling quotas & shifting mesh rules"
                unitCount={30}
                unitShape="box"
                rightEyebrow="MAINE LOBSTER (1990 · HARBOR GANGS)"
                rightStat="$61.6M"
                rightSub="28.1M lbs landed under local harbor borders, double gauge & V-notch rules!"
                rightCutoutSrc="media/ep27/lobster_cutout.png"
                startFrame={-4}
                slamFrame={12}
                x={88}
                y={192}
                width={1744}
                height={730}
              />
              <SourceBadge
                tag="NOAA + MAINE DMR"
                text="1990 Dockside Revenue: U.S. Atlantic Cod $61.3M (95.9M lbs) vs Maine Lobster $61.6M (28.1M lbs)"
                right={88}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={602}>
            <SafeKicker label="TWO $61M STARTING LINES · THEN THEIR PATHS SPLIT WIDE OPEN" tone="red" />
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
                label="1990 STARTING LINE → 34 YEARS LATER"
                fromValue="$61M TIE"
                toValue="OPPOSITE FATES"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={840}
                fontSize={80}
              />
              <HeroMetricCard tag="SAME NEW ENGLAND PIER" sub="Top-down quotas vs harbor gangs!" accent="light" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={16}>
                  1990 TIE
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_buoy_cutout.png"
              items={[
                { label: "U.S. COD (1990)", value: "$61.3M · 95.9M LBS" },
                { label: "MAINE LOBSTER (1990)", value: "$61.6M · 28.1M LBS" },
                { label: "GOVERNANCE SPLIT", value: "FEDERAL vs HARBOR", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_cod_collapse_stats (404..1024) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_10_overfishing_net.mp4"
          mode="fullbleed"
          kicker="TOP-DOWN FEDERAL MANAGEMENT · ROLLING QUOTAS & MESH RULES"
          playbackRate={0.92}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="COD -98.5% COLLAPSE"
            unitLabel="NOAA LANDINGS (M LBS)"
            bars={[
              { label: "1990 U.S. Cod Landings", value: 95.9, displayValue: "95.9M LBS" },
              { label: "2024 U.S. Cod Landings", value: 1.4, displayValue: "1.4M (-98.5%)", isRed: true },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={8}
            durationFrames={132}
          />
          <ContrastPenTag
            text="COD -98.5% — top-down quotas sparked a race to fish!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={10}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={621}>
              <SafeKicker label="THE TOP-DOWN TRAP · RACING AGAINST DISTANT QUOTAS" tone="red" />
              <MarkerFlowDiagram
                title="HOW *TOP-DOWN QUOTAS* BROKE *DOCKSIDE INCENTIVES*"
                subtitle="When crews treat distant regulators as rivals, every captain races before the season slams shut"
                layout="horizontal"
                nodes={[
                  { id: "c1", label: "D.C. QUOTAS", sub: "Rolling mesh rules" },
                  { id: "c2", label: "RIVALRY", sub: "Crew vs agency", isRed: true },
                  { id: "c3", label: "SEASON RACE", sub: "Hammer stock fast", isRed: true },
                  { id: "c4", label: "3–4% SSB", sub: "GoM crash (2013)", isRed: true },
                ]}
                edges={[
                  { from: "c1", to: "c2", label: "Zero Buy-In" },
                  { from: "c2", to: "c3", label: "Closing Clock", isRed: true },
                  { from: "c3", to: "c4", label: "+ Warming", isRed: true },
                ]}
                x={88}
                y={184}
                width={1744}
                height={460}
                startFrame={-24}
                seed={621}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/gavel_cutout.png"
                items={[
                  { label: "FEDERAL REGIME", value: "PERMITS + ROLLING QUOTAS" },
                  { label: "GOM COD BIOMASS (2013)", value: "3%–4% OF TARGET", accent: true },
                  { label: "INCENTIVE FAILURE", value: "RACE TO FISH", accent: true },
                ]}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={622}>
            <SafeKicker label="NOAA FISHERIES AUDIT · 1990 vs 2024 U.S. ATLANTIC COD" tone="red" />
            <MarkerSplitBar
              title="U.S. COD CATCH: *98.5% VANISHED*, *1.5% LEFT*"
              subtitle="NOAA commercial U.S. Atlantic cod landings: 95.9M lbs ($61.3M) in 1990 vs 1.4M lbs ($2.8M) in 2024"
              segments={[
                { label: "Lost Since 1990 (98.5%)", value: 94.5, displayValue: "-94.5M LBS", isRed: true },
                { label: "1.5%", value: 1.4, displayValue: "1.4M" },
              ]}
              x={88}
              y={214}
              width={1744}
              height={410}
              startFrame={-24}
              seed={622}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_trap_cutout.png"
              items={[
                { label: "1990 U.S. COD", value: "95.9M LBS · $61.3M" },
                { label: "2024 U.S. COD", value: "1.4M LBS · $2.8M", accent: true },
                { label: "TOTAL COLLAPSE", value: "-98.5% VOLUME", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={623}>
              <SafeKicker label="WHAT REMAINS OF NEW ENGLAND'S ICONIC COD FISHERY" tone="red" />
              <MarkerDonutChart
                title="ONLY *1.5%* OF 1990 COD LANDINGS SURVIVE"
                subtitle="Share of 1990 U.S. Atlantic cod commercial volume (95.9M lbs) still landed in 2024 (1.4M lbs · NOAA)"
                slices={[
                  { label: "Volume Lost Since 1990 (98.5%)", value: 94.5, displayValue: "98.5% (-94.5M lbs)", isRed: true },
                  { label: "2024 Remaining Catch (1.5%)", value: 1.4, displayValue: "1.5% (1.4M lbs)" },
                ]}
                centerLabel="1.5%"
                centerSub="REMAINING"
                x={88}
                y={182}
                width={1660}
                height={670}
                startFrame={-8}
                seed={623}
              />
              <SourceBadge
                tag="NOAA FISHERIES"
                text="U.S. Atlantic Cod: 95.9M lbs (1990) → 1.4M lbs (2024) · GoM SSB 3%–4% of Target (NEFSC)"
                right={88}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={624}>
            <SafeKicker label="EMPTY GROUNDFISH WHARVES · COASTAL NEW ENGLAND TODAY" tone="ink" />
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
              <HeroMetricCard tag="COD COLLAPSE (1990 → 2024)" sub="95.9M lbs plunged to 1.4M lbs!" accent="light" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={12}>
                  -98.5%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="2024 U.S. COD VALUE" sub="Down from $61.3M in 1990!" accent="ink" width={510}>
                $2.8M
              </HeroMetricCard>
              <HeroMetricCard tag="GOM SPAWNING STOCK" sub="NEFSC 2013 biomass floor!" accent="light" width={510}>
                3%–4%
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/gavel_cutout.png"
              tag="TOP-DOWN COUNTERFACTUAL · NOAA & NEFSC DATA"
              caption="Federal rolling quotas plus ocean warming left empty groundfish wharves — 2024 U.S. cod revenue sits at just $2.8M."
              left={88}
              bottom={84}
              width={1744}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_lobster_surge_nuance (1024..1735) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_11_coastal_bay.mp4"
          mode="fullbleed"
          kicker="SAME PIER, OPPOSITE CURVE · MAINE LOBSTER'S 4.7× VOLUME SURGE"
          badgeText="4.7× VOLUME BOOM"
          badgeSub="While cod vanished, Maine lobster surged from 28.1M lbs (1990) to 132.6M lbs (2016) and $743M (2021)."
          playbackRate={0.92}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep27/lobster_cutout.png"
            label="$743M PEAK (2021)"
            sublabel="132.6M lbs record (2016)!"
            position="top-right"
            stickerSize={188}
            startFrame={10}
            durationFrames={130}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={631}>
              <SafeKicker label="MAINE DMR + NOAA · DOCKSIDE REVENUE TRAJECTORY ($M)" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 196 }}>
                <StagedMarkerLineChart
                  title="MAINE LOBSTER HIT *$743M* WHILE COD FELL TO *$2.8M*"
                  subtitle="Maine commercial lobster dockside revenue ($M, Maine DMR) from 1990 tie to 2021 peak vs Cod crash"
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={665}
                  maxValue={920}
                  series={[
                    {
                      name: "Maine Lobster Dockside ($M)",
                      isRed: true,
                      revealStartFrame: 2,
                      revealDurationFrames: 42,
                      points: [
                        { label: "1990 (28.1M lbs)", value: 61.6, displayValue: "$61.6M" },
                        { label: "2000 (57.2M lbs)", value: 187.7, displayValue: "$187.7M" },
                        { label: "2016 (132.6M lbs)", value: 540.7, displayValue: "$541M" },
                        { label: "2021 Peak ($6.71/lb)", value: 743.0, displayValue: "$743M" },
                        { label: "2024 (87.3M lbs)", value: 536.5, displayValue: "$536M" },
                      ],
                    },
                  ]}
                  calloutText="SAME PIER: U.S. COD COLLAPSED FROM $61.3M (1990) TO $2.8M (2024)"
                  calloutFrame={28}
                  seed={631}
                />
              </div>
              <SourceBadge
                tag="MAINE DMR + NOAA"
                text="Maine Lobster: $61.6M (1990) → 132.6M lbs (2016) → $742.99M Peak (2021) vs U.S. Cod $2.8M (2024)"
                right={88}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={632}>
            <SafeKicker label="TWO ALL-TIME RECORDS · WEIGHT (2016) & VALUE (2021)" tone="red" />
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
              <HeroMetricCard tag="2016 VOLUME PEAK" sub="4.7× higher than 1990 catch!" accent="light" width={510}>
                132.6M LBS
              </HeroMetricCard>
              <HeroMetricCard tag="2021 VALUE PEAK" sub="$6.71/lb all-time Maine record!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={12} color="#FFFFFF">
                  $743M
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="U.S. COD (2024)" sub="Same coastal piers — 98.5% gone!" accent="light" width={510}>
                $2.8M
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep27/lobster_cutout.png"
              tag="MAINE DMR REVISED HISTORICAL TABLE (FEB 2026)"
              caption="Maine landings jumped 4.7x by weight (28.1M to 132.6M lbs in 2016) before strong prices pushed 2021 revenue to $742.99M."
              left={88}
              bottom={84}
              width={1744}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={633}>
              <SafeKicker label="ACHESON & GARDNER (2014) · HONEST BIOLOGY NUANCE" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="GULF OF MAINE ECOLOGICAL & INSTITUTIONAL RECORD"
                filingMeta="ACHESON & GARDNER (2014) · MARINE FISHERIES SCIENCE"
                excerptLines={[
                  {
                    text: "Marine scientists note that disappearing cod predators and early mild ocean warming helped young Maine lobsters survive in record numbers.",
                    highlightPhrase: "disappearing cod predators and early mild ocean warming",
                    highlightColor: "red",
                    highlightFrame: 4,
                  },
                  {
                    text: "Still, without local V-notching, double-gauge size limits, and zone trap caps, open-access fleets would have stripped that biological windfall clean.",
                    highlightPhrase: "local V-notching, double-gauge size limits, and zone trap caps",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Biology opened the door — rules kept breeders alive!"
                x={140}
                y={196}
                width={1640}
                startFrame={-10}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep27/lobster_buoy_cutout.png"
                items={[
                  { label: "ECOLOGY TAILWIND #1", value: "FEWER COD PREDATORS" },
                  { label: "ECOLOGY TAILWIND #2", value: "EARLY MILD WARMING" },
                  { label: "INSTITUTIONAL SHIELD", value: "V-NOTCH + TRAP CAPS", accent: true },
                ]}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={634}>
            <SafeKicker label="BIOLOGY + DISCIPLINE · WHY THE WINDFALL WASN'T STRIPPED" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep27/lobster_cutout.png"
              callouts={[
                {
                  fromX: 540,
                  fromY: 390,
                  toX: 775,
                  toY: 420,
                  label: "Fewer cod helped\njuveniles survive!",
                  noteX: 110,
                  noteY: 300,
                  curveOffset: -28,
                  startFrame: 6,
                },
                {
                  fromX: 1360,
                  fromY: 390,
                  toX: 1145,
                  toY: 430,
                  label: "V-notch & caps\nsaved breeders!",
                  noteX: 1380,
                  noteY: 300,
                  curveOffset: 28,
                  startFrame: 16,
                },
              ]}
              x={790}
              y={215}
              width={1920}
              height={820}
              cutoutWidth={340}
              rotationDeg={-2}
              startFrame={0}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_trap_cutout.png"
              items={[
                { label: "BREEDER RULE (1948)", value: "1/4\" TAIL V-NOTCH" },
                { label: "DOUBLE GAUGE (1933)", value: "3.25\" TO 5.0\" MAX", accent: true },
                { label: "WITHOUT RULES", value: "WINDFALL STRIPPED", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={635}>
            <SafeKicker label="THE HONEST COUNTERBALANCE · NOT A FAIRY TALE" tone="ink" />
            <ForensicStamp
              topLabel="BIOLOGY + HARBOR RULES"
              text="RULES LOCKED IT IN"
              subLabel="ECOLOGY LIFTED CATCH · V-NOTCH & CAPS KEPT IT ALIVE"
              x={450}
              y={292}
              width={1020}
              rotationDeg={-2.8}
              startFrame={8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_cutout.png"
              items={[
                { label: "1990 → 2016 WEIGHT", value: "28.1M → 132.6M LBS" },
                { label: "2021 VALUE PEAK", value: "$742.99M DOCKSIDE", accent: true },
                { label: "HONEST LIMIT NEXT", value: "MATINICUS (2009)", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_matinicus_failure_limit (1735..2271) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_12_wooden_skiff.mp4"
          mode="fullbleed"
          kicker="THE HONEST LIMIT · MATINICUS ISLAND (JULY 2009)"
          playbackRate={0.92}
          brightness={1.04}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1040}
            y={230}
            width={700}
            height={300}
            label="JULY 2009 · 2-WK CLOSURE"
            startFrame={10}
            durationFrames={128}
            seed={640}
          />
          <ContrastPenTag
            text="Backyard enforcement isn't a fairy tale when prices slump!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={12}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={641}>
              <SafeKicker label="SAUNDERS (2010, EMORY L.J.) · WHEN INFORMAL CONSENSUS CRACKS" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="MATINICUS ISLAND EMERGENCY CLOSURE · JULY 2009"
                filingMeta="SAUNDERS (2010, EMORY LAW JOURNAL) · MAINE DMR RECORD"
                excerptLines={[
                  {
                    text: "During a bitter 12-year lobster price slump in July 2009, a trap-cutting feud on remote Matinicus Island (~36 boats) boiled over into a violent dockside confrontation.",
                    highlightPhrase: "trap-cutting feud on remote Matinicus Island",
                    highlightColor: "red",
                    highlightFrame: 4,
                  },
                  {
                    text: "Maine's Department of Marine Resources stepped in and shut down Matinicus Island's lobster fishery for two full weeks in peak summer.",
                    highlightPhrase: "two full weeks in peak summer",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Unwritten justice can turn dangerous under stress!"
                x={140}
                y={196}
                width={1640}
                startFrame={-10}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep27/lobster_buoy_cutout.png"
                items={[
                  { label: "FINANCIAL STRESS", value: "12-YR PRICE LOW (2009)" },
                  { label: "ISLAND TERRITORY", value: "~36 BOATS · ~77 SQ MI" },
                  { label: "STATE INTERVENTION", value: "2-WK PEAK CLOSURE", accent: true },
                ]}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={642}>
            <SafeKicker label="THE BREAKING POINT · ECONOMIC STRESS vs UNWRITTEN JUSTICE" tone="red" />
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
                label="MATINICUS ISLAND · JULY 2009 OUTCOME"
                fromValue="TRAP FEUD"
                toValue="2-WK CLOSURE"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={840}
                fontSize={80}
              />
              <HeroMetricCard tag="PEAK SUMMER SHUTDOWN" sub="DMR halted island fishing mid-season!" accent="light" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={16}>
                  14 DAYS
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_trap_cutout.png"
              items={[
                { label: "WHEN NORMS WORK", value: "HIGH TRUST + STABLE PAY" },
                { label: "WHEN NORMS CRACK", value: "PRICE SLUMP + FEUDS", accent: true },
                { label: "INFORMAL LIMIT", value: "NO DUE PROCESS", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={643}>
              <SafeKicker label="NEXT CHAPTER · THE ONE SHOCK A POCKETKNIFE CAN'T CUT" tone="ink" />
              <ForensicStamp
                topLabel="SELF-GOVERNANCE BOUNDARY"
                text="CONSENSUS HAS LIMITS"
                subLabel="LOCAL RULES POLICE TRAPS — NOT MACRO SHOCKS"
                x={450}
                y={292}
                width={1020}
                rotationDeg={-2.8}
                startFrame={8}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep27/lobster_cutout.png"
                items={[
                  { label: "INFORMAL JUSTICE", value: "FRAGILE IN SLUMPS" },
                  { label: "LOCAL CONTROL", value: "STOPS AT COVE LINE", accent: true },
                  { label: "UP NEXT · CH 07", value: "WARMING OCEAN SHOCK", accent: true },
                ]}
                bottom={84}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
