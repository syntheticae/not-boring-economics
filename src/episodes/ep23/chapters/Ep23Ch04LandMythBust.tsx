import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerDonutChart, MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep23Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp23Chapter, sliceSubShots } from "./chapterHelpers";

const CH04 = getEp23Chapter("ch04");
const B1 = getBeat(CH04, "viral_myth_check"); // 0..452 (452f)
const B2 = getBeat(CH04, "half_pay_rent"); // 452..1178 (726f)
const B3 = getBeat(CH04, "master_tenant_arbitrage"); // 1178..1856 (678f)
const B4 = getBeat(CH04, "historical_book_value"); // 1856..2646 (790f)

const S1 = sliceSubShots(B1, 132); // [113, 113, 113, 113]
const S2 = sliceSubShots(B2, 132); // [121, 121, 121, 121, 121, 121]
const S3 = sliceSubShots(B3, 132); // [113, 113, 113, 113, 113, 113]
const S4 = sliceSubShots(B4, 132); // [132, 132, 132, 132, 131, 131]

/**
 * 10 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](113, broll_06_suburban_corner) + S1[2](113, broll_08_intersection)
 * + S2[1](121, broll_07_highway_aerial) + S2[3](121, broll_14_commercial_lot) + S2[5](121, broll_15_financial_towers)
 * + S3[1](113, broll_09_keys_handoff) + S3[3](113, broll_10_lease_signing) + S3[5](113, broll_12_cash_payout)
 * + S4[1](132, broll_13_crane_site) + S4[4](131, broll_11_dollar_macro)
 * = 1191f (45.0% of 2646f).
 */
export const brollDurationFrames = 1191;

export const Ep23Ch04LandMythBust: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        bgmMode="master"
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 16, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: viral_myth_check (0..452) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_06_suburban_corner.mp4"
          mode="fullbleed"
          kicker="CHAPTER 04 · FACT-CHECKING THE INTERNET MYTH"
          badgeText="THE VIRAL MYTH"
          badgeSub="Social clips claim McDonald's owns the dirt beneath all 45,000 stores — open the 10-K!"
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/property_deed_cutout.png"
            label="MYTH CHECK"
            sublabel="Not all 45,000 lots!"
            position="top-right"
            startFrame={8}
            durationFrames={96}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={412}>
            <SafeKicker label="MYTH vs AUDITED SEC BALANCE SHEET" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 214, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                &ldquo;McDonald&apos;s Owns{" "}
                <RedPenWrap mode="x-strike" startFrame={8} padX={8} padY={10} color="#111111">
                  <span>All 45,000 Lots</span>
                </RedPenWrap>
                &rdquo;
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.95)", marginTop: 24, lineHeight: 1.06 }}>
                Tidy internet soundbite — until you open page 22 and page 53 of the audited Form 10-K!
              </div>
            </div>
            <ForensicStamp
              topLabel="FORENSIC AUDIT"
              text="HALF WRONG"
              subLabel="CHECK THE ACTUAL STORE MIX"
              x={1245}
              y={330}
              width={560}
              rotationDeg={-4}
              startFrame={10}
            />
            <SourceBadge tag="FACT CHECK" text="MCD FY2025 Form 10-K Store & Property Notes" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_08_intersection.mp4"
          mode="fullbleed"
          kicker="OPEN THE ACTUAL GLOBAL STORE LEDGER"
          badgeText="TWO DIFFERENT DEALS"
          badgeSub="Half the system pays Chicago rent; the other half pays pure royalties with partner-owned land."
          brightness={1.08}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={414}>
            <SafeKicker label="THE REAL WORLDWIDE BREAKDOWN · 45,356 RESTAURANTS" tone="red" />
            <PnLStatement
              filingTag="MCD FY2025 FORM 10-K · PAGE 22"
              title="GLOBAL RESTAURANT MIX BY CONTRACT TYPE"
              period="AS OF DECEMBER 31, 2025"
              valueColLabel="STORE COUNT"
              pctColLabel="SHARE"
              rows={[
                { label: "Conventional Franchised (PAYS MCD RENT)", value: "22,570", pct: "49.8%", highlightRed: true },
                { label: "Foreign Affiliated (China, Japan — Royalty Only)", value: "11,072", pct: "24.4%" },
                { label: "Developmental Licensed (LatAm, Asia — Royalty Only)", value: "9,675", pct: "21.3%" },
                { label: "Company-Operated Kitchens", value: "2,039", pct: "4.5%" },
                { label: "TOTAL WORLDWIDE RESTAURANTS", value: "45,356", pct: "100.0%", isTotal: true },
              ]}
              circleRowIndex={0}
              circleStartFrame={12}
              startFrame={-8}
              x={160}
              y={192}
              width={1580}
            />
            <SourceBadge tag="10-K P. 22" text="Only 49.8% of global locations pay Chicago rent!" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: half_pay_rent (452..1178) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={421}>
              <SafeKicker label="ONLY ABOUT HALF PAY MCDONALD'S RENT · FY2025" tone="red" />
              <MarkerDonutChart
                title="WHICH STORES ACTUALLY PAY *MCDONALD&apos;S RENT*?"
                subtitle="45,356 global locations split by real estate ownership model (FY2025 Form 10-K)"
                slices={[
                  { label: "Conventional Rent Stores", value: 22570, displayValue: "22,570 (49.8%)", isRed: true },
                  { label: "Foreign Affiliates (Royalty Only)", value: 11072, displayValue: "11,072 (24.4%)" },
                  { label: "Dev. Licensed (Royalty Only)", value: 9675, displayValue: "9,675 (21.3%)" },
                  { label: "Company-Owned", value: 2039, displayValue: "2,039 (4.5%)" },
                ]}
                centerLabel="49.8%"
                centerSub="PAY RENT"
                x={88}
                y={186}
                width={1744}
                height={720}
                startFrame={2}
              />
              <SourceBadge tag="GLOBAL MIX" text="20,747 international stores use local partner capital" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_07_highway_aerial.mp4"
          mode="fullbleed"
          kicker="CONVENTIONAL CORE · ~22,570 RENT-PAYING STORES"
          badgeText="49.8% PAY RENT"
          badgeSub="Only about half the worldwide system sits inside McDonald's landlord-and-lease engine."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={423}>
            <SafeKicker label="ASSET-LIGHT OVERSEAS EXPANSION · ZERO FOREIGN DIRT RISK" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 214, width: 1090 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                20,747 International Stores: Zero Foreign Land Risk.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 22, lineHeight: 1.08 }}>
                Across China, Japan, Latin America &amp; Asia, local partners buy the dirt and build the stores while Chicago collects pure royalties!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 204, width: 520, display: "flex", flexDirection: "column", gap: 22 }}>
              <HeroMetricCard tag="ROYALTY-ONLY PARTNERS" sub="Dev. licensed + foreign affiliates" accent="red" width={520}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>45.7%</span>
                </RedPenWrap>
              </HeroMetricCard>
              <div
                style={{
                  backgroundColor: "#14161A",
                  border: `3px solid rgba(255,255,255,0.28)`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "20px 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8 }}>
                  PARTNER-FUNDED FOOTPRINT (FY25)
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: "#FFFFFF" }}>
                  <span>Foreign Affiliates (CN/JP)</span>
                  <span>11,072</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: "#FFFFFF" }}>
                  <span>Dev. Licensed (LatAm/Asia)</span>
                  <span>9,675</span>
                </div>
                <div style={{ borderTop: "1.5px dashed rgba(255,255,255,0.28)", paddingTop: 10, display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 800, color: NBE_COLORS.red }}>
                  <span>CHICAGO FOREIGN DIRT</span>
                  <span>$0 RISK</span>
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="CAPITAL-LIGHT FEES"
              caption="No tying up Chicago cash in volatile foreign property markets — pure top-line royalty streams."
              left={88}
              bottom={124}
              width={780}
            />
            <SourceBadge tag="MCD 10-K" text="Developmental Licensed (9,675) + Affiliates (11,072)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_14_commercial_lot.mp4"
          mode="fullbleed"
          kicker="LOCAL PARTNERS FUND REAL ESTATE & CONSTRUCTION"
          badgeText="CAPITAL-LIGHT GROWTH"
          badgeSub="Outside core markets, local partners absorb site capital while wiring royalties back to Chicago."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={425}>
            <SafeKicker label="THE SECOND MYTH · EVEN IN CORE MARKETS" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="MCDONALD'S CORP · FY2025 FORM 10-K (PAGE 19)"
              filingMeta="PROPERTIES & CONSOLIDATED MARKET OWNERSHIP DISCLOSURE"
              excerptLines={[
                {
                  text: "In consolidated markets (U.S., U.K., France, Germany, Canada, Australia), McDonald's owns ~56% of the land.",
                  highlightPhrase: "owns ~56% of the land",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "McDonald's owns approximately 80% of the restaurant buildings across those core consolidated markets.",
                  highlightPhrase: "approximately 80% of the restaurant buildings",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
                {
                  text: "On the remaining ~44% of land, McDonald's operates as a master tenant paying $1.63B/yr in ground leases.",
                },
              ]}
              marginNote="Part owner — part master-tenant middleman!"
              x={150}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="10-K P. 19" text="Item 2 Properties · Consolidated Markets" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_15_financial_towers.mp4"
          mode="fullbleed"
          kicker="EVEN IN AMERICA, BRITAIN, FRANCE & CANADA..."
          badgeText="56% LAND OWNED"
          badgeSub="Headquarters does NOT own 44% of its core restaurant land — it plays master-tenant arbitrage!"
          brightness={1.06}
        />
      </Sequence>

      {/* ==================== BEAT 3: master_tenant_arbitrage (1178..1856) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={431}>
              <SafeKicker label="CONSOLIDATED MARKET OWNERSHIP · FY2025 FORM 10-K" tone="ink" />
              <div style={{ position: "absolute", left: 88, top: 196 }}>
                <EditorialBarChart
                  title="OWNED vs *MASTER-LEASED* IN CORE MARKETS"
                  subtitle="Share of buildings and underlying land owned outright by McDonald's (10-K, p. 19)"
                  rows={[
                    { label: "Buildings Owned Outright", value: 80, displayValue: "~80%", note: "$37.7B historical cost" },
                    { label: "Land Owned Outright", value: 56, displayValue: "~56%", isRed: true, note: "$8.17B historical cost" },
                    { label: "Land Master-Leased (Sublet)", value: 44, displayValue: "~44%", note: "$1.63B/yr paid out" },
                  ]}
                  maxValue={95}
                  surface="crimson"
                  framed={false}
                  width={1744}
                  height={660}
                  startFrame={2}
                  rowStaggerFrames={15}
                  barDurationFrames={20}
                  seed={431}
                />
              </div>
              <SourceBadge tag="10-K P. 19" text="Owned vs Master-Leased Real Estate Mix" right={88} bottom={84} dark />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_09_keys_handoff.mp4"
          mode="fullbleed"
          kicker="THE MASTER-TENANT ARBITRAGE · ~44% OF CORE LOTS"
          badgeText="MASTER-TENANT SPREAD"
          badgeSub="McDonald's signs long-term ground leases for $1.63B/yr — then subleases corners on sales-linked terms!"
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="LEASE ARBITRAGE SPREAD"
            unitLabel="FY2025 (USD BILLIONS)"
            bars={[
              { label: "Lease Paid Out by MCD", value: 1.63, displayValue: "$1.63B OUT" },
              { label: "Total Rent Collected In", value: 10.44, displayValue: "$10.44B IN", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={8}
            durationFrames={96}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={433}>
            <SafeKicker label="HOW MASTER-LEASE ARBITRAGE WORKS ON UNOWNED LAND" tone="red" />
            <MarkerFlowDiagram
              title="EARNING RENT ON *UNOWNED* CORNERS"
              subtitle="16-year weighted-average lease liabilities ($14.84B) subleased to operators on gross sales"
              nodes={[
                { id: "out", label: "OUTSIDE LANDLORD", sub: "Owns 44% of Dirt" },
                { id: "mcd", label: "MCD MASTER TENANT", sub: "Pays $1.63B / Yr" },
                { id: "sub", label: "SALES SUBLEASE", sub: "20-Yr Gross Ratchet", isRed: true },
                { id: "spread", label: "CHICAGO SPREAD", sub: "84.2% Div. Margin", isRed: true },
              ]}
              edges={[
                { from: "out", to: "mcd", label: "Fixed Ground Lease" },
                { from: "mcd", to: "sub", label: "Sublet to Operator", isRed: true },
                { from: "sub", to: "spread", label: "Sales Upside" },
              ]}
              layout="horizontal"
              x={88}
              y={212}
              width={1744}
              height={620}
              startFrame={2}
            />
            <SourceBadge tag="LEASE NOTE" text="MCD FY2025 10-K · $14,841M Lease Liabilities (16-yr avg)" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_10_lease_signing.mp4"
          mode="fullbleed"
          kicker="16-YEAR WEIGHTED-AVERAGE REMAINING LEASE TERM"
          badgeText="$14.84B LEASE LIABILITIES"
          badgeSub="Long-term ground leases let McDonald's control prime corners without buying every parcel outright."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={435}>
            <SafeKicker label="MASTER LEASE CASH FLOW · PAY FIXED, COLLECT PERCENTAGE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 214, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Pay Fixed Ground Rent. Collect Sales-Linked Upside.
              </div>
              <div style={{ marginTop: 34 }}>
                <SplitFlapCounterNBE
                  label="ANNUAL LEASE EXPENSE OUT → ANNUAL RENT COLLECTED IN"
                  fromValue="$1.63B OUT"
                  toValue="$10.44B IN"
                  flipFrame={12}
                  flipDuration={14}
                  tone="red"
                  width={780}
                  fontSize={64}
                />
              </div>
            </div>
            <ForensicStamp
              topLabel="MIDDLEMAN LEVERAGE"
              text="MASTER TENANT"
              subLabel="CONTROL WITHOUT BUYING ALL DIRT"
              x={1245}
              y={346}
              width={560}
              rotationDeg={-3.5}
              startFrame={10}
            />
            <SourceBadge tag="10-K LEASE NOTE" text="Total Lease Cost $1,631M vs Franchised Rent $10,442M" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_12_cash_payout.mp4"
          mode="fullbleed"
          kicker="NOW CHECK HOW THOSE PROPERTIES SIT ON THE BOOKS"
          badgeText="HISTORICAL BOOK VALUE"
          badgeSub="GAAP accounting hides decades of land appreciation underneath vintage purchase prices."
          brightness={1.06}
        />
      </Sequence>

      {/* ==================== BEAT 4: historical_book_value (1856..2646) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={441}>
              <SafeKicker label="HISTORICAL COST ACCOUNTING · FY2025 PROPERTY SCHEDULE" tone="red" />
              <PnLStatement
                filingTag="MCD FY2025 FORM 10-K · PAGE 53"
                title="PROPERTY & EQUIPMENT AT ORIGINAL HISTORICAL COST"
                period="AS OF DECEMBER 31, 2025"
                unitNote="USD MILLIONS"
                rows={[
                  { label: "Land (Never Marked Up to Current Market Value)", value: "$8,169M", pct: "16.6%", highlightRed: true },
                  { label: "Buildings & Improvements on Owned Land", value: "$22,202M", pct: "45.0%" },
                  { label: "Buildings & Improvements on Leased Land", value: "$15,506M", pct: "31.5%" },
                  { label: "Equipment, Signs, Seating & Other", value: "$3,413M", pct: "6.9%" },
                  { label: "GROSS HISTORICAL PP&E ($28,241M NET)", value: "$49,290M", pct: "100.0%", isTotal: true },
                ]}
                circleRowIndex={0}
                circleStartFrame={12}
                startFrame={-8}
                x={160}
                y={192}
                width={1580}
              />
              <SourceBadge tag="PP&E SCHEDULE" text="Net PP&E $28,241M ($22.8B under franchise arrangements)" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_13_crane_site.mp4"
          mode="fullbleed"
          kicker="GROSS $49.3B COST → $28.2B NET AFTER DEPRECIATION"
          badgeText="$49.3B AT COST"
          badgeSub="Decades of accounting depreciation shrink book value even on thriving highway corners."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={443}>
            <SafeKicker label="WHY LAND SITS AT VINTAGE PURCHASE PRICES" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="U.S. GAAP ACCOUNTING RULE · ASC 360 HISTORICAL COST"
              filingMeta="WHY MCDONALD'S $8.17B LAND LINE IS FROZEN IN TIME"
              excerptLines={[
                {
                  text: "U.S. GAAP forbids marking owned land UP to current market prices on the balance sheet.",
                  highlightPhrase: "forbids marking owned land UP",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Prime highway intersections purchased in the 1960s, 1970s, and 1980s remain recorded at vintage cost.",
                  highlightPhrase: "recorded at vintage cost",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
                {
                  text: "Gross PP&E totals $49.3B ($28.2B net after $21.0B accumulated depreciation — $22.8B franchised).",
                },
              ]}
              marginNote="Vintage purchase prices stay frozen on the books!"
              x={150}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="ASC 360 GAAP" text="MCD FY2025 10-K Property & Equipment Note (p. 53)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={444}>
            <SafeKicker label="THE TRUE HYBRID ENGINE · THREE LAYERS COMBINED" tone="red" />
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
                  label: "Hybrid 3-Part Machine!",
                  noteX: 112,
                  noteY: 758,
                  curveOffset: -26,
                  startFrame: 10,
                },
              ]}
            />
            <div style={{ position: "absolute", left: 770, top: 224, width: 1050 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 68, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
                Not a Pure REIT — A{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Hybrid</span>
                </RedPenWrap>{" "}
                Engine.
              </div>
              <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  "01 · PROPERTY OWNER: ~56% core land + ~80% buildings ($49.3B cost)",
                  "02 · MASTER TENANT: ~44% leased corners sublet on sales-linked terms",
                  "03 · GLOBAL ROYALTY BRAND: 20,747 foreign partner stores, $0 foreign land",
                ].map((line) => (
                  <div
                    key={line}
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 21,
                      fontWeight: 700,
                      color: NBE_COLORS.ink,
                      backgroundColor: "#FDFDFB",
                      border: `2.5px solid ${NBE_COLORS.ink}`,
                      borderLeft: `10px solid ${NBE_COLORS.red}`,
                      padding: "14px 20px",
                    }}
                  >
                    {line}
                  </div>
                ))}
              </div>
            </div>
            <SourceBadge tag="HYBRID MODEL" text="Owner + Middleman Landlord + Royalty Brand" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_11_dollar_macro.mp4"
          mode="fullbleed"
          kicker="WALL STREET'S BIGGEST FIGHT · 2015"
          badgeText="WHY NOT SPIN IT OFF?"
          badgeSub="If McDonald's holds billions in prime real estate, why did it refuse a tax-free REIT split?"
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[5].startFrame} durationInFrames={S4[5].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={446}>
            <SafeKicker label="CHAPTER 05 NEXT · THE 2015 WALL STREET SHOWDOWN" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 214, width: 1180 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.04 }}>
                Why McDonald&apos;s Told Activist Investors: <span style={{ color: NBE_COLORS.red }}>No Breakup.</span>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                And how selling 4,000+ kitchens sent margins soaring while reported revenue fell!
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/gavel_cutout.png"
              tag="NOV 2015 SHOWDOWN"
              caption="Activist investors demanded a REIT spin-off — Chicago said NO."
              left={88}
              bottom={124}
              width={740}
            />
            <SourceBadge tag="NEXT CHAPTER" text="Chapter 05 · Why McDonald's Refused to Split" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
