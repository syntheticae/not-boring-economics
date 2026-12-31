import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  buildBeatSfx,
  evenSlices,
  getBeat,
  getEp02Chapter,
} from "./chapterHelpers";

const CH03 = getEp02Chapter("ch03");
const B1 = getBeat(CH03, "fabless_open");
const B2 = getBeat(CH03, "capex_6b_vs_intel");
const B3 = getBeat(CH03, "peer_margins_chart");
const B4 = getBeat(CH03, "tsmc_moat");

const S1 = evenSlices(B1.durationFrames, 8);
const S2 = evenSlices(B2.durationFrames, 6);
const S3 = evenSlices(B3.durationFrames, 7);
const S4 = evenSlices(B4.durationFrames, 4);

/** Exact sum of fullbleed & split B-roll <Sequence> durations in ch03 (S1[0]+S1[2]+S1[4]+S1[6]+S2[0]+S2[4]+S2[5]+S3[1]+S3[4]+S3[6]+S4[2]). */
export const brollDurationFrames = 1189;

/**
 * EP02 Chapter 3 — The Fabless Secret & Peer Margin Showdown (2697f).
 * Beats: fabless_open, capex_6b_vs_intel, peer_margins_chart, tsmc_moat.
 */
export const Ep02Ch03Fabless: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B1.startFrame + S1[3].start + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.36, durationFrames: 18 },
    { frame: B1.startFrame + S1[7].start + 8, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.44, durationFrames: 22 },
    { frame: B2.startFrame + S2[1].start + 14, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].start + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.42, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].start + 12, src: "audio/sfx/metal_clank.wav", volume: 0.3, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].start + 12, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[5].start + 14, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.32, durationFrames: 18 },
    { frame: B4.startFrame + 14, src: "audio/sfx/seismic_impact.wav", volume: 0.42, durationFrames: 28 },
    { frame: B4.startFrame + S4[1].start + 12, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.32, durationFrames: 26 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.13}
        bgmOutroVol={0.18}
        silenceDips={[
          { startFrame: 1062, endFrame: 1079, fadeFrames: 5 }, // Before "$6.04B"
          { startFrame: 2272, endFrame: 2290, fadeFrames: 5 }, // Before "71.1% gross margin"
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: fabless_open (862f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].start} durationInFrames={S1[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_12_skyscrapers.mp4"
          mode="fullbleed"
          kicker="CHAPTER 03  ·  THE FABLESS SECRET"
          badgeText="Zero Smokestacks"
          badgeSub="$130.4B operating profit without owning a fab."
          brightness={1.08}
          contrast={1.06}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].start} durationInFrames={S1[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[1].dur} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 196 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.muted }}>
                OLD HARDWARE ECONOMICS
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 98, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.99, marginTop: 22, maxWidth: 1480 }}>
                To earn $130B selling hardware, you normally own the{" "}
                <RedPenWrap mode="strike" startFrame={16} durationFrames={12} color={NBE_COLORS.red} strokeWidth={10} padX={12} padY={4}>
                  biggest factories
                </RedPenWrap>{" "}
                on Earth.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 68, fontWeight: 700, color: NBE_COLORS.red, marginTop: 38, transform: "rotate(-2deg)" }}>
                NVIDIA broke that rule completely.
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].start} durationInFrames={S1[2].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_10_wafer_tech.mp4"
          mode="fullbleed"
          kicker="SEMICONDUCTOR FOUNDRIES"
          badgeText="Clean Rooms"
          badgeSub="Billions in steel, water plants & EUV lithography."
          brightness={1.24}
          contrast={1.08}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].start} durationInFrames={S1[3].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S1[3].dur} entry="drop-up" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 186 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 3.2, color: NBE_COLORS.red }}>
                COMPARISON FILING  ·  OWNING THE FABS
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 152, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 22 }}>
                INTEL (INTC)
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 28, color: NBE_COLORS.barGrey, marginTop: 24 }}>
                FY2025 Form 10-K &nbsp;·&nbsp; Year Ended Dec 27, 2025
              </div>
              <div style={{ display: "flex", gap: 40, marginTop: 52 }}>
                <div style={{ borderLeft: `5px solid ${NBE_COLORS.barGrey}`, paddingLeft: 24 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, color: NBE_COLORS.barGrey }}>FY25 REVENUE</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 6 }}>$52.85B</div>
                </div>
                <div style={{ borderLeft: `5px solid ${NBE_COLORS.red}`, paddingLeft: 24 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, color: NBE_COLORS.barGrey }}>GROSS MARGIN</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 6 }}>34.8%</div>
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].start} durationInFrames={S1[4].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_06_power_grid.mp4"
          mode="split"
          side="left"
          kicker="INTEL FY2025 CAPEX"
          markerNote="Feeding the fabs..."
          brightness={1.08}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 88, top: 210 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
                CAPITAL EXPENDITURES (FY2025)
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 152, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 18 }}>
                <AnimatedNumberRoll from={0} to={14.65} startFrame={4} durationFrames={26} decimals={2} prefix="$" suffix="B" />
              </div>
              <div style={{ width: 520, height: 7, backgroundColor: NBE_COLORS.ink, marginTop: 24 }} />
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 26, color: NBE_COLORS.inkSoft, marginTop: 26, lineHeight: 1.45 }}>
                Poured into building and upgrading fabrication plants in a single fiscal year.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].start} durationInFrames={S1[5].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[5].dur} entry="whip-right" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 180 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.muted }}>
                INTEL FY2025 CAPEX INTENSITY
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 148, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 18 }}>
                <RedPenWrap mode="underline" startFrame={12} durationFrames={12} color={NBE_COLORS.red} strokeWidth={9} padX={10} padY={6}>
                  27.7%
                </RedPenWrap>{" "}
                <span style={{ fontSize: 72, color: NBE_COLORS.inkSoft }}>of revenue</span>
              </div>
              <div
                style={{
                  display: "flex",
                  width: "100%",
                  height: 108,
                  marginTop: 58,
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                }}
              >
                <div
                  style={{
                    width: "27.7%",
                    backgroundColor: NBE_COLORS.red,
                    color: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 26,
                    fontWeight: 700,
                  }}
                >
                  $14.65B CAPEX
                </div>
                <div
                  style={{
                    width: "72.3%",
                    backgroundColor: NBE_COLORS.barGrey,
                    color: NBE_COLORS.ink,
                    display: "flex",
                    alignItems: "center",
                    paddingLeft: 32,
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 24,
                    fontWeight: 700,
                  }}
                >
                  REMAINING OF $52.85B REVENUE
                </div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red, marginTop: 34, transform: "rotate(-2deg)" }}>
                Over 1 in every 4 sales dollars eaten by fabs.
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].start} durationInFrames={S1[6].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_05_office_ledger.mp4"
          mode="split"
          side="right"
          kicker="INTEL BALANCE SHEET"
          markerNote="Debt stacks fast."
          brightness={1.12}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 64, top: 210 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.muted }}>
                LONG-TERM DEBT (FY2025 10-K)
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 146, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 18 }}>
                $44.1B
              </div>
              <div style={{ width: 520, height: 7, backgroundColor: NBE_COLORS.ink, marginTop: 26 }} />
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.inkSoft, marginTop: 24 }}>
                Exact filing: $44.09B Long-Term Debt
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: NBE_COLORS.muted, marginTop: 12 }}>
                vs. NVIDIA FY26 Long-Term Debt: $7.47B
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].start} durationInFrames={S1[7].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S1[7].dur} entry="punch-zoom" fromScale={1.0} toScale={1.055}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 170, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: "rgba(255,255,255,0.88)" }}>
                INTEL FY2025 OPERATING INCOME
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 236, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 22 }}>
                <RedPenWrap mode="circle" startFrame={14} durationFrames={12} color="#FFFFFF" strokeWidth={9} padX={38} padY={8}>
                  -$2.21B
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 58, fontWeight: 800, color: "#FFFFFF", marginTop: 34 }}>
                -4.2% Operating Margin.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: "rgba(255,255,255,0.88)", marginTop: 18 }}>
                Owning heavy factories hurts when demand shifts.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: capex_6b_vs_intel (654f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].start} durationInFrames={S2[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_08_office_desk.mp4"
          mode="fullbleed"
          kicker="NVIDIA CASH FLOW STATEMENT  ·  FY2026"
          badgeText="Same Metric"
          badgeSub="PP&E + intangible capital expenditures."
          brightness={1.08}
          contrast={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].start} durationInFrames={S2[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[1].dur} entry="drop-up" fromScale={1.0} toScale={1.035}>
            <div style={{ position: "absolute", left: 88, top: 132, width: 680 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                CAPEX SHOWDOWN ($B)
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 18 }}>
                4.1× the revenue.
                <br />
                Less than half the CapEx.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.red, marginTop: 34, transform: "rotate(-2deg)" }}>
                Just $6.04B in FY2026!
              </div>
            </div>
            <MarkerChart
              title="Annual Capital Expenditures ($B)"
              subtitle="Intel FY25 vs. NVIDIA FY26 Form 10-K"
              x={860}
              y={144}
              width={960}
              height={780}
              startFrame={4}
              maxValue={17}
              data={[
                { label: "Intel FY25 ($52.9B rev)", value: 14.65, displayValue: "$14.65B" },
                { label: "NVIDIA FY26 ($215.9B rev)", value: 6.04, displayValue: "$6.04B", isRed: true },
              ]}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].start} durationInFrames={S2[2].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S2[2].dur} entry="punch-zoom" fromScale={1.0} toScale={1.05}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 158 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.barGrey }}>
                CAPEX AS A % OF REVENUE
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginTop: 46 }}>
                <div style={{ border: `4px solid ${NBE_COLORS.red}`, padding: "48px 52px", backgroundColor: "#1B1B1B" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.red }}>NVIDIA  ·  FY2026</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 196, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                    <RedPenWrap mode="circle" startFrame={14} durationFrames={12} color={NBE_COLORS.red} strokeWidth={8} padX={26} padY={6}>
                      2.8%
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.barGrey, marginTop: 28 }}>
                    $6,042M ÷ $215,938M
                  </div>
                </div>
                <div style={{ border: `4px solid ${NBE_COLORS.barGreyDark}`, padding: "48px 52px", backgroundColor: "#161616" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.barGrey }}>INTEL  ·  FY2025</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 196, fontWeight: 700, color: NBE_COLORS.barGrey, lineHeight: 0.94, marginTop: 18 }}>
                    27.7%
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.barGreyDark, marginTop: 28 }}>
                    10× heavier capital burden
                  </div>
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].start} durationInFrames={S2[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[3].dur} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, top: 192, maxWidth: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.muted }}>
                BALANCE SHEET  ·  JAN 25, 2026
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 162, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 18 }}>
                $10.38B
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 54, fontWeight: 700, color: NBE_COLORS.inkSoft, marginTop: 14 }}>
                Net Property &amp; Equipment
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, color: NBE_COLORS.muted, marginTop: 28 }}>
                FY2025: $6.28B &nbsp;·&nbsp; Total Assets: $206.80B
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28, transform: "rotate(-2deg)" }}>
                Just 5% of total assets are physical PP&amp;E.
              </div>
            </div>
            <PhotoCutout
              src="media/ep02/server_rack_cutout.png"
              x={1300}
              y={180}
              width={440}
              startFrame={6}
              rotationDeg={3}
              stickerBorderPx={11}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].start} durationInFrames={S2[4].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_11_cpu_socket.mp4"
          mode="split"
          side="left"
          kicker="THE DIVISION OF LABOR"
          markerNote="Design vs. Fabrication."
          brightness={1.12}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 88, top: 196 }}>
              <div style={{ backgroundColor: NBE_COLORS.ink, color: "#FFFFFF", padding: "36px 40px", border: `3px solid ${NBE_COLORS.ink}` }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.red }}>NVIDIA KEEPS</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, marginTop: 10 }}>
                  Blueprints + CUDA Stack
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, color: NBE_COLORS.barGrey, marginTop: 8 }}>
                  High-margin IP &amp; software ecosystem
                </div>
              </div>
              <div style={{ textAlign: "center", fontFamily: NBE_FONTS.mono, fontSize: 32, fontWeight: 700, color: NBE_COLORS.red, margin: "22px 0" }}>
                ↓ OUTSOURCES WAFERS ↓
              </div>
              <div style={{ backgroundColor: NBE_COLORS.receipt, color: NBE_COLORS.ink, padding: "36px 40px", border: `3px solid ${NBE_COLORS.ink}` }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.muted }}>TSMC HANDLES</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, marginTop: 10 }}>
                  Leading-Edge Foundries
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, color: NBE_COLORS.muted, marginTop: 8 }}>
                  Multi-billion-dollar clean rooms &amp; lithography
                </div>
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].start} durationInFrames={S2[5].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_02_microchip.mp4"
          mode="fullbleed"
          kicker="THE FABLESS ADVANTAGE"
          badgeText="TSMC Prints It"
          badgeSub="NVIDIA keeps the software-level margin."
          brightness={1.12}
          contrast={1.06}
        />
      </Sequence>

      {/* ==================== BEAT 3: peer_margins_chart (762f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].start} durationInFrames={S3[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[0].dur} entry="desk-settle" fromScale={0.99} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 184 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>
                AUDITED SEMICONDUCTOR PEER BENCHMARK
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 94, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.99, marginTop: 20 }}>
                Watch gross margins climb across the aisle.
              </div>
              <div style={{ display: "flex", gap: 26, marginTop: 58 }}>
                {["INTEL (INTC)", "AMD (AMD)", "BROADCOM (AVGO)", "NVIDIA (NVDA)"].map((co, i) => (
                  <div
                    key={co}
                    style={{
                      flex: 1,
                      backgroundColor: i === 3 ? NBE_COLORS.red : NBE_COLORS.receipt,
                      color: i === 3 ? "#FFFFFF" : NBE_COLORS.ink,
                      border: `3px solid ${NBE_COLORS.ink}`,
                      padding: "28px 24px",
                      textAlign: "center",
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 22,
                      fontWeight: 700,
                    }}
                  >
                    {co}
                  </div>
                ))}
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].start} durationInFrames={S3[1].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_03_circuit.mp4"
          mode="split"
          side="right"
          kicker="PEER #1  ·  INTEL (FY2025)"
          markerNote="Fab-heavy baseline."
          brightness={1.08}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 64, top: 204 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.muted }}>
                AUDITED GROSS MARGIN
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 164, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 16 }}>
                34.8%
              </div>
              <div style={{ width: 520, height: 7, backgroundColor: NBE_COLORS.ink, marginTop: 26 }} />
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, color: NBE_COLORS.inkSoft, marginTop: 24 }}>
                Revenue: $52.85B &nbsp;·&nbsp; CapEx: 27.7%
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, color: NBE_COLORS.red, marginTop: 12 }}>
                Operating Margin: -4.2%
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].start} durationInFrames={S3[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[2].dur} entry="whip-left" fromScale={1.0} toScale={1.035}>
            <MarkerChart
              title="Gross Margin Step-Up (FY2025 10-Ks)"
              subtitle="Intel (Fab-Heavy) vs. AMD (Fabless Challenger)"
              x={160}
              y={132}
              width={1600}
              height={800}
              startFrame={4}
              maxValue={82}
              data={[
                { label: "Intel FY25 (IDM)", value: 34.8, displayValue: "34.8%" },
                { label: "AMD FY25 ($34.64B rev)", value: 49.5, displayValue: "49.5%", isRed: true },
              ]}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].start} durationInFrames={S3[3].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[3].dur} entry="drop-up" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 170 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.barGrey }}>
                AMD FY2025 FORM 10-K  ·  THE R&amp;D TAX
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 108, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.0, marginTop: 22 }}>
                High gross margin, heavy R&amp;D bill.
              </div>
              <div style={{ display: "flex", gap: 48, marginTop: 58 }}>
                <div style={{ flex: 1, borderTop: `6px solid ${NBE_COLORS.red}`, paddingTop: 24 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, color: NBE_COLORS.barGrey }}>R&amp;D % OF REVENUE</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 146, fontWeight: 700, color: "#FFFFFF" }}>23.4%</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.barGrey }}>$8.09B spent on $34.64B sales</div>
                </div>
                <div style={{ flex: 1, borderTop: `6px solid ${NBE_COLORS.barGrey}`, paddingTop: 24 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, color: NBE_COLORS.barGrey }}>OPERATING MARGIN</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 146, fontWeight: 700, color: "#FFFFFF" }}>10.7%</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.barGrey }}>$3.69B operating profit</div>
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].start} durationInFrames={S3[4].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_09_building.mp4"
          mode="fullbleed"
          kicker="PEER #3  ·  BROADCOM FY2026 (FILED DEC 16, 2026)"
          badgeText="68.5% Gross"
          badgeSub="Networking & custom silicon hits 51.4% operating margin."
          brightness={1.06}
          contrast={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].start} durationInFrames={S3[5].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[5].dur} entry="whip-right" fromScale={1.0} toScale={1.035}>
            <MarkerChart
              title="Gross Margin Benchmark — Three Peers So Far"
              subtitle="Audited SEC Form 10-K Filings"
              x={150}
              y={128}
              width={1620}
              height={804}
              startFrame={4}
              maxValue={82}
              data={[
                { label: "Intel FY25", value: 34.8, displayValue: "34.8%" },
                { label: "AMD FY25", value: 49.5, displayValue: "49.5%" },
                { label: "Broadcom FY26 ($106.5B)", value: 68.5, displayValue: "68.5%", isRed: true },
              ]}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].start} durationInFrames={S3[6].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_04_cash.mp4"
          mode="split"
          side="left"
          kicker="OPERATING MARGIN LEADERBOARD"
          markerNote="And then there's NVIDIA..."
          brightness={1.08}
          contrast={1.05}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 88, top: 186 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.muted, marginBottom: 24 }}>
                AUDITED OPERATING MARGINS
              </div>
              {[
                { name: "INTEL (FY25)", val: "-4.2%", red: false },
                { name: "AMD (FY25)", val: "10.7%", red: false },
                { name: "BROADCOM (FY26)", val: "51.4%", red: false },
                { name: "NVIDIA (FY26)", val: "???", red: true },
              ].map((r) => (
                <div
                  key={r.name}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    padding: "22px 26px",
                    marginBottom: 16,
                    backgroundColor: r.red ? NBE_COLORS.red : NBE_COLORS.receipt,
                    color: r.red ? "#FFFFFF" : NBE_COLORS.ink,
                    border: `2.5px solid ${NBE_COLORS.ink}`,
                    fontFamily: NBE_FONTS.mono,
                    fontWeight: 700,
                  }}
                >
                  <span style={{ fontSize: 23 }}>{r.name}</span>
                  <span style={{ fontSize: 38 }}>{r.val}</span>
                </div>
              ))}
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: tsmc_moat (419f) ==================== */}
      <Sequence from={B4.startFrame + S4[0].start} durationInFrames={S4[0].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S4[0].dur} entry="punch-zoom" fromScale={1.0} toScale={1.055}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 146, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.6, color: "rgba(255,255,255,0.9)" }}>
                AND NVIDIA?  ·  FY2026 FORM 10-K
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 248, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.92, marginTop: 22 }}>
                <RedPenWrap mode="circle" startFrame={14} durationFrames={12} color="#FFFFFF" strokeWidth={9} padX={42} padY={10}>
                  71.1%
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 58, fontWeight: 800, color: "#FFFFFF", marginTop: 34 }}>
                Gross Margin ($153.46B Gross Profit)
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].start} durationInFrames={S4[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S4[1].dur} entry="drop-up" fromScale={1.0} toScale={1.03}>
            <MarkerChart
              title="Complete Audited Gross Margin Showdown"
              subtitle="SEC Form 10-Ks  ·  NVDA R&D is just 8.6% of revenue (vs. AMD 23.4%)"
              x={140}
              y={114}
              width={1640}
              height={730}
              startFrame={4}
              maxValue={82}
              data={[
                { label: "Intel FY25", value: 34.8, displayValue: "34.8%" },
                { label: "AMD FY25", value: 49.5, displayValue: "49.5%" },
                { label: "Broadcom FY26", value: 68.5, displayValue: "68.5%" },
                { label: "NVIDIA FY26", value: 71.1, displayValue: "71.1%", isRed: true },
              ]}
            />
            <div style={{ position: "absolute", left: 140, right: 140, bottom: 96, display: "flex", gap: 22 }}>
              {[
                { l: "INTC OP MARGIN", v: "-4.2%" },
                { l: "AMD OP MARGIN", v: "10.7%" },
                { l: "AVGO OP MARGIN", v: "51.4%" },
                { l: "NVDA OP MARGIN", v: "60.4% (8.6% R&D)", red: true },
              ].map((p) => (
                <div
                  key={p.l}
                  style={{
                    flex: p.red ? 1.35 : 1,
                    backgroundColor: p.red ? NBE_COLORS.red : NBE_COLORS.receipt,
                    color: p.red ? "#FFFFFF" : NBE_COLORS.ink,
                    border: `2.5px solid ${NBE_COLORS.ink}`,
                    padding: "14px 20px",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span>{p.l}</span>
                  <span>{p.v}</span>
                </div>
              ))}
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].start} durationInFrames={S4[2].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_01_datacenter.mp4"
          mode="fullbleed"
          kicker="8.6% R&D  ·  60.4% OP MARGIN"
          badgeText="Pure IP"
          badgeSub="Zero foundry smokestacks."
          brightness={1.42}
          contrast={1.08}
          saturate={1.1}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].start} durationInFrames={S4[3].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S4[3].dur} entry="desk-settle" fromScale={0.98} toScale={1.05}>
            <div style={{ position: "absolute", left: 88, top: 204, maxWidth: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>
                THE FABLESS FORMULA
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 94, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.99, marginTop: 22 }}>
                Intellectual property bottled into silicon.
              </div>
              <div style={{ display: "flex", gap: 20, marginTop: 48 }}>
                {["71.1% GROSS", "60.4% OP", "8.6% R&D", "2.8% CAPEX"].map((tag, i) => (
                  <div
                    key={tag}
                    style={{
                      backgroundColor: i === 1 ? NBE_COLORS.red : "#1F1F1F",
                      border: `2px solid ${i === 1 ? NBE_COLORS.red : NBE_COLORS.barGreyDark}`,
                      color: "#FFFFFF",
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 22,
                      fontWeight: 700,
                      padding: "14px 22px",
                    }}
                  >
                    {tag}
                  </div>
                ))}
              </div>
            </div>
            <PhotoCutout
              src="media/ep02/gpu_chip_cutout.png"
              x={1160}
              y={260}
              width={620}
              startFrame={6}
              rotationDeg={-4}
              stickerBorderPx={11}
            />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
