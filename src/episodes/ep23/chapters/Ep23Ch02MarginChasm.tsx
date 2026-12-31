import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerSplitBar, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep23Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp23Chapter, sliceSubShots } from "./chapterHelpers";

const CH02 = getEp23Chapter("ch02");
const B1 = getBeat(CH02, "two_businesses"); // 0..521 (521f)
const B2 = getBeat(CH02, "burger_cost_drag"); // 521..1276 (755f)
const B3 = getBeat(CH02, "landlord_margin_explosion"); // 1276..1971 (695f)
const B4 = getBeat(CH02, "chipotle_peer_check"); // 1971..2548 (577f)

const S1 = sliceSubShots(B1, 132); // [131, 130, 130, 130]
const S2 = sliceSubShots(B2, 132); // [126, 126, 126, 126, 126, 125]
const S3 = sliceSubShots(B3, 132); // [116, 116, 116, 116, 116, 115]
const S4 = sliceSubShots(B4, 132); // [116, 116, 115, 115, 115]

/**
 * 10 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](131, broll_04_patty_grill) + S1[2](130, broll_05_fryer_basket)
 * + S2[1](126, broll_01_fries_scoop) + S2[3](126, broll_02_takeout_bags) + S2[5](125, broll_16_empty_dining)
 * + S3[1](116, broll_09_keys_handoff) + S3[3](116, broll_12_cash_payout) + S3[5](115, broll_06_suburban_corner)
 * + S4[1](116, broll_03_burger_fries) + S4[3](115, broll_11_dollar_macro)
 * = 1216f (47.7% of 2548f).
 */
export const brollDurationFrames = 1216;

export const Ep23Ch02MarginChasm: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 16, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: two_businesses (0..521) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_04_patty_grill.mp4"
          mode="fullbleed"
          kicker="CHAPTER 02 · TWO OPPOSITE ENGINES UNDER ONE ROOF"
          badgeText="COMPANY KITCHENS: $9.7B"
          badgeSub="McDonald's still runs roughly 2,000 stores directly — ringing up $9.7B in burgers and fries."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/burger_cutout.png"
            label="~2,000 HQ STORES"
            sublabel="Grills, staff & beef"
            position="top-right"
            startFrame={10}
            durationFrames={108}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={211}>
            <SafeKicker label="SIDE-BY-SIDE LEDGER · ONE COMPANY, TWO ECONOMIES" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="DIVISION A · COMPANY KITCHENS (2,039 STORES)"
              leftValue={9.69}
              leftPrefix="$"
              leftSuffix="B"
              leftDecimals={2}
              leftSub="Pays beef, buns, payroll & repairs → keeps just $1.42B (14.7%)"
              unitCount={12}
              unitShape="box"
              rightEyebrow="DIVISION B · FRANCHISED LANDLORD"
              rightStat="$16.55B"
              rightSub="Rent ($10.44B) + Royalties ($6.02B) → keeps $13.93B (84.2%)"
              rightCutoutSrc="media/nbe/house_key_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="FY2025 10-K" text="MCD Consolidated Statement of Income (p. 41)" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_05_fryer_basket.mp4"
          mode="fullbleed"
          kicker="DIVISION A · THE GRITTY DAILY KITCHEN BILLS"
          badgeText="BREAKFAST TO LATE NIGHT"
          badgeSub="Running commercial kitchens burns cash across food, paper, payroll, and repairs."
          brightness={1.08}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={214}>
            <SafeKicker label="COMPANY-OWNED RESTAURANTS · AUDITED FY2025 P&L" tone="red" />
            <PnLStatement
              filingTag="MCD FY2025 FORM 10-K · PAGE 41"
              title="COMPANY-OPERATED KITCHENS (~2,039 STORES)"
              period="FY2025 AUDITED COST STRUCTURE"
              unitNote="USD MILLIONS"
              rows={[
                { label: "Company-Operated Food & Drink Sales", value: "$9,690M", pct: "100.0%" },
                { label: "Food & Paper Costs", value: "-$3,006M", pct: "-31.0%", indent: true },
                { label: "Payroll & Employee Benefits", value: "-$2,905M", pct: "-30.0%", indent: true },
                { label: "Occupancy & Other Kitchen Operating Costs", value: "-$2,358M", pct: "-24.3%", indent: true },
                { label: "COMPANY-OWNED STORE MARGIN", value: "$1,422M", pct: "14.7%", isTotal: true, highlightRed: true },
              ]}
              circleRowIndex={4}
              circleStartFrame={12}
              startFrame={-8}
              x={160}
              y={192}
              width={1580}
            />
            <SourceBadge tag="10-K P. 41" text="Company-Operated Expenses: $8,269M on $9,690M Sales" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: burger_cost_drag (521..1276) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={221}>
              <SafeKicker label="THE KITCHEN COST WATERFALL · FY2025" tone="red" />
              <MarkerWaterfallChart
                title="WHERE *$9.69B* OF BURGER SALES EVAPORATE"
                subtitle="MCD company-operated restaurant P&L waterfall (USD billions · FY2025 10-K)"
                steps={[
                  { label: "Burger Sales", delta: 9.69, displayValue: "$9.69B", kind: "start" },
                  { label: "Food & Paper", delta: -3.01, displayValue: "-$3.01B", kind: "negative" },
                  { label: "Crew Payroll", delta: -2.91, displayValue: "-$2.91B", kind: "negative" },
                  { label: "Rent & Repairs", delta: -2.36, displayValue: "-$2.36B", kind: "negative" },
                  { label: "Store Margin", delta: 1.42, displayValue: "$1.42B", kind: "total", isRed: true },
                ]}
                x={88}
                y={186}
                width={1744}
                height={720}
                startFrame={2}
              />
              <SourceBadge tag="COST DRAG" text="85.3% consumed inside the kitchen before HQ G&A" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_01_fries_scoop.mp4"
          mode="fullbleed"
          kicker="BEEF, OIL, POTATOES & PAPER WRAPPERS"
          badgeText="$3.01B FOOD & PAPER"
          badgeSub="Raw ingredients and wrappers alone wipe out 31% right off the top of burger sales."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="COMPANY KITCHEN DRAG"
            unitLabel="FY2025 (USD BILLIONS)"
            bars={[
              { label: "Food & Paper", value: 3.01, displayValue: "$3.01B" },
              { label: "Crew Payroll", value: 2.91, displayValue: "$2.91B" },
              { label: "Margin Kept", value: 1.42, displayValue: "$1.42B (14.7%)", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={223}>
            <SafeKicker label="MIDNIGHT REGISTER REALITY · SLIM 15% MARGIN" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 214, width: 1090 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                $9.7B In Food Sales Leaves Barely $1.4B.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.95)", marginTop: 20, lineHeight: 1.06 }}>
                And U.S. company-owned store profit fell 14% last year as food &amp; wage inflation squeezed the kitchen!
              </div>
              <div style={{ marginTop: 34 }}>
                <SplitFlapCounterNBE
                  label="COMPANY KITCHEN TOP LINE → STORE MARGIN"
                  fromValue="$9.69B SALES"
                  toValue="$1.42B KEPT"
                  flipFrame={12}
                  flipDuration={14}
                  tone="ink"
                  width={760}
                  fontSize={64}
                />
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <HeroMetricCard tag="U.S. COMPANY STORES (FY25)" sub="Fell from $419M → $360M YoY" accent="ink" width={490}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>-14%</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/red_fries_cutout.png"
              tag="THIN KITCHEN ECONOMICS"
              caption="Before corporate G&A, company-run restaurants barely clear 14.7% margin."
              left={88}
              bottom={124}
              width={700}
            />
            <SourceBadge tag="MCD 10-K" text="U.S. Company-Owned Margin: $360M vs $419M FY24 (p. 24)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_02_takeout_bags.mp4"
          mode="fullbleed"
          kicker="WAGE & BEEF PRESSURE · U.S. STORES"
          badgeText="U.S. STORE PROFIT -14%"
          badgeSub="Rising beef costs and crew wages squeeze kitchen operators directly."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={225}>
            <SafeKicker label="UNIT ECONOMICS PER $1.00 OF BURGERS" tone="red" />
            <ThermalReceipt
              header="COMPANY-OWNED STORE · $1.00 SALE"
              subHeader="FY2025 AUDITED COST PER DOLLAR"
              items={[
                { label: "Beef, Buns, Fries & Paper", price: "-$0.31" },
                { label: "Crew Wages & Benefits", price: "-$0.30" },
                { label: "Utilities, Rent & Repairs", price: "-$0.24" },
                { label: "Left Before Corporate Overhead", price: "$0.15", sublabel: "14.7¢ store margin" },
              ]}
              footer="GRILLING DINNER IS BRUTAL, LOW-MARGIN WORK"
              circleIndex={3}
              circleStartFrame={12}
              printStartFrame={-8}
              framesPerLine={4}
              x={108}
              y={186}
              width={580}
            />
            <div style={{ position: "absolute", left: 760, top: 236, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.04 }}>
                85 Cents Gone Before Midnight.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 22, lineHeight: 1.08 }}>
                Every extra dollar of beef or overtime eats straight into that thin 15-cent sliver!
              </div>
              <div style={{ position: "relative", marginTop: 34, height: 220 }}>
                <ForensicStamp
                  topLabel="DIVISION A VERDICT"
                  text="14.7% MARGIN"
                  subLabel="HIGH HEADACHE · LOW RETURN"
                  x={0}
                  y={16}
                  width={540}
                  rotationDeg={-2.5}
                  startFrame={10}
                />
              </div>
            </div>
            <SourceBadge tag="UNIT MATH" text="MCD FY2025 10-K Company-Owned Segment" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_16_empty_dining.mp4"
          mode="fullbleed"
          kicker="NOW LOOK ONE LINE HIGHER ON THE FILING"
          badgeText="ONE LINE HIGHER..."
          badgeSub="Step out of the kitchen and check the franchised landlord line right above it."
          brightness={1.06}
        />
      </Sequence>

      {/* ==================== BEAT 3: landlord_margin_explosion (1276..1971) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={231}>
              <SafeKicker label="THE 5.7× MARGIN CHASM · FY2025 SEC FILING" tone="ink" />
              <div style={{ position: "absolute", left: 88, top: 196 }}>
                <EditorialBarChart
                  title="84.2% *LANDLORD MARGIN* vs 14.7% BURGERS"
                  subtitle="Direct restaurant margin % inside McDonald's Corp (FY2025 Form 10-K, p. 23)"
                  rows={[
                    { label: "Franchised Landlord Division", value: 84.2, displayValue: "84.2%", isRed: true, note: "$13.93B margin!" },
                    { label: "Company-Owned Burger Stores", value: 14.7, displayValue: "14.7%", note: "$1.42B margin" },
                  ]}
                  maxValue={95}
                  surface="crimson"
                  framed={false}
                  width={1744}
                  height={620}
                  startFrame={2}
                  rowStaggerFrames={18}
                  barDurationFrames={22}
                  seed={232}
                />
              </div>
              <SourceBadge tag="MARGIN CHASM" text="5.7× higher margin without frying a single patty" right={88} bottom={84} dark />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_09_keys_handoff.mp4"
          mode="fullbleed"
          kicker="ZERO BEEF INVOICES · ZERO SHIFT PAYROLL"
          badgeText="84.2% MARGIN KEPT"
          badgeSub="No broken ice cream machine headaches — just underlying lease bills and depreciation."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/house_key_cutout.png"
            label="84.2% MARGIN"
            sublabel="Zero kitchen staff!"
            position="top-right"
            startFrame={8}
            durationFrames={98}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={233}>
            <SafeKicker label="FRANCHISED DIVISION · AUDITED FY2025 P&L" tone="red" />
            <PnLStatement
              filingTag="MCD FY2025 FORM 10-K · PAGE 41"
              title="FRANCHISED LANDLORD & ROYALTY DIVISION"
              period="FY2025 AUDITED INCOME & OCCUPANCY COSTS"
              unitNote="USD MILLIONS"
              rows={[
                { label: "Franchise Rents Collected", value: "$10,442M", pct: "63.1%", highlightRed: true },
                { label: "Franchise Royalties + Initial Fees", value: "$6,106M", pct: "36.9%" },
                { label: "Total Franchised Revenues", value: "$16,548M", pct: "100.0%", isSubtotal: true },
                { label: "Direct Lease Bills & Building Depreciation", value: "-$2,618M", pct: "-15.8%", indent: true },
                { label: "FRANCHISED MARGIN KEPT", value: "$13,930M", pct: "84.2%", isTotal: true, highlightRed: true },
              ]}
              circleRowIndex={4}
              circleStartFrame={10}
              startFrame={-14}
              framesPerRow={5}
              x={160}
              y={192}
              width={1580}
            />
            <SourceBadge tag="10-K P. 41" text="Franchised Revenues $16,548M - Expenses $2,618M" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_12_cash_payout.mp4"
          mode="fullbleed"
          kicker="WHERE ALMOST ALL THE PROFIT LIVES"
          badgeText="$13.93 BILLION PROFIT"
          badgeSub="Franchised real estate and royalties generate 90.7% of total restaurant margin dollars."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={235}>
            <SafeKicker label="TOTAL RESTAURANT PROFIT POOL ($15.35B)" tone="red" />
            <MarkerSplitBar
              title="FRANCHISED RENT SUPPLIES *90.7%* OF PROFIT"
              subtitle="$13.93B franchised margin vs $1.42B company-owned margin (FY2025 Form 10-K)"
              segments={[
                { label: "Franchised Landlord & Royalty ($13.93B)", value: 90.7, displayValue: "90.7%", isRed: true },
                { label: "Company Kitchens ($1.42B)", value: 9.3, displayValue: "9.3%" },
              ]}
              x={88}
              y={196}
              width={1744}
              height={330}
              startFrame={2}
            />
            <ForensicStamp
              topLabel="PROFIT CONCENTRATION"
              text="90.7% LANDLORD"
              subLabel="ONLY 9.3% FROM SELLING BURGERS"
              x={88}
              y={668}
              width={580}
              rotationDeg={-2.5}
              startFrame={12}
            />
            <SourceBadge tag="PROFIT POOL" text="$13,930M / $15,352M = 90.74%" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_06_suburban_corner.mp4"
          mode="fullbleed"
          kicker="BENCHMARK CHECK · WHAT IF YOU COOK EVERY MEAL?"
          badgeText="ENTER CHIPOTLE (CMG)"
          badgeSub="Compare McDonald's against a zero-franchise rival that cooks every single bowl itself."
          brightness={1.06}
        />
      </Sequence>

      {/* ==================== BEAT 4: chipotle_peer_check (1971..2548) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={241}>
              <SafeKicker label="AUDITED HEAD-TO-HEAD · FY2025 SEC 10-K COMPARISON" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="CHIPOTLE (NYSE: CMG · 0% FRANCHISED)"
                leftValue={16.2}
                leftSuffix="%"
                leftDecimals={1}
                leftSub="Runs ~3,900 kitchens itself · $1.94B operating profit on $11.93B food sales"
                unitCount={12}
                unitShape="box"
                rightEyebrow="MCDONALD'S (NYSE: MCD · LANDLORD LAYER)"
                rightStat="46.1%"
                rightSub="Nearly 3× Chipotle's GAAP operating margin ($12.39B on $26.89B)"
                rightCutoutSrc="media/nbe/property_deed_cutout.png"
                startFrame={0}
                slamFrame={14}
                x={88}
                y={192}
                width={1744}
                height={730}
              />
              <SourceBadge tag="SEC PEER CHECK" text="CMG FY25 10-K ($1,935M/$11,926M) vs MCD ($12,393M/$26,885M)" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_03_burger_fries.mp4"
          mode="fullbleed"
          kicker="OPERATING MARGIN GAP · AFTER CORPORATE OVERHEAD"
          badgeText="46.1% vs 16.2%"
          badgeSub="Even a wildly profitable pure-kitchen operator clears barely a third of McDonald's margin."
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="GAAP OPERATING MARGIN"
            unitLabel="FY2025 AUDITED 10-K"
            bars={[
              { label: "Chipotle (CMG · 0% Franchised)", value: 16.2, displayValue: "16.2%" },
              { label: "McDonald's (MCD · Landlord)", value: 46.1, displayValue: "46.1% (2.8×)", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={8}
            durationFrames={98}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={243}>
            <SafeKicker label="AUDITED BENCHMARK · WHY PURE FOOD HAS A CEILING" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="SEC EDGAR · FY2025 FORM 10-K HEAD-TO-HEAD"
              filingMeta="CHIPOTLE MEXICAN GRILL (CMG) vs MCDONALD'S CORP (MCD)"
              excerptLines={[
                {
                  text: "Chipotle (CMG): $11,926M food revenue, $1,935M GAAP operating income (16.2% margin).",
                  highlightPhrase: "16.2% margin",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "McDonald's (MCD): $26,885M revenue, $12,393M GAAP operating income (46.1% margin).",
                  highlightPhrase: "46.1% margin",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
                {
                  text: "9M 2026 MCD operating margin rose further to 47.6% ($9,814M on $20,636M revenue).",
                },
              ]}
              marginNote="Nearly 3× margin — without frying your lunch!"
              x={150}
              y={178}
              width={1420}
              startFrame={-8}
            />
            <CutoutSpecimenStrip
              src="media/nbe/burger_cutout.png"
              tag="PURE KITCHEN CEILING vs LANDLORD LAYER"
              caption="Even an elite zero-franchise restaurant hits a ~16% ceiling once food & labor settle."
              left={150}
              bottom={118}
              width={860}
            />
            <SourceBadge tag="EDGAR AUDIT" text="CMG & MCD FY2025 10-K Filings" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_11_dollar_macro.mp4"
          mode="fullbleed"
          kicker="NEARLY TRIPLE THE OPERATING MARGIN"
          badgeText="46.1% OPERATING MARGIN"
          badgeSub="Thanks to its real estate layer, Chicago converts almost half of corporate revenue into profit."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={245}>
            <SafeKicker label="THE ORIGIN QUESTION · WHO ENGINEERED THIS?" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/property_deed_cutout.png"
              x={124}
              y={220}
              width={660}
              height={720}
              cutoutWidth={440}
              startFrame={0}
              callouts={[
                {
                  fromX: 280,
                  fromY: 745,
                  toX: 340,
                  toY: 615,
                  label: "1956 Blueprint!",
                  noteX: 112,
                  noteY: 758,
                  curveOffset: -26,
                  startFrame: 10,
                },
              ]}
            />
            <div style={{ position: "absolute", left: 770, top: 256, width: 1050 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
                Nearly{" "}
                <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>3×</span>
                </RedPenWrap>{" "}
                Chipotle&apos;s Margin — Without Frying Lunch.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 24, lineHeight: 1.08 }}>
                Now let&apos;s rewind to 1956 to see who actually designed this blueprint!
              </div>
            </div>
            <SourceBadge tag="CHAPTER 03 NEXT" text="The 1956 Blueprint & Top-Line Siphon" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
