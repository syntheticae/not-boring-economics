import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CircularBankDiorama } from "../../../components/nbe/CircularBankDiorama";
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
// b1(119+118+118) + b2(121+121+120+120) + b3(116+115+115) + b4(116+115) + b5(112) = 1526f (44.9% of 3400f)
export const brollDurationFrames = 1526;

const EQUITY_SNAPSHOT_ROWS = [
  { label: "Non-Marketable Equity (Carrying)", value: "$22,251", numericValue: 22251, prefix: "$", pct: "6.6× YoY", highlightRed: true },
  { label: "Cash Purchases of Private Stakes", value: "$17,502", numericValue: 17502, prefix: "$", pct: "11.8× YoY", indent: true },
  { label: "Groq, Inc. IP License (Cash)*", value: "$13,000", numericValue: 13000, prefix: "$", pct: "SEPARATE", indent: true },
  { label: "Pending Investment Commitments", value: "$11,400", numericValue: 11400, prefix: "$", pct: "FY27*", isSubtotal: true },
];

const EcosystemSumStack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { label: "NON-MARKETABLE EQUITY", sub: "Balance sheet carrying value", amt: "$22.25B" },
    { label: "INVESTMENT COMMITMENTS", sub: "Pending, mostly thru FY27", amt: "$11.40B" },
    { label: "CLOUD SERVICE AGREEMENTS", sub: "Multi-year Page 70 CSAs", amt: "$27.00B" },
    { label: "LAND, POWER & SHELL GUAR.", sub: "Early-stage datacenter partners", amt: "$3.50B" },
  ];

  const sumEnter = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.8 },
  });

  return (
    <GraphPaperDesk>
      <AbsoluteFill style={{ padding: "96px 96px 86px 96px", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>
            DERIVED SUM · FY2026 FORM 10-K DISCLOSURES
          </div>
          <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 10 }}>
            Four audited lines stacked together
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
          {items.map((it, i) => {
            const p = interpolate(frame, [i * 7, i * 7 + 12], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            });
            return (
              <div
                key={it.label}
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  borderLeft: `10px solid ${NBE_COLORS.red}`,
                  padding: "24px 30px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  opacity: p,
                  transform: `translateY(${(1 - p) * 20}px)`,
                  boxShadow: "0 14px 30px rgba(17,17,17,0.09)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, letterSpacing: 1.5, color: NBE_COLORS.ink }}>
                    {it.label}
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, color: NBE_COLORS.muted, marginTop: 4 }}>
                    {it.sub}
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 42, fontWeight: 700, color: NBE_COLORS.red }}>
                  {it.amt}
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: NBE_COLORS.ink,
            color: "#FFFFFF",
            padding: "26px 40px",
            transform: `scale(${0.96 + 0.04 * sumEnter})`,
            opacity: Math.min(1, sumEnter * 1.4),
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>
            COMBINED ECOSYSTEM CAPITAL (EXCL. $13B GROQ IP)
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 72, fontWeight: 700, color: "#FFD43B", lineHeight: 0.95 }}>
            <RedPenWrap mode="underline" startFrame={42} durationFrames={12} color={NBE_COLORS.red} strokeWidth={5}>
              = $64.15B
            </RedPenWrap>
          </div>
        </div>
      </AbsoluteFill>
    </GraphPaperDesk>
  );
};

export const Ep02Ch05BankLoop: React.FC = () => {
  const ch = getEp02Chapter("ch05");
  const b1 = getBeat(ch, "page70_open");
  const b2 = getBeat(ch, "equity_22b_surge");
  const b3 = getBeat(ch, "cloud_rentback_27b");
  const b4 = getBeat(ch, "shell_guarantees_35b");
  const b5 = getBeat(ch, "diorama_circular_loop");

  const s1 = evenSlices(b1.durationFrames, 7);
  const s2 = evenSlices(b2.durationFrames, 9);
  const s3 = evenSlices(b3.durationFrames, 6);
  const s4 = evenSlices(b4.durationFrames, 3);
  const s5 = evenSlices(b5.durationFrames, 4);

  // Two dramatic 16-18f silence dips right before punchline numbers: $64.15B and 60% loop margin
  const dip64B = b1.startFrame + Math.max(24, wordCueLocal(ch, b1, "sixty", 655));
  const dipLoopMargin = b5.startFrame + Math.max(24, wordCueLocal(ch, b5, "sixty", 371));

  const sfxCues = buildBeatSfx(ch.beats, [
    { frame: b1.startFrame + s1[2].start + 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.36, durationFrames: 18 },
    { frame: dip64B + 2, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.46, durationFrames: 24 },
    { frame: b2.startFrame + s2[1].start + 2, src: "audio/sfx/sub_drop.wav", volume: 0.38, durationFrames: 26 },
    { frame: b2.startFrame + s2[4].start + 6, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.4, durationFrames: 22 },
    { frame: b2.startFrame + s2[6].start + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.28, durationFrames: 34 },
    { frame: b3.startFrame + s3[1].start + 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.36, durationFrames: 16 },
    { frame: b4.startFrame + s4[1].start + 6, src: "audio/sfx/metal_clank.wav", volume: 0.28, durationFrames: 20 },
    { frame: b5.startFrame + s5[0].start + 6, src: "audio/sfx/cinema_riser.wav", volume: 0.24, durationFrames: 54 },
    { frame: dipLoopMargin + 2, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.46, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={ch.voSrc}
        bgmSrc={ch.bgmSrc}
        totalFrames={ch.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.13}
        bgmOutroVol={0.21}
        silenceDips={[
          { startFrame: Math.max(0, dip64B - 18), endFrame: dip64B, fadeFrames: 4 },
          { startFrame: Math.max(0, dipLoopMargin - 16), endFrame: dipLoopMargin, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== B1: page70_open (827f) ==================== */}
      <Sequence from={b1.startFrame + s1[0].start} durationInFrames={s1[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_06_power_grid.mp4"
          mode="fullbleed"
          startFrom={0}
          brightness={1.08}
          kicker="CHAPTER 05  ·  PAGE 70 FOOTNOTES"
          badgeText="Customers Borrow Billions"
          badgeSub="Just to build capacity for NVIDIA chips"
        />
      </Sequence>

      <Sequence from={b1.startFrame + s1[1].start} durationInFrames={s1[1].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_01_datacenter.mp4"
          mode="split"
          side="right"
          startFrom={0}
          brightness={1.28}
          kicker="THE BUILD-OUT"
          markerNote="Power + Shells + Racks"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 64, top: 205 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                WHAT BUYERS MUST BUILD
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: 28 }}>
                {["01 · Power Plants", "02 · Concrete Shells", "03 · Liquid-Cooled Racks"].map((line) => (
                  <div
                    key={line}
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `2.5px solid ${NBE_COLORS.ink}`,
                      borderLeft: `9px solid ${NBE_COLORS.red}`,
                      padding: "20px 26px",
                      fontFamily: NBE_FONTS.serif,
                      fontSize: 40,
                      fontWeight: 700,
                      color: NBE_COLORS.ink,
                    }}
                  >
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b1.startFrame + s1[2].start} durationInFrames={s1[2].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={s1[2].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 100px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 3.2, color: "#FFD43B" }}>
                  MARKET COMMENTARY NICKNAME
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 108, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.0, marginTop: 18 }}>
                  &ldquo;The{" "}
                  <RedPenWrap mode="circle" startFrame={16} durationFrames={14} color={NBE_COLORS.red} strokeWidth={6} padX={22} padY={10}>
                    Bank of NVIDIA
                  </RedPenWrap>
                  &rdquo;
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, color: "rgba(255,255,255,0.68)", marginTop: 34 }}>
                  Analysts&apos; shorthand — NOT an accounting line in Form 10-K
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={b1.startFrame + s1[3].start} durationInFrames={s1[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s1[3].dur} entry="whip-left">
            <AbsoluteFill style={{ padding: "96px 96px", justifyContent: "center" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.muted}`, padding: "46px 46px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.muted }}>
                    ANALYST FRAMING
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 52, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 14, lineHeight: 1.08 }}>
                    <RedPenWrap mode="strike" startFrame={14} durationFrames={12} color={NBE_COLORS.red} strokeWidth={5}>
                      &ldquo;Bank of NVIDIA&rdquo;
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, color: NBE_COLORS.muted, marginTop: 20, lineHeight: 1.38 }}>
                    &ldquo;Circular financing&rdquo; is commentary used by market observers — never printed as a GAAP line item.
                  </div>
                </div>

                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "46px 46px", boxShadow: "0 22px 48px rgba(17,17,17,0.12)" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
                    AUDITED 10-K FACT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 52, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 14, lineHeight: 1.08 }}>
                    Verbatim Dollar Lines
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, color: NBE_COLORS.inkSoft, marginTop: 20, lineHeight: 1.38 }}>
                    Equity carrying values, cloud contracts, investment commitments &amp; lease guarantees audited inside FY2026 Form 10-K.
                  </div>
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b1.startFrame + s1[4].start} durationInFrames={s1[4].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_05_office_ledger.mp4"
          mode="split"
          side="left"
          startFrom={40}
          brightness={1.18}
          kicker="STRICTLY PRIMARY SOURCE"
          markerNote="Page 70 audit"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 74, right: 88, top: 235 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                WHAT IS PRINTED
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 68, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05, marginTop: 14 }}>
                Four audited lines add up to one web.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: NBE_COLORS.muted, marginTop: 22 }}>
                Balance Sheet + Cash Flow + Page 70 Footnotes
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b1.startFrame + s1[5].start} durationInFrames={s1[5].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={s1[5].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 100px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 3.4, color: "#FFD43B" }}>
                  DERIVED ECOSYSTEM CAPITAL WEB
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 236, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.9, marginTop: 12 }}>
                  <AnimatedNumberRoll from={0} to={64.15} startFrame={4} durationFrames={24} decimals={2} prefix="$" suffix="B" />
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 32, fontWeight: 600, color: "#FFFFFF", marginTop: 26 }}>
                  Equity stakes + pending commitments + cloud contracts + shell guarantees
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={b1.startFrame + s1[6].start} durationInFrames={s1[6].dur}>
        <EcosystemSumStack />
      </Sequence>

      {/* ==================== B2: equity_22b_surge (1085f) ==================== */}
      <Sequence from={b2.startFrame + s2[0].start} durationInFrames={s2[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_12_skyscrapers.mp4"
          mode="split"
          side="left"
          startFrom={18}
          brightness={1.16}
          kicker="BALANCE SHEET · FY2026"
          markerNote="Private AI stakes"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 74, right: 88, top: 225 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.5, color: NBE_COLORS.red }}>
                NON-MARKETABLE EQUITY
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05, marginTop: 14 }}>
                Private companies with no public stock price.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, color: NBE_COLORS.muted, marginTop: 22 }}>
                Audited balance sheet carrying value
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
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.4, color: "#FFD43B" }}>
                  BALANCE SHEET JUMP IN ONE YEAR
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 256, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.9, marginTop: 10 }}>
                  <RedPenWrap mode="underline" startFrame={10} durationFrames={14} color="#FFD43B" strokeWidth={8}>
                    6.6×
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 40, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                  FY2025 $3.39B  →  FY2026 $22.25B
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
              title="Non-Marketable Equity Stakes ($B)"
              subtitle="Balance Sheet Carrying Value · FY25 vs FY26"
              x={150}
              y={132}
              width={980}
              height={790}
              maxValue={27}
              seed={55}
              data={[
                { label: "FY2025", value: 3.39, displayValue: "$3.39B" },
                { label: "FY2026", value: 22.25, displayValue: "$22.25B", isRed: true },
              ]}
            />
            <RedPenNote
              text={"$22,251M!\nUp 6.6× in\n12 months."}
              x={1240}
              y={310}
              startFrame={20}
              fontSize={78}
              rotationDeg={-3}
              maxWidth={540}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b2.startFrame + s2[3].start} durationInFrames={s2[3].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_04_cash.mp4"
          mode="split"
          side="right"
          startFrom={25}
          brightness={1.08}
          kicker="CASH FLOW STATEMENT"
          markerNote="Cash out the door"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 64, top: 225 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.5, color: NBE_COLORS.red }}>
                INVESTING CASH OUTFLOW
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05, marginTop: 14 }}>
                Cash purchases of private equity stakes.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, color: NBE_COLORS.muted, marginTop: 22 }}>
                Not paper revaluations — actual cash wired.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b2.startFrame + s2[4].start} durationInFrames={s2[4].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={s2[4].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 100px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 3.4, color: "#FFD43B" }}>
                  CASH PURCHASES SURGED
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 238, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.9, marginTop: 10 }}>
                  <RedPenWrap mode="circle" startFrame={12} durationFrames={14} color={NBE_COLORS.red} strokeWidth={7} padX={28} padY={10}>
                    11.8×
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 26, fontWeight: 700, color: "#FFFFFF", marginTop: 34 }}>
                  FY2025: $1.49B ($1,486M)  →  FY2026: $17.50B ($17,502M)
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={b2.startFrame + s2[5].start} durationInFrames={s2[5].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_09_building.mp4"
          mode="fullbleed"
          startFrom={35}
          brightness={1.08}
          kicker="FY2026 CASH FLOW LINE"
          badgeText="$17.50B Wired Out"
          badgeSub="Plus separate deals right beside it"
        />
      </Sequence>

      <Sequence from={b2.startFrame + s2[6].start} durationInFrames={s2[6].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[6].dur} entry="whip-right">
            <ThermalReceipt
              header="GROQ, INC. DEAL"
              subHeader="FY2026 CASH FLOW // SEPARATE OUTFLOW"
              x={150}
              y={140}
              width={710}
              rotationDeg={-1.8}
              framesPerLine={11}
              circleIndex={0}
              circleStartFrame={24}
              items={[
                { label: "IP License Arrangement", price: "$13,000M", sublabel: "Cash outflow to Groq, Inc." },
                { label: "Accounting Treatment", price: "SEPARATE", sublabel: "Outside $64.15B sum" },
              ]}
              footer="SOURCE: FY2026 FORM 10-K CASH FLOW STMT"
            />
            <PhotoCutout
              src="media/ep02/gpu_chip_cutout.png"
              x={1040}
              y={220}
              width={620}
              startFrame={8}
              rotationDeg={4}
              stickerBorderPx={10}
            />
            <RedPenNote
              text={"Another $13B cash\nfor IP licensing!"}
              x={1070}
              y={675}
              startFrame={32}
              fontSize={62}
              rotationDeg={-2.5}
              maxWidth={680}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b2.startFrame + s2[7].start} durationInFrames={s2[7].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_08_office_desk.mp4"
          mode="split"
          side="left"
          startFrom={20}
          brightness={1.08}
          kicker="PENDING COMMITMENTS"
          markerNote="Thru FY2027"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 74, right: 88, top: 225 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.5, color: NBE_COLORS.red }}>
                INVESTMENT COMMITMENTS
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 126, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 14 }}>
                <AnimatedNumberRoll from={0} to={11.4} startFrame={6} durationFrames={24} decimals={1} prefix="$" suffix="B" />
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, color: NBE_COLORS.muted, marginTop: 18 }}>
                Subject to contingencies · substantially thru FY2027
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b2.startFrame + s2[8].start} durationInFrames={s2[8].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[8].dur} entry="drop-up">
            <PnLStatement
              filingTag="FY2026 FORM 10-K · EQUITY & IP LEDGER"
              title="Private Capital Snapshot"
              period="As of Jan 25, 2026"
              x={180}
              y={148}
              width={1180}
              framesPerRow={9}
              activeRowIndex={0}
              circleRowIndex={0}
              circleStartFrame={42}
              animateValues={false}
              rotationDeg={-0.5}
              footnote="*Groq IP ($13B) is a separate cash outflow; FY27 reflects expected timing for pending commitments."
              rows={EQUITY_SNAPSHOT_ROWS}
            />
            <RedPenNote
              text={"$17.5B spent\n+$11.4B queued!"}
              x={1420}
              y={390}
              startFrame={46}
              fontSize={64}
              rotationDeg={-3}
              maxWidth={430}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== B3: cloud_rentback_27b (691f) ==================== */}
      <Sequence from={b3.startFrame + s3[0].start} durationInFrames={s3[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_01_datacenter.mp4"
          mode="fullbleed"
          startFrom={25}
          brightness={1.28}
          kicker="PAGE 70 · CLOUD AGREEMENTS"
          badgeText="$27.0B Cloud CSAs"
          badgeSub="Multi-year cloud service agreements"
        />
      </Sequence>

      <Sequence from={b3.startFrame + s3[1].start} durationInFrames={s3[1].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={s3[1].dur} entry="whip-left">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 100px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 3.4, color: "#FFD43B" }}>
                  MULTI-YEAR COMMITMENT SCHEDULE
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 236, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.9, marginTop: 12 }}>
                  <RedPenWrap mode="underline" startFrame={10} durationFrames={14} color="#FFD43B" strokeWidth={8}>
                    $27.0B
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 25, fontWeight: 700, color: "#FFFFFF", marginTop: 28 }}>
                  $7B due FY27  ·  $6B due FY28  ·  Front-loaded schedule
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={b3.startFrame + s3[2].start} durationInFrames={s3[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[2].dur} entry="drop-up">
            <MarkerChart
              title="Cloud Service Agreement Schedule ($B)"
              subtitle="Audited Form 10-K Page 70 Footnote · Total $27.0B"
              x={130}
              y={132}
              width={1220}
              height={790}
              maxValue={8.5}
              seed={63}
              data={[
                { label: "FY27", value: 7, displayValue: "$7B", isRed: true },
                { label: "FY28", value: 6, displayValue: "$6B" },
                { label: "FY29", value: 5, displayValue: "$5B" },
                { label: "FY30", value: 5, displayValue: "$5B" },
                { label: "FY31", value: 2, displayValue: "$2B" },
                { label: "FY32+", value: 2, displayValue: "$2B" },
              ]}
            />
            <RedPenNote
              text={"7+6+5+5+2+2\n= $27.0B\nlocked in!"}
              x={1400}
              y={310}
              startFrame={24}
              fontSize={66}
              rotationDeg={-3}
              maxWidth={430}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b3.startFrame + s3[3].start} durationInFrames={s3[3].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, justifyContent: "center", padding: "96px 120px" }}>
          <MultiAngleShotDirector durationFrames={s3[3].dur} entry="whip-right">
            <AbsoluteFill style={{ justifyContent: "center", padding: "96px 120px" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 3, color: "#FFD43B" }}>
                VERBATIM · FY2026 FORM 10-K FOOTNOTE
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 64,
                  fontWeight: 600,
                  fontStyle: "italic",
                  color: "#FFFFFF",
                  lineHeight: 1.24,
                  marginTop: 26,
                  borderLeft: `10px solid ${NBE_COLORS.red}`,
                  paddingLeft: 42,
                }}
              >
                &ldquo;We expect cloud service agreements to be used to support our{" "}
                <RedPenWrap mode="highlighter" startFrame={16} durationFrames={14} color={NBE_COLORS.red} padX={12} padY={4}>
                  research and development
                </RedPenWrap>{" "}
                efforts.&rdquo;
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: "rgba(255,255,255,0.68)", marginTop: 32 }}>
                NVIDIA Corp. FY2026 Form 10-K · Page 70 Commitments
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={b3.startFrame + s3[4].start} durationInFrames={s3[4].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_03_circuit.mp4"
          mode="split"
          side="right"
          startFrom={25}
          brightness={1.12}
          kicker="ECONOMIC LENS"
          markerNote="Renting compute back"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 64, top: 225 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.5, color: NBE_COLORS.red }}>
                THE PRACTICAL EFFECT
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05, marginTop: 14 }}>
                Locking in long-term compute rent paid to its own buyers.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, color: NBE_COLORS.muted, marginTop: 22 }}>
                Analyst interpretation of Page 70 CSAs
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b3.startFrame + s3[5].start} durationInFrames={s3[5].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_02_microchip.mp4"
          mode="fullbleed"
          startFrom={35}
          brightness={1.18}
          kicker="BOTH SIDES OF THE RACK"
          badgeText="Chips Out · Rent Back"
          badgeSub="Cloud customers building on NVIDIA GPUs"
        />
      </Sequence>

      {/* ==================== B4: shell_guarantees_35b (347f) ==================== */}
      <Sequence from={b4.startFrame + s4[0].start} durationInFrames={s4[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_06_power_grid.mp4"
          mode="split"
          side="left"
          startFrom={40}
          brightness={1.1}
          kicker="RISK FACTORS · BACKSTOP"
          markerNote="Power & shells"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 74, right: 88, top: 225 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.5, color: NBE_COLORS.red }}>
                LAND, POWER &amp; SHELL GUARANTEES
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 128, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 14 }}>
                <AnimatedNumberRoll from={0} to={3.5} startFrame={6} durationFrames={22} decimals={1} prefix="$" suffix="B" />
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, color: NBE_COLORS.muted, marginTop: 18 }}>
                Provided to early-stage datacenter partners
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b4.startFrame + s4[1].start} durationInFrames={s4[1].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={s4[1].dur} entry="drop-up">
            <AbsoluteFill style={{ justifyContent: "center", padding: "96px 120px" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3.2, color: "#FFD43B" }}>
                IF A PARTNER DEFAULTS · FORM 10-K
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 68, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.1, marginTop: 22 }}>
                Escrow runs dry →{" "}
                <RedPenWrap mode="underline" startFrame={14} durationFrames={14} color={NBE_COLORS.red} strokeWidth={6}>
                  NVIDIA may assume the lease
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 28, color: "rgba(255,255,255,0.78)", marginTop: 30, lineHeight: 1.4 }}>
                &ldquo;…for internal use or sublease them to third parties.&rdquo; — FY2026 Form 10-K Risk Factors
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={b4.startFrame + s4[2].start} durationInFrames={s4[2].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_09_building.mp4"
          mode="fullbleed"
          startFrom={5}
          brightness={1.1}
          kicker="CONTINGENT EXPOSURE"
          badgeText="$3.5B Lease Backstop"
          badgeSub="Concrete, power & land risk"
        />
      </Sequence>

      {/* ==================== B5: diorama_circular_loop (450f) ==================== */}
      <Sequence from={b5.startFrame + s5[0].start} durationInFrames={s5[0].dur}>
        <CircularBankDiorama
          mode="loop"
          width={1920}
          height={1080}
          startFrame={0}
          sweepDurationFrames={b5.durationFrames}
          zoomScale={1}
          showLabels
        />
      </Sequence>

      <Sequence from={b5.startFrame + s5[1].start} durationInFrames={s5[1].dur}>
        <AbsoluteFill>
          <CircularBankDiorama
            mode="loop"
            width={1920}
            height={1080}
            startFrame={-s5[1].start}
            sweepDurationFrames={b5.durationFrames}
            zoomScale={1.18}
            showLabels
          />
          <div
            style={{
              position: "absolute",
              top: 100,
              left: "50%",
              transform: "translateX(-50%)",
              backgroundColor: "rgba(255,255,255,0.96)",
              border: `2.5px solid ${NBE_COLORS.ink}`,
              borderLeft: `8px solid ${NBE_COLORS.red}`,
              padding: "10px 22px",
              fontFamily: NBE_FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 1.5,
              color: NBE_COLORS.ink,
              boxShadow: "0 10px 24px rgba(17,19,22,0.12)",
              whiteSpace: "nowrap",
              pointerEvents: "none",
            }}
          >
            ANALYST DIAGRAM · $64.15B (+ $13B GROQ IP)
          </div>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={b5.startFrame + s5[2].start} durationInFrames={s5[2].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_01_datacenter.mp4"
          mode="fullbleed"
          startFrom={38}
          brightness={1.28}
          kicker="BUILD · RACK · SHIP"
          badgeText="Back to Line One"
          badgeSub="Capital funds data centers packed with GPUs"
        />
      </Sequence>

      <Sequence from={b5.startFrame + s5[3].start} durationInFrames={s5[3].dur}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={s5[3].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 100px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 3.4, color: "#FFD43B" }}>
                  REVENUE RETURNS TO LINE ONE
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 238, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.9, marginTop: 12 }}>
                  <RedPenWrap mode="underline" startFrame={8} durationFrames={12} color="#FFD43B" strokeWidth={8}>
                    60.4%
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 38, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                  FY2026 operating margin · $215.94B total revenue
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: "rgba(255,255,255,0.82)", marginTop: 16 }}>
                  &ldquo;Loop&rdquo; label = analyst commentary · Dollar lines = audited FY2026 Form 10-K
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
