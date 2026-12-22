import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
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
  evenSlices,
  getBeat,
  getEp02Chapter,
} from "./chapterHelpers";

const CH02 = getEp02Chapter("ch02");
const B1 = getBeat(CH02, "gaming_origin");
const B2 = getBeat(CH02, "datacenter_194b");
const B3 = getBeat(CH02, "cuda_tollbooth");
const B4 = getBeat(CH02, "per_employee_286m");

const S1 = evenSlices(B1.durationFrames, 6);
const S2 = evenSlices(B2.durationFrames, 9);
const S3 = evenSlices(B3.durationFrames, 5);
const S4 = evenSlices(B4.durationFrames, 4);

/** Exact sum of fullbleed & split B-roll <Sequence> durations in ch02 (S1[0]+S1[2]+S1[5]+S2[1]+S2[3]+S2[6]+S2[8]+S3[2]+S3[4]+S4[0]). */
export const brollDurationFrames = 1107;

/**
 * EP02 Chapter 2 — Data Center Monster & CUDA Tollbooth (2665f).
 * Beats: gaming_origin, datacenter_194b, cuda_tollbooth, per_employee_286m.
 */
export const Ep02Ch02DataCenter: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B1.startFrame + S1[3].start + 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.4, durationFrames: 18 },
    { frame: B1.startFrame + S1[5].start + 4, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.36, durationFrames: 38 },
    { frame: B2.startFrame + 8, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.42, durationFrames: 20 },
    { frame: B2.startFrame + S2[2].start + 16, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.46, durationFrames: 20 },
    { frame: B2.startFrame + S2[5].start + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.36, durationFrames: 18 },
    { frame: B2.startFrame + S2[8].start + 18, src: "audio/sfx/seismic_impact.wav", volume: 0.38, durationFrames: 28 },
    { frame: B3.startFrame + S3[1].start + 6, src: "audio/sfx/metal_clank.wav", volume: 0.34, durationFrames: 20 },
    { frame: B3.startFrame + S3[3].start + 14, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.42, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].start + 10, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.3, durationFrames: 26 },
    { frame: B4.startFrame + S4[3].start + 8, src: "audio/sfx/sub_drop.wav", volume: 0.44, durationFrames: 28 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.13}
        bgmOutroVol={0.18}
        silenceDips={[
          { startFrame: 1588, endFrame: 1606, fadeFrames: 5 }, // Before "it quadrupled"
          { startFrame: 2506, endFrame: 2522, fadeFrames: 5 }, // Before "$2.86M profit per employee"
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: gaming_origin (662f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].start} durationInFrames={S1[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_07_gpu_gtx.mp4"
          mode="fullbleed"
          kicker="CHAPTER 02  ·  THE ORIGIN STORY"
          badgeText="For 20 Years..."
          badgeSub="NVIDIA meant PC gaming graphics cards."
          brightness={1.48}
          contrast={1.08}
          saturate={1.12}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].start} durationInFrames={S1[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[1].dur} entry="whip-left" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, top: 152, maxWidth: 960 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.muted }}>
                HOW MOST PEOPLE REMEMBER NVIDIA
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 96, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 22 }}>
                Plastic cards.
                <br />
                Glowing towers.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 70, fontWeight: 700, color: NBE_COLORS.red, marginTop: 34, transform: "rotate(-2deg)" }}>
                Built to push higher frame rates.
              </div>
            </div>
            <PhotoCutout
              src="media/ep02/gpu_chip_cutout.png"
              x={1100}
              y={240}
              width={680}
              startFrame={8}
              rotationDeg={5}
              stickerBorderPx={11}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].start} durationInFrames={S1[2].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_08_office_desk.mp4"
          mode="split"
          side="right"
          kicker="NON-DATA CENTER BUSINESSES"
          markerNote="Still huge on its own."
          brightness={1.08}
          contrast={1.05}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 64, top: 224 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.muted }}>
                COMBINED NON-AI SEGMENTS (FY26)
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 148, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 18 }}>
                <AnimatedNumberRoll from={0} to={22.2} startFrame={4} durationFrames={26} decimals={1} prefix="$" suffix="B" />
              </div>
              <div style={{ width: 520, height: 7, backgroundColor: NBE_COLORS.ink, marginTop: 24 }} />
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, color: NBE_COLORS.inkSoft, marginTop: 24 }}>
                Gaming + Pro Viz + Auto + OEM
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 58, fontWeight: 700, color: NBE_COLORS.red, marginTop: 24, transform: "rotate(-2deg)" }}>
                That&apos;s only 10.3% of the company.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].start} durationInFrames={S1[3].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S1[3].dur} entry="drop-up" fromScale={1.0} toScale={1.05}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 186 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.barGrey }}>
                FY2026 AUDITED SEGMENT  ·  GAMING
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 196, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 28 }}>
                <RedPenWrap mode="underline" startFrame={12} durationFrames={12} color={NBE_COLORS.red} strokeWidth={10} padX={12} padY={6}>
                  $16.0B
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 28, color: "#FFFFFF", marginTop: 44 }}>
                Exact filing: $16,042M &nbsp;·&nbsp; <span style={{ color: NBE_COLORS.red }}>7.4% of FY2026 Revenue</span>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.barGrey, marginTop: 18 }}>
                FY2025: $11,350M &nbsp;|&nbsp; FY2024: $10,447M
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].start} durationInFrames={S1[4].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[4].dur} entry="whip-right" fromScale={1.0} toScale={1.035}>
            <MarkerChart
              title="Every Non-Data-Center Segment (FY2026)"
              subtitle="Audited FY2026 Form 10-K ($ Billions)  ·  Combined: $22.20B"
              x={160}
              y={128}
              width={1600}
              height={810}
              startFrame={4}
              maxValue={18.5}
              data={[
                { label: "Gaming (7.4%)", value: 16.04, displayValue: "$16.0B", isRed: true },
                { label: "Pro Viz (1.5%)", value: 3.19, displayValue: "$3.2B" },
                { label: "Automotive (1.1%)", value: 2.35, displayValue: "$2.3B" },
                { label: "OEM & Other (0.3%)", value: 0.62, displayValue: "$619M" },
              ]}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].start} durationInFrames={S1[5].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_02_microchip.mp4"
          mode="split"
          side="left"
          kicker="LEGACY SEGMENT RECEIPT"
          markerNote="Wait for line one..."
          brightness={1.12}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <ThermalReceipt
              header="OTHER SEGMENTS"
              subHeader="FY2026 FORM 10-K ($ IN MILLIONS)"
              items={[
                { label: "GAMING", price: "$16,042", sublabel: "7.4% share" },
                { label: "PRO VISUALIZATION", price: "$3,191", sublabel: "1.5% share" },
                { label: "AUTOMOTIVE", price: "$2,349", sublabel: "1.1% share" },
                { label: "OEM & OTHER", price: "$619", sublabel: "0.3% share" },
              ]}
              footer="SUBTOTAL: $22,201M (10.3%)"
              highlightIndex={0}
              highlightStartFrame={18}
              printStartFrame={-4}
              framesPerLine={9}
              x={110}
              y={132}
              width={690}
              rotationDeg={-1.8}
            />
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: datacenter_194b (983f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].start} durationInFrames={S2[0].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S2[0].dur} entry="punch-zoom" fromScale={1.0} toScale={1.06}>
            <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
              <div style={{ textAlign: "center", maxWidth: 1500 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.4, color: "rgba(255,255,255,0.88)" }}>
                  TODAY&apos;S REALITY
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 132, fontWeight: 800, color: "#FFFFFF", marginTop: 18 }}>
                  <RedPenWrap mode="strike" startFrame={16} durationFrames={12} color="#111111" strokeWidth={13} padX={18} padY={6}>
                    Gaming = NVIDIA
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 82, fontWeight: 700, color: "#FFFFFF", marginTop: 28, transform: "rotate(-2deg)" }}>
                  Basically a rounding error next to Line One.
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].start} durationInFrames={S2[1].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_01_datacenter.mp4"
          mode="fullbleed"
          kicker="SEGMENT TABLE  ·  LINE ONE"
          badgeText="The Monster"
          badgeSub="Data Center revenue exploded in FY2026."
          brightness={1.42}
          contrast={1.08}
          saturate={1.1}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].start} durationInFrames={S2[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[2].dur} entry="drop-up" fromScale={1.0} toScale={1.035}>
            <PnLStatement
              filingTag="NVIDIA FY2026 FORM 10-K  ·  END MARKETS"
              title="Revenue by Segment"
              period="FY Ended Jan 25, 2026"
              x={108}
              y={128}
              width={1220}
              startFrame={0}
              framesPerRow={10}
              activeRowIndex={0}
              circleRowIndex={0}
              circleStartFrame={24}
              animateValues={true}
              rows={[
                { label: "Data Center (Compute + Net)", value: "$193,737", numericValue: 193737, prefix: "$", pct: "89.7%", isSubtotal: true, highlightRed: true },
                { label: "Gaming", value: "$16,042", pct: "7.4%" },
                { label: "Professional Visualization", value: "$3,191", pct: "1.5%" },
                { label: "Automotive", value: "$2,349", pct: "1.1%" },
                { label: "OEM and Other", value: "$619", pct: "0.3%" },
                { label: "Total Revenue", value: "$215,938", numericValue: 215938, prefix: "$", pct: "100.0%", isTotal: true },
              ]}
              footnote="Source: NVIDIA FY2026 Form 10-K ($ in millions)."
            />
            <RedPenNote
              text={"$193.7B\nfrom one line!"}
              x={1395}
              y={310}
              startFrame={26}
              fontSize={72}
              rotationDeg={-3}
              color={NBE_COLORS.red}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].start} durationInFrames={S2[3].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_03_circuit.mp4"
          mode="split"
          side="right"
          kicker="89.7% CONCENTRATION"
          markerNote="9 out of 10 dollars."
          brightness={1.08}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 64, top: 132 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.red }}>
                SHARE OF ENTIRE BUSINESS
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 132, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 12 }}>
                <AnimatedNumberRoll from={0} to={89.7} startFrame={4} durationFrames={26} decimals={1} suffix="%" />
              </div>
              {/* 10x10 visual share grid: 90 red squares = Data Center, 10 grey = Everything Else */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(10, 44px)",
                  gap: 8,
                  marginTop: 28,
                }}
              >
                {Array.from({ length: 100 }, (_, i) => (
                  <div
                    key={i}
                    style={{
                      width: 44,
                      height: 36,
                      backgroundColor: i < 90 ? NBE_COLORS.red : NBE_COLORS.barGrey,
                      border: `1.5px solid ${i < 90 ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    }}
                  />
                ))}
              </div>
              <div style={{ display: "flex", gap: 28, marginTop: 20, fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700 }}>
                <span style={{ color: NBE_COLORS.red }}>■ Data Center (89.7%)</span>
                <span style={{ color: NBE_COLORS.muted }}>■ All Others (10.3%)</span>
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].start} durationInFrames={S2[4].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S2[4].dur} entry="whip-left" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 146 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.barGrey }}>
                INSIDE $193.7B DATA CENTER
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 96, fontWeight: 800, color: "#FFFFFF", marginTop: 18 }}>
                Two engines power the line.
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginTop: 64 }}>
                <div style={{ border: `4px solid ${NBE_COLORS.red}`, padding: "44px 48px", backgroundColor: "#1B1B1B" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.red }}>ENGINE 01  ·  COMPUTE</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: "#FFFFFF", marginTop: 18 }}>$162.4B</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.barGrey, marginTop: 12 }}>75.2% of Total Revenue</div>
                </div>
                <div style={{ border: "4px solid #FFFFFF", padding: "44px 48px", backgroundColor: "#1B1B1B" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: "#FFFFFF" }}>ENGINE 02  ·  NETWORKING</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: "#FFFFFF", marginTop: 18 }}>$31.4B</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.barGrey, marginTop: 12 }}>14.5% of Total Revenue</div>
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].start} durationInFrames={S2[5].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[5].dur} entry="drop-up" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, top: 158, maxWidth: 920 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>
                ENGINE 01  ·  COMPUTE ACCELERATORS
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 176, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 22 }}>
                <RedPenWrap mode="circle" startFrame={16} durationFrames={12} color={NBE_COLORS.red} strokeWidth={8} padX={24} padY={8}>
                  $162.4B
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 26, fontWeight: 700, color: NBE_COLORS.inkSoft, marginTop: 34 }}>
                FY26: $162,361M &nbsp;·&nbsp; +58.9% YoY
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, color: NBE_COLORS.muted, marginTop: 14 }}>
                FY25: $102,196M &nbsp;|&nbsp; FY24: $38,950M
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red, marginTop: 32, transform: "rotate(-2deg)" }}>
                4.2× Compute growth since FY24.
              </div>
            </div>
            <PhotoCutout
              src="media/ep02/gpu_chip_cutout.png"
              x={1110}
              y={230}
              width={660}
              startFrame={6}
              rotationDeg={4}
              stickerBorderPx={11}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].start} durationInFrames={S2[6].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_11_cpu_socket.mp4"
          mode="split"
          side="left"
          kicker="ENGINE 02  ·  NETWORKING"
          markerNote="Bolted together as one."
          brightness={1.12}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 88, top: 196 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
                NETWORKING &amp; INTERCONNECTS
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 152, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 18 }}>
                $31.4B
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 26, fontWeight: 700, color: NBE_COLORS.red, marginTop: 22 }}>
                +141.5% YoY &nbsp;(FY25: $13.0B)
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 26, color: NBE_COLORS.inkSoft, lineHeight: 1.45, marginTop: 26 }}>
                Connects thousands of GPUs into one synchronized AI cluster — nearly 15% of total sales.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, color: NBE_COLORS.muted, marginTop: 20 }}>
                FY24: $8,575M → FY25: $12,990M → FY26: $31,376M
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].start} durationInFrames={S2[7].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[7].dur} entry="whip-right" fromScale={1.0} toScale={1.035}>
            <MarkerChart
              title="Data Center Revenue Trajectory (FY24–FY26)"
              subtitle="Audited FY2026 Form 10-K ($ Billions)"
              x={160}
              y={128}
              width={1600}
              height={810}
              startFrame={4}
              maxValue={225}
              data={[
                { label: "FY2024", value: 47.53, displayValue: "$47.5B" },
                { label: "FY2025", value: 115.19, displayValue: "$115.2B" },
                { label: "FY2026", value: 193.74, displayValue: "$193.7B", isRed: true },
              ]}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].start} durationInFrames={S2[8].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_04_cash.mp4"
          mode="fullbleed"
          kicker="24-MONTH TRAJECTORY  ·  FY24 → FY26"
          badgeText="4.08× Growth"
          badgeSub="Quadrupled from $47.5B to $193.7B."
          brightness={1.08}
          contrast={1.06}
        />
      </Sequence>

      {/* ==================== BEAT 3: cuda_tollbooth (558f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].start} durationInFrames={S3[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[0].dur} entry="desk-settle" fromScale={0.99} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 204, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.muted }}>
                THE OBVIOUS QUESTION
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 102, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 28, maxWidth: 1460, marginLeft: "auto", marginRight: "auto" }}>
                Why don&apos;t cloud titans just buy cheaper silicon?
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 82, fontWeight: 700, color: NBE_COLORS.red, marginTop: 42, transform: "rotate(-2deg)" }}>
                Because of the software wall.
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].start} durationInFrames={S3[1].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S3[1].dur} entry="punch-zoom" fromScale={1.0} toScale={1.055}>
            <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, letterSpacing: 4, color: "rgba(255,255,255,0.88)" }}>
                  THE REAL MOAT
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 216, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.9, marginTop: 18 }}>
                  CUDA LOCK-IN
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 26, fontWeight: 700, color: NBE_COLORS.ink, backgroundColor: NBE_COLORS.receipt, display: "inline-block", padding: "14px 32px", marginTop: 42 }}>
                  MODELS &nbsp;·&nbsp; LIBRARIES &nbsp;·&nbsp; TEAMS &nbsp;·&nbsp; NVLINK
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].start} durationInFrames={S3[2].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_10_wafer_tech.mp4"
          mode="split"
          side="left"
          kicker="STACK ARCHITECTURE"
          markerNote="Years of code trapped inside."
          brightness={1.24}
          contrast={1.08}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 88, top: 180 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red, marginBottom: 24 }}>
                WHY SWITCHING HURTS
              </div>
              {[
                { layer: "03", title: "AI Models & Engineering Teams", sub: "Production training & inference code", bg: NBE_COLORS.receipt, fg: NBE_COLORS.ink },
                { layer: "02", title: "CUDA Software & Libraries", sub: "Locked natively across years of R&D", bg: NBE_COLORS.red, fg: "#FFFFFF" },
                { layer: "01", title: "GPUs + High-Speed NVLink", sub: "Hardware clusters bolted as one", bg: NBE_COLORS.ink, fg: "#FFFFFF" },
              ].map((s) => (
                <div
                  key={s.layer}
                  style={{
                    backgroundColor: s.bg,
                    color: s.fg,
                    border: `2.5px solid ${NBE_COLORS.ink}`,
                    padding: "28px 34px",
                    marginBottom: 22,
                    boxShadow: "0 14px 28px rgba(17,17,17,0.12)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, opacity: 0.78 }}>
                    LAYER {s.layer}
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 38, fontWeight: 800, marginTop: 6 }}>
                    {s.title}
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, marginTop: 6, opacity: 0.86 }}>
                    {s.sub}
                  </div>
                </div>
              ))}
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].start} durationInFrames={S3[3].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[3].dur} entry="whip-right" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 196, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.barGrey }}>
                THE REAL SWITCHING COST
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 108, fontWeight: 800, color: "rgba(255,255,255,0.65)", marginTop: 28 }}>
                <RedPenWrap mode="strike" startFrame={16} durationFrames={12} color={NBE_COLORS.red} strokeWidth={11} padX={18} padY={6}>
                  Just buying another chip
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 94, fontWeight: 800, color: "#FFFFFF", marginTop: 34, lineHeight: 1.0 }}>
                Rewriting the entire factory floor.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.red, marginTop: 32, transform: "rotate(-2deg)" }}>
                While competitors sprint ahead.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].start} durationInFrames={S3[4].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_06_power_grid.mp4"
          mode="fullbleed"
          kicker="HIGH SWITCHING COST MOAT"
          badgeText="The Tollbooth"
          badgeSub="Hardware sells once. Ecosystems lock forever."
          brightness={1.08}
          contrast={1.06}
        />
      </Sequence>

      {/* ==================== BEAT 4: per_employee_286m (462f) ==================== */}
      <Sequence from={B4.startFrame + S4[0].start} durationInFrames={S4[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_09_building.mp4"
          mode="split"
          side="right"
          kicker="GLOBAL WORKFORCE  ·  FY2026"
          markerNote="Lean giant."
          brightness={1.06}
          contrast={1.05}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 64, top: 204 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                DIVIDE THE 10-K BY HEADCOUNT
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 150, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 18 }}>
                ~42,000
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 46, fontWeight: 700, color: NBE_COLORS.inkSoft, marginTop: 12 }}>
                Employees across 38 countries
              </div>
              <div style={{ width: 520, height: 7, backgroundColor: NBE_COLORS.ink, marginTop: 28 }} />
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 26 }}>
                Source: NVIDIA FY2026 Form 10-K Item 1 (Human Capital)
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].start} durationInFrames={S4[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S4[1].dur} entry="whip-left" fromScale={1.0} toScale={1.035}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 138 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.muted }}>
                HEADCOUNT MIX  ·  1 SQUARE = 1,000 EMPLOYEES
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 16 }}>
                31,000 in R&amp;D &nbsp;vs.&nbsp; 11,000 Sales / Ops / Admin
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(14, 1fr)",
                  gap: 16,
                  marginTop: 58,
                  maxWidth: 1640,
                }}
              >
                {Array.from({ length: 42 }, (_, i) => (
                  <div
                    key={i}
                    style={{
                      height: 82,
                      backgroundColor: i < 31 ? NBE_COLORS.red : NBE_COLORS.ink,
                      border: `2px solid ${NBE_COLORS.ink}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 18,
                      fontWeight: 700,
                      color: "#FFFFFF",
                    }}
                  >
                    {i < 31 ? "R&D" : "OPS"}
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 48, marginTop: 44, fontFamily: NBE_FONTS.mono, fontSize: 26, fontWeight: 700 }}>
                <span style={{ color: NBE_COLORS.red }}>■ R&amp;D Engineers: 73.8% (31,000)</span>
                <span style={{ color: NBE_COLORS.ink }}>■ Sales, Ops &amp; Admin: 26.2% (11,000)</span>
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].start} durationInFrames={S4[2].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S4[2].dur} entry="drop-up" fromScale={1.0} toScale={1.05}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 186, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: NBE_COLORS.barGrey }}>
                DERIVED METRIC  ·  FY2026 REVENUE ÷ 42,000 STAFF
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 230, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 28 }}>
                <AnimatedNumberRoll from={0} to={5.14} startFrame={4} durationFrames={24} decimals={2} prefix="$" suffix="M" />
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 58, fontWeight: 700, color: NBE_COLORS.barGrey, marginTop: 26 }}>
                Revenue generated per single employee.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].start} durationInFrames={S4[3].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S4[3].dur} entry="punch-zoom" fromScale={1.0} toScale={1.055}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 162, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: "rgba(255,255,255,0.88)" }}>
                DERIVED METRIC  ·  FY2026 NET INCOME ÷ 42,000 STAFF
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 244, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 24 }}>
                <RedPenWrap mode="circle" startFrame={16} durationFrames={12} color="#FFFFFF" strokeWidth={9} padX={38} padY={10}>
                  $2.86M
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 60, fontWeight: 800, color: "#FFFFFF", marginTop: 38 }}>
                Net profit per employee.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: "rgba(255,255,255,0.86)", marginTop: 22 }}>
                $120,067M Net Income ÷ ~42,000 employees (FY2026 10-K)
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
