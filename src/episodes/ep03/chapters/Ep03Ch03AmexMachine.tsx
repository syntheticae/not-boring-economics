import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AirlineBankDiorama } from "../../../components/nbe/AirlineBankDiorama";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenNote, RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  buildBeatSfx,
  getBeat,
  getEp03Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH03 = getEp03Chapter("ch03");
const B1 = getBeat(CH03, "swipe_economics");
const B2 = getBeat(CH03, "gaap_vs_cash");
const B3 = getBeat(CH03, "axp_21pct_secret");

const S1 = sliceSubShots(B1, 145); // 6 slices: 109, 103, 110, 107, 110, 108
const S2 = sliceSubShots(B2, 145); // 7 slices: 135, 135, 135, 135, 135, 135, 134
const S3 = sliceSubShots(B3, 145); // 9 slices: 136, 136, 136, 136, 136, 136, 136, 136, 135

/** Exact sum of fullbleed & split B-roll <Sequence> durations in ch03 (S1[0,1,3,5]+S2[1,3,5]+S3[0,2,5,7]). */
export const brollDurationFrames = 1376;

const PillBadge: React.FC<{
  text: string;
  bg?: string;
  color?: string;
  border?: string;
}> = ({ text, bg = NBE_COLORS.red, color = "#FFFFFF", border }) => (
  <div
    style={{
      display: "inline-block",
      backgroundColor: bg,
      color,
      border,
      fontFamily: NBE_FONTS.mono,
      fontSize: 18,
      fontWeight: 700,
      letterSpacing: 2.6,
      padding: "9px 18px",
    }}
  >
    {text}
  </div>
);

const FiveCardGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: { damping: 14, stiffness: 155, mass: 0.8 },
  });

  return (
    <div style={{ display: "flex", gap: 28, marginTop: 48, justifyContent: "center" }}>
      {[1, 2, 3, 4, 5].map((idx) => {
        const isDelta = idx === 5;
        const enter = spring({
          frame: Math.max(0, frame - idx * 4),
          fps,
          config: { damping: 15, stiffness: 145, mass: 0.85 },
        });
        return (
          <div
            key={idx}
            style={{
              width: 300,
              height: 192,
              borderRadius: 16,
              backgroundColor: isDelta ? NBE_COLORS.red : NBE_COLORS.receipt,
              border: `4px solid ${isDelta ? NBE_COLORS.ink : NBE_COLORS.ruleStrong}`,
              boxShadow: isDelta
                ? "0 26px 46px rgba(215,38,30,0.34)"
                : "0 14px 28px rgba(17,17,17,0.12)",
              padding: "22px 24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transform: `translateY(${(1 - enter) * 32 + (isDelta ? -16 * pop : 0)}px) rotate(${
                isDelta ? -2.4 * pop : (idx % 2 === 0 ? 1.1 : -0.9)
              }deg) scale(${isDelta ? 1 + 0.06 * pop : 1})`,
              opacity: Math.min(1, enter * 1.4),
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div
                style={{
                  width: 44,
                  height: 32,
                  borderRadius: 6,
                  backgroundColor: isDelta ? "rgba(255,255,255,0.28)" : "#D8D6CF",
                  border: `2px solid ${isDelta ? "#FFFFFF" : NBE_COLORS.muted}`,
                }}
              />
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: 1.6,
                  color: isDelta ? "rgba(255,255,255,0.9)" : NBE_COLORS.muted,
                }}
              >
                $1 OF $5
              </span>
            </div>
            <div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: isDelta ? 46 : 34,
                  fontWeight: 700,
                  color: isDelta ? "#FFFFFF" : NBE_COLORS.ink,
                  lineHeight: 0.96,
                }}
              >
                {isDelta ? "DELTA CARD" : "ALL OTHER AMEX"}
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  color: isDelta ? "rgba(255,255,255,0.92)" : NBE_COLORS.muted,
                  marginTop: 6,
                }}
              >
                {isDelta ? "~21% WORLDWIDE LOANS" : "GLOBAL PORTFOLIO"}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const AmortizationBar: React.FC = () => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [16, 86], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <div style={{ marginTop: 52, width: "100%" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: NBE_FONTS.mono,
          fontSize: 20,
          fontWeight: 700,
          color: NBE_COLORS.ink,
          marginBottom: 14,
        }}
      >
        <span>DAY 0 · $8.2B CASH RECEIVED</span>
        <span>YEAR 1 · PARTIAL RECOGNITION</span>
        <span style={{ color: NBE_COLORS.red }}>YEAR 2 · ~AVG MILE REDEMPTION</span>
      </div>
      <div
        style={{
          position: "relative",
          height: 86,
          width: "100%",
          backgroundColor: NBE_COLORS.receipt,
          border: `4px solid ${NBE_COLORS.ink}`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: `${(sweep * 100).toFixed(2)}%`,
            background: `repeating-linear-gradient(-45deg, ${NBE_COLORS.red}, ${NBE_COLORS.red} 18px, #B91C16 18px, #B91C16 36px)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 0,
            bottom: 0,
            width: 3,
            backgroundColor: NBE_COLORS.ink,
          }}
        />
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: 18,
          fontFamily: NBE_FONTS.mono,
          fontSize: 18,
          color: NBE_COLORS.muted,
        }}
      >
        <span>Deferred liability booked on balance sheet</span>
        <span>Recognized as revenue over ~24 mo average</span>
      </div>
    </div>
  );
};

/**
 * EP03 Chapter 3 — The $8.2B Card Engine & Amex's 21% Secret (2814f / 93.80s).
 * Beats: swipe_economics, gaap_vs_cash, axp_21pct_secret.
 */
export const Ep03Ch03AmexMachine: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: 10, src: "audio/sfx/sfx_barcode_beep.wav", volume: 0.34, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 58, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.42, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 14, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 46, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 46, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.30, durationFrames: 26 },
    { frame: B1.startFrame + S1[4].startFrame + 18, src: "audio/sfx/sfx_card_slap.wav", volume: 0.38, durationFrames: 18 },
    { frame: B2.startFrame + 6, src: "audio/sfx/seismic_impact.wav", volume: 0.36, durationFrames: 28 },
    { frame: B2.startFrame + S2[1].startFrame + 36, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.44, durationFrames: 22 },
    { frame: B2.startFrame + S2[4].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.40, durationFrames: 42 },
    { frame: B2.startFrame + S2[5].startFrame + 78, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.44, durationFrames: 20 },
    { frame: B2.startFrame + S2[6].startFrame + 18, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.30, durationFrames: 26 },
    { frame: B3.startFrame + S3[1].startFrame + 12, src: "audio/sfx/page-turn.wav", volume: 0.40, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 64, src: "audio/sfx/sub_drop.wav", volume: 0.46, durationFrames: 28 },
    { frame: B3.startFrame + S3[4].startFrame + 36, src: "audio/sfx/sfx_card_slap.wav", volume: 0.42, durationFrames: 18 },
    { frame: B3.startFrame + S3[6].startFrame + 4, src: "audio/sfx/short_riser.wav", volume: 0.28, durationFrames: 26 },
    { frame: B3.startFrame + S3[7].startFrame + 18, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.40, durationFrames: 20 },
    { frame: B3.startFrame + S3[8].startFrame + 26, src: "audio/sfx/seismic_impact.wav", volume: 0.42, durationFrames: 28 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.12}
        bgmOutroVol={0.20}
        silenceDips={[
          { startFrame: B2.startFrame + 157, endFrame: B2.startFrame + 172, fadeFrames: 4 }, // Before "Not quite."
          { startFrame: B3.startFrame + 455, endFrame: B3.startFrame + 474, fadeFrames: 5 }, // Before "21%"
          { startFrame: B3.startFrame + 1094, endFrame: B3.startFrame + 1110, fadeFrames: 4 }, // Before "co-owning..."
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: swipe_economics (647f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_05_shopping.mp4"
          mode="fullbleed"
          kicker="CO-BRAND ECONOMICS  ·  EVERYDAY SWIPES"
          brightness={1.08}
          contrast={1.06}
          saturate={1.06}
        >
          <PhotoCutout
            src="media/ep03/gold_card_cutout.png"
            x={1210}
            y={215}
            width={560}
            startFrame={8}
            rotationDeg={4.5}
            stickerBorderPx={10}
          />
          <div style={{ position: "absolute", left: 88, top: 470, maxWidth: 1020 }}>
            <PillBadge text="GROCERY · COFFEE · HOTEL DESK" />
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
              One tap prints SkyMiles.
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_01_takeoff.mp4"
          mode="fullbleed"
          startFrom={25}
          kicker="RUNWAY ACTIVITY CHECK"
          brightness={1.02}
          contrast={1.06}
          saturate={1.05}
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              top: 410,
              backgroundColor: "rgba(253,253,251,0.97)",
              border: `4px solid ${NBE_COLORS.ink}`,
              padding: "30px 58px 34px 58px",
              boxShadow: "0 24px 52px rgba(17,17,17,0.3)",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: 2.4,
                color: NBE_COLORS.muted,
              }}
            >
              PLANES LEAVING THE TARMAC
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: 132,
                fontWeight: 800,
                color: NBE_COLORS.ink,
                lineHeight: 0.96,
                marginTop: 16,
              }}
            >
              <RedPenWrap
                mode="circle"
                startFrame={58}
                durationFrames={12}
                color={NBE_COLORS.red}
                strokeWidth={8}
                padX={32}
                padY={8}
              >
                0
              </RedPenWrap>
              <span style={{ fontSize: 64, marginLeft: 32, color: NBE_COLORS.inkSoft }}>
                flights needed.
              </span>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S1[2].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.05}>
            <div style={{ position: "absolute", left: 100, right: 100, top: 152 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 3.4,
                  color: NBE_COLORS.red,
                }}
              >
                PHYSICAL AIRLINE COSTS ON THAT SWIPE
              </div>
              <div style={{ marginTop: 52, display: "flex", flexDirection: "column", gap: 38 }}>
                {[
                  { label: "KEROSENE BURNED", sub: "FY25 fuel bill: $9.82B ($2.30/gal)", sf: 14 },
                  { label: "CABIN CREW DISPATCHED", sub: "No ginger ale poured at 35,000 ft", sf: 46 },
                  { label: "PASSENGER SEAT OCCUPIED", sub: "Marginal flight cost on tap", sf: 72 },
                ].map((row) => (
                  <div
                    key={row.label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderBottom: "2px solid rgba(255,255,255,0.16)",
                      paddingBottom: 24,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily: NBE_FONTS.condensed,
                          fontSize: 82,
                          fontWeight: 700,
                          color: "#FFFFFF",
                          lineHeight: 0.96,
                        }}
                      >
                        <RedPenWrap
                          mode="strike"
                          startFrame={row.sf}
                          durationFrames={12}
                          color={NBE_COLORS.red}
                          strokeWidth={9}
                          padX={8}
                          padY={2}
                        >
                          {row.label}
                        </RedPenWrap>
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, color: NBE_COLORS.barGrey, marginTop: 8 }}>
                        {row.sub}
                      </div>
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 44, fontWeight: 700, color: NBE_COLORS.red }}>
                      $0
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_06_cash.mp4"
          mode="split"
          side="left"
          kicker="AMEX REVENUE ENGINE"
          markerNote="Cash rolls in first."
          brightness={1.1}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 72, top: 158 }}>
              <PillBadge text="HOW AMEX COLLECTS ON EVERY SWIPE" bg={NBE_COLORS.ink} />
              <div style={{ marginTop: 48, display: "flex", flexDirection: "column", gap: 30 }}>
                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    padding: "28px 34px",
                    boxShadow: "0 14px 28px rgba(17,17,17,0.1)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, color: NBE_COLORS.red }}>
                    STREAM 01
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 6 }}>
                    <RedPenWrap mode="underline" startFrame={42} durationFrames={12} color={NBE_COLORS.red} strokeWidth={6} padX={4} padY={4}>
                      Merchant Interchange
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.muted, marginTop: 10 }}>
                    Fee paid by every store, cafe &amp; hotel
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    padding: "28px 34px",
                    boxShadow: "0 14px 28px rgba(17,17,17,0.1)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, color: NBE_COLORS.red }}>
                    STREAM 02
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 6 }}>
                    Annual Card Fees
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.muted, marginTop: 10 }}>
                    Recurring upfront subscription per cardholder
                  </div>
                </div>
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[4].durationFrames} entry="whip-right" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 128 }}>
              <PillBadge text="STREAM 03  ·  WHOLESALE LOOP" />
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 22, lineHeight: 0.98 }}>
                APR interest funds the mile machine.
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 36, marginTop: 58 }}>
                <div
                  style={{
                    flex: 1,
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3.5px solid ${NBE_COLORS.ink}`,
                    padding: "36px 38px",
                    boxShadow: "0 18px 34px rgba(17,17,17,0.1)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.muted }}>
                    AMEX COLLECTS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 12 }}>
                    INTERCHANGE + FEES + APR
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 96, fontWeight: 700, color: NBE_COLORS.red }}>
                  →
                </div>
                <div
                  style={{
                    flex: 1,
                    backgroundColor: NBE_COLORS.red,
                    border: `3.5px solid ${NBE_COLORS.ink}`,
                    padding: "36px 38px",
                    boxShadow: "0 18px 38px rgba(215,38,30,0.24)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: "rgba(255,255,255,0.88)" }}>
                    BUYS WHOLESALE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 700, color: "#FFFFFF", marginTop: 12 }}>
                    BILLIONS OF SKYMILES
                  </div>
                </div>
              </div>
              <PhotoCutout
                src="media/nbe/airplane_card_cutout.png"
                x={1200}
                y={465}
                width={420}
                startFrame={16}
                rotationDeg={-3}
                stickerBorderPx={8}
              />
              <RedPenNote
                text={"Freshly minted\nout of software."}
                x={0}
                y={510}
                startFrame={32}
                fontSize={64}
                rotationDeg={-2.5}
              />
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_11_boarding.mp4"
          mode="split"
          side="right"
          kicker="THE THREE-WAY HANDOFF"
          markerNote="Everybody wins the tap."
          brightness={1.08}
          contrast={1.05}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 76, right: 76, top: 158 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.muted }}>
                CO-BRAND REWARD FLOW
              </div>
              <div style={{ marginTop: 42, display: "flex", flexDirection: "column", gap: 26 }}>
                {[
                  { step: "01", who: "AMEX", desc: "Writes wholesale USD check to Delta", accent: false },
                  { step: "02", who: "DELTA", desc: "Mints SkyMiles at near-zero unit cost", accent: true },
                  { step: "03", who: "CARDHOLDER", desc: "Receives miles as everyday rewards", accent: false },
                ].map((item) => (
                  <div
                    key={item.step}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 24,
                      backgroundColor: item.accent ? NBE_COLORS.red : NBE_COLORS.receipt,
                      border: `3px solid ${NBE_COLORS.ink}`,
                      padding: "24px 30px",
                      boxShadow: "0 12px 24px rgba(17,17,17,0.1)",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: 54,
                        fontWeight: 700,
                        color: item.accent ? "#FFFFFF" : NBE_COLORS.red,
                      }}
                    >
                      {item.step}
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: 22,
                          fontWeight: 700,
                          color: item.accent ? "#FFFFFF" : NBE_COLORS.ink,
                        }}
                      >
                        {item.who}
                      </div>
                      <div
                        style={{
                          fontFamily: NBE_FONTS.body,
                          fontSize: 22,
                          fontWeight: 600,
                          color: item.accent ? "rgba(255,255,255,0.92)" : NBE_COLORS.inkSoft,
                          marginTop: 4,
                        }}
                      >
                        {item.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: gaap_vs_cash (944f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S2[0].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.055}>
            <div style={{ position: "absolute", left: 100, right: 100, top: 162 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 3.4,
                  color: "rgba(255,255,255,0.88)",
                }}
              >
                FORENSIC ACCOUNTING REALITY CHECK
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 178,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  lineHeight: 0.92,
                  marginTop: 30,
                }}
              >
                $8.2B ≠{" "}
                <RedPenWrap mode="underline" startFrame={22} durationFrames={14} color="#FFFFFF" strokeWidth={9} padX={8} padY={6}>
                  INSTANT PROFIT
                </RedPenWrap>
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 74,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  marginTop: 44,
                  transform: "rotate(-1.8deg)",
                }}
              >
                Keep the accounting razor sharp.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_10_ledger.mp4"
          mode="split"
          side="left"
          kicker="CASH vs GAAP AUDIT"
          markerNote="Read the footnote!"
          brightness={1.22}
          contrast={1.08}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 72, top: 168 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.muted }}>
                COMMON INTERNET CLAIM
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 42,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  marginTop: 18,
                  lineHeight: 1.08,
                }}
              >
                <RedPenWrap mode="x-strike" startFrame={10} durationFrames={14} color={NBE_COLORS.red} strokeWidth={7} padX={12} padY={6}>
                  $8.2B booked straight to profit
                </RedPenWrap>
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 112,
                  fontWeight: 700,
                  color: NBE_COLORS.red,
                  marginTop: 44,
                  lineHeight: 0.94,
                }}
              >
                NOT QUITE.
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 22,
                  fontWeight: 600,
                  color: NBE_COLORS.inkSoft,
                  marginTop: 26,
                  lineHeight: 1.45,
                }}
              >
                Cash remuneration mixes loyalty miles + marketing benefits, recognized over time as miles are redeemed.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[2].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 96, right: 96, top: 136 }}>
              <PillBadge text="AMORTIZATION CAVEAT  ·  DAL FY2025 FORM 10-K" bg={NBE_COLORS.ink} />
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 82,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  marginTop: 24,
                  lineHeight: 0.98,
                }}
              >
                Recognized over{" "}
                <RedPenWrap mode="circle" startFrame={62} durationFrames={12} color={NBE_COLORS.red} strokeWidth={7} padX={18} padY={4}>
                  ~2 years
                </RedPenWrap>{" "}
                on average.
              </div>
              <AmortizationBar />
              <div
                style={{
                  marginTop: 52,
                  backgroundColor: NBE_COLORS.receipt,
                  borderLeft: `8px solid ${NBE_COLORS.red}`,
                  padding: "24px 34px",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 23,
                  color: NBE_COLORS.inkSoft,
                  boxShadow: "0 12px 26px rgba(17,17,17,0.08)",
                }}
              >
                FY25 Amex cash remuneration: <strong>$8.2B</strong> (+11% YoY) &nbsp;·&nbsp; Total loyalty marketing cash sales: <strong>$8.0B</strong> (2025) vs $7.4B (2024)
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_09_bank_hq.mp4"
          mode="fullbleed"
          kicker="NOW CHECK STRICT GAAP REVENUE"
          brightness={1.2}
          contrast={1.06}
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              top: 410,
              backgroundColor: "rgba(253,253,251,0.96)",
              border: `4px solid ${NBE_COLORS.ink}`,
              padding: "32px 54px",
              boxShadow: "0 24px 48px rgba(17,17,17,0.28)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
              DELTA AIR LINES  ·  FY2025 FORM 10-K
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 12 }}>
              Strict GAAP Recognized Loyalty
            </div>
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 58, fontWeight: 700, color: NBE_COLORS.red, marginTop: 8 }}>
              Even after all deferrals...
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[4].durationFrames} entry="desk-settle" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, top: 132, maxWidth: 640 }}>
              <PillBadge text="DISAGGREGATED REVENUE  ·  FY25" />
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 22, lineHeight: 0.98 }}>
                Two lines straight off the 10-K.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 26, lineHeight: 1.5 }}>
                Filed Feb 11, 2026
                <br />
                Accession 0000027904-26-000013
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red, marginTop: 34, transform: "rotate(-2deg)" }}>
                Both are GAAP recognized.
              </div>
            </div>
            <ThermalReceipt
              header="DELTA AIR LINES (DAL)"
              subHeader="STRICT GAAP LOYALTY // FY2025"
              items={[
                { label: "LOYALTY TRAVEL AWARDS", sublabel: "Inside Passenger Revenue · +10% YoY", price: "$4,237M" },
                { label: "LOYALTY BRAND USAGE", sublabel: "Inside Other Revenue · +2% YoY", price: "$3,362M" },
                { label: "GAAP LOYALTY TOTAL", sublabel: "Audited Recognized Revenue", price: "$7,599M" },
              ]}
              footer="SOURCE: DAL FY25 FORM 10-K"
              circleIndex={2}
              circleStartFrame={84}
              highlightIndex={2}
              highlightStartFrame={76}
              printStartFrame={4}
              framesPerLine={14}
              x={810}
              y={140}
              width={660}
              rotationDeg={-1.4}
            />
            <PhotoCutout
              src="media/ep03/gold_card_cutout.png"
              x={1520}
              y={580}
              width={310}
              startFrame={18}
              rotationDeg={8}
              stickerBorderPx={8}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_06_cash.mp4"
          mode="split"
          side="right"
          startFrom={50}
          kicker="STRICT GAAP TOTAL"
          markerNote="Not a rumor. Audited."
          brightness={1.1}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 74, right: 74, top: 215 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
                FY2025 RECOGNIZED LOYALTY REVENUE
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 158,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 0.96,
                  letterSpacing: -3,
                  marginTop: 22,
                }}
              >
                <RedPenWrap mode="circle" startFrame={78} durationFrames={12} color={NBE_COLORS.red} strokeWidth={8} padX={22} padY={8}>
                  <AnimatedNumberRoll from={0} to={7.6} startFrame={16} durationFrames={46} decimals={2} prefix="$" suffix="B" />
                </RedPenWrap>
              </div>
              <div style={{ width: 520, height: 6, backgroundColor: NBE_COLORS.ink, marginTop: 34 }} />
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 25, fontWeight: 700, color: NBE_COLORS.inkSoft, marginTop: 26 }}>
                $4,237M + $3,362M = $7,599M
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: NBE_COLORS.muted, marginTop: 12 }}>
                Excludes unredeemed deferred balance
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[6].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, top: 128, width: 700 }}>
              <PillBadge text="THE FLOOR CHECK  ·  FY2025" />
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 24, lineHeight: 0.98 }}>
                Still bigger than Delta&apos;s entire operating profit.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, color: NBE_COLORS.muted, marginTop: 28, lineHeight: 1.55 }}>
                Total Op. Income: $5.822B (9.2% margin)
                <br />
                GAAP Loyalty Rev: $7.599B
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 68, fontWeight: 700, color: NBE_COLORS.red, marginTop: 36, transform: "rotate(-2deg)" }}>
                +$1.78B above all operating profit!
              </div>
            </div>
            <MarkerChart
              title="GAAP Loyalty vs Operating Profit ($B)"
              subtitle="Delta Air Lines · FY2025 Form 10-K"
              x={880}
              y={140}
              width={940}
              height={790}
              startFrame={4}
              maxValue={9.2}
              seed={43}
              data={[
                { label: "Total Op. Profit", value: 5.822, displayValue: "$5.82B" },
                { label: "GAAP Loyalty Rev", value: 7.599, displayValue: "$7.60B", isRed: true },
              ]}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: axp_21pct_secret (1223f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_09_bank_hq.mp4"
          mode="fullbleed"
          startFrom={60}
          kicker="FLIP THE PARTNERSHIP  ·  AXP 10-K"
          brightness={1.18}
          contrast={1.06}
        >
          <div style={{ position: "absolute", left: 88, top: 440, maxWidth: 1120 }}>
            <PillBadge text="AMERICAN EXPRESS CO.  ·  CIK 0000004962" bg={NBE_COLORS.ink} />
            <div
              style={{
                fontFamily: NBE_FONTS.hand,
                fontSize: 96,
                fontWeight: 700,
                color: "#FFFFFF",
                lineHeight: 0.94,
                marginTop: 18,
                transform: "rotate(-2deg)",
                textShadow: "0 8px 24px rgba(17,17,17,0.7)",
              }}
            >
              Open the bank&apos;s own filing.
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[1].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 116, bottom: 88, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div
                style={{
                  width: 1380,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `4px solid ${NBE_COLORS.red}`,
                  padding: "64px 76px",
                  transform: "rotate(-1.2deg)",
                  boxShadow: "0 36px 76px rgba(0,0,0,0.45)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    borderBottom: `3px solid ${NBE_COLORS.ink}`,
                    paddingBottom: 20,
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 19,
                    fontWeight: 700,
                    letterSpacing: 2.2,
                    color: NBE_COLORS.muted,
                  }}
                >
                  <span>UNITED STATES SEC  ·  FORM 10-K</span>
                  <span>ACCESSION 0000004962-26-000080</span>
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 42, lineHeight: 0.94 }}>
                  DELTA{" "}
                  <RedPenWrap mode="circle" startFrame={24} durationFrames={14} color={NBE_COLORS.red} strokeWidth={8} padX={22} padY={6}>
                    CO-BRAND
                  </RedPenWrap>{" "}
                  DISCLOSURE
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 54, fontWeight: 700, color: NBE_COLORS.inkSoft, marginTop: 28 }}>
                  American Express Company (AXP) — FY2025
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 34, paddingTop: 22, borderTop: `1.5px solid ${NBE_COLORS.ruleStrong}` }}>
                  FILED: FEB 6, 2026 &nbsp;|&nbsp; FY25 NET INCOME: $10.833B
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_05_shopping.mp4"
          mode="split"
          side="left"
          startFrom={45}
          kicker="AXP GLOBAL SPENDING"
          markerNote="One airline card."
          brightness={1.08}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 74, right: 74, top: 190 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
                DELTA SHARE OF AMEX WORLDWIDE
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 14 }}>
                BILLED BUSINESS
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 172, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 10 }}>
                ~
                <AnimatedNumberRoll from={0} to={13} startFrame={16} durationFrames={42} decimals={0} suffix="%" />
              </div>
              <div
                style={{
                  display: "flex",
                  width: "100%",
                  height: 62,
                  marginTop: 36,
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                }}
              >
                <div style={{ width: "13%", backgroundColor: NBE_COLORS.red }} />
                <div style={{ flex: 1, backgroundColor: NBE_COLORS.barGrey, display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 20, fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.inkSoft }}>
                  87% ALL OTHER AMEX
                </div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.muted, marginTop: 18 }}>
                Source: AXP FY2025 Form 10-K (as of Dec 31, 2025)
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S3[3].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.06} punchAtFrame={68} punchBoost={0.04}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 138, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 23, fontWeight: 700, letterSpacing: 3.4, color: "rgba(255,255,255,0.9)" }}>
                DELTA SHARE OF AMEX WORLDWIDE CARD MEMBER LOANS
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 310,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  lineHeight: 0.9,
                  marginTop: 34,
                }}
              >
                <RedPenWrap mode="underline" startFrame={64} durationFrames={12} color="#FFFFFF" strokeWidth={11} padX={14} padY={6}>
                  ~21%
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 78, fontWeight: 700, color: "#FFFFFF", marginTop: 38, transform: "rotate(-1.8deg)" }}>
                And even wilder — it&apos;s the loan book.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[4].durationFrames} entry="desk-settle" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 128 }}>
              <PillBadge text="WHAT ~21% ACTUALLY MEANS" />
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 22, lineHeight: 0.98 }}>
                More than <span style={{ color: NBE_COLORS.red }}>1 in every 5</span> global dollars owed to Amex sits on a Delta card.
              </div>
              <FiveCardGrid />
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, color: NBE_COLORS.muted, marginTop: 48, textAlign: "center" }}>
                AXP FY2025 Form 10-K · Worldwide Card Member Loans · Dec 31, 2025
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_03_airport.mp4"
          mode="split"
          side="right"
          kicker="CONTRACT LOCK-IN"
          markerNote="Locked through 2029."
          brightness={1.1}
          contrast={1.05}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 74, right: 74, top: 170 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
                EXCLUSIVE PARTNERSHIP HORIZON
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 18 }}>
                END OF{" "}
                <RedPenWrap mode="circle" startFrame={72} durationFrames={12} color={NBE_COLORS.red} strokeWidth={7} padX={18} padY={6}>
                  2029
                </RedPenWrap>
              </div>
              <div style={{ marginTop: 48, display: "flex", flexDirection: "column", gap: 22 }}>
                <div style={{ borderLeft: `6px solid ${NBE_COLORS.red}`, paddingLeft: 24 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, color: NBE_COLORS.muted }}>AXP FY25 NET INCOME</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 38, fontWeight: 700, color: NBE_COLORS.ink }}>$10.833B</div>
                </div>
                <div style={{ borderLeft: `6px solid ${NBE_COLORS.ink}`, paddingLeft: 24 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, color: NBE_COLORS.muted }}>DELTA CO-BRAND LOANS</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 38, fontWeight: 700, color: NBE_COLORS.red }}>~21% Worldwide</div>
                </div>
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* HERO 3D DIORAMA: Card Tower -> Coin Arc -> Jetliner */}
      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <AirlineBankDiorama
          mode="card_plane"
          width={1920}
          height={1080}
          startFrame={0}
          sweepDurationFrames={S3[6].durationFrames}
          zoomScale={1}
          showLabels
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_02_cabin.mp4"
          mode="fullbleed"
          kicker="9M 2026 MOMENTUM  ·  Q3 2026 FORM 10-Q"
          brightness={1.28}
          contrast={1.08}
          saturate={1.06}
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              top: 392,
              backgroundColor: "rgba(253,253,251,0.97)",
              border: `4px solid ${NBE_COLORS.ink}`,
              padding: "32px 54px",
              boxShadow: "0 24px 52px rgba(17,17,17,0.32)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.muted }}>
              9M 2026 AMEX REMUNERATION TO DELTA
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 36, marginTop: 14 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 118, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96 }}>
                $6.9B
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 80, fontWeight: 700, color: NBE_COLORS.red }}>
                <RedPenWrap mode="circle" startFrame={16} durationFrames={12} color={NBE_COLORS.red} strokeWidth={7} padX={18} padY={4}>
                  +14% YoY
                </RedPenWrap>
              </div>
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: NBE_COLORS.inkSoft, marginTop: 16 }}>
              vs. 9M 2026 Delta Operating Income: $3.819B
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[8].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.055}>
            <div style={{ position: "absolute", left: 96, right: 96, top: 188 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: NBE_COLORS.barGrey }}>
                THE REAL PARTNERSHIP
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 98, fontWeight: 700, color: "rgba(255,255,255,0.6)", marginTop: 22 }}>
                <RedPenWrap mode="strike" startFrame={6} durationFrames={12} color={NBE_COLORS.red} strokeWidth={9} padX={10} padY={4}>
                  NOT SPONSORING AN AIRLINE.
                </RedPenWrap>
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 112,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 0.96,
                  marginTop: 38,
                  maxWidth: 1200,
                }}
              >
                Co-owning a <span style={{ color: NBE_COLORS.red }}>high-income</span> spending habit.
              </div>
              <PhotoCutout
                src="media/nbe/airplane_card_cutout.png"
                x={1160}
                y={190}
                width={500}
                startFrame={22}
                rotationDeg={4}
                stickerBorderPx={10}
              />
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
