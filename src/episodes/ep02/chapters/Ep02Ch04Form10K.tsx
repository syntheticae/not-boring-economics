import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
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
import { buildBeatSfx, evenSlices, getBeat, getEp02Chapter, wordCueLocal } from "./chapterHelpers";

// Exact sum of B-roll <Sequence> durations:
// b1(96+95) + b2(110+109+109) + b3(121+120) + b4(121) + b5(115+114+114) = 1224f (43.7% of 2801f)
export const brollDurationFrames = 1224;

const FULL_PNL_ROWS = [
  { label: "Total Revenue", value: "$215,938", numericValue: 215938, prefix: "$", pct: "100.0%" },
  { label: "Cost of Revenue", value: "($62,475)", pct: "28.9%", indent: true },
  { label: "Gross Profit", value: "$153,463", numericValue: 153463, prefix: "$", pct: "71.1%", isSubtotal: true },
  { label: "Research & Development", value: "($18,497)", pct: "8.6%", indent: true },
  { label: "SG&A Expenses*", value: "($4,579)", pct: "2.1%", indent: true },
  {
    label: "Operating Income",
    value: "$130,387",
    numericValue: 130387,
    prefix: "$",
    pct: "60.4%",
    isTotal: true,
    highlightRed: true,
  },
];

const DollarBreakdownBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const segments = [
    { label: "COGS", cents: "28.9¢", pct: 28.9, bg: "#3A3A3A", fg: "#FFFFFF" },
    { label: "R&D+SG&A", cents: "10.7¢", pct: 10.7, bg: "#6E6E6E", fg: "#FFFFFF" },
    { label: "TAX/OTHER", cents: "4.8¢", pct: 4.8, bg: "#9A9A94", fg: "#111111" },
    { label: "NET PROFIT", cents: "55.6¢", pct: 55.6, bg: NBE_COLORS.red, fg: "#FFFFFF" },
  ];

  const heroEnter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 135, mass: 0.8 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, padding: "98px 96px 88px 96px", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2.8, color: "#FFD43B" }}>
          FY2026 FORM 10-K · BOTTOM LINE ANATOMY
        </div>
        <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.02, marginTop: 14 }}>
          Out of every{" "}
          <RedPenWrap mode="underline" startFrame={8} durationFrames={14} color={NBE_COLORS.red} strokeWidth={5}>
            $1.00 collected
          </RedPenWrap>
        </div>
      </div>

      {/* Horizontal proportional strip */}
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ display: "flex", width: "100%", height: 148, border: "3px solid #FFFFFF", overflow: "hidden" }}>
          {segments.map((seg, i) => {
            const p = interpolate(frame, [6 + i * 7, 22 + i * 7], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            });
            return (
              <div
                key={seg.label}
                style={{
                  width: `${seg.pct * p}%`,
                  backgroundColor: seg.bg,
                  color: seg.fg,
                  borderRight: i < segments.length - 1 ? "2px solid #111111" : "none",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                }}
              >
                {seg.pct > 8 && (
                  <>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: seg.pct > 40 ? 44 : 26, fontWeight: 700 }}>
                      {seg.cents}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 1.6, marginTop: 4, opacity: 0.9 }}>
                      {seg.label}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: 17, color: "rgba(255,255,255,0.72)" }}>
          <span>28.9¢ COGS ($62.5B)</span>
          <span>10.7¢ R&amp;D + SG&amp;A ($23.1B)</span>
          <span>4.8¢ Tax &amp; Other ($10.3B)</span>
          <span style={{ color: "#FFD43B", fontWeight: 700 }}>55.6¢ Net Income ($120.1B)</span>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "baseline", gap: 28, transform: `translateY(${(1 - heroEnter) * 24}px)` }}>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 112, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.95 }}>
          55.6¢
        </div>
        <div style={{ fontFamily: NBE_FONTS.body, fontSize: 30, fontWeight: 600, color: "#FFFFFF" }}>
          pure net profit per revenue dollar · <span style={{ color: "rgba(255,255,255,0.68)", fontFamily: NBE_FONTS.mono, fontSize: 22 }}>$120,067M FY26 Net Income</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Ep02Ch04Form10K: React.FC = () => {
  const ch = getEp02Chapter("ch04");
  const b1 = getBeat(ch, "open_10k_pnl");
  const b2 = getBeat(ch, "top_line_216b");
  const b3 = getBeat(ch, "rd_only_8pct");
  const b4 = getBeat(ch, "op_margin_60pct");
  const b5 = getBeat(ch, "cash_buybacks");

  const s1 = evenSlices(b1.durationFrames, 4);
  const s2 = evenSlices(b2.durationFrames, 7);
  const s3 = evenSlices(b3.durationFrames, 4);
  const s4 = evenSlices(b4.durationFrames, 4);
  const s5 = evenSlices(b5.durationFrames, 6);

  // Two dramatic 16-18f silence dips right before punchline numbers: 60.4% and $62.56B
  const dipSixty = b4.startFrame + Math.max(22, wordCueLocal(ch, b4, "sixty", 117));
  const dipCashPile = b5.startFrame + Math.max(22, wordCueLocal(ch, b5, "sixty", 309));

  const sfxCues = buildBeatSfx(ch.beats, [
    { frame: b1.startFrame + s1[1].start + 14, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.36, durationFrames: 18 },
    { frame: b2.startFrame + s2[1].start + 2, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.42, durationFrames: 22 },
    { frame: b2.startFrame + s2[5].start + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.28, durationFrames: 36 },
    { frame: b3.startFrame + s3[1].start + 18, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.42, durationFrames: 18 },
    { frame: dipSixty + 2, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.46, durationFrames: 24 },
    { frame: b4.startFrame + s4[3].start + 24, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.3, durationFrames: 26 },
    { frame: dipCashPile + 2, src: "audio/sfx/sub_drop.wav", volume: 0.4, durationFrames: 28 },
    { frame: b5.startFrame + s5[5].start + 6, src: "audio/sfx/page-turn.wav", volume: 0.38, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={ch.voSrc}
        bgmSrc={ch.bgmSrc}
        totalFrames={ch.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.13}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: Math.max(0, dipSixty - 17), endFrame: dipSixty, fadeFrames: 4 },
          { startFrame: Math.max(0, dipCashPile - 17), endFrame: dipCashPile, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== B1: open_10k_pnl (382f) ==================== */}
      <Sequence from={b1.startFrame + s1[0].start} durationInFrames={s1[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_05_office_ledger.mp4"
          mode="fullbleed"
          startFrom={0}
          brightness={1.18}
          kicker="CHAPTER 04  ·  AUDITED RECEIPTS"
          badgeText="Under the Red Pen"
          badgeSub="Every figure verified in SEC Form 10-K"
        />
      </Sequence>

      <Sequence from={b1.startFrame + s1[1].start} durationInFrames={s1[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s1[1].dur} entry="drop-up">
            <AbsoluteFill style={{ padding: "96px 88px", justifyContent: "center", alignItems: "center" }}>
              <div
                style={{
                  width: 1320,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `14px solid ${NBE_COLORS.red}`,
                  padding: "56px 68px",
                  boxShadow: "0 28px 60px rgba(17,17,17,0.14)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>
                  SEC EDGAR FILING · ACCESSION 0001045810-26-000021
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 16, lineHeight: 1.02 }}>
                  NVIDIA Corporation{" "}
                  <RedPenWrap mode="underline" startFrame={14} durationFrames={14} strokeWidth={5}>
                    Form 10-K
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 22 }}>
                  Fiscal Year 2026 · Audited Consolidated Statements · USD in millions
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b1.startFrame + s1[2].start} durationInFrames={s1[2].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_09_building.mp4"
          mode="split"
          side="right"
          startFrom={15}
          brightness={1.06}
          kicker="FISCAL YEAR 2026"
          markerNote="Audited books"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 68, top: 240 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                REPORTING PERIOD
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 68, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.04, marginTop: 14 }}>
                Year ended Jan 25, 2026
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 22 }}>
                Comparative base: FY25 &amp; FY24
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b1.startFrame + s1[3].start} durationInFrames={s1[3].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, padding: "96px 88px", justifyContent: "center", alignItems: "center" }}>
          <MultiAngleShotDirector durationFrames={s1[3].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 120px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3.4, color: "#FFD43B" }}>
                  FILED WITH THE SEC · FEBRUARY 25, 2026
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 98, fontWeight: 800, color: "#FFFFFF", marginTop: 22, lineHeight: 1.0 }}>
                  Line by line.{" "}
                  <RedPenWrap mode="highlighter" startFrame={10} durationFrames={14} color={NBE_COLORS.red} padX={18} padY={6}>
                    No spin.
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: "rgba(255,255,255,0.68)", marginTop: 24 }}>
                  nvda-20260125.htm · Primary Filing Forensics
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== B2: top_line_216b (766f) ==================== */}
      <Sequence from={b2.startFrame + s2[0].start} durationInFrames={s2[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_04_cash.mp4"
          mode="split"
          side="left"
          startFrom={0}
          brightness={1.08}
          kicker="LINE ONE · REVENUE"
          markerNote="Top line"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 74, right: 88, top: 230 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                FY2026 TOTAL REVENUE
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 126, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 14 }}>
                <AnimatedNumberRoll from={0} to={215.94} startFrame={6} durationFrames={28} decimals={2} prefix="$" suffix="B" />
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 23, color: NBE_COLORS.muted, marginTop: 18 }}>
                $215,938M exact · 10-K Line One
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b2.startFrame + s2[1].start} durationInFrames={s2[1].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={s2[1].dur} entry="whip-left">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 100px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 3.4, color: "#FFD43B" }}>
                  YEAR-OVER-YEAR REVENUE SURGE
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 228, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.92, marginTop: 14 }}>
                  <RedPenWrap mode="underline" startFrame={12} durationFrames={14} color="#FFD43B" strokeWidth={7}>
                    +65.5%
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 26, fontWeight: 700, color: "#FFFFFF", marginTop: 28 }}>
                  FY2025: $130.50B  →  FY2026: $215.94B
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={b2.startFrame + s2[2].start} durationInFrames={s2[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[2].dur} entry="drop-up">
            <MarkerChart
              title="Three-Year Revenue Explosion"
              subtitle="Audited Form 10-K Total Revenue ($ Billions)"
              x={140}
              y={128}
              width={1140}
              height={800}
              maxValue={255}
              seed={42}
              data={[
                { label: "FY2024", value: 60.92, displayValue: "$60.9B" },
                { label: "FY2025", value: 130.5, displayValue: "$130.5B" },
                { label: "FY2026", value: 215.94, displayValue: "$215.9B", isRed: true },
              ]}
            />
            <RedPenNote
              text={"More than\n3.5× FY24\nin 2 years!"}
              x={1330}
              y={300}
              startFrame={20}
              fontSize={80}
              rotationDeg={-3}
              maxWidth={480}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b2.startFrame + s2[3].start} durationInFrames={s2[3].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_10_wafer_tech.mp4"
          mode="split"
          side="right"
          startFrom={10}
          brightness={1.24}
          kicker="COST OF REVENUE"
          markerNote="Only 28.9% of sales"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 64, top: 230 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                LESS: COST OF REVENUE
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 118, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 14 }}>
                <AnimatedNumberRoll from={0} to={62.48} startFrame={6} durationFrames={26} decimals={2} prefix="-$" suffix="B" />
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 18 }}>
                $62,475M exact · FY25 was $32,639M
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b2.startFrame + s2[4].start} durationInFrames={s2[4].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_02_microchip.mp4"
          mode="fullbleed"
          startFrom={12}
          brightness={1.18}
          kicker="INSIDE COST OF REVENUE"
          badgeText="Wafer · Package · Memory"
          badgeSub="Plus testing, shipping & inventory provisions"
        />
      </Sequence>

      <Sequence from={b2.startFrame + s2[5].start} durationInFrames={s2[5].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[5].dur} entry="whip-right">
            <ThermalReceipt
              header="COST OF REVENUE"
              subHeader="FY2026 10-K AUDIT // USD MILLIONS"
              x={160}
              y={128}
              width={680}
              rotationDeg={-1.8}
              framesPerLine={10}
              circleIndex={3}
              circleStartFrame={34}
              items={[
                { label: "Wafer Fab & Packaging", price: "INCLUDED", sublabel: "Foundry + CoWoS" },
                { label: "Memory & Board Test", price: "INCLUDED", sublabel: "HBM + QA" },
                { label: "Logistics & Shipping", price: "INCLUDED", sublabel: "Global fulfillment" },
                { label: "Inventory Provisions", price: "$4,000M", sublabel: "FY25 was $1,600M" },
              ]}
              footer="TOTAL COGS: $62,475M (28.9% OF REV)"
            />
            <PhotoCutout
              src="media/ep02/gpu_chip_cutout.png"
              x={1010}
              y={230}
              width={640}
              startFrame={8}
              rotationDeg={3.5}
              stickerBorderPx={10}
            />
            <RedPenNote
              text={"$4.0B write-downs\nstill inside 28.9%!"}
              x={1060}
              y={690}
              startFrame={36}
              fontSize={58}
              rotationDeg={-2.5}
              maxWidth={680}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b2.startFrame + s2[6].start} durationInFrames={s2[6].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={s2[6].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 100px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 3.2, color: "#FFD43B" }}>
                  GROSS PROFIT · FY2026
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 164, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 14 }}>
                  <AnimatedNumberRoll from={0} to={153.46} startFrame={4} durationFrames={26} decimals={2} prefix="$" suffix="B" />
                </div>
                <div style={{ marginTop: 28 }}>
                  <RedPenWrap mode="highlighter" startFrame={16} durationFrames={12} color={NBE_COLORS.red} padX={22} padY={8}>
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 32, fontWeight: 700, color: "#FFFFFF", letterSpacing: 1.8 }}>
                      71.1% GROSS MARGIN
                    </span>
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, color: "rgba(255,255,255,0.68)", marginTop: 24 }}>
                  $153,463M exact · FY2025 gross margin was 75.0%
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== B3: rd_only_8pct (482f) ==================== */}
      <Sequence from={b3.startFrame + s3[0].start} durationInFrames={s3[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_11_cpu_socket.mp4"
          mode="split"
          side="left"
          startFrom={0}
          brightness={1.18}
          kicker="OPERATING EXPENSES"
          markerNote="R&D engine"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 74, right: 88, top: 225 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                RESEARCH &amp; DEVELOPMENT
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 120, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 14 }}>
                <AnimatedNumberRoll from={0} to={18.5} startFrame={6} durationFrames={26} decimals={2} prefix="$" suffix="B" />
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 18 }}>
                $18,497M exact · ~31,000 R&amp;D staff
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b3.startFrame + s3[1].start} durationInFrames={s3[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[1].dur} entry="drop-up">
            <MarkerChart
              title="R&D Share of Total Revenue"
              subtitle="Audited Form 10-K Comparison (% of Revenue)"
              x={140}
              y={132}
              width={920}
              height={780}
              maxValue={29}
              seed={77}
              data={[
                { label: "AMD (FY25)", value: 23.4, displayValue: "23.4%" },
                { label: "NVIDIA (FY26)", value: 8.6, displayValue: "8.6%", isRed: true },
              ]}
            />
            <div style={{ position: "absolute", left: 1140, right: 88, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.muted }}>
                $18.50B ÷ $215.94B
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 142, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 0.98, marginTop: 18 }}>
                <RedPenWrap mode="circle" startFrame={16} durationFrames={14} strokeWidth={6} padX={24} padY={12}>
                  8.6%
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 54, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 32, lineHeight: 1.0 }}>
                FY25 was 9.9%.<br />Scale shrinks the ratio.
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b3.startFrame + s3[2].start} durationInFrames={s3[2].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_08_office_desk.mp4"
          mode="split"
          side="right"
          startFrom={15}
          brightness={1.08}
          kicker="SG&A & OVERHEAD"
          markerNote="Lean footprint"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 64, top: 230 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                SALES, GENERAL &amp; ADMIN*
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 120, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 14 }}>
                ~$4.6B
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 18 }}>
                $4,579M derived · just 2.1% of revenue
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b3.startFrame + s3[3].start} durationInFrames={s3[3].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, padding: "110px 104px", justifyContent: "center" }}>
          <MultiAngleShotDirector durationFrames={s3[3].dur} entry="whip-left">
            <AbsoluteFill style={{ justifyContent: "center", padding: "96px 104px" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 3, color: "#FFD43B" }}>
                GROSS PROFIT → OPERATING INCOME
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: "#FFFFFF", marginTop: 14 }}>
                Almost nothing leaks in between.
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr auto 1fr", gap: 22, alignItems: "center", marginTop: 54 }}>
                <div style={{ backgroundColor: "#1E1E1E", border: "2px solid rgba(255,255,255,0.28)", padding: "32px 28px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, color: "rgba(255,255,255,0.68)" }}>GROSS PROFIT</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 8 }}>$153.5B</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: "#FFD43B", marginTop: 6 }}>71.1% of rev</div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 54, fontWeight: 700, color: NBE_COLORS.red }}>−</div>
                <div style={{ backgroundColor: "#1E1E1E", border: "2px solid rgba(255,255,255,0.28)", padding: "32px 28px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, color: "rgba(255,255,255,0.68)" }}>TOTAL OPEX</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 8 }}>$23.1B</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: "rgba(255,255,255,0.68)", marginTop: 6 }}>10.7% of rev</div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 54, fontWeight: 700, color: "#FFD43B" }}>=</div>
                <div style={{ backgroundColor: NBE_COLORS.red, border: "2px solid #FFFFFF", padding: "32px 28px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, color: "#FFD43B" }}>OPERATING INCOME</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 8 }}>$130.4B</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: "#FFFFFF", marginTop: 6 }}>60.4% of rev</div>
                </div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, color: "rgba(255,255,255,0.52)", marginTop: 28 }}>
                *R&amp;D ($18,497M) + SG&amp;A &amp; other opex ($4,579M derived) = $23,076M. FY2026 Form 10-K.
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== B4: op_margin_60pct (486f) ==================== */}
      <Sequence from={b4.startFrame + s4[0].start} durationInFrames={s4[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s4[0].dur} entry="drop-up">
            <PnLStatement
              filingTag="NVIDIA CORP. · FORM 10-K (FY2026)"
              title="Audited Income Statement"
              period="FY Ended Jan 25, 2026"
              x={180}
              y={128}
              width={1160}
              framesPerRow={8}
              activeRowIndex={5}
              circleRowIndex={5}
              circleStartFrame={64}
              animateValues={false}
              rotationDeg={-0.6}
              footnote="*SG&A reconciles Gross Profit ($153,463M) minus R&D ($18,497M) minus Operating Income ($130,387M)."
              rows={FULL_PNL_ROWS}
            />
            <RedPenNote
              text={"$130.39B\noperating\nprofit!"}
              x={1400}
              y={470}
              startFrame={68}
              fontSize={68}
              rotationDeg={-3}
              maxWidth={430}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b4.startFrame + s4[1].start} durationInFrames={s4[1].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={s4[1].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 100px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.6, color: "#FFD43B" }}>
                  AUDITED OPERATING MARGIN
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 248, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.9, marginTop: 10 }}>
                  <RedPenWrap mode="underline" startFrame={8} durationFrames={14} color="#FFD43B" strokeWidth={8}>
                    60.4%
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 40, fontWeight: 700, color: "#FFFFFF", marginTop: 28 }}>
                  60.4¢ kept before taxes on every dollar sold
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: "rgba(255,255,255,0.85)", marginTop: 14 }}>
                  FY2025 operating margin was 62.4% ($81,453M)
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={b4.startFrame + s4[2].start} durationInFrames={s4[2].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_03_circuit.mp4"
          mode="fullbleed"
          startFrom={15}
          brightness={1.1}
          kicker="BOTTOM LINE · NET INCOME"
          badgeText="$120.07B Net"
          badgeSub="After taxes & other income (FY25: $72.88B)"
        />
      </Sequence>

      <Sequence from={b4.startFrame + s4[3].start} durationInFrames={s4[3].dur}>
        <DollarBreakdownBar />
      </Sequence>

      {/* ==================== B5: cash_buybacks (685f) ==================== */}
      <Sequence from={b5.startFrame + s5[0].start} durationInFrames={s5[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_04_cash.mp4"
          mode="fullbleed"
          startFrom={45}
          brightness={1.08}
          kicker="CASH FLOW STATEMENT · FY2026"
          badgeText="$102.72B Cash Flow"
          badgeSub="Operating cash flow (FY25: $64.09B)"
        />
      </Sequence>

      <Sequence from={b5.startFrame + s5[1].start} durationInFrames={s5[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[1].dur} entry="drop-up">
            <ThermalReceipt
              header="CASH FLOW AUDIT"
              subHeader="FY2026 // USD MILLIONS"
              x={210}
              y={140}
              width={720}
              rotationDeg={-1.4}
              framesPerLine={10}
              circleIndex={2}
              circleStartFrame={36}
              items={[
                { label: "Operating Cash Flow", price: "+$102,718M", sublabel: "FY25: $64,089M" },
                { label: "PP&E & Intangibles CapEx", price: "-$6,042M", sublabel: "Only 2.8% of revenue" },
                { label: "Share Repurchases", price: "-$40,086M", sublabel: "FY25: $33,706M" },
              ]}
              footer="SOURCE: FY2026 FORM 10-K CASH FLOW STMT"
            />
            <RedPenNote
              text={"$40.09B bought back\n& the pile STILL grew!"}
              x={1050}
              y={350}
              startFrame={42}
              fontSize={72}
              rotationDeg={-2.8}
              maxWidth={720}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b5.startFrame + s5[2].start} durationInFrames={s5[2].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={s5[2].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 100px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 3.2, color: "#FFD43B" }}>
                  ENDING LIQUIDITY · JAN 25, 2026
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 218, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.92, marginTop: 14 }}>
                  <AnimatedNumberRoll from={0} to={62.56} startFrame={4} durationFrames={22} decimals={2} prefix="$" suffix="B" />
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                  $10.61B Cash &amp; Equivalents  +  $51.95B Marketable Securities
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={b5.startFrame + s5[3].start} durationInFrames={s5[3].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_12_skyscrapers.mp4"
          mode="split"
          side="left"
          startFrom={15}
          brightness={1.16}
          kicker="BALANCE SHEET"
          markerNote="Fortress ratio"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <MarkerChart
              title="Cash vs. Total Debt ($B)"
              subtitle="Jan 25, 2026 · Form 10-K"
              x={64}
              y={140}
              width={810}
              height={760}
              maxValue={75}
              seed={91}
              data={[
                { label: "Cash + Sec.", value: 62.56, displayValue: "$62.56B", isRed: true },
                { label: "Total Debt*", value: 8.47, displayValue: "$8.47B" },
              ]}
            />
            <div style={{ position: "absolute", left: 88, bottom: 72, fontFamily: NBE_FONTS.mono, fontSize: 16, color: NBE_COLORS.muted }}>
              *$999M short-term + $7,469M long-term debt
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b5.startFrame + s5[4].start} durationInFrames={s5[4].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_07_gpu_gtx.mp4"
          mode="split"
          side="right"
          startFrom={20}
          brightness={1.36}
          contrast={1.14}
          kicker="NET CASH FORTRESS"
          markerNote="Looks invincible..."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 64, top: 225 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                DERIVED NET CASH
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 118, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 14 }}>
                +$54.09B
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, color: NBE_COLORS.muted, marginTop: 18 }}>
                $62.56B liquidity − $8.47B debt
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 54, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28 }}>
                On paper, invincible.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b5.startFrame + s5[5].start} durationInFrames={s5[5].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={s5[5].dur} entry="whip-right">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 120px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 4, color: "rgba(255,255,255,0.68)" }}>
                  NOW FLIP TO THE FOOTNOTES
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 228, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.92, marginTop: 16 }}>
                  <RedPenWrap mode="underline" startFrame={12} durationFrames={14} color={NBE_COLORS.red} strokeWidth={8}>
                    PAGE 70
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: "#FFD43B", marginTop: 28 }}>
                  Where the real web hides →
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
