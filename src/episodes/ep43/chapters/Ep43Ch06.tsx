import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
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
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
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
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp43Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH06 = getEp43Chapter("ch06");
const B1 = getBeat(CH06, "b01_singapore_lab"); // 0..507 (507f)
const B2 = getBeat(CH06, "b02_singapore_thermostat"); // 507..899 (392f)
const B3 = getBeat(CH06, "b03_stockholm_flip"); // 899..1306 (407f)
const B4 = getBeat(CH06, "b04_stockholm_referendum"); // 1306..1661 (355f)
const B5 = getBeat(CH06, "b05_nyc_launch"); // 1661..1984 (323f)
const B6 = getBeat(CH06, "b06_nyc_receipt"); // 1984..2402 (418f)

const B1_BROLL_DUR = 160;
const S1 = sliceSubShots({ ...B1, durationFrames: B1.durationFrames - B1_BROLL_DUR }, 135); // [116, 116, 115]

const S2 = sliceSubShots(B2, 135); // [131, 131, 130]

const B3_BROLL_DUR = 175;
const S3 = sliceSubShots({ ...B3, durationFrames: B3.durationFrames - B3_BROLL_DUR }, 135); // [116, 116]

const S4 = sliceSubShots(B4, 135); // [119, 118, 118]

const B5_BROLL_DUR = 175;
const S5 = sliceSubShots({ ...B5, durationFrames: B5.durationFrames - B5_BROLL_DUR }, 135); // [74, 74]

const S6 = sliceSubShots(B6, 145); // [140, 139, 139]

/**
 * 3 unique authentic non-LHD disjoint Ch06 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch05 or Ch07:
 * B1_S0(160, ep43_ch03_freight_interstate) + B3_S0(175, ep43_ch06_stockholm_bridges)
 * + B5_S0(175, ep43_ch06_nyc_manhattan_bridge)
 * = 510f (21.2% of 2402f; episode-wide 16:9 B-roll = 27.3% >= 25%).
 */
export const brollDurationFrames = 510;

export const Ep43Ch06: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + B1_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B1.startFrame + B1_BROLL_DUR + S1[1].startFrame + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 12, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + B3_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].durationFrames + 12, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + B5_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B6.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B6.startFrame + 14, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 18 },
    { frame: B6.startFrame + S6[2].startFrame + 16, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        bgmUnderVoVol={0.28}
        bgmIntroVol={0.36}
        bgmOutroVol={0.32}
        totalFrames={CH06.durationFrames}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_singapore_lab (0..507, 507f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={B1_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch03_freight_interstate.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · THREE CITIES THAT PRICED THE JAM"
          badgeText="SINGAPORE FIRST"
          badgeSub="In 1975 Singapore launched a downtown rush-hour cordon pass, cutting peak central traffic roughly 45%."
          playbackRate={0.86}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/tollgate_booth_cutout.png"
            label="1975 ALS → 1998 ERP"
            sublabel="First real-world Vickrey lab!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={82}
            seed={43601}
          />
          <BrollFloatingStatChartNBE
            title="SINGAPORE TRAFFIC DROPS"
            unitLabel="SINGAPORE MOT"
            bars={[
              { label: "1975 ALS Peak CBD Drop", value: 45, displayValue: "~45%", isRed: true },
              { label: "1998 RFID ERP Further Cut", value: 15, displayValue: "-15%" },
            ]}
            position="top-right"
            tone="paper"
            startFrame={76}
            durationFrames={82}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_BROLL_DUR + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <ForensicMapCanvas
            surface="ink"
            eyebrow="GLOBAL CONGESTION PRICING LABS · SINGAPORE, STOCKHOLM & NEW YORK"
            title="Three Continents Tested Vickrey&apos;s Blueprint Live"
            center={[20, 32]}
            scale={320}
            pins={[
              {
                name: "SINGAPORE · 1975 ALS / 1998 ERP",
                lon: 103.8,
                lat: 1.35,
                tag: "-45% PEAK CBD",
                isRed: true,
                revealFrame: -12,
                labelSide: "left",
              },
              {
                name: "STOCKHOLM · 2006 TRIAL",
                lon: 18.07,
                lat: 59.33,
                tag: "-22% CORDON",
                isRed: false,
                revealFrame: -4,
                labelSide: "right",
              },
              {
                name: "NEW YORK · JAN 2025 CRZ",
                lon: -74.0,
                lat: 40.71,
                tag: "-11% / 27M CARS",
                isRed: false,
                revealFrame: 4,
                labelSide: "bottom",
              },
            ]}
            arcs={[
              { from: [103.8, 1.35], to: [18.07, 59.33], label: "1998 → 2006", startFrame: -6, durationFrames: 18, labelDy: -14 },
              { from: [18.07, 59.33], to: [-74.0, 40.71], label: "2006 → 2025", startFrame: 6, durationFrames: 18, labelDy: -14 },
            ]}
          >
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "1975 ALS (SINGAPORE)", value: "~45% PEAK CBD DROP", accent: true },
                { label: "1990 COE QUOTA", value: "10-YR PERMIT AUCTION" },
                { label: "1998 RFID ERP", value: "-15% EXTRA CUT", accent: true },
              ]}
              bottom={92}
            />
          </ForensicMapCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + B1_BROLL_DUR + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={43602}>
            <SafeKicker label="SINGAPORE MINISTRY OF TRANSPORT · THREE-LAYER DEMAND STACK" tone="red" />
            <MarkerSplitBar
              title="SINGAPORE&apos;S 1975 CORDON CUT PEAK CBD TRAFFIC *~45%*"
              subtitle="First Area Licensing Scheme (S$3/day) slashed private cars ~70% inside peak cordon before 1998 RFID ERP cut 15% more"
              segments={[
                { label: "Peak CBD Traffic Removed Immediately (1975 ALS)", value: 45, displayValue: "~45% CUT", isRed: true },
                { label: "Remaining Smooth-Flowing CBD Volume", value: 55, displayValue: "55% ROLLING" },
              ]}
              surface="cream"
              x={88}
              y={178}
              width={1744}
              height={340}
              startFrame={-12}
              seed={43602}
            />
            <CutoutSpecimenStrip
              src="media/nbe/tollgate_booth_cutout.png"
              tag="1975 ALS → 1990 COE → 1998 AUTOMATED RFID ERP"
              caption="Singapore replaced paper windshield passes with overhead RFID gantries that charge vehicles smoothly without stopping."
              left={88}
              bottom={246}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/brass_gauge_cutout.png"
              items={[
                { label: "1975 ALS PASS", value: "S$3 / DAY · -45% PEAK", accent: true },
                { label: "1990 COE CAP", value: "10-YR FLEET QUOTA" },
                { label: "1998 RFID ERP", value: "-15% FURTHER CUT", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_BROLL_DUR + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={43603}>
            <SafeKicker label="THE THREE-LAYER ENGINE · CORDON + QUOTA + AUTOMATED GANTRIES" tone="red" />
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
                { yr: "1975 · ALS", head: "~45% DROP", sub: "Paper downtown peak pass proved immediate price elasticity in rush hour." },
                { yr: "1990 · COE", head: "FLEET CAP", sub: "10-year Certificate of Entitlement quota auctioned total vehicle growth." },
                { yr: "1998 · ERP", head: "-15% MORE", sub: "Overhead RFID gantries shifted tolls dynamically by time and corridor." },
              ].map((card, i) => (
                <div
                  key={card.yr}
                  style={{
                    backgroundColor: "#181B22",
                    border: `2.5px solid ${i === 2 ? NBE_SURFACES.ink.accentText : "rgba(250,250,247,0.28)"}`,
                    borderTop: `10px solid ${i === 2 ? NBE_SURFACES.ink.accentText : "#FAFAF7"}`,
                    padding: "28px 30px",
                    minHeight: 370,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                      {card.yr}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 72, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.96, marginTop: 12 }}>
                      {card.head}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.35, marginTop: 14 }}>
                      {card.sub}
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 700, color: "rgba(250,250,247,0.7)", borderTop: "1.5px dashed rgba(250,250,247,0.22)", paddingTop: 12 }}>
                    SINGAPORE MOT / LTA RECORD
                  </div>
                </div>
              ))}
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "EVOLUTION", value: "PAPER PASS → RFID → ERP 2.0" },
                { label: "OPERATING GOAL", value: "SPEED TARGET, NOT REVENUE", accent: true },
                { label: "HOW IT TUNES", value: "QUARTERLY THERMOSTAT →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_singapore_thermostat (507..899, 392f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={43604}>
              <SafeKicker label="SINGAPORE ERP · THE QUARTERLY SPEED THERMOSTAT" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/nbe/brass_gauge_cutout.png"
                callouts={[
                  {
                    label: "SPEED > 65 KM/H: TOLL CUT",
                    fromX: 430,
                    fromY: 256,
                    toX: 760,
                    toY: 365,
                    noteX: 112,
                    noteY: 224,
                    startFrame: -10,
                  },
                  {
                    label: "TARGET BAND: 45–65 KM/H",
                    fromX: 1210,
                    fromY: 256,
                    toX: 980,
                    toY: 420,
                    noteX: 1210,
                    noteY: 224,
                    startFrame: 4,
                  },
                  {
                    label: "SPEED < 45 KM/H: TOLL RAISED!",
                    fromX: 1210,
                    fromY: 472,
                    toX: 960,
                    toY: 515,
                    noteX: 1210,
                    noteY: 446,
                    startFrame: 16,
                  },
                ]}
                x={88}
                y={162}
                width={1744}
                height={572}
                cutoutWidth={340}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/tollgate_booth_cutout.png"
                items={[
                  { label: "EXPRESSWAY BAND", value: "45–65 KM/H TARGET", accent: true },
                  { label: "ARTERIAL BAND", value: "20–30 KM/H TARGET" },
                  { label: "AUDIT CADENCE", value: "QUARTERLY RATE ADJUSTMENT", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={43605}>
            <SafeKicker label="DYNAMIC PRICE RULE · THREE-REGIME SPEED THERMOSTAT" tone="red" />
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
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "10px solid #FAFAF7",
                  padding: "28px 32px",
                  minHeight: 404,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.76)" }}>
                    TOO FAST · ABOVE CEILING
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.96, marginTop: 12 }}>
                    &gt; 65 KM/H
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.86)", lineHeight: 1.35, marginTop: 14 }}>
                    Expressway has unused spare capacity — LTA trims the ERP gantry fee downward next quarter.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.22)", paddingTop: 12 }}>
                  ACTION: TOLL DROPS
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.48)",
                  borderTop: "10px solid #FAFAF7",
                  padding: "28px 32px",
                  minHeight: 404,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7" }}>
                    OPTIMAL FLOW BAND
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.96, marginTop: 12 }}>
                    45–65 KM/H
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.35, marginTop: 14 }}>
                    Maximum vehicle throughput without shockwave jams — toll rate stays locked steady.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.28)", paddingTop: 12 }}>
                  ACTION: HOLD RATE
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 32px",
                  minHeight: 404,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    TOO SLOW · BELOW FLOOR
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.96, marginTop: 12 }}>
                    &lt; 45 KM/H
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.35, marginTop: 14 }}>
                    Peak congestion spilling backward — gantry nudges the fee upward until free-flow returns.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  ACTION: TOLL RISES
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/tollgate_booth_cutout.png"
              tag="QUARTERLY ERP RECALIBRATION · SINGAPORE LTA"
              caption="Speeds are audited every quarter on expressways (45–65 km/h) and arterials (20–30 km/h), tuning gantry rates up or down automatically."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/brass_gauge_cutout.png"
              items={[
                { label: "ABOVE 65 KM/H", value: "LOWER PRICE" },
                { label: "45–65 KM/H", value: "HOLD STEADY" },
                { label: "BELOW 45 KM/H", value: "NUDGE PRICE UP", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={43606}>
            <SafeKicker label="CLOSED-LOOP ROAD PRICING · ZERO GUESSWORK AT THE GANTRY" tone="red" />
            <MarkerFlowDiagram
              title="SINGAPORE&apos;S QUARTERLY *SPEED-THERMOSTAT* LOOP"
              subtitle="Instead of a flat revenue tax, ERP prices adjust automatically up or down to protect free-flow speed"
              layout="horizontal"
              nodes={[
                { id: "audit", label: "1. SPEED AUDIT", sub: "Quarterly Log" },
                { id: "band", label: "2. CHECK BAND", sub: "45–65 km/h", isRed: true },
                { id: "tune", label: "3. TUNE GANTRY", sub: "Up or Down" },
                { id: "flow", label: "4. CLEAR LANES", sub: "ERP 2.0 Next", isRed: true },
              ]}
              edges={[
                { from: "audit", to: "band", label: "MEASURE" },
                { from: "band", to: "tune", label: "< 45 OR > 65", isRed: true },
                { from: "tune", to: "flow", label: "KEEP FLOWING" },
                { from: "flow", to: "audit", label: "NEXT QUARTER" },
              ]}
              surface="cream"
              x={88}
              y={168}
              width={1744}
              height={545}
              startFrame={-12}
              seed={43606}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "EXPRESSWAY FLOOR", value: "45–65 KM/H" },
                { label: "ARTERIAL FLOOR", value: "20–30 KM/H" },
                { label: "POLITICAL TEST", value: "WOULD VOTERS EVER VOTE YES? →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_stockholm_flip (899..1306, 407f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch06_stockholm_bridges.mp4"
          mode="fullbleed"
          kicker="STOCKHOLM 2006 CONGESTION TRIAL · DEMOCRACY TESTS THE TOLL"
          badgeText="DELAYS HALVED"
          badgeSub="Before Stockholm's trial, 55% opposed it — then cordon traffic fell 22% and afternoon delays dropped in half."
          playbackRate={0.86}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="STOCKHOLM 2006 TRIAL IMPACT"
            unitLabel="ELIASSON '09"
            bars={[
              { label: "Cordon Traffic Volume", value: 22, displayValue: "-22%" },
              { label: "Morning Arterial Delay", value: 33, displayValue: "-33%" },
              { label: "Afternoon Arterial Delay", value: 50, displayValue: "-50%", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={164}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={43607}>
              <SafeKicker label="STOCKHOLM 7-MONTH TRIAL (JAN–JUL 2006) · ELIASSON ET AL. (2009)" tone="red" />
              <EditorialBarChart
                title="HOW A 22% TRAFFIC CUT *HALVED* AFTERNOON DELAYS"
                subtitle="Eliasson et al. (2009, Transp. Res. Part A): non-linear bottleneck physics turned a modest volume cut into massive speed gains"
                rows={[
                  { label: "Cordon Vehicle Entries (SEK 10–20)", value: 22, displayValue: "-22%", note: "~20% permanent" },
                  { label: "Morning Arterial Queue Delays", value: 33, displayValue: "-33%", note: "AM rush relief" },
                  { label: "Afternoon Arterial Queue Delays", value: 50, displayValue: "-50%", isRed: true, note: "Cut in half!" },
                ]}
                maxValue={58}
                surface="cream"
                x={88}
                y={178}
                width={1744}
                height={552}
                startFrame={-14}
                seed={43607}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/steel_watch_cutout.png"
                items={[
                  { label: "PRE-TRIAL OPPOSITION", value: "55% OPPOSED (2005)", accent: true },
                  { label: "CORDON TRAFFIC", value: "-22% DURING TRIAL" },
                  { label: "PM ARTERIAL DELAY", value: "-50% (CUT IN HALF)", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={43608}>
            <SafeKicker label="NON-LINEAR QUEUE MATH · WHY -22% CARS = -50% DELAY" tone="red" />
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
                  minHeight: 382,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.74)", letterSpacing: 1.5 }}>
                    BEFORE CAMERAS TURNED ON (2005)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.96, marginTop: 12 }}>
                    55% OPPOSED
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.35, marginTop: 14 }}>
                    A majority of Stockholm residents hated the idea of paying SEK 10–20 (capped at SEK 60/day) to cross city bridges.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  TRIAL WINDOW: JAN 3 – JUL 31, 2006
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "30px 36px",
                  minHeight: 382,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    ONCE CAMERAS SWITCHED ON
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.96, marginTop: 12 }}>
                    -50% PM DELAY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.35, marginTop: 14 }}>
                    Inner-city VKT fell 15%, CO2 fell 14%, transit rose 6% (paired with +7% bus capacity), and retail sales stayed steady.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  ANNUAL SURPLUS: SEK 650M / YR (4-YR PAYBACK)
                </div>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "INNER VKT", value: "-15% REDUCTION" },
                { label: "CITY CO2", value: "-14% EMISSIONS" },
                { label: "LOCAL RETAIL", value: "HELD FIRM (ZERO DROP)", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_stockholm_referendum (1306..1661, 355f) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={43609}>
              <SafeKicker label="THE PUBLIC OPINION REVERSAL · STOCKHOLM VOTERS EXPERIENCED CLEAR STREETS" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 174 }}>
                <StagedMarkerLineChart
                  title="STOCKHOLM PUBLIC SUPPORT: *45% PRE-TRIAL TO > 70% PERMANENT*"
                  subtitle="Eliasson et al. (2009, Transp. Res. A): once commuters saw clear bridges firsthand, support crossed 50% and never looked back"
                  series={[
                    {
                      name: "Public Support for Stockholm Congestion Tax (%)",
                      isRed: true,
                      revealStartFrame: -12,
                      revealDurationFrames: 24,
                      points: [
                        { label: "2005 PRE-TRIAL", value: 45, displayValue: "45% (55% No)" },
                        { label: "APR 2006 TRIAL", value: 53, displayValue: "53% YES" },
                        { label: "SEP 2006 VOTE", value: 53, displayValue: "53% CITY YES" },
                        { label: "POST-ROLLOUT", value: 72, displayValue: "> 70% SUPPORT" },
                      ],
                    },
                  ]}
                  maxValue={85}
                  calloutText="EXPERIENCING CLEAR BRIDGES FLIPPED PUBLIC OPINION"
                  calloutFrame={6}
                  surface="cream"
                  width={1744}
                  height={564}
                  seed={43609}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/steel_watch_cutout.png"
                items={[
                  { label: "2005 POLL", value: "55% OPPOSED BEFORE TRIAL" },
                  { label: "SEP 17, 2006 VOTE", value: "53% CITY YES (PERMANENT)", accent: true },
                  { label: "POST-ROLLOUT", value: "> 70% PUBLIC SUPPORT", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={43610}>
            <SafeKicker label="PEER-REVIEWED AUDIT · ELIASSON ET AL. (2009, TRANSP. RES. PART A)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="TRANSPORTATION RESEARCH PART A · VOL. 43(3), PP. 240–250 (2009)"
              filingMeta="STOCKHOLM CONGESTION CHARGING TRIAL · FULL-SCALE RESULTS"
              excerptLines={[
                {
                  text: "When the temporary 7-month trial ended in July 2006, traffic immediately snapped back to pre-trial gridlock across Stockholm bridges.",
                  highlightPhrase: "immediately snapped back",
                  highlightColor: "red",
                  highlightFrame: -8,
                },
                {
                  text: "Weeks later on September 17, 2006, City of Stockholm voters approved making the congestion tax permanent by 53% Yes.",
                  highlightPhrase: "53% Yes",
                  highlightColor: "red",
                  highlightFrame: 8,
                },
                {
                  text: "Local retail revenue showed zero measurable decline while the system delivered SEK 650M per year in net social surplus.",
                  highlightPhrase: "zero measurable decline",
                  highlightColor: "red",
                  highlightFrame: 22,
                },
              ]}
              marginNote="Retail held firm!"
              x={140}
              y={192}
              width={1640}
              rotationDeg={-0.5}
              startFrame={-12}
              seed={43610}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "REFERENDUM DATE", value: "SEPTEMBER 17, 2006" },
                { label: "NET SURPLUS", value: "SEK 650M / YR", accent: true },
                { label: "NEXT CONTINENT", value: "AMERICA RUNS THE TEST →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={43611}>
            <SafeKicker label="THE RETAIL MYTH DEBUNKED · CLEAR STREETS HELP LOCAL SHOPS" tone="red" />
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
                tag="STOCKHOLM VOTE"
                sub="City referendum Sep 2006"
                accent="red"
                startFrame={-12}
                width={480}
              >
                <RedPenWrap mode="circle" startFrame={-6} padX={18} padY={10} color={NBE_SURFACES.ink.accentText}>
                  53% YES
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
                  WHY VOTERS CHANGED THEIR MINDS
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 42, fontWeight: 800, color: "#FAFAF7", lineHeight: 1.14, marginTop: 10 }}>
                  Before a trial, drivers imagine paying a tax on the exact same traffic jam. Once clear bridges prove the speedup, approval jumps above 70%.
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: "rgba(250,250,247,0.78)", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12, marginTop: 12 }}>
                  NEXT LIVE TEST: NEW YORK CITY · JANUARY 5, 2025
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/tollgate_booth_cutout.png"
              tag="STOCKHOLM REFERENDUM · SEPTEMBER 17, 2006"
              caption="Experiencing -22% traffic and halved afternoon delays turned a 55% opposition majority into >70% durable public support."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_sedan_cutout.png"
              items={[
                { label: "PRE-TRIAL FEAR", value: "TAX + SAME JAM" },
                { label: "REAL OUTCOME", value: "-22% CARS / -50% PM DELAY", accent: true },
                { label: "NEXT LAB", value: "MANHATTAN < 60TH ST →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_nyc_launch (1661..1984, 323f) ==================== */}
      <Sequence from={B5.startFrame} durationInFrames={B5_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch06_nyc_manhattan_bridge.mp4"
          mode="fullbleed"
          kicker="NEW YORK CONGESTION RELIEF ZONE · LAUNCHED JANUARY 5, 2025"
          badgeText="$9 PEAK TOLL"
          badgeSub="Manhattan below 60th Street logged 27 million fewer vehicle entries (-11%) across its official first year."
          playbackRate={0.85}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/tollgate_booth_cutout.png"
            label="27M FEWER CARS (-11%)"
            sublabel="Official Year-1 MTA audit!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={86}
            seed={43612}
          />
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1080}
            y={230}
            width={690}
            height={304}
            label="> 73,000 FEWER VEHICLES PER DAY"
            color={NBE_COLORS.red}
            startFrame={80}
            durationFrames={88}
            seed={43613}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B5.startFrame + B5_BROLL_DUR + S5[0].startFrame} durationInFrames={S5[0].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={43614}>
              <SafeKicker label="OFFICIAL MTA YEAR-1 AUDIT (JAN 5, 2026) · MANHATTAN BELOW 60TH ST" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 204,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 32,
                }}
              >
                <SplitFlapCounterNBE
                  label="PEAK E-ZPASS ENTRY TOLL"
                  fromValue="$0"
                  toValue="$9.00"
                  flipFrame={6}
                  flipDuration={12}
                  tone="ink"
                  width={560}
                  fontSize={106}
                />

                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <Img
                    src={staticFile("media/nbe/tollgate_booth_cutout.png")}
                    style={{ width: 170, height: 170, objectFit: "contain" }}
                  />
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                    YEAR-1 IMPACT
                  </span>
                </div>

                <SplitFlapCounterNBE
                  label="FEWER VEHICLE ENTRIES (YEAR 1)"
                  fromValue="0M"
                  toValue="-27M"
                  flipFrame={12}
                  flipDuration={12}
                  tone="red"
                  width={560}
                  fontSize={106}
                />
              </div>

              <CutoutSpecimenStrip
                src="media/nbe/red_sedan_cutout.png"
                tag="MTA 1ST ANNIVERSARY REPORT · JANUARY 5, 2026"
                caption="Over 73,000 fewer vehicles entered Manhattan below 60th Street every day (-11% total entries; CRZ VMT -7.1%)."
                left={88}
                bottom={246}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/ep43_traffic_signal_cutout.png"
                items={[
                  { label: "PEAK E-ZPASS TOLL", value: "$9.00 ($2.25 NIGHT)" },
                  { label: "YEAR-1 ENTRIES", value: "-11% (27M FEWER CARS)", accent: true },
                  { label: "DAILY RELIEF", value: "> 73,000 FEWER / DAY", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B5.startFrame + B5_BROLL_DUR + S5[1].startFrame} durationInFrames={S5[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={43615}>
            <SafeKicker label="THE FIRST U.S. CONGESTION PRICING ZONE · IMMEDIATE AVENUE RELIEF" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              callouts={[
                {
                  label: "MANHATTAN < 60TH ST: $9 PEAK",
                  fromX: 450,
                  fromY: 260,
                  toX: 745,
                  toY: 360,
                  noteX: 112,
                  noteY: 224,
                  startFrame: -10,
                },
                {
                  label: "27M FEWER CARS · CRASHES -7%!",
                  fromX: 1210,
                  fromY: 278,
                  toX: 980,
                  toY: 455,
                  noteX: 1210,
                  noteY: 244,
                  startFrame: 6,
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
              cutoutSrc="media/nbe/red_sedan_cutout.png"
              items={[
                { label: "LAUNCH DATE", value: "JANUARY 5, 2025" },
                { label: "TRUCK SPEEDS", value: "+5.6% FASTER DELIVERIES" },
                { label: "SUBWAY ENTRIES", value: "+9% RIDERSHIP SURGE", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 6: b06_nyc_receipt (1984..2402, 418f) ==================== */}
      <Sequence from={B6.startFrame + S6[0].startFrame} durationInFrames={S6[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={43616}>
              <SafeKicker label="OFFICIAL YEAR-1 RECEIPT · MTA (JAN 5, 2026) & CORNELL AIR AUDIT" tone="red" />
              <ThermalReceipt
                header="MANHATTAN CRZ · YEAR 1"
                subHeader="MTA OFFICIAL AUDIT · JAN 2025 – JAN 2026"
                items={[
                  { label: "PEAK E-ZPASS AUTO TOLL", price: "$9.00", sublabel: "$2.25 overnight rate" },
                  { label: "VEHICLE ENTRIES REMOVED", price: "-27M (-11%)", sublabel: "> 73,000 fewer cars/day" },
                  { label: "HOLLAND TUNNEL AM SPEED", price: "+51% FASTER", sublabel: "All AM crossings avg +23%" },
                  { label: "FINE AIR POLLUTION (PM2.5)", price: "-22% DROP", sublabel: "Cornell University audit" },
                  { label: "YEAR-1 NET REVENUE", price: "> $550M", sublabel: "Unlocks $15B transit capital" },
                ]}
                footer="SALES TAX +6.3% · BROADWAY +23% · ZERO RETAIL HURT"
                highlightIndex={2}
                highlightStartFrame={-6}
                circleIndex={2}
                circleStartFrame={-2}
                printStartFrame={-18}
                framesPerLine={4}
                x={116}
                y={162}
                width={660}
                rotationDeg={-1.2}
                showBarcode
              />

              {/* Companion Right Forensic Summary Card (zero empty lower half!) */}
              <div
                style={{
                  position: "absolute",
                  left: 840,
                  right: 88,
                  top: 174,
                  display: "flex",
                  flexDirection: "column",
                  gap: 22,
                }}
              >
                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.red}`,
                    borderTop: `10px solid ${NBE_COLORS.red}`,
                    padding: "28px 34px",
                    boxShadow: "10px 10px 0 rgba(215,38,30,0.14)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                    MORNING RUSH BREAKTHROUGH · HOLLAND TUNNEL
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 88, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 0.96, marginTop: 10 }}>
                    <RedPenWrap mode="circle" startFrame={-6} padX={18} padY={10}>
                      +51% FASTER
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.35, marginTop: 14 }}>
                    Across all regional crossings, morning rush speeds surged +23%, with Queensboro (+29.3%) and Lincoln (+24.7%) following closely.
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.ink,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    padding: "24px 34px",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: 18,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: "rgba(250,250,247,0.72)" }}>NET REVENUE</div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_SURFACES.ink.accentText, marginTop: 4 }}>&gt; $550M</div>
                  </div>
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: "rgba(250,250,247,0.72)" }}>TRANSIT BONDING</div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: "#FAFAF7", marginTop: 4 }}>$15B</div>
                  </div>
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: "rgba(250,250,247,0.72)" }}>FINE PM2.5 AIR</div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_SURFACES.ink.accentText, marginTop: 4 }}>-22%</div>
                  </div>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/tollgate_booth_cutout.png"
                items={[
                  { label: "HOLLAND TUNNEL AM", value: "+51% FASTER", accent: true },
                  { label: "YEAR-1 NET REV", value: "> $550M ($15B CAPITAL)" },
                  { label: "CITY RETAIL & SALES TAX", value: "+6.3% SALES TAX · +23% BROADWAY", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B6.startFrame + S6[1].startFrame} durationInFrames={S6[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={43618}>
            <SafeKicker label="MTA YEAR-1 BRIDGE & TUNNEL SPEED AUDIT · AM RUSH HOUR" tone="red" />
            <EditorialBarChart
              title="MANHATTAN CROSSING SPEEDUPS: *UP TO +51% FASTER*"
              subtitle="Official MTA 1st Anniversary Audit (Jan 5, 2026) — morning rush-hour crossing travel-time improvements"
              rows={[
                { label: "Holland Tunnel (AM Peak)", value: 51, displayValue: "+51%", isRed: true, note: "Biggest relief" },
                { label: "Queensboro Bridge (AM Peak)", value: 29.3, displayValue: "+29.3%", note: "East River span" },
                { label: "Lincoln Tunnel (AM Peak)", value: 24.7, displayValue: "+24.7%", note: "All AM avg +23%" },
              ]}
              maxValue={58}
              surface="cream"
              x={88}
              y={178}
              width={1744}
              height={548}
              startFrame={-14}
              seed={43618}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "ALL AM CROSSINGS", value: "+23% AVG SPEEDUP" },
                { label: "FINE AIR PM2.5", value: "-22% DROP (CORNELL)", accent: true },
                { label: "YEAR-1 NET REV", value: "> $550M → $15B CAPITAL", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B6.startFrame + S6[2].startFrame} durationInFrames={S6[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={43617}>
            <SafeKicker label="THREE CONTINENTS · ONE UNMISTAKABLE ECONOMIC RECEIPT" tone="red" />
            <EditorialBarChart
              title="PEAK TRAFFIC CUTS ACROSS *THREE GLOBAL PRICING LABS*"
              subtitle="Singapore MOT (1975 ALS), Eliasson et al. (2009 Stockholm), and MTA Year-1 Audit (Jan 2026 Manhattan CRZ)"
              rows={[
                { label: "Singapore 1975 ALS (Peak CBD)", value: 45, displayValue: "-45%", isRed: true, note: "+15% more via ERP" },
                { label: "Stockholm 2006 Trial (Cordon)", value: 22, displayValue: "-22%", note: "-50% PM delays" },
                { label: "NYC 2025 CRZ (Year-1 Entries)", value: 11, displayValue: "-11%", isRed: true, note: "+51% Holland AM" },
              ]}
              maxValue={52}
              surface="ink"
              x={88}
              y={178}
              width={1744}
              height={548}
              startFrame={-14}
              seed={43617}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/brass_gauge_cutout.png"
              items={[
                { label: "SINGAPORE", value: "45–65 KM/H LOCKED" },
                { label: "STOCKHOLM", value: "> 70% PUBLIC SUPPORT", accent: true },
                { label: "NEW YORK CITY", value: "> $550M NET → $15B TRANSIT", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
