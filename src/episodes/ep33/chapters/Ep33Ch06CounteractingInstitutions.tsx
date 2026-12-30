import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import {
  ContrastPenTag,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  MarkerDonutChart,
  MarkerFlowDiagram,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp33Chapter,
} from "./chapterHelpers";

const CH06 = getEp33Chapter("ch06");
const B1 = getBeat(CH06, "b01_akerlof_four_fixes"); // 0..413 (413f)
const B2 = getBeat(CH06, "b02_cpo_premium"); // 413..953 (540f)
const B3 = getBeat(CH06, "b03_carfax_records"); // 953..1412 (459f)
const B4 = getBeat(CH06, "b04_lemon_laws_shield"); // 1412..1933 (521f)

/** Beat 1 (413f): broll_09 mechanic multimeter (152f) + cream MarkerFlowDiagram 4 fixes + LowerLedgerAnchor (261f). */
const S1_A = 152;
const S1_B = Math.max(60, B1.durationFrames - S1_A); // 261f

/** Beat 2 (540f): broll_11 counting cash (148f) + ink MarkerDonutChart CPO share (200f) + crimson CutoutStage wax seal (192f). */
const S2_A = 148;
const S2_B = 200;
const S2_C = Math.max(60, B2.durationFrames - S2_A - S2_B); // 192f

/** Beat 3 (459f): broll_10 diagnostic bench (148f) + cream DeskCameraCanvas CARFAX network (311f). */
const S3_A = 148;
const S3_B = Math.max(60, B3.durationFrames - S3_A); // 311f

/** Beat 4 (521f): broll_14 gavel & legal desk (148f) + cream EvidenceHighlightCard (195f) + ink CutoutStage gavel (178f). */
const S4_A = 148;
const S4_B = 195;
const S4_C = Math.max(60, B4.durationFrames - S4_A - S4_B); // 178f

/**
 * 4 unique allocated Ch06 daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch05 or Ch07:
 * S1_A(152, broll_09) + S2_A(148, broll_11) + S3_A(148, broll_10) + S4_A(148, broll_14)
 * = 596f (30.8% of 1933f).
 */
export const brollDurationFrames = 596;

export const Ep33Ch06CounteractingInstitutions: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + S2_B + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + S2_B + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + S4_B + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4_A + S4_B + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        bgmMode="master"
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_akerlof_four_fixes (0..413) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_09.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · AKERLOF'S COUNTERACTING INSTITUTIONS"
          badgeText="4 MARKET SHIELDS"
          badgeSub="Real industries escape collapse by pushing defect risk back onto sellers."
          playbackRate={0.9}
          brightness={1.14}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cpo_wax_seal_cutout.png"
            label="AKERLOF SEC. IV"
            sublabel="Market survival manual!"
            position="top-right"
            stickerSize={174}
            startFrame={-8}
            durationFrames={S1_A + 20}
            seed={3361}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3362}>
              <SafeKicker label="AKERLOF (1970, QJE PP. 499–500) · COUNTERACTING INSTITUTIONS" tone="red" />
              <MarkerFlowDiagram
                title="FOUR INSTITUTIONS THAT *FIGHT* LEMON FEAR"
                subtitle="Akerlof (1970) Sec. IV — markets survive asymmetry by binding the seller to hidden quality"
                layout="horizontal"
                nodes={[
                  { id: "warranties", label: "WARRANTIES", sub: "Risk shifts to seller", isRed: true },
                  { id: "brand", label: "BRAND TRUST", sub: "Reputation at stake" },
                  { id: "inspect", label: "INSPECTIONS", sub: "3rd-party records" },
                  { id: "laws", label: "LEMON LAWS", sub: "Statutory buyback", isRed: true },
                ]}
                edges={[
                  { from: "warranties", to: "brand", label: "Signals Quality", isRed: true },
                  { from: "brand", to: "inspect", label: "Audits History" },
                  { from: "inspect", to: "laws", label: "Legal Floor", isRed: true },
                ]}
                surface="cream"
                x={88}
                y={172}
                width={1744}
                height={446}
                startFrame={-12}
                seed={3362}
              />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 656,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr 1fr",
                  gap: 20,
                }}
              >
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `2px solid ${NBE_COLORS.ink}`, borderTop: `6px solid ${NBE_COLORS.red}`, padding: "14px 18px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.red }}>1. GUARANTEES</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 17, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4 }}>Factory warranties move repair cost back to sellers.</div>
                </div>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `2px solid ${NBE_COLORS.ink}`, borderTop: `6px solid ${NBE_COLORS.ink}`, padding: "14px 18px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted }}>2. BRAND NAMES</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 17, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4 }}>Repeat buyers punish cheaters via lost brand equity.</div>
                </div>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `2px solid ${NBE_COLORS.ink}`, borderTop: `6px solid ${NBE_COLORS.ink}`, padding: "14px 18px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted }}>3. DATA &amp; CHECKS</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 17, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4 }}>Independent VIN archives shrink the buyer blindfold.</div>
                </div>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `2px solid ${NBE_COLORS.ink}`, borderTop: `6px solid ${NBE_COLORS.red}`, padding: "14px 18px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.red }}>4. LEGAL RULES</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 17, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4 }}>Federal &amp; state laws mandate buybacks on lemons.</div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cpo_wax_seal_cutout.png"
                items={[
                  { label: "RISK TRANSFER", value: "FACTORY WARRANTIES", accent: true },
                  { label: "INDEPENDENT AUDIT", value: "CARFAX & INSPECTIONS" },
                  { label: "BUYER FLOOR", value: "STATE LEMON LAWS", accent: true },
                ]}
                bottom={108}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_cpo_premium (413..953) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={S2_A}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_11.mp4"
          mode="fullbleed"
          kicker="CERTIFIED PRE-OWNED (CPO) · THE MARKET PRICE OF TRUST"
          playbackRate={0.9}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="U.S. CPO BENCHMARK (2025)"
            unitLabel="COX / iSEECARS"
            bars={[
              { label: "Retail Used Share", value: 15.5, displayValue: "15.5%" },
              { label: "CPO Trust Premium", value: 3.6, displayValue: "+3.6%", isRed: true },
              { label: "YoY Volume Growth", value: 2.1, displayValue: "+2.1%" },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={-8}
            durationFrames={S2_A + 20}
          />
          <ContrastPenTag
            text="Buyers pay +3.6% (~$1,750) just to erase lemon fear!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={4}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A} durationInFrames={S2_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3363}>
              <SafeKicker label="COX AUTOMOTIVE (2025) & iSEECARS (>1M CARS) · CPO AUDIT" tone="red" />
              <MarkerDonutChart
                title="U.S. RETAIL USED CARS: *15.5% CPO* SHARE"
                subtitle="2.61M certified vehicles sold in 2025 (+2.1% YoY) — carrying a +3.6% trust premium over uncertified peers"
                centerLabel="15.5%"
                centerSub="2.61M CPO"
                slices={[
                  { label: "Certified Pre-Owned (+3.6% Premium)", value: 15.5, displayValue: "2.61M (15.5%)", isRed: true },
                  { label: "Uncertified Retail Used Sales", value: 84.5, displayValue: "84.5%" },
                ]}
                surface="ink"
                x={140}
                y={174}
                width={1640}
                height={620}
                startFrame={-12}
                seed={3363}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cpo_wax_seal_cutout.png"
                items={[
                  { label: "2025 U.S. CPO SALES", value: "2.61M (+2.1% YOY)", accent: true },
                  { label: "RETAIL USED SHARE", value: "15.5% (14–16.5%)" },
                  { label: "TRUST PREMIUM", value: "+3.6% (~$1,750)", accent: true },
                ]}
                bottom={108}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A + S2_B} durationInFrames={S2_C}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3364}>
              <SafeKicker label="FACTORY CERTIFICATION SEAL · PEACE OF MIND PRICED IN" tone="ink" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/nbe/cpo_wax_seal_cutout.png"
                cutoutWidth={450}
                rotationDeg={-4}
                x={280}
                y={248}
                startFrame={-10}
                callouts={[
                  {
                    fromX: 1180,
                    fromY: 268,
                    toX: 745,
                    toY: 335,
                    label: "2.61M CPO SALES (2025)",
                    noteX: 1210,
                    noteY: 238,
                    curveOffset: -22,
                    startFrame: -8,
                  },
                  {
                    fromX: 1180,
                    fromY: 468,
                    toX: 750,
                    toY: 472,
                    label: "+3.6% TRUST PREMIUM",
                    noteX: 1210,
                    noteY: 438,
                    curveOffset: -8,
                    startFrame: -2,
                  },
                  {
                    fromX: 1180,
                    fromY: 664,
                    toX: 745,
                    toY: 600,
                    label: "FACTORY BACKED WARRANTY",
                    noteX: 1210,
                    noteY: 634,
                    curveOffset: 22,
                    startFrame: 4,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "CPO MECHANISM", value: "INSPECT + CERTIFY" },
                  { label: "AVERAGE UPCHARGE", value: "+3.6% (~$1.7K–$1.8K)", accent: true },
                  { label: "MARKET ROLE", value: "ERASES LEMON FEAR" },
                ]}
                bottom={108}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_carfax_records (953..1412) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_10.mp4"
          mode="fullbleed"
          kicker="INDEPENDENT DATA NETWORKS · SHRINKING THE BUYER BLINDFOLD"
          badgeText="35B+ RECORDS"
          badgeSub="Launched in 1984 vs. odometer rollbacks—now checking floods & salvage crashes."
          playbackRate={0.9}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/thermal_receipt_cutout.png"
            label=">151,000 SOURCES"
            sublabel="DMVs, police & shops!"
            position="top-right"
            stickerSize={174}
            startFrame={-8}
            durationFrames={S3_A + 20}
            seed={3365}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <DeskCameraCanvas
            worldWidth={2040}
            worldHeight={1160}
            keyframes={[
              { frame: 0, fx: 1012, fy: 576, zoom: 1.0 },
              { frame: Math.round(S3_B * 0.5), fx: 1020, fy: 580, zoom: 1.028 },
              { frame: S3_B, fx: 1028, fy: 582, zoom: 1.012 },
            ]}
          >
            <GraphPaperDesk surface="cream">
              <div style={{ position: "absolute", left: 60, top: 40, width: 1920, height: 1080 }}>
                <SafeKicker label="CARFAX VEHICLE HISTORY NETWORK (EST. 1984) · AUDIT DOSSIER" tone="red" left={96} />
                <div
                  style={{
                    position: "absolute",
                    left: 96,
                    top: 204,
                    width: 1724,
                    height: 590,
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: 28,
                  }}
                >
                  <div
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `2.5px solid ${NBE_COLORS.ink}`,
                      borderTop: `9px solid ${NBE_COLORS.ink}`,
                      padding: "24px 28px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "0 20px 40px rgba(17,17,17,0.12)",
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.4 }}>
                        1. LAUNCHED · COLUMBIA, MO
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.96 }}>
                          1984
                        </div>
                        <Img
                          src={staticFile("media/nbe/thermal_receipt_cutout.png")}
                          style={{ width: 132, height: 112, objectFit: "contain", filter: "drop-shadow(0 10px 18px rgba(17,17,17,0.2))" }}
                        />
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 8 }}>
                        ANTI-ODOMETER FRAUD
                      </div>
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.28 }}>
                      Built to expose rolled-back odometers before buyers signed blind on used sedans.
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `2.5px solid ${NBE_COLORS.ink}`,
                      borderTop: `9px solid ${NBE_COLORS.red}`,
                      padding: "24px 28px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "0 20px 40px rgba(17,17,17,0.12)",
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.4 }}>
                        2. ARCHIVE SCALE · CARFAX
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.96 }}>
                          35B+
                        </div>
                        <Img
                          src={staticFile("media/ep33/red_sedan_cutout.png")}
                          style={{ width: 136, height: 112, objectFit: "contain", filter: "drop-shadow(0 10px 18px rgba(17,17,17,0.2))" }}
                        />
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red, marginTop: 8 }}>
                        35–40 BILLION RECORDS
                      </div>
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.28 }}>
                      Checks in seconds whether a gleaming car survived a flood or salvage crash.
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `2.5px solid ${NBE_COLORS.ink}`,
                      borderTop: `9px solid ${NBE_COLORS.muted}`,
                      padding: "24px 28px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "0 20px 40px rgba(17,17,17,0.12)",
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.4 }}>
                        3. REPORTING NETWORK
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.96 }}>
                          151K+
                        </div>
                        <Img
                          src={staticFile("media/nbe/rubber_stamp_cutout.png")}
                          style={{ width: 132, height: 112, objectFit: "contain", filter: "drop-shadow(0 10px 18px rgba(17,17,17,0.2))" }}
                        />
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 8 }}>
                        PUBLIC &amp; SHOP FEEDS
                      </div>
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.28 }}>
                      Draws from state DMVs, police and fire logs, repair shops, and auto auctions.
                    </div>
                  </div>
                </div>

                <LowerLedgerAnchor
                  cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                  items={[
                    { label: "FOUNDED", value: "1984 (ODOMETERS)" },
                    { label: "VEHICLE ARCHIVE", value: "35B+ RECORDS", accent: true },
                    { label: "DATA FEEDS", value: ">151,000 SOURCES" },
                  ]}
                  bottom={108}
                />
              </div>
            </GraphPaperDesk>
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 4: b04_lemon_laws_shield (1412..1933) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_14.mp4"
          mode="fullbleed"
          kicker="STATUTORY BUYER FLOOR · FEDERAL & STATE LEMON LAWS"
          badgeText="1975 → 1982"
          badgeSub="Federal warranty rules and state buybacks put a legal floor under every lot."
          playbackRate={0.9}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gavel_cutout.png"
            label="MANDATORY BUYBACK"
            sublabel="Legal shield for buyers!"
            position="top-right"
            stickerSize={176}
            startFrame={-8}
            durationFrames={S4_A + 20}
            seed={3366}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3367}>
              <SafeKicker label="STATUTORY TIMELINE · 15 U.S.C. 2301 & CONNECTICUT (1982)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="FEDERAL & STATE WARRANTY STATUTES · U.S. AUTO PROTECTION"
                filingMeta="MAGNUSON-MOSS WARRANTY ACT (1975) · CONNECTICUT AUTO LEMON LAW (JUNE 4, 1982)"
                excerptLines={[
                  {
                    text: "Congress passed the federal Magnuson-Moss Warranty Act (1975, 15 U.S.C. 2301), mandating plain written warranty disclosure and consumer fee-shifting.",
                    highlightPhrase: "Magnuson-Moss Warranty Act (1975",
                    highlightColor: "red",
                    highlightFrame: -4,
                  },
                  {
                    text: "On June 4, 1982, Connecticut enacted America's first state auto Lemon Law, forcing automakers to replace or buy back chronically defective vehicles.",
                    highlightPhrase: "America's first state auto Lemon Law",
                    highlightColor: "red",
                    highlightFrame: 12,
                  },
                ]}
                marginNote="Can't erase the curb hit—yet keeps used cars moving!"
                x={140}
                y={166}
                width={1640}
                startFrame={-10}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/gavel_cutout.png"
                items={[
                  { label: "FEDERAL STATUTE", value: "MAGNUSON-MOSS (1975)" },
                  { label: "FIRST STATE LAW", value: "CONNECTICUT (1982)", accent: true },
                  { label: "CA PRECURSOR", value: "SONG-BEVERLY (1970)" },
                ]}
                bottom={108}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A + S4_B} durationInFrames={S4_C}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3368}>
              <SafeKicker label="THE LEGAL FLOOR · KEEPING THE USED-CAR MARKET MOVING" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/nbe/gavel_cutout.png"
                cutoutWidth={480}
                rotationDeg={-4}
                x={260}
                y={258}
                startFrame={-10}
                callouts={[
                  {
                    fromX: 1180,
                    fromY: 270,
                    toX: 755,
                    toY: 345,
                    label: "1975 FEDERAL WARRANTY ACT",
                    noteX: 1210,
                    noteY: 240,
                    curveOffset: -22,
                    startFrame: -8,
                  },
                  {
                    fromX: 1180,
                    fromY: 468,
                    toX: 760,
                    toY: 485,
                    label: "1982 CT LEMON LAW",
                    noteX: 1210,
                    noteY: 438,
                    curveOffset: -8,
                    startFrame: -2,
                  },
                  {
                    fromX: 1180,
                    fromY: 662,
                    toX: 755,
                    toY: 610,
                    label: "MANDATORY BUYBACK FLOOR",
                    noteX: 1210,
                    noteY: 632,
                    curveOffset: 22,
                    startFrame: 4,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cpo_wax_seal_cutout.png"
                items={[
                  { label: "CPO VOLUME", value: "2.61M (+3.6%)" },
                  { label: "CARFAX ARCHIVE", value: "35B+ RECORDS" },
                  { label: "STATUTORY FLOOR", value: "LEMON BUYBACKS", accent: true },
                ]}
                bottom={108}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
