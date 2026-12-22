import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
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
  evenSlices,
  getBeat,
  getEp02Chapter,
} from "./chapterHelpers";

const CH01 = getEp02Chapter("ch01");
const B1 = getBeat(CH01, "open_datacenter");
const B2 = getBeat(CH01, "slam_10k");
const B3 = getBeat(CH01, "beat_google");
const B4 = getBeat(CH01, "page70_hook");

const S1 = evenSlices(B1.durationFrames, 3);
const S2 = evenSlices(B2.durationFrames, 3);
const S3 = evenSlices(B3.durationFrames, 4);
const S4 = evenSlices(B4.durationFrames, 8);

/** Exact sum of fullbleed & split B-roll <Sequence> durations in ch01 (S1[0]+S1[1]+S2[1]+S3[0]+S3[2]+S4[1]+S4[3]+S4[5]). */
export const brollDurationFrames = 839;

/**
 * EP02 Chapter 1 — Cold Open (`Form10KLineAuditSlam` archetype, 1898f).
 * Beats: open_datacenter, slam_10k, beat_google, page70_hook.
 */
export const Ep02Ch01ColdOpen: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 18, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.38, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].start + 54, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.44, durationFrames: 22 },
    { frame: B1.startFrame + S1[2].start + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.4, durationFrames: 18 },
    { frame: B2.startFrame + 6, src: "audio/sfx/seismic_impact.wav", volume: 0.36, durationFrames: 28 },
    { frame: B2.startFrame + S2[1].start + 12, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.28, durationFrames: 26 },
    { frame: B2.startFrame + S2[2].start + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.46, durationFrames: 20 },
    { frame: B3.startFrame + S3[1].start + 14, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].start + 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.44, durationFrames: 22 },
    { frame: B4.startFrame + 16, src: "audio/sfx/page-turn.wav", volume: 0.42, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].start + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.4, durationFrames: 42 },
    { frame: B4.startFrame + S4[4].start + 10, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.34, durationFrames: 18 },
    { frame: B4.startFrame + S4[6].start + 4, src: "audio/sfx/sub_drop.wav", volume: 0.44, durationFrames: 28 },
    { frame: B4.startFrame + S4[7].start + 24, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.48, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc={CH01.bgmSrc}
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.13}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 133, endFrame: 149, fadeFrames: 5 }, // Before "60.4 cents"
          { startFrame: 1625, endFrame: 1642, fadeFrames: 5 }, // Before "$64.15B"
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: open_datacenter (282f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].start} durationInFrames={S1[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_03_circuit.mp4"
          mode="fullbleed"
          kicker="EXHIBIT A  ·  NVIDIA FY2026 FORM 10-K"
          brightness={1.08}
          contrast={1.06}
          saturate={1.08}
        >
          <PhotoCutout
            src="media/ep02/gpu_chip_cutout.png"
            x={1180}
            y={230}
            width={580}
            startFrame={10}
            rotationDeg={4}
            stickerBorderPx={10}
          />
          <div style={{ position: "absolute", left: 88, top: 520, maxWidth: 980 }}>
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
              INSIDE EVERY MAJOR AI DATA CENTER
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.hand,
                fontSize: 96,
                fontWeight: 700,
                color: "#FFFFFF",
                lineHeight: 0.94,
                marginTop: 18,
                transform: "rotate(-2deg)",
                textShadow: "0 8px 26px rgba(17,17,17,0.7)",
              }}
            >
              Follow every single dollar.
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].start} durationInFrames={S1[1].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_01_datacenter.mp4"
          mode="fullbleed"
          kicker="AUDITED OPERATING MARGIN"
          brightness={1.42}
          contrast={1.08}
          saturate={1.1}
        >
          <PhotoCutout
            src="media/ep02/server_rack_cutout.png"
            x={1320}
            y={180}
            width={430}
            startFrame={6}
            rotationDeg={3}
            stickerBorderPx={10}
          />
          <div
            style={{
              position: "absolute",
              left: 88,
              top: 440,
              backgroundColor: "rgba(253,253,251,0.97)",
              border: `3px solid ${NBE_COLORS.ink}`,
              padding: "30px 56px 34px 56px",
              boxShadow: "0 24px 50px rgba(17,17,17,0.28)",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: 2.2,
                color: NBE_COLORS.muted,
              }}
            >
              OPERATING PROFIT PER $1.00 SOLD
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: 126,
                fontWeight: 800,
                color: NBE_COLORS.ink,
                lineHeight: 0.98,
                marginTop: 22,
                marginBottom: 18,
              }}
            >
              <RedPenWrap
                mode="circle"
                startFrame={48}
                durationFrames={12}
                color={NBE_COLORS.red}
                strokeWidth={7}
                padX={24}
                padY={10}
              >
                60.4¢
              </RedPenWrap>
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.hand,
                fontSize: 54,
                fontWeight: 700,
                color: NBE_COLORS.red,
                transform: "rotate(-2deg)",
              }}
            >
              One company keeps sixty cents.
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].start} durationInFrames={S1[2].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S1[2].dur} entry="punch-zoom" fromScale={1.0} toScale={1.06}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 148 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 3.4,
                  color: "rgba(255,255,255,0.88)",
                }}
              >
                EVERY $1.00 OF NVIDIA FY2026 REVENUE
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 210,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  lineHeight: 0.92,
                  marginTop: 28,
                }}
              >
                <RedPenWrap
                  mode="underline"
                  startFrame={10}
                  durationFrames={12}
                  color="#FFFFFF"
                  strokeWidth={9}
                  padX={8}
                  padY={6}
                >
                  60.4¢ KEPT
                </RedPenWrap>
              </div>

              {/* Proportional dollar split bar */}
              <div
                style={{
                  display: "flex",
                  width: "100%",
                  height: 112,
                  marginTop: 72,
                  border: `4px solid ${NBE_COLORS.ink}`,
                  boxShadow: "0 18px 40px rgba(17,17,17,0.22)",
                }}
              >
                <div
                  style={{
                    width: "60.4%",
                    backgroundColor: NBE_COLORS.receipt,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 36px",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 28,
                    fontWeight: 700,
                    color: NBE_COLORS.red,
                  }}
                >
                  <span>OPERATING PROFIT</span>
                  <span>60.4¢</span>
                </div>
                <div
                  style={{
                    width: "39.6%",
                    backgroundColor: NBE_COLORS.ink,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 32px",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 24,
                    fontWeight: 700,
                    color: "#FFFFFF",
                  }}
                >
                  <span>ALL COSTS</span>
                  <span>39.6¢</span>
                </div>
              </div>

              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 66,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  marginTop: 42,
                  transform: "rotate(-1.5deg)",
                }}
              >
                Before taxes — straight off the audited ledger.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: slam_10k (316f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].start} durationInFrames={S2[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[0].dur} entry="drop-up" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 120, bottom: 88, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div
                style={{
                  width: 1360,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                  padding: "64px 76px",
                  transform: "rotate(-1.1deg)",
                  boxShadow: "0 34px 70px rgba(17,17,17,0.18)",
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
                    letterSpacing: 2.4,
                    color: NBE_COLORS.muted,
                  }}
                >
                  <span>UNITED STATES SEC  ·  WASHINGTON, D.C.</span>
                  <span>ACCESSION 0001045810-26-000021</span>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 128,
                    fontWeight: 700,
                    color: NBE_COLORS.ink,
                    lineHeight: 0.94,
                    marginTop: 42,
                    letterSpacing: -1,
                  }}
                >
                  FORM 10-K{" "}
                  <RedPenWrap
                    mode="circle"
                    startFrame={18}
                    durationFrames={12}
                    color={NBE_COLORS.red}
                    strokeWidth={8}
                    padX={22}
                    padY={8}
                  >
                    AUDITED
                  </RedPenWrap>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.serif,
                    fontSize: 58,
                    fontWeight: 700,
                    color: NBE_COLORS.inkSoft,
                    marginTop: 26,
                  }}
                >
                  NVIDIA Corporation (NVDA) — FY2026
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 44,
                    marginTop: 40,
                    paddingTop: 24,
                    borderTop: `1.5px solid ${NBE_COLORS.ruleStrong}`,
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 22,
                    fontWeight: 600,
                    color: NBE_COLORS.muted,
                  }}
                >
                  <span>FISCAL YEAR ENDED: JAN 25, 2026</span>
                  <span>FILED: FEB 25, 2026</span>
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].start} durationInFrames={S2[1].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_04_cash.mp4"
          mode="split"
          side="left"
          kicker="FY2026 TOP LINE"
          markerNote="Cash velocity."
          brightness={1.08}
          contrast={1.05}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 88, top: 230 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: 2.6,
                  color: NBE_COLORS.red,
                }}
              >
                TOTAL AUDITED REVENUE
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 152,
                  fontWeight: 800,
                  letterSpacing: -3,
                  color: NBE_COLORS.ink,
                  lineHeight: 0.98,
                  marginTop: 18,
                }}
              >
                <AnimatedNumberRoll
                  from={0}
                  to={215.9}
                  startFrame={4}
                  durationFrames={28}
                  decimals={1}
                  prefix="$"
                  suffix="B"
                />
              </div>
              <div style={{ width: 520, height: 7, backgroundColor: NBE_COLORS.ink, marginTop: 26 }} />
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 26,
                  fontWeight: 700,
                  color: NBE_COLORS.inkSoft,
                  marginTop: 28,
                }}
              >
                +65.5% YoY &nbsp;·&nbsp; ($215,938M)
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 20,
                  color: NBE_COLORS.muted,
                  marginTop: 12,
                }}
              >
                FY25: $130.5B &nbsp;|&nbsp; FY24: $60.9B
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 60,
                  fontWeight: 700,
                  color: NBE_COLORS.red,
                  marginTop: 32,
                  transform: "rotate(-2deg)",
                }}
              >
                3.5× larger in just two years.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].start} durationInFrames={S2[2].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S2[2].dur} entry="whip-right" fromScale={1.0} toScale={1.05}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 158 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 3.2,
                  color: NBE_COLORS.red,
                }}
              >
                AUDITED OPERATING INCOME  ·  FY2026 FORM 10-K
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 196,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 0.96,
                  letterSpacing: -4,
                  marginTop: 34,
                }}
              >
                <RedPenWrap
                  mode="circle"
                  startFrame={18}
                  durationFrames={12}
                  color={NBE_COLORS.red}
                  strokeWidth={9}
                  padX={32}
                  padY={12}
                >
                  $130.4B
                </RedPenWrap>
              </div>
              <div style={{ display: "flex", gap: 28, marginTop: 64 }}>
                {[
                  { k: "OPERATING MARGIN", v: "60.4%" },
                  { k: "NET INCOME", v: "$120.1B (55.6%)" },
                  { k: "EXACT FILING LINE", v: "$130,387M" },
                ].map((stat) => (
                  <div
                    key={stat.k}
                    style={{
                      borderLeft: `5px solid ${NBE_COLORS.red}`,
                      paddingLeft: 24,
                      paddingRight: 28,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 16,
                        letterSpacing: 2,
                        color: NBE_COLORS.barGrey,
                      }}
                    >
                      {stat.k}
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 34,
                        fontWeight: 700,
                        color: "#FFFFFF",
                        marginTop: 8,
                      }}
                    >
                      {stat.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: beat_google (465f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].start} durationInFrames={S3[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_12_skyscrapers.mp4"
          mode="fullbleed"
          kicker="BENCHMARK AUDIT  ·  ALPHABET FY2025 vs NVIDIA FY2026"
          badgeText="vs. Alphabet"
          badgeSub="Search, YouTube, Android & Cloud."
          brightness={1.08}
          contrast={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].start} durationInFrames={S3[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[1].dur} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, top: 112, width: 700 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: 2.6,
                  color: NBE_COLORS.red,
                }}
              >
                TOTAL REVENUE COMPARISON
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 84,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 0.98,
                  marginTop: 18,
                }}
              >
                Barely half the sales.
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 24,
                  color: NBE_COLORS.muted,
                  marginTop: 28,
                  lineHeight: 1.5,
                }}
              >
                Alphabet FY2025 10-K: $402.84B
                <br />
                NVIDIA FY2026 10-K: $215.94B
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 66,
                  fontWeight: 700,
                  color: NBE_COLORS.red,
                  marginTop: 34,
                  transform: "rotate(-2deg)",
                }}
              >
                Just 53.6% of Google&apos;s top line!
              </div>
            </div>
            <MarkerChart
              title="Audited Revenue ($B)"
              subtitle="Alphabet FY25 vs. NVIDIA FY26 Form 10-K"
              x={880}
              y={144}
              width={940}
              height={780}
              startFrame={4}
              maxValue={450}
              data={[
                { label: "Alphabet (FY25)", value: 402.84, displayValue: "$402.8B" },
                { label: "NVIDIA (FY26)", value: 215.94, displayValue: "$215.9B", isRed: true },
              ]}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].start} durationInFrames={S3[2].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_09_building.mp4"
          mode="split"
          side="right"
          kicker="OPERATING PROFIT CHECK"
          markerNote="Watch the margin gap..."
          brightness={1.06}
          contrast={1.05}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 64, top: 170 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  letterSpacing: 2.4,
                  color: NBE_COLORS.muted,
                }}
              >
                AUDITED OPERATING INCOME
              </div>
              <div
                style={{
                  marginTop: 36,
                  border: `2px solid ${NBE_COLORS.ruleStrong}`,
                  backgroundColor: NBE_COLORS.receipt,
                  padding: "28px 34px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, color: NBE_COLORS.muted }}>
                  ALPHABET (GOOGL · FY2025)
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 8 }}>
                  $129.0B
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, color: NBE_COLORS.muted, marginTop: 6 }}>
                  32.0% Op Margin · $91.45B CapEx
                </div>
              </div>
              <div
                style={{
                  marginTop: 28,
                  border: `3px solid ${NBE_COLORS.red}`,
                  backgroundColor: NBE_COLORS.receipt,
                  padding: "28px 34px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, color: NBE_COLORS.red }}>
                  NVIDIA (NVDA · FY2026)
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 84, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 10 }}>
                  <RedPenWrap mode="circle" startFrame={24} durationFrames={12} color={NBE_COLORS.red} strokeWidth={6} padX={18} padY={6}>
                    $130.4B
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, color: NBE_COLORS.red, marginTop: 16 }}>
                  60.4% Op Margin · $6.04B CapEx
                </div>
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].start} durationInFrames={S3[3].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S3[3].dur} entry="punch-zoom" fromScale={1.0} toScale={1.05}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 158 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 3,
                  color: "rgba(255,255,255,0.88)",
                }}
              >
                THE HEADLINE UPSET
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 112,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 0.96,
                  marginTop: 22,
                }}
              >
                NVIDIA beat Google&apos;s operating profit.
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 48,
                  marginTop: 56,
                  paddingTop: 34,
                  borderTop: "3px solid rgba(255,255,255,0.45)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: "rgba(255,255,255,0.82)" }}>
                    PROFIT LEAD
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 118, fontWeight: 700, color: "#FFFFFF" }}>
                    +$1.35B
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: "rgba(255,255,255,0.82)" }}>
                    REVENUE NEEDED
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 118, fontWeight: 700, color: "#FFFFFF" }}>
                    53.6%
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: "rgba(255,255,255,0.82)" }}>
                    CAPEX SPENT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 118, fontWeight: 700, color: "#FFFFFF" }}>
                    $6B vs $91B
                  </div>
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 4: page70_hook (835f) ==================== */}
      <Sequence from={B4.startFrame + S4[0].start} durationInFrames={S4[0].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S4[0].dur} entry="punch-zoom" fromScale={1.0} toScale={1.06}>
            <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
              <div style={{ textAlign: "center", maxWidth: 1500 }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: 3.6,
                    color: NBE_COLORS.barGrey,
                  }}
                >
                  HERE IS WHAT ALMOST NOBODY READS
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.serif,
                    fontSize: 126,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    marginTop: 22,
                  }}
                >
                  <RedPenWrap
                    mode="strike"
                    startFrame={18}
                    durationFrames={12}
                    color={NBE_COLORS.red}
                    strokeWidth={12}
                    padX={20}
                    padY={6}
                  >
                    Page 1 Margins
                  </RedPenWrap>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.hand,
                    fontSize: 94,
                    fontWeight: 700,
                    color: NBE_COLORS.red,
                    marginTop: 26,
                    transform: "rotate(-2deg)",
                  }}
                >
                  Flip straight to Page 70.
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].start} durationInFrames={S4[1].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_05_office_ledger.mp4"
          mode="split"
          side="left"
          kicker="PAGE 70  ·  FOOTNOTES & CASH FLOW"
          markerNote="Follow the money loop..."
          brightness={1.12}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 76, right: 88, top: 210 }}>
              <div
                style={{
                  display: "inline-block",
                  backgroundColor: NBE_COLORS.ink,
                  color: "#FFFFFF",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: 2.2,
                  padding: "8px 18px",
                }}
              >
                NVDA FY2026 FORM 10-K
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 82,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 0.98,
                  marginTop: 28,
                }}
              >
                Commitments &amp; Cash Flows
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 22,
                  color: NBE_COLORS.muted,
                  lineHeight: 1.55,
                  marginTop: 28,
                }}
              >
                Four separate disclosures tie NVIDIA&apos;s balance sheet directly to AI customers &amp; partners.
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 56,
                  fontWeight: 700,
                  color: NBE_COLORS.red,
                  marginTop: 32,
                  transform: "rotate(-2deg)",
                }}
              >
                Line by audited line →
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].start} durationInFrames={S4[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S4[2].dur} entry="whip-right" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, top: 108, fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>
              DISCLOSURE #1  ·  BALANCE SHEET
            </div>
            <ThermalReceipt
              header="ECOSYSTEM LEDGER"
              subHeader="FY2026 FORM 10-K // PAGE 70 + BS"
              items={[
                { label: "PRIVATE AI EQUITY", price: "$22.25B", sublabel: "Non-marketable securities (6.6× YoY)" },
                { label: "CLOUD RENT-BACKS", price: "—", muted: true },
                { label: "INVEST. COMMITS", price: "—", muted: true },
                { label: "LEASE GUARANTEES", price: "—", muted: true },
              ]}
              highlightIndex={0}
              highlightStartFrame={10}
              circleIndex={0}
              circleStartFrame={16}
              printStartFrame={-4}
              framesPerLine={10}
              x={88}
              y={178}
              width={780}
              rotationDeg={-1.5}
            />
            <PhotoCutout
              src="media/ep02/gpu_chip_cutout.png"
              x={1080}
              y={168}
              width={600}
              startFrame={8}
              rotationDeg={3}
              stickerBorderPx={11}
            />
            <RedPenNote
              text={"6.6× jump from\n$3.39B in FY25!"}
              x={1080}
              y={676}
              startFrame={24}
              fontSize={64}
              rotationDeg={-2.5}
              color={NBE_COLORS.red}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].start} durationInFrames={S4[3].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_06_power_grid.mp4"
          mode="fullbleed"
          kicker="DISCLOSURE #2  ·  PAGE 70 FOOTNOTE"
          badgeText="$27.0B Cloud"
          badgeSub="Multi-year agreements renting servers from customers."
          brightness={1.08}
          contrast={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].start} durationInFrames={S4[4].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S4[4].dur} entry="drop-up" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, top: 108, fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>
              DISCLOSURE #3  ·  PENDING COMMITMENTS
            </div>
            <ThermalReceipt
              header="ECOSYSTEM LEDGER"
              subHeader="FY2026 FORM 10-K // RUNNING TAB"
              items={[
                { label: "PRIVATE AI EQUITY", price: "$22.25B", muted: true },
                { label: "CLOUD RENT-BACKS", price: "$27.00B", muted: true },
                { label: "INVEST. COMMITS", price: "$11.40B", sublabel: "Contingent; substantially thru FY27" },
                { label: "LEASE GUARANTEES", price: "—", muted: true },
              ]}
              highlightIndex={2}
              highlightStartFrame={10}
              circleIndex={2}
              circleStartFrame={16}
              printStartFrame={-90}
              framesPerLine={1}
              x={88}
              y={178}
              width={780}
              rotationDeg={-1.3}
            />
            <div style={{ position: "absolute", left: 980, right: 88, top: 248 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98 }}>
                $11.4B more pledged ahead.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 26, lineHeight: 1.5 }}>
                Plus $13.0B cash outflow in FY26 for the Groq, Inc. IP license arrangement (separate line).
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red, marginTop: 34, transform: "rotate(-2deg)" }}>
                Substantially due through FY2027.
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[5].start} durationInFrames={S4[5].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_02_microchip.mp4"
          mode="split"
          side="right"
          kicker="DISCLOSURE #4  ·  GUARANTEES"
          markerNote="Land, power & shell..."
          brightness={1.12}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 64, top: 210 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
                DATACENTER LEASE GUARANTEES
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 152, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 18 }}>
                <AnimatedNumberRoll from={0} to={3.5} startFrame={4} durationFrames={24} decimals={1} prefix="$" suffix="B" />
              </div>
              <div style={{ width: 520, height: 7, backgroundColor: NBE_COLORS.ink, marginTop: 26 }} />
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 26, color: NBE_COLORS.inkSoft, lineHeight: 1.45, marginTop: 28 }}>
                Backstopping early-stage datacenter partners&apos; land, power, and shell leases.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 58, fontWeight: 700, color: NBE_COLORS.red, marginTop: 34, transform: "rotate(-2deg)" }}>
                Now add all four up...
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[6].start} durationInFrames={S4[6].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S4[6].dur} entry="punch-zoom" fromScale={1.0} toScale={1.055}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 132, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 3, color: "rgba(255,255,255,0.88)" }}>
                DERIVED COMBINED ECOSYSTEM CAPITAL  ·  FY2026 10-K SUM
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 224, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 24 }}>
                <RedPenWrap mode="circle" startFrame={12} durationFrames={12} color="#FFFFFF" strokeWidth={8} padX={38} padY={8}>
                  $64.15B
                </RedPenWrap>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: 20,
                  marginTop: 58,
                  flexWrap: "wrap",
                }}
              >
                {[
                  "$22.25B Equity",
                  "+ $27.0B Cloud",
                  "+ $11.4B Commits",
                  "+ $3.5B Guarantees",
                ].map((chip) => (
                  <div
                    key={chip}
                    style={{
                      backgroundColor: NBE_COLORS.ink,
                      color: "#FFFFFF",
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 24,
                      fontWeight: 700,
                      padding: "14px 26px",
                    }}
                  >
                    {chip}
                  </div>
                ))}
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, letterSpacing: 1.5, color: "rgba(255,255,255,0.86)", marginTop: 40 }}>
                NOTE: &ldquo;Bank of NVIDIA&rdquo; / &ldquo;circular financing&rdquo; is analyst commentary — not a 10-K line item.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B4.startFrame + S4[7].start} durationInFrames={S4[7].dur}>
        <GraphPaperDesk drift={true} vignette={true}>
          <MultiAngleShotDirector durationFrames={S4[7].dur} entry="desk-settle" fromScale={0.98} toScale={1.06}>
            <PhotoCutout
              src="media/ep02/ep02_thumb_zine_cutout.png"
              x={1330}
              y={248}
              width={480}
              startFrame={8}
              rotationDeg={3}
              stickerBorderPx={9}
            />
            <div style={{ position: "absolute", left: 88, top: 248, maxWidth: 1140 }}>
              <div
                style={{
                  display: "inline-block",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 21,
                  fontWeight: 700,
                  letterSpacing: 5,
                  color: "#FFFFFF",
                  backgroundColor: NBE_COLORS.ink,
                  padding: "10px 24px",
                }}
              >
                EPISODE 02  ·  NVIDIA FY2026 AUDIT
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 96,
                  fontWeight: 800,
                  letterSpacing: -2.4,
                  color: NBE_COLORS.ink,
                  lineHeight: 0.98,
                  display: "flex",
                  alignItems: "baseline",
                  gap: 20,
                  marginTop: 32,
                  whiteSpace: "nowrap",
                }}
              >
                <span>Not</span>
                <RedPenWrap
                  mode="strike"
                  startFrame={20}
                  durationFrames={12}
                  color={NBE_COLORS.red}
                  strokeWidth={13}
                  padX={10}
                  padY={6}
                >
                  Boring
                </RedPenWrap>
                <span>Economics</span>
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 78,
                  fontWeight: 700,
                  color: NBE_COLORS.red,
                  marginTop: 22,
                  transform: "rotate(-2deg)",
                }}
              >
                Welcome to the forensic audit.
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
