import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { PrimeTollDiorama } from "../../../components/nbe/PrimeTollDiorama";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  buildBeatSfx,
  getBeat,
  getEp04Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH06 = getEp04Chapter("ch06");
const B1 = getBeat(CH06, "segment_truth");
const B2 = getBeat(CH06, "ai_capex_rocket");

const S1 = sliceSubShots(B1, 145);
const S2 = sliceSubShots(B2, 145);

/** Exact sum of fullbleed & split B-roll <Sequence> durations in ch06 (B1: 108+131+95+113+89=536, B2: 106+106+105+118+75+89+105=704). */
export const brollDurationFrames = 1240;

/**
 * EP04 Chapter 6 — AWS Pays the Rent — and Bets $215B on AI (2831f / 94.37s).
 * Beats: segment_truth, ai_capex_rocket.
 */
export const Ep04Ch06AwsCapexBet: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: 10, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.36, durationFrames: 22 },
    { frame: B1.startFrame + S1[1].startFrame + 8, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.36, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[5].startFrame + 8, src: "audio/sfx/sub_drop.wav", volume: 0.38, durationFrames: 26 },
    { frame: B1.startFrame + S1[7].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.32, durationFrames: 42 },
    { frame: B1.startFrame + S1[7].startFrame + 60, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.38, durationFrames: 18 },
    { frame: B1.startFrame + S1[9].startFrame + 14, src: "audio/sfx/seismic_impact.wav", volume: 0.42, durationFrames: 28 },
    { frame: B1.startFrame + S1[11].startFrame + 8, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.28, durationFrames: 26 },
    { frame: B2.startFrame + S2[0].startFrame + 12, src: "audio/sfx/cinema_riser.wav", volume: 0.26, durationFrames: 42 },
    { frame: B2.startFrame + S2[1].startFrame + 10, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.38, durationFrames: 22 },
    { frame: B2.startFrame + S2[3].startFrame + 8, src: "audio/sfx/voltage_hum.wav", volume: 0.16, durationFrames: 48 },
    { frame: B2.startFrame + S2[6].startFrame + 14, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.32, durationFrames: 20 },
    { frame: B2.startFrame + S2[8].startFrame + 16, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.38, durationFrames: 18 },
    { frame: B2.startFrame + S2[10].startFrame + 10, src: "audio/sfx/seismic_impact.wav", volume: 0.44, durationFrames: 28 },
    { frame: B2.startFrame + S2[12].startFrame + 12, src: "audio/sfx/sfx_card_slap.wav", volume: 0.36, durationFrames: 18 },
    { frame: B2.startFrame + S2[14].startFrame + 12, src: "audio/sfx/chapter_sting.wav", volume: 0.32, durationFrames: 46 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 978, endFrame: 996, fadeFrames: 5 }, // Before "$45.61B AWS profit"
          { startFrame: 1148, endFrame: 1165, fadeFrames: 5 }, // Before "57% of whole company"
          { startFrame: B2.startFrame + 91, endFrame: B2.startFrame + 109, fadeFrames: 5 }, // Before "+39.3% YoY"
          { startFrame: B2.startFrame + 1217, endFrame: B2.startFrame + 1235, fadeFrames: 5 }, // Before "$215.19B CapEx"
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: segment_truth (1246f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_10_server_rack.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06  ·  THE SEGMENT TWIST"
          startFrom={0}
          brightness={1.24}
          contrast={1.1}
          saturate={1.08}
          badgeText="AWS PAYS THE RENT"
          badgeSub="Invisible from your front porch."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[1].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 190, textAlign: "center" }}>
              <div style={{ display: "inline-block" }}>
                <RedPenWrap mode="x-strike" startFrame={8} durationFrames={12} color={NBE_COLORS.red} strokeWidth={5.5} padX={18} padY={6}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 40, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.muted, whiteSpace: "nowrap" }}>
                    JUST A RETAIL STORE?
                  </span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 94, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 44 }}>
                The biggest profit engine inside Amazon never touches a cardboard box.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 62, fontWeight: 700, color: NBE_COLORS.red, marginTop: 32, transform: "rotate(-1.6deg)" }}>
                Open the segment table.
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_08_ad_laptop.mp4"
          mode="split"
          side="left"
          kicker="FY2025 FORM 10-K"
          markerNote="Operating Income only."
          startFrom={20}
          brightness={1.24}
          contrast={1.1}
          saturate={1.08}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 64, top: 185 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                METHODOLOGY LOCK
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 68, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 22 }}>
                We audit Operating Income — not Net Income.
              </div>
              <div style={{ marginTop: 36, backgroundColor: NBE_COLORS.receipt, border: `2px solid ${NBE_COLORS.ink}`, borderLeft: `8px solid ${NBE_COLORS.red}`, padding: "22px 26px", fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.inkSoft, lineHeight: 1.5 }}>
                Q3 2026 10-Q CAVEAT: 9M26 Net Income ($113.59B) includes $68.36B non-op Other Income (incl. Anthropic valuation gains). Core comparisons exclude it.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S1[3].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 205 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.barGrey }}>
                SEGMENT 01  ·  NORTH AMERICA RETAIL  ·  FY2025
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 186, fontWeight: 800, color: "#FFFFFF", letterSpacing: -5, lineHeight: 0.94, marginTop: 24 }}>
                $29.62B
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 700, color: NBE_COLORS.red, marginTop: 24 }}>
                6.9% OPERATING MARGIN ON $426.31B SALES
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_05_warehouse_aisle.mp4"
          mode="fullbleed"
          kicker="SEGMENT 02  ·  INTERNATIONAL  ·  FY2025"
          startFrom={15}
          brightness={1.08}
          contrast={1.06}
          badgeText="$4.75B"
          badgeSub="Just 2.9% margin on $161.9B sales."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S1[5].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 205, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: "rgba(255,255,255,0.9)" }}>
                ALL RETAIL COMBINED  ·  NA + INTERNATIONAL
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 192, fontWeight: 800, color: "#FFFFFF", letterSpacing: -5, lineHeight: 0.94, marginTop: 18 }}>
                $34.37B
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 72, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 22 }}>
                ONLY 43% OF TOTAL OPERATING PROFIT
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_02_delivery_van.mp4"
          mode="split"
          side="right"
          kicker="WHERE IS THE OTHER 57%?"
          markerNote="Not in the vans."
          startFrom={10}
          brightness={1.08}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 64, top: 185 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                FY25 TOTAL OP INCOME: $79.98B
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 30, marginTop: 48 }}>
                <div style={{ backgroundColor: NBE_COLORS.barGrey, border: `3px solid ${NBE_COLORS.ink}`, padding: "30px 32px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.ink }}>RETAIL (NA + INTL)</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 8 }}>43% · $34.37B</div>
                </div>
                <div style={{ backgroundColor: NBE_COLORS.red, border: `3px solid ${NBE_COLORS.ink}`, padding: "30px 32px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: "rgba(255,255,255,0.9)" }}>CLOUD (AWS)</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", marginTop: 8 }}>57% · ???</div>
                </div>
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[7].durationFrames} entry="desk-settle" fromScale={1.0} toScale={1.03}>
            <PnLStatement
              filingTag="AMZN FY2025 FORM 10-K  ·  SEGMENT OPERATING INCOME"
              title="Retail vs. AWS Profit Split"
              period="FY2025"
              x={190}
              y={130}
              width={1540}
              rotationDeg={0.4}
              framesPerRow={11}
              circleRowIndex={3}
              circleStartFrame={52}
              rows={[
                { label: "North America ($426.31B sales · 6.9% margin)", value: "$29.62B", pct: "37.0%" },
                { label: "International ($161.89B sales · 2.9% margin)", value: "$4.75B", pct: "5.9%" },
                { label: "Subtotal: Combined Retail", value: "$34.37B", pct: "43.0%", isSubtotal: true },
                { label: "AWS ($128.73B sales · 35.4% margin)", value: "$45.61B", numericValue: 45.61, prefix: "$", suffix: "B", decimals: 2, pct: "57.0%", isTotal: true, highlightRed: true },
              ]}
              footnote="OPERATING INCOME ONLY (total $79.975B). Excludes non-operating items incl. Q3-26/9M26 Anthropic preferred valuation gains ($68.359B non-op Other Income)."
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[8].startFrame} durationInFrames={S1[8].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_10_server_rack.mp4"
          mode="fullbleed"
          kicker="SEGMENT 03  ·  AMAZON WEB SERVICES"
          startFrom={140}
          brightness={1.26}
          contrast={1.1}
          saturate={1.08}
          badgeText="$128.73B SALES"
          badgeSub="Just 18% of total revenue."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[9].startFrame} durationInFrames={S1[9].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S1[9].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.05}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 170, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>
                AWS OPERATING PROFIT  ·  FY2025 FORM 10-K
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 198, fontWeight: 800, color: "#FFFFFF", letterSpacing: -5, lineHeight: 0.94, marginTop: 22 }}>
                <RedPenWrap mode="circle" startFrame={16} durationFrames={12} color={NBE_COLORS.red} strokeWidth={9} padX={28} padY={10}>
                  <AnimatedNumberRoll from={29.62} to={45.61} startFrame={4} durationFrames={22} prefix="$" suffix="B" decimals={2} />
                </RedPenWrap>
              </div>
              <div style={{ display: "flex", justifyContent: "center", gap: 40, marginTop: 52 }}>
                <div style={{ border: `2px solid ${NBE_COLORS.barGreyDark}`, padding: "16px 32px", fontFamily: NBE_FONTS.mono, fontSize: 24, color: NBE_COLORS.barGrey }}>
                  INTL MARGIN <strong style={{ color: "#FFFFFF" }}>2.9%</strong>
                </div>
                <div style={{ border: `2px solid ${NBE_COLORS.barGreyDark}`, padding: "16px 32px", fontFamily: NBE_FONTS.mono, fontSize: 24, color: NBE_COLORS.barGrey }}>
                  NA MARGIN <strong style={{ color: "#FFFFFF" }}>6.9%</strong>
                </div>
                <div style={{ backgroundColor: NBE_COLORS.red, border: "2px solid #FFFFFF", padding: "16px 32px", fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, color: "#FFFFFF" }}>
                  AWS MARGIN 35.4%
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[10].startFrame} durationInFrames={S1[10].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[10].durationFrames} entry="whip-right" fromScale={1.0} toScale={1.03}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 150 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>
                FY2025 OPERATING INCOME SHARE  ·  $79.98B TOTAL
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 14 }}>
                Cloud carries more profit than all global retail.
              </div>
              <div style={{ display: "flex", width: "100%", height: 220, marginTop: 64, border: `4px solid ${NBE_COLORS.ink}`, boxShadow: "0 24px 48px rgba(17,17,17,0.14)" }}>
                <div style={{ width: "43%", backgroundColor: NBE_COLORS.barGrey, borderRight: `4px solid ${NBE_COLORS.ink}`, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 38px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink }}>RETAIL (NA + INTL)</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0 }}>43.0%</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.inkSoft }}>$34.37B OpInc</div>
                </div>
                <div style={{ width: "57%", backgroundColor: NBE_COLORS.red, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 44px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: "rgba(255,255,255,0.9)" }}>AWS CLOUD</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 94, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.0 }}>57.0%</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, color: "#FFFFFF" }}>$45.61B OpInc  ·  35.4% margin</div>
                </div>
              </div>
              <div style={{ marginTop: 42, fontFamily: NBE_FONTS.mono, fontSize: 16, color: NBE_COLORS.muted, lineHeight: 1.5, borderTop: `2px solid ${NBE_COLORS.rule}`, paddingTop: 18 }}>
                CAVEAT: Anchored strictly on Operating Income (FY25 Form 10-K). 9M26 Net Income ($113.59B) includes $68.36B non-op Other Income (incl. Anthropic valuation gains) and is excluded.
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[11].startFrame} durationInFrames={S1[11].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S1[11].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.05}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 215, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 230, fontWeight: 800, color: "#FFFFFF", letterSpacing: -6, lineHeight: 0.92 }}>
                57%
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 74, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 20 }}>
                OF THE ENTIRE COMPANY&apos;S OPERATING PROFIT.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: ai_capex_rocket (1585f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_10_server_rack.mp4"
          mode="fullbleed"
          kicker="Q3 2026 FORM 10-Q  ·  AWS ACCELERATION"
          startFrom={35}
          brightness={1.25}
          contrast={1.1}
          saturate={1.08}
          badgeText="+39.3% YoY"
          badgeSub="AWS hit warp speed in Q3 2026."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S2[1].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 185 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>
                ONE SINGLE QUARTER  ·  Q3 2026
              </div>
              <div style={{ display: "flex", gap: 40, marginTop: 44 }}>
                <div style={{ flex: 1, backgroundColor: "#1D1F22", border: `3px solid ${NBE_COLORS.barGreyDark}`, padding: "44px 42px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: NBE_COLORS.barGrey }}>AWS SALES (Q3-26)</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 120, fontWeight: 800, color: "#FFFFFF", marginTop: 14, lineHeight: 0.96 }}>
                    $45.98B
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, color: NBE_COLORS.red, marginTop: 18 }}>
                    +39.3% YoY vs Q3-25 ($33.01B)
                  </div>
                </div>
                <div style={{ flex: 1, backgroundColor: NBE_COLORS.red, border: "3px solid #FFFFFF", padding: "44px 42px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: "rgba(255,255,255,0.9)" }}>AWS OP PROFIT (Q3-26)</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 120, fontWeight: 800, color: "#FFFFFF", marginTop: 14, lineHeight: 0.96 }}>
                    $17.77B
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, color: NBE_COLORS.ink, fontWeight: 700, marginTop: 18 }}>
                    9M26 MARGIN: 38.6% ($48.56B)
                  </div>
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_03_conveyor.mp4"
          mode="split"
          side="left"
          kicker="THE CATCH"
          markerNote="Flip to Cash Flows."
          startFrom={55}
          brightness={1.12}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 64, top: 210 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                NOBODY CHECKS THIS PAGE
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 22 }}>
                Building the AI data-center era is devouring cash.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <PrimeTollDiorama
          mode="capex_vault"
          title="The $215B AI Data-Center Bet"
          subtitle="AMZN FY2025 10-K & Q3 2026 10-Q"
          startFrame={0}
          sweepDurationFrames={S2[3].durationFrames}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_05_warehouse_aisle.mp4"
          mode="fullbleed"
          kicker="CASH FLOW STATEMENT  ·  P&E PURCHASES"
          startFrom={40}
          brightness={1.26}
          contrast={1.1}
          saturate={1.08}
          badgeText="CAPEX EXPLOSION"
          badgeSub="Property & equipment spend went vertical."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S2[5].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 225, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: "rgba(255,255,255,0.9)" }}>
                FY23 → TTM Q3 2026
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 22 }}>
                4.1× CAPEX IN 3 YEARS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 28, transform: "rotate(-1.6deg)" }}>
                Watch the staircase go straight up.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[6].durationFrames} entry="desk-settle" fromScale={1.0} toScale={1.03}>
            <MarkerChart
              title="CapEx Rocket: FY2023 → FY2025"
              subtitle="CHRONOLOGICAL · PURCHASES OF PROPERTY & EQUIPMENT (USD BILLIONS)"
              x={190}
              y={128}
              width={1540}
              height={760}
              maxValue={260}
              seed={61}
              data={[
                { label: "FY23", value: 52.73, displayValue: "$52.7B" },
                { label: "FY24", value: 83.0, displayValue: "$83.0B" },
                { label: "FY25", value: 131.82, displayValue: "$131.8B", isRed: true },
              ]}
            />
            <div style={{ position: "absolute", left: 190, bottom: 72, fontFamily: NBE_FONTS.mono, fontSize: 16, color: NBE_COLORS.muted }}>
              SOURCE: AMZN FY2025 Form 10-K Cash Flow Statement. FY23 $52.729B → FY24 $82.999B → FY25 $131.819B.
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_05_warehouse_aisle.mp4"
          mode="split"
          side="right"
          kicker="2026 ACCELERATED EVEN HARDER"
          markerNote="9 months beat all of FY25."
          startFrom={70}
          brightness={1.08}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 64, top: 195 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                FIRST 9 MONTHS OF 2026
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 118, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 18 }}>
                $175.67B
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 18 }}>
                $147.24B AWS NET P&amp;E ADDITIONS (9M26)
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[8].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.03}>
            <MarkerChart
              title="Full AI CapEx Rocket (FY23 → TTM Q3-26)"
              subtitle="CHRONOLOGICAL · PURCHASES OF PROPERTY & EQUIPMENT (USD BILLIONS)"
              x={150}
              y={128}
              width={1620}
              height={760}
              maxValue={275}
              seed={68}
              data={[
                { label: "FY23", value: 52.73, displayValue: "$52.7B" },
                { label: "FY24", value: 83.0, displayValue: "$83.0B" },
                { label: "FY25", value: 131.82, displayValue: "$131.8B" },
                { label: "9M26", value: 175.67, displayValue: "$175.7B" },
                { label: "TTM Q3-26", value: 215.19, displayValue: "$215.2B", isRed: true },
              ]}
            />
            <div style={{ position: "absolute", left: 150, bottom: 72, fontFamily: NBE_FONTS.mono, fontSize: 16, color: NBE_COLORS.muted }}>
              SOURCE: AMZN FY2025 10-K &amp; Q3 2026 10-Q. Q3-26 alone: $77.259B. TTM CapEx: $215.192B.
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[9].startFrame} durationInFrames={S2[9].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_10_server_rack.mp4"
          mode="fullbleed"
          kicker="TRAILING 12 MONTHS  ·  CAPEX BILL"
          startFrom={15}
          brightness={1.26}
          contrast={1.1}
          saturate={1.08}
          badgeText="$77.26B IN Q3"
          badgeSub="Just one single quarter of gear."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[10].startFrame} durationInFrames={S2[10].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S2[10].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, top: 205 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: "rgba(255,255,255,0.9)" }}>
                TRAILING 12-MONTH CAPEX  ·  Q3 2026
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 196, fontWeight: 800, color: "#FFFFFF", letterSpacing: -5, lineHeight: 0.94, marginTop: 18 }}>
                <AnimatedNumberRoll from={131.82} to={215.19} startFrame={4} durationFrames={22} prefix="$" suffix="B" decimals={2} />
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 22, transform: "rotate(-1.5deg)" }}>
                And cash alone was not enough to cover it.
              </div>
            </div>
            <ForensicStamp
              topLabel="Q3 2026 10-Q"
              text="2.7× FY25 OPINC"
              subLabel="$215.2B TTM CAPEX"
              startFrame={18}
              x={1240}
              y={170}
              width={560}
              rotationDeg={7}
              color={NBE_COLORS.ink}
            />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[11].startFrame} durationInFrames={S2[11].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_11_card_cash.mp4"
          mode="fullbleed"
          kicker="BALANCE SHEET BILL  ·  LONG-TERM DEBT"
          startFrom={65}
          brightness={1.06}
          contrast={1.08}
          badgeText="DEBT JUMPED 2.6×"
          badgeSub="From $65.65B to $173.13B."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[12].startFrame} durationInFrames={S2[12].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[12].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.03}>
            <MarkerChart
              title="Long-Term Debt More Than Doubled (2.6×)"
              subtitle="CHRONOLOGICAL · DEC 31, 2025 → SEPT 30, 2026 (USD BILLIONS)"
              x={260}
              y={128}
              width={1400}
              height={740}
              maxValue={220}
              seed={82}
              data={[
                { label: "FY25 End", value: 65.65, displayValue: "$65.7B" },
                { label: "Q3-26 End", value: 173.13, displayValue: "$173.1B", isRed: true },
              ]}
            />
            <div style={{ position: "absolute", left: 260, bottom: 72, fontFamily: NBE_FONTS.mono, fontSize: 16, color: NBE_COLORS.muted }}>
              SOURCE: AMZN FY25 Form 10-K ($65.648B) &amp; Q3-26 Form 10-Q ($173.125B). Operating Income excludes $68.36B non-op gains.
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[13].startFrame} durationInFrames={S2[13].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_02_delivery_van.mp4"
          mode="split"
          side="left"
          kicker="DEBT + CAPEX CHECK"
          markerNote="Betting the house on AI."
          startFrom={100}
          brightness={1.08}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 64, top: 205 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                DEC 2025 → SEPT 2026
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 56, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 32, lineHeight: 1.4 }}>
                <div>$65.65B <span style={{ fontSize: 22, color: NBE_COLORS.muted }}>FY25</span></div>
                <div style={{ color: NBE_COLORS.red, fontSize: 80 }}>→ $173.13B</div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, color: NBE_COLORS.inkSoft, marginTop: 22 }}>
                Long-term debt climbed +$107.48B in nine months.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[14].startFrame} durationInFrames={S2[14].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S2[14].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 200, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.barGrey }}>
                LONG-TERM DEBT EXPANSION
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 210, fontWeight: 800, color: "#FFFFFF", letterSpacing: -5, lineHeight: 0.94, marginTop: 18 }}>
                <RedPenWrap mode="underline" startFrame={10} durationFrames={12} color={NBE_COLORS.red} strokeWidth={10} padX={12} padY={4}>
                  2.6×
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, color: NBE_COLORS.red, marginTop: 34 }}>
                NOW PUT THE ENTIRE X-RAY TOGETHER →
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
