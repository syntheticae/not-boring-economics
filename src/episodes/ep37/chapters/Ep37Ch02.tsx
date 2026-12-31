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
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import {
  EditorialBarChart,
  MarkerDonutChart,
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
  getEp37Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH02 = getEp37Chapter("ch02");
const B1 = getBeat(CH02, "b01_newcomen_pithead_limit"); // 0..502 (502f)
const B2 = getBeat(CH02, "b02_watt_condenser_breakthrough"); // 502..988 (486f)
const B3 = getBeat(CH02, "b03_coal_explosion_ledger"); // 988..1514 (526f)
const B4 = getBeat(CH02, "b04_jevons_quote_and_caveat"); // 1514..2261 (747f)

const makeSlices = (total: number, parts: readonly number[]) => {
  const out: Array<{ startFrame: number; durationFrames: number }> = [];
  let cursor = 0;
  parts.forEach((d, idx) => {
    const dur = idx === parts.length - 1 ? total - cursor : d;
    out.push({ startFrame: cursor, durationFrames: dur });
    cursor += dur;
  });
  return out;
};

const S1 = makeSlices(B1.durationFrames, [136, 122, 122, 122]); // sum = 502f
const S2 = makeSlices(B2.durationFrames, [132, 111, 132, 111]); // sum = 486f
const S3 = sliceSubShots(B3, 140); // [132, 132, 131, 131]
const S4 = makeSlices(B4.durationFrames, [124, 124, 124, 135, 120, 120]); // sum = 747f

/**
 * Strictly disjoint B-roll clips for Ch02 (1 mount each, 5 clips):
 * S1[0](136, broll_01) + S2[0](132, broll_03) + S2[2](132, broll_07)
 * + S3[0](132, broll_02) + S4[3](135, broll_16)
 * = 667f (29.50% of 2261f).
 */
export const brollDurationFrames = 667;

export const Ep37Ch02: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 10, src: "audio/sfx/metal_clank.wav", volume: 0.17, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 20, src: "audio/sfx/micro_tick.wav", volume: 0.16, durationFrames: 12 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 22 },
    { frame: B4.startFrame + S4[5].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[5].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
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
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_newcomen_pithead_limit (0..502) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_01.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="INDUSTRIAL BRITAIN · 1712 · THE FLOODED COAL MINE"
          badgeText="99% HEAT WASTED"
          badgeSub="Thomas Newcomen's 1712 pump converted barely 0.5% to 1% of coal heat into work."
          brightness={1.02}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep37/brass_gauge_cutout.png"
            label="NEWCOMEN ENGINE · 1712"
            sublabel="~0.5%–1% thermal efficiency!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 20}
            seed={3721}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3722}>
              <SafeKicker label="THERMAL LOSS AUDIT · NEWCOMEN'S 1712 ATMOSPHERIC PUMP" tone="red" />
              <MarkerDonutChart
                title="NEWCOMEN 1712: *~99% LOST*, *~1% WORK*"
                subtitle="Heated & cooled the exact same cylinder on every single stroke (Wrigley 2013)"
                slices={[
                  { label: "Wasted Coal Heat", value: 99, displayValue: "~99% Lost", isRed: true },
                  { label: "Mechanical Pumping", value: 1, displayValue: "~0.5%–1%" },
                ]}
                centerLabel="99%"
                centerSub="HEAT WASTED"
                surface="ink"
                x={88}
                y={174}
                width={1060}
                height={620}
                startFrame={-12}
                seed={3722}
              />
              <div
                style={{
                  position: "absolute",
                  left: 1188,
                  right: 88,
                  top: 256,
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: "2.5px solid rgba(250,250,247,0.28)",
                    borderLeft: `8px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "22px 26px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                    WHY MINES USED IT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: "#FFFFFF", marginTop: 6, lineHeight: 1.0 }}>
                    COAL AT THE PITHEAD WAS FREE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: "rgba(250,250,247,0.84)", marginTop: 8, lineHeight: 1.3 }}>
                    Deep mine shafts flooded constantly — and unsellable slack coal sat right beside the pump.
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "22px 26px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                    WHY FACTORIES REJECTED IT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: "#FFFFFF", marginTop: 6, lineHeight: 1.0 }}>
                    INLAND HAUL KILLED THE MATH
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: "rgba(250,250,247,0.84)", marginTop: 8, lineHeight: 1.3 }}>
                    Wagons couldn't haul mountains of coal inland to run textile mills or foundries profitably.
                  </div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep37/brass_gauge_cutout.png"
                items={[
                  { label: "FIRST PUMP", value: "1712 NEWCOMEN" },
                  { label: "HEAT CONVERTED", value: "~0.5% TO 1.0%", accent: true },
                  { label: "LOCATION LIMIT", value: "CHAINED TO COAL PIT", accent: true },
                ]}
                bottom={100}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3723}>
            <SafeKicker label="THE GEOGRAPHY BOTTLENECK · STEAM TRAPPED BESIDE THE SHAFT" tone="ink" />
            <MarkerFlowDiagram
              title="WHY STEAM STAYED *CHAINED TO THE PITHEAD*"
              subtitle="Burning ~99% waste heat restricted early steam engines to dewatering mines where coal cost almost nothing"
              layout="horizontal"
              surface="cream"
              x={88}
              y={176}
              width={1744}
              height={560}
              startFrame={-12}
              seed={3723}
              nodes={[
                { id: "pit", label: "COAL PITHEAD", sub: "Cheap slack fuel" },
                { id: "pump", label: "NEWCOMEN PUMP", sub: "~99% heat lost", isRed: true },
                { id: "inland", label: "INLAND MILLS", sub: "Too costly to haul" },
              ]}
              edges={[
                { from: "pit", to: "pump", label: "Dewatered Shafts" },
                { from: "pump", to: "inland", label: "Blocked by Fuel Cost", isRed: true },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_clamp_cutout.png"
              items={[
                { label: "ERA", value: "EARLY 18TH CENTURY" },
                { label: "FUEL BURN", value: "MOUNTAINS OF COAL", accent: true },
                { label: "RESULT", value: "NICHE MINE PUMP ONLY" },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3724}>
            <SafeKicker label="BEFORE 1776 · ONE HUGE ENGINEERING BARRIER HELD STEAM BACK" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep37/brass_gauge_cutout.png"
              x={690}
              y={212}
              cutoutWidth={470}
              rotationDeg={-2}
              startFrame={-10}
              callouts={[
                {
                  fromX: 520,
                  fromY: 344,
                  toX: 730,
                  toY: 382,
                  label: "1712 PITHEAD PUMP",
                  noteX: 98,
                  noteY: 256,
                  curveOffset: -26,
                  startFrame: -18,
                },
                {
                  fromX: 1280,
                  fromY: 312,
                  toX: 1120,
                  toY: 368,
                  label: "~99% HEAT WASTED",
                  noteX: 1296,
                  noteY: 236,
                  curveOffset: 26,
                  startFrame: -14,
                },
                {
                  fromX: 1280,
                  fromY: 548,
                  toX: 1120,
                  toY: 506,
                  label: "FACTORIES LOCKED OUT",
                  noteX: 1296,
                  noteY: 498,
                  curveOffset: -24,
                  startFrame: -10,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/warehouse_cutout.png"
              items={[
                { label: "BOTTLENECK", value: "THERMAL EFFICIENCY" },
                { label: "INLAND ACCESS", value: "PROHIBITIVE HAUL COST", accent: true },
                { label: "NEXT BREAKTHROUGH", value: "JAMES WATT (1769/1776)", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_watt_condenser_breakthrough (502..988) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep37/broll/broll_03.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="split"
            side="left"
            kicker="1769 PATENT · 1776 ROLLOUT · JAMES WATT'S BREAKTHROUGH"
            markerNote="Separate condenser kept the cylinder hot!"
            brightness={1.18}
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
                  BOULTON &amp; WATT · SEPARATE CONDENSER
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                  JAMES WATT REWROTE THE MATH
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.ink}`,
                    padding: "20px 24px",
                    boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                    THE DESIGN FIX (1769 PATENT · 1776 ROLLOUT)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                    STOPPED COOLING THE CYLINDER
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                    Condensing steam in a separate chamber preserved boiler heat on every stroke.
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.red}`,
                    borderTop: `8px solid ${NBE_COLORS.red}`,
                    padding: "20px 24px",
                    boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                    VERIFIED FUEL SAVINGS (HILLS 1989 · JEVONS 1865)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                    ~75% LESS COAL PER HORSEPOWER
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                    Roughly 4× more work vs. standard Newcomen (50% less even vs. Smeaton's 8.8 lb/hp-hr).
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  padding: "14px 20px",
                }}
              >
                <Img
                  src={staticFile("media/ep37/brass_gauge_cutout.png")}
                  style={{ width: 92, height: 72, objectFit: "contain", flexShrink: 0 }}
                />
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                    COMMERCIAL SCALE BY 1800
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 2 }}>
                    ~500 Boulton &amp; Watt engines rolled out across Britain.
                  </div>
                </div>
              </div>
            </div>
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3725}>
            <SafeKicker label="UNIT FUEL COLLAPSE · COAL MERCHANTS LOOKED DOOMED ON PAPER" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 236,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 36,
              }}
            >
              <SplitFlapCounterNBE
                label="COAL / HP (VS NEWCOMEN)"
                fromValue="100%"
                toValue="25%"
                flipFrame={10}
                flipDuration={10}
                tone="ink"
                width={548}
                fontSize={88}
              />
              <SplitFlapCounterNBE
                label="WORK PER SHOVEL OF COAL"
                fromValue="1.0×"
                toValue="~4.0×"
                flipFrame={18}
                flipDuration={10}
                tone="red"
                width={548}
                fontSize={88}
              />
              <SplitFlapCounterNBE
                label="100-YR STEAM GAIN (1769–1859)"
                fromValue="1769"
                toValue="≥10×"
                flipFrame={26}
                flipDuration={10}
                tone="paper"
                width={548}
                fontSize={88}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep37/brass_gauge_cutout.png"
              tag="BOULTON & WATT ROYALTY MODEL"
              caption="Watt literally charged mine owners one-third of the coal savings his separate condenser delivered."
              left={88}
              bottom={252}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="ON-PAPER FORECAST FOR COAL MINES"
              caption="If industrial horsepower had stayed fixed, cutting fuel per unit by ~75% should have crushed coal demand."
              right={88}
              bottom={252}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/office_stamp_cutout.png"
              items={[
                { label: "PATENT / LAUNCH", value: "1769 / 1776 ROLLOUT" },
                { label: "FUEL REDUCTION", value: "~75% LESS COAL / HP", accent: true },
                { label: "100-YR GAIN", value: "≥10× (JEVONS CH. VII)", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_07.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="CHEAP POWER ARRIVES · FAR MORE WORK FROM EVERY SHOVEL"
          badgeText="-75% COAL / HP"
          badgeSub="Four times more mechanical work from the same shovel of coal."
          brightness={1.02}
        >
          <BrollFloatingStatChartNBE
            title="STEAM FUEL EFFICIENCY LEAP"
            unitLabel="COAL PER HP"
            bars={[
              { label: "Newcomen (1712)", value: 100, displayValue: "100% Base" },
              { label: "Watt Condenser (1776)", value: 25, displayValue: "-75% (~4×)", isRed: true },
              { label: "1859 Steam Fleet", value: 10, displayValue: "≥10× Gain", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={-6}
            durationFrames={S2[2].durationFrames + 20}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3726}>
            <SafeKicker label="THE NAIVE FORECAST · WHY COAL MERCHANTS LOOKED DOOMED" tone="red" />
            <MarkerSplitBar
              title="ON PAPER: WATT SLASHED FUEL PER ENGINE BY *~75%*"
              subtitle="Assuming fixed pithead demand, British coal sales looked ready to collapse — the exact opposite happened"
              segments={[
                { label: "Coal Saved Per Unit Horsepower (~75%)", value: 75, displayValue: "-75% COAL", isRed: true },
                { label: "Coal Still Needed (~25%)", value: 25, displayValue: "25% LEFT" },
              ]}
              surface="ink"
              x={88}
              y={176}
              width={1744}
              height={340}
              startFrame={-12}
              seed={3726}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 552,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.3)",
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.3 }}>
                  WHAT STATIC ARITHMETIC PREDICTED
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: "#FFFFFF", marginTop: 6 }}>
                  SHRINKING COAL DELIVERIES
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.82)", marginTop: 6, lineHeight: 1.3 }}>
                  Same number of mine pumps burning a quarter as much coal per stroke.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.3 }}>
                  WHAT ACTUALLY HAPPENED NEXT
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: "#FFFFFF", marginTop: 6 }}>
                  STEAM BROKE OUT OF THE MINE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.86)", marginTop: 6, lineHeight: 1.3 }}>
                  Suddenly coal could be hauled profitably to textile towns, foundries, and railways nationwide.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep37/brass_gauge_cutout.png"
              items={[
                { label: "UNIT CUT", value: "-75% COAL / HP" },
                { label: "FLEET BY 1800", value: "~500 WATT ENGINES" },
                { label: "REAL OUTCOME", value: "12× COAL SURGE", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_coal_explosion_ledger (988..1514) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep37/broll/broll_02.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="INDUSTRIAL BOOM · CHEAP STEAM ESCAPED THE MINE SHAFT"
            badgeText="12× COAL ENERGY"
            badgeSub="Cotton mills, iron foundries, and railways ran steam miles away from any coalfield."
            brightness={1.12}
          >
            <BrollRedMarkerSpotNBE
              kind="bracket"
              x={1160}
              y={180}
              width={640}
              height={250}
              label="12× COAL ENERGY · WRIGLEY (2013)"
              color={NBE_COLORS.red}
              startFrame={-4}
              durationFrames={S3[0].durationFrames + 20}
              seed={3727}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3728}>
            <SafeKicker label="WRIGLEY (2013) · ENGLAND & WALES COAL ENERGY SURGE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <StagedMarkerLineChart
                title="ENGLAND & WALES COAL SURGED *12×* (1750s → 1850s)"
                subtitle="Annual coal energy in thousands of terajoules (E. A. Wrigley 2013, Phil. Trans. R. Soc. A, Table 1)"
                surface="ink"
                width={1744}
                height={580}
                maxValue={1950}
                calloutText="12× JUMP (1750s–1850s) · 4.1× FROM 1800s TO 1850s"
                calloutFrame={-4}
                seed={3728}
                series={[
                  {
                    name: "England & Wales Coal Energy (thousands TJ)",
                    isRed: true,
                    revealStartFrame: -18,
                    revealDurationFrames: 18,
                    points: [
                      { label: "1700s", value: 84, displayValue: "84k TJ" },
                      { label: "1750s", value: 141, displayValue: "141k TJ" },
                      { label: "1800s", value: 409, displayValue: "409k TJ" },
                      { label: "1850s", value: 1689, displayValue: "1,689k TJ" },
                    ],
                  },
                ]}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep37/brass_gauge_cutout.png"
              items={[
                { label: "1750s BASE", value: "140,810 TJ" },
                { label: "1850s TOTAL", value: "1,689,100 TJ (12×)", accent: true },
                { label: "1800s→1850s", value: "4.1× IN 50 YEARS", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3729}>
            <SafeKicker label="BRITISH COAL OUTPUT · JEVONS (1865/66) CHAPTER XII LEDGER" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <EditorialBarChart
                title="BRITISH COAL CLIMBED FROM *10M* TO *~95M TONS*"
                subtitle="Verified national tonnage (~3.5%/yr growth, Jevons 1865/66 Ch. XII) as steam unlocked every sector"
                rows={[
                  { label: "~1800 Baseline", value: 10, displayValue: "~10M tons", note: "Early industrial rollout around coalfields" },
                  { label: "1860 Industrial Boom", value: 80, displayValue: "~80M tons", note: "Cotton mills, iron foundries & national rail" },
                  { label: "1863 Census Output", value: 86, displayValue: "~86M tons", note: "Directly documented in The Coal Question" },
                  { label: "1865 Annual Output", value: 95, displayValue: "~93–95M tons", isRed: true, note: "Nearly 10× higher than 1800 (~3.5%/yr climb)" },
                ]}
                maxValue={108}
                surface="ink"
                framed={false}
                width={1744}
                height={580}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3729}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/warehouse_cutout.png"
              items={[
                { label: "~1800 OUTPUT", value: "~10M TONS / YR" },
                { label: "1865 OUTPUT", value: "~93–95M TONS / YR", accent: true },
                { label: "GROWTH RATE", value: "~3.5% ANNUAL CLIMB", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3730}>
            <SafeKicker label="THE FIELD EXPANDED · THREE NEW INDUSTRIES UNLOCKED BY CHEAP STEAM" tone="ink" />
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
              <HeroMetricCard tag="COTTON MILLS" sub="Escaped river waterfalls!" accent="light" width={510} startFrame={-12}>
                INLAND
              </HeroMetricCard>
              <HeroMetricCard tag="IRON FOUNDRIES" sub="Hot-blast coal surged!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  10× COAL
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="NATIONAL OUTPUT" sub="By mid-19th century!" accent="red" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  ~95M TONS
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep37/brass_gauge_cutout.png"
              tag="MILLS & FOUNDRIES MOVED TO CITIES"
              caption="Cutting coal burned per horsepower by ~75% made inland factories profitable miles from any coalfield."
              left={88}
              bottom={252}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/steel_clamp_cutout.png"
              tag="RAILWAYS MULTIPLIED COAL ACCESS"
              caption="Steam locomotives hauled coal cheaper too — reinforcing a nationwide industrial expansion."
              right={88}
              bottom={252}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "NEW SECTORS", value: "MILLS · IRON · RAIL" },
                { label: "ENGLAND ENERGY", value: "12× (1750s–1850s)", accent: true },
                { label: "COAL OUTPUT", value: "~95M TONS BY 1865", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_jevons_quote_and_caveat (1514..2261) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3731}>
              <SafeKicker label="PRIMARY VERDICT · JEVONS (1865), THE COAL QUESTION CH. VII" tone="ink" />
              <EvidenceHighlightCard
                sourceHeader="WILLIAM STANLEY JEVONS (1865) · THE COAL QUESTION · CHAPTER VII"
                filingMeta="OF THE ECONOMY OF FUEL · VERBATIM 1ST EDITION TEXT (OLL)"
                excerptLines={[
                  {
                    text: "It is wholly a confusion of ideas to suppose that the economical use of fuel is equivalent to a diminished consumption. The very contrary is the truth.",
                    highlightPhrase: "suppose that the economical use of fuel is equivalent to a diminished consumption",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Whatever, therefore, conduces to increase the efficiency of coal, and to diminish the cost of its use, directly tends to augment the value of the steam-engine, and to enlarge the field of its operations.",
                    highlightPhrase: "enlarge the field of its operations",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Cheaper coal made steam worth using everywhere!"
                x={140}
                y={176}
                width={1640}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep37/brass_gauge_cutout.png"
                items={[
                  { label: "AUTHOR", value: "W. STANLEY JEVONS (1865)" },
                  { label: "CHAPTER VII", value: "OF THE ECONOMY OF FUEL" },
                  { label: "CORE LAW", value: "EFFICIENCY ENLARGES USE", accent: true },
                ]}
                bottom={100}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3732}>
            <SafeKicker label="SCOTTISH HOT-BLAST IRON · JEVONS'S SHARPEST EMPIRICAL PROOF" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="COAL BURNED PER TON OF PIG IRON"
              leftValue={67}
              leftPrefix="-"
              leftSuffix="%"
              leftSub="Hot-blast cut coal/ton to less than one-third (Jevons 1865)"
              unitCount={30}
              unitShape="box"
              rightEyebrow="TOTAL SCOTTISH IRONWORKS COAL"
              rightStat="10×"
              rightSub="Total coal jumped tenfold!"
              rightCutoutSrc="media/ep37/brass_gauge_cutout.png"
              startFrame={-12}
              slamFrame={16}
              x={88}
              y={178}
              width={1744}
              height={660}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_clamp_cutout.png"
              items={[
                { label: "UNIT COAL/TON", value: "LESS THAN ONE-THIRD" },
                { label: "IRON OUTPUT", value: "SCOTLAND BOOMED" },
                { label: "TOTAL COAL BURNED", value: "10× JUMP (JEVONS 1865)", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3733}>
            <SafeKicker label="HISTORICAL CAVEAT · JEVONS WAS NOT INFALLIBLE" tone="ink" />
            <ThermalReceipt
              header="JEVONS FORECAST AUDIT"
              subHeader="BRITISH COAL EXTRAPOLATION VS. REALITY"
              items={[
                { label: "1865 BRITISH OUTPUT", price: "~95M TONS", sublabel: "Baseline in The Coal Question" },
                { label: "1913 ACTUAL PEAK", price: "~292M TONS", sublabel: "Half of Jevons's straight-line forecast" },
                { label: "WHAT BROKE THE CURVE", price: "OIL & RIVALS", sublabel: "New fuels & overseas producers stepped in" },
                { label: "CO-DRIVERS (WRIGLEY)", price: "POP + RAIL", sublabel: "Not Watt's condenser acting alone" },
              ]}
              footer="WRIGLEY (2013) · HISTORICAL ENERGY AUDIT"
              highlightIndex={1}
              highlightStartFrame={4}
              circleIndex={1}
              circleStartFrame={8}
              printStartFrame={-18}
              framesPerLine={3}
              x={108}
              y={176}
              width={640}
              rotationDeg={-1.4}
            />
            <div
              style={{
                position: "absolute",
                left: 816,
                right: 88,
                top: 192,
                display: "flex",
                flexDirection: "column",
                gap: 24,
              }}
            >
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "24px 30px",
                  boxShadow: "10px 10px 0px rgba(17,17,17,0.12)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.4 }}>
                  CAVEAT 1 · BRITISH COAL DIDN'T CLIMB FOREVER
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 8 }}>
                  PEAKED AT ~292M TONS IN 1913
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 10, lineHeight: 1.28 }}>
                  Oil substitution and rival coal producers stopped British output at roughly half Jevons's extrapolation.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3px solid ${NBE_COLORS.red}`,
                  padding: "22px 30px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 20,
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.3 }}>
                    CAVEAT 2 · CO-DRIVERS MATTERED
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "#FAFAF7", marginTop: 6, lineHeight: 1.28 }}>
                    Population growth, railways, and iron metallurgy amplified Britain's coal boom alongside Watt.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: NBE_SURFACES.ink.accentText, flexShrink: 0 }}>
                  1913
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/office_stamp_cutout.png"
              items={[
                { label: "ACTUAL UK PEAK", value: "~292M TONS (1913)" },
                { label: "SUBSTITUTE FUEL", value: "OIL STEPPED IN" },
                { label: "HONEST AUDIT", value: "HALF JEVONS FORECAST", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_16.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="split"
          side="right"
          kicker="1913 PEAK · SUBSTITUTION CAPS EXPONENTIAL CURVES"
          markerNote="Oil capped coal — yet the paradox jumped overhead!"
          brightness={1.15}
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
                WHY EXTRAPOLATION MISSED — WHILE THE LAW HELD
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                OIL REPLACED COAL — NOT THE PARADOX
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "20px 24px",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  WHAT JEVONS GOT WRONG
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                  NO SINGLE FUEL GROWS FOREVER
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  British coal peaked at ~292M tons in 1913 once oil and global competitors took share.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "20px 24px",
                  boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  WHAT JEVONS GOT DEAD RIGHT
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                  CHEAP INPUTS EXPLODE DEMAND
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  An everyday upgrade hanging right over your head pushed the rebound even further.
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                padding: "14px 20px",
              }}
            >
              <Img
                src={staticFile("media/ep37/led_bulb_cutout.png")}
                style={{ width: 88, height: 72, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  NEXT EXHIBIT · ARTIFICIAL LIGHTING
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 2 }}>
                  ~1,000× better efficiency sparked a 6,500× per-person surge.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3734}>
            <SafeKicker label="PER-CAPITA ENERGY LEAP · ENGLAND & WALES (WRIGLEY 2013 TABLE 3)" tone="red" />
            <MarkerChart
              title="COAL ENERGY PER PERSON ROSE *6×* (1700s → 1850s)"
              subtitle="Megajoules of coal per person per year in England & Wales (Wrigley 2013, Phil. Trans. R. Soc. A)"
              data={[
                { label: "1700s", value: 14719, displayValue: "14.7k MJ" },
                { label: "1750s", value: 21403, displayValue: "21.4k MJ" },
                { label: "1800s", value: 41373, displayValue: "41.4k MJ" },
                { label: "1850s", value: 88779, displayValue: "88.8k MJ", isRed: true },
              ]}
              maxValue={104000}
              surface="ink"
              x={88}
              y={174}
              width={1744}
              height={580}
              startFrame={-12}
              seed={3734}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep37/brass_gauge_cutout.png"
              items={[
                { label: "1700s / CAPITA", value: "14,719 MJ / PERSON" },
                { label: "1850s / CAPITA", value: "88,779 MJ / PERSON", accent: true },
                { label: "NET INCREASE", value: "6.0× PER CITIZEN", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[5].startFrame} durationInFrames={S4[5].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3735}>
              <SafeKicker label="CHAPTER 03 NEXT · THE 6,500× UPGRADE RIGHT OVER YOUR HEAD" tone="red" />
              <CutoutStage
                mode="z-depth-sandwich"
                cutoutSrc="media/ep37/led_bulb_cutout.png"
                backgroundWord="6,500×"
                backgroundWordColor={NBE_SURFACES.ink.accentText}
                x={88}
                y={166}
                width={1744}
                height={640}
                cutoutWidth={440}
                rotationDeg={3}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep37/led_bulb_cutout.png"
                items={[
                  { label: "MIX EFFICIENCY", value: "~1,000× BETTER" },
                  { label: "REAL LIGHT COST", value: "<1/3,000TH OF 1800", accent: true },
                  { label: "NEXT CHAPTER", value: "ARTIFICIAL LIGHTING", accent: true },
                ]}
                bottom={100}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
