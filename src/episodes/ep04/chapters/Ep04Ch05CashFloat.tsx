import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  buildBeatSfx,
  getBeat,
  getEp04Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH05 = getEp04Chapter("ch05");
const B1 = getBeat(CH05, "float_setup");
const B2 = getBeat(CH05, "ap_vs_inv");
const B3 = getBeat(CH05, "q3_116b");

const S1 = sliceSubShots(B1, 145);
const S2 = sliceSubShots(B2, 145);
const S3 = sliceSubShots(B3, 146);

/** Exact sum of fullbleed & split B-roll <Sequence> durations in ch05 (B1: 79+117+91+105=392, B2: 100+128=228, B3: 88+85+107+123+115=518). */
export const brollDurationFrames = 1138;

/**
 * EP04 Chapter 5 — The $116B Negative Working-Capital Bank (2578f / 85.93s).
 * Beats: float_setup, ap_vs_inv, q3_116b.
 */
export const Ep04Ch05CashFloat: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: 10, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.24, durationFrames: 26 },
    { frame: B1.startFrame + S1[1].startFrame + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.36, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 14, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.36, durationFrames: 18 },
    { frame: B1.startFrame + S1[5].startFrame + 12, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 8, src: "audio/sfx/paper_snap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.32, durationFrames: 42 },
    { frame: B2.startFrame + S2[2].startFrame + 66, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.38, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 12, src: "audio/sfx/seismic_impact.wav", volume: 0.4, durationFrames: 28 },
    { frame: B3.startFrame + S3[1].startFrame + 18, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.3, durationFrames: 20 },
    { frame: B3.startFrame + S3[3].startFrame + 12, src: "audio/sfx/sub_drop.wav", volume: 0.38, durationFrames: 26 },
    { frame: B3.startFrame + S3[5].startFrame + 10, src: "audio/sfx/seismic_impact.wav", volume: 0.42, durationFrames: 28 },
    { frame: B3.startFrame + S3[6].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.32, durationFrames: 42 },
    { frame: B3.startFrame + S3[8].startFrame + 10, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.4, durationFrames: 22 },
    { frame: B3.startFrame + S3[9].startFrame + 14, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.36, durationFrames: 18 },
    { frame: B3.startFrame + S3[11].startFrame + 10, src: "audio/sfx/chapter_sting.wav", volume: 0.32, durationFrames: 46 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 378, endFrame: 396, fadeFrames: 5 }, // Before "exact same float game"
          { startFrame: B2.startFrame + 376, endFrame: B2.startFrame + 394, fadeFrames: 5 }, // Before "$83.58B"
          { startFrame: B3.startFrame + 376, endFrame: B3.startFrame + 394, fadeFrames: 5 }, // Before "$116.08B"
          { startFrame: B3.startFrame + 802, endFrame: B3.startFrame + 820, fadeFrames: 5 }, // Before "$137.8B"
          { startFrame: B3.startFrame + 1104, endFrame: B3.startFrame + 1122, fadeFrames: 5 }, // Before "$1.24T"
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: float_setup (732f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_11_card_cash.mp4"
          mode="fullbleed"
          kicker="CHAPTER 05  ·  CASH TIMING"
          startFrom={0}
          brightness={1.06}
          contrast={1.08}
          badgeText="FREE FLOAT"
          badgeSub="Before cloud or ads even start."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S1[1].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, top: 170, maxWidth: 960 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>
                NEGATIVE WORKING CAPITAL
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 98, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 22 }}>
                A staggering cash timing trick.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red, marginTop: 26, transform: "rotate(-1.8deg)" }}>
                Collect today. Pay later.
              </div>
            </div>
            <PhotoCutout
              src="media/ep04/ep04_thumb_zine_cutout.png"
              x={1140}
              y={170}
              width={620}
              startFrame={8}
              rotationDeg={-4}
              stickerBorderPx={10}
            />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_03_conveyor.mp4"
          mode="split"
          side="left"
          kicker="DEJA VU  ·  EP01 & EP03"
          markerNote="Same play. Bigger pipe."
          startFrom={10}
          brightness={1.12}
          contrast={1.07}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 66, right: 66, top: 150 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
                FLOAT PLAYBOOK CALLBACK
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 28, marginTop: 38 }}>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.ink}`, padding: "26px 32px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: NBE_COLORS.muted }}>EP01 · COSTCO</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 6 }}>
                    Membership cash upfront
                  </div>
                </div>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.ink}`, padding: "26px 32px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: NBE_COLORS.muted }}>EP03 · AIRLINES</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 6 }}>
                    ~$50B unredeemed tickets
                  </div>
                </div>
                <div style={{ backgroundColor: NBE_COLORS.red, border: `3px solid ${NBE_COLORS.ink}`, padding: "26px 32px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: "rgba(255,255,255,0.88)" }}>EP04 · AMAZON</div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: "#FFFFFF", marginTop: 6 }}>
                    Retail supplier float
                  </div>
                </div>
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S1[3].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 230, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: "rgba(255,255,255,0.9)" }}>
                THE EXACT SAME FLOAT GAME
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 28 }}>
                AIM IT AT{" "}
                <RedPenWrap mode="circle" startFrame={16} durationFrames={12} color="#111111" strokeWidth={8} padX={28} padY={12}>
                  SUPPLIERS
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 40, transform: "rotate(-1.5deg)" }}>
                Wait until you see the balance-sheet spread.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_11_card_cash.mp4"
          mode="fullbleed"
          kicker="DAY 0  ·  YOU TAP BUY NOW"
          startFrom={90}
          brightness={1.06}
          contrast={1.08}
          badgeText="CARD SETTLES IN DAYS"
          badgeSub="Cash lands in Amazon's bank first."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[5].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 150 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.8, color: NBE_COLORS.red }}>
                THE SUPPLIER TIMING GAP
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 58, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 14 }}>
                Who actually finances the warehouse?
              </div>
              <div style={{ display: "flex", alignItems: "stretch", gap: 28, marginTop: 64 }}>
                <div style={{ flex: 1, backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.ink}`, padding: "40px 32px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, color: NBE_COLORS.muted }}>DAY 0</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 12 }}>
                    BUY NOW
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, color: NBE_COLORS.inkSoft, marginTop: 16 }}>
                    Shopper taps checkout on phone.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", fontFamily: NBE_FONTS.mono, fontSize: 54, fontWeight: 700, color: NBE_COLORS.red }}>→</div>
                <div style={{ flex: 1, backgroundColor: NBE_COLORS.ink, border: `3px solid ${NBE_COLORS.ink}`, padding: "40px 32px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, color: NBE_COLORS.barGrey }}>DAYS LATER</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 700, color: "#FFFFFF", marginTop: 12 }}>
                    CASH IN
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, color: NBE_COLORS.barGrey, marginTop: 16 }}>
                    Card clears &amp; inventory turns fast.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", fontFamily: NBE_FONTS.mono, fontSize: 54, fontWeight: 700, color: NBE_COLORS.red }}>→</div>
                <div style={{ flex: 1, backgroundColor: NBE_COLORS.red, border: `3px solid ${NBE_COLORS.ink}`, padding: "40px 32px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, color: "rgba(255,255,255,0.88)" }}>WEEKS / MONTHS LATER</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 700, color: "#FFFFFF", marginTop: 12 }}>
                    PAY SUPPLIER
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, color: "rgba(255,255,255,0.92)", marginTop: 16 }}>
                    Accounts payable sits idle at 0%.
                  </div>
                </div>
              </div>
              <div style={{ marginTop: 48, fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.muted, letterSpacing: 1.2 }}>
                MECHANISM: ILLUSTRATIVE WORKING-CAPITAL TIMING · EXACT BALANCES NEXT
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_05_warehouse_aisle.mp4"
          mode="split"
          side="right"
          kicker="LEAN INVENTORY"
          markerNote="Sold before the bill hits."
          startFrom={10}
          brightness={1.08}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 64, top: 210 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                THE GAP
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 22 }}>
                Every extra week between cash in &amp; cash out is a free bank loan.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: ap_vs_inv (570f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S2[0].durationFrames} entry="whip-right" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 220 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>
                AMZN  ·  CONSOLIDATED BALANCE SHEET
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 108, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 24 }}>
                Two lines inside the FY2025 Form 10-K.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, color: NBE_COLORS.barGrey, marginTop: 32 }}>
                PERIOD ENDED DEC 31, 2025  ·  ACCOUNTS PAYABLE vs INVENTORIES
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_05_warehouse_aisle.mp4"
          mode="fullbleed"
          kicker="FY2025 FORM 10-K  ·  INVENTORIES"
          startFrom={95}
          brightness={1.08}
          contrast={1.06}
          badgeText="$38.33B"
          badgeSub="Everything sitting on shelves."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[2].durationFrames} entry="desk-settle" fromScale={1.0} toScale={1.035}>
            <PnLStatement
              filingTag="SEC FORM 10-K  ·  BALANCE SHEET EXCERPT"
              title="Working-Capital Float Gap"
              period="DEC 31, 2025"
              x={140}
              y={145}
              width={1180}
              rotationDeg={-0.6}
              framesPerRow={14}
              circleRowIndex={2}
              circleStartFrame={64}
              rows={[
                { label: "Accounts payable (owed to suppliers)", value: "$121.91B", numericValue: 121.91, prefix: "$", suffix: "B", decimals: 2, pct: "100%" },
                { label: "Less: Inventories held on shelves", value: "−$38.33B", pct: "−31.4%", indent: true },
                { label: "Derived AP − Inventory Float", value: "$83.58B", numericValue: 83.58, prefix: "$", suffix: "B", decimals: 2, pct: "68.6%", isTotal: true, highlightRed: true },
              ]}
              footnote="SOURCE: AMZN FY2025 Form 10-K (filed 2026-02-06). Float = Accounts payable ($121.909B) − Inventories ($38.325B)."
            />
            <PhotoCutout
              src="media/ep04/prime_box_cutout.png"
              x={1375}
              y={260}
              width={400}
              startFrame={16}
              rotationDeg={6}
              stickerBorderPx={9}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_11_card_cash.mp4"
          mode="split"
          side="left"
          kicker="FY2025 SUPPLIER GAP"
          markerNote="3.18× bigger than inventory."
          startFrom={40}
          brightness={1.06}
          contrast={1.08}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 64, top: 195 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                SUBTRACT INVENTORY FROM PAYABLES
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 54, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 42, lineHeight: 1.35 }}>
                <div>$121.91B <span style={{ fontSize: 22, color: NBE_COLORS.muted }}>AP</span></div>
                <div style={{ borderBottom: `4px solid ${NBE_COLORS.ink}`, paddingBottom: 18 }}>
                  − $38.33B <span style={{ fontSize: 22, color: NBE_COLORS.muted }}>INV</span>
                </div>
                <div style={{ color: NBE_COLORS.red, fontSize: 78, marginTop: 22 }}>$83.58B</div>
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S2[4].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, top: 205 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: "rgba(255,255,255,0.9)" }}>
                ZERO-INTEREST SUPPLIER FLOAT  ·  FY2025
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 198, fontWeight: 800, color: "#FFFFFF", letterSpacing: -5, lineHeight: 0.94, marginTop: 18 }}>
                <AnimatedNumberRoll from={38.33} to={83.58} startFrame={4} durationFrames={22} prefix="$" suffix="B" decimals={2} />
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 24, transform: "rotate(-1.8deg)" }}>
                Quietly funding the empire at 0% interest.
              </div>
            </div>
            <ForensicStamp
              topLabel="DERIVED RATIO"
              text="0% INTEREST"
              subLabel="AP − INV · FY2025 10-K"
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

      {/* ==================== BEAT 3: q3_116b (1276f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_03_conveyor.mp4"
          mode="fullbleed"
          kicker="NINE MONTHS LATER  ·  Q3 2026 FORM 10-Q"
          startFrom={95}
          brightness={1.12}
          contrast={1.06}
          badgeText="SEPT 30, 2026"
          badgeSub="The spread widened dramatically."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[1].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.035}>
            <MarkerChart
              title="Payables Outran Inventory"
              subtitle="CHRONOLOGICAL · FY2025 10-K → Q3 2026 10-Q (USD BILLIONS)"
              x={150}
              y={128}
              width={1620}
              height={760}
              maxValue={200}
              seed={51}
              data={[
                { label: "FY25 Inv", value: 38.33, displayValue: "$38.3B" },
                { label: "FY25 AP", value: 121.91, displayValue: "$121.9B" },
                { label: "Q3-26 Inv", value: 42.63, displayValue: "$42.6B" },
                { label: "Q3-26 AP", value: 158.72, displayValue: "$158.7B", isRed: true },
              ]}
            />
            <div style={{ position: "absolute", left: 150, bottom: 72, fontFamily: NBE_FONTS.mono, fontSize: 16, color: NBE_COLORS.muted }}>
              SOURCE: AMZN FY2025 Form 10-K &amp; Q3 2026 Form 10-Q (filed 2026-10-30).
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_05_warehouse_aisle.mp4"
          mode="fullbleed"
          kicker="Q3 2026  ·  INVENTORIES"
          startFrom={120}
          brightness={1.08}
          contrast={1.06}
          badgeText="$42.63B"
          badgeSub="Up only +$4.3B in 9 months."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[3].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 205, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>
                ACCOUNTS PAYABLE  ·  Q3 2026 FORM 10-Q
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 186, fontWeight: 800, color: "#FFFFFF", letterSpacing: -4, lineHeight: 0.96, marginTop: 28 }}>
                <RedPenWrap mode="circle" startFrame={14} durationFrames={12} color={NBE_COLORS.red} strokeWidth={9} padX={30} padY={10}>
                  <AnimatedNumberRoll from={121.91} to={158.72} startFrame={4} durationFrames={20} prefix="$" suffix="B" decimals={2} />
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 26, color: NBE_COLORS.barGrey, marginTop: 34 }}>
                +$36.81B MORE SUPPLIER BILLS IN JUST 9 MONTHS
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_11_card_cash.mp4"
          mode="split"
          side="right"
          kicker="Q3 2026 FLOAT MATH"
          markerNote="+$32.5B jump in 9 months!"
          startFrom={120}
          brightness={1.06}
          contrast={1.08}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 64, top: 190 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                DERIVED AP − INVENTORY
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 54, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 42, lineHeight: 1.35 }}>
                <div>$158.72B <span style={{ fontSize: 22, color: NBE_COLORS.muted }}>AP</span></div>
                <div style={{ borderBottom: `4px solid ${NBE_COLORS.ink}`, paddingBottom: 18 }}>
                  − $42.63B <span style={{ fontSize: 22, color: NBE_COLORS.muted }}>INV</span>
                </div>
                <div style={{ color: NBE_COLORS.red, fontSize: 78, marginTop: 22 }}>$116.08B</div>
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S3[5].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.05}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 215, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: "rgba(255,255,255,0.92)" }}>
                DERIVED SUPPLIER FLOAT  ·  SEPT 30, 2026
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 210, fontWeight: 800, color: "#FFFFFF", letterSpacing: -5, lineHeight: 0.94, marginTop: 18 }}>
                $116.08B
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 26, transform: "rotate(-1.2deg)" }}>
                And we have not even stacked Prime &amp; gift cards yet.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[6].durationFrames} entry="desk-settle" fromScale={1.0} toScale={1.03}>
            <ThermalReceipt
              header="OTHER PEOPLE'S CASH"
              subHeader="Q3 2026 FORM 10-Q  //  DERIVED STACK"
              x={210}
              y={116}
              width={660}
              rotationDeg={-1.8}
              framesPerLine={12}
              highlightIndex={2}
              highlightStartFrame={42}
              circleIndex={2}
              circleStartFrame={48}
              items={[
                { label: "AP − Inventory Float", price: "$116.08B", sublabel: "$158.715B AP − $42.632B Inv" },
                { label: "Unearned Revenue", price: "+$21.71B", sublabel: "Prepaid Prime & gift cards" },
                { label: "TOTAL FREE FLOAT", price: "$137.79B", sublabel: "Before borrowing $1 on Wall St." },
              ]}
              footer="AMZN Q3 2026 10-Q (2026-09-30)"
            />
            <div style={{ position: "absolute", left: 1000, right: 96, top: 270 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                STACK ONE MORE LAYER
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 18 }}>
                $21.71B in prepaid Prime &amp; gift cards.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 56, fontWeight: 700, color: NBE_COLORS.red, marginTop: 26, transform: "rotate(-2deg)" }}>
                Customers lend upfront too.
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_03_conveyor.mp4"
          mode="split"
          side="left"
          kicker="UNEARNED REVENUE  ·  Q3 2026"
          markerNote="Cash before delivery."
          startFrom={30}
          brightness={1.12}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 64, top: 155 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
                PREPAID PRIME + GIFT CARDS
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 112, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 20 }}>
                $21.71B
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, color: NBE_COLORS.muted, marginTop: 12 }}>
                UP FROM $20.58B AT FY25 YEAR-END
              </div>
            </div>
            <PhotoCutout
              src="media/ep04/prime_box_cutout.png"
              x={250}
              y={470}
              width={390}
              startFrame={10}
              rotationDeg={-5}
              stickerBorderPx={9}
            />
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[8].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 175, textAlign: "center" }}>
              <div style={{ display: "inline-block", marginBottom: 22 }}>
                <RedPenWrap mode="x-strike" startFrame={6} durationFrames={12} color={NBE_COLORS.red} strokeWidth={5.5} padX={16} padY={6}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 38, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.barGrey, whiteSpace: "nowrap" }}>
                    WALL ST. BANK LOAN?
                  </span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 196, fontWeight: 800, color: "#FFFFFF", letterSpacing: -5, lineHeight: 0.94 }}>
                <AnimatedNumberRoll from={116.08} to={137.79} startFrame={6} durationFrames={20} prefix="$" suffix="B" decimals={2} />
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red, marginTop: 26, letterSpacing: 1.5 }}>
                OTHER PEOPLE&apos;S CASH — BEFORE $1 BORROWED.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[9].startFrame} durationInFrames={S3[9].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[9].durationFrames} entry="whip-right" fromScale={1.0} toScale={1.035}>
            <MarkerChart
              title="The Float Compounded in 2026"
              subtitle="CHRONOLOGICAL · FY2025 → Q3 2026 (USD BILLIONS)"
              x={190}
              y={128}
              width={1540}
              height={760}
              maxValue={175}
              seed={77}
              data={[
                { label: "FY25 Float", value: 83.58, displayValue: "$83.6B" },
                { label: "Q3-26 Float", value: 116.08, displayValue: "$116.1B" },
                { label: "+Unearned", value: 137.79, displayValue: "$137.8B", isRed: true },
              ]}
            />
            <div style={{ position: "absolute", left: 190, bottom: 72, fontFamily: NBE_FONTS.mono, fontSize: 16, color: NBE_COLORS.muted }}>
              DERIVED: Float = AP − Inv. +Unearned adds $21.708B Unearned Revenue (Q3 2026 Form 10-Q).
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[10].startFrame} durationInFrames={S3[10].durationFrames}>
        <SplitFootageDesk
          src="media/ep04/broll/broll_11_card_cash.mp4"
          mode="fullbleed"
          kicker="BALANCE SHEET SCALE  ·  Q3 2026"
          startFrom={5}
          brightness={1.06}
          contrast={1.08}
          badgeText="$1.24T ASSETS"
          badgeSub="Up from $818.0B at FY25 end."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[11].startFrame} durationInFrames={S3[11].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S3[11].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, top: 195, maxWidth: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: "rgba(255,255,255,0.9)" }}>
                TOTAL ASSETS  ·  Q3 2026 FORM 10-Q
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 204, fontWeight: 800, color: "#FFFFFF", letterSpacing: -5, lineHeight: 0.94, marginTop: 18 }}>
                $1.24T
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 26, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 22 }}>
                $818.04B (FY25)  →  $1,243.39B (Q3-26)
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 60, fontWeight: 700, color: "#FFFFFF", marginTop: 22, transform: "rotate(-1.5deg)" }}>
                Next: the real profit boss inside Amazon.
              </div>
            </div>
            <PhotoCutout
              src="media/ep04/ep04_thumb_zine_cutout.png"
              x={1160}
              y={175}
              width={600}
              startFrame={6}
              rotationDeg={4}
              stickerBorderPx={10}
            />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
