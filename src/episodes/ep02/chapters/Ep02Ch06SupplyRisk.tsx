import React from "react";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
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

/** Exact sum of B-roll <Sequence> durations (310 + 312 + 220 + 189 + 325 = 1356 / 3233 = 41.9%). */
export const brollDurationFrames = 1356;

const SolidSurface: React.FC<{ bg: string; children: React.ReactNode }> = ({ bg, children }) => {
  const frame = useCurrentFrame();
  const gx = (frame * 11) % 256;
  const gy = (frame * 7) % 256;
  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>
      <AbsoluteFill>{children}</AbsoluteFill>
      <AbsoluteFill
        style={{
          backgroundImage: `url(${staticFile("media/film_grain_256.png")})`,
          backgroundRepeat: "repeat",
          backgroundPosition: `${gx}px ${gy}px`,
          opacity: 0.06,
          mixBlendMode: bg === NBE_COLORS.ink ? "screen" : "multiply",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

export const Ep02Ch06SupplyRisk: React.FC = () => {
  const ch = getEp02Chapter("ch06");
  const b1 = getBeat(ch, "concentration_36pct");
  const b2 = getBeat(ch, "ar_56pct_three");
  const b3 = getBeat(ch, "inventory_doubled_21b");
  const b4 = getBeat(ch, "supply_cam_95b");
  const b5 = getBeat(ch, "diorama_supply_bet");

  const s1 = evenSlices(b1.durationFrames, 7);
  const s2 = evenSlices(b2.durationFrames, 7);
  const s3 = evenSlices(b3.durationFrames, 5);
  const s4 = evenSlices(b4.durationFrames, 5);
  const s5 = evenSlices(b5.durationFrames, 7);

  // Silence dip #1: 18f pause right before "$95.2B" off-balance-sheet reveal
  const dip95b = b4.startFrame + Math.max(198, wordCueLocal(ch, b4, "ninety", 242));
  // Silence dip #2: 18f pause right before "two quarters" pause punchline
  const dipTwoQ = b5.startFrame + Math.max(550, wordCueLocal(ch, b5, "two", 576));

  const sfxCues = buildBeatSfx(ch.beats, [
    { frame: b1.startFrame + s1[5].start + 6, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.44, durationFrames: 24 },
    { frame: b2.startFrame + s2[3].start + 6, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.4, durationFrames: 18 },
    { frame: b3.startFrame + s3[3].start + 12, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.28, durationFrames: 28 },
    { frame: dip95b, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.5, durationFrames: 26 },
    { frame: b4.startFrame + s4[2].start + 4, src: "audio/sfx/sub_drop.wav", volume: 0.36, durationFrames: 28 },
    { frame: dipTwoQ, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.48, durationFrames: 24 },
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
          { startFrame: Math.max(0, dip95b - 18), endFrame: dip95b, fadeFrames: 4 },
          { startFrame: Math.max(0, dipTwoQ - 18), endFrame: dipTwoQ, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* B1: concentration_36pct (723f -> 7 slices, B-roll: s1[0]+s1[2]+s1[4] = 310f) */}
      <Sequence from={b1.startFrame + s1[0].start} durationInFrames={s1[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_09_building.mp4"
          mode="fullbleed"
          startFrom={18}
          brightness={1.05}
          kicker="CHAPTER 06  ·  THE CONCENTRATION CLIFF"
          badgeText="Pressure Points"
          badgeSub="Past $215.9B revenue, risks multiply."
        />
      </Sequence>

      <Sequence from={b1.startFrame + s1[1].start} durationInFrames={s1[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s1[1].dur} entry="drop-up">
            <PhotoCutout
              src="media/ep02/gpu_chip_cutout.png"
              x={1240}
              y={290}
              width={520}
              startFrame={4}
              rotationDeg={3.5}
              stickerBorderPx={10}
            />
            <div style={{ position: "absolute", left: 100, top: 260, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>
                FY2026 FORM 10-K  ·  CONCENTRATION FOOTNOTES
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05, marginTop: 22 }}>
                Pull the{" "}
                <RedPenWrap mode="underline" startFrame={14} durationFrames={14} strokeWidth={7} padX={6} padY={4}>
                  red pen
                </RedPenWrap>{" "}
                down to the footnotes.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 60, fontWeight: 700, color: NBE_COLORS.red, marginTop: 30, transform: "rotate(-1.8deg)" }}>
                Who actually writes the checks?
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b1.startFrame + s1[2].start} durationInFrames={s1[2].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_05_office_ledger.mp4"
          mode="split"
          side="left"
          startFrom={16}
          brightness={1.1}
          kicker="DIRECT CUSTOMER #1"
          markerNote="One invoice line"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 250 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                SINGLE DIRECT BUYER
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 164, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 30 }}>
                <RedPenWrap mode="circle" startFrame={14} durationFrames={14} strokeWidth={8} padX={28} padY={10}>
                  22%
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 28, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 34, lineHeight: 1.35 }}>
                of NVIDIA&apos;s entire $215.94B FY2026 revenue.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b1.startFrame + s1[3].start} durationInFrames={s1[3].dur}>
        <SolidSurface bg={NBE_COLORS.ink}>
          <MultiAngleShotDirector durationFrames={s1[3].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 88px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.5, color: "#FFD43B" }}>
                  DIRECT REVENUE CONCENTRATION  ·  FY2026
                </div>
                <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 48, marginTop: 28 }}>
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 160, fontWeight: 800, color: "#FFFFFF", lineHeight: 1 }}>22%</div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: "rgba(255,255,255,0.7)", marginTop: 12 }}>CUSTOMER A</div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 96, color: NBE_COLORS.red }}>+</div>
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 160, fontWeight: 800, color: "#FFFFFF", lineHeight: 1 }}>14%</div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: "rgba(255,255,255,0.7)", marginTop: 12 }}>CUSTOMER B</div>
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.red, marginTop: 34, transform: "rotate(-1.5deg)" }}>
                  One room holds the purchase orders.
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </SolidSurface>
      </Sequence>

      <Sequence from={b1.startFrame + s1[4].start} durationInFrames={s1[4].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_12_skyscrapers.mp4"
          mode="split"
          side="right"
          startFrom={14}
          brightness={1.12}
          kicker="DIRECT CUSTOMER #2"
          markerNote="Second giant buyer"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 250 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.muted }}>
                SECOND DIRECT BUYER
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 158, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 22 }}>
                <RedPenWrap mode="highlighter" startFrame={12} durationFrames={14} padX={18} padY={6}>
                  14%
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 28, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 28, lineHeight: 1.35 }}>
                Two direct customers combine for over a third of total sales.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b1.startFrame + s1[5].start} durationInFrames={s1[5].dur}>
        <SolidSurface bg={NBE_COLORS.red}>
          <MultiAngleShotDirector durationFrames={s1[5].dur} entry="whip-left">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 88px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, letterSpacing: 4, color: "#FFD43B" }}>
                  JUST TWO DIRECT BUYERS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 230, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 14, letterSpacing: -2 }}>
                  36%
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 56, fontWeight: 800, color: "#FFFFFF", marginTop: 18 }}>
                  of Total FY2026 Revenue
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2, color: "rgba(255,255,255,0.88)", marginTop: 22 }}>
                  22% + 14%  ·  AUDITED FORM 10-K FOOTNOTE
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </SolidSurface>
      </Sequence>

      <Sequence from={b1.startFrame + s1[6].start} durationInFrames={s1[6].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s1[6].dur} entry="whip-right">
            <MarkerChart
              title="Top Direct Customer Revenue Share"
              subtitle="FY2025 (3 buyers: 12%+11%+11%) vs FY2026 (2 buyers: 22%+14%)"
              x={160}
              y={136}
              width={1080}
              height={780}
              maxValue={44}
              seed={61}
              data={[
                { label: "FY2025 (Top 3 Buyers)", value: 34, displayValue: "34%" },
                { label: "FY2026 (Top 2 Buyers)", value: 36, displayValue: "36%", isRed: true },
              ]}
            />
            <RedPenNote
              text={"3 buyers → 2.\nBigger share.\nSharper cliff."}
              x={1320}
              y={320}
              startFrame={18}
              fontSize={74}
              rotationDeg={-3}
              maxWidth={500}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* B2: ar_56pct_three (728f -> 7 slices, B-roll: s2[0]+s2[2]+s2[5] = 312f) */}
      <Sequence from={b2.startFrame + s2[0].start} durationInFrames={s2[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_04_cash.mp4"
          mode="fullbleed"
          startFrom={18}
          brightness={1.04}
          kicker="ACCOUNTS RECEIVABLE  ·  FY2026"
          badgeText="$38.47B"
          badgeSub="Unpaid invoices climbed +66.8% YoY."
        />
      </Sequence>

      <Sequence from={b2.startFrame + s2[1].start} durationInFrames={s2[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[1].dur} entry="drop-up">
            <PnLStatement
              filingTag="FY2026 BALANCE SHEET  ·  FORM 10-K"
              title="Accounts Receivable, Net"
              period="As of Jan 25, 2026"
              x={180}
              y={170}
              width={1560}
              startFrame={-60}
              framesPerRow={1}
              circleRowIndex={1}
              circleStartFrame={18}
              rows={[
                { label: "FY2025 Accounts Receivable, Net", value: "$23,065", pct: "Prior Yr" },
                { label: "FY2026 Accounts Receivable, Net", value: "$38,466", pct: "+66.8% YoY", isTotal: true, highlightRed: true },
              ]}
              footnote="Source: NVIDIA FY2026 Form 10-K Consolidated Balance Sheets (USD in millions)."
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b2.startFrame + s2[2].start} durationInFrames={s2[2].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_08_office_desk.mp4"
          mode="split"
          side="left"
          startFrom={16}
          brightness={1.04}
          kicker="UNPAID BALANCE"
          markerNote="Three desks"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 200 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
                TOP 3 DIRECT CUSTOMERS · A/R
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: 32 }}>
                {[
                  ["CUSTOMER 1", "25%", true],
                  ["CUSTOMER 2", "18%", false],
                  ["CUSTOMER 3", "13%", false],
                ].map(([lbl, pct, red], i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      backgroundColor: red ? "#FFF5F4" : NBE_COLORS.receipt,
                      border: `3px solid ${red ? NBE_COLORS.red : NBE_COLORS.ink}`,
                      padding: "24px 32px",
                      boxShadow: "0 12px 24px rgba(17,17,17,0.08)",
                    }}
                  >
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.ink }}>{lbl}</span>
                    <span style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: red ? NBE_COLORS.red : NBE_COLORS.ink }}>{pct}</span>
                  </div>
                ))}
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b2.startFrame + s2[3].start} durationInFrames={s2[3].dur}>
        <SolidSurface bg={NBE_COLORS.red}>
          <MultiAngleShotDirector durationFrames={s2[3].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 88px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.6, color: "#FFD43B" }}>
                  WAITING TO COLLECT
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 236, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 14 }}>
                  56%
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 54, fontWeight: 800, color: "#FFFFFF", marginTop: 16 }}>
                  of Total A/R Sits With 3 Buyers
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: "rgba(255,255,255,0.88)", marginTop: 20, letterSpacing: 2 }}>
                  25% + 18% + 13% = 56%  ·  UP FROM 33% IN FY2025
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </SolidSurface>
      </Sequence>

      <Sequence from={b2.startFrame + s2[4].start} durationInFrames={s2[4].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[4].dur} entry="whip-left">
            <MarkerChart
              title="Accounts Receivable Concentration"
              subtitle="FY2025 (2 buyers: 17%+16%) vs FY2026 (3 buyers: 25%+18%+13%)"
              x={160}
              y={136}
              width={1080}
              height={780}
              maxValue={66}
              seed={73}
              data={[
                { label: "FY2025 (Top 2 A/R)", value: 33, displayValue: "33%" },
                { label: "FY2026 (Top 3 A/R)", value: 56, displayValue: "56%", isRed: true },
              ]}
            />
            <RedPenNote
              text={"$38.47B unpaid.\n56% on\nthree desks."}
              x={1320}
              y={320}
              startFrame={18}
              fontSize={74}
              rotationDeg={-3}
              maxWidth={500}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b2.startFrame + s2[5].start} durationInFrames={s2[5].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_01_datacenter.mp4"
          mode="fullbleed"
          startFrom={20}
          brightness={1.26}
          contrast={1.1}
          kicker="INDIRECT CONCENTRATION  ·  10-K ESTIMATE"
          badgeText="One AI Lab"
          badgeSub="Renting cloud capacity from direct buyers."
        />
      </Sequence>

      <Sequence from={b2.startFrame + s2[6].start} durationInFrames={s2[6].dur}>
        <SolidSurface bg={NBE_COLORS.ink}>
          <MultiAngleShotDirector durationFrames={s2[6].dur} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 140px" }}>
              <div style={{ maxWidth: 1460 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>
                  FY2026 FORM 10-K  ·  VERBATIM DISCLOSURE
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontStyle: "italic", fontSize: 54, fontWeight: 600, color: "#FFFFFF", lineHeight: 1.28, marginTop: 26, borderLeft: `8px solid ${NBE_COLORS.red}`, paddingLeft: 40 }}>
                  &ldquo;We estimate that one AI research and deployment company contributed to a meaningful amount of our revenue purchasing cloud services from our customers in fiscal year 2026.&rdquo;
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 62, fontWeight: 700, color: "#FFD43B", marginTop: 36, transform: "rotate(-1.2deg)" }}>
                  Trace the cloud rent, not just the invoice.
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </SolidSurface>
      </Sequence>

      {/* B3: inventory_doubled_21b (549f -> 5 slices, B-roll: s3[0]+s3[3] = 220f) */}
      <Sequence from={b3.startFrame + s3[0].start} durationInFrames={s3[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_10_wafer_tech.mp4"
          mode="fullbleed"
          startFrom={18}
          brightness={1.24}
          contrast={1.1}
          kicker="INVENTORY BUILD  ·  +112.3% YoY"
          badgeText="Doubled in 12 Mo"
          badgeSub="From $10.08B to $21.40B."
        />
      </Sequence>

      <Sequence from={b3.startFrame + s3[1].start} durationInFrames={s3[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[1].dur} entry="drop-up">
            <MarkerChart
              title="Year-End Inventories ($ Billions)"
              subtitle="NVIDIA Consolidated Balance Sheets · FY2025 vs FY2026"
              x={160}
              y={136}
              width={1080}
              height={780}
              maxValue={26}
              seed={89}
              data={[
                { label: "FY2025 (Jan 26, 2025)", value: 10.08, displayValue: "$10.08B" },
                { label: "FY2026 (Jan 25, 2026)", value: 21.4, displayValue: "$21.40B", isRed: true },
              ]}
            />
            <RedPenNote
              text={"+112.3%\ninside twelve\nmonths."}
              x={1320}
              y={320}
              startFrame={18}
              fontSize={74}
              rotationDeg={-3}
              maxWidth={500}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b3.startFrame + s3[2].start} durationInFrames={s3[2].dur}>
        <SolidSurface bg={NBE_COLORS.ink}>
          <MultiAngleShotDirector durationFrames={s3[2].dur} entry="whip-right">
            <AbsoluteFill style={{ justifyContent: "center", padding: "96px 110px" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: "#FFD43B" }}>
                JAN 25, 2026 INVENTORY MIX  ·  $21,403M TOTAL
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: "#FFFFFF", marginTop: 14 }}>
                Stacked Across Every Stage of the Pipeline
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 28, marginTop: 44 }}>
                {[
                  ["RAW MATERIALS", "$3.81B", "$3,807M · 17.8%", false],
                  ["WORK IN PROCESS", "$8.82B", "$8,822M · 41.2%", true],
                  ["FINISHED GOODS", "$8.77B", "$8,774M · 41.0%", false],
                ].map(([label, big, sub, red], i) => (
                  <div
                    key={i}
                    style={{
                      backgroundColor: red ? NBE_COLORS.red : "rgba(255,255,255,0.08)",
                      border: `3px solid ${red ? NBE_COLORS.red : "rgba(255,255,255,0.32)"}`,
                      padding: "42px 34px",
                    }}
                  >
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, color: red ? "#FFD43B" : "rgba(255,255,255,0.72)" }}>
                      {label}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 800, color: "#FFFFFF", marginTop: 14 }}>{big}</div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: "rgba(255,255,255,0.85)", marginTop: 12 }}>{sub}</div>
                  </div>
                ))}
              </div>
              {/* Proportional horizontal stack */}
              <div style={{ display: "flex", height: 26, marginTop: 34, overflow: "hidden", border: "2px solid rgba(255,255,255,0.3)" }}>
                <div style={{ width: "17.8%", backgroundColor: "#9A9A94" }} />
                <div style={{ width: "41.2%", backgroundColor: NBE_COLORS.red }} />
                <div style={{ width: "41.0%", backgroundColor: "#FDFDFB" }} />
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </SolidSurface>
      </Sequence>

      <Sequence from={b3.startFrame + s3[3].start} durationInFrames={s3[3].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_02_microchip.mp4"
          mode="split"
          side="right"
          startFrom={14}
          brightness={1.12}
          kicker="WRITE-DOWN CHARGE"
          markerNote="Cost of revenue"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 240 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
                FY2026 INVENTORY PROVISIONS
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 160, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 30 }}>
                <RedPenWrap mode="circle" startFrame={14} durationFrames={14} strokeWidth={8} padX={28} padY={10}>
                  $4.0B
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 26, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 34, lineHeight: 1.38 }}>
                Charged directly into cost of revenue during FY2026.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b3.startFrame + s3[4].start} durationInFrames={s3[4].dur}>
        <SolidSurface bg={NBE_COLORS.red}>
          <MultiAngleShotDirector durationFrames={s3[4].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 88px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.5, color: "#FFD43B" }}>
                  INVENTORY PROVISIONS  ·  2.5× JUMP
                </div>
                <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 60, marginTop: 26 }}>
                  <div style={{ opacity: 0.8 }}>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: "#FFFFFF" }}>FY2025</div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 140, fontWeight: 700, color: "#FFFFFF", lineHeight: 1 }}>$1.6B</div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 90, color: "#FFD43B" }}>→</div>
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: "#FFD43B" }}>FY2026</div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 190, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96 }}>$4.0B</div>
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: "#FFFFFF", marginTop: 26, transform: "rotate(-1.5deg)" }}>
                  More than double in a single year.
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </SolidSurface>
      </Sequence>

      {/* B4: supply_cam_95b (473f -> 5 slices, B-roll: s4[0]+s4[3] = 189f) */}
      <Sequence from={b4.startFrame + s4[0].start} durationInFrames={s4[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_11_cpu_socket.mp4"
          mode="fullbleed"
          startFrom={18}
          brightness={1.12}
          kicker="OFF-BALANCE-SHEET AUDIT"
          badgeText="Biggest Number"
          badgeSub="Hiding past the main ledger."
        />
      </Sequence>

      <Sequence from={b4.startFrame + s4[1].start} durationInFrames={s4[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s4[1].dur} entry="drop-up">
            <ThermalReceipt
              header="AUDITOR REPORT"
              subHeader="FY2026 FORM 10-K // CRITICAL AUDIT MATTER"
              x={110}
              y={140}
              width={640}
              rotationDeg={-2.2}
              printStartFrame={-40}
              framesPerLine={2}
              highlightIndex={1}
              highlightStartFrame={10}
              circleIndex={1}
              circleStartFrame={18}
              items={[
                { label: "FILING", price: "FORM 10-K", sublabel: "Ended Jan 25, 2026" },
                { label: "MATTER", price: "INVENTORY", sublabel: "Valuation & Commitments" },
                { label: "FLAGGED BY", price: "AUDITORS", sublabel: "Critical Audit Matter" },
                { label: "LOCATION", price: "OFF-SHEET", sublabel: "Footnotes, Page 70" },
              ]}
              footer="CHECK SUPPLY COMMITMENTS"
            />
            <div style={{ position: "absolute", left: 860, top: 270, right: 96 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>
                CRITICAL AUDIT MATTER
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05, marginTop: 18 }}>
                Independent auditors flagged inventory valuation.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 60, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28, transform: "rotate(-2deg)" }}>
                Here&apos;s why...
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b4.startFrame + s4[2].start} durationInFrames={s4[2].dur}>
        <SolidSurface bg={NBE_COLORS.red}>
          <MultiAngleShotDirector durationFrames={s4[2].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 88px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, letterSpacing: 3.8, color: "#FFD43B" }}>
                  INVENTORY PURCHASE &amp; SUPPLY COMMITMENTS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 230, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                  <AnimatedNumberRoll from={21.4} to={95.2} startFrame={4} durationFrames={26} prefix="$" suffix="B" decimals={1} />
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 68, fontWeight: 700, color: "#FFD43B", marginTop: 20, transform: "rotate(-1.8deg)" }}>
                  Sitting OFF the balance sheet.
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </SolidSurface>
      </Sequence>

      <Sequence from={b4.startFrame + s4[3].start} durationInFrames={s4[3].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_03_circuit.mp4"
          mode="split"
          side="left"
          startFrom={20}
          brightness={1.04}
          kicker="COMMITTED AHEAD"
          markerNote="Payable FY2027"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 240 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
                LONG-TERM CAPACITY ORDERS
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.08, marginTop: 18 }}>
                Wafers, memory &amp; packaging locked in advance.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, color: NBE_COLORS.muted, marginTop: 28 }}>
                Almost all payable through FY2027.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={b4.startFrame + s4[4].start} durationInFrames={s4[4].dur}>
        <SolidSurface bg={NBE_COLORS.ink}>
          <MultiAngleShotDirector durationFrames={s4[4].dur} entry="whip-left">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 100px" }}>
              <div style={{ width: "100%", maxWidth: 1520, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
                <div style={{ border: `4px solid ${NBE_COLORS.red}`, backgroundColor: "rgba(215,38,30,0.14)", padding: "54px 48px", textAlign: "center" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: "#FFD43B" }}>SUPPLY COMMITMENTS</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 150, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 1, marginTop: 18 }}>$95.2B</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, color: "rgba(255,255,255,0.85)", marginTop: 14 }}>Substantially all due FY2027</div>
                </div>
                <div style={{ border: "3px solid rgba(255,255,255,0.35)", backgroundColor: "rgba(255,255,255,0.06)", padding: "54px 48px", textAlign: "center" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: "rgba(255,255,255,0.72)" }}>CASH &amp; MKT. SECURITIES</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 150, fontWeight: 700, color: "#FFFFFF", lineHeight: 1, marginTop: 18 }}>$62.56B</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, color: "rgba(255,255,255,0.85)", marginTop: 14 }}>On hand as of Jan 25, 2026</div>
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </SolidSurface>
      </Sequence>

      {/* B5: diorama_supply_bet (760f -> 7 slices, B-roll: s5[0]+s5[4]+s5[6] = 325f) */}
      <Sequence from={b5.startFrame + s5[0].start} durationInFrames={s5[0].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_06_power_grid.mp4"
          mode="fullbleed"
          startFrom={18}
          brightness={1.04}
          kicker="TWO-SIDED CONTRACT"
          badgeText="Upstream vs Downstream"
          badgeSub="Read the cancellation clause."
        />
      </Sequence>

      {/* Bright Studio 3D Set-Piece — Wide Shot A */}
      <Sequence from={b5.startFrame + s5[1].start} durationInFrames={s5[1].dur}>
        <CircularBankDiorama
          mode="supply"
          width={1920}
          height={1080}
          startFrame={0}
          sweepDurationFrames={s5[1].dur}
          zoomScale={0.95}
        />
      </Sequence>

      <Sequence from={b5.startFrame + s5[2].start} durationInFrames={s5[2].dur}>
        <SolidSurface bg={NBE_COLORS.ink}>
          <MultiAngleShotDirector durationFrames={s5[2].dur} entry="drop-up">
            <AbsoluteFill style={{ justifyContent: "center", padding: "96px 110px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, alignItems: "stretch" }}>
                <div style={{ border: "3px solid rgba(255,255,255,0.35)", backgroundColor: "rgba(255,255,255,0.06)", padding: "48px 42px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.5, color: "#FFD43B" }}>UPSTREAM  ·  LOCKED IN</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: "#FFFFFF", lineHeight: 1, marginTop: 18 }}>$95.2B</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 26, color: "rgba(255,255,255,0.88)", marginTop: 16, lineHeight: 1.4 }}>
                    Wafer, memory &amp; packaging capacity booked months ahead.
                  </div>
                </div>
                <div style={{ border: `4px solid ${NBE_COLORS.red}`, backgroundColor: "rgba(215,38,30,0.16)", padding: "48px 42px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.5, color: "#FFD43B" }}>DOWNSTREAM  ·  FORM 10-K</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontStyle: "italic", fontSize: 40, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.24, marginTop: 20 }}>
                    &ldquo;...can generally cancel, change, or delay product purchase commitments with little notice to us and without penalty.&rdquo;
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 54, fontWeight: 700, color: "#FFD43B", marginTop: 22 }}>
                    Zero penalty to walk away.
                  </div>
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </SolidSurface>
      </Sequence>

      {/* Bright Studio 3D Set-Piece — Hero Shot B (covers beat frac=0.50 = 380f!) */}
      <Sequence from={b5.startFrame + s5[3].start} durationInFrames={s5[3].dur}>
        <CircularBankDiorama
          mode="supply"
          width={1920}
          height={1080}
          startFrame={0}
          sweepDurationFrames={s5[3].dur}
          zoomScale={1.06}
        />
      </Sequence>

      <Sequence from={b5.startFrame + s5[4].start} durationInFrames={s5[4].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_07_gpu_gtx.mp4"
          mode="fullbleed"
          startFrom={18}
          brightness={1.42}
          contrast={1.14}
          kicker="DEMAND OUTRUNS SUPPLY"
          badgeText="Looks Unstoppable"
          badgeSub="As long as every order ships."
        />
      </Sequence>

      <Sequence from={b5.startFrame + s5[5].start} durationInFrames={s5[5].dur}>
        <SolidSurface bg={NBE_COLORS.red}>
          <MultiAngleShotDirector durationFrames={s5[5].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "96px 88px" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, letterSpacing: 3.6, color: "#FFD43B" }}>
                  IF ORDERS EVER PAUSE
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 196, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 16 }}>
                  2 QUARTERS
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 70, fontWeight: 700, color: "#FFD43B", marginTop: 22, transform: "rotate(-1.6deg)" }}>
                  That $95.2B conveyor belt keeps rolling.
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </SolidSurface>
      </Sequence>

      <Sequence from={b5.startFrame + s5[6].start} durationInFrames={s5[6].dur}>
        <SplitFootageDesk
          src="media/ep02/broll/broll_03_circuit.mp4"
          mode="split"
          side="right"
          startFrom={48}
          brightness={1.04}
          kicker="ONTO THE BALANCE SHEET"
          markerNote="Chapter 07 next"
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 245 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>
                FINAL CHAPTER: 07
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.04, marginTop: 18 }}>
                Stress-Testing the Machine
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 58, fontWeight: 700, color: NBE_COLORS.muted, marginTop: 24 }}>
                3 structural risks &amp; final verdict.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
