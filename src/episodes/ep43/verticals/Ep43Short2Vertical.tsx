import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import {
  CutoutSpecimenStrip,
  SourceBadge,
  VerticalEvidenceStrip,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { InterchangeBottleneckDiorama } from "../components/InterchangeBottleneckDiorama";
import { buildVerticalBlooms, buildVerticalSfx, getEp43Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp43Vertical("short2");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..96 (96f)
const B2 = getVBeat(CLIP, "b02_nyc_receipt"); // 96..339 (243f)
const B3 = getVBeat(CLIP, "b03_global_proof"); // 339..835 (496f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 835..1057 (222f)

// Beat 1 (96f): Hook — "Why would paying $9 save you time in Manhattan?"
const B1_S0_DUR = B1.durationFrames; // 96f: 0..96 (ep43_ch06_nyc_manhattan_bridge + tollgate_booth_cutout)

// Beat 2 (243f): NYC Receipt — MTA Year-1: entries -11% (27M cars), Holland Tunnel +51% AM faster
const B2_S0_DUR = 82; // 96..178 (ep43_ch03_urban_ramps + MTA Year-1 floating stat chart)
const B2_S1_DUR = 100; // 178..278 (cream VerticalForensicSlab -11% cars / +51% Holland Tunnel)
const B2_S2_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR; // 61f: 278..339 (ink SplitFlapCounterNBE + tollgate_booth_cutout)

// Beat 3 (496f): Global Proof — Vickrey 3D (<=180f) + Stockholm (-22% / -50% PM) + Seoul (Cheonggyecheon + BRT/subway)
const B3_S0_DUR = 122; // 339..461 (cream Bright Studio 3D InterchangeBottleneckDiorama mode="vickrey_toll" zoomScale=0.82 <= 180f)
const B3_S1_DUR = 92; // 461..553 (ep43_ch06_stockholm_bridges + -22% / -33% / -50% floating stat chart)
const B3_S2_DUR = 78; // 553..631 (ink MarkerSplitBar Stockholm voter flip 55% opposed -> > 70% support)
const B3_S3_DUR = 108; // 631..739 (ep43_ch04_seoul_river_park + ep43_highway_barricade_cutout)
const B3_S4_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR - B3_S2_DUR - B3_S3_DUR; // 96f: 739..835 (cream EditorialBarChart Seoul +15.1% / +13.7% / -9%)

// Beat 4 (222f): Loop Turn — Price busy bridges or swap concrete for fast transit -> seamless loop (0 promo)
const B4_S0_DUR = 110; // 835..945 (ep43_ch07_smooth_expressway + 3-city drop floating stat chart)
const B4_S1_DUR = B4.durationFrames - B4_S0_DUR; // 112f: 945..1057 (crimson settled 3-city loop payoff slab)

/**
 * Strictly disjoint Short 2 B-roll pool (5 unique clips, 1 mount each, zero overlap with Short 1):
 * B1_S0(96, ch06_nyc_manhattan_bridge) + B2_S0(82, ch03_urban_ramps) + B3_S1(92, ch06_stockholm_bridges)
 * + B3_S3(108, ch04_seoul_river_park) + B4_S0(110, ch07_smooth_expressway)
 * = 488f (46.2% of 1057f).
 */
export const brollDurationFrames = 488;

/** Aligns VerticalEvidenceStrip cleanly inside SAFE_9X16 (x: 72..888) below VerticalProgressBar (top: 298). */
const SafeEvidenceStrip: React.FC<{ badge: string; sourceRight: string }> = ({ badge, sourceRight }) => (
  <div
    style={{
      position: "absolute",
      left: 12,
      top: 0,
      width: SAFE_9X16.width + 120,
      height: 380,
      pointerEvents: "none",
      zIndex: 34,
    }}
  >
    <VerticalEvidenceStrip badge={badge} sourceRight={sourceRight} top={298} />
  </div>
);

export const Ep43Short2Vertical: React.FC = () => {
  const b2S1Start = B2.startFrame + B2_S0_DUR;
  const b2S2Start = b2S1Start + B2_S1_DUR;

  const b3S1Start = B3.startFrame + B3_S0_DUR;
  const b3S2Start = b3S1Start + B3_S1_DUR;
  const b3S3Start = b3S2Start + B3_S2_DUR;
  const b3S4Start = b3S3Start + B3_S3_DUR;

  const b4S1Start = B4.startFrame + B4_S0_DUR;

  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: b2S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 18 },
    { frame: b2S2Start + 6, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b3S1Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: b3S2Start + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b3S3Start + 2, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 18 },
    { frame: b3S4Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 16 },
    { frame: b4S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 317, endFrame: 333, fadeFrames: 4 },
          { startFrame: 810, endFrame: 825, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..96) — Bright daylight NYC Manhattan Bridge hook */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep43/broll/ep43_ch06_nyc_manhattan_bridge.mp4"
          kicker="NYC CONGESTION RELIEF ZONE · 2025"
          headline="$9 FEE · FASTER"
          markerSub="How a $9 toll cut Manhattan gridlock."
          startFrom={12}
          objectPosition="50% 45%"
          durationFrames={B1_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/tollgate_booth_cutout.png"
            label="$9 PEAK E-ZPASS"
            sublabel="27M fewer cars in Year 1!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B1_S0_DUR + 24}
            seed={437}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 2: b02_nyc_receipt (96..339) — MTA Year-1 audit + VerticalForensicSlab + Holland Tunnel speeds */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep43/broll/ep43_ch03_urban_ramps.mp4"
          kicker="MTA YEAR-1 AUDIT · JAN 2025–2026"
          headline="-11% ENTRIES"
          markerSub="27 million fewer cars below 60th St."
          startFrom={0}
          objectPosition="50% 45%"
          durationFrames={B2_S0_DUR}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="NYC CONGESTION RELIEF"
            unitLabel="MTA YEAR 1"
            bars={[
              { label: "Manhattan Entries", value: 11, displayValue: "-11% (27M)" },
              { label: "Holland Tunnel AM", value: 51, displayValue: "+51% FASTER", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-28}
            durationFrames={B2_S0_DUR + 56}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S1Start} durationInFrames={B2_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-14}
            surface="cream"
            eyebrow="MTA YEAR-1 OFFICIAL AUDIT"
            title="-11% · +51% AM"
            sub="Holland Tunnel sped up 51% during morning rush"
            sourceRight="MTA · JAN 5, 2026"
            rows={[
              { label: "Peak Auto Toll (< 60th St)", value: "$9 E-ZPASS" },
              { label: "Year-1 Traffic Entries", value: "-11% (27M CARS)", accent: true },
              { label: "Holland Tunnel AM Speed", value: "+51% FASTER", accent: true },
            ]}
            footer="MTA 1ST ANNIVERSARY AUDIT (JAN 5, 2026) · PM2.5 -22% (CORNELL)"
            bottomCallout={{
              label: "PAID CASH INSTEAD OF QUEUES",
              note: "Net revenue > $550M unlocks $15B in MTA transit upgrades",
              metric: "+51% AM",
            }}
          >
            <SafeEvidenceStrip badge="NYC YEAR-1 CONGESTION AUDIT" sourceRight="MTA · JAN 5, 2026" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b2S2Start} durationInFrames={B2_S2_DUR}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="MANHATTAN RUSH-HOUR SPEEDS" sourceRight="MTA YEAR-1 AUDIT" />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 38,
              top: 394,
              display: "flex",
              flexDirection: "column",
              gap: 34,
            }}
          >
            <SplitFlapCounterNBE
              label="ENTRIES BELOW 60TH ST (YEAR 1)"
              fromValue="UNPRICED JAM"
              toValue="-11% (-27M CARS)"
              flipFrame={4}
              flipDuration={10}
              tone="ink"
              width={740}
              fontSize={52}
            />
            <SplitFlapCounterNBE
              label="HOLLAND TUNNEL AM CROSSINGS"
              fromValue="PEAK GRIDLOCK"
              toValue="+51% FASTER AM"
              flipFrame={12}
              flipDuration={10}
              tone="red"
              width={740}
              fontSize={54}
            />
          </div>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 856,
              width: SAFE_9X16.width - 16,
              backgroundColor: "#14161C",
              border: "2.5px solid rgba(250,250,247,0.3)",
              borderLeft: `8px solid ${NBE_SURFACES.ink.accentText}`,
              padding: "16px 22px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: 1.4,
                color: NBE_SURFACES.ink.accentText,
              }}
            >
              MTA YEAR-1 CROSSINGS · JAN 5, 2026
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.body,
                fontSize: 20,
                fontWeight: 600,
                color: "#FAFAF7",
                marginTop: 8,
                lineHeight: 1.3,
              }}
            >
              Morning inbound crossings ran +23% faster overall — led by Holland (+51%), Queensboro (+29.3%), and Lincoln (+24.7%).
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/tollgate_booth_cutout.png"
            tag="CASH REPLACES DEADWEIGHT"
            caption="Over 73,000 fewer vehicles entered daily while subway entries climbed +9% and crashes fell -7%."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="MTA JAN 2026"
            text="Holland +51% · Lincoln +24.7% · Year 1"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 3: b03_global_proof (339..835) — 3D Vickrey Diorama (<= 180f) + Stockholm + Seoul */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <GraphPaperDesk surface="cream" vertical>
          <InterchangeBottleneckDiorama
            width={1080}
            height={1920}
            mode="vickrey_toll"
            zoomScale={0.82}
            showCallouts={false}
            showLedgerGrid={false}
            sweepDurationFrames={B3_S0_DUR}
            editorialLayer={{
              showLedgerGrid: true,
              avoidRects: [{ x: 160, y: 720, w: 760, h: 380 }],
              notes: [
                {
                  badge: "VICKREY 1969",
                  text: "Peak toll replaces\ndeadweight queue",
                  x: SAFE_9X16.left + 12,
                  y: 424,
                  arrowStartX: 230,
                  arrowStartY: 540,
                  targetX: 430,
                  targetY: 800,
                  curveOffset: 24,
                  startFrame: -12,
                  fontSize: 32,
                  maxWidth: 340,
                  seed: 438,
                },
                {
                  badge: "TAX SWITCHING",
                  text: "Cash funds faster\nbuses & subways",
                  x: SAFE_9X16.left + 448,
                  y: 424,
                  arrowStartX: 680,
                  arrowStartY: 540,
                  targetX: 720,
                  targetY: 790,
                  curveOffset: -24,
                  startFrame: -6,
                  fontSize: 32,
                  maxWidth: 348,
                  seed: 439,
                },
              ],
              miniChart: {
                title: "QUEUE VS. TOLL",
                unitLabel: "VICKREY",
                bars: [
                  { label: "Free Peak Queue", value: 100, displayValue: "WASTED", isRed: true },
                  { label: "Marginal Toll", value: 82, displayValue: "TRANSIT $" },
                ],
                position: "bottom-left",
                tone: "ink",
                startFrame: -12,
                durationFrames: B3_S0_DUR + 30,
                width: 396,
              },
              stamp: {
                topLabel: "NOBEL 1996 · AER",
                text: "TAX SWITCH",
                subLabel: "45–65 km/h flow",
                x: 500,
                y: 1120,
                width: 376,
                rotationDeg: -1.0,
                startFrame: -12,
              },
            }}
          />
          <SafeEvidenceStrip badge="3D: VICKREY MARGINAL TOLL" sourceRight="VICKREY '69 · NOBEL" />
          <SourceBadge
            tag="VICKREY 1969"
            text="Queue Deadweight → Marginal Toll & Transit"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b3S1Start} durationInFrames={B3_S1_DUR}>
        <VerticalFullBleedBroll
          src="media/ep43/broll/ep43_ch06_stockholm_bridges.mp4"
          kicker="STOCKHOLM CORDON · 2006–2007"
          headline="-22% TRAFFIC"
          markerSub="Afternoon delays cut in half."
          startFrom={0}
          objectPosition="50% 50%"
          durationFrames={B3_S1_DUR}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="STOCKHOLM TRIAL (2006)"
            unitLabel="ELIASSON '09"
            bars={[
              { label: "Afternoon Delays", value: 50, displayValue: "-50%", isRed: true },
              { label: "Morning Delays", value: 33, displayValue: "-33%" },
              { label: "Cordon Traffic", value: 22, displayValue: "-22%" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-36}
            durationFrames={B3_S1_DUR + 64}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b3S2Start} durationInFrames={B3_S2_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="STOCKHOLM VOTER FLIP · '06" sourceRight="ELIASSON ET AL. '09" />
            <MarkerSplitBar
              title="*53%* VOTED YES AFTER TRIAL"
              subtitle="55% opposed before trial → > 70% support post-rollout"
              segments={[
                { label: "POST-ROLLOUT SUPPORT", value: 70, displayValue: "> 70%", isRed: true },
                { label: "SKEPTICS REMAINING", value: 30, displayValue: "< 30%" },
              ]}
              surface="ink"
              x={SAFE_9X16.left + 8}
              y={376}
              width={SAFE_9X16.width - 16}
              height={352}
              startFrame={-10}
              seed={440}
            />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 758,
                width: SAFE_9X16.width - 16,
                backgroundColor: "#14161C",
                border: "2.5px solid rgba(250,250,247,0.3)",
                borderLeft: `8px solid ${NBE_SURFACES.ink.accentText}`,
                padding: "18px 22px",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: 1.5,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                STOCKHOLM CORDON · ELIASSON ET AL. (2009)
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginTop: 10,
                  borderBottom: "1.5px dashed rgba(250,250,247,0.22)",
                  paddingBottom: 8,
                }}
              >
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                  Cordon Traffic / PM Delay Drop
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  -22% / -50%
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                  Annual Net Surplus (4-Yr Payback)
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FAFAF7" }}>
                  SEK 650M/YR
                </span>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/brass_gauge_cutout.png"
              tag="EXPERIENCE FLIPPED VOTERS"
              caption="After commuters felt 50% shorter afternoon delays, Stockholm voted 53% YES to make bridge tolls permanent."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="ELIASSON '09"
              text="55% Opposed ('05) → > 70% Support Post-Trial"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b3S3Start} durationInFrames={B3_S3_DUR}>
        <VerticalFullBleedBroll
          src="media/ep43/broll/ep43_ch04_seoul_river_park.mp4"
          kicker="SEOUL CHEONGGYECHEON · 2003–05"
          startFrom={0}
          objectPosition="50% 45%"
          durationFrames={B3_S3_DUR}
          brightness={1.03}
        >
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 44,
              top: 420,
              width: SAFE_9X16.width - 88,
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: 70,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 1.04,
                letterSpacing: -2,
                textShadow: "0 8px 28px rgba(17,19,22,0.72)",
                paddingLeft: 8,
              }}
            >
              <RedPenWrap
                mode="highlighter"
                startFrame={-12}
                durationFrames={10}
                color="rgba(215, 38, 30, 0.94)"
                padX={10}
                padY={10}
                style={{ paddingTop: 8, paddingBottom: 16 }}
              >
                HIGHWAY TORN DOWN
              </RedPenWrap>
            </div>
            <div
              style={{
                marginTop: 22,
                fontFamily: NBE_FONTS.hand,
                fontSize: 54,
                fontWeight: 700,
                color: "#FFFFFF",
                backgroundColor: "rgba(17,19,22,0.96)",
                borderLeft: "6px solid #D7261E",
                padding: "6px 18px",
                display: "inline-block",
                maxWidth: SAFE_9X16.width - 88,
                lineHeight: 0.95,
                transform: "rotate(-1deg)",
                transformOrigin: "left center",
              }}
            >
              5.8 km cut — zero gridlock.
            </div>
          </div>
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/ep43_highway_barricade_cutout.png"
            label="168K CARS/DAY CUT"
            sublabel="Swapped for park + BRT & rail!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B3_S3_DUR + 24}
            seed={441}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b3S4Start} durationInFrames={B3_S4_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="SEOUL MODE SHIFT · 2003–08" sourceRight="CHUNG ET AL. 2012" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="SEOUL *TRANSIT* & CAR SHIFT"
                subtitle="Post-demolition commuter shift (Transport Policy '12)"
                rows={[
                  { label: "BUS RIDERS", value: 15.1, displayValue: "+15.1%", isRed: true, note: "Median BRT" },
                  { label: "SUBWAY USE", value: 13.7, displayValue: "+13.7%", isRed: true, note: "Longer hrs" },
                  { label: "CBD CARS", value: 9.0, displayValue: "-9.0%", note: "Self-adapt" },
                ]}
                maxValue={18}
                surface="cream"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={510}
                startFrame={-12}
                rowStaggerFrames={4}
                barDurationFrames={12}
                seed={442}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/ep43_traffic_signal_cutout.png"
              tag="PAIRED WITH FAST TRANSIT"
              caption="Chung, Hwang & Bae (2012): Median BRT bus lanes and longer subway hours helped commuters adapt smoothly."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="CHUNG ET AL."
              text="Seoul BRT +15.1% · Subway +13.7% · Cars -9%"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 4: b04_loop_turn (835..1057) — Seamless loop into b01_hook (ZERO promo outro!) */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep43/broll/ep43_ch07_smooth_expressway.mp4"
          kicker="3-CITY EMPIRICAL PROOF"
          headline="PRICING WORKS"
          markerSub="Faster bridges + funded transit."
          startFrom={0}
          objectPosition="50% 50%"
          durationFrames={B4_S0_DUR}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="TRAFFIC VOLUME DROP"
            unitLabel="3 CITIES"
            bars={[
              { label: "Stockholm Cordon", value: 22, displayValue: "-22%", isRed: true },
              { label: "NYC Manhattan", value: 11, displayValue: "-11%", isRed: true },
              { label: "Seoul Downtown", value: 9, displayValue: "-9%" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-36}
            durationFrames={B4_S0_DUR + 64}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b4S1Start} durationInFrames={B4_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-14}
            surface="crimson"
            eyebrow="3-CITY EMPIRICAL LEDGER"
            title="TOLL = SHORTCUT"
            sub="A $9 fee buys speed instead of wasting rush hour"
            sourceRight="MTA · ELIASSON · CHUNG"
            rows={[
              { label: "NYC ($9 Peak · Year 1)", value: "-11% · +51% AM", accent: true },
              { label: "Stockholm (Cordon Tax)", value: "-22% · -50% PM" },
              { label: "Seoul (5.8 km + BRT)", value: "-9% · +15% BUS", accent: true },
            ]}
            footer="MTA (JAN 2026) · ELIASSON ET AL. (2009) · CHUNG ET AL. (2012)"
            bottomCallout={{
              label: "PENALTY OR SHORTCUT?",
              note: "Pricing busy bridges replaces deadweight queues with faster commutes",
              metric: "$9 FEE",
            }}
          >
            <SafeEvidenceStrip badge="NYC -11% · STOCKHOLM -22%" sourceRight="MTA · ELIASSON · CHUNG" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
