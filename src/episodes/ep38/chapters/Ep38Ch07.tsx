import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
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
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp38Chapter,
} from "./chapterHelpers";

const CH07 = getEp38Chapter("ch07");
const B1 = getBeat(CH07, "b01_scarcity_economics_synthesis"); // 0..682 (682f)
const B2 = getBeat(CH07, "b02_buyer_psychology_payoff"); // 682..1323 (641f)
const B3 = getBeat(CH07, "b03_forward_curiosity_bridge"); // 1323..1929 (606f)

/** Beat 1 (682f): S0 broll_15 (185f) + S1 ink contrast (160f) + S2 resale callout-pin (150f) + S3 MarkerFlowDiagram (187f). */
const B1_S0_DUR = 185;
const B1_S1_DUR = 160;
const B1_S2_DUR = 150;
const B1_S3_DUR = Math.max(90, B1.durationFrames - B1_S0_DUR - B1_S1_DUR - B1_S2_DUR); // 187f

/** Beat 2 (641f): S0 broll_14 split (190f) + S1 3-pillar pricing power (190f) + S2 -112 cars crimson (105f) + S3 z-depth SCARCITY (156f). */
const B2_S0_DUR = 190;
const B2_S1_DUR = 190;
const B2_S2_DUR = 105;
const B2_S3_DUR = Math.max(90, B2.durationFrames - B2_S0_DUR - B2_S1_DUR - B2_S2_DUR); // 156f

/** Beat 3 (606f): S0 broll_02 (185f) + S1 cream Paris vs Maranello bridge (140f) + S2 crimson End-Screen Curiosity Bridge (281f). */
const B3_S0_DUR = 185;
const B3_S1_DUR = 140;
const B3_S2_DUR = Math.max(120, B3.durationFrames - B3_S0_DUR - B3_S1_DUR); // 281f

/**
 * 3 unique disjoint Ch07 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch06:
 * B1_S0(185, broll_15_supercar_convoy) + B2_S0(190, broll_14_cash_counting) + B3_S0(185, broll_02_showroom_coupe)
 * = 560f (29.0% of 1929f).
 */
export const brollDurationFrames = 560;

export const Ep38Ch07: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + B1_S0_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + B1_S0_DUR + B1_S1_DUR + B1_S2_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B1.startFrame + B1_S0_DUR + B1_S1_DUR + B1_S2_DUR + 12, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + B2_S0_DUR + B2_S1_DUR + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + B2_S0_DUR + B2_S1_DUR + B2_S2_DUR + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + B2_S0_DUR + B2_S1_DUR + B2_S2_DUR + 8, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
    { frame: B3.startFrame + B3_S0_DUR + B3_S1_DUR + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + B3_S0_DUR + B3_S1_DUR + 12, src: "audio/sfx/paper_snap.wav", volume: 0.18, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        silenceDips={[
          {
            startFrame: B2.startFrame + B2_S0_DUR + B2_S1_DUR + B2_S2_DUR - 10,
            endFrame: B2.startFrame + B2_S0_DUR + B2_S1_DUR + B2_S2_DUR,
            fadeFrames: 4,
          },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_scarcity_economics_synthesis (0..682, 682f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <SplitFootageDesk
          src="media/ep38/broll/broll_15_supercar_convoy.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · THE REAL PRICE OF SAYING NO"
          badgeText="UPSIDE DOWN"
          badgeSub="Mass automakers need scale as oxygen; Ferrari turns restraint into margin."
          playbackRate={0.86}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep38/red_supercar_cutout.png"
            label="OPPOSITE FLYWHEEL"
            sublabel="Cap 13,640 → 30% EBIT!"
            position="top-right"
            stickerSize={166}
            startFrame={-6}
            durationFrames={B1_S0_DUR + 16}
            seed={3871}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR} durationInFrames={B1_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3872}>
              <SafeKicker label="TWO AUTO PLAYBOOKS · VOLUME OXYGEN VS. GUARDED SCARCITY" tone="red" />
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
                    minHeight: 400,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.6, color: "rgba(250,250,247,0.72)" }}>
                      MASS AUTO PLAYBOOK · SCALE AS OXYGEN
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 700, color: "#FAFAF7", lineHeight: 0.98, marginTop: 10 }}>
                      PUSH MILLIONS TO PAY PLANTS
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.86)", lineHeight: 1.34, marginTop: 14 }}>
                      Razor-thin margins force factories to keep rolling. The moment buyers hesitate, dealers slash sticker prices and wreck used values.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                    TOYOTA 7.4% · FORD ADJ 3.6% · PORSCHE 1.1%
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                    borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "28px 34px",
                    minHeight: 400,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.6, color: NBE_SURFACES.ink.accentText }}>
                      MARANELLO PLAYBOOK · OPPOSITE FLYWHEEL
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 700, color: NBE_SURFACES.ink.accentText, lineHeight: 0.98, marginTop: 10 }}>
                      HOLD OUTPUT NEAR 13,640
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.34, marginTop: 14 }}>
                      By capping deliveries and keeping a two-year waitlist into 2028, Maranello protects secondary resale so every car stays a collectible.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                    FY25 29.5% → 9M 26 30.2% EBIT · €32M NET DEBT
                  </div>
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/nbe/red_sedan_cutout.png"
                tag="THE DEALER DISCOUNT SPIRAL"
                caption="Mass-market dealer markdowns destroy residual value; Maranello's cap locks in secondary resale floors."
                left={88}
                bottom={246}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/ep38/red_supercar_cutout.png"
                items={[
                  { label: "MASS AUTO", value: "DISCOUNT STICKERS → WRECK RESALE" },
                  { label: "FERRARI CAP", value: "13,640 UNITS → DEFEND RESALE", accent: true },
                  { label: "ORDER BOOK", value: "~2+ YEARS (INTO 2028)", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR + B1_S1_DUR} durationInFrames={B1_S2_DUR}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3873}>
            <SafeKicker label="GUARDED COLLECTIBLE FLOOR · HOW MARANELLO DEFENDS RESALE" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/cpo_wax_seal_cutout.png"
              cutoutWidth={490}
              rotationDeg={-3}
              x={186}
              y={224}
              startFrame={-10}
              callouts={[
                {
                  fromX: 1125,
                  fromY: 274,
                  toX: 730,
                  toY: 348,
                  label: "FERRARI CLASSICHE",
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
                  label: "24-MO APPROVED CPO",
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
                  label: "~84% REPEAT OWNERS",
                  noteX: 1155,
                  noteY: 614,
                  curveOffset: 16,
                  startFrame: 0,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep38/red_supercar_cutout.png"
              items={[
                { label: "EXISTING OWNERS", value: "74% → 81% → ~84% (FY25)", accent: true },
                { label: "COLLECTOR SUPPORT", value: "CLASSICHE · 24-MO CPO · 7-YR CARE" },
                { label: "RESULT", value: "SECONDARY PRICES STAY FIRM", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR + B1_S1_DUR + B1_S2_DUR} durationInFrames={B1_S3_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3874}>
              <SafeKicker label="THE FERRARI SCARCITY FLYWHEEL · FULL 4-STEP SYNTHESIS" tone="red" />
              <MarkerFlowDiagram
                title="THE FERRARI *SCARCITY FLYWHEEL* (FY25 FORM 20-F)"
                subtitle="Holding supply near 13,640 cars defends secondary resale, unlocks >20% bespoke add-ons, and funds a 30% EBIT fortress"
                layout="horizontal"
                nodes={[
                  { id: "cap", label: "1. CAP 13.6K", sub: "13,640 quota" },
                  { id: "resale", label: "2. DEFEND RESALE", sub: "Collectible floor" },
                  { id: "bespoke", label: "3. +20% BESPOKE", sub: "100% tailored", isRed: true },
                  { id: "ebit", label: "4. 30% EBIT", sub: "€32M net debt", isRed: true },
                ]}
                edges={[
                  { from: "cap", to: "resale", label: "2-YR WAITLIST" },
                  { from: "resale", to: "bespoke", label: "PRICING POWER", isRed: true },
                  { from: "bespoke", to: "ebit", label: "€1.54B FCF", isRed: true },
                  { from: "ebit", to: "cap", label: "ZERO DEBT PRESSURE" },
                ]}
                surface="cream"
                x={88}
                y={168}
                width={1744}
                height={545}
                startFrame={-12}
                seed={3874}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/vault_wheel_cutout.png"
                items={[
                  { label: "STEP 1 → 2", value: "CAP 13,640 → GUARDED RESALE" },
                  { label: "STEP 3", value: "+20% BESPOKE PERSONALIZATION", accent: true },
                  { label: "STEP 4", value: "30.2% EBIT & €32M NET DEBT", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_buyer_psychology_payoff (682..1323, 641f) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <SplitFootageDesk
          src="media/ep38/broll/broll_14_cash_counting.mp4"
          mode="split"
          side="left"
          kicker="BUYER PSYCHOLOGY · PROTECTED RESALE"
          markerNote="Firm resale eases the bespoke sticker sting!"
          playbackRate={0.84}
          brightness={1.04}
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
                padding: "18px 24px",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                WHY COLLECTORS PAY FOR TAILOR MADE
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                BESPOKE PAINT &amp; HAND-STITCHED CABINS
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ backgroundColor: "#FFFFFF", border: `2.5px solid ${NBE_COLORS.ink}`, padding: "18px 22px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  FY25 FORM 20-F · EVERY CAR UNIQUE
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4, lineHeight: 1.02 }}>
                  100% PERSONALIZED DELIVERIES
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  When used values hold firm, buyers feel far less sting adding custom paint and leather.
                </div>
              </div>

              <div style={{ backgroundColor: "#FFFFFF", border: `3px solid ${NBE_COLORS.red}`, borderTop: `8px solid ${NBE_COLORS.red}`, padding: "18px 22px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  PERSONALIZATION SHARE OF CAR REVENUE
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4, lineHeight: 1.02 }}>
                  ~20% → &gt;20% (Q2–Q3 2026)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Backed by Maranello&apos;s new paint shop plus 2027 Tokyo &amp; L.A. Tailor Made hubs.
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
                src={staticFile("media/ep38/tailor_swatch_cutout.png")}
                style={{ width: 88, height: 70, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  RESALE CONFIDENCE = MARGIN FUEL
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Protected resale turns option sheets into pure operating margin.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_S0_DUR} durationInFrames={B2_S1_DUR}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3875}>
            <SafeKicker label="WHAT PRICING POWER FUNDS · THREE SELF-REINFORCING PILLARS" tone="red" />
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
                  tag: "PILLAR 01 · GLOBAL HALO",
                  title: "FORMULA ONE",
                  stat: "€820M (+22.4%)",
                  body: "Commercial rights and sponsors help fund racing in front of 400M+ global tifosi.",
                  accent: false,
                },
                {
                  tag: "PILLAR 02 · BESPOKE CRAFT",
                  title: "CUSTOM WORKSHOPS",
                  stat: ">20% OPTION MIX",
                  body: "New Maranello paint lines and Tailor Made hubs lift average revenue to €524k/car.",
                  accent: true,
                },
                {
                  tag: "PILLAR 03 · BALANCE SHEET",
                  title: "CASH FORTRESS",
                  stat: "€32M NET DEBT",
                  body: "€1.54B industrial free cash flow funds €943M CapEx with almost zero net industrial debt.",
                  accent: true,
                },
              ].map((col) => (
                <div
                  key={col.tag}
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderTop: `9px solid ${col.accent ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    padding: "26px 28px",
                    minHeight: 385,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 18px 36px rgba(17,17,17,0.10)",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 14,
                        fontWeight: 800,
                        letterSpacing: 1.6,
                        color: col.accent ? NBE_COLORS.red : NBE_COLORS.muted,
                      }}
                    >
                      {col.tag}
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: 48,
                        fontWeight: 800,
                        color: NBE_COLORS.ink,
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
                        color: NBE_COLORS.inkSoft,
                        lineHeight: 1.32,
                        marginTop: 12,
                      }}
                    >
                      {col.body}
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 18,
                      fontWeight: 800,
                      color: col.accent ? NBE_COLORS.red : NBE_COLORS.ink,
                      borderTop: "2px dashed rgba(17,17,17,0.22)",
                      paddingTop: 12,
                    }}
                  >
                    {col.stat}
                  </div>
                </div>
              ))}
            </div>

            <CutoutSpecimenStrip
              src="media/ep38/tailor_swatch_cutout.png"
              tag="SCARCITY → PRICING POWER → SELF-FUNDED MOAT"
              caption="Every pillar feeds the next without forcing Maranello to chase mass-market factory volume."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_wheel_cutout.png"
              items={[
                { label: "BRAND & F1", value: "€820M (+22.4% YOY)" },
                { label: "TAILOR MADE", value: "100% PERSONALIZED (>20%)", accent: true },
                { label: "NET IND. DEBT", value: "ONLY €32M (€1.54B FCF)", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_S0_DUR + B2_S1_DUR} durationInFrames={B2_S2_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3876}>
              <SafeKicker label="THE FY25 TWIST · SAYING NO PROTECTED THE ENGINE" tone="ink" />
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
                  tag="FY25 SHIPMENT CHANGE"
                  sub="13,752 → 13,640 cars (-0.8%)"
                  accent="ink"
                  width={510}
                  startFrame={-12}
                >
                  <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                    -112 CARS
                  </RedPenWrap>
                </HeroMetricCard>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderLeft: `10px solid ${NBE_COLORS.ink}`,
                    padding: "30px 36px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: 14,
                    boxShadow: "0 20px 44px rgba(0,0,0,0.32)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                    SAYING NO DIDN&apos;T COST FERRARI MONEY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12 }}>
                    Shipping 112 fewer cars lifted revenue +7.0%, grew EBIT +11.8%, and defended the 30% margin engine.
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                    That exact restraint is how one single Ferrari out-earns 67 Toyotas on audited filings.
                  </div>
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/nbe/vault_wheel_cutout.png"
                tag="THE 20-F PROOF · FEWER CARS, HIGHER PROFIT"
                caption="FY25: -112 units, +€469M revenue, +€222M EBIT. 9M 2026: -3.0% units, +7% EBIT (30.2% margin)."
                left={88}
                bottom={246}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/ep38/red_supercar_cutout.png"
                items={[
                  { label: "FY25 VOLUME", value: "-112 CARS (-0.8%)" },
                  { label: "FY25 EBIT GROWTH", value: "+11.8% (€2,110M)", accent: true },
                  { label: "PROFIT RATIO", value: "1 FERRARI = 67 TOYOTAS", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* STRICTLY NO EvidenceHighlightCard in this z-depth-sandwich Sequence! */}
      <Sequence from={B2.startFrame + B2_S0_DUR + B2_S1_DUR + B2_S2_DUR} durationInFrames={B2_S3_DUR}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3877}>
              <SafeKicker label="THE MARANELLO VERDICT · 1 FERRARI = 67 TOYOTAS" tone="red" />
              <CutoutStage
                mode="z-depth-sandwich"
                cutoutSrc="media/ep38/red_supercar_cutout.png"
                backgroundWord="SCARCITY"
                backgroundWordColor={NBE_SURFACES.ink.accentText}
                x={88}
                y={136}
                width={1744}
                height={660}
                cutoutWidth={700}
                rotationDeg={-2.5}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/vault_wheel_cutout.png"
                items={[
                  { label: "FY25 DISCIPLINE", value: "-112 CARS PROTECTED 30% MARGINS", accent: true },
                  { label: "AUDITED MULTIPLIER", value: "1 FERRARI = 67 TOYOTAS", accent: true },
                  { label: "PER-CAR EBIT", value: "€154,671 ($174,779)" },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_forward_curiosity_bridge (1323..1929, 606f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <SplitFootageDesk
          src="media/ep38/broll/broll_02_showroom_coupe.mp4"
          mode="fullbleed"
          kicker="DELIBERATE REFUSAL · BEYOND MARANELLO"
          badgeText="DISPLAY ONLY"
          badgeSub="Walk into a Parisian flagship with cash ready — the same gatekeeping math."
          playbackRate={0.86}
          brightness={1.04}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1160}
            y={236}
            width={620}
            height={320}
            label="NEXT: >40% WAITLIST MATH"
            color={NBE_COLORS.red}
            startFrame={4}
            durationFrames={B3_S0_DUR - 6}
            seed={3878}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_S0_DUR} durationInFrames={B3_S1_DUR}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3879}>
            <SafeKicker label="THE SAME GATEKEEPING MATH · MARANELLO TO PARIS" tone="red" />
            <div style={{ position: "absolute", left: 88, right: 88, top: 184 }}>
              <EditorialHeadlineReveal
                text="Display Only: *Deliberate Refusal* Beyond Supercars"
                fontSize={52}
                color={NBE_COLORS.ink}
                italicColor={NBE_COLORS.red}
                startFrame={-12}
              />
            </div>

            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 282,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 36,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `9px solid ${NBE_COLORS.ink}`,
                  padding: "26px 32px",
                  minHeight: 340,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 18px 36px rgba(17,17,17,0.10)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.6 }}>
                    CASE 01 · MARANELLO, ITALY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 10 }}>
                    30.2% OPERATING MARGIN
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 12 }}>
                    Capped 13,640 deliveries, an 84% repeat-owner allocation ladder, and a waitlist stretching into 2028.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 12 }}>
                  FERRARI N.V. · FY25 20-F &amp; 9M 26 6-K
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `9px solid ${NBE_COLORS.red}`,
                  padding: "26px 32px",
                  minHeight: 340,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 18px 36px rgba(17,17,17,0.10)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.6 }}>
                    CASE 02 · PARISIAN FLAGSHIP BOUTIQUE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 0.98, marginTop: 10 }}>
                    &gt;40% LUXURY WAITLIST MATH
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 12 }}>
                    Walk in with cash ready and clerks still tell you the handbag is display only — hidden spending ladders push EBIT past 40%.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, borderTop: "2px dashed rgba(215,38,30,0.32)", paddingTop: 12 }}>
                  HERMÈS FY25: 41.0% RECURRING EBIT
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/watch_box_cutout.png"
              tag="HIDDEN SPENDING LADDERS"
              caption="Next: see how another luxury house turns deliberate refusal into 40%+ operating margins."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep38/tailor_swatch_cutout.png"
              items={[
                { label: "FERRARI ENGINE", value: "30.2% EBIT (ALLOCATION CAP)" },
                { label: "PARISIAN HOUSE", value: "41.0% EBIT (DISPLAY ONLY)", accent: true },
                { label: "UP NEXT", value: "THE >40% WAITLIST BREAKDOWN →", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== CRIMSON END-SCREEN CURIOSITY BRIDGE (1648..1929, 281f) ==================== */}
      {/* Zero closed essay wraps · Clean empty 16:9 YouTube End-Screen target zone on right + LowerLedgerAnchor */}
      <Sequence from={B3.startFrame + B3_S0_DUR + B3_S1_DUR} durationInFrames={B3_S2_DUR}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3880}>
              <SafeKicker label="CONTINUE THE SCARCITY AUDIT · NEXT BREAKDOWN ON SCREEN" tone="ink" />

              {/* Left Column: Crisp Curiosity Teaser Card with EditorialHeadlineReveal */}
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
                    NEXT CASE FILE · LUXURY GATEKEEPING ECONOMICS
                  </div>
                  <div style={{ marginTop: 14 }}>
                    <EditorialHeadlineReveal
                      text="Display Only: The *>40% Luxury* Waitlist Math"
                      fontSize={46}
                      fontWeight={900}
                      lineHeight={1.08}
                      color={NBE_COLORS.ink}
                      italicColor={NBE_COLORS.red}
                      startFrame={-12}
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
                    Walk into a flagship Parisian boutique with cash in hand and the handbag is still display only — see how hidden spending ladders push margins past 40%.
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
                    CLICK THE BREAKDOWN ON YOUR RIGHT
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
                src="media/ep38/tailor_swatch_cutout.png"
                tag="FERRARI 30% → LUXURY >40%"
                caption="Same gatekeeping math — hidden spending ladders that turn deliberate refusal into 41% margins."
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
                    UP NEXT · LUXURY WAITLIST AUDIT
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
                  <span>&gt;40% LUXURY MARGIN CASE FILE</span>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/ep38/red_supercar_cutout.png"
                items={[
                  { label: "MARANELLO MOAT", value: "1 FERRARI = 67 TOYOTAS" },
                  { label: "PARISIAN PARALLEL", value: "DISPLAY ONLY GATEKEEPING", accent: true },
                  { label: "NEXT BREAKDOWN", value: ">40% SPENDING LADDERS →", accent: true },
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
