import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { EditorialBarChart, MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { NetworkEquilibriumBoard } from "../../../components/nbe/NetworkEquilibriumBoard";
import {
  type BeatSpec,
  type SubBeatSpec,
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp43Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH02 = getEp43Chapter("ch02"); // 2392f (79.7s)
const B1 = getBeat(CH02, "b01_braess_origin"); // 0..563 (563f)
const B2 = getBeat(CH02, "b02_network_board_before"); // 563..976 (413f)
const B3 = getBeat(CH02, "b03_shortcut_flip"); // 976..1415 (439f)
const B4 = getBeat(CH02, "b04_nash_gridlock"); // 1415..1813 (398f)
const B5 = getBeat(CH02, "b05_price_of_anarchy"); // 1813..2392 (579f)

function sliceWithLead(beat: BeatSpec, leadFrames: number, maxLen = 135): SubBeatSpec[] {
  const rest = sliceSubShots(
    { ...beat, durationFrames: Math.max(1, beat.durationFrames - leadFrames) },
    maxLen,
  );
  return [
    { id: `${beat.id}_s01`, startFrame: 0, durationFrames: leadFrames },
    ...rest.map((s, idx) => ({
      id: `${beat.id}_s${String(idx + 2).padStart(2, "0")}`,
      startFrame: s.startFrame + leadFrames,
      durationFrames: s.durationFrames,
    })),
  ];
}

const S1 = sliceWithLead(B1, 165); // [165, 133, 133, 132] = 563f
const S2: SubBeatSpec[] = [
  { id: `${B2.id}_s01`, startFrame: 0, durationFrames: 165 },
  { id: `${B2.id}_s02`, startFrame: 165, durationFrames: B2.durationFrames - 165 }, // 248f hero board
];
const S3 = sliceWithLead(B3, 165, 140); // [165, 137, 137] = 439f
const S4: SubBeatSpec[] = [
  { id: `${B4.id}_s01`, startFrame: 0, durationFrames: B4.durationFrames - 165 }, // 233f hero dark board
  { id: `${B4.id}_s02`, startFrame: B4.durationFrames - 165, durationFrames: 165 },
];
const S5 = sliceSubShots(B5, 135); // [116, 116, 116, 116, 115] = 579f

/**
 * Disjoint single-mount fullbleed daylight B-roll clips for Ep43Ch02 (4 clips x 165f = 660f, 27.59% of 2392f):
 * S1[0](165f, topdown_interchange) + S2[0](165f, modern_skyline_bridge) + S3[0](165f, elevated_viaduct) + S4[1](165f, overpass_merge) = 660f.
 */
export const brollDurationFrames = 660;

export const Ep43Ch02: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 24, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + 14, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.19, durationFrames: 18 },
    { frame: B4.startFrame + 32, src: "audio/sfx/paper_snap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B5.startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + S5[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + S5[4].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + S5[4].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_braess_origin (0..563) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch02_topdown_interchange.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="1968 · DIETRICH BRAESS · DECENTRALIZED NETWORK MATH"
          badgeText="1968 PARADOX"
          badgeSub="Before a single new driver turns an ignition key, traffic can sabotage itself."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/steel_watch_cutout.png"
            label="1968 · DIETRICH BRAESS"
            sublabel="User Equilibrium!"
            position="top-right"
            stickerSize={188}
            startFrame={8}
            durationFrames={148}
            seed={4320}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4321}>
              <SafeKicker label="THE 1968 DISCOVERY · WHY SELFISH ROUTING BREAKS NETWORKS" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="DIETRICH BRAESS · UNTERNEHMENSFORSCHUNG (1968) / TRANSP. SCI. (2005)"
                filingMeta="BRAESS, NAGURNEY & WAKOLBINGER · ON A PARADOX OF TRAFFIC PLANNING"
                excerptLines={[
                  {
                    text: "Adding a brand-new road link to a congested network can strictly increase equilibrium travel time for every commuter — without adding a single extra vehicle.",
                    highlightPhrase: "strictly increase equilibrium travel time for every commuter",
                    highlightColor: "red",
                    highlightFrame: 4,
                  },
                  {
                    text: "In a decentralized grid, each driver optimizes only their own dashboard clock and never prices the congestion delay dumped onto everyone behind them.",
                    highlightPhrase: "optimizes only their own dashboard clock",
                    highlightColor: "red",
                    highlightFrame: 12,
                  },
                ]}
                marginNote="Zero new cars needed!"
                x={116}
                y={184}
                width={1688}
                rotationDeg={-0.5}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/steel_watch_cutout.png"
                items={[
                  { label: "AUTHOR & YEAR", value: "DIETRICH BRAESS (1968)" },
                  { label: "EQUILIBRIUM TYPE", value: "SELFISH USER OPTIMUM", accent: true },
                  { label: "EXTRA CARS ADDED", value: "ZERO" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4322}>
            <SafeKicker label="DECENTRALIZED ROAD GRIDS · YOUR DASHBOARD VS. EVERYONE BEHIND YOU" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "3px solid rgba(250,250,247,0.26)",
                  borderTop: "10px solid #FAFAF7",
                  padding: "28px 34px",
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.5 }}>
                    WHAT YOU OPTIMIZE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    YOUR OWN CLOCK
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    Every morning you pick whichever turn shaves minutes off your personal GPS estimate — completely rationally, based on what sits ahead.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(250,250,247,0.24)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>PRIVATE MINIMIZATION</span>
                  <Img src={staticFile("media/nbe/steel_watch_cutout.png")} style={{ width: 78, height: 66, objectFit: "contain" }} />
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    WHAT YOU NEVER BILL YOURSELF
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      EXTERNAL SLOWDOWN
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    You pay zero price for the marginal congestion your bumper adds onto every car behind you — so individually smart turns wreck the collective network.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>UNPRICED SPILLOVER</span>
                  <Img src={staticFile("media/nbe/red_sedan_cutout.png")} style={{ width: 88, height: 64, objectFit: "contain" }} />
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ep43_traffic_signal_cutout.png"
              items={[
                { label: "DRIVER OBJECTIVE", value: "MINIMIZE OWN MINUTES" },
                { label: "BLIND SPOT", value: "UNBILLED DELAY ON OTHERS", accent: true },
                { label: "NEXT EXHIBIT", value: "THE 4,000-CAR DIAMOND" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4323}>
            <SafeKicker label="THE GAME-THEORY WEDGE · WHY INDIVIDUAL RATIONALITY CAN BACKFIRE" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 170,
                height: 500,
                display: "grid",
                gridTemplateColumns: "1fr 440px 1fr",
                alignItems: "center",
                gap: 28,
              }}
            >
              <div style={{ textAlign: "right", paddingRight: 10 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.8 }}>
                  EACH DRIVER PICKS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 146, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 0.9, letterSpacing: -2 }}>
                  FASTEST
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 10 }}>
                  NASH USER EQUILIBRIUM
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Img
                  src={staticFile("media/nbe/ep43_traffic_signal_cutout.png")}
                  style={{
                    width: 390,
                    height: 390,
                    objectFit: "contain",
                    transform: "rotate(-2deg)",
                    filter: "drop-shadow(0 22px 24px rgba(17,17,17,0.22))",
                  }}
                />
              </div>

              <div style={{ textAlign: "left", paddingLeft: 10 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.8 }}>
                  WHOLE GRID GETS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 146, fontWeight: 900, color: NBE_COLORS.red, lineHeight: 0.9, letterSpacing: -2 }}>
                  SLOWER
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red, marginTop: 10 }}>
                  PRICE OF ANARCHY LOSS
                </div>
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 236,
                backgroundColor: NBE_COLORS.ink,
                borderLeft: `9px solid ${NBE_COLORS.red}`,
                padding: "16px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 27, fontStyle: "italic", fontWeight: 700, color: "#FAFAF7" }}>
                Watch how 4,000 commuters on a four-node diamond map prove Braess&apos;s paradox in plain arithmetic.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                4,000 CARS · 2 ROUTES
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_watch_cutout.png"
              items={[
                { label: "COMMUTER POOL", value: "4,000 FIXED CARS" },
                { label: "ROUTE BUILDING BLOCKS", value: "45m BYPASS + T/100 BRIDGE", accent: true },
                { label: "BASELINE TARGET", value: "65 MIN EVEN SPLIT" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_network_board_before (563..976) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch07_modern_skyline_bridge.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="THE DIAMOND SETUP · 4,000 COMMUTERS · 45m BYPASS + NARROW BRIDGE"
          badgeText="2,000 / 2,000"
          badgeSub="Each half pairs a steady 45-minute bypass with a narrow bridge that slows as cars pile on."
          brightness={1.06}
        >
          <div
            style={{
              position: "absolute",
              top: 108,
              right: 84,
              width: 492,
              minHeight: 404,
              backgroundColor: "rgba(17,17,17,0.95)",
              border: "3px solid rgba(250,250,247,0.28)",
              borderTop: `8px solid ${NBE_COLORS.red}`,
              padding: "20px 24px",
              boxSizing: "border-box",
              boxShadow: "0 18px 36px rgba(0,0,0,0.44)",
              zIndex: 28,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 14,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.4, color: "#FFFFFF" }}>
                TWO SYMMETRIC LEGS
              </span>
              <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                4,000 CARS
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { label: "Narrow Bridge (2,000 / 100)", pct: 31, val: "20 MIN", isRed: false },
                { label: "Steady Wide Bypass", pct: 69, val: "45 MIN", isRed: false },
                { label: "Balanced Total Commute", pct: 100, val: "65 MIN", isRed: true },
              ].map((row) => (
                <div key={row.label}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <span style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#FAFAF7" }}>
                      {row.label}
                    </span>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 16,
                        fontWeight: 800,
                        color: row.isRed ? NBE_SURFACES.ink.accentText : "#FFFFFF",
                      }}
                    >
                      {row.val}
                    </span>
                  </div>
                  <div style={{ height: 12, width: "100%", backgroundColor: "rgba(255,255,255,0.14)" }}>
                    <div
                      style={{
                        height: "100%",
                        width: `${row.pct}%`,
                        backgroundColor: row.isRed ? NBE_SURFACES.ink.accentText : "#D6D4CE",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                borderTop: "2px dashed rgba(250,250,247,0.24)",
                paddingTop: 12,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, color: "rgba(250,250,247,0.70)" }}>
                  UPPER ROUTE
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 30, fontWeight: 800, color: "#FFFFFF", marginTop: 2 }}>
                  20m + 45m = 65m
                </div>
              </div>
              <div style={{ borderLeft: "2px dashed rgba(250,250,247,0.22)", paddingLeft: 12 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, color: "rgba(250,250,247,0.70)" }}>
                  LOWER ROUTE
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 30, fontWeight: 800, color: NBE_SURFACES.ink.accentText, marginTop: 2 }}>
                  45m + 20m = 65m
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* HERO INNOVATION BET (CREAM BASELINE): NetworkEquilibriumBoard locked on 65m balanced equilibrium */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4324}>
              <SafeKicker label="BRAESS DIAMOND NETWORK · BASELINE EQUILIBRIUM (NO SHORTCUT YET)" tone="red" />
              <ContrastPenTag
                text="2,000 / 2,000 Split → 65 min"
                right={88}
                top={112}
                fontSize={28}
                rotateDeg={-1.1}
                startFrame={72}
                tone="ink"
              />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 186,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <NetworkEquilibriumBoard
                  width={1540}
                  shortcutRevealFrame={9999}
                  startFrame={-6}
                  stampFrame={26}
                  sourceTag="BRAESS (1968) · STEP 1 BASELINE NETWORK · 4,000 COMMUTERS · NO CROSS-LINK"
                  modelBadge="BASELINE: 65 MIN"
                  headline="WITHOUT A CROSS-LINK, 4,000 DRIVERS SPLIT EVENLY AT 65 MINUTES"
                  beforePanel={{
                    title: "UPPER PATH: START → A → END",
                    badge: "2,000 CARS",
                    edgeTopLeft: "T / 100 = 20m",
                    edgeTopRight: "FIXED 45m",
                    edgeBotLeft: "FIXED 45m",
                    edgeBotRight: "T / 100 = 20m",
                    resultLabel: "UPPER ROUTE TIME",
                    resultValue: "65 MIN",
                    resultSub: "20m bridge + 45m steady bypass",
                  }}
                  afterPanel={{
                    title: "LOWER PATH: START → B → END",
                    badge: "2,000 CARS",
                    edgeTopLeft: "T / 100 = 20m",
                    edgeTopRight: "FIXED 45m",
                    edgeBotLeft: "FIXED 45m",
                    edgeBotRight: "T / 100 = 20m",
                    resultLabel: "LOWER ROUTE TIME",
                    resultValue: "65 MIN",
                    resultSub: "45m steady bypass + 20m bridge",
                  }}
                  kpis={[
                    {
                      label: "UPPER ROUTE (2,000 CARS)",
                      value: "65 MIN",
                      sub: "20m narrow bridge + 45m bypass",
                    },
                    {
                      label: "LOWER ROUTE (2,000 CARS)",
                      value: "65 MIN",
                      sub: "45m bypass + 20m narrow bridge",
                    },
                    {
                      label: "CROSS-LINK STATUS",
                      value: "NO SHORTCUT",
                      sub: "Balanced Nash split · 260K total min",
                    },
                  ]}
                  stampLabel="EVEN 65 MIN"
                  stampSub="2,000 / 2,000 SPLIT"
                  footerLeft="Neither route beats 65 minutes, so drivers split 2,000 upper and 2,000 lower in equilibrium."
                  footerRight="Source: Braess (1968); Nagurney & Wakolbinger (2005)"
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_shortcut_flip (976..1415) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep43/broll/ep43_ch02_elevated_viaduct.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="THE NEW ONE-WAY SHORTCUT · CONNECTING JUNCTION A → B AT 0 MINUTES"
            badgeText="40m < 45m"
            badgeSub="Even packed with all 4,000 cars, the first bridge tops out at 40 minutes — beating 45m."
            brightness={1.06}
          >
            <BrollRedMarkerSpotNBE
              kind="bracket"
              x={1060}
              y={176}
              width={740}
              height={228}
              label="DOMINANT MOVE: 40m < 45m ON BOTH LEGS"
              color={NBE_COLORS.red}
              startFrame={10}
              durationFrames={148}
              seed={4325}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4326}>
            <SafeKicker label="THE ENTRANCE CALCULATION · WHY EVERY SELFISH DRIVER PICKS THE BRIDGE" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    LEG 1 CHOICE A · FIRST NARROW BRIDGE (T / 100)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 70, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      40m &lt; 45m
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    Worst-case scenario: all 4,000 commuters pack onto the first bridge (4,000 / 100 = 40 min). Even maxed out, it STILL beats the 45-minute bypass.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>STRICTLY DOMINANT CHOICE</span>
                  <Img src={staticFile("media/nbe/steel_watch_cutout.png")} style={{ width: 78, height: 66, objectFit: "contain" }} />
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "3px solid rgba(250,250,247,0.26)",
                  borderTop: "10px solid #FAFAF7",
                  padding: "28px 34px",
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.5 }}>
                    LEG 1 CHOICE B · STEADY WIDE BYPASS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 70, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    FIXED 45 MIN
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    Before the shortcut existed, taking the first bridge forced you onto the upper bypass later. With A → B open, nobody touches the lower bypass at all.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(250,250,247,0.24)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>ABANDONED BY ALL 4,000</span>
                  <Img src={staticFile("media/nbe/ep43_highway_barricade_cutout.png")} style={{ width: 82, height: 66, objectFit: "contain" }} />
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_sedan_cutout.png"
              items={[
                { label: "NEW SHORTCUT (A → B)", value: "0 MIN · ONE-WAY" },
                { label: "MAX BRIDGE TIME", value: "40m < 45m BYPASS", accent: true },
                { label: "RATIONAL MOVE", value: "100% ENTER BRIDGE 1" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4327}>
            <SafeKicker label="THE DOMINANT Z-PATH · HOW ONE FREE LINK REWIRES ALL 4,000 CARS" tone="red" />
            <MarkerFlowDiagram
              title="WHY *40m < 45m* LOCKS EVERY DRIVER ONTO *BOTH* NARROW BRIDGES"
              subtitle="Opening an instant A → B cross-link makes taking both congested bridges strictly faster individually on each half"
              layout="horizontal"
              surface="cream"
              x={88}
              y={176}
              width={1744}
              height={535}
              startFrame={-12}
              seed={4327}
              nodes={[
                { id: "start", label: "START → A", sub: "Max 40m < 45m", isRed: true },
                { id: "link", label: "SHORTCUT A → B", sub: "0-Min Free Link", isRed: true },
                { id: "end", label: "B → END", sub: "Max 40m < 45m", isRed: true },
                { id: "total", label: "TOTAL TRIP", sub: "40 + 0 + 40 = 80m" },
              ]}
              edges={[
                { from: "start", to: "link", label: "Beats 45m", isRed: true },
                { from: "link", to: "end", label: "Beats 45m", isRed: true },
                { from: "end", to: "total", label: "All 4,000 Jam", isRed: true },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_watch_cutout.png"
              items={[
                { label: "FIRST HALF", value: "40m < 45m (WIN)" },
                { label: "SECOND HALF", value: "40m < 45m (WIN)" },
                { label: "COMBINED COMMUTE", value: "80 MIN (+15m LOSS)", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_nash_gridlock (1415..1813) ==================== */}
      {/* HERO INNOVATION BET (AUTO-DARK INK): NetworkEquilibriumBoard slamming in 0m A -> B shortcut -> 80m Nash collapse */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4328}>
              <SafeKicker label="NASH EQUILIBRIUM COLLAPSE · +1 FREE SHORTCUT MAKES EVERYONE 15 MIN SLOWER" tone="red" />
              <ContrastPenTag
                text="40m + 0m + 40m = 80 min!"
                right={88}
                top={112}
                fontSize={28}
                rotateDeg={-1.1}
                startFrame={78}
                tone="red"
              />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 186,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <NetworkEquilibriumBoard
                  width={1540}
                  shortcutRevealFrame={14}
                  startFrame={-16}
                  stampFrame={22}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch05_overpass_merge.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="BOTH BOTTLENECKS PACKED · WIDE BYPASSES STANDING IDLE"
          badgeText="65m → 80m"
          badgeSub="Everyone abandons the steady bypasses and crams through both narrow bridges together."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="BRAESS SHORTCUT IMPACT"
            unitLabel="0 NEW CARS"
            bars={[
              { label: "Baseline (2 Balanced Routes)", value: 65, displayValue: "65 MIN" },
              { label: "Expanded (+1 Free Shortcut)", value: 80, displayValue: "80 MIN (+15m)", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={195}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_price_of_anarchy (1813..2392) ==================== */}
      <Sequence from={B5.startFrame + S5[0].startFrame} durationInFrames={S5[0].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4329}>
            <SafeKicker label="THE PRICE OF ANARCHY · BRAESS (1.23×) VS. LINEAR BOUND (4/3)" tone="red" />
            <ContrastPenTag
              text="0 New Cars Added!"
              right={88}
              top={112}
              fontSize={28}
              rotateDeg={-1.2}
              startFrame={10}
              tone="ink"
            />
            <MarkerChart
              title="BRAESS *80m (1.23×)* VS. ROUGHGARDEN–TARDOS *4/3* LINEAR CEILING"
              subtitle="Keeping Braess's 80/65 (+23.1% / 1.23×) cleanly separate from the theoretical 4/3 (+33.3%) linear worst-case bound"
              data={[
                { label: "Social Optimum (2 Routes)", value: 65, displayValue: "65m (1.00×)" },
                { label: "Braess Nash (+1 Shortcut)", value: 80, displayValue: "80m (1.23×)", isRed: true },
                { label: "Linear PoA Bound (4/3)", value: 86.7, displayValue: "+33.3% (4/3)" },
              ]}
              maxValue={102}
              surface="cream"
              x={88}
              y={174}
              width={1744}
              height={586}
              startFrame={-12}
              seed={4329}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/desk_calculator_cutout.png"
              items={[
                { label: "BRAESS BOARD SLOWDOWN", value: "+15m (+23.1% · 1.23×)", accent: true },
                { label: "LINEAR POA BOUND", value: "UP TO +33.3% (4/3)" },
                { label: "SOURCE", value: "ROUGHGARDEN & TARDOS '02 JACM" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[1].startFrame} durationInFrames={S5[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4330}>
            <SafeKicker label="THE SELF-INFLICTED TAX · 23% SLOWER WITHOUT ADDING ONE CAR" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <SplitFlapCounterNBE
                label="EVERY DRIVER'S COMMUTE"
                fromValue="65 MIN"
                toValue="80 MIN"
                flipFrame={4}
                flipDuration={10}
                tone="red"
                width={520}
                fontSize={86}
              />
              <SplitFlapCounterNBE
                label="NEW VEHICLES ADDED"
                fromValue="4,000"
                toValue="0 NEW"
                flipFrame={12}
                flipDuration={10}
                tone="paper"
                width={520}
                fontSize={86}
              />
              <div
                style={{
                  flex: 1,
                  backgroundColor: "#181B22",
                  border: "3px solid rgba(250,250,247,0.28)",
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "24px 28px",
                  color: "#FAFAF7",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                  1.23× EFFICIENCY LOSS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
                  60,000 WASTED MIN
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.3 }}>
                  Four thousand commuters each burn 15 extra minutes purely from uncoordinated greedy turns.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/steel_watch_cutout.png"
              tag="LOCKED IN NASH EQUILIBRIUM"
              caption="No single driver can improve by switching back alone — switching alone takes 85 minutes."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/ep43_highway_barricade_cutout.png"
              tag="CLOSING THE SHORTCUT SPEEDS EVERYONE UP"
              caption="Barricading the A → B link immediately restores the 65-minute balanced equilibrium."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_sedan_cutout.png"
              items={[
                { label: "COMMUTE JUMP", value: "65m → 80m (+23.1%)", accent: true },
                { label: "PRICE OF ANARCHY", value: "80 / 65 = 1.23×" },
                { label: "EXTRA CARS ON MAP", value: "ZERO" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[2].startFrame} durationInFrames={S5[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4331}>
              <SafeKicker label="THEORETICAL PROOF · ROUGHGARDEN & TARDOS (2002 JACM)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="TIM ROUGHGARDEN & ÉVA TARDOS · JOURNAL OF THE ACM (2002)"
                filingMeta="HOW BAD IS SELFISH ROUTING? · VOL. 49 NO. 2 · PP. 236–259"
                excerptLines={[
                  {
                    text: "In any network with linear congestion latency functions, the total travel time at selfish Nash equilibrium is bounded by at most 4/3 (+33.3%) of the coordinated social optimum.",
                    highlightPhrase: "bounded by at most 4/3 (+33.3%) of the coordinated social optimum",
                    highlightColor: "red",
                    highlightFrame: 4,
                  },
                  {
                    text: "Braess's classic 4,000-car diamond (80 min vs. 65 min = 1.23×, or +23.1% slower) demonstrates this anarchy loss directly — before a single new driver enters the system.",
                    highlightPhrase: "80 min vs. 65 min = 1.23×, or +23.1% slower",
                    highlightColor: "red",
                    highlightFrame: 12,
                  },
                ]}
                marginNote="Max 33.3% linear penalty!"
                x={116}
                y={184}
                width={1688}
                rotationDeg={-0.5}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/desk_calculator_cutout.png"
                items={[
                  { label: "BRAESS DIAMOND RATIO", value: "1.23× (+23.1%)" },
                  { label: "ROUGHGARDEN–TARDOS BOUND", value: "4/3 (+33.3% MAX)", accent: true },
                  { label: "ASSUMPTION SO FAR", value: "FIXED CAR POOL" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B5.startFrame + S5[3].startFrame} durationInFrames={S5[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4332}>
            <SafeKicker label="THE SLOWDOWN LADDER · SEPARATING 1.23× FROM THE 4/3 LINEAR BOUND" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <EditorialBarChart
                title="SELFISH ROUTING CAN STRETCH LINEAR NETWORKS UP TO *+33.3% (4/3)*"
                subtitle="Percentage travel-time penalty above coordinated social optimum — with zero added cars"
                rows={[
                  {
                    label: "Coordinated Social Optimum (65 min)",
                    value: 0.5,
                    displayValue: "0.0% BASE",
                    note: "2,000 upper / 2,000 lower · 260,000 total commuter-min",
                  },
                  {
                    label: "Braess Diamond Nash Collapse (80 min)",
                    value: 23.1,
                    displayValue: "+23.1% (1.23×)",
                    isRed: true,
                    note: "80m vs 65m (+15m each) once the free 0m shortcut opens",
                  },
                  {
                    label: "Roughgarden–Tardos Linear Ceiling",
                    value: 33.3,
                    displayValue: "+33.3% (4/3)",
                    note: "Maximum Price of Anarchy proven for any linear latency network",
                  },
                ]}
                maxValue={38}
                surface="ink"
                framed={false}
                width={1744}
                height={545}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={4332}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_watch_cutout.png"
              items={[
                { label: "COORDINATED OPTIMUM", value: "65 MIN (1.00×)" },
                { label: "BRAESS BOARD NASH", value: "80 MIN (1.23×)", accent: true },
                { label: "LINEAR UPPER BOUND", value: "4/3 (+33.3%)" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[4].startFrame} durationInFrames={S5[4].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4333}>
              <SafeKicker label="NOW UNLOCK REAL CITIES · WHAT IF WIDER ROADS SUMMON NEW DRIVERS?" tone="ink" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 202,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "stretch",
                  gap: 36,
                }}
              >
                <HeroMetricCard tag="CH02 · FIXED POOL" sub="Selfish rerouting only" accent="light" width={510} startFrame={-12}>
                  0 NEW CARS
                </HeroMetricCard>
                <HeroMetricCard tag="CH03 · REAL METROS" sub="Wider lanes summon trips" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    ELASTICITY
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="EMPIRICAL LAW" sub="228 U.S. Metro Audit" accent="light" width={510} startFrame={-12}>
                  1.03 RATIO
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/red_sedan_cutout.png"
                tag="NEXT: THE FUNDAMENTAL LAW OF ROAD CONGESTION (CH03)"
                caption="When real highways widen, commuters don't just reroute — brand-new vehicle miles flood the asphalt."
                left={88}
                bottom={242}
                width={1744}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/ep43_highway_barricade_cutout.png"
                items={[
                  { label: "FIXED-POOL LOSS", value: "UP TO 33% (BRAESS / POA)" },
                  { label: "ELASTIC DEMAND FORCE", value: "DOWNS (1962) · AER (2011)", accent: true },
                  { label: "UP NEXT", value: "CH03 · 1:1 CONGESTION LAW" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
