import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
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
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp38Chapter,
} from "./chapterHelpers";

const CH01 = getEp38Chapter("ch01");
const B1 = getBeat(CH01, "b01_scarcity_paradox_hook"); // 0..478 (478f)
const B2 = getBeat(CH01, "b02_volume_drop_profit_surge"); // 478..902 (424f)
const B3 = getBeat(CH01, "b03_margin_milestone"); // 902..1231 (329f)
const B4 = getBeat(CH01, "b04_open_loop_setup"); // 1231..2131 (900f)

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

const S1 = makeSlices(B1.durationFrames, [200, 144, 134]); // sum = 478f
const S2 = makeSlices(B2.durationFrames, [200, 112, 112]); // sum = 424f
const S3 = makeSlices(B3.durationFrames, [170, 159]); // sum = 329f
const S4 = makeSlices(B4.durationFrames, [210, 175, 175, 170, 170]); // sum = 900f

/**
 * Strictly disjoint B-roll clips for Ch01 (1 mount each, 3 clips):
 * S1[0](200, broll_15_supercar_convoy) + S2[0](200, broll_10_italy_aerial)
 * + S4[0](210, broll_14_cash_counting) = 610f (28.63% of 2131f).
 */
export const brollDurationFrames = 610;

/** Opening Archetype: CounterintuitiveNumberReveal — Normal Auto Volume Rule vs. Ferrari Scarcity Rule. */
const ScarcityParadoxSplitCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame + 6),
    fps,
    config: { damping: 15, stiffness: 205, mass: 0.78 },
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 190,
        display: "grid",
        gridTemplateColumns: "1fr 96px 1fr",
        alignItems: "stretch",
        gap: 16,
        transform: `translateY(${((1 - enter) * 20).toFixed(1)}px)`,
        opacity: Math.min(1, enter * 1.4),
      }}
    >
      {/* Left: Mass Automaker Instinct */}
      <div
        style={{
          backgroundColor: "#181B22",
          border: "3.5px solid rgba(250,250,247,0.34)",
          borderTop: "10px solid rgba(250,250,247,0.72)",
          padding: "28px 34px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          minHeight: 374,
        }}
      >
        <div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.74)", letterSpacing: 1.8 }}>
            EVERY NORMAL AUTOMAKER · SCALE RULE
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 102, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.94, marginTop: 14 }}>
            ADD SHIFTS
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, fontWeight: 600, color: "rgba(250,250,247,0.88)", marginTop: 16, lineHeight: 1.32 }}>
            Wealthy buyer ready to wire cash today? Open the dealership doors, run overtime, and ship another unit.
          </div>
        </div>
        <div
          style={{
            marginTop: 18,
            paddingTop: 12,
            borderTop: "2px dashed rgba(250,250,247,0.22)",
            fontFamily: NBE_FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            color: "rgba(250,250,247,0.72)",
          }}
        >
          SPRAWLING PLANTS BURN CASH IF LINES SLOW DOWN
        </div>
      </div>

      {/* Center VS Divider */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            backgroundColor: NBE_COLORS.red,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.condensed,
            fontSize: 48,
            fontWeight: 800,
            padding: "12px 18px",
            border: "3px solid #FAFAF7",
          }}
        >
          VS
        </div>
      </div>

      {/* Right: Ferrari Scarcity Rule */}
      <div
        style={{
          backgroundColor: "#181B22",
          border: `3.5px solid ${NBE_SURFACES.ink.accentText}`,
          borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
          padding: "28px 34px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          minHeight: 374,
        }}
      >
        <div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.8 }}>
            FERRARI N.V. · SCARCITY PARADOX
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 102, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.94, marginTop: 14 }}>
            <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
              -112 CARS
            </RedPenWrap>
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, fontWeight: 600, color: "rgba(250,250,247,0.92)", marginTop: 16, lineHeight: 1.32 }}>
            Maranello trimmed shipments in FY25, refused easy volume, and still pushed margins above 30%.
          </div>
        </div>
        <div
          style={{
            marginTop: 18,
            paddingTop: 12,
            borderTop: "2px dashed rgba(255,98,91,0.36)",
            fontFamily: NBE_FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            color: NBE_SURFACES.ink.accentText,
          }}
        >
          FY25 EBIT +11.8% · 9M 2026 MARGIN 30.2%
        </div>
      </div>
    </div>
  );
};

export const Ep38Ch01: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 12, src: "audio/sfx/metal_clank.wav", volume: 0.17, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[3].startFrame + 6, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[4].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[4].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_scarcity_paradox_hook (0..478) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep38/broll/broll_15_supercar_convoy.mp4"
          playbackRate={0.78}
          startFrom={0}
          mode="fullbleed"
          kicker="FERRARI N.V. (RACE) · SEC FORM 20-F & 6-K FORENSIC AUDIT"
          badgeText="-112 CARS · 30.2% EBIT"
          badgeSub="Ferrari trimmed shipments by 112 vehicles while pushing operating margins past 30%."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="FEWER CARS. BIGGER MARGINS."
            unitLabel="SEC 20-F / 6-K"
            bars={[
              { label: "FY25 Shipments Delta", value: 16, displayValue: "-112 Cars" },
              { label: "FY25 EBIT Growth", value: 58, displayValue: "+11.8% YoY" },
              { label: "9M 2026 EBIT Margin", value: 100, displayValue: "30.2% EBIT", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={118}
          />
          <BrollStickerPopupNBE
            stickerSrc="media/ep38/red_supercar_cutout.png"
            label="REFUSING WILLING BUYERS"
            sublabel="Opposite of every mass automaker!"
            position="top-right"
            stickerSize={196}
            startFrame={106}
            durationFrames={104}
            seed={3801}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3802}>
              <SafeKicker label="COUNTERINTUITIVE NUMBER REVEAL · SHIPMENTS SLIPPED, MARGINS BROKE 30%" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 214,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 36,
                }}
              >
                <SplitFlapCounterNBE
                  label="ANNUAL SHIPMENTS (FY24 → FY25)"
                  fromValue="13,752"
                  toValue="13,640"
                  flipFrame={8}
                  flipDuration={10}
                  tone="ink"
                  width={548}
                  fontSize={88}
                />
                <SplitFlapCounterNBE
                  label="EBIT MARGIN (FY25 → 9M 2026)"
                  fromValue="29.5%"
                  toValue="30.2%"
                  flipFrame={16}
                  flipDuration={10}
                  tone="red"
                  width={548}
                  fontSize={88}
                />
                <SplitFlapCounterNBE
                  label="FY25 OPERATING PROFIT"
                  fromValue="€1,888M"
                  toValue="€2,110M"
                  flipFrame={24}
                  flipDuration={10}
                  tone="paper"
                  width={548}
                  fontSize={88}
                />
              </div>
              <CutoutSpecimenStrip
                src="media/ep38/red_supercar_cutout.png"
                tag="DELIBERATE SUPPLY CEILING"
                caption="112 fewer vehicles rolled out of Maranello in FY25 (-0.8% volume), yet total revenue still jumped +7.0%."
                left={88}
                bottom={248}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/cash_brick_cutout.png"
                tag="CASH ALONE DOESN'T OPEN THE GATE"
                caption="Normal carmakers fire up overtime when buyers wire cash — Ferrari caps build slots and raises the ticket."
                right={88}
                bottom={248}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "FY25 SHIPMENTS", value: "13,640 (-112 CARS)" },
                  { label: "FY25 OPERATING PROFIT", value: "€2,110M (+11.8%)", accent: true },
                  { label: "9M 2026 MARGIN", value: "30.2% EBIT", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3803}>
            <SafeKicker label="THE AUTO-INDUSTRY INVERSION · WHY FERRARI DOES THE EXACT OPPOSITE" tone="red" />
            <ScarcityParadoxSplitCard />
            <CutoutSpecimenStrip
              src="media/nbe/warehouse_cutout.png"
              tag="MASS-VOLUME FACTORY LOGIC"
              caption="High-volume assembly plants depend on nonstop throughput to absorb massive stamping and tooling bills."
              left={88}
              bottom={236}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/car_key_fob_cutout.png"
              tag="MARANELLO SCARCITY LOGIC"
              caption="By turning willing buyers onto a multi-year waitlist, Ferrari turns refusal into 30% operating margins."
              right={88}
              bottom={236}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep38/red_supercar_cutout.png"
              items={[
                { label: "MASS AUTO RULE", value: "CHASE FACTORY VOLUME" },
                { label: "FERRARI RULE", value: "CAP ANNUAL SUPPLY", accent: true },
                { label: "FILING PROOF", value: "FY25 FORM 20-F", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_volume_drop_profit_surge (478..902) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep38/broll/broll_10_italy_aerial.mp4"
            playbackRate={0.78}
            startFrom={0}
            mode="split"
            side="left"
            kicker="MARANELLO, ITALY · AUDITED FY25 SEC FORM 20-F"
            markerNote="Fewer cars shipped — bigger earnings!"
            brightness={1.08}
          >
            <div
              style={{
                position: "absolute",
                left: 52,
                right: 52,
                top: 112,
                bottom: 98,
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
                  SEC FORM 20-F · FILED FEB 19, 2026
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                  VOLUME DROPPED. PROFIT SURGED.
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.ink}`,
                    padding: "18px 24px",
                    boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                    FY25 TOTAL SHIPMENTS (DOWN -112 UNITS)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                    13,640 VEHICLES (-0.8%)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                    Fewer cars rolled through the Maranello gates than FY24&apos;s 13,752.
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.red}`,
                    borderTop: `8px solid ${NBE_COLORS.red}`,
                    padding: "18px 24px",
                    boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                    FY25 NET REVENUE &amp; OPERATING PROFIT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                    €7,146M (+7.0%) · €2,110M EBIT (+11.8%)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                    Operating profit grew faster than revenue — with fewer cars built.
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
                  padding: "14px 20px",
                }}
              >
                <Img
                  src={staticFile("media/ep38/red_supercar_cutout.png")}
                  style={{ width: 96, height: 70, objectFit: "contain", flexShrink: 0 }}
                />
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                    UNIT PROFIT LEAP · FY25 AUDIT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                    €154,671 ($174,779) operating profit per vehicle shipped.
                  </div>
                </div>
              </div>
            </div>
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3804}>
            <SafeKicker label="PRIMARY FILING RECEIPT · FERRARI N.V. FY25 SEC FORM 20-F" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="FERRARI N.V. (NYSE: RACE) · AUDITED FORM 20-F · FY2025"
              filingMeta="FILED FEB 19, 2026 · ACCESSION 0001648416-26-000024 · CONSOLIDATED RESULTS"
              excerptLines={[
                {
                  text: "Total shipments reached 13,640 units in FY2025, down 112 vehicles (-0.8%) compared with 13,752 shipments in FY2024.",
                  highlightPhrase: "13,640 units in FY2025, down 112 vehicles (-0.8%)",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Despite lower shipment volume, net revenues increased +7.0% to €7,146M while operating profit (EBIT) rose +11.8% to €2,110M (29.52% EBIT margin).",
                  highlightPhrase: "operating profit (EBIT) rose +11.8% to €2,110M (29.52% EBIT margin)",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Less factory volume, 11.8% higher EBIT!"
              x={140}
              y={180}
              width={1640}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/office_stamp_cutout.png"
              items={[
                { label: "SHIPMENTS", value: "13,640 (-0.8%)" },
                { label: "NET REVENUE", value: "€7,146M (+7.0%)" },
                { label: "OPERATING PROFIT", value: "€2,110M (+11.8%)", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3805}>
            <SafeKicker label="THE THREE-LINE DIVERGENCE · EVERY RATIO MOVED IN FERRARI'S FAVOR" tone="red" />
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
              <HeroMetricCard tag="FY25 SHIPMENTS" sub="112 fewer cars!" accent="light" width={510} startFrame={-12}>
                -0.8%
              </HeroMetricCard>
              <HeroMetricCard tag="FY25 NET REVENUE" sub="€7,146M audited!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  +7.0%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="FY25 EBIT PROFIT" sub="€2,110M audited!" accent="red" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  +11.8%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep38/red_supercar_cutout.png"
              tag="PRICE & MIX DID ALL THE LIFTING"
              caption="Revenue per vehicle rose faster than factory output fell — proving Maranello profits from scarcity, not scale."
              left={88}
              bottom={248}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="EBITDA HIT 38.8% IN FY25"
              caption="Adjusted EBITDA reached €2,772M alongside €1,600M net income — closer to Parisian luxury than Detroit."
              right={88}
              bottom={248}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/rubber_stamp_cutout.png"
              items={[
                { label: "FY24 → FY25 VOL", value: "13,752 → 13,640" },
                { label: "FY25 EBIT / CAR", value: "€154,671 ($174,779)", accent: true },
                { label: "9M 2026 NEXT", value: "CROSSED 30.2% EBIT", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_margin_milestone (902..1231) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3806}>
              <SafeKicker label="THE 30% MARGIN MILESTONE · AUDITED FY23–9M 2026 CLIMB" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 176 }}>
                <EditorialBarChart
                  title="FERRARI EBIT MARGIN CLIMB: *27.1%* → *30.2%*"
                  subtitle="Audited Form 20-F (FY23–FY25) & Form 6-K (9M 2026) — earnings climbed even as shipments dipped"
                  rows={[
                    { label: "FY2023 Form 20-F (13,663 cars)", value: 27.1, displayValue: "27.1%", note: "€1,617M operating profit" },
                    { label: "FY2024 Form 20-F (13,752 cars)", value: 28.3, displayValue: "28.3%", note: "€1,888M operating profit" },
                    { label: "FY2025 Form 20-F (13,640 cars)", value: 29.52, displayValue: "29.5%", note: "€2,110M EBIT (-112 cars YoY)" },
                    { label: "9M 2026 Form 6-K (10,170 cars)", value: 30.2, displayValue: "30.2%", isRed: true, note: "€1,716M EBIT (-3.0% vol, +7% EBIT)" },
                  ]}
                  maxValue={34}
                  surface="ink"
                  framed={false}
                  width={1744}
                  height={580}
                  startFrame={-12}
                  rowStaggerFrames={5}
                  barDurationFrames={14}
                  seed={3806}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep38/red_supercar_cutout.png"
                items={[
                  { label: "FY25 AUDITED EBIT", value: "29.52% (€2,110M)" },
                  { label: "9M 2026 BREAKOUT", value: "30.20% (€1,716M)", accent: true },
                  { label: "2030 CMD TARGET", value: "≥30% EBIT / ≥40% EBITDA", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3807}>
            <SafeKicker label="FALL 2026 FORM 6-K · SHIPMENTS SLIPPED -3.0%, EARNINGS ROSE +7%" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <StagedMarkerLineChart
                title="ALMOST NO CARMAKER PULLS THIS OFF: *30.2%* EBIT"
                subtitle="Operating profit margin trajectory across four straight reporting periods (Ferrari SEC 20-F & 6-K)"
                surface="ink"
                width={1744}
                height={580}
                maxValue={35}
                calloutText="9M 2026: VOL -3.0% · EBIT +7.0% · MARGIN 30.2%"
                calloutFrame={-4}
                seed={3807}
                series={[
                  {
                    name: "Ferrari Operating Margin (%)",
                    isRed: true,
                    revealStartFrame: -18,
                    revealDurationFrames: 18,
                    points: [
                      { label: "FY23", value: 27.1, displayValue: "27.1%" },
                      { label: "FY24", value: 28.3, displayValue: "28.3%" },
                      { label: "FY25", value: 29.52, displayValue: "29.5%" },
                      { label: "9M 2026", value: 30.2, displayValue: "30.2%" },
                    ],
                  },
                ]}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/brass_gauge_cutout.png"
              items={[
                { label: "9M 2026 UNITS", value: "10,170 (-3.0% YOY)" },
                { label: "9M 2026 EBIT / CAR", value: "€168,732", accent: true },
                { label: "FY26 GUIDANCE", value: "≥29.8% EBIT MARGIN", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_open_loop_setup (1231..2131) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep38/broll/broll_14_cash_counting.mp4"
            playbackRate={0.75}
            startFrom={0}
            mode="fullbleed"
            kicker="FIXED-COST REALITY · WHY AUTO GIANTS FEAR AN EMPTY SLOT"
            badgeText="CEILING = PRICING WEAPON"
            badgeSub="Mass stamping plants burn cash the moment assembly lines slow down — Ferrari flips the rule."
            brightness={1.06}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/cash_brick_cutout.png"
              label="EMPTY SLOT = EMERGENCY"
              sublabel="For mass stamping plants!"
              position="top-right"
              stickerSize={186}
              startFrame={-6}
              durationFrames={118}
              seed={3808}
            />
            <BrollRedMarkerSpotNBE
              kind="bracket"
              x={1160}
              y={170}
              width={650}
              height={240}
              label="FERRARI TURNS SCARCITY INTO PRICING POWER"
              color={NBE_COLORS.red}
              startFrame={96}
              durationFrames={124}
              seed={3809}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3810}>
            <SafeKicker label="THE FOUNDER'S LAW · VERBATIM INSIDE OFFICIAL SEC FORM 6-K FILINGS" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/car_key_fob_cutout.png"
              x={720}
              y={220}
              cutoutWidth={440}
              rotationDeg={-3}
              startFrame={-10}
              callouts={[
                {
                  fromX: 550,
                  fromY: 365,
                  toX: 745,
                  toY: 395,
                  label: "ENZO FERRARI'S FOUNDING LAW",
                  noteX: 98,
                  noteY: 242,
                  curveOffset: -26,
                  startFrame: -18,
                },
                {
                  fromX: 1270,
                  fromY: 320,
                  toX: 1125,
                  toY: 375,
                  label: "SELL ONE CAR LESS THAN DEMAND",
                  noteX: 1288,
                  noteY: 236,
                  curveOffset: 24,
                  startFrame: -14,
                },
                {
                  fromX: 1265,
                  fromY: 540,
                  toX: 1110,
                  toY: 500,
                  label: "STILL QUOTED IN SEC 6-K",
                  noteX: 1288,
                  noteY: 504,
                  curveOffset: -24,
                  startFrame: -10,
                },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 242,
                backgroundColor: NBE_COLORS.ink,
                borderLeft: `9px solid ${NBE_COLORS.red}`,
                padding: "16px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 20,
                boxShadow: "0 14px 30px rgba(17,17,17,0.22)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 30, fontStyle: "italic", fontWeight: 700, color: "#FAFAF7" }}>
                &ldquo;Always sell one car less than the market demands.&rdquo;
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                CMD 2030 FORM 6-K · OCT 2025
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/office_stamp_cutout.png"
              items={[
                { label: "FOUNDING LAW", value: "ONE CAR LESS THAN DEMAND" },
                { label: "ORDER BOOK", value: "2+ YRS (INTO 2028)", accent: true },
                { label: "STRATEGIC GOAL", value: "PERMANENT PRICING POWER", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3811}>
            <SafeKicker label="THE ECONOMIC QUESTION · WHY REFUSING DEPOSITS BEATS MASS SCALE" tone="red" />
            <MarkerFlowDiagram
              title="HOW A *DELIBERATE CEILING* BECOMES A *PRICING WEAPON*"
              subtitle="Instead of discounting unsold inventory on crowded dealer lots, scarcity locks demand years ahead"
              layout="horizontal"
              surface="ink"
              x={88}
              y={176}
              width={1744}
              height={560}
              startFrame={-12}
              seed={3811}
              nodes={[
                { id: "cap", label: "HARD SUPPLY CAP", sub: "~13,640 cars / yr" },
                { id: "wait", label: "2+ YR WAITLIST", sub: "Locked into 2028" },
                { id: "margin", label: "30.2% MARGIN", sub: "Zero dealer rebates", isRed: true },
              ]}
              edges={[
                { from: "cap", to: "wait", label: "Buyers > Build Slots" },
                { from: "wait", to: "margin", label: "Full Pricing Control", isRed: true },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_clamp_cutout.png"
              items={[
                { label: "MASS AUTOMAKERS", value: "IDLE LINE = CASH BURN" },
                { label: "MARANELLO CAP", value: "WAITING LIST TO 2028", accent: true },
                { label: "NEXT CHECK", value: "COMPARE ONE RECEIPT", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3812}>
            <SafeKicker label="THE OPEN LOOP · REFUSING WILLING BUYERS LOOKS RECKLESS ON PAPER" tone="ink" />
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
              <HeroMetricCard tag="ORDER VISIBILITY" sub="Stretched out for years!" accent="light" width={510} startFrame={-12}>
                2+ YRS
              </HeroMetricCard>
              <HeroMetricCard tag="LOCKED DEMAND" sub="Nov 2026 Form 6-K!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  2028
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="FY25 OUTPUT CUT" sub="Yet EBIT rose +11.8%!" accent="light" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                  -112
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/queue_dispenser_cutout.png"
              tag="WAITLIST STRETCHES INTO 2028"
              caption="Turning away cash deposits looks crazy when multi-year demand sits right outside your showroom door."
              left={88}
              bottom={248}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep38/red_supercar_cutout.png"
              tag="UNTIL YOU CHECK THE RECEIPT"
              caption="Put one Ferrari operating-profit receipt beside Toyota and Ford, and textbook scale math flips overnight."
              right={88}
              bottom={248}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "THE QUESTION", value: "WHY SAY NO TO CASH?" },
                { label: "ORDER HORIZON", value: "LOCKED THROUGH 2028", accent: true },
                { label: "CHAPTER 02 NEXT", value: "1 FERRARI VS. AUTO GIANTS", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3813}>
              <SafeKicker label="CHAPTER 02 TEASER · PUT ONE FERRARI RECEIPT BESIDE YOUR DAILY COMMUTE" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 196,
                  display: "grid",
                  gridTemplateColumns: "1fr 120px 1fr",
                  gap: 20,
                  alignItems: "stretch",
                }}
              >
                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3.5px solid ${NBE_COLORS.red}`,
                    borderTop: `10px solid ${NBE_COLORS.red}`,
                    padding: "26px 32px",
                    boxShadow: "10px 10px 0px rgba(215,38,30,0.14)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: 460,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                        FERRARI N.V. (13,640 CARS)
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 8 }}>
                        1 RECEIPT
                      </div>
                    </div>
                    <Img
                      src={staticFile("media/ep38/red_supercar_cutout.png")}
                      style={{ width: 220, height: 150, objectFit: "contain" }}
                    />
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, fontWeight: 700, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                    Boutique Italian output capped under 14,000 deliveries — built to maximize profit per hood.
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: NBE_COLORS.red, borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 14 }}>
                    AUDIT NEXT: OPERATING PROFIT PER CAR →
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div
                    style={{
                      backgroundColor: NBE_COLORS.ink,
                      color: "#FFFFFF",
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 54,
                      fontWeight: 800,
                      padding: "14px 22px",
                      border: `3.5px solid ${NBE_COLORS.red}`,
                    }}
                  >
                    VS
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.ink,
                    border: `3.5px solid ${NBE_COLORS.ink}`,
                    borderTop: "10px solid rgba(250,250,247,0.72)",
                    padding: "26px 32px",
                    boxShadow: "10px 10px 0px rgba(17,17,17,0.16)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: 460,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                        TOYOTA &amp; FORD (MILLIONS)
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 8 }}>
                        COMMUTE FLEET
                      </div>
                    </div>
                    <Img
                      src={staticFile("media/nbe/red_sedan_cutout.png")}
                      style={{ width: 210, height: 150, objectFit: "contain" }}
                    />
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32 }}>
                    Global assembly giants shipping 4.4M to 9.6M vehicles every single fiscal year.
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "2px dashed rgba(250,250,247,0.22)", paddingTop: 14 }}>
                    THE MATH FLIPS OVERNIGHT IN CH02 →
                  </div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "FERRARI VOLUME", value: "13,640 CARS (1×)" },
                  { label: "FORD & TOYOTA", value: "322× TO 703× VOLUME" },
                  { label: "PER-CAR MATH", value: "WHO WINS THE RECEIPT?", accent: true },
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
