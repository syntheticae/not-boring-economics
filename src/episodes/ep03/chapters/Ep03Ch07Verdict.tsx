import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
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

const CH07 = getEp03Chapter("ch07");
const B1 = getBeat(CH07, "verdict_recap");
const B2 = getBeat(CH07, "stress_test");
const B3 = getBeat(CH07, "next_ep04_tease");

const S1 = sliceSubShots(B1, 145);
const S2 = sliceSubShots(B2, 145);
const S3 = sliceSubShots(B3, 145);

/** Exact sum of fullbleed & split B-roll <Sequence> durations in ch07 (B1: 80+106=186, B2: 129+75+107+140=451, B3: 144+144+143=431). */
export const brollDurationFrames = 1068;

/**
 * EP03 Chapter 7 — Verdict, Risk Factors & EP04 Tease (2214f / 73.80s).
 * Beats: verdict_recap, stress_test, next_ep04_tease.
 */
export const Ep03Ch07Verdict: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: 14, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.36, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 14, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 10, src: "audio/sfx/seismic_impact.wav", volume: 0.4, durationFrames: 28 },
    { frame: B1.startFrame + S1[4].startFrame + 14, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.42, durationFrames: 22 },
    { frame: B2.startFrame + S2[1].startFrame + 10, src: "audio/sfx/paper_snap.wav", volume: 0.36, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 8, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.38, durationFrames: 18 },
    { frame: B2.startFrame + S2[3].startFrame + 8, src: "audio/sfx/sub_drop.wav", volume: 0.4, durationFrames: 26 },
    { frame: B2.startFrame + S2[5].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.36, durationFrames: 42 },
    { frame: B2.startFrame + S2[6].startFrame + 12, src: "audio/sfx/sfx_card_slap.wav", volume: 0.36, durationFrames: 18 },
    { frame: B2.startFrame + S2[7].startFrame + 6, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.42, durationFrames: 22 },
    { frame: B3.startFrame + S3[0].startFrame + 14, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.38, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 16, src: "audio/sfx/cinema_riser.wav", volume: 0.28, durationFrames: 42 },
    { frame: B3.startFrame + S3[3].startFrame + 12, src: "audio/sfx/seismic_impact.wav", volume: 0.42, durationFrames: 28 },
    { frame: B3.startFrame + S3[4].startFrame + 14, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.28, durationFrames: 26 },
    { frame: B3.startFrame + S3[5].startFrame + 14, src: "audio/sfx/chapter_sting.wav", volume: 0.34, durationFrames: 46 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc="audio/nbe_grooves/bgm_groove_main.mp3"
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.12}
        bgmOutroVol={0.22}
        silenceDips={[
          { startFrame: 322, endFrame: 338, fadeFrames: 5 }, // Before "$50 billion float"
          { startFrame: 778, endFrame: 794, fadeFrames: 5 }, // Before "21% Delta loan concentration"
          { startFrame: 1288, endFrame: 1305, fadeFrames: 5 }, // Before "reverses fast"
          { startFrame: 1858, endFrame: 1874, fadeFrames: 5 }, // Before "$78 billion advertising engine"
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: verdict_recap (541f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_12_sky_cruise.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07  ·  THE VERDICT"
          startFrom={10}
          brightness={1.14}
          contrast={1.08}
        >
          <div style={{ position: "absolute", left: 88, top: 470, maxWidth: 1080 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.6, backgroundColor: NBE_COLORS.red, color: "#FFFFFF", display: "inline-block", padding: "9px 20px" }}>
              STEP BACK &amp; LOOK AT THE MACHINE
            </div>
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 98, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18, transform: "rotate(-2deg)", textShadow: "0 8px 26px rgba(17,17,17,0.72)" }}>
              Admire the sheer audacity.
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[1].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 150 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>
                HOW ALUMINUM BECAME A CURRENCY
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 32, marginTop: 62 }}>
                <div style={{ flex: 1, backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.ink}`, padding: "36px 34px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, color: NBE_COLORS.muted }}>INPUT</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 10 }}>
                    ALUMINUM TUBES
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red }}>→</div>
                <div style={{ flex: 1, backgroundColor: NBE_COLORS.red, border: `3px solid ${NBE_COLORS.ink}`, padding: "36px 34px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, color: "rgba(255,255,255,0.88)" }}>ENGINE</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 700, color: "#FFFFFF", marginTop: 10 }}>
                    LOYALTY CURRENCY
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red }}>→</div>
                <div style={{ flex: 1, backgroundColor: NBE_COLORS.ink, border: `3px solid ${NBE_COLORS.ink}`, padding: "36px 34px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, color: NBE_COLORS.barGrey }}>WALL ST. BUYERS</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 700, color: "#FFFFFF", marginTop: 10 }}>
                    AMEX · CHASE · CITI
                  </div>
                </div>
              </div>
              <PhotoCutout
                src="media/nbe/airplane_card_cutout.png"
                x={610}
                y={500}
                width={660}
                startFrame={14}
                rotationDeg={-2}
                stickerBorderPx={10}
              />
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_04_piggy_bank.mp4"
          mode="split"
          side="left"
          kicker="ESCAPED COMMODITY HELL"
          markerNote="FY2025 margins."
          startFrom={20}
          brightness={1.26}
          contrast={1.08}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 84, top: 195 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.muted }}>
                BIG THREE FY2025 OP. MARGINS
              </div>
              {[
                { name: "DELTA (DAL)", margin: "9.2%", sub: "$5.82B op. income" },
                { name: "UNITED (UAL)", margin: "8.0%", sub: "$4.71B op. income" },
                { name: "AMERICAN (AAL)", margin: "2.7%", sub: "$1.47B op. income" },
              ].map((r) => (
                <div
                  key={r.name}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    borderBottom: `2px solid ${NBE_COLORS.ruleStrong}`,
                    padding: "22px 0",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.ink }}>{r.name}</div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, color: NBE_COLORS.muted }}>{r.sub}</div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.red }}>{r.margin}</div>
                </div>
              ))}
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S1[3].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.06}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 185, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 23, fontWeight: 700, letterSpacing: 3.4, color: "rgba(255,255,255,0.9)" }}>
                BIG THREE ZERO-INTEREST FLOAT · FY2025 YEAR-END
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 230, fontWeight: 800, color: "#FFFFFF", letterSpacing: -5, lineHeight: 0.96, marginTop: 32 }}>
                <AnimatedNumberRoll from={0} to={50.05} startFrame={6} durationFrames={26} prefix="$" suffix="B" decimals={2} />
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 25, fontWeight: 700, color: NBE_COLORS.ink, backgroundColor: NBE_COLORS.receipt, display: "inline-block", padding: "12px 28px", marginTop: 40 }}>
                DAL $16.42B &nbsp;+&nbsp; AAL $17.72B &nbsp;+&nbsp; UAL $15.91B
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S1[4].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.05}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 205 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: NBE_COLORS.red }}>
                DELTA FY2025 DEBT SCHEDULE
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 156, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 22 }}>
                <RedPenWrap mode="circle" startFrame={16} durationFrames={12} color={NBE_COLORS.red} strokeWidth={9} padX={28} padY={10}>
                  4.1×
                </RedPenWrap>{" "}
                MORE DEBT
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 700, color: NBE_COLORS.barGrey, marginTop: 34 }}>
                MORTGAGED ON SOFTWARE POINTS THAN JET ENGINES.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, color: NBE_COLORS.red, fontWeight: 700, marginTop: 24 }}>
                SkyMiles IP Ltd. $4.01B &nbsp;vs.&nbsp; Physical Aircraft $0.97B
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: stress_test (811f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_07_jet_engine.mp4"
          mode="fullbleed"
          kicker="ITEM 1A  ·  RISK FACTORS STRESS TEST"
          startFrom={55}
          brightness={1.22}
          contrast={1.08}
        >
          <div style={{ position: "absolute", left: 88, top: 440, maxWidth: 1180 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, backgroundColor: NBE_COLORS.red, color: "#FFFFFF", display: "inline-block", padding: "9px 20px" }}>
              THREE REAL 10-K RISKS
            </div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 108, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 18, textShadow: "0 8px 26px rgba(17,17,17,0.72)" }}>
              What breaks a credit card bank with wings?
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[1].durationFrames} entry="whip-right" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 195 }}>
              <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.red, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 2.8, padding: "10px 24px" }}>
                RISK FACTOR 01
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 122, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 28 }}>
                Consumer Credit Downturn
              </div>
              <div style={{ width: 640, height: 7, backgroundColor: NBE_COLORS.ink, marginTop: 32 }} />
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red, marginTop: 30, transform: "rotate(-1.5deg)" }}>
                Cardholders stop spending — or start defaulting.
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_09_bank_hq.mp4"
          mode="split"
          side="right"
          kicker="AXP FY2025 10-K"
          markerNote="Concentrated bet."
          startFrom={85}
          brightness={1.24}
          contrast={1.08}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 84, right: 64, top: 195 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
                DELTA LOAN CONCENTRATION AT AMEX
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 168, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 20 }}>
                <RedPenWrap mode="circle" startFrame={12} durationFrames={12} color={NBE_COLORS.red} strokeWidth={8} padX={24} padY={8}>
                  21%
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 23, color: NBE_COLORS.muted, marginTop: 34, lineHeight: 1.5 }}>
                Of worldwide Card Member loans
                <br />
                (~13% of worldwide billed business)
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S2[3].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.055}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 225, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: NBE_COLORS.barGrey }}>
                WHEN THE CYCLE TURNS
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 146, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 28 }}>
                GUSHER →{" "}
                <RedPenWrap mode="underline" startFrame={12} durationFrames={12} color={NBE_COLORS.red} strokeWidth={10} padX={10} padY={8}>
                  DRAG.
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.red, fontWeight: 700, marginTop: 48 }}>
                NEXT → RISK FACTOR 02: REGULATION
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_10_ledger.mp4"
          mode="fullbleed"
          kicker="RISK FACTOR 02  ·  REGULATION"
          startFrom={55}
          brightness={1.24}
          contrast={1.08}
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              top: 380,
              backgroundColor: "rgba(253,253,251,0.97)",
              border: `3.5px solid ${NBE_COLORS.ink}`,
              padding: "36px 56px",
              boxShadow: "0 24px 54px rgba(17,17,17,0.28)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.red }}>
              LEGISLATIVE TARGET
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 88, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 12 }}>
              Swipe Fees &amp; Loyalty Rules
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 12 }}>
              Bills targeting credit card interchange margins
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[5].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, top: 205, width: 760 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                HOW PERKS GET PAID FOR
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 86, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 18 }}>
                Squeeze the swipe, lose the perk.
              </div>
            </div>
            <ThermalReceipt
              header="INTERCHANGE ECONOMICS"
              subHeader="RISK FACTOR AUDIT"
              x={980}
              y={165}
              width={680}
              rotationDeg={-1.6}
              framesPerLine={14}
              items={[
                { label: "Card Swipe-Fee Margin", price: "SUBSIDIZES" },
                { label: "Free Checked Bags", price: "AT RISK", sublabel: "If interchange capped" },
              ]}
              circleIndex={1}
              circleStartFrame={34}
              footer="SOURCE: SEC RISK FACTORS"
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_11_boarding.mp4"
          mode="split"
          side="left"
          kicker="RISK FACTOR 03"
          markerNote="Customers cancel."
          startFrom={65}
          brightness={1.1}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 84, top: 205 }}>
              <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.red, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, padding: "8px 20px" }}>
                RISK FACTOR 03
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 84, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 22 }}>
                Debasement Fatigue
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 23, color: NBE_COLORS.muted, marginTop: 26, lineHeight: 1.55 }}>
                · Rising award prices
                <br />
                · Lounge gatekeeping
                <br />
                · Cardholders canceling
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S2[7].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.06}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 215, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 148, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96 }}>
                THE FLYWHEEL REVERSES FAST.
              </div>
              <div style={{ display: "flex", justifyContent: "center", gap: 28, marginTop: 52 }}>
                {["01 CREDIT DOWNTURN", "02 SWIPE REGULATION", "03 DEBASEMENT FATIGUE"].map((item) => (
                  <div
                    key={item}
                    style={{
                      backgroundColor: NBE_COLORS.ink,
                      color: "#FFFFFF",
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 22,
                      fontWeight: 700,
                      padding: "16px 28px",
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: next_ep04_tease (862f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_01_takeoff.mp4"
          mode="fullbleed"
          kicker="REMEMBER THE $299 TICKET?"
          startFrom={45}
          brightness={1.08}
          contrast={1.08}
        >
          <PhotoCutout
            src="media/ep03/boarding_pass_cutout.png"
            x={1080}
            y={240}
            width={680}
            startFrame={10}
            rotationDeg={4}
            stickerBorderPx={10}
          />
          <div style={{ position: "absolute", left: 88, top: 430, backgroundColor: "rgba(253,253,251,0.97)", border: `3.5px solid ${NBE_COLORS.ink}`, padding: "32px 52px" }}>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 108, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96 }}>
              <RedPenWrap mode="strike" startFrame={16} durationFrames={12} color={NBE_COLORS.red} strokeWidth={9} padX={12} padY={6}>
                $299
              </RedPenWrap>{" "}
              FUNNEL
            </div>
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 56, fontWeight: 700, color: NBE_COLORS.red, marginTop: 12, transform: "rotate(-2deg)" }}>
              The seat just acquires your wallet.
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[1].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 170 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>
                THE REAL PRODUCT
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 36, marginTop: 52 }}>
                <div style={{ flex: 1, backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.ink}`, padding: "40px 36px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.muted }}>STEP 1</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 10 }}>$299 Seat</div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red }}>→</div>
                <div style={{ flex: 1, backgroundColor: NBE_COLORS.receipt, border: `3.5px solid ${NBE_COLORS.red}`, padding: "40px 36px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.red }}>STEP 2</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 10 }}>Co-Brand Card</div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red }}>→</div>
                <div style={{ flex: 1, backgroundColor: NBE_COLORS.ink, border: `3px solid ${NBE_COLORS.ink}`, padding: "40px 36px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.barGrey }}>STEP 3</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", marginTop: 10 }}>$50.05B Float</div>
                </div>
              </div>
              <PhotoCutout
                src="media/ep03/gold_card_cutout.png"
                x={720}
                y={465}
                width={460}
                startFrame={20}
                rotationDeg={-4}
                stickerBorderPx={10}
              />
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_03_airport.mp4"
          mode="split"
          side="right"
          kicker="COMING IN EPISODE 04"
          markerNote="Another secret tollbooth."
          startFrom={45}
          brightness={1.12}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 84, right: 64, top: 220 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                NOT JUST AIRLINES
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 22 }}>
                Every giant hides a tollbooth inside a familiar product.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[3].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.055}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 185 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: NBE_COLORS.red }}>
                NEXT EPISODE · EP04 · AMAZON FORM 10-K
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 210, fontWeight: 800, color: "#FFFFFF", letterSpacing: -5, lineHeight: 0.96, marginTop: 28 }}>
                <RedPenWrap mode="circle" startFrame={22} durationFrames={12} color={NBE_COLORS.red} strokeWidth={9} padX={28} padY={10}>
                  $78B
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 90, fontWeight: 700, color: NBE_COLORS.barGrey, marginTop: 32 }}>
                ADVERTISING ENGINE BEHIND AMAZON.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_06_cash.mp4"
          mode="fullbleed"
          kicker="NEXT FORENSIC AUDIT  ·  EPISODE 04"
          startFrom={60}
          brightness={1.16}
          contrast={1.08}
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              top: 385,
              backgroundColor: "rgba(253,253,251,0.97)",
              border: `3.5px solid ${NBE_COLORS.ink}`,
              padding: "36px 56px",
              boxShadow: "0 24px 54px rgba(17,17,17,0.28)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.red }}>
              HIDDEN INSIDE EVERY FREE PRIME BOX
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 92, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 12 }}>
              $78B Ad Tollbooth
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 10 }}>
              Tucked behind the cardboard box on your porch.
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[5].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 155, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.4, color: NBE_COLORS.red }}>
                NOT BORING ECONOMICS
              </div>
              <div
                style={{
                  display: "inline-block",
                  marginTop: 34,
                  backgroundColor: NBE_COLORS.red,
                  color: "#FFFFFF",
                  border: `5px solid ${NBE_COLORS.ink}`,
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 132,
                  fontWeight: 700,
                  letterSpacing: 3,
                  padding: "20px 76px",
                  boxShadow: "0 26px 56px rgba(17,17,17,0.22)",
                }}
              >
                SUBSCRIBE
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 38, transform: "rotate(-1.5deg)" }}>
                So you catch the next forensic audit → EP04: Amazon $78B Ads
              </div>
              <div
                style={{
                  margin: "84px auto 0 auto",
                  maxWidth: 1460,
                  borderTop: `2px solid ${NBE_COLORS.ruleStrong}`,
                  paddingTop: 22,
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 18,
                  color: NBE_COLORS.muted,
                  lineHeight: 1.5,
                }}
              >
                EDUCATIONAL DISCLAIMER: Business &amp; economic analysis only — NOT financial, investment, or tax advice.
                Primary metrics audited from SEC EDGAR Form 10-K / 10-Q filings (DAL, AXP, AAL, UAL); 2026 program changes
                are press reporting (AFAR, CNN, The Points Guy, WTHR) and explicitly labeled separately.
              </div>
            </div>
            <ForensicStamp
              topLabel="EPISODE 03 COMPLETE"
              text="AUDIT CLOSED"
              subLabel="NEXT: AMAZON FORM 10-K"
              startFrame={20}
              x={1320}
              y={145}
              width={480}
              rotationDeg={8}
              color={NBE_COLORS.ink}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
