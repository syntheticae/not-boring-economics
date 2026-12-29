import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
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
import { EditorialBarChart, MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp27Chapter, sliceSubShots } from "./chapterHelpers";

const CH01 = getEp27Chapter("ch01");
const B1 = getBeat(CH01, "b01_harbor_line_hook"); // 0..548 (548f)
const B2 = getBeat(CH01, "b02_dockside_scale"); // 548..1111 (563f)
const B3 = getBeat(CH01, "b03_tragedy_textbook_bet"); // 1111..1622 (511f)
const B4 = getBeat(CH01, "b04_cartel_thesis"); // 1622..2112 (490f)

const S1 = sliceSubShots(B1, 140); // [137, 137, 137, 137]
const S2 = sliceSubShots(B2, 145); // [141, 141, 141, 140]
const S3 = sliceSubShots(B3, 132); // [128, 128, 128, 127]
const S4 = sliceSubShots(B4, 126); // [123, 123, 122, 122]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch02:
 * S1[0](137, broll_01_harbor_wharf) + S1[3](137, broll_02_lighthouse_island)
 * + S3[1](128, broll_03_rocky_coast_waves) + S3[3](127, broll_04_lobster_plate)
 * + S4[1](123, broll_05_fishing_net_aerial)
 * = 652f (30.9% of 2112f).
 */
export const brollDurationFrames = 652;

/** Opening Archetype: PriceTagParadoxSplit — legal state permit vs. unwritten -$200 trap line over Maine wharf footage. */
const PriceTagParadoxSplit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leftP = spring({ frame, fps, config: { damping: 14, stiffness: 215, mass: 0.76 } });
  const rightP = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 220, mass: 0.74 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 174,
        display: "flex",
        alignItems: "stretch",
        justifyContent: "space-between",
        gap: 32,
        zIndex: 32,
      }}
    >
      <div
        style={{
          flex: 1.12,
          backgroundColor: "rgba(253,253,251,0.97)",
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `14px solid ${NBE_COLORS.red}`,
          padding: "24px 30px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.42)",
          transform: `translateY(${((1 - leftP) * 28).toFixed(1)}px) rotate(-0.45deg)`,
          opacity: Math.min(1, leftP * 1.6),
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <Img
          src={staticFile("media/ep27/lobster_trap_cutout.png")}
          style={{
            width: 158,
            height: 196,
            objectFit: "contain",
            flexShrink: 0,
            filter: "drop-shadow(0 16px 24px rgba(17,17,17,0.34))",
          }}
        />
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: 1.7,
              color: NBE_COLORS.red,
              marginBottom: 10,
            }}
          >
            MAINE COMMERCIAL LICENSE · LEGAL ON PAPER
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 74,
              fontWeight: 700,
              color: NBE_COLORS.ink,
              lineHeight: 0.94,
              marginBottom: 12,
            }}
          >
            DROP ONE TRAP: -$200
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.hand,
              fontSize: 36,
              fontWeight: 700,
              color: NBE_COLORS.ink,
              lineHeight: 1.05,
            }}
          >
            Cross Maine&apos;s invisible cove line without local consent, and your buoy rope gets sliced clean!
          </div>
        </div>
      </div>

      <div
        style={{
          width: 506,
          backgroundColor: "rgba(17,17,17,0.96)",
          border: `4px solid ${NBE_COLORS.red}`,
          padding: "24px 28px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.46)",
          transform: `translateY(${((1 - rightP) * 26).toFixed(1)}px) rotate(0.45deg)`,
          opacity: Math.min(1, rightP * 1.6),
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            backgroundColor: NBE_COLORS.red,
            border: "2.5px solid #FFFFFF",
            padding: "8px 16px",
            textAlign: "center",
            fontFamily: NBE_FONTS.mono,
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: 2.0,
            color: "#FFFFFF",
          }}
        >
          UNWRITTEN HARBOR BORDER
        </div>
        <SplitFlapCounterNBE
          label="WHAT HAPPENS WITHOUT LOCAL CONSENT"
          fromValue="LEGAL PERMIT"
          toValue="$200 SUNK"
          flipFrame={12}
          flipDuration={14}
          tone="ink"
          width={442}
          fontSize={58}
        />
        <div
          style={{
            fontFamily: NBE_FONTS.hand,
            fontSize: 32,
            fontWeight: 700,
            color: "#FFFFFF",
            lineHeight: 1.05,
          }}
        >
          Zero Coast Guard calls — policed from the dock up.
        </div>
      </div>
    </div>
  );
};

export const Ep27Ch01PriceParadoxHook: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 30 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[3].startFrame + 10, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_harbor_line_hook (0..548) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_01_harbor_wharf.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="WILD MONEY & HISTORY · MAINE LOBSTER COMMONS AUDIT"
          brightness={1.08}
        >
          <PriceTagParadoxSplit />
          <BrollStickerPopupNBE
            stickerSrc="media/ep27/lobster_buoy_cutout.png"
            label="$200 TRAP SUNK"
            sublabel="Zero police called!"
            position="bottom-right"
            stickerSize={192}
            startFrame={14}
            durationFrames={114}
            seed={2701}
          />
          <ContrastPenTag
            text="Open ocean on paper — locked turf below the waterline!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={10}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2702}>
            <SafeKicker label="THE ATLANTIC PARADOX · OFFICIAL PERMIT vs. UNWRITTEN TURF" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="OFFICIAL MAINE STATE PERMIT"
              leftValue={100}
              leftSuffix="% LEGAL"
              leftSub="Every nautical chart shows wide-open public Atlantic seabed with zero drawn harbor borders"
              unitCount={25}
              unitShape="box"
              rightEyebrow="UNWRITTEN ISLAND HARBOR TURF"
              rightStat="-$200"
              rightSub="Trespass across an island cove line without permission, and rival boats slice your rope!"
              rightCutoutSrc="media/ep27/lobster_buoy_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge
              tag="ACHESON (1988)"
              text="The Lobster Gangs of Maine · Informal Coastal Territory Audit"
              right={88}
              bottom={76}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2703}>
            <SafeKicker label="NO COAST GUARD · SELF-POLICED FROM THE DOCK" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep27/lobster_trap_cutout.png"
              x={740}
              y={192}
              cutoutWidth={440}
              noteColor="#FAFAF7"
              arrowColor={NBE_SURFACES.ink.accentText}
              callouts={[
                {
                  fromX: 468,
                  fromY: 600,
                  toX: 748,
                  toY: 420,
                  label: "NO COAST GUARD",
                  noteX: 112,
                  noteY: 600,
                  curveOffset: -38,
                  startFrame: 4,
                },
                {
                  fromX: 1412,
                  fromY: 600,
                  toX: 1172,
                  toY: 420,
                  label: "$200 TRAP SUNK",
                  noteX: 1340,
                  noteY: 600,
                  curveOffset: 38,
                  startFrame: 12,
                },
              ]}
              startFrame={0}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_buoy_cutout.png"
              items={[
                { label: "NAUTICAL CHART", value: "WIDE OPEN SEA" },
                { label: "INFORMAL RULE", value: "LOCAL CONSENT ONLY", accent: true },
                { label: "REPEAT TRESPASS", value: "BUOY ROPE SLICED", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_02_lighthouse_island.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="OFFSHORE ISLAND HARBORS · UNWRITTEN PROPERTY LINES"
          badgeText="INVISIBLE COVE LINE"
          badgeSub="Cross into an island harbor without local permission, and rival boats never call the Coast Guard."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={500}
            y={220}
            width={920}
            height={340}
            label="REPEAT TRESPASSERS LOSE BUOY LINES CLEAN"
            startFrame={10}
            durationFrames={114}
            seed={2704}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_dockside_scale (548..1111) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={2705}>
              <SafeKicker label="THE SCALE QUESTION · AMERICA'S COLD-WATER ENGINE" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep27/lobster_cutout.png"
                x={740}
                y={178}
                cutoutWidth={440}
                noteColor="#FAFAF7"
                arrowColor="#FF625B"
                callouts={[
                  {
                    fromX: 468,
                    fromY: 560,
                    toX: 755,
                    toY: 425,
                    label: "~80% U.S. CATCH",
                    noteX: 112,
                    noteY: 560,
                    curveOffset: -34,
                    startFrame: 2,
                  },
                  {
                    fromX: 1412,
                    fromY: 560,
                    toX: 1165,
                    toY: 425,
                    label: "$743M 2021 PEAK",
                    noteX: 1348,
                    noteY: 560,
                    curveOffset: 34,
                    startFrame: 8,
                  },
                ]}
                startFrame={0}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep27/lobster_buoy_cutout.png"
                items={[
                  { label: "U.S. LOBSTER TOTAL (2024)", value: "$720M / 113M LBS" },
                  { label: "MAINE SHARE OF U.S. CATCH", value: "77.2%–80%", accent: true },
                  { label: "MAINE 2021 DOCK PEAK", value: "$743 MILLION", accent: true },
                ]}
                bottom={76}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2706}>
            <SafeKicker label="NOAA + MAINE DMR LANDINGS LEDGER · 2024 U.S. SHARE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 196 }}>
              <EditorialBarChart
                title="MAINE BOATS HAUL *~80%* OF U.S. LOBSTER"
                subtitle="Share of U.S. commercial American lobster landings (113M lbs / $720M total in 2024; ME + MA = 93%)"
                rows={[
                  {
                    label: "Maine Harbor Fleet (87.28M lbs in 2024)",
                    value: 77.2,
                    displayValue: "~80% U.S.",
                    isRed: true,
                    note: "Lion's share!",
                  },
                  {
                    label: "Massachusetts Fleet (Combined ME+MA = 93%)",
                    value: 15.8,
                    displayValue: "~16% U.S.",
                    note: "Neighbor state",
                  },
                  {
                    label: "All Other U.S. Atlantic States Combined",
                    value: 7.0,
                    displayValue: "~7% U.S.",
                    note: "Depleted south",
                  },
                ]}
                surface="cream"
                framed={false}
                width={1744}
                height={530}
                startFrame={2}
                rowStaggerFrames={8}
                barDurationFrames={15}
                seed={2706}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_cutout.png"
              items={[
                { label: "U.S. LOBSTER (2024)", value: "$720M · 113M LBS" },
                { label: "MAINE 2024 DOCKSIDE", value: "$536.47M", accent: true },
                { label: "MAINE 2025* PRELIM.", value: "$461.38M" },
              ]}
              bottom={76}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2707}>
            <SafeKicker label="MAINE DMR HISTORICAL TABLE (FEB 2026) · 1990–2025*" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 184 }}>
              <StagedMarkerLineChart
                title="MAINE DOCKSIDE VALUE PEAKED AT *$743M*"
                subtitle="Annual dockside landings value ($ Millions, nominal; 2021 single-year peak before cooling to $461M in 2025*)"
                surface="ink"
                framed={false}
                width={1744}
                height={556}
                maxValue={860}
                series={[
                  {
                    name: "Maine Dockside Value ($M)",
                    isRed: true,
                    revealStartFrame: -18,
                    revealDurationFrames: 28,
                    points: [
                      { label: "1990", value: 61.6, displayValue: "$61.6M" },
                      { label: "2000", value: 187.7, displayValue: "$187.7M" },
                      { label: "2010", value: 318.1, displayValue: "$318.1M" },
                      { label: "2016", value: 540.7, displayValue: "$540.7M" },
                      { label: "2021", value: 743.0, displayValue: "$743.0M" },
                      { label: "2025*", value: 461.4, displayValue: "$461.4M" },
                    ],
                  },
                ]}
                calloutText="2021 ALL-TIME PEAK: $742.99M ($461.4M IN 2025*)"
                calloutFrame={12}
                seed={2707}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_trap_cutout.png"
              items={[
                { label: "2016 VOLUME PEAK", value: "132.60M LBS" },
                { label: "2021 VALUE PEAK", value: "$742.99M ($6.71/LB)", accent: true },
                { label: "2024–2025* RUN RATE", value: "$461M–$536M / YR" },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2708}>
            <SafeKicker label="DOCKSIDE RECEIPT · WHY STANDARD THEORY SAYS THIS FAILS" tone="ink" />
            <ThermalReceipt
              header="MAINE DMR DOCKSIDE AUDIT"
              subHeader="COMMERCIAL LOBSTER LANDINGS · REVISED FEB 2026"
              items={[
                { label: "1990 Dockside Total", price: "$61.6M", sublabel: "28.07M lbs · 6,617 licenses" },
                { label: "2016 All-Time Volume", price: "132.6M LBS", sublabel: "$540.7M · 2.87M traps" },
                { label: "2021 All-Time Value", price: "$743.0M", sublabel: "110.70M lbs @ $6.71/lb peak" },
                { label: "2025* Preliminary", price: "$461.4M", sublabel: "78.83M lbs · still #1 in U.S." },
              ]}
              footer="UNWRITTEN HARBOR RULES BEAT OPEN-ACCESS COLLAPSE"
              circleIndex={2}
              circleStartFrame={16}
              x={108}
              y={188}
              width={650}
              printStartFrame={-18}
              framesPerLine={4}
            />
            <div style={{ position: "absolute", left: 836, top: 204, width: 996 }}>
              <HeroMetricCard
                tag="2021 DOCKSIDE PEAK"
                sub="Still ~$461M–$536M/yr straight to Maine boats!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={10}>
                  $743M
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep27/lobster_cutout.png"
              tag="WHOLESALE SUPPLY CHAIN"
              caption="Beyond dockside landings, Maine's lobster wholesale chain adds roughly $1B/yr (Donihue / Colby 2018)."
              right={88}
              bottom={156}
              width={996}
            />
            <SourceBadge
              tag="MAINE DMR"
              text="Historical Landings Table (1880–2025*) · Feb 2026 Release"
              right={88}
              bottom={76}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_tragedy_textbook_bet (1111..1622) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2709}>
              <SafeKicker label="THE TEXTBOOK WARNING · SCIENCE MAGAZINE (DEC 1968)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="GARRETT HARDIN · SCIENCE, VOL. 162, NO. 3859 (1968)"
                filingMeta="THE TRAGEDY OF THE COMMONS · DOI 10.1126/SCIENCE.162.3859.1243"
                excerptLines={[
                  {
                    text: "Give self-interested players open access to a shared natural resource, and every player captures +1 private gain while sharing the -1 depletion cost.",
                    highlightPhrase: "+1 private gain while sharing the -1 depletion cost",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Everybody grabs fast before the neighbor strips the ocean bare — leaving economists with only two escapes: privatize or federalize.",
                    highlightPhrase: "only two escapes: privatize or federalize",
                    highlightColor: "red",
                    highlightFrame: 18,
                  },
                ]}
                marginNote="Standard economics bet on inevitable ruin!"
                x={140}
                y={196}
                width={1520}
                startFrame={-8}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep27/lobster_trap_cutout.png"
                items={[
                  { label: "PRIVATE UPSIDE", value: "+1 TO GRABBER" },
                  { label: "OVERFISHING COST", value: "-1 SHARED BY ALL", accent: true },
                  { label: "HARDIN'S VERDICT", value: "PRIVATIZE OR STATE RULE", accent: true },
                ]}
                bottom={76}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_03_rocky_coast_waves.mp4"
          mode="fullbleed"
          kicker="OPEN-ACCESS INCENTIVE TRAP · RACE TO THE BOTTOM"
          badgeText="GRAB BEFORE YOUR NEIGHBOR"
          badgeSub="When nobody owns the seabed, leaving fish to grow just hands tomorrow's profit to a stranger."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep27/lobster_buoy_cutout.png"
            label="COMMONS TRAP"
            sublabel="+1 gain · -1 shared!"
            position="top-right"
            stickerSize={200}
            startFrame={8}
            durationFrames={110}
            seed={2710}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2711}>
            <SafeKicker label="THE BINARY TRAP · ONLY TWO TEXTBOOK SOLUTIONS" tone="red" />
            <MarkerFlowDiagram
              title="ECONOMICS' *TWO* STANDARD EXITS (AND MAINE'S 3RD)"
              subtitle="Mainstream theory assumed shared oceans must be sold privately or patrolled from Washington"
              layout="horizontal"
              surface="ink"
              nodes={[
                { id: "c1", label: "OPEN OCEAN", sub: "Shared seabed" },
                { id: "c2", label: "PRIVATIZE", sub: "Sell ocean floor" },
                { id: "c3", label: "WASHINGTON", sub: "Top-down quotas" },
                { id: "c4", label: "HARBOR GANGS", sub: "Maine's 3rd path", isRed: true },
              ]}
              edges={[
                { from: "c1", to: "c2", label: "Option 1" },
                { from: "c1", to: "c3", label: "Option 2" },
                { from: "c3", to: "c4", label: "Maine Ignored Both", isRed: true },
              ]}
              x={88}
              y={184}
              width={1744}
              height={460}
              startFrame={-24}
              seed={2711}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_buoy_cutout.png"
              items={[
                { label: "TEXTBOOK FIX #1", value: "PRIVATE DEEDS" },
                { label: "TEXTBOOK FIX #2", value: "FEDERAL QUOTAS" },
                { label: "MAINE'S CHOICE", value: "SELF-GOVERNED HARBORS", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_04_lobster_plate.mp4"
          mode="fullbleed"
          kicker="MAINE IGNORED BOTH TEXTBOOK OPTIONS"
          badgeText="NEITHER PRIVATE NOR FEDERAL"
          badgeSub="Maine didn't auction the Atlantic seabed — and didn't wait for Washington to police every cove."
          brightness={1.12}
        />
      </Sequence>

      {/* ==================== BEAT 4: b04_cartel_thesis (1622..2112) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2712}>
              <SafeKicker label="THE 1990 NATURAL EXPERIMENT · DEAD HEAT AT THE DOCK" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 204,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "stretch",
                  gap: 40,
                }}
              >
                <HeroMetricCard
                  tag="MAINE LOBSTER · 1990 DOCKSIDE"
                  sub="Backyard harbor gangs + local tail rules!"
                  accent="red"
                  width={510}
                >
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                    $61.6M
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard
                  tag="1990 STARTING LINE"
                  sub="Same coast · virtually identical revenue!"
                  accent="light"
                  width={510}
                >
                  DEAD TIE
                </HeroMetricCard>
                <HeroMetricCard
                  tag="U.S. ATLANTIC COD · 1990 DOCKSIDE"
                  sub="Federal patrol boats + rolling quotas!"
                  accent="ink"
                  width={510}
                >
                  $61.3M
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep27/lobster_cutout.png"
                tag="HARBOR-GOVERNED LOBSTER"
                caption="28.07M lbs in 1990 ($61.63M) — climbed 4.7x in volume to 132.60M lbs by 2016."
                left={88}
                bottom={84}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep27/lobster_buoy_cutout.png"
                tag="FEDERALLY MANAGED COD"
                caption="95.9M lbs in 1990 ($61.3M) — plunged 98.5% down to 1.4M lbs ($2.8M) by 2024."
                right={88}
                bottom={84}
                width={844}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_05_fishing_net_aerial.mp4"
          mode="fullbleed"
          kicker="TWO $61M FISHERIES · OPPOSITE GOVERNANCE MODELS"
          badgeText="PATROLS vs. HARBOR GANGS"
          badgeSub="One fishery got federal patrol boats and rolling quotas. The other got backyard harbor gangs."
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="1990 DOCKSIDE TIE"
            unitLabel="DMR + NOAA"
            bars={[
              { label: "Maine Lobster (1990)", value: 61.6, displayValue: "$61.6M", isRed: true },
              { label: "U.S. Atlantic Cod (1990)", value: 61.3, displayValue: "$61.3M" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-12}
            durationFrames={160}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2713}>
            <SafeKicker label="THE CORE PARADOX · WHY DID THE FEDERALLY MANAGED FISH CRASH?" tone="red" />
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
                label="34 YEARS AFTER THE 1990 $61M DEAD HEAT"
                fromValue="SAME $61M START"
                toValue="COD -98.5% CRASH"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={860}
                fontSize={74}
              />
              <HeroMetricCard
                tag="LOBSTER PEAK (2021)"
                sub="Harbor rules outlasted top-down quotas!"
                accent="red"
                width={500}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={14}>
                  $743M
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_trap_cutout.png"
              items={[
                { label: "U.S. COD (1990 → 2024)", value: "95.9M → 1.4M LBS" },
                { label: "MAINE LOBSTER (1990 → 2016)", value: "28.1M → 132.6M LBS", accent: true },
                { label: "THE THESIS", value: "BOTTOM-UP COMMONS WORK", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2714}>
            <SafeKicker label="NEXT: HOW INVISIBLE WATER BORDERS ACTUALLY WORK" tone="ink" />
            <ForensicStamp
              topLabel="MAINE COAST · FIELD AUDIT"
              text="GANGS BEAT QUOTAS"
              subLabel="NEXT: THE 2-MILE BIOLOGICAL MOAT BEHIND HARBOR TURF"
              x={440}
              y={256}
              width={1040}
              rotationDeg={-2.6}
              startFrame={6}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_cutout.png"
              items={[
                { label: "HARDIN'S BET", value: "OPEN ACCESS = RUIN" },
                { label: "MAINE'S REALITY", value: "~80% OF U.S. CATCH", accent: true },
                { label: "CHAPTER 02", value: "LOBSTER BIOLOGY + TURF", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
