import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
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
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { ReboundElasticityBoard } from "../../../components/nbe/ReboundElasticityBoard";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp37Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH07 = getEp37Chapter("ch07");
const B1 = getBeat(CH07, "b01_efficiency_is_price_cut"); // 0..517 (517f)
const B2 = getBeat(CH07, "b02_two_outcomes_ledger"); // 517..1073 (556f)
const B3 = getBeat(CH07, "b03_policy_vs_physics_neutral"); // 1073..1490 (417f)
const B4 = getBeat(CH07, "b04_end_screen_curiosity_bridge"); // 1490..2107 (617f)

/** Beat 1 (517f): [130, 129, 129, 129]; B-roll on S0 (broll_02, 130f) & S2 (broll_15, 129f). */
const S1 = sliceSubShots(B1, 136);

/** Beat 2 (556f): 5 sub-shots [112, 111, 124, 105, 104]; B-roll on S2 (broll_09, 124f). */
const B2_S0_DUR = 112;
const B2_S1_DUR = 111;
const B2_S2_DUR = 124;
const B2_S3_DUR = 105;
const B2_S4_DUR = Math.max(60, B2.durationFrames - B2_S0_DUR - B2_S1_DUR - B2_S2_DUR - B2_S3_DUR); // 104f

/** Beat 3 (417f): [105, 104, 104, 104]; B-roll on S1 (broll_12, 104f). */
const S3 = sliceSubShots(B3, 136);

/** Beat 4 (617f): [124, 124, 123, 123, 123]; B-roll on S0 (broll_04, 124f), End-Screen Bridge holds S3+S4 (246f). */
const S4 = sliceSubShots(B4, 136);
const S4_END_BRIDGE_DUR = S4[3].durationFrames + S4[4].durationFrames; // 246f

/**
 * 5 unique disjoint Ch07 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch06:
 * S1[0](130, broll_02) + S1[2](129, broll_15) + B2_S2(124, broll_09) + S3[1](104, broll_12) + S4[0](124, broll_04)
 * = 611f (29.00% of 2107f).
 */
export const brollDurationFrames = 611;

export const Ep37Ch07: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + B2_S0_DUR + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[3].startFrame + 12, src: "audio/sfx/paper_snap.wav", volume: 0.18, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        silenceDips={[
          {
            startFrame: B4.startFrame + S4[3].startFrame - 10,
            endFrame: B4.startFrame + S4[3].startFrame,
            fadeFrames: 4,
          },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_efficiency_is_price_cut (0..517, 517f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_02.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · WHAT JEVONS ACTUALLY UNCOVERED (1865)"
          badgeText="PRICE CUT"
          badgeSub="Inside a real market, efficiency is a disguised price cut."
          playbackRate={0.96}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep37/brass_gauge_cutout.png"
            label="JEVONS (1865)"
            sublabel="160 years unbroken!"
            position="top-right"
            stickerSize={164}
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 16}
            seed={3771}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3772}>
              <SafeKicker label="THE CORE LAW · WILLIAM STANLEY JEVONS (1865)" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 196,
                  display: "grid",
                  gridTemplateColumns: "510px 1fr",
                  gap: 36,
                  alignItems: "stretch",
                }}
              >
                <HeroMetricCard
                  tag="REAL-MARKET IDENTITY"
                  sub="Ps = Pe / ε — cheaper effective service"
                  accent="red"
                  width={510}
                  startFrame={-12}
                >
                  <RedPenWrap mode="underline" padY={10} startFrame={2} color="#FFFFFF">
                    PRICE CUT
                  </RedPenWrap>
                </HeroMetricCard>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderLeft: `10px solid ${NBE_COLORS.red}`,
                    padding: "28px 34px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 14,
                    boxShadow: "0 18px 36px rgba(17,17,17,0.12)",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                      EFFICIENCY = DISGUISED PRICE CUT
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12, marginTop: 8 }}>
                      Engineering efficiency isn&apos;t a magic conservation switch — buyers don&apos;t freeze old habits and mail back leftover fuel.
                    </div>
                  </div>

                  {/* Three-era specimen row: Steam + Lighting + Silicon */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, 1fr)",
                      gap: 14,
                      borderTop: "2px dashed rgba(17,17,17,0.22)",
                      paddingTop: 14,
                    }}
                  >
                    {[
                      { src: "media/ep37/brass_gauge_cutout.png", tag: "1865 STEAM", stat: "12× COAL" },
                      { src: "media/ep37/led_bulb_cutout.png", tag: "LIGHTING", stat: "6,500×/CAP" },
                      { src: "media/nbe/gpu_chip_cutout.png", tag: "AI SILICON", stat: ">200× COST" },
                    ].map((sp) => (
                      <div
                        key={sp.tag}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          backgroundColor: "#FFFFFF",
                          border: `1.5px solid ${NBE_COLORS.ink}`,
                          padding: "8px 10px",
                        }}
                      >
                        <Img src={staticFile(sp.src)} style={{ width: 46, height: 46, objectFit: "contain", flexShrink: 0 }} />
                        <div>
                          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: NBE_COLORS.muted }}>{sp.tag}</div>
                          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 22, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05 }}>{sp.stat}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/ep37/brass_gauge_cutout.png"
                tag="THE COAL QUESTION (1865)"
                caption="160 years later, the exact same mechanism governs steam boilers, bright LEDs, and AI data centers."
                left={88}
                bottom={246}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/gpu_chip_cutout.png"
                items={[
                  { label: "NAIVE MODEL", value: "FIXED HABITS → LESS FUEL" },
                  { label: "REAL MARKET", value: "EFFICIENCY = PRICE CUT", accent: true },
                  { label: "BUYER REACTION", value: "IMMEDIATELY TESTS APPETITE", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_15.mp4"
          mode="split"
          side="right"
          kicker="THREE CENTURIES · ONE ECONOMIC LAW"
          markerNote="Slash the bottleneck, buyers expand usage!"
          playbackRate={0.96}
          brightness={1.14}
        >
          <div
            style={{
              position: "absolute",
              left: 52,
              right: 52,
              top: 112,
              bottom: 100,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: "16px 22px",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                THREE ERAS · SAME PRICE-CUT RESPONSE
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                HOW MARKETS ANSWER EFFICIENCY
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                {
                  src: "media/ep37/brass_gauge_cutout.png",
                  era: "1865 STEAM · WATT CONDENSER",
                  line: "Cut coal per horsepower ~75% — unlocked factories, iron, and rail.",
                  red: false,
                },
                {
                  src: "media/ep37/led_bulb_cutout.png",
                  era: "1800–2020 LIGHTING · CANDLE → LED",
                  line: "Cut real lumen price <1/3,000th — then shrank bills once rooms saturated.",
                  red: false,
                },
                {
                  src: "media/nbe/gpu_chip_cutout.png",
                  era: "2025 SILICON · AI INFERENCE",
                  line: "Cut flagship token cost >200× — driving global data centers toward 945 TWh.",
                  red: true,
                },
              ].map((row) => (
                <div
                  key={row.era}
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: row.red ? `3px solid ${NBE_COLORS.red}` : `2.5px solid ${NBE_COLORS.ink}`,
                    padding: "14px 18px",
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <Img src={staticFile(row.src)} style={{ width: 68, height: 64, objectFit: "contain", flexShrink: 0 }} />
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: row.red ? NBE_COLORS.red : NBE_COLORS.muted }}>
                      {row.era}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 18, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 3, lineHeight: 1.24 }}>
                      {row.line}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                borderLeft: `7px solid ${NBE_COLORS.red}`,
                padding: "14px 18px",
                fontFamily: NBE_FONTS.mono,
                fontSize: 16,
                fontWeight: 800,
                color: NBE_COLORS.ink,
              }}
            >
              LOWER UNIT PRICE → BUYERS TEST THEIR APPETITE IMMEDIATELY
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3773}>
            <SafeKicker label="THE DISGUISED PRICE CUT · MECHANISM CHECK" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep37/brass_gauge_cutout.png"
              cutoutWidth={500}
              rotationDeg={-2.5}
              x={186}
              y={224}
              arrowColor={NBE_SURFACES.ink.accentText}
              noteColor="#FAFAF7"
              startFrame={-10}
              callouts={[
                {
                  fromX: 1125,
                  fromY: 274,
                  toX: 730,
                  toY: 348,
                  label: "UNIT COST DROPS",
                  noteX: 1155,
                  noteY: 242,
                  curveOffset: -18,
                  startFrame: -8,
                },
                {
                  fromX: 1125,
                  fromY: 466,
                  toX: 745,
                  toY: 478,
                  label: "APPETITE TESTED",
                  noteX: 1155,
                  noteY: 434,
                  curveOffset: -4,
                  startFrame: -4,
                },
                {
                  fromX: 1125,
                  fromY: 646,
                  toX: 725,
                  toY: 590,
                  label: "ELASTICITY DECIDES",
                  noteX: 1155,
                  noteY: 614,
                  curveOffset: 16,
                  startFrame: 0,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep37/led_bulb_cutout.png"
              items={[
                { label: "EFFECTIVE PRICE", value: "Ps = Pe / ε" },
                { label: "INELASTIC (|Ed| < 1)", value: "NET SAVINGS WIN", accent: true },
                { label: "ELASTIC (|Ed| > 1)", value: "TOTAL DEMAND RISES", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_two_outcomes_ledger (517..1073, 556f) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3774}>
              <SafeKicker label="THE TWO-OUTCOMES LEDGER · SATIATED SAVINGS VS HUNGRY BACKFIRE" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 170 }}>
                <EditorialBarChart
                  title="SAME EFFICIENCY LEAP — *OPPOSITE* TOTAL BILLS"
                  subtitle="Audited contrast: satiated household tasks vs. elastic general-purpose inputs (EIA · Wrigley · OWID · IEA)"
                  rows={[
                    {
                      label: "US Fridges (1974→2009, Satiated)",
                      value: 25,
                      displayValue: "-75% kWh",
                      note: "1,800 → 450 kWh/yr (411 kWh 2022 std)",
                    },
                    {
                      label: "US Home Lighting (2015→2020, Satiated)",
                      value: 38,
                      displayValue: "$147 → $91",
                      note: "EIA RECS · bright rooms cut bills -38%",
                    },
                    {
                      label: "Global Data Centers (2024→2030, Hungry)",
                      value: 76,
                      displayValue: "415→945 TWh",
                      isRed: true,
                      note: "IEA Base (excl. crypto) · new AI workloads",
                    },
                    {
                      label: "England Coal & UK Light (Hungry Era)",
                      value: 98,
                      displayValue: "12× / 6,500×",
                      isRed: true,
                      note: "Wrigley coal 12× (1750s–1850s) · UK light 6,500×/cap",
                    },
                  ]}
                  maxValue={110}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={595}
                  startFrame={-12}
                  rowStaggerFrames={4}
                  barDurationFrames={14}
                  seed={3774}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep37/led_bulb_cutout.png"
                items={[
                  { label: "SATIATED WINNERS", value: "FRIDGES -75% · LEDS $147→$91" },
                  { label: "HUNGRY REBOUND", value: "COAL 12× · LIGHT 6,500×/CAP", accent: true },
                  { label: "AI GRID (2030)", value: "415 → 945 TWh (IEA BASE)", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + B2_S0_DUR} durationInFrames={B2_S1_DUR}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3775}>
            <SafeKicker label="FORMAL ELASTICITY CALLBACK · η(E) = |Ed| - 1" tone="red" />
            <div style={{ position: "absolute", left: 120, top: 170 }}>
              <ReboundElasticityBoard
                width={1680}
                startFrame={-12}
                stampFrame={4}
                cutoutSrc="media/nbe/gpu_chip_cutout.png"
                headline="Satiated Tasks *Shrink Bills.* Hungry Inputs *Grab a Bigger Shovel.*"
                stampLabel="TWO OUTCOMES"
                stampSub="|Ed| < 1 VS |Ed| > 1"
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_S0_DUR + B2_S1_DUR} durationInFrames={B2_S2_DUR}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_01.mp4"
          mode="split"
          side="left"
          kicker="BIGGER SHOVEL · ELASTIC DEMAND IN MOTION"
          markerNote="10× cheaper unit cost expands total scale!"
          playbackRate={1.0}
          brightness={1.08}
        >
          <div
            style={{
              position: "absolute",
              left: 52,
              right: 52,
              top: 112,
              bottom: 100,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: "16px 22px",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                TWO-OUTCOMES LEDGER · FULL VS STARVING
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                SHRINK THE BILL OR DIG DEEPER
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ backgroundColor: "#FFFFFF", border: `2.5px solid ${NBE_COLORS.ink}`, padding: "18px 22px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  APPETITE FULL (|Ed| &lt; 1) · NET SAVINGS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4, lineHeight: 1.28 }}>
                  Chilling groceries (-75% fridge kWh) or lighting bright rooms ($147 → $91 US LEDs): leaner hardware wins cleanly.
                </div>
              </div>
              <div style={{ backgroundColor: "#FFFFFF", border: `3px solid ${NBE_COLORS.red}`, borderTop: `8px solid ${NBE_COLORS.red}`, padding: "18px 22px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  APPETITE STARVING (|Ed| &gt; 1) · BIGGER SHOVEL
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4, lineHeight: 1.28 }}>
                  Victorian steam (12× coal), dark-era light (6,500×/cap), and AI compute (415 → 945 TWh) turn cost drops into booms.
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                padding: "13px 18px",
              }}
            >
              <Img src={staticFile("media/ep37/brass_gauge_cutout.png")} style={{ width: 82, height: 68, objectFit: "contain", flexShrink: 0 }} />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  ELASTICITY IS THE SWITCH
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 18, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Satiation cuts bills; hungry new uses multiply volume.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_S0_DUR + B2_S1_DUR + B2_S2_DUR} durationInFrames={B2_S3_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3776}>
            <SafeKicker label="THE TWO-OUTCOMES SCORECARD · SATIATED VS HUNGRY" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 36,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "8px solid rgba(250,250,247,0.7)",
                  padding: "28px 34px",
                  minHeight: 420,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.6, color: "rgba(250,250,247,0.72)" }}>
                    OUTCOME 01 · SATIATED TASKS (|Ed| &lt; 1)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 700, color: "#FAFAF7", lineHeight: 0.98, marginTop: 10 }}>
                    CLEAN NET SAVINGS
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 18 }}>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.88)" }}>
                      • US Fridges: 1,800 → 450 kWh/yr (-75%)
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.88)" }}>
                      • US Home LEDs: $147 → $91/yr (-38%)
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.88)" }}>
                      • Household direct rebound: 5%–30%
                    </div>
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  ROSENFELD (1999) · US EIA · GILLINGHAM (2016)
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  minHeight: 420,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.6, color: NBE_SURFACES.ink.accentText }}>
                    OUTCOME 02 · HUNGRY INPUTS (|Ed| &gt; 1)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 700, color: NBE_SURFACES.ink.accentText, lineHeight: 0.98, marginTop: 10 }}>
                    JEVONS BACKFIRE
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 18 }}>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.9)" }}>
                      • England Coal (1750s–1850s): 12× surge
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.9)" }}>
                      • UK Light Output: 6,500×/cap (25,000× total)
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.9)" }}>
                      • Global Data Centers: 415 → 945 TWh (2030)
                    </div>
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  WRIGLEY (2013) · OWID · IEA ENERGY &amp; AI
                </div>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gpu_chip_cutout.png"
              items={[
                { label: "SATIATED", value: "FRIDGES -75% · LEDS -38%" },
                { label: "HUNGRY", value: "COAL 12× · LIGHT 6,500×", accent: true },
                { label: "COMPUTE", value: "415 → 945 TWh BY 2030", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_S0_DUR + B2_S1_DUR + B2_S2_DUR + B2_S3_DUR} durationInFrames={B2_S4_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3777}>
            <SafeKicker label="THE BIGGER SHOVEL EFFECT · 10× COST DROP" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "510px 1fr",
                gap: 36,
                alignItems: "stretch",
              }}
            >
              <HeroMetricCard
                tag="ELASTIC GENERAL-PURPOSE INPUT"
                sub="Steam · Lighting · Machine Intelligence"
                accent="red"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  10× SHOVEL
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderLeft: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "30px 36px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 14,
                  boxShadow: "0 20px 44px rgba(0,0,0,0.38)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: NBE_SURFACES.ink.accentText }}>
                  STARVING FOR BRAND-NEW USES
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: "#FAFAF7", lineHeight: 1.12 }}>
                  Slashing unit costs tenfold doesn&apos;t shrink an elastic market — it hands the whole economy a much bigger shovel.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.82)", lineHeight: 1.32 }}>
                  That&apos;s why flat-demand projections keep getting blindsided during expansion booms.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep37/brass_gauge_cutout.png"
              tag="1865 TO 2030 · SAME FORMULA"
              caption="Efficiency decides output per watt; elasticity decides whether total fuel shrinks or surges."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gpu_chip_cutout.png"
              items={[
                { label: "SATIATED", value: "BILL SHRINKS CLEANLY" },
                { label: "HUNGRY", value: "ECONOMY GRABS A BIGGER SHOVEL", accent: true },
                { label: "NEXT", value: "WHAT ACTUALLY SETS THE CAP", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_policy_vs_physics_neutral (1073..1490, 417f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3778}>
              <SafeKicker label="EMPIRICAL MECHANISM · MULTIPLIER VS CEILING" tone="red" />
              <MarkerFlowDiagram
                title="EFFICIENCY *MULTIPLIES* — THREE FORCES SET THE CEILING"
                subtitle="Smarter hardware increases what each watt buys; satiation, input prices, and grid capacity decide where total demand stops"
                layout="horizontal"
                nodes={[
                  { id: "eff", label: "EFFICIENCY ×", sub: "More per watt" },
                  { id: "brakes", label: "3 CEILINGS", sub: "Satiation · Price · Grid", isRed: true },
                  { id: "final", label: "FINAL LOAD", sub: "Where demand stops" },
                ]}
                edges={[
                  { from: "eff", to: "brakes", label: "EXPANDS OUTPUT" },
                  { from: "brakes", to: "final", label: "SETS REAL CAP", isRed: true },
                  { from: "final", to: "eff", label: "MARKET FEEDBACK" },
                ]}
                surface="cream"
                x={88}
                y={168}
                width={1744}
                height={555}
                startFrame={-12}
                seed={3778}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/steel_clamp_cutout.png"
                items={[
                  { label: "EFFICIENCY ROLE", value: "MULTIPLIES OUTPUT / WATT" },
                  { label: "THREE REAL BRAKES", value: "SATIATION · PRICES · GRID", accent: true },
                  { label: "FORECAST ERROR", value: "ASSUMING FLAT DEMAND", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_12.mp4"
          mode="split"
          side="right"
          kicker="FORECAST BLIND SPOT · FLAT-DEMAND ASSUMPTIONS"
          markerNote="Hardware efficiency alone rarely caps a boom!"
          playbackRate={1.0}
          brightness={1.08}
        >
          <div
            style={{
              position: "absolute",
              left: 52,
              right: 52,
              top: 112,
              bottom: 100,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: "16px 22px",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                NEUTRAL MICROECONOMIC AUDIT
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                WHY FORECASTS GET BLINDSIDED
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ backgroundColor: "#FFFFFF", border: `2.5px solid ${NBE_COLORS.ink}`, padding: "18px 22px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  THE STATIC MISTAKE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4, lineHeight: 1.28 }}>
                  Engineering spreadsheets often hold demand fixed while multiplying hardware efficiency by 10×.
                </div>
              </div>
              <div style={{ backgroundColor: "#FFFFFF", border: `3px solid ${NBE_COLORS.red}`, borderTop: `8px solid ${NBE_COLORS.red}`, padding: "18px 22px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  THE MARKET REALITY
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4, lineHeight: 1.28 }}>
                  During an expansion boom, smarter hardware boosts what each watt buys — while prices and grid capacity set the true stop.
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                padding: "13px 18px",
              }}
            >
              <Img src={staticFile("media/nbe/gpu_chip_cutout.png")} style={{ width: 82, height: 66, objectFit: "contain", flexShrink: 0 }} />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  EMPIRICAL TAKEAWAY
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 18, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Always pair engineering gains with price-elasticity math.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3779}>
            <SafeKicker label="THE THREE REAL CEILINGS · WHERE TOTAL DEMAND STOPS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 28,
              }}
            >
              {[
                {
                  num: "CEILING 01",
                  title: "SATIATION",
                  body: "Households stop adding extra cold storage or brighter bulbs once real needs are met (|Ed| < 1).",
                  foot: "FRIDGES -75% · LEDS -38%",
                  accent: false,
                },
                {
                  num: "CEILING 02",
                  title: "INPUT PRICES",
                  body: "When electricity or fuel prices rise, effective service cost climbs and cools rapid volume growth.",
                  foot: "Ps = Pe / ε FEEDBACK",
                  accent: true,
                },
                {
                  num: "CEILING 03",
                  title: "GRID CAPACITY",
                  body: "Substations, transformers, land, and generation queues physically limit unconstrained surges.",
                  foot: "IEA 2035: ~700 VS >1,700 TWh",
                  accent: true,
                },
              ].map((col) => (
                <div
                  key={col.num}
                  style={{
                    backgroundColor: "#181B22",
                    border: col.accent ? `2.5px solid ${NBE_SURFACES.ink.accentText}` : "2.5px solid rgba(250,250,247,0.28)",
                    borderTop: col.accent ? `8px solid ${NBE_SURFACES.ink.accentText}` : "8px solid rgba(250,250,247,0.68)",
                    padding: "26px 28px",
                    minHeight: 390,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 14,
                        fontWeight: 800,
                        letterSpacing: 1.6,
                        color: col.accent ? NBE_SURFACES.ink.accentText : "rgba(250,250,247,0.72)",
                      }}
                    >
                      {col.num}
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: 50,
                        fontWeight: 700,
                        color: col.accent ? NBE_SURFACES.ink.accentText : "#FAFAF7",
                        lineHeight: 1.0,
                        marginTop: 10,
                      }}
                    >
                      {col.title}
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.body,
                        fontSize: 20,
                        fontWeight: 600,
                        color: "rgba(250,250,247,0.86)",
                        lineHeight: 1.32,
                        marginTop: 14,
                      }}
                    >
                      {col.body}
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      color: col.accent ? NBE_SURFACES.ink.accentText : "#FAFAF7",
                      borderTop: "1.5px dashed rgba(250,250,247,0.24)",
                      paddingTop: 12,
                    }}
                  >
                    {col.foot}
                  </div>
                </div>
              ))}
            </div>

            <CutoutSpecimenStrip
              src="media/ep37/led_bulb_cutout.png"
              tag="NEUTRAL ECONOMICS · ZERO MAGIC SWITCH"
              caption="Efficiency is a productivity multiplier — satiation, input prices, and physical grids set the real ceiling."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_clamp_cutout.png"
              items={[
                { label: "CEILING 01", value: "HUMAN SATIATION" },
                { label: "CEILING 02", value: "INPUT ENERGY PRICES", accent: true },
                { label: "CEILING 03", value: "PHYSICAL GRID CAPACITY", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3780}>
            <SafeKicker label="THE SUMMARY SPLIT · MULTIPLIER VS REAL CEILING" tone="red" />
            <MarkerSplitBar
              title="WHAT EFFICIENCY DOES VS. *WHAT STOPS DEMAND*"
              subtitle="Two distinct mechanisms governing every efficiency revolution from 1865 steam to 2030 silicon"
              segments={[
                { label: "Efficiency: Multiplies What Each Watt Buys", value: 45, displayValue: "MULTIPLIER" },
                { label: "Satiation · Prices · Grid: Set Final Load", value: 55, displayValue: "REAL CEILING", isRed: true },
              ]}
              surface="ink"
              x={88}
              y={180}
              width={1744}
              height={320}
              startFrame={-12}
              seed={3780}
            />
            <CutoutSpecimenStrip
              src="media/nbe/steel_clamp_cutout.png"
              tag="NEXT COLLISION · UTILITY PRICING"
              caption="Right now, that exact grid capacity ceiling is slamming straight into regulated utility bills."
              left={88}
              bottom={256}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "WHAT EFFICIENCY DOES", value: "MORE OUTPUT PER WATT" },
                { label: "WHAT STOPS DEMAND", value: "SATIATION · PRICES · GRID", accent: true },
                { label: "WHERE IT HITS NEXT", value: "YOUR UTILITY RATE FORMULA", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_end_screen_curiosity_bridge (1490..2107, 617f) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_06.mp4"
          mode="fullbleed"
          kicker="WHERE THE GRID WALL HITS NEXT · UTILITY BILLS"
          badgeText="GRID COLLISION"
          badgeSub="280× cheaper compute is colliding with regulated utility pricing."
          playbackRate={1.0}
          brightness={1.08}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1160}
            y={240}
            width={620}
            height={320}
            label="NEXT: GRID BILL TRAP"
            color={NBE_COLORS.red}
            startFrame={4}
            durationFrames={S4[0].durationFrames - 6}
            seed={3781}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3782}>
            <SafeKicker label="THE NEXT LEDGER COLLISION · SUBSTATIONS & TRANSMISSION CAPEX" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 36,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "8px solid rgba(250,250,247,0.7)",
                  padding: "28px 34px",
                  minHeight: 390,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.6 }}>
                    THE TRIGGER · SILICON SIDE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 700, color: "#FAFAF7", lineHeight: 0.98, marginTop: 12 }}>
                    280× CHEAPER COMPUTE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.84)", lineHeight: 1.34, marginTop: 14 }}>
                    Plunging token prices push massive new clusters onto regional grids, forcing utilities to build substations and transmission lines.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  STANFORD HAI · IEA 415 → 945 TWh
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  minHeight: 390,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                    THE HIDDEN FORMULA · UTILITY SIDE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 700, color: NBE_SURFACES.ink.accentText, lineHeight: 0.98, marginTop: 12 }}>
                    WHO PAYS FOR THE GRID?
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 14 }}>
                    When regulated power companies pour capital into grid upgrades, the rate-base formula deciding who foots the bill hides a wild incentive trap.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  REGULATED RATE-OF-RETURN INCENTIVES
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="FROM JEVONS TO YOUR POWER BILL"
              caption="Massive grid capex flows straight through regulated utility pricing formulas — and the incentives flip upside down."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/server_rack_cutout.png"
              items={[
                { label: "COMPUTE COST DROP", value: ">280× (GPT-3.5 LEVEL)" },
                { label: "GRID UPGRADE CAPEX", value: "SUBSTATIONS & TRANSMISSION", accent: true },
                { label: "NEXT MYSTERY", value: "REGULATED BILL FORMULA", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3783}>
            <SafeKicker label="THE REGULATED PRICING FORMULA · WHO ACTUALLY PAYS?" tone="red" />
            <MarkerFlowDiagram
              title="WHEN UTILITIES POUR CAPEX INTO *NEW GRIDS*"
              subtitle="Cheaper compute triggers massive grid upgrades — and regulated utility formulas decide whose monthly bill absorbs the tab"
              layout="horizontal"
              nodes={[
                { id: "ai", label: "280× CHEAPER", sub: "Compute demand" },
                { id: "capex", label: "GRID CAPEX", sub: "Substations & lines", isRed: true },
                { id: "bill", label: "RATE FORMULA", sub: "Who pays the tab?", isRed: true },
              ]}
              edges={[
                { from: "ai", to: "capex", label: "LOAD SURGE" },
                { from: "capex", to: "bill", label: "INCENTIVE TRAP", isRed: true },
              ]}
              surface="cream"
              x={88}
              y={168}
              width={1744}
              height={555}
              startFrame={-12}
              seed={3783}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "STEP 1", value: "280× CHEAPER COMPUTE" },
                { label: "STEP 2", value: "NEW SUBSTATIONS & WIRES", accent: true },
                { label: "STEP 3", value: "THE REGULATED BILL TRAP", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== CRIMSON END-SCREEN CURIOSITY BRIDGE (1861..2107, 246f) ==================== */}
      {/* Zero promo clichés · Clean empty 16:9 YouTube End-Screen target zone on right + LowerLedgerAnchor */}
      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4_END_BRIDGE_DUR}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3784}>
              <SafeKicker label="CONTINUE THE ECONOMIC AUDIT · NEXT BREAKDOWN ON SCREEN" tone="ink" />

              {/* Left Column: Crisp Curiosity Teaser Card (paper on crimson = maximum legibility) */}
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  top: 184,
                  width: 820,
                  height: 496,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_COLORS.ink}`,
                  padding: "30px 34px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "12px 12px 0px rgba(17,17,17,0.22)",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      letterSpacing: 1.8,
                      color: NBE_COLORS.red,
                    }}
                  >
                    NEXT CASE FILE · REGULATED UTILITY ECONOMICS
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.serif,
                      fontSize: 48,
                      fontWeight: 900,
                      color: NBE_COLORS.ink,
                      lineHeight: 1.08,
                      marginTop: 14,
                    }}
                  >
                    The Regulated Grid-Upgrade Pricing Trap
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 22,
                      fontWeight: 600,
                      color: NBE_COLORS.inkSoft,
                      lineHeight: 1.35,
                      marginTop: 16,
                    }}
                  >
                    When 280× cheaper compute forces utilities to pour billions into substations and transmission lines, the regulated pricing formula deciding who pays hides an even wilder incentive trap.
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "2px dashed rgba(17,17,17,0.22)",
                    paddingTop: 16,
                  }}
                >
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 18,
                      fontWeight: 800,
                      color: NBE_COLORS.ink,
                      letterSpacing: 0.8,
                    }}
                  >
                    OPEN THE GRID LEDGER ON YOUR RIGHT
                  </div>
                  <div
                    style={{
                      backgroundColor: NBE_COLORS.ink,
                      color: "#FFFFFF",
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 17,
                      fontWeight: 800,
                      padding: "8px 18px",
                      letterSpacing: 1.2,
                    }}
                  >
                    UP NEXT →
                  </div>
                </div>
              </div>

              {/* Left Bottom: CutoutSpecimenStrip */}
              <CutoutSpecimenStrip
                src="media/nbe/thermal_receipt_cutout.png"
                tag="JEVONS PARADOX → UTILITY BILLS"
                caption="How capital-intensive substation buildouts turn regulated utility rate bases into an upside-down incentive engine."
                left={88}
                bottom={242}
                width={820}
              />

              {/* Right Column: Clean Empty Framed YouTube End-Screen Target Zone (ZERO overlapping text inside 16:9 box!) */}
              <div
                style={{
                  position: "absolute",
                  right: 88,
                  top: 184,
                  width: 840,
                  height: 654,
                  backgroundColor: "rgba(17,17,17,0.26)",
                  border: "3px dashed rgba(250,250,247,0.68)",
                  boxSizing: "border-box",
                  padding: "22px 34px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 14,
                      fontWeight: 800,
                      letterSpacing: 1.8,
                      color: "#FFFFFF",
                    }}
                  >
                    UP NEXT · REGULATED GRID AUDIT
                  </span>
                  <span
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: 1.4,
                      color: "rgba(250,250,247,0.82)",
                    }}
                  >
                    16:9 END-SCREEN TARGET
                  </span>
                </div>

                {/* Clean Empty 16:9 Registration Frame for YouTube Video Card */}
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: 432,
                    border: "2px solid rgba(250,250,247,0.34)",
                    backgroundColor: "rgba(17,17,17,0.18)",
                  }}
                >
                  <div style={{ position: "absolute", top: -3, left: -3, width: 26, height: 26, borderTop: "5px solid #FFFFFF", borderLeft: "5px solid #FFFFFF" }} />
                  <div style={{ position: "absolute", top: -3, right: -3, width: 26, height: 26, borderTop: "5px solid #FFFFFF", borderRight: "5px solid #FFFFFF" }} />
                  <div style={{ position: "absolute", bottom: -3, left: -3, width: 26, height: 26, borderBottom: "5px solid #FFFFFF", borderLeft: "5px solid #FFFFFF" }} />
                  <div style={{ position: "absolute", bottom: -3, right: -3, width: 26, height: 26, borderBottom: "5px solid #FFFFFF", borderRight: "5px solid #FFFFFF" }} />
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: "rgba(250,250,247,0.86)",
                    letterSpacing: 1.1,
                  }}
                >
                  <span>NOT BORING ECONOMICS</span>
                  <span>GRID PRICING CASE FILE</span>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/ep37/brass_gauge_cutout.png"
                items={[
                  { label: "160-YEAR LAW", value: "EFFICIENCY = PRICE CUT" },
                  { label: "GRID COLLISION", value: "SUBSTATIONS & RATE BASES", accent: true },
                  { label: "NEXT BREAKDOWN", value: "GRID BILL INCENTIVE TRAP →", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
