import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import {
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp34Chapter,
} from "./chapterHelpers";

const CH06 = getEp34Chapter("ch06");
const B1 = getBeat(CH06, "b01_ovation_bankruptcies"); // 0..668 (668f)
const B2 = getBeat(CH06, "b02_souplantation_golden"); // 668..1180 (512f)
const B3 = getBeat(CH06, "b03_vegas_strip_collapse"); // 1180..1746 (566f)

/** Beat 1 (668f): broll_14 empty dining room (176f) + cream DeskCameraCanvas 4-chain dossier (264f) + ink EvidenceHighlightCard SEC S-4 (228f). */
const S1_A = 176;
const S1_B = 264;
const S1_C = Math.max(60, B1.durationFrames - S1_A - S1_B); // 228f

/** Beat 2 (512f): broll_13 fanning cash bills (174f) + ink EditorialBarChart chain contraction (338f). */
const S2_A = 174;
const S2_B = Math.max(60, B2.durationFrames - S2_A); // 338f

/** Beat 3 (566f): broll_07 dining room guests (176f) + cream SplitFlapCounterNBE 35 → 7 Strip collapse + grounded 3-era breakdown (390f). */
const S3_A = 176;
const S3_B = Math.max(60, B3.durationFrames - S3_A); // 390f

/**
 * 3 unique allocated Ch06 daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch05 or Ch07:
 * S1_A(176, broll_14) + S2_A(174, broll_13) + S3_A(176, broll_07) = 526f (30.1% of 1746f).
 */
export const brollDurationFrames = 526;

export const Ep34Ch06GreatBuffetExtinction: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + S1_B + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + S1_B + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3_A + 18, src: "audio/sfx/sfx_card_slap.wav", volume: 0.19, durationFrames: 16 },
    { frame: B3.startFrame + S3_A + 34, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 12, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_ovation_bankruptcies (0..668) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep34/broll/broll_14.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · THE GREAT BUFFET EXTINCTION"
          badgeText="675 → ZERO"
          badgeSub="America's biggest buffet empire vanished after four bankruptcies."
          playbackRate={0.88}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/red_storefront_cutout.png"
            label="BUFFETS INC."
            sublabel="4× Chapter 11!"
            position="top-right"
            stickerSize={176}
            startFrame={-8}
            durationFrames={S1_A + 20}
            seed={3461}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <DeskCameraCanvas
            worldWidth={2040}
            worldHeight={1160}
            keyframes={[
              { frame: 0, fx: 1016, fy: 578, zoom: 1.0 },
              { frame: Math.round(S1_B * 0.5), fx: 1020, fy: 580, zoom: 1.026 },
              { frame: S1_B, fx: 1024, fy: 582, zoom: 1.012 },
            ]}
          >
            <GraphPaperDesk surface="cream">
              <div style={{ position: "absolute", left: 60, top: 40, width: 1920, height: 1080 }}>
                <SafeKicker label="THE BUFFET EXTINCTION DOSSIER · SEC & BANKRUPTCY FILINGS" tone="red" left={96} />
                <div
                  style={{
                    position: "absolute",
                    left: 96,
                    top: 196,
                    width: 1728,
                    height: 590,
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr 1fr",
                    gap: 22,
                  }}
                >
                  <div
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `2.5px solid ${NBE_COLORS.ink}`,
                      borderTop: `9px solid ${NBE_COLORS.red}`,
                      padding: "22px 24px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "0 20px 40px rgba(17,17,17,0.12)",
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.3 }}>
                        1. BUFFETS INC. / OVATION
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.96 }}>
                          675 → 0
                        </div>
                        <Img
                          src={staticFile("media/nbe/red_storefront_cutout.png")}
                          style={{ width: 96, height: 90, objectFit: "contain", filter: "drop-shadow(0 8px 14px rgba(17,17,17,0.2))" }}
                        />
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 8 }}>
                        4× CHAPTER 11 ('08–'21)
                      </div>
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.28 }}>
                      Old Country, HomeTown &amp; Ryan&apos;s (~10,000 sq ft halls) ended at 0 U.S. units.
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `2.5px solid ${NBE_COLORS.ink}`,
                      borderTop: `9px solid ${NBE_COLORS.red}`,
                      padding: "22px 24px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "0 20px 40px rgba(17,17,17,0.12)",
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.3 }}>
                        2. SOUPLANTATION / ST
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.96 }}>
                          97 → 2
                        </div>
                        <Img
                          src={staticFile("media/nbe/gavel_cutout.png")}
                          style={{ width: 96, height: 90, objectFit: "contain", filter: "drop-shadow(0 8px 14px rgba(17,17,17,0.2))" }}
                        />
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 8 }}>
                        CH. 7 MAY '20 · 2 REVIVED
                      </div>
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.28 }}>
                      Garden Fresh liquidated 97 stores (~4,400 staff); new owners reopened just 2.
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `2.5px solid ${NBE_COLORS.ink}`,
                      borderTop: `9px solid ${NBE_COLORS.ink}`,
                      padding: "22px 24px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "0 20px 40px rgba(17,17,17,0.12)",
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.3 }}>
                        3. GOLDEN CORRAL
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.96 }}>
                          -30.4%
                        </div>
                        <Img
                          src={staticFile("media/ep34/buffet_plate_cutout.png")}
                          style={{ width: 96, height: 90, objectFit: "contain", filter: "drop-shadow(0 8px 14px rgba(17,17,17,0.2))" }}
                        />
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 8 }}>
                        500 → 348 UNITS (+7 SHUT '26)
                      </div>
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.28 }}>
                      Surviving leader still shrank from 500 stores (2015) alongside 7+ 2026 closures.
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `2.5px solid ${NBE_COLORS.ink}`,
                      borderTop: `9px solid ${NBE_COLORS.ink}`,
                      padding: "22px 24px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "0 20px 40px rgba(17,17,17,0.12)",
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.3 }}>
                        4. CICIS PIZZA
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.96 }}>
                          -58.6%
                        </div>
                        <Img
                          src={staticFile("media/nbe/thermal_receipt_cutout.png")}
                          style={{ width: 92, height: 90, objectFit: "contain", filter: "drop-shadow(0 8px 14px rgba(17,17,17,0.2))" }}
                        />
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 8 }}>
                        650 → 269 (CH. 11 '21)
                      </div>
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.28 }}>
                      Fell through a $82M Chapter 11 bankruptcy, shedding more than half its stores.
                    </div>
                  </div>
                </div>

                <LowerLedgerAnchor
                  cutoutSrc="media/nbe/gavel_cutout.png"
                  items={[
                    { label: "BUFFETS INC. PEAK", value: "675 → 0 UNITS", accent: true },
                    { label: "SOUPLANTATION", value: "97 → 0 (2 REVIVED)" },
                    { label: "GOLDEN CORRAL / CICIS", value: "-30.4% / -58.6%", accent: true },
                  ]}
                  bottom={104}
                />
              </div>
            </GraphPaperDesk>
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A + S1_B} durationInFrames={S1_C}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3462}>
              <SafeKicker label="SEC FORM S-4 & FY08 10-K · BUFFETS HOLDINGS INC." tone="red" />
              <EvidenceHighlightCard
                sourceHeader="BUFFETS HOLDINGS INC. · SEC FORM S-4 & BANKRUPTCY FILINGS"
                filingMeta="OLD COUNTRY BUFFET · HOMETOWN BUFFET · RYAN'S · NOV 2006 MERGER TO APR 2021 LIQUIDATION"
                excerptLines={[
                  {
                    text: "After the $834M Ryan's merger reached roughly 675 massive dining halls (~10,000 sq ft and 225–485 seats each), steep rent and staffing never stopped on slow weekdays.",
                    highlightPhrase: "675 massive dining halls",
                    highlightColor: "red",
                    highlightFrame: -4,
                  },
                  {
                    text: "Four Chapter 11 filings (2008, 2012, 2016, and April 2021) wiped out the footprint — leaving 0 operating U.S. dining halls open today.",
                    highlightPhrase: "0 operating U.S. dining halls open today",
                    highlightColor: "red",
                    highlightFrame: 12,
                  },
                ]}
                marginNote="Cavernous 10,000 sq ft overhead kills you on quiet Tuesdays!"
                x={140}
                y={170}
                width={1640}
                startFrame={-10}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/red_storefront_cutout.png"
                items={[
                  { label: "2006 MERGER PEAK", value: "668–675 UNITS (39 STATES)" },
                  { label: "HALL FOOTPRINT", value: "~10,000 SQ FT · 225–485 SEATS" },
                  { label: "OPEN U.S. UNITS", value: "0 TODAY (4× CH. 11)", accent: true },
                ]}
                bottom={104}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_souplantation_golden (668..1180) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={S2_A}>
        <SplitFootageDesk
          src="media/ep34/broll/broll_13.mp4"
          mode="fullbleed"
          kicker="LIQUIDATION WAVE · SALAD BARS & NATIONAL CHAINS"
          badgeText="97 → 2 OPEN"
          badgeSub="Souplantation burned ~$1M a week before filing Chapter 7."
          playbackRate={0.88}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gavel_cutout.png"
            label="CHAPTER 7 (2020)"
            sublabel="~4,400 staff impacted!"
            position="top-right"
            stickerSize={176}
            startFrame={-8}
            durationFrames={S2_A + 20}
            seed={3463}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A} durationInFrames={S2_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3464}>
              <SafeKicker label="THE NATIONAL FOOTPRINT CONTRACTION · PEAK VS 2025–2026" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 170 }}>
                <EditorialBarChart
                  title="AMERICA'S BIGGEST BUFFETS *SHRANK* OR VANISHED"
                  subtitle="Store-count drop from historic peak through 2025–2026 — SEC filings, bankruptcy records & NRN"
                  rows={[
                    {
                      label: "Buffets Inc. (OCB)",
                      value: 100.0,
                      displayValue: "-100%",
                      isRed: true,
                      note: "675 peak units → 0 open (4× Chapter 11)",
                    },
                    {
                      label: "Souplantation / ST",
                      value: 97.9,
                      displayValue: "-98%",
                      isRed: true,
                      note: "97 units → Ch. 7 liquidation (2 revived '24–'26)",
                    },
                    {
                      label: "Cicis Pizza",
                      value: 58.6,
                      displayValue: "-58.6%",
                      isRed: true,
                      note: "650 peak (2010) → 269 units (Ch. 11 Jan 2021)",
                    },
                    {
                      label: "Golden Corral",
                      value: 30.4,
                      displayValue: "-30.4%",
                      note: "500 peak (2015) → 348 units + 7+ closed in 2026",
                    },
                  ]}
                  maxValue={105}
                  surface="ink"
                  framed={false}
                  width={1744}
                  height={610}
                  startFrame={-10}
                  rowStaggerFrames={6}
                  barDurationFrames={14}
                  seed={3464}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "SOUPLANTATION", value: "97 → 2 REVIVED", accent: true },
                  { label: "CICIS PIZZA", value: "650 → 269 (-58.6%)" },
                  { label: "GOLDEN CORRAL", value: "500 → 348 (-30.4%)", accent: true },
                ]}
                bottom={104}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_vegas_strip_collapse (1180..1746) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep34/broll/broll_07.mp4"
          mode="fullbleed"
          kicker="LAS VEGAS STRIP · FROM $1 LOSS LEADER TO EXTINCTION"
          badgeText="$1 → EXTINCT"
          badgeSub="1946's $1 Chuck Wagon kept gamblers near slots — not anymore."
          playbackRate={0.88}
          brightness={1.14}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep34/chafing_dish_cutout.png"
            label="MGM GRAND SHUT"
            sublabel="May 31, 2026!"
            position="top-right"
            stickerSize={176}
            startFrame={-8}
            durationFrames={S3_A + 20}
            seed={3465}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3466}>
              <SafeKicker label="LAS VEGAS STRIP BUFFET COUNT · 1980s PEAK TO MAY 31, 2026" tone="red" />

              {/* Top hero split-flap counter paired with revenue-flip explanation card */}
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 190,
                  display: "flex",
                  alignItems: "stretch",
                  justifyContent: "space-between",
                  gap: 36,
                }}
              >
                <div style={{ display: "flex", alignItems: "center" }}>
                  <SplitFlapCounterNBE
                    label="LAS VEGAS STRIP BUFFETS"
                    fromValue="35 BUFFETS"
                    toValue="7 LEFT"
                    flipFrame={18}
                    flipDuration={14}
                    tone="ink"
                    width={540}
                    fontSize={76}
                  />
                </div>
                <div
                  style={{
                    flex: 1,
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderLeft: `10px solid ${NBE_COLORS.red}`,
                    padding: "22px 28px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 24,
                    boxShadow: "0 18px 36px rgba(17,17,17,0.14)",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                      WHY CASINOS PULLED THE PLUG · RESORT REVENUE FLIP
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.04, marginTop: 6 }}>
                      ~75% GAMING → ~75% ROOMS &amp; SHOWS
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.28, marginTop: 8 }}>
                      Once luxury rooms and entertainment beat slot floors, cheap 15,000 sq ft buffets stopped paying their rent.
                    </div>
                  </div>
                  <Img
                    src={staticFile("media/nbe/cash_brick_cutout.png")}
                    style={{ width: 126, height: 108, objectFit: "contain", flexShrink: 0, filter: "drop-shadow(0 10px 18px rgba(17,17,17,0.2))" }}
                  />
                </div>
              </div>

              {/* Grounded mid-lower 3-era breakdown ledger (eliminates mid-lower void) */}
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 468,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "24px 32px",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 28,
                  boxShadow: "0 20px 42px rgba(17,17,17,0.14)",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 224 }}>
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.4 }}>
                      ERA 1 · 1946 EL RANCHO VEGAS
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 68, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 8 }}>
                      $1 CHUCK WAGON
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.28, marginTop: 10 }}>
                    Built as a midnight loss leader to keep gamblers steps away from tables when gaming drove ~75% of revenue.
                  </div>
                </div>

                <div
                  style={{
                    borderLeft: "2px dashed rgba(17,17,17,0.24)",
                    paddingLeft: 28,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: 224,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.4 }}>
                      ERA 2 · 2019 PRE-SHUTDOWN
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 68, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 8 }}>
                      2019: ~18 OPEN
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.28, marginTop: 10 }}>
                    Already down nearly half from ~35 historic Strip rooms as high-margin dining and hotel rooms took over.
                  </div>
                </div>

                <div
                  style={{
                    borderLeft: "2px dashed rgba(215,38,30,0.42)",
                    paddingLeft: 28,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: 224,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.4 }}>
                      ERA 3 · POST-MGM GRAND
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 68, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 1.0, marginTop: 8 }}>
                      MAY 2026: 7 LEFT
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.28, marginTop: 10 }}>
                    Luxor shut March 2025 and 15,000 sq ft MGM Grand closed May 31, 2026 — leaving just 7 Strip buffets.
                  </div>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/ep34/buffet_plate_cutout.png"
                items={[
                  { label: "1946 ORIGIN", value: "$1.00 CHUCK WAGON" },
                  { label: "MGM GRAND CLOSURE", value: "MAY 31, 2026 (15K SQ FT)" },
                  { label: "STRIP SURVIVORS", value: "35 → 7 BUFFETS", accent: true },
                ]}
                bottom={104}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
