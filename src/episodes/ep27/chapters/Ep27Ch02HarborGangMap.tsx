import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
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
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { CommonsTerritoryBoard } from "../../../components/nbe/CommonsTerritoryBoard";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp27Chapter, sliceSubShots } from "./chapterHelpers";

const CH02 = getEp27Chapter("ch02");
const B1 = getBeat(CH02, "b01_lobster_biology_moat"); // 0..567 (567f)
const B2 = getBeat(CH02, "b02_gang_entry_rules"); // 567..1105 (538f)
const B3 = getBeat(CH02, "b03_perimeter_vs_nucleated"); // 1105..1723 (618f)
const B4 = getBeat(CH02, "b04_island_income_payoff"); // 1723..2272 (549f)

const S1 = sliceSubShots(B1, 145); // [142, 142, 142, 141]
const S2 = sliceSubShots(B2, 136); // [135, 135, 134, 134]
const S3 = sliceSubShots(B3, 156); // [155, 155, 154, 154]
const S4 = sliceSubShots(B4, 140); // [138, 137, 137, 137]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch01 or Ch03:
 * S1[0](142, broll_08_granite_shore) + S2[0](135, broll_09_wooden_pier)
 * + S3[3](154, broll_06_trawler_ocean) + S4[0](138, broll_07_cash_count)
 * + S4[3](137, broll_10_overfishing_net)
 * = 706f (31.1% of 2272f).
 */
export const brollDurationFrames = 706;

const GANG_GATES = [
  {
    step: "GATE 01",
    title: "TOWN RESIDENCY",
    tag: "LIVE IN HARBOR",
    body: "Commuting outsiders can buy a state license, yet harbor gangs require living in town year-round.",
    isRed: false,
  },
  {
    step: "GATE 02",
    title: "LOCAL KINSHIP ROOTS",
    tag: "FAMILY TIES",
    body: "Multi-generational lobstering families anchor long-term incentives so crews protect the same cove.",
    isRed: false,
  },
  {
    step: "GATE 03",
    title: "WHARF ACCEPTANCE",
    tag: "8–50 BOATS",
    body: "Veteran captains at the wharf vet newcomers face to face — freezing out uninvited outsiders fast.",
    isRed: true,
  },
];

export const Ep27Ch02HarborGangMap: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 24, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 12, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_lobster_biology_moat (0..567) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_08_granite_shore.mp4"
          playbackRate={0.95}
          mode="fullbleed"
          kicker="CHAPTER 02 · THE BIOLOGICAL MOAT BEHIND HARBOR TURF"
          badgeText="STUBBORN HOMEBODIES"
          badgeSub="You can't fence migratory tuna or cod — yet tagged Maine lobsters rarely wander two miles."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep27/lobster_cutout.png"
            label="2-MILE RANGE"
            sublabel="<100 sq mi turf!"
            position="top-right"
            stickerSize={204}
            startFrame={8}
            durationFrames={124}
            seed={2720}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2721}>
            <SafeKicker label="TAGGING BIOLOGY · WHY LOBSTER COVES ARE DEFENDABLE" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep27/lobster_cutout.png"
              x={720}
              y={192}
              cutoutWidth={480}
              callouts={[
                {
                  fromX: 468,
                  fromY: 600,
                  toX: 742,
                  toY: 425,
                  label: "2-MILE HOME RANGE",
                  noteX: 100,
                  noteY: 600,
                  curveOffset: -36,
                  startFrame: 4,
                },
                {
                  fromX: 1412,
                  fromY: 600,
                  toX: 1178,
                  toY: 425,
                  label: "<100 SQ MI TURF",
                  noteX: 1340,
                  noteY: 600,
                  curveOffset: 36,
                  startFrame: 12,
                },
              ]}
              startFrame={0}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_buoy_cutout.png"
              items={[
                { label: "TUNA & COD RANGE", value: "OCEAN-WIDE MIGRATION" },
                { label: "LOBSTER RECAPTURE", value: "MOST < 2 MILES", accent: true },
                { label: "DEFENDABLE GROUNDS", value: "< 100 SQ MILES", accent: true },
              ]}
              bottom={72}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2722}>
            <SafeKicker label="GEOGRAPHY OF EXCLUSION · MIGRATORY vs. SEDENTARY" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="OCEAN-WIDE MIGRATORY COD"
              leftValue={1000}
              leftSuffix="+ MI"
              leftSub="Roams entire continental shelves — impossible for one village harbor to defend or monitor"
              unitCount={36}
              unitShape="dot"
              rightEyebrow="SEDENTARY MAINE LOBSTER"
              rightStat="<2 MILES"
              rightSub="Most tagged lobsters stay home — letting small harbor gangs guard coves under 100 sq mi!"
              rightCutoutSrc="media/ep27/lobster_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge
              tag="WARING & ACHESON"
              text="2017 Behavioral Ecology · Sedentary Range (~32 km/yr max; most < 2 mi)"
              right={88}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2723}>
            <SafeKicker label="THE BIOLOGICAL QUIRK THAT CHANGED EVERYTHING" tone="ink" />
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
                label="WHY LOCAL BORDERS ONLY STICK ON LOBSTER"
                fromValue="OPEN OCEAN STOCK"
                toValue="STAY-HOME ASSET"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={860}
                fontSize={72}
              />
              <HeroMetricCard
                tag="MATINICUS ISLAND TURF"
                sub="~36 boats defending one island patch!"
                accent="light"
                width={500}
              >
                <RedPenWrap mode="circle" padY={10} startFrame={14}>
                  ~77 SQ MI
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_trap_cutout.png"
              items={[
                { label: "TAGGED STAY-HOME", value: "WITHIN 2 MILES" },
                { label: "HARBOR TERRITORY", value: "< 100 SQ MILES", accent: true },
                { label: "LOCAL INCENTIVE", value: "LEAVE SMALL STOCK TO GROW", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_gang_entry_rules (567..1105) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_09_wooden_pier.mp4"
          mode="fullbleed"
          kicker="ANTHROPOLOGIST JAMES ACHESON · DECADES ON WORKING BOATS"
          badgeText="8 TO 50 BOATS PER GANG"
          badgeSub="Buying a state permit isn't enough — you must live in town, hold family roots, and earn wharf trust."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={640}
            y={220}
            width={640}
            height={340}
            label="OUTSIDERS GET FROZEN OUT FAST"
            startFrame={10}
            durationFrames={114}
            seed={2724}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <DeskCameraCanvas
            worldWidth={2680}
            worldHeight={1320}
            keyframes={[
              { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
              { frame: 52, fx: 1320, fy: 540, zoom: 1.03 },
              { frame: 108, fx: 1680, fy: 540, zoom: 1.04 },
              { frame: 134, fx: 1710, fy: 540, zoom: 1.05 },
            ]}
          >
            {/* Top Archival Desk Banner */}
            <div
              style={{
                position: "absolute",
                left: 100,
                top: 84,
                display: "flex",
                alignItems: "center",
                gap: 18,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.red,
                  color: "#FFFFFF",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: 2.0,
                  padding: "8px 18px",
                }}
              >
                HARBOR GANG MEMBERSHIP LEDGER · ACHESON FIELD NOTES
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 40, fontWeight: 800, color: NBE_COLORS.ink }}>
                Why a State License Alone Won&apos;t Let You Drop a Single Trap
              </div>
            </div>

            {/* Left Anchor: ThermalReceipt of Harbor Gang Membership */}
            <ThermalReceipt
              header="HARBOR GANG ENTRY LEDGER"
              subHeader="INFORMAL COASTAL ADMISSION · 1900–1995"
              items={[
                { label: "Gang Fleet Size", price: "8–50 BOATS", sublabel: "Tight local coastal crews" },
                { label: "Town Residency", price: "REQUIRED", sublabel: "Must live in harbor town" },
                { label: "Family Kinship", price: "VETTED", sublabel: "Local maritime roots" },
                { label: "Wharf Acceptance", price: "MANDATORY", sublabel: "Veteran captains decide" },
              ]}
              footer="STATE PERMIT ALONE = FROZEN OUT OF HARBOR WATER"
              circleIndex={3}
              circleStartFrame={18}
              x={100}
              y={178}
              width={620}
              printStartFrame={-18}
              framesPerLine={4}
              rotationDeg={-1.2}
            />

            {/* Right Pan: Three Entry Gate Field Cards */}
            {GANG_GATES.map((g, idx) => (
              <div
                key={g.step}
                style={{
                  position: "absolute",
                  left: 790 + idx * 590,
                  top: 214,
                  width: 540,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3.5px solid ${g.isRed ? NBE_COLORS.red : NBE_COLORS.ink}`,
                  borderTop: `12px solid ${g.isRed ? NBE_COLORS.red : NBE_COLORS.ink}`,
                  padding: "24px 28px",
                  boxShadow: "0 20px 42px rgba(17,17,17,0.16)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <span
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 16,
                      fontWeight: 800,
                      letterSpacing: 1.6,
                      color: g.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
                    }}
                  >
                    {g.step}
                  </span>
                  <span
                    style={{
                      backgroundColor: g.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
                      color: "#FFFFFF",
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 13,
                      fontWeight: 800,
                      padding: "4px 10px",
                      letterSpacing: 1.2,
                    }}
                  >
                    {g.tag}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 44,
                    fontWeight: 700,
                    color: NBE_COLORS.ink,
                    lineHeight: 1.0,
                    marginBottom: 14,
                  }}
                >
                  {g.title}
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.body,
                    fontSize: 20,
                    fontWeight: 500,
                    color: NBE_COLORS.inkSoft,
                    lineHeight: 1.38,
                  }}
                >
                  {g.body}
                </div>
              </div>
            ))}

            {/* Continuous Lower Archival Ledger Bar spanning full pan */}
            <div
              style={{
                position: "absolute",
                left: 790,
                top: 660,
                width: 1720,
                backgroundColor: NBE_COLORS.ink,
                border: `3px solid ${NBE_COLORS.red}`,
                padding: "22px 32px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 32,
                boxShadow: "0 22px 46px rgba(17,17,17,0.28)",
              }}
            >
              <Img
                src={staticFile("media/ep27/lobster_buoy_cutout.png")}
                style={{ width: 104, height: 104, objectFit: "contain", flexShrink: 0 }}
              />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: 1.8,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  JAMES ACHESON FIELD RECORD · MAINE HARBOR GANGS (1975–1993)
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 44,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    marginTop: 4,
                  }}
                >
                  RESIDENCY + KINSHIP + WHARF ACCEPTANCE = 8 TO 50 BOATS PER HARBOR
                </div>
              </div>
              <Img
                src={staticFile("media/ep27/lobster_trap_cutout.png")}
                style={{ width: 112, height: 104, objectFit: "contain", flexShrink: 0 }}
              />
            </div>
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2725}>
            <SafeKicker label="FIELD ANTHROPOLOGY · JAMES ACHESON (1975 / 1988)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="JAMES M. ACHESON · HUMAN ECOLOGY (1975) & LOBSTER GANGS (1988)"
              filingMeta="INFORMAL ENTRY RULES · MAINE COASTAL HARBOR TERRITORIES"
              excerptLines={[
                {
                  text: "Each harbor gang numbers between eight and fifty boats; holding a Maine state license grants zero informal entry to local water.",
                  highlightPhrase: "between eight and fifty boats",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Newcomers must live in town, prove kinship or local roots, and win acceptance from veteran crews — or get frozen out fast.",
                  highlightPhrase: "frozen out fast",
                  highlightColor: "red",
                  highlightFrame: 18,
                },
              ]}
              marginNote="Social vetting beat open-access crowding!"
              x={140}
              y={196}
              width={1520}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_buoy_cutout.png"
              items={[
                { label: "GANG SCALE", value: "8–50 BOATS" },
                { label: "STATE PERMIT ALONE", value: "NOT ENOUGH", accent: true },
                { label: "REAL GATEKEEPER", value: "WHARF VETERANS", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2726}>
            <SafeKicker label="THE INFORMAL ADMISSION PIPELINE · DOCK TO COVE" tone="ink" />
            <MarkerFlowDiagram
              title="FOUR GATES BEFORE DROPPING A *SINGLE* TRAP"
              subtitle="How tight coastal communities restricted fishing pressure decades before statewide limits"
              layout="horizontal"
              nodes={[
                { id: "e1", label: "STATE LICENSE", sub: "Paper baseline" },
                { id: "e2", label: "TOWN ROOTS", sub: "Residency + kin" },
                { id: "e3", label: "WHARF TRUST", sub: "Veteran nod", isRed: true },
                { id: "e4", label: "HARBOR TURF", sub: "8–50 boat crew", isRed: true },
              ]}
              edges={[
                { from: "e1", to: "e2", label: "Not Enough" },
                { from: "e2", to: "e3", label: "Vetted Daily" },
                { from: "e3", to: "e4", label: "Access Earned", isRed: true },
              ]}
              x={88}
              y={184}
              width={1744}
              height={460}
              startFrame={-24}
              seed={2726}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_trap_cutout.png"
              items={[
                { label: "INFORMAL ERA", value: "1900–1995" },
                { label: "ENTRY BARRIER", value: "RESIDENCY + KINSHIP", accent: true },
                { label: "OUTSIDER FATE", value: "EXCLUDED FROM COVE" },
              ]}
              bottom={76}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_perimeter_vs_nucleated (1105..1723) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2727}>
            <SafeKicker label="TWO TURF REGIMES · MAINLAND vs. OFFSHORE ISLANDS" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="MAINLAND NUCLEATED HARBORS"
              leftValue={800}
              leftSuffix=" TRAPS"
              leftSub="Strong rights near the wharf, yet outer boundaries blur in deeper water — looser defense"
              unitCount={40}
              unitShape="box"
              rightEyebrow="ISLAND PERIMETER (MONHEGAN)"
              rightStat="400 TRAPS"
              rightSub="Monhegan, Green Island & Matinicus draw razor-sharp outer lines — zero blurry fringe!"
              rightCutoutSrc="media/ep27/lobster_buoy_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge
              tag="ACHESON (1975/93)"
              text="Perimeter-Defended Islands vs. Nucleated Mainland Harbors"
              right={88}
              bottom={76}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* HERO INNOVATION BET SHOWCASE: CommonsTerritoryBoard wrapped in MotionHold + timed margin callouts */}
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2728}>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "44px 88px 96px 88px",
                }}
              >
                <CommonsTerritoryBoard
                  width={1744}
                  startFrame={-18}
                  stampFrame={24}
                  headline="PERIMETER-DEFENDED *ISLANDS* vs. NUCLEATED MAINLAND"
                  stampLabel="RAZOR-SHARP"
                  stampSub="MONHEGAN 400 · ISLAND 600 · MAINLAND 800"
                />
              </div>
              <ContrastPenTag
                text="Monhegan: 400 traps · Island Perimeter: 600 · Mainland: 800!"
                left={88}
                bottom={40}
                fontSize={36}
                startFrame={36}
                tone="ink"
              />
              <SourceBadge
                tag="ACHESON + DMR"
                text="Monhegan (400), Zone E / Islands (600), Standard Coast (800)"
                right={88}
                bottom={46}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2729}>
            <SafeKicker label="INSTANT PEER MONITORING · PAINTED BUOY COLORS" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep27/lobster_buoy_cutout.png"
              x={760}
              y={188}
              cutoutWidth={380}
              noteColor="#FAFAF7"
              arrowColor={NBE_SURFACES.ink.accentText}
              callouts={[
                {
                  fromX: 468,
                  fromY: 590,
                  toX: 762,
                  toY: 410,
                  label: "50-YD LINE CROSS",
                  noteX: 108,
                  noteY: 590,
                  curveOffset: -36,
                  startFrame: 4,
                },
                {
                  fromX: 1412,
                  fromY: 590,
                  toX: 1142,
                  toY: 410,
                  label: "SPOTTED IN 1 HR",
                  noteX: 1340,
                  noteY: 590,
                  curveOffset: 36,
                  startFrame: 12,
                },
              ]}
              startFrame={0}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_trap_cutout.png"
              items={[
                { label: "MONHEGAN ISLAND", value: "400 TRAP CAP" },
                { label: "ISLAND PERIMETER", value: "600 TRAP CAP", accent: true },
                { label: "MAINLAND STANDARD", value: "800 TRAP CAP" },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_06_trawler_ocean.mp4"
          playbackRate={0.91}
          mode="fullbleed"
          kicker="ZERO RADAR NEEDED · EVERY CAPTAIN KNOWS EVERY BUOY"
          badgeText="SPOTTED WITHIN AN HOUR"
          badgeSub="Cross an island line by fifty yards, and every boat on the water spots your painted buoy colors."
          brightness={1.06}
        />
      </Sequence>

      {/* ==================== BEAT 4: b04_island_income_payoff (1723..2272) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_07_cash_count.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="ACHESON'S FIELD DATA · THE PAYOFF OF TIGHT BORDERS"
          badgeText="+40% HIGHER INCOME"
          badgeSub="Strictly defended island perimeters hauled heavier lobsters, 2x productivity, and ~40% higher pay."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="+40% ISLAND PAY"
            unitLabel="ACHESON DATA"
            bars={[
              { label: "Island Perimeter Income", value: 140, displayValue: "+40% Pay", isRed: true },
              { label: "Mainland Nucleated", value: 100, displayValue: "100% Base" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={8}
            durationFrames={120}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2730}>
              <SafeKicker label="THE PERIMETER DIVIDEND · ACHESON (1975; 1993 P. 74)" tone="red" />
              <MarkerWaterfallChart
                title="HOW *STRICT BORDERS* LIFTED INCOME +40%"
                subtitle="Indexed fisher earnings: Mainland Nucleated harbors (100) vs. Perimeter-Defended islands (140)"
                steps={[
                  { label: "Mainland Base", delta: 100, displayValue: "100", kind: "start" },
                  { label: "Perimeter Lift", delta: 40, displayValue: "+40%", kind: "positive", isRed: true },
                  { label: "Island Income", delta: 140, displayValue: "140 (+40%)", kind: "total", isRed: true },
                ]}
                x={88}
                y={184}
                width={1160}
                height={650}
                startFrame={4}
                seed={2730}
              />
              <div style={{ position: "absolute", right: 88, top: 214, width: 510 }}>
                <HeroMetricCard
                  tag="ISLAND PRODUCTIVITY"
                  sub="Double the catch efficiency per haul!"
                  accent="red"
                  width={500}
                >
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                    2.0×
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep27/lobster_cutout.png"
                tag="HEAVIER MARKET LOBSTERS"
                caption="Fewer traps inside island lines let juvenile lobsters grow larger before hitting the dock."
                right={88}
                bottom={152}
                width={560}
              />
              <SourceBadge
                tag="ACHESON 1975/93"
                text="Human Ecology 3(3):183–207 · ~40% Income & 2x Productivity"
                right={88}
                bottom={76}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2731}>
            <SafeKicker label="EMPIRICAL PROOF · ISLAND PERIMETER vs. MAINLAND NUCLEATED" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 196 }}>
              <EditorialBarChart
                title="ISLAND PERIMETERS *DOUBLE* PRODUCTIVITY"
                subtitle="Acheson field comparison of strictly defended island harbors vs. looser mainland harbors (Mainland = 1.0x)"
                rows={[
                  {
                    label: "Island Perimeter Trap Productivity (Acheson 1975/93)",
                    value: 200,
                    displayValue: "2.0x Catch",
                    isRed: true,
                    note: "Twice the haul!",
                  },
                  {
                    label: "Island Perimeter Annual Fisher Income",
                    value: 140,
                    displayValue: "+40% Pay",
                    isRed: true,
                    note: "Higher earnings",
                  },
                  {
                    label: "Mainland Nucleated Harbor Baseline",
                    value: 100,
                    displayValue: "1.0x Base",
                    note: "Blurred outer turf",
                  },
                ]}
                surface="ink"
                framed={false}
                width={1744}
                height={520}
                startFrame={-28}
                rowStaggerFrames={8}
                barDurationFrames={15}
                seed={2731}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_buoy_cutout.png"
              items={[
                { label: "ISLAND INCOME LIFT", value: "~40% HIGHER", accent: true },
                { label: "TRAP PRODUCTIVITY", value: "2x EFFICIENCY", accent: true },
                { label: "CATCH QUALITY", value: "HEAVIER LOBSTERS" },
              ]}
              bottom={86}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_10_overfishing_net.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="SELF-INTEREST ALIGNED · LEAVE STOCK GROWING ON THE SEABED"
          badgeText="PROTECTED SEABED EQUITY"
          badgeSub="Keeping strangers out let local crews leave growing lobsters safely on the ocean floor."
          brightness={1.06}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
