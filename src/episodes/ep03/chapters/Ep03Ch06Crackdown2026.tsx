import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  buildBeatSfx,
  getBeat,
  getEp03Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH06 = getEp03Chapter("ch06");
const B1 = getBeat(CH06, "dec2026_news");
const B2 = getBeat(CH06, "united_3x");
const B3 = getBeat(CH06, "aa_hike_dec26");

const S1 = sliceSubShots(B1, 145);
const S2 = sliceSubShots(B2, 145);
const S3 = sliceSubShots(B3, 145);

/** Exact sum of fullbleed & split B-roll <Sequence> durations in ch06 (B1: 128+91+97=316, B2: 140+103+105+78=426, B3: 139+138+138+138=553). */
export const brollDurationFrames = 1295;

const PressBadge: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
  <div
    style={{
      position: "absolute",
      top: 96,
      right: 88,
      zIndex: 40,
      backgroundColor: dark ? NBE_COLORS.red : NBE_COLORS.ink,
      border: `2.5px solid ${dark ? "#FFFFFF" : NBE_COLORS.red}`,
      color: "#FFFFFF",
      fontFamily: NBE_FONTS.mono,
      fontSize: 16,
      fontWeight: 700,
      letterSpacing: 1.8,
      padding: "8px 18px",
      boxShadow: "0 10px 24px rgba(17,17,17,0.22)",
    }}
  >
    SOURCE: PRESS REPORTING — NOT 10-K FOOTNOTES
  </div>
);

/**
 * EP03 Chapter 6 — 2026 Crackdown (2476f / 82.53s).
 * Beats: dec2026_news, united_3x, aa_hike_dec26.
 * Explicitly separates 2026 press reporting from audited Form 10-K footnotes.
 */
export const Ep03Ch06Crackdown2026: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: 18, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.36, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.36, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 14, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.42, durationFrames: 22 },
    { frame: B1.startFrame + S1[4].startFrame + 10, src: "audio/sfx/paper_snap.wav", volume: 0.38, durationFrames: 18 },
    { frame: B1.startFrame + S1[5].startFrame + 14, src: "audio/sfx/seismic_impact.wav", volume: 0.36, durationFrames: 26 },
    { frame: B2.startFrame + S2[1].startFrame + 16, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.42, durationFrames: 20 },
    { frame: B2.startFrame + S2[2].startFrame + 12, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[3].startFrame + 12, src: "audio/sfx/sub_drop.wav", volume: 0.42, durationFrames: 28 },
    { frame: B2.startFrame + S2[4].startFrame + 16, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.42, durationFrames: 22 },
    { frame: B2.startFrame + S2[5].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.36, durationFrames: 42 },
    { frame: B2.startFrame + S2[7].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.38, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 12, src: "audio/sfx/paper_snap.wav", volume: 0.36, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 14, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.4, durationFrames: 20 },
    { frame: B3.startFrame + S3[4].startFrame + 12, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[5].startFrame + 12, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.28, durationFrames: 26 },
    { frame: B3.startFrame + S3[6].startFrame + 16, src: "audio/sfx/chapter_sting.wav", volume: 0.32, durationFrames: 42 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc="audio/nbe_grooves/bgm_groove_float.mp3"
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.12}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 368, endFrame: 384, fadeFrames: 5 }, // Before "filing math playing out"
          { startFrame: 874, endFrame: 891, fadeFrames: 5 }, // Before "down to three"
          { startFrame: 1058, endFrame: 1075, fadeFrames: 5 }, // Before "kill the flight segment path"
          { startFrame: 2350, endFrame: 2367, fadeFrames: 5 }, // Before "The plastic card in your wallet"
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: dec2026_news (656f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_03_airport.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06  ·  LATE 2026 HEADLINES"
          startFrom={60}
          brightness={1.12}
          contrast={1.08}
        >
          <div style={{ position: "absolute", left: 88, top: 470, maxWidth: 1120 }}>
            <div
              style={{
                display: "inline-block",
                backgroundColor: NBE_COLORS.red,
                color: "#FFFFFF",
                fontFamily: NBE_FONTS.mono,
                fontSize: 19,
                fontWeight: 700,
                letterSpacing: 2.6,
                padding: "9px 20px",
              }}
            >
              TRAVEL FEEDS · DECEMBER 2026
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.hand,
                fontSize: 98,
                fontWeight: 700,
                color: "#FFFFFF",
                lineHeight: 0.94,
                marginTop: 18,
                transform: "rotate(-2deg)",
                textShadow: "0 8px 26px rgba(17,17,17,0.72)",
              }}
            >
              Every airline just said the quiet part aloud.
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_11_boarding.mp4"
          mode="split"
          side="left"
          kicker="ECONOMY REALITY"
          markerNote="Still stuck in back."
          startFrom={20}
          brightness={1.08}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 84, top: 180 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.muted }}>
                FLEW ECONOMY 10× THIS YEAR
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 18 }}>
                GROUP 6
              </div>
              <PhotoCutout
                src="media/ep03/boarding_pass_cutout.png"
                x={64}
                y={370}
                width={660}
                startFrame={8}
                rotationDeg={-3}
                stickerBorderPx={9}
              />
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[2].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 155, display: "flex", gap: 44 }}>
              <div
                style={{
                  flex: 1,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.barGreyDark}`,
                  padding: "48px 48px",
                  boxShadow: "0 20px 44px rgba(17,17,17,0.12)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, color: NBE_COLORS.muted }}>
                  PASSENGER A · 10 FLIGHTS
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 800, color: NBE_COLORS.muted, marginTop: 22 }}>
                  Group 6
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 16 }}>
                  Middle seat · No lounge · Overhead full
                </div>
              </div>
              <div
                style={{
                  flex: 1,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `4px solid ${NBE_COLORS.red}`,
                  padding: "48px 48px",
                  boxShadow: "0 24px 54px rgba(17,17,17,0.18)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, color: NBE_COLORS.red }}>
                  PASSENGER B · BARELY FLIES
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 22 }}>
                  Lounge VIP
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.red, marginTop: 16 }}>
                  Co-brand card spend · Priority lane
                </div>
              </div>
            </div>
            <PhotoCutout
              src="media/ep03/gold_card_cutout.png"
              x={1320}
              y={525}
              width={440}
              startFrame={18}
              rotationDeg={6}
              stickerBorderPx={10}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S1[3].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.055}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 210 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 108, fontWeight: 800, color: NBE_COLORS.barGrey, lineHeight: 0.98 }}>
                <RedPenWrap mode="strike" startFrame={10} durationFrames={12} color={NBE_COLORS.red} strokeWidth={9} padX={12} padY={6}>
                  Bad luck?
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 152, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 34 }}>
                <RedPenWrap mode="underline" startFrame={44} durationFrames={14} color={NBE_COLORS.red} strokeWidth={10} padX={8} padY={8}>
                  IT&apos;S FILING MATH.
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red, marginTop: 42, transform: "rotate(-1.5deg)" }}>
                Playing out in real time across U.S. gates.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_10_ledger.mp4"
          mode="fullbleed"
          kicker="EVIDENCE SEPARATION"
          startFrom={35}
          brightness={1.24}
          contrast={1.08}
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              right: 88,
              top: 375,
              backgroundColor: NBE_COLORS.ink,
              border: `4px solid ${NBE_COLORS.red}`,
              padding: "42px 58px",
              maxWidth: 1320,
              boxShadow: "0 24px 54px rgba(17,17,17,0.34)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
              TRANSPARENCY LABEL · PLEASE NOTE
            </div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 74, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.0, marginTop: 14 }}>
              SOURCE: PRESS REPORTING — NOT 10-K FOOTNOTES
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S1[5].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.05}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 190 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: "rgba(255,255,255,0.9)" }}>
                STRICT SEPARATION OF SOURCES
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 108, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 22 }}>
                2026 INDUSTRY &amp; PRESS REPORTING
              </div>
              <div
                style={{
                  display: "inline-block",
                  marginTop: 40,
                  backgroundColor: NBE_COLORS.ink,
                  color: "#FFFFFF",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 26,
                  fontWeight: 700,
                  letterSpacing: 2.0,
                  padding: "16px 32px",
                }}
              >
                NOT PRINTED FORM 10-K FOOTNOTES
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, color: "rgba(255,255,255,0.92)", marginTop: 36 }}>
                Outlets cited: AFAR (Dec 18, 2026) &nbsp;·&nbsp; CNN &nbsp;·&nbsp; The Points Guy &nbsp;·&nbsp; WTHR
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: united_3x (852f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_12_sky_cruise.mp4"
          mode="fullbleed"
          kicker="APRIL 2026  ·  AFAR REPORT"
          startFrom={55}
          brightness={1.14}
          contrast={1.06}
        >
          <PressBadge />
          <div style={{ position: "absolute", left: 88, top: 470, maxWidth: 1180 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, backgroundColor: NBE_COLORS.ink, color: "#FFFFFF", display: "inline-block", padding: "9px 20px" }}>
              UNITED AIRLINES · MILEAGEPLUS
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 94, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98, marginTop: 18, textShadow: "0 8px 26px rgba(17,17,17,0.7)" }}>
              Earning rates overhauled.
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[1].durationFrames} entry="whip-right" fromScale={1.0} toScale={1.045}>
            <PressBadge />
            <div style={{ position: "absolute", left: 88, right: 88, top: 200 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>
                NON-CARDHOLDERS SLASHED (APRIL 2026 · AFAR)
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 64, marginTop: 48 }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 220, fontWeight: 800, color: NBE_COLORS.barGreyDark, lineHeight: 0.95 }}>
                  <RedPenWrap mode="x-strike" startFrame={16} durationFrames={12} color={NBE_COLORS.red} strokeWidth={12} padX={24} padY={10}>
                    5×
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 112, fontWeight: 700, color: NBE_COLORS.ink }}>→</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 240, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 0.95 }}>
                  3×
                </div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 28, fontWeight: 700, color: NBE_COLORS.inkSoft, marginTop: 34 }}>
                Miles per dollar earned without a United co-brand card
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_05_shopping.mp4"
          mode="split"
          side="right"
          kicker="CARDHOLDER BOOST"
          markerNote="Twice the miles!"
          startFrom={45}
          brightness={1.1}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 48, top: 108, width: 860 }}>
              <MarkerChart
                title="United Miles per $1 Spent"
                subtitle="Source: AFAR press report (Apr 2026) — not 10-K"
                x={20}
                y={80}
                width={840}
                height={700}
                startFrame={4}
                maxValue={7.2}
                seed={61}
                data={[
                  { label: "No Card", value: 3, displayValue: "3×" },
                  { label: "Cardholder", value: 6, displayValue: "6×", isRed: true },
                ]}
              />
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S2[3].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.055}>
            <PressBadge dark />
            <div style={{ position: "absolute", left: 88, right: 88, top: 240 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: NBE_COLORS.red }}>
                OCTOBER 2026 ANNOUNCEMENT · AFAR / TPG
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 138, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 24 }}>
                FLIGHT SEGMENTS:
                <br />
                <span style={{ color: NBE_COLORS.red }}>KILLED FOR 2027.</span>
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_01_takeoff.mp4"
          mode="fullbleed"
          kicker="ELITE STATUS SHIFT · 2027"
          startFrom={95}
          brightness={1.06}
          contrast={1.08}
        >
          <PressBadge />
          <PhotoCutout
            src="media/ep03/boarding_pass_cutout.png"
            x={1020}
            y={280}
            width={740}
            startFrame={6}
            rotationDeg={-4}
            stickerBorderPx={10}
          />
          <ForensicStamp
            topLabel="SOURCE: PRESS REPORTING"
            text="NO SEGMENT PATH"
            subLabel="EFFECTIVE 2027"
            startFrame={16}
            x={980}
            y={350}
            width={680}
            rotationDeg={-10}
            color={NBE_COLORS.red}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[5].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.04}>
            <PressBadge />
            <div style={{ position: "absolute", left: 88, top: 205, width: 760 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.muted }}>
                NEW LOYALTY RULES (PRESS REPORT)
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 84, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 18 }}>
                Card spend beats butt-in-seat.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 60, fontWeight: 700, color: NBE_COLORS.red, marginTop: 32, transform: "rotate(-2deg)" }}>
                30 cheap flights no longer cut it.
              </div>
            </div>
            <ThermalReceipt
              header="STATUS MATH · 2027"
              subHeader="PRESS REPORT · NOT 10-K"
              x={980}
              y={195}
              width={680}
              rotationDeg={-1.5}
              framesPerLine={14}
              items={[
                { label: "30 Cheap Flights", price: "DISQUALIFIED" },
                { label: "Co-Brand Card Swipes", price: "FAST TRACK", sublabel: "6× earn + status path" },
              ]}
              strikeIndex={0}
              strikeStartFrame={26}
              circleIndex={1}
              circleStartFrame={54}
              footer="SOURCE: AFAR / THE POINTS GUY"
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_09_bank_hq.mp4"
          mode="split"
          side="left"
          kicker="DEC 16, 2026"
          markerNote="Big hire."
          startFrom={40}
          brightness={1.24}
          contrast={1.08}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 84, top: 225 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.red }}>
                PRESS REPORT · NOT 10-K
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 22 }}>
                December 16, 2026
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 25, color: NBE_COLORS.muted, marginTop: 24 }}>
                United reshakes MileagePlus leadership
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S2[7].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.05}>
            <PressBadge dark />
            <div style={{ position: "absolute", left: 88, right: 88, top: 220 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.0, color: "rgba(255,255,255,0.9)" }}>
                DEC 16, 2026 · WTHR / TPG / CNN
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 122, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 24 }}>
                Vasu Raja tapped to run MileagePlus.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 26, fontWeight: 700, color: NBE_COLORS.ink, backgroundColor: NBE_COLORS.receipt, display: "inline-block", padding: "12px 28px", marginTop: 42 }}>
                Former American Airlines executive
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: aa_hike_dec26 (968f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_03_airport.mp4"
          mode="fullbleed"
          kicker="SAME WEEK  ·  DEC 16, 2026"
          badgeText="CNN / The Points Guy"
          badgeSub="American Airlines responds the very same week."
          startFrom={90}
          brightness={1.12}
          contrast={1.06}
        >
          <PressBadge />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[1].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.045}>
            <PressBadge />
            <div style={{ position: "absolute", left: 88, right: 88, top: 205 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>
                AMERICAN AIRLINES · AADVANTAGE 2027
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 138, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 22 }}>
                STATUS THRESHOLDS{" "}
                <RedPenWrap mode="circle" startFrame={22} durationFrames={12} color={NBE_COLORS.red} strokeWidth={8} padX={24} padY={8}>
                  RAISED ▲
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 26, color: NBE_COLORS.muted, marginTop: 38 }}>
                Reported Dec 16, 2026 — CNN &amp; The Points Guy (not 10-K disclosure)
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_05_shopping.mp4"
          mode="split"
          side="left"
          kicker="NEW ENTRY TIER · 2027"
          markerNote="Aimed at cardholders."
          startFrom={10}
          brightness={1.1}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 84, top: 185 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.red }}>
                PRESS REPORT · DEC 2026
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 18 }}>
                Built straight for card spenders.
              </div>
              <PhotoCutout
                src="media/ep03/gold_card_cutout.png"
                x={120}
                y={415}
                width={470}
                startFrame={12}
                rotationDeg={5}
                stickerBorderPx={10}
              />
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[3].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.055}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 205 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: NBE_COLORS.barGrey }}>
                NOT HATRED OF ECONOMY PASSENGERS
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 146, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 28 }}>
                PURE{" "}
                <RedPenWrap mode="underline" startFrame={22} durationFrames={14} color={NBE_COLORS.red} strokeWidth={10} padX={8} padY={8}>
                  INCENTIVE ALIGNMENT.
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red, marginTop: 48, transform: "rotate(-1.5deg)" }}>
                Now return to the audited Delta filings →
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[4].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 120 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.ink }}>
                AUDITED CALLBACK  ·  DELTA FY2025 10-K &amp; Q3 2026 10-Q
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 12 }}>
                Where the growth actually lives.
              </div>
              {/* Honest signed bar visualization around a zero axis (17.5px per 1%) */}
              <div style={{ position: "relative", display: "flex", gap: 48, marginTop: 92, height: 470, alignItems: "flex-end", paddingBottom: 140 }}>
                <div style={{ position: "absolute", left: 0, right: 0, bottom: 140, height: 4, backgroundColor: NBE_COLORS.ink }} />
                {/* Main Cabin -5% */}
                <div style={{ flex: 1, position: "relative", height: "100%" }}>
                  <div style={{ position: "absolute", left: 24, right: 24, top: 330, height: 88, backgroundColor: NBE_COLORS.barGreyDark, border: `3px solid ${NBE_COLORS.ink}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontFamily: NBE_FONTS.serif, fontSize: 52, fontWeight: 800, color: "#FFFFFF" }}>-5%</span>
                  </div>
                  <div style={{ position: "absolute", left: 0, right: 0, top: 432, textAlign: "center", fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.ink }}>
                    MAIN CABIN (FY25)
                  </div>
                  <div style={{ position: "absolute", left: 0, right: 0, top: 462, textAlign: "center", fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.muted }}>
                    $23.39B (-$1.11B YoY)
                  </div>
                </div>
                {/* Premium +7% */}
                <div style={{ flex: 1, position: "relative", height: "100%" }}>
                  <div style={{ position: "absolute", left: 24, right: 24, bottom: 140, height: 123, backgroundColor: NBE_COLORS.ink, border: `3px solid ${NBE_COLORS.ink}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontFamily: NBE_FONTS.serif, fontSize: 58, fontWeight: 800, color: "#FFFFFF" }}>+7%</span>
                  </div>
                  <div style={{ position: "absolute", left: 0, right: 0, top: 432, textAlign: "center", fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.ink }}>
                    PREMIUM (FY25)
                  </div>
                  <div style={{ position: "absolute", left: 0, right: 0, top: 462, textAlign: "center", fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.muted }}>
                    $22.10B (+$1.50B YoY)
                  </div>
                </div>
                {/* Amex 9M26 +14% */}
                <div style={{ flex: 1, position: "relative", height: "100%" }}>
                  <div style={{ position: "absolute", left: 24, right: 24, bottom: 140, height: 245, backgroundColor: NBE_COLORS.red, border: `3px solid ${NBE_COLORS.ink}`, display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: 22 }}>
                    <span style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 800, color: "#FFFFFF" }}>+14%</span>
                  </div>
                  <div style={{ position: "absolute", left: 0, right: 0, top: 432, textAlign: "center", fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.red }}>
                    AMEX (9M 2026)
                  </div>
                  <div style={{ position: "absolute", left: 0, right: 0, top: 462, textAlign: "center", fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.muted }}>
                    $6.9B Remuneration
                  </div>
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_02_cabin.mp4"
          mode="fullbleed"
          kicker="Q3 2026 FORM 10-Q  ·  AUDITED"
          startFrom={20}
          brightness={1.34}
          contrast={1.1}
          saturate={1.06}
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              top: 390,
              backgroundColor: "rgba(253,253,251,0.97)",
              border: `3.5px solid ${NBE_COLORS.ink}`,
              padding: "36px 56px",
              boxShadow: "0 24px 54px rgba(17,17,17,0.28)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.red }}>
              9M 2026 AMEX REMUNERATION
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 126, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 10 }}>
              +14% YoY
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 12 }}>
              $6.9B — exceeds $3.82B 9M 2026 operating income
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_06_cash.mp4"
          mode="fullbleed"
          kicker="THE BUSINESS MODEL IN ONE LINE"
          startFrom={45}
          brightness={1.16}
          contrast={1.08}
        >
          <div style={{ position: "absolute", left: 88, top: 380, display: "flex", gap: 36 }}>
            <div style={{ backgroundColor: "rgba(253,253,251,0.97)", border: `3px solid ${NBE_COLORS.ink}`, padding: "32px 44px", width: 520 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.muted }}>CHEAP SEATS</div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 10 }}>
                FILL THE PLANE
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: NBE_COLORS.muted, marginTop: 10 }}>Cover the fuel bill.</div>
            </div>
            <div style={{ backgroundColor: NBE_COLORS.red, border: `3px solid #FFFFFF`, padding: "32px 44px", width: 580 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: "rgba(255,255,255,0.88)" }}>PLASTIC CARD</div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 700, color: "#FFFFFF", marginTop: 10 }}>
                FUNDS THE DIVIDEND.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: "#FFFFFF", marginTop: 10 }}>In your wallet right now.</div>
            </div>
          </div>
          <PhotoCutout
            src="media/ep03/gold_card_cutout.png"
            x={1330}
            y={280}
            width={460}
            startFrame={20}
            rotationDeg={8}
            stickerBorderPx={10}
          />
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
