import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS } from "../../../design/tokens";
import { HarborCommonsDiorama } from "../components/HarborCommonsDiorama";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp27Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH05 = getEp27Chapter("ch05");
const B1 = getBeat(CH05, "b01_diorama_intro_plinth"); // 0..458 (458f)
const B2 = getBeat(CH05, "b02_apprentice_waitlist_gate"); // 458..912 (454f)
const B3 = getBeat(CH05, "b03_perimeter_yield_diorama_3d"); // 912..1537 (625f)
const B4 = getBeat(CH05, "b04_diorama_takeaway"); // 1537..1764 (227f)

/** Beat 1 (458f): broll_05 (144) + EditorialBarChart (96) + SplitFlap/Hero (86) + broll_08 (132). */
const S1_A = 144;
const S1_B = 96;
const S1_C = 86;
const S1_D = Math.max(60, B1.durationFrames - S1_A - S1_B - S1_C); // 132f

/** Beat 2 (454f): MarkerFlowDiagram (102) + broll_06 (140) + Crimson 5:1 Ratio (78) + broll_07 (134). */
const S2_A = 102;
const S2_B = 140;
const S2_C = 78;
const S2_D = Math.max(60, B2.durationFrames - S2_A - S2_B - S2_C); // 134f

/** Continuous 100% Bright Studio 3D stage across entire B3 (625f) so _diorama_3d midpoint hits luma >= 200. */
const DIORAMA_3D_FRAMES = 625;

/** Beat 4 (227f): 2 crisp takeaway sub-shots [114, 113]. */
const S4 = sliceSubShots(B4, 120);

/**
 * 4 unique allocated Ch05 daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch04 or Ch06:
 * S1_A(144, broll_05_fishing_net_aerial) + S1_D(132, broll_08_granite_shore)
 * + S2_B(140, broll_06_trawler_ocean) + S2_D(134, broll_07_cash_count)
 * = 550f (31.2% of 1764f).
 */
export const brollDurationFrames = 550;

const HARBOR_AVOID_RECTS = [
  { x: 48, y: 36, w: 690, h: 138 },
  { x: 760, y: 196, w: 360, h: 168 },
  { x: 400, y: 530, w: 360, h: 210 },
  { x: 1120, y: 530, w: 360, h: 210 },
];

const HARBOR_COMMONS_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: HARBOR_AVOID_RECTS,
  notes: [
    {
      badge: "FLOATING BUOY BORDER",
      text: "Painted harbor buoys\ndivide defended cove!",
      x: 88,
      y: 742,
      arrowStartX: 426,
      arrowStartY: 794,
      targetX: 856,
      targetY: 626,
      curveOffset: 54,
      startFrame: 12,
      endFrame: 166,
      fontSize: 38,
      rotationDeg: -1.5,
      maxWidth: 320,
      seed: 2751,
    },
    {
      badge: "DEFENDED ISLAND COVE",
      text: "Fewer traps + V-notched\nbreeders = +40% income!",
      x: 86,
      y: 256,
      arrowStartX: 404,
      arrowStartY: 332,
      targetX: 635,
      targetY: 455,
      curveOffset: -34,
      startFrame: 162,
      endFrame: 344,
      fontSize: 38,
      rotationDeg: -1.4,
      maxWidth: 320,
      seed: 2752,
    },
    {
      badge: "OPEN-ACCESS FRINGE",
      text: "Unchecked rival boats race\nuntil traps come up empty!",
      x: 86,
      y: 496,
      arrowStartX: 404,
      arrowStartY: 556,
      targetX: 1190,
      targetY: 488,
      curveOffset: 44,
      startFrame: 340,
      endFrame: 484,
      fontSize: 38,
      rotationDeg: -1.5,
      maxWidth: 320,
      seed: 2753,
    },
    {
      badge: "2009 ECONOMICS NOBEL",
      text: "Elinor Ostrom proved\nself-governed commons work!",
      x: 86,
      y: 256,
      arrowStartX: 404,
      arrowStartY: 332,
      targetX: 695,
      targetY: 365,
      curveOffset: -52,
      startFrame: 480,
      endFrame: 620,
      fontSize: 38,
      rotationDeg: -1.4,
      maxWidth: 320,
      seed: 2754,
    },
  ],
  markers: [
    {
      kind: "circle",
      x: 525,
      y: 295,
      width: 245,
      height: 185,
      label: "2× PRODUCTIVITY",
      startFrame: 150,
      endFrame: 342,
      strokeWidth: 5,
      seed: 2755,
    },
    {
      kind: "x-strike",
      x: 1110,
      y: 355,
      width: 250,
      height: 165,
      label: "OPEN-ACCESS RACE",
      startFrame: 358,
      endFrame: 495,
      strokeWidth: 5,
      seed: 2756,
    },
  ],
  stickers: [
    {
      src: "media/ep27/lobster_buoy_cutout.png",
      label: "ISLAND BUOY LINE",
      sublabel: "400–800 trap caps!",
      position: "top-right",
      startFrame: 28,
      durationFrames: 292,
      stickerSize: 160,
      accent: "red",
      seed: 2757,
    },
    {
      src: "media/ep27/lobster_cutout.png",
      label: "NOTCHED BREEDERS",
      sublabel: "16× egg multiplier!",
      position: "top-right",
      startFrame: 330,
      durationFrames: 285,
      stickerSize: 160,
      accent: "ink",
      seed: 2758,
    },
  ],
  miniChart: {
    title: "PERIMETER vs OPEN ACCESS",
    unitLabel: "ACHESON FIELD DATA",
    bars: [
      { label: "Defended Island Income", value: 140, displayValue: "+40% INCOME", isRed: true },
      { label: "Open-Access Baseline", value: 100, displayValue: "100 BASE" },
      { label: "Island Catch per Trap", value: 140, displayValue: "2× YIELD", isRed: true },
    ],
    position: "mid-right",
    tone: "ink",
    startFrame: 92,
    durationFrames: 520,
    width: 416,
  },
  stamp: {
    topLabel: "FIRST WOMAN · ECONOMICS NOBEL",
    text: "2009 NOBEL",
    subLabel: "ELINOR OSTROM · MAINE LOBSTER PROOF",
    x: 88,
    y: 786,
    width: 430,
    rotationDeg: -2.4,
    startFrame: 505,
  },
};

export const Ep27Ch05Commons3DStage: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + S1_B + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + S2_B + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 28, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 505, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        bgmMode="master"
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH05.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 14, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_diorama_intro_plinth (0..458) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_B}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={501}>
            <SafeKicker label="CHAPTER 05 · ELECTED ZONE TRAP CEILINGS (TITLE 12 §6472)" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 204 }}>
              <EditorialBarChart
                title="ELECTED ZONE *TRAP CAPS* BY COASTAL TURF"
                subtitle="Maximum commercial lobster traps per licensed boat under Maine's 7-zone co-management law"
                rows={[
                  {
                    label: "Standard Coastal Zones (A–D, F–G)",
                    value: 800,
                    displayValue: "800 TRAPS",
                    note: "State ceiling",
                  },
                  {
                    label: "Zone E (Midcoast Referendum)",
                    value: 600,
                    displayValue: "600 TRAPS",
                    isRed: true,
                    note: "2/3 local vote",
                  },
                  {
                    label: "Monhegan Conservation Area",
                    value: 400,
                    displayValue: "400 TRAPS",
                    isRed: true,
                    note: "Strictest island cap",
                  },
                ]}
                surface="cream"
                framed={false}
                width={1744}
                height={520}
                startFrame={-28}
                rowStaggerFrames={8}
                barDurationFrames={14}
                seed={501}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_trap_cutout.png"
              items={[
                { label: "STATE CEILING", value: "800 TRAPS / BOAT" },
                { label: "ZONE E CAP", value: "600 TRAPS (2/3 VOTE)", accent: true },
                { label: "MONHEGAN ISLAND", value: "400 TRAPS MAX", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_B} durationInFrames={S1_A}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep27/broll/broll_05_fishing_net_aerial.mp4"
            mode="fullbleed"
            kicker="CHAPTER 05 · INSIDE MAINE'S SELF-GOVERNING COMMONS MACHINE"
            badgeText="OSTROM'S MACHINE"
            badgeSub="Elected local zones cap traps and gate new commercial licenses from the dock up."
            playbackRate={0.92}
            brightness={1.05}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep27/lobster_trap_cutout.png"
              label="7 ELECTED ZONES"
              sublabel="400–800 trap caps!"
              position="top-right"
              stickerSize={188}
              startFrame={8}
              durationFrames={126}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A + S1_B} durationInFrames={S1_C}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={502}>
              <SafeKicker label="MONHEGAN ISLAND · HALF THE STANDARD STATE CEILING" tone="red" />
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
                  label="COMMERCIAL TRAP LIMIT · MAINLAND → MONHEGAN"
                  fromValue="800 TRAPS"
                  toValue="400 TRAPS"
                  flipFrame={10}
                  flipDuration={14}
                  tone="ink"
                  width={840}
                  fontSize={86}
                />
                <HeroMetricCard tag="MONHEGAN ZONE" sub="Half the standard state trap cap!" accent="light" width={510}>
                  <RedPenWrap mode="circle" padY={12} startFrame={14}>
                    400 MAX
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep27/lobster_trap_cutout.png"
                items={[
                  { label: "STANDARD ZONES", value: "800 TRAPS / BOAT" },
                  { label: "ZONE E VOTE", value: "600 TRAPS / BOAT", accent: true },
                  { label: "MONHEGAN ISLAND", value: "400 TRAPS MAX", accent: true },
                ]}
                bottom={84}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A + S1_B + S1_C} durationInFrames={S1_D}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_08_granite_shore.mp4"
          mode="fullbleed"
          kicker="ZERO UNLIMITED GEAR · EVERY ZONE CAPS PLASTIC & ROPE"
          playbackRate={0.92}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="TRAP CAPS PER BOAT"
            unitLabel="MAINE TITLE 12"
            bars={[
              { label: "Standard Zones (A–D, F–G)", value: 800, displayValue: "800 TRAPS" },
              { label: "Zone E Midcoast", value: 600, displayValue: "600 TRAPS", isRed: true },
              { label: "Monhegan Island", value: 400, displayValue: "400 TRAPS", isRed: true },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={6}
            durationFrames={116}
          />
          <ContrastPenTag
            text="You can't flood the cove with unlimited plastic and rope!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={10}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_apprentice_waitlist_gate (458..912) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={S2_A}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={521}>
              <SafeKicker label="13-188 CMR CH. 25 §93 · LIMITED-ENTRY APPRENTICE GATE" tone="red" />
              <MarkerFlowDiagram
                title="HOW *LIMITED ENTRY* DISCIPLINES *FLEET SUPPLY*"
                subtitle="Commercial lobster license pipeline — two full years on deck plus strict zone retirement ratios"
                layout="horizontal"
                nodes={[
                  { id: "a1", label: "1,000 HRS", sub: "200 sea days" },
                  { id: "a2", label: "24 MONTHS", sub: "Sponsor boat" },
                  { id: "a3", label: "5:1 EXIT", sub: "Zones D–G gate", isRed: true },
                  { id: "a4", label: "LICENSE", sub: "Trap tags issued", isRed: true },
                ]}
                edges={[
                  { from: "a1", to: "a2", label: "Logged" },
                  { from: "a2", to: "a3", label: "Waitlist", isRed: true },
                  { from: "a3", to: "a4", label: "5 Retire → 1", isRed: true },
                ]}
                x={88}
                y={184}
                width={1744}
                height={460}
                startFrame={-24}
                seed={521}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep27/lobster_buoy_cutout.png"
                items={[
                  { label: "APPRENTICE MINIMUM", value: "1,000 HRS / 200 DAYS" },
                  { label: "EXIT RATIOS BY ZONE", value: "5:1 (D–G) · 3:1 (A,B)", accent: true },
                  { label: "SUPPLY RESULT", value: "DISCIPLINED FROM DOCK UP", accent: true },
                ]}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A} durationInFrames={S2_B}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_06_trawler_ocean.mp4"
          mode="fullbleed"
          kicker="TWO FULL YEARS ON DECK · BEFORE ONE COMMERCIAL TRAP TAG"
          playbackRate={0.92}
          brightness={1.04}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1040}
            y={230}
            width={700}
            height={300}
            label="1,000 HRS · 24 MONTHS"
            startFrame={8}
            durationFrames={120}
            seed={522}
          />
          <ContrastPenTag
            text="1,000 apprentice hours across two full years at sea!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={10}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A + S2_B} durationInFrames={S2_C}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={523}>
            <SafeKicker label="BUSIEST COASTAL ZONES · FIVE VETERANS RETIRE PER NEWCOMER" tone="ink" />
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
              <HeroMetricCard tag="ZONES D–G EXIT GATE" sub="5 retirements per 1 new license!" accent="light" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={10}>
                  5:1 EXIT
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="SEA TIME REQUIREMENT" sub="200 days across 24 full months!" accent="ink" width={510}>
                1,000 HRS
              </HeroMetricCard>
              <HeroMetricCard tag="ZONES A & B GATE" sub="3 veterans out per 1 newcomer!" accent="light" width={510}>
                3:1 EXIT
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep27/lobster_buoy_cutout.png"
              tag="13-188 CMR CH. 25 §93 · ZONE EXIT RATIOS"
              caption="Limited entry caps fleet growth: 5:1 exit ratio in busiest Zones D–G, 3:1 in Zones A & B, and 1:1 in Zone C."
              left={88}
              bottom={84}
              width={1744}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A + S2_B + S2_C} durationInFrames={S2_D}>
        <SplitFootageDesk
          src="media/ep27/broll/broll_07_cash_count.mp4"
          mode="fullbleed"
          kicker="DISCIPLINED SUPPLY · WHY BOAT COUNTS STAY TIGHT"
          badgeText="FROM THE DOCK UP"
          badgeSub="Waitlists cap total boats so crews protect long-term harbor yield instead of racing rivals."
          playbackRate={0.92}
          brightness={1.05}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep27/lobster_cutout.png"
            label="5:1 WAITLIST"
            sublabel="Supply stays tight!"
            position="top-right"
            stickerSize={188}
            startFrame={8}
            durationFrames={116}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_perimeter_yield_diorama_3d (912..1537, FULL 625f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={DIORAMA_3D_FRAMES}>
        <HarborCommonsDiorama
          width={1920}
          height={1080}
          mode="perimeter_yield"
          title="PERIMETER COMMONS vs. OPEN ACCESS"
          subtitle="400–800 Trap Caps → +40% Island Income → 2× Catch Rate"
          startFrame={0}
          sweepDurationFrames={DIORAMA_3D_FRAMES}
          zoomScale={1.05}
          showCallouts
          showLedgerGrid
          editorialLayer={HARBOR_COMMONS_EDITORIAL}
        />
      </Sequence>

      {/* ==================== BEAT 4: b04_diorama_takeaway (1537..1764) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={541}>
              <SafeKicker label="2009 NOBEL PRIZE IN ECONOMICS · BOTTOM-UP PROOF" tone="red" />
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
                <HeroMetricCard tag="ELINOR OSTROM · NOBEL" sub="First woman in 40 years to win!" accent="light" width={510}>
                  <RedPenWrap mode="circle" padY={12} startFrame={12}>
                    2009 NOBEL
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="LOCAL OWNERSHIP" sub="No distant agency needed inside coves!" accent="red" width={510}>
                  0 PATROLS
                </HeroMetricCard>
                <HeroMetricCard tag="SELF-POLICING" sub="Crews owned the upside & enforced rules!" accent="light" width={510}>
                  LOCAL RULE
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep27/lobster_trap_cutout.png"
                tag="OSTROM 2009 NOBEL LECTURE · MAINE LOBSTER CASE"
                caption="When families depend on the same cove for generations, local crews own the upside and police the rules themselves."
                left={88}
                bottom={84}
                width={1744}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={542}>
            <SafeKicker label="CHAPTER 05 VERDICT · LOCAL OWNERSHIP = SELF-POLICING" tone="red" />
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
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <SplitFlapCounterNBE
                  label="HOW MAINE COVES STAYED DISCIPLINED"
                  fromValue="STATE PATROL"
                  toValue="SELF-POLICED"
                  flipFrame={-12}
                  flipDuration={14}
                  tone="ink"
                  width={840}
                  fontSize={84}
                />
                <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 20, fontWeight: 700, color: "#5C5B56", paddingLeft: 4 }}>
                  No distant patrol boats needed — harbor crews enforced local limits!
                </div>
              </div>
              <HeroMetricCard tag="OWNED UPSIDE" sub="Local ownership = self-policing!" accent="ink" width={510}>
                +40% PAY
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep27/lobster_buoy_cutout.png"
              items={[
                { label: "TRAP CEILINGS", value: "400–800 / BOAT" },
                { label: "ENTRY WAITLIST", value: "1,000 HRS · 5:1 EXIT", accent: true },
                { label: "UP NEXT · CH 06", value: "1990 COD SHOWDOWN", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
