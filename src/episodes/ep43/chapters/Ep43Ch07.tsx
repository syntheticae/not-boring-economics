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
import { EditorialHeadlineReveal } from "../../../components/nbe/EditorialTextReveal";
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
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp43Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH07 = getEp43Chapter("ch07");
const B1 = getBeat(CH07, "b01_zero_price_illusion"); // 0..593 (593f)
const B2 = getBeat(CH07, "b02_two_forces_recap"); // 593..1150 (557f)
const B3 = getBeat(CH07, "b03_system_shift"); // 1150..1690 (540f)
const B4 = getBeat(CH07, "b04_reinvestment_loop"); // 1690..1918 (228f)
const B5 = getBeat(CH07, "b05_end_screen_bridge"); // 1918..2677 (759f)

const B1_BROLL_DUR = 175;
const S1 = sliceSubShots({ ...B1, durationFrames: B1.durationFrames - B1_BROLL_DUR }, 135); // [105, 105, 104, 104]

const B2_BROLL_DUR = 140;
const S2 = sliceSubShots({ ...B2, durationFrames: B2.durationFrames - B2_BROLL_DUR }, 135); // [105, 104, 104, 104]

const B3_BROLL_DUR = 175;
const S3 = sliceSubShots({ ...B3, durationFrames: B3.durationFrames - B3_BROLL_DUR }, 135); // [122, 122, 121]

const B4_BROLL_DUR = 114;
const B4_FLOW_DUR = B4.durationFrames - B4_BROLL_DUR; // 114f

const B5_BROLL_DUR = 175;
const B5_SEAM_DUR = 142;
const B5_COINS_DUR = 142;
const B5_BRIDGE_A_DUR = 140;
const B5_ENDSCREEN_DUR = B5.durationFrames - B5_BROLL_DUR - B5_SEAM_DUR - B5_COINS_DUR - B5_BRIDGE_A_DUR; // 160f

/**
 * 5 unique disjoint Ch07 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch06:
 * B1_S0(175, ep43_ch07_modern_skyline_bridge) + B2_S0(140, ep43_ch04_seoul_aerial)
 * + B3_S0(175, ep43_ch07_smooth_expressway) + B4_S0(114, ep43_ch04_transit_hub)
 * + B5_S0(175, ep43_ch04_seoul_river_park)
 * = 779f (29.1% of 2677f).
 */
export const brollDurationFrames = 779;

export const Ep43Ch07: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + B1_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + B1_BROLL_DUR + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + B2_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + B2_BROLL_DUR + S2[1].startFrame + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + B3_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + B4_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + B5_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + B5_BROLL_DUR + B5_SEAM_DUR + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B5.startFrame + B5_BROLL_DUR + B5_SEAM_DUR + B5_COINS_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B5.startFrame + B5_BROLL_DUR + B5_SEAM_DUR + B5_COINS_DUR + B5_BRIDGE_A_DUR + 4, src: "audio/sfx/paper_snap.wav", volume: 0.18, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        bgmUnderVoVol={0.28}
        bgmIntroVol={0.36}
        bgmOutroVol={0.32}
        totalFrames={CH07.durationFrames}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_zero_price_illusion (0..593, 593f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={B1_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch07_modern_skyline_bridge.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · THE HIDDEN PRICE OF FREE ASPHALT"
          badgeText="NEVER FREE"
          badgeSub="Give away a scarce bottleneck for $0 at peak rush hour, and traffic jams do the rationing in wasted hours."
          playbackRate={0.85}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/steel_watch_cutout.png"
            label="$0 TOLL ≠ FREE ROAD"
            sublabel="You still pay — just in lost hours!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={90}
            seed={43701}
          />
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1080}
            y={230}
            width={690}
            height={304}
            label="5 CITIES · ONE ECONOMIC LAW"
            color={NBE_COLORS.red}
            startFrame={86}
            durationFrames={92}
            seed={43702}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_BROLL_DUR + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={43703}>
              <SafeKicker label="THE ZERO-PRICE ILLUSION · HOW SCARCE LANES GET RATIONED" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 200,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 32,
                }}
              >
                <SplitFlapCounterNBE
                  label="STICKER PEAK HIGHWAY FEE"
                  fromValue="$9"
                  toValue="$0.00"
                  flipFrame={6}
                  flipDuration={12}
                  tone="ink"
                  width={560}
                  fontSize={106}
                />
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <Img
                    src={staticFile("media/nbe/queue_dispenser_cutout.png")}
                    style={{ width: 170, height: 170, objectFit: "contain" }}
                  />
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                    QUEUE RATIONING
                  </span>
                </div>
                <SplitFlapCounterNBE
                  label="REAL PAYMENT COLLECTED"
                  fromValue="CASH"
                  toValue="HOURS"
                  flipFrame={12}
                  flipDuration={12}
                  tone="red"
                  width={560}
                  fontSize={106}
                />
              </div>

              <CutoutSpecimenStrip
                src="media/nbe/steel_watch_cutout.png"
                tag="THE CORE ECONOMIC LAW OF URBAN ROADS"
                caption="When cities set peak lane prices to zero, demand expands until gridlock replaces cash as the rationing barrier."
                left={88}
                bottom={246}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/tollgate_booth_cutout.png"
                items={[
                  { label: "UNPRICED PEAK", value: "RATIONED BY STANDSTILL", accent: true },
                  { label: "PRICED PEAK", value: "RATIONED BY SMALL FEE" },
                  { label: "KEY DIFFERENCE", value: "CASH CAN BE REINVESTED", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + B1_BROLL_DUR + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={43704}>
            <SafeKicker label="FIVE GLOBAL RECEIPTS SIDE BY SIDE · CONCRETE VS. PRICING" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 184,
                display: "grid",
                gridTemplateColumns: "repeat(5, 1fr)",
                gap: 18,
              }}
            >
              {[
                { city: "HOUSTON", move: "Widened to 26 lanes ($2.8B)", result: "+55% PM", note: "2011–14 surge", bad: true },
                { city: "SEOUL", move: "Tore down 5.8 km highway", result: "-9% CARS", note: "+15.1% bus", bad: false },
                { city: "SINGAPORE", move: "ALS → COE → RFID ERP", result: "-45% CBD", note: "45–65 km/h", bad: false },
                { city: "STOCKHOLM", move: "2006 trial → 2007 law", result: "-50% PM", note: "> 70% support", bad: false },
                { city: "NEW YORK", move: "$9 Manhattan peak toll", result: "+51% AM", note: "Holland Tunnel", bad: false },
              ].map((item) => (
                <div
                  key={item.city}
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${item.bad ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    borderTop: `10px solid ${item.bad ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    padding: "22px 20px",
                    minHeight: 420,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "8px 8px 0 rgba(17,17,17,0.12)",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: item.bad ? NBE_COLORS.red : NBE_COLORS.muted, letterSpacing: 1.2 }}>
                      {item.city}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: item.bad ? NBE_COLORS.red : NBE_COLORS.ink, lineHeight: 0.98, marginTop: 14 }}>
                      {item.result}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 14 }}>
                      {item.move}
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: item.bad ? NBE_COLORS.red : NBE_COLORS.ink, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 10 }}>
                    {item.note}
                  </div>
                </div>
              ))}
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_sedan_cutout.png"
              items={[
                { label: "CONCRETE ONLY", value: "HOUSTON +55% PM DELAY", accent: true },
                { label: "REMOVAL + TRANSIT", value: "SEOUL -9% CARS" },
                { label: "CONGESTION PRICING", value: "3 CONTINENTS SPED UP", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_BROLL_DUR + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={43705}>
              <SafeKicker label="THE DEADWEIGHT BILL · TIME NOBODY CAN SPEND OR REINVEST" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/nbe/queue_dispenser_cutout.png"
                callouts={[
                  {
                    label: "SCARCE RUSH-HOUR LANE (FIXED)",
                    fromX: 450,
                    fromY: 260,
                    toX: 740,
                    toY: 380,
                    noteX: 112,
                    noteY: 224,
                    startFrame: -10,
                  },
                  {
                    label: "UNRECOVERABLE WAIT LOSS!",
                    fromX: 1190,
                    fromY: 278,
                    toX: 980,
                    toY: 465,
                    noteX: 1190,
                    noteY: 244,
                    noteColor: NBE_SURFACES.ink.accentText,
                    arrowColor: NBE_SURFACES.ink.accentText,
                    startFrame: 8,
                  },
                ]}
                x={88}
                y={162}
                width={1744}
                height={572}
                cutoutWidth={370}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/steel_watch_cutout.png"
                items={[
                  { label: "FREE ROADS", value: "NEVER ACTUALLY FREE" },
                  { label: "HIDDEN FEE", value: "PAID IN BRAKE-LIGHT HOURS", accent: true },
                  { label: "REINVESTMENT", value: "$0 LEFT FOR TRANSIT", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + B1_BROLL_DUR + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={43706}>
            <SafeKicker label="WHY POURING CONCRETE MISSES THE ENGINE · DRIVERS AREN'T WATER" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                backgroundColor: NBE_COLORS.receipt,
                border: `3.5px solid ${NBE_COLORS.ink}`,
                borderTop: `10px solid ${NBE_COLORS.red}`,
                padding: "38px 46px",
                boxShadow: "12px 12px 0 rgba(17,17,17,0.14)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.6 }}>
                THE PLUMBING FALLACY IN TRANSPORT PLANNING
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 50, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12, marginTop: 14 }}>
                Widening highways treats commuters like passive liquid inside wider pipes — in reality, every driver is a strategic agent.
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/red_sedan_cutout.png"
              tag="STRATEGIC AGENTS RESPOND TO SPEED & PRICE"
              caption="Two separate economic forces — Braess's Paradox on fixed grids and Duranton-Turner elasticity in growing metros — defeat free concrete."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ep43_highway_barricade_cutout.png"
              items={[
                { label: "PIPE METAPHOR", value: "PASSIVE LIQUID (FALSE)" },
                { label: "ECONOMIC REALITY", value: "STRATEGIC DRIVERS", accent: true },
                { label: "TWO FORCES", value: "BRAESS + 1:1 ELASTICITY →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_two_forces_recap (593..1150, 557f) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={B2_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch04_seoul_aerial.mp4"
          mode="fullbleed"
          kicker="TWO ECONOMIC LAWS · FIXED GRIDS VS. GROWING METROS"
          badgeText="STRATEGIC DRIVERS"
          badgeSub="Drivers react to every lane you add — either rerouting into Braess traps or summoning fresh miles 1:1."
          playbackRate={0.86}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/ep43_highway_barricade_cutout.png"
            label="TWO COMPOUNDING LAWS"
            sublabel="Fixed-grid + elastic demand!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={146}
            seed={43707}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_BROLL_DUR + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={43708}>
              <SafeKicker label="THE TWO-FORCE AUDIT · NEVER CONFUSE REROUTING WITH NEW DEMAND" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="FORCE 01 · BRAESS'S PARADOX (FIXED POOL)"
                leftValue={80}
                leftSuffix=" MIN"
                leftSub="Up from 65 min (+23.1%) with ZERO new cars — selfish shortcut routing jams shared necks."
                unitCount={60}
                unitShape="box"
                rightEyebrow="FORCE 02 · DURANTON & TURNER (2011 AER)"
                rightStat="1.03× VKT"
                rightSub="Across 228 US metros, adding lanes induces ~1:1 fresh driving from households, freight & migration."
                rightCutoutSrc="media/nbe/red_sedan_cutout.png"
                startFrame={-12}
                slamFrame={8}
                x={88}
                y={172}
                width={1744}
                height={560}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/brass_gauge_cutout.png"
                items={[
                  { label: "FIXED POOL (BRAESS '68)", value: "65M → 80M (0 NEW CARS)" },
                  { label: "ELASTIC POOL (AER '11)", value: "1.03 VKT ELASTICITY", accent: true },
                  { label: "COMBINED VERDICT", value: "UNPRICED CONCRETE FAILS", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + B2_BROLL_DUR + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={43709}>
            <SafeKicker label="BENCHMARKING THE PENALTY · THEORY TO NATIONAL HIGHWAY DATA" tone="red" />
            <EditorialBarChart
              title="FROM CHALKBOARD PROOF TO *144% NATIONAL DELAY SURGE*"
              subtitle="Braess Board (+23.1%) · Roughgarden-Tardos '02 Linear Bound (+33.3% / 4/3) · Top 100 US Metros Delay (+144%, FHWA/TTI)"
              rows={[
                { label: "Braess 4,000-Car Board (0 New Cars)", value: 23.1, displayValue: "+23.1%", note: "PoA 80/65 = 1.23x" },
                { label: "Roughgarden-Tardos Linear Ceiling", value: 33.3, displayValue: "+33.3%", note: "Max linear 4/3 bound" },
                { label: "Top 100 US Metros Delay (+42% Lanes)", value: 144, displayValue: "+144%", isRed: true, note: "Outpaced +32% pop" },
              ]}
              maxValue={160}
              surface="ink"
              x={88}
              y={178}
              width={1744}
              height={552}
              startFrame={-14}
              seed={43709}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ep43_traffic_signal_cutout.png"
              items={[
                { label: "BRAESS BOARD", value: "+15 MIN (+23.1%)" },
                { label: "LINEAR CEILING", value: "4/3 (+33.3% MAX)" },
                { label: "US METRO DELAY", value: "+144% DESPITE +42% LANES", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_BROLL_DUR + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={43710}>
            <SafeKicker label="THE BACKFILL RATIO · WHY UNPRICED LANES FILL 1 FOR 1" tone="red" />
            <MarkerSplitBar
              title="DURANTON &amp; TURNER (2011): *~1:1* LANE-TO-DRIVING BACKFILL"
              subtitle="Across 228 US metro areas (1983–2003), IV interstate VKT elasticity sits at ~1.03 — pouring concrete invites equivalent traffic"
              segments={[
                { label: "New Driving Absorbing Added Interstate Capacity (~1.03)", value: 96, displayValue: "~1:1 FILL", isRed: true },
                { label: "Lasting Unpriced Relief", value: 4, displayValue: "~0%" },
              ]}
              surface="cream"
              x={88}
              y={184}
              width={1744}
              height={340}
              startFrame={-12}
              seed={43710}
            />
            <CutoutSpecimenStrip
              src="media/nbe/red_sedan_cutout.png"
              tag="HOUSEHOLDS (9–39%) · FREIGHT (19–29%) · MIGRATION (~10%)"
              caption="Even expanding buses alone didn't clear unpriced highways — waiting drivers promptly backfilled freed-up lanes."
              left={88}
              bottom={246}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/brass_gauge_cutout.png"
              items={[
                { label: "STUDY SCOPE", value: "228 US MSAs (1983–2003)" },
                { label: "IV ELASTICITY", value: "~1.03 (1:1 BACKFILL)", accent: true },
                { label: "IMPLICATION", value: "MUST PAIR WITH PRICING OR CUTS", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_BROLL_DUR + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={43711}>
            <SafeKicker label="THE STRATEGIC AGENT RULE · DESIGN INCENTIVES, NOT JUST SLABS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 200,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 36,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "10px solid #FAFAF7",
                  padding: "30px 36px",
                  minHeight: 380,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.74)" }}>
                    FIXED NETWORK (BRAESS 1968)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 12 }}>
                    SELFISH REROUTING
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.35, marginTop: 14 }}>
                    Even with zero new vehicles, an unpriced shortcut pulls every driver onto shared bottlenecks until everyone slows down.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  65 MIN → 80 MIN · 0 NEW CARS
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "30px 36px",
                  minHeight: 380,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    GROWING METRO (DURANTON &amp; TURNER 2011)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.98, marginTop: 12 }}>
                    1:1 INDUCED MILES
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.35, marginTop: 14 }}>
                    Unpriced extra lanes invite longer trips, commercial freight shifts, and suburban sprawl until congestion snaps back.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  INTERSTATE VKT ELASTICITY ~1.03
                </div>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ep43_highway_barricade_cutout.png"
              items={[
                { label: "FIXED GRID", value: "SELFISH SHORTCUT TRAP" },
                { label: "GROWING METRO", value: "1:1 INDUCED DEMAND", accent: true },
                { label: "WHAT WORKS", value: "CAPACITY SWAP + PEAK PRICING →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_system_shift (1150..1690, 540f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch07_smooth_expressway.mp4"
          mode="fullbleed"
          kicker="WHY MODEST PRICING WORKS · NUDGING THE FLEXIBLE MARGIN"
          badgeText="SPACE CLEARED"
          badgeSub="Pricing doesn't erase driving — it nudges the flexible slice off-peak so urgent trips actually move."
          playbackRate={0.85}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="PROVEN CORRIDOR RELIEF"
            unitLabel="3 CONTINENTS"
            bars={[
              { label: "Seoul Downtown Cars", value: 9, displayValue: "-9%" },
              { label: "Stockholm Cordon", value: 22, displayValue: "-22%" },
              { label: "NYC Holland Tunnel AM", value: 51, displayValue: "+51% Speed", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={-6}
            durationFrames={178}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={43712}>
              <SafeKicker label="THE MARGINAL NUDGE · PRICING DOESN'T ERASE DRIVING" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 196,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 28,
                }}
              >
                {[
                  { tag: "FLEXIBLE SLICE 01", head: "SHIFT TIME", body: "Discretionary errands and off-peak deliveries move 30 minutes earlier or later for lower tolls." },
                  { tag: "FLEXIBLE SLICE 02", head: "SHARE RIDES", body: "Carpooling splits the fixed gantry fee across multiple passengers at once." },
                  { tag: "FLEXIBLE SLICE 03", head: "RIDE TRANSIT", body: "Seoul (+15.1% bus / +13.7% subway) and NYC (+9% subway) absorb peak commuters cleanly." },
                ].map((c, idx) => (
                  <div
                    key={c.tag}
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `3px solid ${idx === 2 ? NBE_COLORS.red : NBE_COLORS.ink}`,
                      borderTop: `10px solid ${idx === 2 ? NBE_COLORS.red : NBE_COLORS.ink}`,
                      padding: "28px 30px",
                      minHeight: 378,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "10px 10px 0 rgba(17,17,17,0.12)",
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.4 }}>
                        {c.tag}
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 12 }}>
                        {c.head}
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.35, marginTop: 14 }}>
                        {c.body}
                      </div>
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 10 }}>
                      ONLY ~11–22% NEED TO SHIFT
                    </div>
                  </div>
                ))}
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/tollgate_booth_cutout.png"
                items={[
                  { label: "SEOUL MODE SHIFT", value: "+15.1% BUS / +13.7% SUBWAY" },
                  { label: "NYC MODE SHIFT", value: "+9% SUBWAY ENTRIES" },
                  { label: "PAYOFF FOR DRIVERS", value: "OPEN LANES FOR URGENT TRIPS", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={43713}>
            <SafeKicker label="WHO WINS ON CLEAR LANES · TRUCKS, AMBULANCES & URGENT COMMUTES" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 184,
                display: "flex",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard
                tag="URGENT ROAD USERS"
                sub="NYC freight & emergency relief"
                accent="red"
                startFrame={-12}
                width={480}
              >
                <RedPenWrap mode="circle" startFrame={-6} padX={18} padY={10} color={NBE_SURFACES.ink.accentText}>
                  OPEN LANE
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  flex: 1,
                  backgroundColor: "#181B22",
                  border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "30px 38px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  HIGH-VALUE TRIPS FINALLY MOVE
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 42, fontWeight: 800, color: "#FAFAF7", lineHeight: 1.14, marginTop: 10 }}>
                  Clearing just 11% to 22% of flexible rush-hour trips unlocks reliable lanes for delivery trucks, ambulances, and drivers who genuinely need the road.
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: "rgba(250,250,247,0.78)", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12, marginTop: 12 }}>
                  NYC YEAR-1: TRUCK SPEEDS +5.6% · CRASHES -7% · INJURIES -8%
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/ep43_traffic_signal_cutout.png"
              tag="RELIABLE CORRIDORS · FREIGHT, EMERGENCY & URGENT TRIPS"
              caption="Pricing clears just the flexible margin so essential vehicles roll steadily instead of burning hours in shockwave queues."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_sedan_cutout.png"
              items={[
                { label: "TRUCK SPEEDS (NYC)", value: "+5.6% FASTER DELIVERIES" },
                { label: "SAFETY IMPACT", value: "CRASHES -7% · INJURIES -8%", accent: true },
                { label: "AIR QUALITY", value: "-22% FINE PM2.5 (CORNELL)", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={43714}>
            <SafeKicker label="THE DOUBLE DIVIDEND · CLEAR PAVEMENT PLUS SELF-FUNDED TRANSIT" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 174,
                backgroundColor: NBE_COLORS.receipt,
                border: `3.5px solid ${NBE_COLORS.ink}`,
                borderTop: `10px solid ${NBE_COLORS.red}`,
                padding: "26px 38px",
                boxShadow: "10px 10px 0 rgba(17,17,17,0.12)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.6 }}>
                UNLIKE DEADWEIGHT GRIDLOCK, REVENUE STAYS INSIDE THE CITY
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12, marginTop: 8 }}>
                Every dollar collected at the gantry modernizes subways and buses — giving commuters a faster escape from traffic altogether.
              </div>
            </div>

            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 416,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderLeft: `10px solid ${NBE_COLORS.ink}`,
                  padding: "24px 32px",
                  boxShadow: "8px 8px 0 rgba(17,17,17,0.1)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.4 }}>
                  STOCKHOLM REINVESTMENT · ELIASSON (2009)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 8 }}>
                  SEK 650M / YR
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.3, marginTop: 10 }}>
                  Full infrastructure payback in 4 years while funding +7% bus expansion and sustained &gt; 70% public support.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderLeft: `10px solid ${NBE_COLORS.red}`,
                  padding: "24px 32px",
                  boxShadow: "8px 8px 0 rgba(215,38,30,0.12)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.4 }}>
                  MANHATTAN CAPITAL LOCKBOX · MTA (JAN 2026)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 0.98, marginTop: 8 }}>
                  &gt; $550M → $15B
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.3, marginTop: 10 }}>
                  Year-1 net toll revenue backs $15 billion in modern subway signaling, accessible stations, and electric bus fleets.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/tollgate_booth_cutout.png"
              tag="SELF-FUNDING TRANSIT DIVIDEND · ZERO DEADWEIGHT WASTE"
              caption="Unlike lost brake-light hours that vanish forever, marginal peak fees directly expand high-capacity transit alternatives."
              left={88}
              bottom={246}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_watch_cutout.png"
              items={[
                { label: "DEADWEIGHT JAM", value: "$0 REINVESTED" },
                { label: "NYC CAPITAL LOCKBOX", value: "$15B TRANSIT UPGRADES", accent: true },
                { label: "SELF-FUNDING LOOP", value: "SEE THE CIRCUIT →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_reinvestment_loop (1690..1918, 228f) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={B4_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch04_transit_hub.mp4"
          mode="fullbleed"
          kicker="SELF-FUNDING TRANSIT LOOP · TOLL REVENUE STAYS IN THE CITY"
          badgeText="$15B TRANSIT"
          badgeSub="Unlike lost brake-light hours, peak toll revenue modernizes subways and buses for a faster escape."
          playbackRate={0.86}
          brightness={1.06}
        >
          {/* Centered/bottom overlay placement per Wave 2 1080p crop screening note on transit_hub */}
          <BrollFloatingStatChartNBE
            title="REINVESTED TOLL REVENUE"
            unitLabel="OFFICIAL AUDITS"
            bars={[
              { label: "NYC Year-1 Net Rev", value: 550, displayValue: "> $550M", isRed: true },
              { label: "Capital Unlocked", value: 1500, displayValue: "$15B Bonded" },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={-6}
            durationFrames={118}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_BROLL_DUR} durationInFrames={B4_FLOW_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={43715}>
              <SafeKicker label="THE VIRTUOUS TRANSIT LOOP · PRICING PAYS FOR THE ALTERNATIVE" tone="red" />
              <MarkerFlowDiagram
                title="HOW PEAK TOLLS BUILD A *FASTER ESCAPE* FROM TRAFFIC"
                subtitle="Every dollar collected replaces unrecoverable wait-time loss with dedicated transit modernization"
                layout="horizontal"
                nodes={[
                  { id: "fee", label: "1. PEAK TOLL", sub: "$9 / Dynamic", isRed: true },
                  { id: "clear", label: "2. CLEAR ROAD", sub: "+51% Speeds" },
                  { id: "cap", label: "3. TRANSIT FUND", sub: "$15B Capital", isRed: true },
                  { id: "escape", label: "4. FAST ESCAPE", sub: "+9% Subway" },
                ]}
                edges={[
                  { from: "fee", to: "clear", label: "NUDGE 11–22%", isRed: true },
                  { from: "clear", to: "cap", label: "> $550M / YR" },
                  { from: "cap", to: "escape", label: "BETTER RAIL", isRed: true },
                  { from: "escape", to: "fee", label: "LESS CAR NEED" },
                ]}
                surface="cream"
                x={88}
                y={168}
                width={1744}
                height={545}
                startFrame={-12}
                seed={43715}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/tollgate_booth_cutout.png"
                items={[
                  { label: "DEADWEIGHT QUEUE", value: "VALUE DESTROYED" },
                  { label: "TOLL LOCKBOX", value: "> $550M / YR RETAINED", accent: true },
                  { label: "COMMUTER PAYOFF", value: "FASTER ROADS + BETTER TRANSIT", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 5: b05_end_screen_bridge (1918..2677, 759f) ==================== */}
      <Sequence from={B5.startFrame} durationInFrames={B5_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch04_seoul_river_park.mp4"
          mode="fullbleed"
          kicker="THE UNIVERSAL ECONOMIC PATTERN · HIDING MARGINAL COST"
          badgeText="ONE MORE LOOPHOLE"
          badgeSub="Free highways aren't the only public system where hiding the true marginal price invites users to overwhelm it."
          playbackRate={0.85}
          brightness={1.02}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/coin_box_cutout.png"
            label="NEXT SPLIT-BUDGET AUDIT"
            sublabel="Free shipping on $1 coins!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={178}
            seed={43716}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B5.startFrame + B5_BROLL_DUR} durationInFrames={B5_SEAM_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={43717}>
              <SafeKicker label="THE SPLIT-BUDGET SEAM · SEPARATING REVENUE FROM TRANSACTION COST" tone="red" />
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
                    borderTop: "10px solid #FAFAF7",
                    padding: "30px 36px",
                    minHeight: 378,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.74)" }}>
                      CASE 01 · UNPRICED PEAK FREEWAYS
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 12 }}>
                      $0 LANE PRICE
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.35, marginTop: 14 }}>
                      Hide the congestion cost of peak asphalt, and rational commuters fill 26 lanes until traffic jams ration the road.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                    HIDDEN COST → GRIDLOCK
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                    borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "30px 36px",
                    minHeight: 378,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                      CASE 02 · FREE-SHIPPING $1 COINS
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.98, marginTop: 12 }}>
                      $0 COIN POSTAGE
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.35, marginTop: 14 }}>
                      Separate who collects coin revenue from who pays the card swipe &amp; shipping cost — and buyers harvest free flights until vaults overflow.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                    HIDDEN COST → 1.4B IDLE COINS
                  </div>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/coin_box_cutout.png"
                items={[
                  { label: "SAME ECONOMIC RULE", value: "HIDDEN MARGINAL PRICE" },
                  { label: "RATIONAL RESPONSE", value: "USERS HARVEST THE GAP", accent: true },
                  { label: "NEXT AUDIT", value: "HOW $1 COINS PAID FOR FREE FLIGHTS →", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B5.startFrame + B5_BROLL_DUR + B5_SEAM_DUR} durationInFrames={B5_COINS_DUR}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={43718}>
            <SafeKicker label="WATCH NEXT · EP42 AUDIT — HOW $1 COINS PAID FOR FREE FLIGHTS" tone="red" />

            {/* Left Column: Crisp Split-Budget Mint Loophole Teaser + Coin Box Specimen (zero blank void!) */}
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 184,
                width: 820,
                height: 496,
                backgroundColor: NBE_COLORS.receipt,
                border: `3px solid ${NBE_COLORS.ink}`,
                borderTop: `10px solid ${NBE_COLORS.red}`,
                padding: "28px 34px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "10px 10px 0px rgba(17,17,17,0.14)",
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 20 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.6, color: NBE_COLORS.red }}>
                    WATCH NEXT · EP42 · SPLIT-BUDGET LOOPHOLE
                  </div>
                  <div style={{ marginTop: 10 }}>
                    <EditorialHeadlineReveal
                      text="How $1 Coins Paid for *Free Flights*"
                      fontSize={44}
                      fontWeight={900}
                      lineHeight={1.08}
                      color={NBE_COLORS.ink}
                      italicColor={NBE_COLORS.red}
                      startFrame={-14}
                    />
                  </div>
                </div>
                <Img
                  src={staticFile("media/nbe/coin_box_cutout.png")}
                  style={{ width: 176, height: 152, objectFit: "contain", flexShrink: 0 }}
                />
              </div>

              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.35 }}>
                Just like unpriced peak lanes hide congestion costs, the U.S. Mint&apos;s free-shipping offer on $1 coins hid 1.9% card swipe fees inside Treasury&apos;s General Fund — letting 32,150 travelers cycle $284M for miles until vaults hit 1.4B idle coins.
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 14,
                  borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`,
                  paddingTop: 14,
                }}
              >
                <div style={{ backgroundColor: "#F3F1EA", border: `1.5px solid ${NBE_COLORS.ink}`, padding: "8px 12px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted }}>STEP 01 · FREE SHIPPING AT PAR</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 24, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 2 }}>$1,000 CARD → +$20 MILES</div>
                </div>
                <div style={{ backgroundColor: "#FDECEB", border: `1.5px solid ${NBE_COLORS.red}`, padding: "8px 12px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.red }}>STEP 02 · DEPOSIT &amp; REPEAT</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 24, fontWeight: 800, color: NBE_COLORS.red, marginTop: 2 }}>1.4B IDLE COINS IN FED VAULTS</div>
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/dollar_coin_cutout.png"
              tag="FREE ASPHALT → FREE-SHIPPING $1 COINS · SAME SPLIT-INCENTIVE RULE"
              caption="Separate who collects revenue from who pays the transaction cost, and smart users harvest the gap until vaults overflow."
              left={88}
              bottom={242}
              width={820}
            />

            {/* Right Column: Crisp Dashed Editorial WATCH NEXT • EP42 YouTube End-Screen Target Frame */}
            <div
              style={{
                position: "absolute",
                right: 88,
                top: 184,
                width: 840,
                height: 654,
                backgroundColor: "#EFECE3",
                border: `3px dashed ${NBE_COLORS.red}`,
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
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: 1.8,
                    color: NBE_COLORS.paper,
                    backgroundColor: NBE_COLORS.red,
                    padding: "5px 12px",
                  }}
                >
                  WATCH NEXT • EP42
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: 1.3,
                    color: NBE_COLORS.ink,
                  }}
                >
                  16:9 END-SCREEN SLOT
                </span>
              </div>

              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: 432,
                  border: `2.5px dashed ${NBE_COLORS.ink}`,
                  backgroundColor: "rgba(17,17,17,0.04)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                }}
              >
                <div style={{ position: "absolute", top: -3, left: -3, width: 26, height: 26, borderTop: `5px solid ${NBE_COLORS.red}`, borderLeft: `5px solid ${NBE_COLORS.red}` }} />
                <div style={{ position: "absolute", top: -3, right: -3, width: 26, height: 26, borderTop: `5px solid ${NBE_COLORS.red}`, borderRight: `5px solid ${NBE_COLORS.red}` }} />
                <div style={{ position: "absolute", bottom: -3, left: -3, width: 26, height: 26, borderBottom: `5px solid ${NBE_COLORS.red}`, borderLeft: `5px solid ${NBE_COLORS.red}` }} />
                <div style={{ position: "absolute", bottom: -3, right: -3, width: 26, height: 26, borderBottom: `5px solid ${NBE_COLORS.red}`, borderRight: `5px solid ${NBE_COLORS.red}` }} />
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                  UP NEXT · CLICK TO CONTINUE →
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 900, color: NBE_COLORS.ink, textAlign: "center", padding: "0 24px" }}>
                  HOW $1 COINS PAID FOR FREE FLIGHTS
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  color: NBE_COLORS.muted,
                  letterSpacing: 1.1,
                }}
              >
                <span>WILD MONEY &amp; HISTORY</span>
                <span>$284M DIRECT SHIP AUDIT</span>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/coin_box_cutout.png"
              items={[
                { label: "DIRECT SHIP LOOP", value: "$284M CYCLED AT PAR" },
                { label: "BUYER REWARD", value: "THOUSANDS OF FREE FLIGHTS", accent: true },
                { label: "WATCH NEXT • EP42", value: "1.4 BILLION IDLE COINS →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + B5_BROLL_DUR + B5_SEAM_DUR + B5_COINS_DUR} durationInFrames={B5_BRIDGE_A_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={43719}>
              <SafeKicker label="NEXT FORENSIC AUDIT · THE SPLIT-BUDGET MINT LOOPHOLE" tone="ink" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 184,
                  display: "flex",
                  alignItems: "stretch",
                  gap: 36,
                }}
              >
                <HeroMetricCard
                  tag="NEXT BREAKDOWN"
                  sub="EP42 · U.S. Mint Direct Ship"
                  accent="light"
                  startFrame={-12}
                  width={500}
                >
                  <RedPenWrap mode="circle" startFrame={-6} padX={18} padY={10}>
                    $1 COINS
                  </RedPenWrap>
                </HeroMetricCard>

                <div
                  style={{
                    flex: 1,
                    backgroundColor: NBE_COLORS.receipt,
                    border: `4px solid ${NBE_COLORS.ink}`,
                    borderTop: `12px solid ${NBE_COLORS.ink}`,
                    padding: "30px 38px",
                    boxShadow: "12px 12px 0 rgba(17,17,17,0.24)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.6 }}>
                    WILD MONEY &amp; HISTORY · TRACK 2 AUDIT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12, marginTop: 10 }}>
                    How a free-shipping offer on government $1 coins paid for thousands of free airline tickets — and flooded Federal Reserve vaults.
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 12, marginTop: 12 }}>
                    UNPACKING THE SPLIT-BUDGET LOOPHOLE NEXT →
                  </div>
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/nbe/dollar_coin_cutout.png"
                tag="THE U.S. MINT DIRECT SHIP LOOP · $284M CYCLED AT PAR"
                caption="When one ledger books coin revenue and another absorbs 1.9% card swipe fees, travelers fly free until vaults fill up."
                left={88}
                bottom={246}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/coin_box_cutout.png"
                items={[
                  { label: "DIRECT SHIP VOLUME", value: "$284M (32,150 BUYERS)" },
                  { label: "TREASURY CARD FEE", value: "1.9% FED AVG SUBSIDY", accent: true },
                  { label: "NEXT EPISODE", value: "HOW $1 COINS PAID FOR FREE FLIGHTS →", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Final Clean Crimson End-Screen Bridge (YouTube 16:9 End-Card target frame for EP42) */}
      <Sequence
        from={B5.startFrame + B5_BROLL_DUR + B5_SEAM_DUR + B5_COINS_DUR + B5_BRIDGE_A_DUR}
        durationInFrames={B5_ENDSCREEN_DUR}
      >
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={43720}>
            <SafeKicker label="NEXT FORENSIC AUDIT · HOW $1 COINS PAID FOR FREE FLIGHTS" tone="ink" />

            {/* Left Column: Crisp Curiosity Teaser Card */}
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
                  NEXT CASE FILE · SPLIT-BUDGET ARBITRAGE
                </div>
                <div style={{ marginTop: 14 }}>
                  <EditorialHeadlineReveal
                    text="How $1 Coins Paid for *Free Flights*"
                    fontSize={46}
                    fontWeight={900}
                    lineHeight={1.08}
                    color={NBE_COLORS.ink}
                    italicColor={NBE_COLORS.red}
                    startFrame={-14}
                  />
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
                  When the U.S. Mint offered $0 shipping on $1 coins payable by credit card, 32,150 travelers harvested millions in miles until Fed vaults overflowed.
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
                  UNPACK THE MINT LOOPHOLE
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
                  CONTINUE →
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/coin_box_cutout.png"
              tag="FREE ASPHALT → FREE-SHIPPING $1 COINS"
              caption="Separate who collects revenue from who pays transaction costs — and rational users will harvest the gap every time."
              left={88}
              bottom={242}
              width={820}
            />

            {/* Right Column: Clean Empty 16:9 Registration Frame for YouTube End-Screen Video Card */}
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
                  UP NEXT · HOW $1 COINS PAID FOR FREE FLIGHTS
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
                <span>WILD MONEY &amp; HISTORY</span>
                <span>SPLIT-BUDGET LOOPHOLE</span>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/dollar_coin_cutout.png"
              items={[
                { label: "EP43 TAKEAWAY", value: "PRICE THE PEAK BOTTLENECK" },
                { label: "NEXT RULE", value: "SPLIT BUDGETS BREED ARBITRAGE", accent: true },
                { label: "UP NEXT", value: "HOW $1 COINS PAID FOR FREE FLIGHTS →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
