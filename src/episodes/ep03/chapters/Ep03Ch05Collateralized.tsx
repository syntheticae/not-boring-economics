import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AirlineBankDiorama } from "../../../components/nbe/AirlineBankDiorama";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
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

const CH05 = getEp03Chapter("ch05");
const B1 = getBeat(CH05, "skymiles_ip_open");
const B2 = getBeat(CH05, "debt_4x_ratio");
const B3 = getBeat(CH05, "american_citi_cliff");

const S1 = sliceSubShots(B1, 145);
const S2 = sliceSubShots(B2, 145);
const S3 = sliceSubShots(B3, 145);

/** Exact sum of fullbleed & split B-roll <Sequence> durations in ch05 (B1: 118+87+80=285, B2: 106+125+95+120+91=537, B3: 134+134+133+133+133+133=800). */
export const brollDurationFrames = 1622;

/**
 * EP03 Chapter 5 — Collateralized: SkyMiles IP Ltd. vs. Physical Fleet (3347f / 111.57s).
 * Beats: skymiles_ip_open, debt_4x_ratio, american_citi_cliff.
 * Hero 3D Diorama: AirlineBankDiorama mode="miles_vault" mounted on B2[7].
 */
export const Ep03Ch05Collateralized: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: 18, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.36, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 8, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.42, durationFrames: 22 },
    { frame: B1.startFrame + S1[3].startFrame + 4, src: "audio/sfx/sub_drop.wav", volume: 0.38, durationFrames: 26 },
    { frame: B1.startFrame + S1[5].startFrame + 16, src: "audio/sfx/page-turn.wav", volume: 0.4, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.38, durationFrames: 42 },
    { frame: B2.startFrame + S2[2].startFrame + 8, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.38, durationFrames: 18 },
    { frame: B2.startFrame + S2[3].startFrame + 12, src: "audio/sfx/metal_clank.wav", volume: 0.34, durationFrames: 24 },
    { frame: B2.startFrame + S2[5].startFrame + 18, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[6].startFrame + 8, src: "audio/sfx/seismic_impact.wav", volume: 0.42, durationFrames: 28 },
    { frame: B2.startFrame + S2[7].startFrame + 4, src: "audio/sfx/cinema_riser.wav", volume: 0.3, durationFrames: 48 },
    { frame: B2.startFrame + S2[7].startFrame + 21, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.44, durationFrames: 22 },
    { frame: B2.startFrame + S2[10].startFrame + 24, src: "audio/sfx/paper_snap.wav", volume: 0.36, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 10, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.28, durationFrames: 26 },
    { frame: B3.startFrame + S3[3].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.36, durationFrames: 18 },
    { frame: B3.startFrame + S3[5].startFrame + 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.38, durationFrames: 18 },
    { frame: B3.startFrame + S3[6].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.44, durationFrames: 28 },
    { frame: B3.startFrame + S3[7].startFrame + 12, src: "audio/sfx/paper_snap.wav", volume: 0.36, durationFrames: 18 },
    { frame: B3.startFrame + S3[9].startFrame + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.36, durationFrames: 42 },
    { frame: B3.startFrame + S3[10].startFrame + 10, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.26, durationFrames: 26 },
    { frame: B3.startFrame + S3[11].startFrame + 18, src: "audio/sfx/chapter_sting.wav", volume: 0.32, durationFrames: 42 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc="audio/nbe_grooves/bgm_groove_pulse.mp3"
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.12}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 760, endFrame: 777, fadeFrames: 5 }, // Before "$972M" aircraft total
          { startFrame: 1230, endFrame: 1245, fadeFrames: 5 }, // Before "$4.01B" SkyMiles total
          { startFrame: 1319, endFrame: 1337, fadeFrames: 5 }, // Before "4.1x more debt"
          { startFrame: 2602, endFrame: 2619, fadeFrames: 5 }, // Before "56x net income"
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: skymiles_ip_open (584f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_07_jet_engine.mp4"
          mode="fullbleed"
          kicker="CHAPTER 05  ·  FOLLOW THE COLLATERAL"
          startFrom={10}
          brightness={1.24}
          contrast={1.08}
          saturate={1.06}
        >
          <PhotoCutout
            src="media/nbe/airplane_card_cutout.png"
            x={1080}
            y={230}
            width={690}
            startFrame={8}
            rotationDeg={-3}
            stickerBorderPx={10}
          />
          <div style={{ position: "absolute", left: 88, top: 495, maxWidth: 960 }}>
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
              CREDIT CARD PROGRAM vs. ALUMINUM FLEET
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.hand,
                fontSize: 94,
                fontWeight: 700,
                color: "#FFFFFF",
                lineHeight: 0.94,
                marginTop: 18,
                transform: "rotate(-2deg)",
                textShadow: "0 8px 26px rgba(17,17,17,0.72)",
              }}
            >
              Lenders already picked a winner.
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S1[1].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.06}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 220 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: 3.4,
                  color: NBE_COLORS.barGrey,
                }}
              >
                STOP LISTENING TO ANALYSTS
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 154,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  lineHeight: 0.94,
                  marginTop: 32,
                }}
              >
                <RedPenWrap
                  mode="underline"
                  startFrame={10}
                  durationFrames={14}
                  color={NBE_COLORS.red}
                  strokeWidth={10}
                  padX={10}
                  padY={8}
                >
                  FOLLOW THE COLLATERAL.
                </RedPenWrap>
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 64,
                  fontWeight: 700,
                  color: NBE_COLORS.red,
                  marginTop: 48,
                  transform: "rotate(-1.5deg)",
                }}
              >
                Bondholders do not buy slogans — they demand hard backing.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_09_bank_hq.mp4"
          mode="fullbleed"
          kicker="BANK LENDING RULE #1"
          badgeText="Billions at Risk"
          badgeSub="When banks lend to a cyclical airline industry."
          startFrom={15}
          brightness={1.24}
          contrast={1.08}
          saturate={1.05}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S1[3].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.05}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 210 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 3.4,
                  color: "rgba(255,255,255,0.88)",
                }}
              >
                ONE BLUNT UNDERWRITING QUESTION
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 136,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 0.96,
                  marginTop: 34,
                }}
              >
                &ldquo;If everything goes wrong...&rdquo;
              </div>
              <div
                style={{
                  width: 440,
                  height: 7,
                  backgroundColor: NBE_COLORS.ink,
                  marginTop: 52,
                }}
              />
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_01_takeoff.mp4"
          mode="split"
          side="right"
          kicker="DEFAULT SCENARIO"
          markerNote="Seize the safest cash cow."
          startFrom={25}
          brightness={1.06}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 84, right: 64, top: 230 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: 2.6,
                  color: NBE_COLORS.red,
                }}
              >
                SECURED LENDERS ASK:
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 94,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 1.0,
                  marginTop: 26,
                }}
              >
                What asset can we seize{" "}
                <RedPenWrap
                  mode="circle"
                  startFrame={14}
                  durationFrames={12}
                  color={NBE_COLORS.red}
                  strokeWidth={7}
                  padX={20}
                  padY={6}
                >
                  first?
                </RedPenWrap>
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 24,
                  color: NBE_COLORS.muted,
                  marginTop: 42,
                }}
              >
                Next clue: Delta Air Lines (DAL)
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[5].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 132, bottom: 88, display: "flex", alignItems: "center" }}>
              <div
                style={{
                  width: 1240,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                  padding: "56px 68px",
                  transform: "rotate(-1.0deg)",
                  boxShadow: "0 30px 62px rgba(17,17,17,0.18)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    borderBottom: `3px solid ${NBE_COLORS.ink}`,
                    paddingBottom: 18,
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    letterSpacing: 2.2,
                    color: NBE_COLORS.muted,
                  }}
                >
                  <span>SEC EDGAR  ·  DAL FY2025 FORM 10-K</span>
                  <span>ACCESSION 0000027904-26-000013</span>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 118,
                    fontWeight: 700,
                    color: NBE_COLORS.ink,
                    lineHeight: 0.94,
                    marginTop: 34,
                  }}
                >
                  THE{" "}
                  <RedPenWrap
                    mode="circle"
                    startFrame={20}
                    durationFrames={14}
                    color={NBE_COLORS.red}
                    strokeWidth={8}
                    padX={22}
                    padY={8}
                  >
                    DEBT SCHEDULE
                  </RedPenWrap>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.serif,
                    fontSize: 52,
                    fontWeight: 700,
                    color: NBE_COLORS.inkSoft,
                    marginTop: 28,
                  }}
                >
                  Delta Air Lines, Inc. — Long-Term Debt Footnote
                </div>
                <div
                  style={{
                    marginTop: 36,
                    paddingTop: 22,
                    borderTop: `1.5px solid ${NBE_COLORS.ruleStrong}`,
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 22,
                    color: NBE_COLORS.muted,
                  }}
                >
                  FILED: FEB 11, 2026 &nbsp;|&nbsp; YEAR ENDED: DEC 31, 2025
                </div>
              </div>
            </div>
            <PhotoCutout
              src="media/ep03/gold_card_cutout.png"
              x={1330}
              y={340}
              width={460}
              startFrame={24}
              rotationDeg={7}
              stickerBorderPx={10}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: debt_4x_ratio (1164f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_08_fuel_truck.mp4"
          mode="split"
          side="left"
          kicker="AIRCRAFT-SECURED DEBT"
          markerNote="Physical steel & wings."
          startFrom={20}
          brightness={1.02}
          contrast={1.07}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 84, top: 220 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: 2.6,
                  color: NBE_COLORS.muted,
                }}
              >
                ACTUAL PHYSICAL AIRCRAFT
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 64,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  marginTop: 18,
                }}
              >
                Secured Certificates
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 152,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  letterSpacing: -3,
                  lineHeight: 0.98,
                  marginTop: 26,
                }}
              >
                <AnimatedNumberRoll from={0} to={894} startFrame={16} durationFrames={26} prefix="$" suffix="M" />
              </div>
              <div style={{ width: 460, height: 6, backgroundColor: NBE_COLORS.ink, marginTop: 26 }} />
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 22,
                  color: NBE_COLORS.muted,
                  marginTop: 22,
                }}
              >
                FY2025 10-K · Equipment Trust Certificates
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[1].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, top: 180, width: 780 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: 2.6,
                  color: NBE_COLORS.muted,
                }}
              >
                DAL FY2025 DEBT SCHEDULE
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 88,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 0.98,
                  marginTop: 20,
                }}
              >
                Every dollar backed by airplanes.
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 64,
                  fontWeight: 700,
                  color: NBE_COLORS.red,
                  marginTop: 34,
                  transform: "rotate(-2deg)",
                }}
              >
                Less than one billion total.
              </div>
            </div>
            <ThermalReceipt
              header="AIRCRAFT COLLATERAL"
              subHeader="DAL FY2025 FORM 10-K"
              x={1010}
              y={140}
              width={660}
              rotationDeg={-1.8}
              framesPerLine={12}
              items={[
                { label: "Aircraft Certificates", price: "$894M" },
                { label: "Aircraft Notes", price: "$78M" },
                { label: "TOTAL AIRCRAFT-BACKED", price: "$972M", sublabel: "$0.97B secured by fleet" },
              ]}
              circleIndex={2}
              circleStartFrame={42}
              footer="PHYSICAL JETLINER DEBT"
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_10_ledger.mp4"
          mode="fullbleed"
          kicker="LOOK ONE ROW ABOVE IT"
          startFrom={15}
          brightness={1.24}
          contrast={1.08}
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
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.muted }}>
              AIRCRAFT-BACKED SUBTOTAL
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 118, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 10 }}>
              $972M
            </div>
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 56, fontWeight: 700, color: NBE_COLORS.red, marginTop: 10, transform: "rotate(-2deg)" }}>
              Now look RIGHT above that line...
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S2[3].durationFrames} entry="whip-right" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 148 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: NBE_COLORS.red }}>
                COLLATERAL SUBSIDIARY STRUCTURE
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 94, fontWeight: 800, color: "#FFFFFF", marginTop: 18 }}>
                SkyMiles IP Ltd.
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 36, marginTop: 64 }}>
                <div style={{ border: "3px solid rgba(255,255,255,0.4)", padding: "34px 44px", width: 470 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.barGrey }}>PARENT AIRLINE</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 700, color: "#FFFFFF", marginTop: 10 }}>
                    DELTA AIR LINES
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 68, fontWeight: 700, color: NBE_COLORS.red }}>→</div>
                <div style={{ backgroundColor: NBE_COLORS.red, border: "3px solid #FFFFFF", padding: "36px 50px", flex: 1 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: "rgba(255,255,255,0.88)" }}>
                    RING-FENCED IP SUBSIDIARY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 700, color: "#FFFFFF", marginTop: 8 }}>
                    SKYMILES IP LTD.
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: "#FFFFFF", marginTop: 14 }}>
                    Loyalty Brand &nbsp;·&nbsp; Member Data &nbsp;·&nbsp; Bank Contracts
                  </div>
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_05_shopping.mp4"
          mode="split"
          side="right"
          kicker="LOYALTY-BACKED NOTES"
          markerNote="Brand & card contracts."
          startFrom={30}
          brightness={1.1}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 84, right: 64, top: 205 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                SKYMILES NOTES (4.75%)
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 148, fontWeight: 800, color: NBE_COLORS.ink, letterSpacing: -3, marginTop: 18 }}>
                <AnimatedNumberRoll from={0} to={3.42} startFrame={16} durationFrames={28} prefix="$" suffix="B" decimals={2} />
              </div>
              <div style={{ width: 520, height: 7, backgroundColor: NBE_COLORS.red, marginTop: 22 }} />
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 25, fontWeight: 700, color: NBE_COLORS.inkSoft, marginTop: 28 }}>
                Exact filing line: $3,422M
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, color: NBE_COLORS.muted, marginTop: 10 }}>
                Senior secured · Due 2026–2028
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[5].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <PnLStatement
              filingTag="DAL FY2025 FORM 10-K  ·  DEBT SCHEDULE"
              title="Financing Secured by SkyMiles IP Ltd."
              period="As of Dec 31, 2025 ($M)"
              x={160}
              y={140}
              width={1180}
              framesPerRow={14}
              rows={[
                { label: "SkyMiles Notes (4.75%, due 2026–2028)", value: "$3,422M" },
                { label: "SkyMiles Term Loan (5.38% → SOFR+1.50%)", value: "$588M" },
                { label: "Total SkyMiles IP-Secured Debt", value: "$4,010M", isTotal: true, highlightRed: true },
                { label: "Memo: Aircraft-Backed (Certs + Notes)", value: "$972M", isSubtotal: true },
              ]}
              circleRowIndex={2}
              circleStartFrame={54}
              footnote="Source: Delta Air Lines FY2025 Form 10-K, filed Feb 11, 2026."
            />
            <RedPenNote text={"Not one\njet engine."} x={1410} y={390} startFrame={40} fontSize={74} rotationDeg={-4} maxWidth={420} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S2[6].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.06}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 185, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, letterSpacing: 3.4, color: "rgba(255,255,255,0.9)" }}>
                TOTAL DEBT BACKED BY SKYMILES IP LTD.
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 230,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  letterSpacing: -5,
                  lineHeight: 0.96,
                  marginTop: 34,
                }}
              >
                <AnimatedNumberRoll from={0} to={4.01} startFrame={6} durationFrames={28} prefix="$" suffix="B" decimals={2} />
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 28,
                  fontWeight: 700,
                  color: NBE_COLORS.ink,
                  backgroundColor: NBE_COLORS.receipt,
                  display: "inline-block",
                  padding: "12px 32px",
                  marginTop: 42,
                }}
              >
                $4,010M &nbsp;·&nbsp; vs. $972M AIRCRAFT
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* HERO 3D DIORAMA: Bright Studio SkyMiles IP Vault vs. Aircraft Pedestal */}
      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.dioramaBg }}>
          <AirlineBankDiorama
            mode="miles_vault"
            width={1920}
            height={1080}
            startFrame={0}
            sweepDurationFrames={S2[7].durationFrames}
            zoomScale={1}
            showLabels
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_01_takeoff.mp4"
          mode="fullbleed"
          kicker="COLLATERAL RATIO  ·  DERIVED FROM FY25 10-K"
          startFrom={70}
          brightness={1.06}
          contrast={1.08}
        >
          <PhotoCutout
            src="media/nbe/airplane_card_cutout.png"
            x={1090}
            y={260}
            width={680}
            startFrame={10}
            rotationDeg={4}
            stickerBorderPx={10}
          />
          <div
            style={{
              position: "absolute",
              left: 88,
              top: 400,
              backgroundColor: "rgba(253,253,251,0.97)",
              border: `3.5px solid ${NBE_COLORS.ink}`,
              padding: "32px 54px",
              boxShadow: "0 24px 54px rgba(17,17,17,0.28)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.red }}>
              POINTS vs. AIRPLANES
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 132, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 12 }}>
              <RedPenWrap mode="circle" startFrame={16} durationFrames={12} color={NBE_COLORS.red} strokeWidth={8} padX={22} padY={8}>
                4.1×
              </RedPenWrap>{" "}
              MORE
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 16 }}>
              $4,010M SkyMiles IP ÷ $972M Aircraft = 4.13×
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[9].startFrame} durationInFrames={S2[9].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_09_bank_hq.mp4"
          mode="split"
          side="left"
          kicker="SEP 2025 AMENDMENT"
          markerNote="Lenders loved it."
          startFrom={70}
          brightness={1.24}
          contrast={1.08}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 84, top: 220 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                SKYMILES TERM LOAN EXTENDED
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 96, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 22 }}>
                Extended to Oct 2028
              </div>
              <div style={{ width: 480, height: 6, backgroundColor: NBE_COLORS.ink, marginTop: 32 }} />
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 58, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28, transform: "rotate(-2deg)" }}>
                Cheaper rate on fake miles!
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[10].startFrame} durationInFrames={S2[10].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[10].durationFrames} entry="whip-right" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, top: 150, width: 700 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                DELTA FY2025 SECURED DEBT
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 18 }}>
                Cut to{" "}
                <RedPenWrap mode="underline" startFrame={22} durationFrames={12} color={NBE_COLORS.red} strokeWidth={8} padX={6} padY={6}>
                  SOFR + 1.50%
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 30, lineHeight: 1.5 }}>
                SkyMiles Term Loan amended Sep 2025
                <br />
                Maturity extended to Oct 2028
              </div>
            </div>
            <MarkerChart
              title="Secured Debt by Collateral ($B)"
              subtitle="Delta Air Lines FY2025 Form 10-K"
              x={860}
              y={144}
              width={960}
              height={780}
              startFrame={4}
              maxValue={4.8}
              seed={41}
              data={[
                { label: "Physical Aircraft", value: 0.972, displayValue: "$0.97B" },
                { label: "SkyMiles IP Ltd.", value: 4.01, displayValue: "$4.01B", isRed: true },
              ]}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: american_citi_cliff (1599f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_03_airport.mp4"
          mode="fullbleed"
          kicker="AMERICAN AIRLINES (AAL)  ·  FY2025 FORM 10-K"
          badgeText="Downright Dizzying"
          badgeSub="Where the card-cash gap goes vertical."
          startFrom={10}
          brightness={1.12}
          contrast={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[1].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, top: 185, maxWidth: 1050 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>
                AMERICAN AIRLINES · FY2025 CO-BRAND & PARTNER CASH
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 196, fontWeight: 800, color: NBE_COLORS.ink, letterSpacing: -4, lineHeight: 0.96, marginTop: 28 }}>
                <AnimatedNumberRoll from={0} to={6.2} startFrame={16} durationFrames={28} prefix="$" suffix="B" decimals={1} />
              </div>
              <div style={{ width: 640, height: 7, backgroundColor: NBE_COLORS.ink, marginTop: 28 }} />
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 26, fontWeight: 700, color: NBE_COLORS.muted, marginTop: 26 }}>
                FY2024: $6.1B &nbsp;·&nbsp; Cash payments from credit card &amp; partner deals
              </div>
            </div>
            <PhotoCutout
              src="media/ep03/gold_card_cutout.png"
              x={1240}
              y={250}
              width={520}
              startFrame={20}
              rotationDeg={-5}
              stickerBorderPx={10}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_05_shopping.mp4"
          mode="split"
          side="left"
          kicker="EXCLUSIVE BANK PARTNER"
          markerNote="Mostly Citibank."
          startFrom={80}
          brightness={1.1}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 84, top: 215 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                AAL · CITIBANK DEAL
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 22 }}>
                Exclusive US AAdvantage Issuer
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, color: NBE_COLORS.inkSoft, marginTop: 30 }}>
                Starting in 2026
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 56, fontWeight: 700, color: NBE_COLORS.red, marginTop: 20, transform: "rotate(-2deg)" }}>
                One bank owns the whole runway.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[3].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 170 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: NBE_COLORS.red }}>
                LOCKED-IN DECADE PIPELINE
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 90, fontWeight: 800, color: "#FFFFFF", marginTop: 18 }}>
                Stacked Card Contracts
              </div>
              <div style={{ display: "flex", gap: 40, marginTop: 62 }}>
                <div style={{ flex: 1, backgroundColor: NBE_COLORS.receipt, padding: "44px 48px", border: `4px solid ${NBE_COLORS.red}` }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.red }}>JULY 2025</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 14 }}>
                    10-YR MASTERCARD
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 16 }}>
                    Fresh long-term network extension
                  </div>
                </div>
                <div style={{ flex: 1, backgroundColor: NBE_COLORS.red, padding: "44px 48px", border: "4px solid #FFFFFF" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: "rgba(255,255,255,0.88)" }}>2026 LAUNCH</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 700, color: "#FFFFFF", marginTop: 14 }}>
                    CITI EXCLUSIVE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: "#FFFFFF", marginTop: 16 }}>
                    Sole US AAdvantage card issuer
                  </div>
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_06_cash.mp4"
          mode="split"
          side="right"
          kicker="CARD CHECK vs. FLYING"
          markerNote="Watch the gap!"
          startFrom={20}
          brightness={1.16}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 84, right: 64, top: 185 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.muted }}>
                AAL FY2025 REALITY CHECK
              </div>
              <div style={{ marginTop: 28, border: `3px solid ${NBE_COLORS.red}`, backgroundColor: NBE_COLORS.receipt, padding: "26px 34px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, color: NBE_COLORS.red }}>
                  CITI &amp; PARTNER CASH
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 8 }}>
                  $6.2B
                </div>
              </div>
              <div style={{ marginTop: 26, border: `2px solid ${NBE_COLORS.ruleStrong}`, backgroundColor: NBE_COLORS.receipt, padding: "26px 34px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, color: NBE_COLORS.muted }}>
                  OPERATING INCOME (2.7% MARGIN)
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 8 }}>
                  $1.47B
                </div>
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[5].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, top: 160, width: 640 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                AMERICAN AIRLINES · FY2025
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 20 }}>
                Barely a sliver left.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 23, color: NBE_COLORS.muted, marginTop: 28, lineHeight: 1.55 }}>
                Net Income: <strong style={{ color: NBE_COLORS.ink }}>$111M</strong> (0.2% margin)
                <br />
                Op. Income: $1,467M
                <br />
                Card/Partner Cash: $6,200M
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 56, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28, transform: "rotate(-2deg)" }}>
                That middle bar is tiny.
              </div>
            </div>
            <MarkerChart
              title="Card Cash vs. Profits ($B)"
              subtitle="American Airlines FY2025 Form 10-K"
              x={780}
              y={144}
              width={1040}
              height={780}
              startFrame={4}
              maxValue={7.0}
              seed={55}
              data={[
                { label: "Net Income", value: 0.111, displayValue: "$111M" },
                { label: "Op. Income", value: 1.467, displayValue: "$1.47B" },
                { label: "Card Cash", value: 6.2, displayValue: "$6.20B", isRed: true },
              ]}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S3[6].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.06}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 185 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: "rgba(255,255,255,0.9)" }}>
                AAL FY2025 CO-BRAND CASH MULTIPLES (DERIVED)
              </div>
              <div style={{ display: "flex", gap: 48, marginTop: 44 }}>
                <div style={{ flex: 1, backgroundColor: NBE_COLORS.ink, padding: "54px 52px", border: "4px solid #FFFFFF" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: NBE_COLORS.barGrey }}>vs. $1.467B OP. INCOME</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 168, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 18 }}>
                    4.2×
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.red, marginTop: 12 }}>
                    Operating profit dwarfed.
                  </div>
                </div>
                <div style={{ flex: 1, backgroundColor: NBE_COLORS.receipt, padding: "54px 52px", border: `4px solid ${NBE_COLORS.ink}` }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.red }}>vs. $111M NET INCOME</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 168, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 18 }}>
                    <RedPenWrap mode="circle" startFrame={32} durationFrames={12} color={NBE_COLORS.red} strokeWidth={8} padX={24} padY={8}>
                      55.9×
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.red, marginTop: 18 }}>
                    Nearly fifty-six times!
                  </div>
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_10_ledger.mp4"
          mode="fullbleed"
          kicker="INCREMENTAL LOYALTY BORROWING"
          startFrom={70}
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
              2025 AADVANTAGE TERM LOAN FACILITY
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 126, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 10 }}>
              +$1.0B
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 10 }}>
              Incremental loans backed by AAdvantage IP (AAL FY25 10-K)
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_12_sky_cruise.mp4"
          mode="split"
          side="left"
          kicker="THE COUNTER-EXAMPLE"
          markerNote="A rescue ladder."
          startFrom={15}
          brightness={1.14}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 84, top: 220 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                UNITED AIRLINES (UAL)
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 84, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 22 }}>
                Borrowed — then paid it all back.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 56, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28, transform: "rotate(-2deg)" }}>
                Same vault. Exit strategy executed.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[9].startFrame} durationInFrames={S3[9].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[9].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, top: 185, width: 760 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.muted }}>
                UAL FY2025 FORM 10-K
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 84, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 18 }}>
                MileagePlus De-Leveraging
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 58, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28, transform: "rotate(-2deg)" }}>
                Paid down ahead of schedule.
              </div>
            </div>
            <ThermalReceipt
              header="MILEAGEPLUS PAYDOWN"
              subHeader="UNITED AIRLINES HOLDINGS (UAL)"
              x={980}
              y={140}
              width={700}
              rotationDeg={1.6}
              framesPerLine={14}
              items={[
                { label: "Jul 2024: Term Loan Prepayment", price: "-$1.80B" },
                { label: "Jul 2025: 6.5% Notes Redeemed", price: "-$1.52B" },
                { label: "REMAINING IP-SECURED DEBT", price: "$0.00", sublabel: "Program freed entirely" },
              ]}
              circleIndex={2}
              circleStartFrame={48}
              footer="COLLATERAL RELEASED · FY25 10-K"
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[10].startFrame} durationInFrames={S3[10].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_06_cash.mp4"
          mode="fullbleed"
          kicker="JULY 2025 REDEMPTION"
          startFrom={85}
          brightness={1.16}
          contrast={1.06}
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
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.muted }}>
              FINAL 6.5% MILEAGEPLUS NOTES
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 124, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 10 }}>
              $1.52B REDEEMED
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.red, fontWeight: 700, marginTop: 10 }}>
              Follows $1.80B term loan payoff (Jul 2024)
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[11].startFrame} durationInFrames={S3[11].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[11].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 170 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: NBE_COLORS.red }}>
                BIG THREE LOYALTY COLLATERAL SCOREBOARD
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 128, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 22 }}>
                PROGRAM FREED.
              </div>
              <div style={{ display: "flex", gap: 32, marginTop: 56 }}>
                {[
                  { carrier: "DELTA (DAL)", stat: "$4.01B", sub: "SkyMiles IP Debt · 4.1× vs Fleet" },
                  { carrier: "AMERICAN (AAL)", stat: "+$1.0B", sub: "2025 Incremental AAdvantage Loan" },
                  { carrier: "UNITED (UAL)", stat: "$0", sub: "All MileagePlus Debt Paid Off" },
                ].map((c) => (
                  <div
                    key={c.carrier}
                    style={{
                      flex: 1,
                      borderTop: `6px solid ${c.stat === "$0" ? "#FFFFFF" : NBE_COLORS.red}`,
                      backgroundColor: "rgba(255,255,255,0.06)",
                      padding: "28px 32px",
                    }}
                  >
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.barGrey }}>{c.carrier}</div>
                    <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 800, color: "#FFFFFF", marginTop: 10 }}>{c.stat}</div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.barGrey, marginTop: 10 }}>{c.sub}</div>
                  </div>
                ))}
              </div>
            </div>
            <ForensicStamp
              topLabel="UAL FY2025 FORM 10-K"
              text="COLLATERAL RELEASED"
              subLabel="JULY 2025 PAYOFF"
              startFrame={18}
              x={1080}
              y={165}
              width={680}
              rotationDeg={-7}
              color={NBE_COLORS.red}
            />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
