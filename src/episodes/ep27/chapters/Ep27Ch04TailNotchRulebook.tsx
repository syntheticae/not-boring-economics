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
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS } from "../../../design/tokens";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp27Chapter, sliceSubShots } from "./chapterHelpers";

const CH04 = getEp27Chapter("ch04");
const B1 = getBeat(CH04, "b01_crisis_1933_gauge"); // 0..560 (560f)
const B2 = getBeat(CH04, "b02_double_gauge_window"); // 560..1182 (622f)
const B3 = getBeat(CH04, "b03_v_notch_honor_code"); // 1182..1706 (524f)
const B4 = getBeat(CH04, "b04_zone_law_1995"); // 1706..2319 (613f)

const S1 = sliceSubShots(B1, 142); // [140, 140, 140, 140]
const S2 = sliceSubShots(B2, 158); // [156, 156, 155, 155]
const S3 = sliceSubShots(B3, 134); // [131, 131, 131, 131]
const S4 = sliceSubShots(B4, 156); // [154, 153, 153, 153]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch03 or Ch05:
 * S1[0](140, broll_16_coastal_headland) + S2[0](156, broll_04_lobster_plate)
 * + S3[0](131, broll_01_harbor_wharf) + S4[0](154, broll_02_lighthouse_island)
 * + S4[3](153, broll_03_rocky_coast_waves)
 * = 734f (31.7% of 2319f).
 */
export const brollDurationFrames = 734;

export const Ep27Ch04TailNotchRulebook: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 8, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 12, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 12, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_crisis_1933_gauge (0..560) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_16_coastal_headland.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="CHAPTER 04 · WHY GUARDING TURF ALONE ISN'T ENOUGH"
          badgeText="1933 CATCH COLLAPSE"
          badgeSub="By 1933, Maine landings fell below 6 million pounds and 32% of lobstermen quit the water."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep27/lobster_cutout.png"
            label="32% EXITED"
            sublabel="1928–1932 bust!"
            position="top-right"
            stickerSize={204}
            startFrame={8}
            durationFrames={122}
            seed={2760}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2761}>
            <SafeKicker label="THE 1933 WAKE-UP CALL · INSIDERS CAN STRIP THEIR OWN COVE" tone="red" />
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
                tag="1933 MAINE LANDINGS TROUGH"
                sub="Crashed below 6M lbs ($0.17/lb)!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  5.90M LBS
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="FLEET EXODUS (1928–1932)"
                sub="Nearly a third of crews walked away!"
                accent="ink"
                width={510}
              >
                32% EXITED
              </HeroMetricCard>
              <HeroMetricCard
                tag="SURVIVAL RESPONSE (1933)"
                sub="Crews backed a strict size window!"
                accent="light"
                width={510}
              >
                DOUBLE-GAUGE
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep27/lobster_cutout.png"
              tag="1933 BIOLOGICAL PIVOT"
              caption="Total dockside value sank to just $1.00M across 2,956 remaining licenses — pushing local fleets to embrace strict size rules."
              left={88}
              bottom={84}
              width={1160}
            />
            <SourceBadge
              tag="MAINE DMR"
              text="Historical Landings Table · 1933: 5.90M lbs ($1.00M, 2,956 lic.)"
              right={88}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2762}>
            <SafeKicker label="THE DEPRESSION TROUGH · MAINE DMR ARCHIVE (1933–1934)" tone="red" />
            <ThermalReceipt
              header="1933 FLEET CRISIS LEDGER"
              subHeader="MAINE DMR HISTORICAL ARCHIVE"
              items={[
                { label: "1933 Total Landings", price: "5.90M LBS", sublabel: "Crashed under 6M lbs" },
                { label: "1934 Cycle Floor", price: "5.38M LBS", sublabel: "Multi-decade low" },
                { label: "1933 Dockside Price", price: "$0.17 / LB", sublabel: "$1.00M entire state" },
                { label: "1928–32 Fleet Exit", price: "-32% CREWS", sublabel: "Down to 2,956 licenses" },
              ]}
              footer="SURVIVAL FORCED BIOLOGICAL RULES FROM THE DOCK UP"
              circleIndex={0}
              circleStartFrame={16}
              x={108}
              y={188}
              width={650}
              printStartFrame={-18}
              framesPerLine={4}
            />
            <div style={{ position: "absolute", left: 836, top: 204, width: 996 }}>
              <HeroMetricCard
                tag="ENTIRE STATE DOCKSIDE (1933)"
                sub="Just $1.00M across all of Maine!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={10}>
                  $1.00M
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep27/lobster_trap_cutout.png"
              tag="TERRITORY NEEDS BIOLOGY"
              caption="Keeping rivals out only fixes half the problem — insiders still need rules that leave breeders in the water."
              right={88}
              bottom={156}
              width={996}
            />
            <SourceBadge
              tag="WARING & ACHESON"
              text="2017 · 32% Fleet Exit (1928–1932) Triggered 1933 Double-Gauge Law"
              right={88}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2763}>
            <SafeKicker label="THE 1933 RULEBOOK SHIFT · TITLE 12 MRS §6431" tone="ink" />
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
                label="HOW MAINE REWROTE HARVEST INCENTIVES IN 1933"
                fromValue="KEEP EVERY CATCH"
                toValue="3.25–5.0 IN WINDOW"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={860}
                fontSize={68}
              />
              <HeroMetricCard
                tag="DOUBLE-GAUGE STATUTE"
                sub="Passed 1933 — still protected in 2025!"
                accent="light"
                width={500}
              >
                <RedPenWrap mode="circle" padY={10} startFrame={14}>
                  1933 LAW
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_cutout.png"
              items={[
                { label: "TOO SMALL (RELEASE)", value: "< 3 1/4 INCHES" },
                { label: "TOO BIG (RELEASE)", value: "> 5 INCHES", accent: true },
                { label: "MAY 2025 UPDATE", value: "GAUGE HIKE REPEALED", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_double_gauge_window (560..1182) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_04_lobster_plate.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="DOUBLE-GAUGE BIOLOGY · WHY TOSS BACK THE BIGGEST LOBSTERS?"
          badgeText="THROW BACK THE GIANTS"
          badgeSub="Small adults carry ~6,000 eggs — giant females over 5 inches produce up to 100,000 eggs at once."
          brightness={1.12}
        >
          <BrollFloatingStatChartNBE
            title="EGG OUTPUT PER CLUTCH"
            unitLabel="MAINE DMR"
            bars={[
              { label: "Small Adult (~3.25 in)", value: 6000, displayValue: "~6,000 eggs" },
              { label: "Giant Breeder (> 5 in)", value: 100000, displayValue: "100,000 (~16x)", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={8}
            durationFrames={136}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2764}>
              <SafeKicker label="MAINE TITLE 12 §6431 · CARAPACE DOUBLE-GAUGE WINDOW" tone="red" />
              <MarkerSplitBar
                title="ONLY THE *MIDDLE* SIZE CAN BE KEPT"
                subtitle="Carapace measured from eye socket to rear of body shell — both juveniles (<3 1/4 in) and giants (>5 in) go back"
                segments={[
                  { label: "Protected Juveniles (< 3.25 in)", value: 32, displayValue: "< 3.25\"", isRed: false },
                  { label: "Legal Harvest Window (3.25–5.0 in)", value: 36, displayValue: "3.25\"–5.0\"", isRed: true },
                  { label: "Protected Giant Breeders (> 5.0 in)", value: 32, displayValue: "> 5.0\"", isRed: false },
                ]}
                x={88}
                y={204}
                width={1744}
                height={420}
                startFrame={4}
                seed={2764}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep27/lobster_cutout.png"
                items={[
                  { label: "MINIMUM CARAPACE", value: "3 1/4 INCHES" },
                  { label: "MAXIMUM CARAPACE", value: "5.0 INCHES", accent: true },
                  { label: "PROTECTED GOAL", value: "BREEDING ENGINE", accent: true },
                ]}
                bottom={76}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2765}>
            <SafeKicker label="REPRODUCTIVE MATH · SMALL ADULT vs. GIANT BREEDER" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="SMALL ADULT FEMALE (~3.25 IN)"
              leftValue={6000}
              leftSuffix=" EGGS"
              leftSub="First-time spawners carry a modest clutch — harvesting giants would erase future supply"
              unitCount={16}
              unitShape="dot"
              rightEyebrow="GIANT BREEDING FEMALE (> 5 IN)"
              rightStat="100,000"
              rightSub="~16x more eggs per clutch — tossing the heaviest catch back protects the ocean's strongest engine!"
              rightCutoutSrc="media/ep27/lobster_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge
              tag="MAINE DMR 2025"
              text="Lobstering Guide · ~6,000 vs. ~100,000 Eggs (~16x Multiplier)"
              right={88}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2766}>
            <SafeKicker label="COMPOUNDING SEABED YIELD · ONE GIANT EQUALS SIXTEEN SMALL ADULTS" tone="ink" />
            <CutoutStage
              mode="stack-multiply"
              cutoutSrc="media/ep27/lobster_cutout.png"
              stackCount={5}
              multiplierBadge="~16× EGGS"
              x={88}
              y={140}
              width={1744}
              height={620}
              cutoutWidth={390}
              startFrame={0}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_buoy_cutout.png"
              items={[
                { label: "SMALL ADULT CLUTCH", value: "~6,000 EGGS" },
                { label: "GIANT HEN CLUTCH", value: "~100,000 EGGS", accent: true },
                { label: "BREEDING RATIO", value: "~16× MULTIPLIER", accent: true },
              ]}
              bottom={76}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_v_notch_honor_code (1182..1706) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_01_harbor_wharf.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="THE POCKETKNIFE HONOR CODE · PROTECTING EGG-BEARING FEMALES"
          brightness={1.08}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={640}
            y={220}
            width={640}
            height={360}
            label="PROTECT BREEDERS · 1/4-IN RIGHT TAIL V-NOTCH"
            startFrame={8}
            durationFrames={114}
            seed={2767}
          />
          <ContrastPenTag
            text="One pocketknife V-notch shields a breeder across multiple molts!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={12}
            tone="red"
          />
          <SourceBadge
            tag="TITLE 12 §6436"
            text="Voluntary Fisherman Habit → Binding State Law (1948)"
            right={88}
            bottom={84}
            dark
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={2768}>
              <SafeKicker label="THE TAIL FLIPPER MARK · VISIBLE THROUGH MULTIPLE SHELL MOLTS" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep27/lobster_cutout.png"
                x={720}
                y={188}
                cutoutWidth={480}
                noteColor="#FAFAF7"
                arrowColor="#FF625B"
                callouts={[
                  {
                    fromX: 468,
                    fromY: 590,
                    toX: 742,
                    toY: 425,
                    label: "1/4-IN V-NOTCH",
                    noteX: 112,
                    noteY: 590,
                    curveOffset: -36,
                    startFrame: 4,
                  },
                  {
                    fromX: 1412,
                    fromY: 590,
                    toX: 1178,
                    toY: 425,
                    label: "1948 STATE LAW",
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
                  { label: "CLIPPED LOCATION", value: "RIGHT TAIL FLIPPER" },
                  { label: "PROTECTION SPAN", value: "MULTIPLE SHELL MOLTS", accent: true },
                  { label: "SELLING NOTCHED HEN", value: "CLASS D CRIME", accent: true },
                ]}
                bottom={72}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2769}>
            <SafeKicker label="FROM VOLUNTARY HABIT TO CRIMINAL STATUTE · 1948" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="MAINE REVISED STATUTES · TITLE 12, §6436 (V-NOTCHED LOBSTERS)"
              filingMeta="BUILT ON 1917 BUYBACK & WWII FISHERMAN HABIT · CODIFIED 1948"
              excerptLines={[
                {
                  text: "Lobstermen voluntarily clip a 1/4-inch V-shaped notch into an egg-bearing female's right tail flipper before sliding her back into the sea.",
                  highlightPhrase: "1/4-inch V-shaped notch",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Maine turned that dockside honor code into binding state law in 1948 — possessing a notched female is a Class D crime ($500–$1,000 fine plus $100–$400 per lobster).",
                  highlightPhrase: "Class D crime ($500–$1,000 fine",
                  highlightColor: "red",
                  highlightFrame: 18,
                },
              ]}
              marginNote="Fishermen wrote the rule — Maine gave it teeth!"
              x={140}
              y={196}
              width={1520}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_cutout.png"
              items={[
                { label: "ORIGIN HABIT", value: "1917 BUYBACK → WWII" },
                { label: "CODIFIED LAW", value: "1948 (TITLE 12 §6436)", accent: true },
                { label: "ESCAPE VENTS", value: "ADDED IN 1978" },
              ]}
              bottom={76}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2770}>
            <SafeKicker label="THE POCKETKNIFE VERDICT · PROTECTING THE BREEDING FLEET" tone="ink" />
            <ForensicStamp
              topLabel="MAINE TITLE 12 §6436 · SINCE 1948"
              text="CLIP & RELEASE"
              subLabel="STEEP CRIMINAL FINES GUARD EVERY V-NOTCHED FEMALE"
              x={450}
              y={256}
              width={1020}
              rotationDeg={-2.5}
              startFrame={6}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_buoy_cutout.png"
              items={[
                { label: "NOTCH CUT", value: "1/4-INCH RIGHT TAIL" },
                { label: "BASE FINE", value: "$500–$1,000 CLASS D", accent: true },
                { label: "PER-LOBSTER SURCHARGE", value: "+$100 TO $400 EACH", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_zone_law_1995 (1706..2319) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_02_lighthouse_island.mp4"
          playbackRate={0.91}
          mode="fullbleed"
          kicker="17 STALLED LEGISLATURES vs. 4 ISLAND GANGS SETTING VOLUNTARY CAPS"
          badgeText="1995 ZONE LAW FLIP"
          badgeSub="Politicians stalled on trap limits for decades — then Maine's 1995 law handed rulemaking to 7 local zones."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <ForensicMapCanvas
            eyebrow="MAINE 1995 ZONE MANAGEMENT LAW · TITLE 12 §6446–6447"
            title="7 COASTAL ZONES (A–G): 2/3 VOTE = BINDING DMR LAW"
            surface="cream"
            center={[-69.0, 44.1]}
            scale={2400}
            pins={[
              {
                name: "ZONES F-G (SOUTH ME)",
                lon: -70.26,
                lat: 43.66,
                tag: "800 CAP · 1:5 EXIT",
                isRed: false,
                labelSide: "left",
                revealFrame: 4,
              },
              {
                name: "ZONES D-E (MONHEGAN)",
                lon: -69.32,
                lat: 43.76,
                tag: "400-600 ISLAND CAP",
                isRed: true,
                labelSide: "bottom",
                revealFrame: 12,
              },
              {
                name: "ZONE C (MATINICUS)",
                lon: -68.89,
                lat: 44.04,
                tag: "800 CAP · 1:1 EXIT",
                isRed: true,
                labelSide: "right",
                revealFrame: 20,
              },
              {
                name: "ZONES A-B (DOWNEAST)",
                lon: -67.55,
                lat: 44.71,
                tag: "800 CAP · 1:3 EXIT",
                isRed: false,
                labelSide: "top",
                revealFrame: 28,
              },
            ]}
            arcs={[
              {
                from: [-70.26, 43.66],
                to: [-67.55, 44.71],
                label: "7 ELECTED COUNCILS · 2/3 REFERENDUM",
                startFrame: 16,
                durationFrames: 32,
              },
            ]}
          >
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_buoy_cutout.png"
              items={[
                { label: "STATUTE (PL 1995 C. 468)", value: "7 ZONES (A–G)" },
                { label: "VOTING THRESHOLD", value: "2/3 SUPERMAJORITY", accent: true },
                { label: "ENFORCEMENT", value: "BINDING MAINE DMR LAW", accent: true },
              ]}
              bottom={56}
            />
          </ForensicMapCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2771}>
            <SafeKicker label="CO-MANAGEMENT MECHANISM · BOTTOM-UP VOTE, TOP-DOWN TEETH" tone="red" />
            <MarkerFlowDiagram
              title="HOW *1995 ZONE LAW* FLIPPED REGULATION UPSIDE DOWN"
              subtitle="After 17 stalled legislative sessions, Maine let elected lobstermen vote binding local limits into state law"
              layout="horizontal"
              surface="ink"
              nodes={[
                { id: "z1", label: "7 ZONES (A–G)", sub: "Elected lobstermen" },
                { id: "z2", label: "2/3 VOTE", sub: "Zone referendum", isRed: true },
                { id: "z3", label: "MAINE DMR", sub: "Binding state law", isRed: true },
                { id: "z4", label: "TRAP CAPS", sub: "400 / 600 / 800" },
              ]}
              edges={[
                { from: "z1", to: "z2", label: "Propose Cap" },
                { from: "z2", to: "z3", label: "2/3 Passes", isRed: true },
                { from: "z3", to: "z4", label: "Enforced", isRed: true },
              ]}
              x={88}
              y={184}
              width={1744}
              height={460}
              startFrame={-24}
              seed={2771}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_trap_cutout.png"
              items={[
                { label: "SWAN'S ISLAND CAP", value: "475 ('84) → 600 ('16)" },
                { label: "MONHEGAN CAP (1998)", value: "400 TRAPS MAX", accent: true },
                { label: "STANDARD ZONE CAP", value: "800 TRAPS MAX" },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_03_rocky_coast_waves.mp4"
          playbackRate={0.91}
          mode="fullbleed"
          kicker="OSTROM PRINCIPLE #7 · STATE RECOGNITION OF LOCAL SELF-RULE"
          badgeText="2/3 VOTE = STATE LAW"
          badgeSub="Whenever two-thirds of a zone's crews vote for stricter trap caps or entry limits, Maine enforces it."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep27/lobster_buoy_cutout.png"
            label="7 ZONES (A–G)"
            sublabel="Rules from the dock up!"
            position="top-right"
            stickerSize={204}
            startFrame={8}
            durationFrames={132}
            seed={2772}
          />
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
