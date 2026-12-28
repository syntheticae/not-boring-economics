import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep23Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp23Chapter, sliceSubShots } from "./chapterHelpers";

const CH06 = getEp23Chapter("ch06");
const B1 = getBeat(CH06, "peer_model_compare"); // 0..678 (678f)
const B2 = getBeat(CH06, "capex_and_debt_weight"); // 678..1303 (625f)
const B3 = getBeat(CH06, "covid_rent_dip"); // 1303..1828 (525f)
const B4 = getBeat(CH06, "operator_tension"); // 1828..2468 (640f)

const S1 = sliceSubShots(B1, 132); // [113, 113, 113, 113, 113, 113]
const S2 = sliceSubShots(B2, 132); // [125, 125, 125, 125, 125]
const S3 = sliceSubShots(B3, 132); // [132, 131, 131, 131]
const S4 = sliceSubShots(B4, 132); // [128, 128, 128, 128, 128]

/**
 * 11 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[1](113, broll_03_burger_fries) + S1[3](113, broll_05_fryer_basket) + S1[5](113, broll_07_highway_aerial)
 * + S2[0](125, broll_13_crane_site) + S2[2](125, broll_14_commercial_lot) + S2[4](125, broll_15_financial_towers)
 * + S3[0](132, broll_16_empty_dining) + S3[2](131, broll_11_dollar_macro)
 * + S4[0](128, broll_01_fries_scoop) + S4[2](128, broll_02_takeout_bags) + S4[4](128, broll_04_patty_grill)
 * = 1361f (55.1% of 2468f).
 */
export const brollDurationFrames = 1361;

export const Ep23Ch06DebtAndRisk: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        bgmMode="master"
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 16, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: peer_model_compare (0..678) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={611}>
            <SafeKicker label="CHAPTER 06 · AUDITED FY2025 FAST-FOOD PEER BENCHMARK" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 184 }}>
              <EditorialBarChart
                title="HOW FAST-FOOD *RIVALS* STACK UP (FY2025)"
                subtitle="Audited GAAP Operating Margin % across 6 major public QSR filings (SEC Form 10-K)"
                rows={[
                  { label: "McDonald's (MCD · Real Estate)", value: 46.1, displayValue: "46.1%", isRed: true, note: "$28.2B net PP&E" },
                  { label: "Yum! Brands (YUM · Asset-Light)", value: 31.3, displayValue: "31.3%", note: "$1.6B net PP&E" },
                  { label: "Restaurant Brands (QSR · Supply)", value: 23.3, displayValue: "23.3%" },
                  { label: "Domino's (DPZ · Dough Supply)", value: 19.3, displayValue: "19.3%" },
                  { label: "Chipotle (CMG · Own Kitchens)", value: 16.2, displayValue: "16.2%" },
                  { label: "Wendy's (WEN · Hybrid)", value: 15.8, displayValue: "15.8%" },
                ]}
                maxValue={52}
                surface="cream"
                framed={false}
                width={1744}
                height={740}
                startFrame={-24}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={611}
              />
            </div>
            <SourceBadge tag="6× 10-K AUDIT" text="Audited FY2025 SEC 10-K Filings: MCD, YUM, QSR, DPZ, CMG, WEN" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_03_burger_fries.mp4"
          mode="fullbleed"
          kicker="RIVAL PLAYBOOKS · NOT EVERYONE HOARDS REAL ESTATE"
          badgeText="YUM! BRANDS: 31.3%"
          badgeSub="KFC, Taco Bell, and Pizza Hut earn 31.3% margins with barely $1.6B of property on the books."
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="NET PROPERTY ON BOOKS"
            unitLabel="FY2025 10-K (USD BILLIONS)"
            bars={[
              { label: "McDonald's (MCD)", value: 28.24, displayValue: "$28.24B", isRed: true },
              { label: "Yum! Brands (YUM)", value: 1.61, displayValue: "$1.61B" },
              { label: "Domino's (DPZ)", value: 0.32, displayValue: "$0.32B" },
            ]}
            position="top-right"
            tone="paper"
            startFrame={8}
            durationFrames={96}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={613}>
            <SafeKicker label="THE BALANCE-SHEET WEIGHT · CONCRETE vs ASSET-LIGHT" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="YUM! BRANDS (KFC · TACO BELL · PIZZA HUT)"
              leftValue={1.61}
              leftPrefix="$"
              leftSuffix="B"
              leftDecimals={2}
              leftSub="Net property on books — earns 31.3% operating margin with minimal real estate CapEx"
              unitCount={6}
              unitShape="box"
              rightEyebrow="MCDONALD'S CONCRETE FOOTPRINT"
              rightStat="$28.24B"
              rightSub="17.5× more net property on the books — higher 46.1% margin, heavier capital burden"
              rightCutoutSrc="media/nbe/marble_bank_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="PP&E RATIO" text="MCD $28,241M vs YUM $1,611M Net Property (FY25 10-K)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_05_fryer_basket.mp4"
          mode="fullbleed"
          kicker="DOMINO'S & RESTAURANT BRANDS · DIFFERENT MOATS"
          badgeText="SUPPLY-CHAIN PROFITS"
          badgeSub="Domino's profits from its dough supply chain ($0.32B PP&E); QSR pairs royalties with supply deals."
          brightness={1.08}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={615}>
            <SafeKicker label="FOUR FAST-FOOD ECONOMIC MODELS · FY2025 SEC FILINGS" tone="ink" />
            <PnLStatement
              filingTag="SEC EDGAR PEER COMPARISON · FY2025 10-KS"
              title="DIFFERENT WAYS TO MONETIZE FAST FOOD"
              period="NET PP&E vs OPERATING MARGIN"
              valueColLabel="NET PP&E"
              pctColLabel="OP MARGIN"
              rows={[
                { label: "McDonald's (MCD) — Landlord + Royalties", value: "$28.24B", pct: "46.1%", highlightRed: true },
                { label: "Yum! Brands (YUM) — Asset-Light Pure Franchisor", value: "$1.61B", pct: "31.3%" },
                { label: "Restaurant Brands (QSR) — Franchises + Supply", value: "$2.30B", pct: "23.3%" },
                { label: "Domino's (DPZ) — Dough Supply Chain + Royalties", value: "$0.32B", pct: "19.3%" },
                { label: "Chipotle (CMG) — 100% Company-Owned Kitchens", value: "$2.68B", pct: "16.2%" },
              ]}
              circleRowIndex={0}
              circleStartFrame={12}
              startFrame={-8}
              x={160}
              y={192}
              width={1580}
            />
            <SourceBadge tag="BENCHMARK" text="All 5 peer filings audited directly on SEC EDGAR" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_07_highway_aerial.mp4"
          mode="fullbleed"
          kicker="HIGHEST MARGIN — HEAVIEST CONCRETE BILL"
          badgeText="CONCRETE COSTS BILLIONS"
          badgeSub="Owning thousands of highway corners demands billions every year in sites and remodels."
          brightness={1.06}
        />
      </Sequence>

      {/* ==================== BEAT 2: capex_and_debt_weight (678..1303) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_13_crane_site.mp4"
          mode="fullbleed"
          kicker="THE CAPITAL INTENSITY CATCH · FY2025 CAPEX"
          badgeText="$3.37B ANNUAL CAPEX"
          badgeSub="Acquiring new sites, upgrading drive-thru lanes, and remodeling aging dining rooms never stops."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/marble_bank_cutout.png"
            label="$40B DEBT LOAD"
            sublabel="Negative book equity!"
            position="top-right"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={622}>
              <SafeKicker label="WHERE THE CASH GOES · FY2025 CAPITAL ALLOCATION" tone="red" />
              <MarkerWaterfallChart
                title="OPERATING CASH FLOW vs *CONCRETE & PAYOUTS*"
                subtitle="FY2025 McDonald's cash bridge: CapEx, dividends, and share buybacks (USD billions)"
                steps={[
                  { label: "Op Cash Flow", delta: 10.55, displayValue: "$10.55B", kind: "start" },
                  { label: "Site CapEx", delta: -3.37, displayValue: "-$3.37B", kind: "negative" },
                  { label: "Dividends", delta: -5.12, displayValue: "-$5.12B", kind: "negative" },
                  { label: "Buybacks", delta: -2.02, displayValue: "-$2.02B", kind: "negative" },
                  { label: "Net Cash Left", delta: 0.04, displayValue: "$0.04B", kind: "total", isRed: true },
                ]}
                x={88}
                y={186}
                width={1744}
                height={720}
                startFrame={2}
              />
              <SourceBadge tag="CASH BRIDGE" text="FY2025 FCF $7.2B · Returned $7.13B to shareholders (10-K)" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_14_commercial_lot.mp4"
          mode="fullbleed"
          kicker="DEBT & NEGATIVE BOOK EQUITY · BALANCE SHEET WEIGHT"
          badgeText="$39.97B LONG-TERM DEBT"
          badgeSub="Generous dividends and buybacks funded by debt pushed McDonald's book equity below zero."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={624}>
            <SafeKicker label="BALANCE SHEET REALITY CHECK · FY2025 FORM 10-K" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="MCDONALD'S CORP · CONSOLIDATED BALANCE SHEET (FY2025)"
              filingMeta="DEBT, INTEREST, AND SHAREHOLDERS' EQUITY DEFICIT"
              excerptLines={[
                {
                  text: "Total long-term debt: $39,972 million (~$40B) at 4.0% weighted-average rate (97% fixed).",
                  highlightPhrase: "$39,972 million",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Annual interest expense reached $1,575 million — alongside $3,365 million in capital expenditures.",
                  highlightPhrase: "$3,365 million in capital expenditures",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
                {
                  text: "Total shareholders' equity stands at -$1,787 million (negative book equity from cumulative buybacks).",
                },
              ]}
              marginNote="Concrete + buybacks = heavy balance sheet!"
              x={150}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="10-K BALANCE" text="MCD FY2025 Form 10-K (pp. 43, 56–58)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_15_financial_towers.mp4"
          mode="fullbleed"
          kicker="RISK #2 · WHAT HAPPENS WHEN FOOT TRAFFIC STOPS?"
          badgeText="SALES-LINKED DOWNSIDE"
          badgeSub="Remember 71% of rent floats with store sales — watch what happened during 2020 lockdowns."
          brightness={1.06}
        />
      </Sequence>

      {/* ==================== BEAT 3: covid_rent_dip (1303..1828) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_16_empty_dining.mp4"
          mode="fullbleed"
          kicker="THE 2020 STRESS TEST · EMPTY DINING ROOMS"
          badgeText="RENT FELL -8.7% IN 2020"
          badgeSub="When lockdowns emptied dining rooms, annual rent fell nearly 9% and Chicago deferred ~$1B."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={180}
            y={230}
            width={420}
            height={170}
            label="LOCKDOWN SHOCK"
            startFrame={10}
            durationFrames={108}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={632}>
              <SafeKicker label="THE 2020 PANDEMIC DIP · SALES-LINKED VULNERABILITY" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 186 }}>
                <StagedMarkerLineChart
                  title="ANNUAL RENT *FELL -8.7%* WHEN DINING ROOMS EMPTIED"
                  subtitle="MCD audited franchise rent revenue ($B) across COVID-19 shock and rebound (FY19–FY25 10-Ks)"
                  maxValue={12}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={720}
                  calloutText="2020 DIP: $7.50B → $6.84B (~$1B DEFERRED)"
                  calloutFrame={30}
                  series={[
                    {
                      name: "Annual Franchise Rent ($B)",
                      isRed: true,
                      revealStartFrame: 4,
                      revealDurationFrames: 36,
                      points: [
                        { label: "2019", value: 7.5, displayValue: "$7.50B" },
                        { label: "2020", value: 6.84, displayValue: "$6.84B (-8.7%)" },
                        { label: "2021", value: 8.44, displayValue: "$8.44B" },
                        { label: "2025", value: 10.44, displayValue: "$10.44B" },
                      ],
                    },
                  ]}
                />
              </div>
              <SourceBadge tag="FY2020 10-K" text="MCD FY2020 Form 10-K: Rents $6,844M vs $7,500M FY19" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_11_dollar_macro.mp4"
          mode="fullbleed"
          kicker="NOT AN APARTMENT LANDLORD · TRAFFIC RISK"
          badgeText="~$1 BILLION DEFERRED"
          badgeSub="Pure fixed-lease landlords collect flat checks — McDonald's directly feels sudden traffic drops."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={634}>
            <SafeKicker label="THE DOUBLE-EDGED SWORD OF 71% VARIABLE RENT" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 214, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                Sales Up? Rent Climbs. Traffic Drops? Rent Falls.
              </div>
              <div style={{ marginTop: 34 }}>
                <SplitFlapCounterNBE
                  label="COVID-19 ANNUAL RENT SHOCK (FY2019 → FY2020)"
                  fromValue="$7.50B (2019)"
                  toValue="$6.84B (2020)"
                  flipFrame={12}
                  flipDuration={14}
                  tone="ink"
                  width={760}
                  fontSize={64}
                />
              </div>
            </div>
            <ForensicStamp
              topLabel="2020 CASH RELIEF"
              text="~$1B DEFERRED"
              subLabel="KEPT FRANCHISEE DOORS OPEN"
              x={1245}
              y={346}
              width={560}
              rotationDeg={-3.5}
              startFrame={10}
            />
            <SourceBadge tag="FY2020 10-K" text="McDonald's deferred ~$1B in rent & royalties in 2020" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: operator_tension (1828..2468) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_01_fries_scoop.mp4"
          mode="fullbleed"
          kicker="RISK #3 · FRICTION INSIDE THE FRANCHISE KITCHEN"
          badgeText="ROYALTY HIKE: 4% → 5%"
          badgeSub="In 2024, McDonald's raised its U.S. royalty rate on new franchise deals for the first time in ~30 years."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/burger_cutout.png"
            label="4% → 5% HIKE"
            sublabel="First in ~30 years!"
            position="top-right"
            startFrame={10}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={642}>
              <SafeKicker label="THE VALUE-MENU TENSION · GROSS SALES vs STORE PROFIT" tone="red" />
              <ThermalReceipt
                header="$5 VALUE MEAL · TWO SIDES"
                subHeader="TOP-LINE RENT vs KITCHEN PROFIT SQUEEZE"
                items={[
                  { label: "Discounted Combo Pulls Extra Traffic", price: "VOLUME UP" },
                  { label: "Chicago Gross-Sales Rent Check", price: "LIFTS UP", sublabel: "Paid off register gross!" },
                  { label: "Beef, Paper & Minimum-Wage Bills", price: "OWNER PAYS", muted: true },
                  { label: "New U.S. Franchise Royalty Rate (2024)", price: "4% → 5%" },
                ]}
                footer="INCENTIVE GAP: HQ LOVES TOP-LINE VOLUME; OWNERS NEED NET PROFIT"
                circleIndex={1}
                circleStartFrame={12}
                printStartFrame={-8}
                framesPerLine={4}
                x={108}
                y={186}
                width={590}
              />
              <div style={{ position: "absolute", left: 760, top: 236, width: 1060 }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.04 }}>
                  When Discounts Lift Volume, Chicago Wins First.
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 22, lineHeight: 1.08 }}>
                  Extra store traffic can lift Chicago&apos;s gross-sales rent check even while store owners absorb higher beef and wage inflation!
                </div>
              </div>
              <SourceBadge tag="OPERATOR FRICTION" text="Gross-sales fees vs thin restaurant-level margins" right={88} bottom={84} dark />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_02_takeout_bags.mp4"
          mode="fullbleed"
          kicker="DISCOUNTED COMBOS · VOLUME vs STORE PROFIT"
          badgeText="TOP-LINE vs BOTTOM-LINE"
          badgeSub="Promotions drive foot traffic that lifts gross-sales rent while tightening franchisee margins."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={644}>
            <SafeKicker label="VERIFIED TRADE DISCLOSURE · 2024 U.S. ROYALTY RESET" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="TRADE & FRANCHISE REPORTING · CNBC / REUTERS (2023–2024)"
              filingMeta="MCDONALD'S U.S. NEW FRANCHISE ROYALTY STRUCTURE"
              excerptLines={[
                {
                  text: "Effective Jan 1, 2024, McDonald's raised U.S. royalties from 4% to 5% on new franchise agreements.",
                  highlightPhrase: "from 4% to 5%",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Marked the first U.S. franchise royalty increase in roughly three decades — renewing operator pushback.",
                  highlightPhrase: "first U.S. franchise royalty increase in roughly three decades",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
                {
                  text: "Existing store renewals stayed at 4%, yet the shift highlighted Chicago's structural bargaining power.",
                },
              ]}
              marginNote="Gross-sales leverage cuts both ways!"
              x={150}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="TRADE RECORD" text="2024 U.S. New Franchise Agreements (4% → 5%)" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_04_patty_grill.mp4"
          mode="fullbleed"
          kicker="ZOOMING OUT ACROSS 100+ COUNTRIES · CHAPTER 07"
          badgeText="GLOBAL BLUEPRINT NEXT"
          badgeSub="How McDonald's adapts its landlord vs royalty engine across 100+ countries worldwide."
          brightness={1.08}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
