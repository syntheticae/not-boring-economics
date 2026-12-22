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
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { buildBeatSfx, evenSlices, getBeat, getEp01Chapter, wordCueLocal } from "./chapterHelpers";

export const brollDurationFrames = 1388;

const PNL_ROWS = [
  { label: "Net Merchandise Sales", value: "$269,912", numericValue: 269912, prefix: "$", pct: "98.1%" },
  { label: "Membership Fees", value: "$5,323", numericValue: 5323, prefix: "$", pct: "1.93%" },
  { label: "Merchandise Costs", value: "($239,886)", pct: "88.9%*", indent: true },
  { label: "SG&A Expenses", value: "($24,966)", pct: "9.2%*", indent: true },
  { label: "Operating Income (Reported)", value: "$10,383", numericValue: 10383, prefix: "$", pct: "3.77%", isTotal: true, highlightRed: true },
];

export const Ep01Ch04Form10K: React.FC = () => {
  const ch = getEp01Chapter("ch04");
  const b1 = getBeat(ch, "open_10k");
  const b2 = getBeat(ch, "top_line");
  const b3 = getBeat(ch, "cogs_sga");
  const b4 = getBeat(ch, "strip_fees");
  const b5 = getBeat(ch, "share_reveal");
  const b6 = getBeat(ch, "renewal_grid");

  const s1 = evenSlices(b1.durationFrames, 3);
  const s2 = evenSlices(b2.durationFrames, 5);
  const s3 = evenSlices(b3.durationFrames, 6);
  const s4 = evenSlices(b4.durationFrames, 5);
  const s5 = evenSlices(b5.durationFrames, 5);
  const s6 = evenSlices(b6.durationFrames, 4);

  const dipFifty = b5.startFrame + Math.max(12, wordCueLocal(ch, b5, "fifty", 28));
  const sfxCues = buildBeatSfx(ch.beats, [
    { frame: b3.startFrame + 16, src: "audio/ep01/sfx_paper_slide.wav", volume: 0.36, durationFrames: 16 },
    { frame: b4.startFrame + s4[0].dur + 18, src: "audio/ep01/sfx_marker_squeak.wav", volume: 0.46, durationFrames: 18 },
    { frame: dipFifty + 12, src: "audio/ep01/sfx_punch_hit.wav", volume: 0.45, durationFrames: 24 },
    { frame: b6.startFrame + s6[2].start + 12, src: "audio/ep01/sfx_cha_ching.wav", volume: 0.3, durationFrames: 26 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={ch.voSrc}
        bgmSrc={ch.bgmSrc}
        totalFrames={ch.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.14}
        bgmOutroVol={0.2}
        silenceDips={[{ startFrame: Math.max(0, dipFifty - 14), endFrame: dipFifty + 2, fadeFrames: 4 }]}
        sfxCues={sfxCues}
      />

      {/* B1: open_10k */}
      <Sequence from={b1.startFrame + s1[0].start} durationInFrames={s1[0].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_13_office_ledger.mp4" mode="fullbleed" kicker="CHAPTER 04  ·  AUDITED RECEIPTS" badgeText="FY2025 Form 10-K" badgeSub="Year ended August 31, 2025." brightness={1.16} />
      </Sequence>
      <Sequence from={b1.startFrame + s1[1].start} durationInFrames={s1[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s1[1].dur} entry="drop-up">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ width: 1220, backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "54px 66px", boxShadow: "0 26px 56px rgba(17,17,17,0.14)" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>SEC EDGAR FILING · COSTCO WHOLESALE CORP.</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 18 }}>Every single dollar, top line to net profit.</div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 18 }}>No rumors. No guesses. Strictly audited tables.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b1.startFrame + s1[2].start} durationInFrames={s1[2].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_01_warehouse.mp4" mode="split" side="right" startFrom={22} kicker="REALITY CHECK" markerNote="Open the books">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 82, right: 64, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 68, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05 }}>Two completely different engines hiding in one income statement.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* B2: top_line */}
      <Sequence from={b2.startFrame + s2[0].start} durationInFrames={s2[0].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_14_cash_bills.mp4" mode="split" side="left" kicker="TOTAL REVENUE" markerNote="Top line">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 56, top: 230 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>LINE ONE · FY2025</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 132, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 12 }}>
                <AnimatedNumberRoll from={0} to={275.2} startFrame={4} durationFrames={28} decimals={1} prefix="$" suffix="B" />
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 16 }}>$275,235 million exact</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b2.startFrame + s2[1].start} durationInFrames={s2[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[1].dur} entry="whip-left">
            <div style={{ position: "absolute", left: 100, right: 100, top: 190, display: "grid", gridTemplateColumns: "1.35fr 1fr", gap: 36 }}>
              <div style={{ backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.ink}`, padding: "48px 50px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.muted, letterSpacing: 2 }}>NET MERCHANDISE SALES</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 112, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 12 }}>$269.9B</div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.inkSoft, marginTop: 10 }}>+8.1% YoY (vs $249.6B FY24)</div>
              </div>
              <div style={{ backgroundColor: "#FFF9F8", border: `3.5px solid ${NBE_COLORS.red}`, padding: "48px 50px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.red, letterSpacing: 2 }}>MEMBERSHIP FEES</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 112, fontWeight: 900, color: NBE_COLORS.red, marginTop: 12 }}>$5.32B</div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.red, marginTop: 10 }}>Only 1.93% of revenue!</div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b2.startFrame + s2[2].start} durationInFrames={s2[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[2].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.muted }}>MEMBERSHIP FEES SHARE OF TOTAL REVENUE</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 188, fontWeight: 900, color: NBE_COLORS.red, lineHeight: 0.96, marginTop: 46 }}>
                  <RedPenWrap mode="circle" startFrame={14} durationFrames={12} strokeWidth={10} padX={34} padY={12}>1.93%</RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 48 }}>Tiny slice on the top line.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b2.startFrame + s2[3].start} durationInFrames={s2[3].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_06_card.mp4" mode="fullbleed" kicker="TWO ENGINES" badgeText="1.93% Slice" badgeSub="Remember this tiny number." />
      </Sequence>
      <Sequence from={b2.startFrame + s2[4].start} durationInFrames={s2[4].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[4].dur} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 900, color: NBE_COLORS.ink }}>Now subtract what it actually costs to run 914 warehouses.</div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* B3: cogs_sga */}
      <Sequence from={b3.startFrame + s3[0].start} durationInFrames={s3[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[0].dur} entry="drop-up">
            <PnLStatement filingTag="COSTCO FY2025 FORM 10-K" title="Consolidated Income Statement" period="FY Ended Aug 31, 2025" x={160} y={136} width={1600} activeRowIndex={2} startFrame={-30} framesPerRow={2} rows={PNL_ROWS} footnote="* % of Net Merchandise Sales ($269,912M). Reported Operating Income = $10,383M." />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b3.startFrame + s3[1].start} durationInFrames={s3[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[1].dur} entry="desk-settle">
            <div style={{ position: "absolute", left: 120, top: 200, width: 920 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>MERCHANDISE GROSS PROFIT</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 136, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 12 }}>$30.03B</div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 28, color: NBE_COLORS.muted, marginTop: 10 }}>$269.91B Sales − $239.89B COGS</div>
            </div>
            <RedPenNote text={"11.12% gross\nmargin left."} x={1180} y={320} startFrame={16} fontSize={84} rotationDeg={-4} maxWidth={540} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b3.startFrame + s3[2].start} durationInFrames={s3[2].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_05_forklift.mp4" mode="split" side="left" startFrom={12} kicker="SG&A LINE" markerNote="Payroll & ops">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 64, top: 240 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>SELLING, GEN &amp; ADMIN</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 112, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 12 }}>$24.97B</div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, color: NBE_COLORS.inkSoft, marginTop: 12 }}>Wages, healthcare, insurance, utilities &amp; warehouse upkeep.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b3.startFrame + s3[3].start} durationInFrames={s3[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[3].dur} entry="whip-right">
            <PnLStatement filingTag="COSTCO FY2025 FORM 10-K" title="Consolidated Income Statement" period="FY Ended Aug 31, 2025" x={160} y={136} width={1600} activeRowIndex={3} startFrame={-60} framesPerRow={1} rows={PNL_ROWS} footnote="* Exact reconciliation: $275,235 − $239,886 − $24,966 = $10,383M." />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b3.startFrame + s3[4].start} durationInFrames={s3[4].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_16_cargo_port.mp4" mode="split" side="right" startFrom={20} kicker="COST STACK" markerNote="Freight & staff">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 82, right: 64, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05 }}>Farmers, factories, ships, and warehouse crews take nearly every dollar.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b3.startFrame + s3[5].start} durationInFrames={s3[5].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[5].dur} entry="desk-settle">
            <PnLStatement filingTag="COSTCO FY2025 FORM 10-K" title="Reported Operating Income" period="FY Ended Aug 31, 2025" x={160} y={136} width={1600} activeRowIndex={4} circleRowIndex={4} circleStartFrame={18} startFrame={-60} framesPerRow={1} rows={PNL_ROWS} footnote="Reported Operating Income = $10,383 million ($10.38B)." />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* B4: strip_fees */}
      <Sequence from={b4.startFrame + s4[0].start} durationInFrames={s4[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s4[0].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>THE WALL STREET RED-PEN TEST</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 108, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 18 }}>
                  <RedPenWrap mode="strike" startFrame={16} durationFrames={14} strokeWidth={12} padX={16}>Membership Fees: $5,323M</RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 70, fontWeight: 700, color: NBE_COLORS.red, marginTop: 26 }}>Cross the card off completely.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b4.startFrame + s4[1].start} durationInFrames={s4[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s4[1].dur} entry="drop-up">
            <PnLStatement
              filingTag="RETAIL-ONLY STRIP OUT · FY2025"
              title="Ex-Membership Operating Income"
              period="FY Ended Aug 31, 2025"
              x={160}
              y={144}
              width={1600}
              startFrame={-60}
              framesPerRow={1}
              circleRowIndex={2}
              circleStartFrame={18}
              rows={[
                { label: "Reported Operating Income", value: "$10,383", pct: "100.0%" },
                { label: "Less: Membership Fees", value: "($5,323)", pct: "−51.3%", indent: true },
                { label: "Pure Retail Profit (Ex-Fees)", value: "$5,060", pct: "1.87%*", isTotal: true, highlightRed: true },
              ]}
              footnote="* $5,060M / $269,912M net merchandise sales = 1.87% operating margin."
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b4.startFrame + s4[2].start} durationInFrames={s4[2].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_02_cart.mp4" mode="split" side="left" startFrom={26} kicker="PURE RETAIL" markerNote="Razor thin">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 64, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05 }}>Moving mountains of groceries, tires &amp; TVs earned just $5.06B.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b4.startFrame + s4[3].start} durationInFrames={s4[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s4[3].dur} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 190, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 0.96 }}>
                  <RedPenWrap mode="circle" startFrame={12} durationFrames={12} strokeWidth={10} padX={34} padY={12}>1.87%</RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 72, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28 }}>Less than two cents kept per dollar scanned.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b4.startFrame + s4[4].start} durationInFrames={s4[4].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_04_shelves.mp4" mode="split" side="right" startFrom={18} kicker="THE FLIP" markerNote="Wait for this">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 82, right: 64, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 68, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05 }}>Now compare that 1.93% fee line to bottom-line profit.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* B5: share_reveal */}
      <Sequence from={b5.startFrame + s5[0].start} durationInFrames={s5[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[0].dur} entry="punch-zoom" punchAtFrame={26} punchBoost={0.04}>
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>1.93% OF REVENUE DELIVERED</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 196, fontWeight: 900, color: NBE_COLORS.red, lineHeight: 0.96, marginTop: 48 }}>
                  <RedPenWrap mode="circle" startFrame={22} durationFrames={12} strokeWidth={10} padX={34} padY={12}>51.3%</RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 70, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 52 }}>of total operating income!</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b5.startFrame + s5[1].start} durationInFrames={s5[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[1].dur} entry="drop-up">
            <MarkerChart
              title="The Membership Fee Leverage"
              subtitle="Membership Fees ($5.32B) as % of FY2025 Metrics"
              x={180}
              y={132}
              width={1540}
              height={810}
              maxValue={78}
              data={[
                { label: "% of Total Revenue", value: 1.93, displayValue: "1.93%" },
                { label: "% of Operating Income", value: 51.3, displayValue: "51.3%", isRed: true },
                { label: "% of Net Income ($8.10B)", value: 65.7, displayValue: "65.7%", isRed: true },
              ]}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b5.startFrame + s5[2].start} durationInFrames={s5[2].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_15_cash_fan.mp4" mode="split" side="left" kicker="NET INCOME SHARE" markerNote="65.7% of profit">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 64, top: 240 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.red }}>$5.32B ÷ $8.10B NET INCOME</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 128, fontWeight: 900, color: NBE_COLORS.red, marginTop: 12 }}>65.7%</div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, color: NBE_COLORS.inkSoft, marginTop: 10 }}>Net income attributable to Costco FY2025.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b5.startFrame + s5[3].start} durationInFrames={s5[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[3].dur} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: NBE_COLORS.ink, textAlign: "center", maxWidth: 1280 }}>
                In leaner retail years, that share climbed{" "}
                <RedPenWrap mode="highlighter" startFrame={12} durationFrames={12} color="rgba(255,212,59,0.75)">above 70%.</RedPenWrap>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b5.startFrame + s5[4].start} durationInFrames={s5[4].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s5[4].dur} entry="whip-right">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 92, fontWeight: 700, color: NBE_COLORS.red, transform: "rotate(-2deg)" }}>Software revenue. Zero software sales team.</div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* B6: renewal_grid */}
      <Sequence from={b6.startFrame + s6[0].start} durationInFrames={s6[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s6[0].dur} entry="drop-up">
            <div style={{ position: "absolute", left: 100, right: 100, top: 150 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>FY2025 MEMBERSHIP ENGINE · FORM 10-K</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30, marginTop: 36 }}>
                {[
                  { k: "PAID HOUSEHOLDS", v: "81.0M", red: false },
                  { k: "TOTAL CARDHOLDERS", v: "145.2M", red: false },
                  { k: "US & CANADA RENEWAL", v: "92.3%", red: true },
                  { k: "WORLDWIDE RENEWAL", v: "89.8%", red: false },
                ].map((m, i) => (
                  <div key={i} style={{ backgroundColor: m.red ? "#FFF9F8" : NBE_COLORS.receipt, border: `3px solid ${m.red ? NBE_COLORS.red : NBE_COLORS.ink}`, padding: "40px 48px" }}>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: m.red ? NBE_COLORS.red : NBE_COLORS.muted, letterSpacing: 2 }}>{m.k}</div>
                    <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 96, fontWeight: 900, color: m.red ? NBE_COLORS.red : NBE_COLORS.ink, marginTop: 10 }}>{m.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b6.startFrame + s6[1].start} durationInFrames={s6[1].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_07_crowd.mp4" mode="fullbleed" startFrom={30} kicker="RETENTION FORTRESS" badgeText="92.3% Renew" badgeSub="US & Canada paid households." />
      </Sequence>
      <Sequence from={b6.startFrame + s6[2].start} durationInFrames={s6[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s6[2].dur} entry="whip-left">
            <PhotoCutout src="media/nbe/card_cutout.png" x={110} y={240} width={640} startFrame={4} rotationDeg={-4} stickerBorderPx={12} />
            <div style={{ position: "absolute", left: 860, top: 280, right: 92 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.04 }}>Retail fills the parking lot.</div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 76, fontWeight: 700, color: NBE_COLORS.red, marginTop: 22 }}>Subscriptions build the empire.</div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b6.startFrame + s6[3].start} durationInFrames={s6[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s6[3].dur} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 4, color: NBE_COLORS.muted }}>NEXT: CHAPTER 05</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 88, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 14 }}>The Executive Tier &amp; Kirkland Multiplier</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
