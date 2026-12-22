import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CashFloatDiorama } from "../../../components/nbe/CashFloatDiorama";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenNote, RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { buildBeatSfx, evenSlices, getBeat, getEp01Chapter, wordCueLocal } from "./chapterHelpers";

export const brollDurationFrames = 1194;

export const Ep01Ch06CashFloat: React.FC = () => {
  const ch = getEp01Chapter("ch06");
  const b1 = getBeat(ch, "float_open");
  const b2 = getBeat(ch, "dio_calc");
  const b3 = getBeat(ch, "dpo_compare");
  const b4 = getBeat(ch, "deferred_fees");
  const b5 = getBeat(ch, "diorama_float");

  const s1 = evenSlices(b1.durationFrames, 5);
  const s2 = evenSlices(b2.durationFrames, 6);
  const s3 = evenSlices(b3.durationFrames, 7);
  const s4 = evenSlices(b4.durationFrames, 3);
  const b5Diorama = 280;
  const b5Broll = Math.floor((b5.durationFrames - b5Diorama) / 2);
  const b5Tail = b5.durationFrames - b5Diorama - b5Broll;

  const dipFourFive = b5.startFrame + Math.max(12, wordCueLocal(ch, b5, "four", 24));
  const sfxCues = buildBeatSfx(ch.beats, [
    { frame: b2.startFrame + s2[3].start + 12, src: "audio/ep01/sfx_marker_squeak.wav", volume: 0.42, durationFrames: 18 },
    { frame: b3.startFrame + s3[5].start + 10, src: "audio/ep01/sfx_cha_ching.wav", volume: 0.34, durationFrames: 26 },
    { frame: dipFourFive + 12, src: "audio/ep01/sfx_punch_hit.wav", volume: 0.46, durationFrames: 24 },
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
        silenceDips={[{ startFrame: Math.max(0, dipFourFive - 14), endFrame: dipFourFive + 2, fadeFrames: 4 }]}
        sfxCues={sfxCues}
      />

      {/* B1: float_open */}
      <Sequence from={b1.startFrame + s1[0].start} durationInFrames={s1[0].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_16_cargo_port.mp4" mode="fullbleed" startFrom={12} kicker="CHAPTER 06  ·  THE BALANCE SHEET" badgeText="Negative Float" badgeSub="Costco's sneakiest financial superpower." />
      </Sequence>
      <Sequence from={b1.startFrame + s1[1].start} durationInFrames={s1[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s1[1].dur} entry="drop-up">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center", maxWidth: 1260 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>MOST RETAILERS BLEED WORKING CAPITAL</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 18, lineHeight: 1.06 }}>
                  Borrow cash → Stock slow shelves → Pay suppliers early → Pray.
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b1.startFrame + s1[2].start} durationInFrames={s1[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s1[2].dur} entry="whip-right">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 96, fontWeight: 700, color: NBE_COLORS.red, transform: "rotate(-2deg)" }}>
                Costco runs that entire clock backward.
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b1.startFrame + s1[3].start} durationInFrames={s1[3].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_09_truck_aerial.mp4" mode="split" side="left" startFrom={24} kicker="FLIP TO THE LEDGER" markerNote="Cash first">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 64, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05 }}>Check inventory, accounts payable, and deferred fees.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b1.startFrame + s1[4].start} durationInFrames={s1[4].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s1[4].dur} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 40, fontWeight: 700, color: NBE_COLORS.ink, letterSpacing: 2 }}>
                DIO &nbsp;&nbsp;vs&nbsp;&nbsp; DPO &nbsp;&nbsp;+&nbsp;&nbsp; <span style={{ color: NBE_COLORS.red }}>DEFERRED FEES</span>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* B2: dio_calc */}
      <Sequence from={b2.startFrame + s2[0].start} durationInFrames={s2[0].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[0].dur} entry="drop-up">
            <PnLStatement
              filingTag="FY2025 BALANCE SHEET & COGS · FORM 10-K"
              title="Merchandise Inventory Velocity"
              period="As of Aug 31, 2025"
              x={160}
              y={144}
              width={1600}
              startFrame={-60}
              framesPerRow={1}
              circleRowIndex={1}
              circleStartFrame={18}
              rows={[
                { label: "Annual Merchandise Costs (COGS)", value: "$239,886", pct: "100%" },
                { label: "Year-End Merchandise Inventory", value: "$18,116", pct: "7.55%", isSubtotal: true, highlightRed: true },
                { label: "Inventory Turnover Rate", value: "13.2× / yr", pct: "27.6d DIO", isTotal: true },
              ]}
              footnote="DIO = ($18,116M / $239,886M) × 365 = 27.6 days."
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b2.startFrame + s2[1].start} durationInFrames={s2[1].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_10_truck_straight.mp4" mode="split" side="right" startFrom={16} kicker="FAST TURN" markerNote="13.2× every year">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 82, right: 64, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05 }}>Every pallet hits the floor and clears the register almost monthly.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b2.startFrame + s2[2].start} durationInFrames={s2[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[2].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.muted }}>ANNUAL INVENTORY TURNS</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 182, fontWeight: 900, color: NBE_COLORS.ink }}>13.2×</div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.red, marginTop: 18 }}>Nearly $240B cycled through $18.1B of stock.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b2.startFrame + s2[3].start} durationInFrames={s2[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s2[3].dur} entry="whip-left">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>DAYS INVENTORY OUTSTANDING (DIO)</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 190, fontWeight: 900, color: NBE_COLORS.red, marginTop: 48 }}>
                  <RedPenWrap mode="circle" startFrame={12} durationFrames={12} strokeWidth={10} padX={34} padY={12}>27.6d</RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 48 }}>Landing → Checkout register.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b2.startFrame + s2[4].start} durationInFrames={s2[4].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_05_forklift.mp4" mode="split" side="left" startFrom={28} kicker="FLOOR SPEED" markerNote="Out fast">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 64, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.05 }}>No dust collecting in back aisles.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b2.startFrame + s2[5].start} durationInFrames={s2[5].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_06_card.mp4" mode="fullbleed" startFrom={24} kicker="IMMEDIATE SETTLEMENT" badgeText="Days, Not Months" badgeSub="Debit, cash & cards clear instantly." />
      </Sequence>

      {/* B3: dpo_compare */}
      <Sequence from={b3.startFrame + s3[0].start} durationInFrames={s3[0].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_13_office_ledger.mp4" mode="split" side="left" startFrom={14} kicker="ACCOUNTS PAYABLE" markerNote="Look right beside it">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 78, right: 64, top: 250 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.red }}>OWED TO SUPPLIERS</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 120, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 12 }}>$19.78B</div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted, marginTop: 10 }}>FY2025 Year-End Accounts Payable</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b3.startFrame + s3[1].start} durationInFrames={s3[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[1].dur} entry="drop-up">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.muted }}>DAYS PAYABLE OUTSTANDING (DPO)</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 184, fontWeight: 900, color: NBE_COLORS.ink }}>30.1d</div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 26, color: NBE_COLORS.muted, marginTop: 12 }}>($19,783M ÷ $239,886M) × 365 days</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b3.startFrame + s3[2].start} durationInFrames={s3[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[2].dur} entry="whip-right">
            <div style={{ position: "absolute", left: 140, right: 140, top: 200 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>NAPKIN CASH-CONVERSION CYCLE</div>
              <div style={{ marginTop: 48, display: "flex", flexDirection: "column", gap: 38 }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.ink }}>COLLECT FROM SHOPPER (DIO): 27.6 DAYS</div>
                  <div style={{ width: "74%", height: 54, backgroundColor: NBE_COLORS.ink, marginTop: 12 }} />
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.red }}>PAY SUPPLIER INVOICE (DPO): 30.1 DAYS</div>
                  <div style={{ width: "84%", height: 54, backgroundColor: NBE_COLORS.red, marginTop: 12 }} />
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b3.startFrame + s3[3].start} durationInFrames={s3[3].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[3].dur} entry="punch-zoom">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 162, fontWeight: 900, color: NBE_COLORS.red }}>
                  <RedPenWrap mode="circle" startFrame={12} durationFrames={12} strokeWidth={10} padX={34} padY={12}>−2.5 Days</RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 70, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 48 }}>Paid BEFORE owing the vendor a dime.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b3.startFrame + s3[4].start} durationInFrames={s3[4].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_14_cash_bills.mp4" mode="fullbleed" startFrom={22} kicker="NEGATIVE WORKING CAPITAL" badgeText="$1.67B Float" badgeSub="Pure supplier-funded cash." />
      </Sequence>
      <Sequence from={b3.startFrame + s3[5].start} durationInFrames={s3[5].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[5].dur} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.muted }}>$19.78B AP − $18.12B INVENTORY</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 172, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 12 }}>$1.67B</div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.red, marginTop: 16 }}>Zero-interest supplier float.</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b3.startFrame + s3[6].start} durationInFrames={s3[6].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s3[6].dur} entry="whip-left">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 84, fontWeight: 900, color: NBE_COLORS.ink }}>And we haven&apos;t stacked prepaid fees yet.</div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* B4: deferred_fees */}
      <Sequence from={b4.startFrame + s4[0].start} durationInFrames={s4[0].dur}>
        <SplitFootageDesk src="media/ep01/broll/broll_15_cash_fan.mp4" mode="split" side="right" startFrom={20} kicker="UPFRONT CASH" markerNote="81M households prepay">
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 82, right: 64, top: 240 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.red }}>DEFERRED MEMBERSHIP FEES</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 126, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 12 }}>$2.85B</div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, color: NBE_COLORS.inkSoft, marginTop: 10 }}>Unearned cash sitting on the balance sheet.</div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
      <Sequence from={b4.startFrame + s4[1].start} durationInFrames={s4[1].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s4[1].dur} entry="drop-up">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.muted }}>STACK BOTH LEVERS TOGETHER</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 106, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 18 }}>
                  $1.67B + $2.85B = <span style={{ color: NBE_COLORS.red }}>$4.52B</span>
                </div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={b4.startFrame + s4[2].start} durationInFrames={s4[2].dur}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={s4[2].dur} entry="whip-left">
            <MarkerChart
              title="Total Interest-Free Working Capital Float"
              subtitle="Costco FY2025 Form 10-K Balance Sheet ($ Billions)"
              x={180}
              y={132}
              width={1120}
              height={800}
              maxValue={5.4}
              data={[
                { label: "Supplier Float (AP−Inv)", value: 1.67, displayValue: "$1.67B" },
                { label: "Deferred Fees", value: 2.85, displayValue: "$2.85B" },
                { label: "Combined Float", value: 4.52, displayValue: "$4.52B", isRed: true },
              ]}
            />
            <RedPenNote text={"0% interest.\nSelf-funding\nempire."} x={1350} y={320} startFrame={22} fontSize={78} rotationDeg={-3} maxWidth={460} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* B5: diorama_float (3D Set-Piece #2) */}
      <Sequence from={b5.startFrame} durationInFrames={b5Diorama}>
        <CashFloatDiorama width={1920} height={1080} startFrame={0} sweepDurationFrames={b5Diorama} />
      </Sequence>
      <Sequence from={b5.startFrame + b5Diorama} durationInFrames={b5Broll}>
        <SplitFootageDesk src="media/ep01/broll/broll_01_warehouse.mp4" mode="fullbleed" startFrom={18} kicker="BUILT WITH FRONTED CASH" badgeText="~$4.52B Float" badgeSub="Before breaking ground on the next store." />
      </Sequence>
      <Sequence from={b5.startFrame + b5Diorama + b5Broll} durationInFrames={b5Tail}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={b5Tail} entry="desk-settle">
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 4, color: NBE_COLORS.muted }}>FINAL CHAPTER: 07</div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 88, fontWeight: 900, color: NBE_COLORS.ink, marginTop: 14 }}>Stress-Testing the Machine</div>
              </div>
            </AbsoluteFill>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
