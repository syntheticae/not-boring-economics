import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerLineChart, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep22Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp22Chapter, sliceSubShots } from "./chapterHelpers";

const CH04 = getEp22Chapter("ch04");
const B1 = getBeat(CH04, "wall_street_trap"); // 0..502 (502f)
const B2 = getBeat(CH04, "hans_wilsdorf_foundation"); // 502..1280 (778f)
const B3 = getBeat(CH04, "profit_pool_split"); // 1280..1834 (554f)
const B4 = getBeat(CH04, "public_group_squeeze"); // 1834..2692 (858f)

const S1 = sliceSubShots(B1, 130); // 4 shots: [126, 126, 125, 125]
const S2 = sliceSubShots(B2, 132); // 6 shots: [130, 130, 130, 130, 129, 129]
const S3 = sliceSubShots(B3, 140); // 4 shots: [139, 139, 138, 138]
const S4 = sliceSubShots(B4, 130); // 7 shots: [123, 123, 123, 123, 122, 122, 122]

/**
 * 8 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](126, broll_02_watch_gears) + S1[2](125, broll_11_geneva_bridge)
 * + S2[1](130, broll_12_lake_geneva) + S2[4](129, broll_16_swiss_valley)
 * + S3[0](139, broll_14_pocket_watches) + S3[3](138, broll_13_boardroom_charts)
 * + S4[1](123, broll_07_bright_desk) + S4[4](122, broll_03_gold_movement) = 1032f (38.3% of 2692f).
 */
export const brollDurationFrames = 1032;

export const Ep22Ch04FoundationMoat: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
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
        silenceDips={[{ startFrame: B4.startFrame + S4[6].startFrame - 14, endFrame: B4.startFrame + S4[6].startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: wall_street_trap (0..502) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_02_watch_gears.mp4"
          mode="fullbleed"
          kicker="CHAPTER 04 · THE COMPETITIVE MOAT"
          badgeText="WHY CAN'T RIVALS COPY?"
          badgeSub="Omega, Cartier, and Breitling build extraordinary mechanical watches too."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep22/steel_watch_cutout.png"
            label="WALK-IN RIVALS"
            sublabel="Available today vs Waitlist!"
            position="top-right"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={402}>
            <SafeKicker label="THE OWNERSHIP DIVIDE · PUBLIC VS PRIVATE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1030 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Rivals Let You{" "}
                <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Walk Out</span>
                </RedPenWrap>{" "}
                Today. Why Doesn&apos;t Rolex?
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                Follow the corporate ownership chart straight back to Geneva!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="STOCK TICKER" sub="Zero shares listed on any exchange" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color="#FFFFFF">
                  <span>NONE</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="OWNERSHIP SHIELD"
              caption="You cannot buy a single share of Rolex on Wall Street, Zurich, or Paris."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_11_geneva_bridge.mp4"
          mode="fullbleed"
          kicker="CAROUGE / GENEVA · SWISS CORPORATE STRUCTURE"
          badgeText="FOLLOW THE SHARES"
          badgeSub="Every watch brand answers to whoever signs off on quarterly targets."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={404}>
            <SafeKicker label="BEHIND THE MARBLE FACADE · PEEL REVEAL" tone="ink" />
            <CutoutStage
              mode="peel-reveal"
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              hiddenCutoutSrc="media/ep22/watch_box_cutout.png"
              revealFrame={28}
              cutoutWidth={480}
              startFrame={4}
            />
            <ContrastPenTag
              text="Not a hedge fund — a 1945 Swiss charitable foundation!"
              left={88}
              bottom={84}
              fontSize={38}
              tone="red"
              startFrame={18}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: hans_wilsdorf_foundation (502..1280) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={411}>
              <SafeKicker label="OFFICIAL SWISS FOUNDATION RECORD · GENEVA" tone="ink" />
              <EvidenceHighlightCard
                sourceHeader="FONDATION HANS WILSDORF · CAROUGE, GENEVA"
                filingMeta="ESTABLISHED AUGUST 1, 1945 · SOLE OWNER OF ROLEX HOLDING SA SINCE 1960"
                excerptLines={[
                  {
                    text: "Founded by Hans Wilsdorf in August 1945 as a private Swiss foundation;",
                    highlightPhrase: "August 1945",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "inherited 100% of his Rolex shares upon his death in 1960 — permanently",
                    highlightPhrase: "100% of his Rolex shares",
                    highlightColor: "red",
                    highlightFrame: 18,
                  },
                  {
                    text: "funding Geneva charities, schools, and social grants with zero outside stockholders.",
                  },
                ]}
                marginNote="Zero earnings calls forever!"
                x={140}
                y={220}
                width={1420}
                startFrame={-8}
              />
              <SourceBadge tag="PRIMARY RECORD" text="hanswilsdorf.ch/en/the-foundation" left={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_12_lake_geneva.mp4"
          mode="fullbleed"
          kicker="GENEVA CHARITABLE GOVERNANCE · SINCE 1960"
          badgeText="100% FOUNDATION OWNED"
          badgeSub="Dividends support Geneva schools, cultural grants, and local charities."
        >
          <BrollRedMarkerSpotNBE
            x={940}
            y={310}
            width={450}
            height={165}
            label="0 outside shareholders!"
            startFrame={10}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={413}>
            <SafeKicker label="THE ANTI-WALL-STREET SHIELD" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                No Stock Ticker. No Hedge Funds. No{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Quarterly</span>
                </RedPenWrap>{" "}
                Calls.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Nobody on Wall Street can force Geneva to pump extra watches into slow quarters!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="FOUNDATION STAKE" sub="Permanent sole shareholder since 1960" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>100%</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep22/watch_box_cutout.png"
              tag="GOVERNANCE ADVANTAGE"
              caption="Time horizon measured in decades — not 90-day analyst earnings targets."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={414}>
            <SafeKicker label="GOVERNANCE CHECKLIST · PRIVATE VS LISTED" tone="ink" />
            <ThermalReceipt
              header="FONDATION HANS WILSDORF"
              subHeader="PERMANENT GOVERNANCE SPEC"
              items={[
                { label: "FOUNDED BY HANS WILSDORF", price: "AUG 1, 1945" },
                { label: "100% SHARE TRANSFER", price: "1960" },
                { label: "PUBLIC EQUITY TICKER", price: "ZERO" },
                { label: "QUARTERLY EARNINGS CALLS", price: "ZERO" },
              ]}
              circleIndex={3}
              circleStartFrame={10}
              printStartFrame={-45}
              x={88}
              y={214}
              width={820}
              rotationDeg={-0.9}
              footer="NOW COMPARE THIS PATIENCE AGAINST THE REST OF SWITZERLAND"
            />
            <div style={{ position: "absolute", right: 88, top: 242 }}>
              <HeroMetricCard tag="SWISS EXPORTS" sub="Units cut in half since 2011!" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>−51%</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_16_swiss_valley.mp4"
          mode="fullbleed"
          kicker="SWISS HOROLOGY · STRUCTURAL SHAKEOUT"
          badgeText="SMARTWATCH SHOCK"
          badgeSub="Cheap quartz shipments collapsed — leaving a wildly polarized profit pool."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={416}>
            <SafeKicker label="FEDERATION OF THE SWISS WATCH INDUSTRY (FHS)" tone="ink" />
            <MarkerLineChart
              title="Swiss Watch Export Units Cut in Half Since 2011 Peak"
              subtitle="OFFICIAL FHS ANNUAL EXPORTED UNITS (MILLIONS OF WATCHES, 2011–2025)"
              series={[
                {
                  name: "Swiss Export Units (M)",
                  isRed: true,
                  points: [
                    { label: "2011", value: 29.8, displayValue: "29.8M" },
                    { label: "2015", value: 28.1, displayValue: "28.1M" },
                    { label: "2019", value: 20.6, displayValue: "20.6M" },
                    { label: "2023", value: 16.9, displayValue: "16.9M" },
                    { label: "2025", value: 14.6, displayValue: "14.6M" },
                  ],
                },
              ]}
              annotation={{ pointIndex: 4, seriesIndex: 0, text: "−51% vs 2011 peak!" }}
              x={88}
              y={212}
              width={1720}
              height={640}
              startFrame={-10}
            />
            <SourceBadge tag="FHS 2025" text="Federation of the Swiss Watch Industry Official Statistics" left={88} bottom={62} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: profit_pool_split (1280..1834) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep22/broll/broll_14_pocket_watches.mp4"
            mode="fullbleed"
            kicker="THE GREAT POLARIZATION · 2025 PROFIT POOL"
            badgeText="4 PRIVATE HOUSES"
            badgeSub="Rolex, Patek Philippe, Audemars Piguet, and Richard Mille take ~76% of all profits!"
          >
            <BrollFloatingStatChartNBE
              title="SWISS WATCH PROFIT POOL (2025)"
              unitLabel="% OF CHF 7.9B"
              bars={[
                { label: "Top 4 Private Houses", value: 76, displayValue: "~76%", isRed: true },
                { label: "3 Public Giants", value: 18, displayValue: "~18%" },
                { label: "All Others", value: 6, displayValue: "~6%" },
              ]}
              position="top-right"
              tone="ink"
              startFrame={8}
              durationFrames={118}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={422}>
            <SafeKicker label="THE 76% VS 18% PROFIT SPLIT (2025 EST.)" tone="ink" />
            <MarkerSplitBar
              title="Who Captures the Swiss Watch Industry's Profit Pool?"
              subtitle="MORGAN STANLEY ESTIMATE (CHF 7.9B TOTAL INDUSTRY OPERATING PROFIT, 2025)"
              segments={[
                { label: "4 Private Houses (Rolex · Patek · AP · RM)", value: 76, displayValue: "~76%", isRed: true },
                { label: "3 Public Groups (Swatch · Richemont · LVMH)", value: 18, displayValue: "~18%" },
                { label: "Rest", value: 6, displayValue: "6%" },
              ]}
              x={88}
              y={236}
              width={1744}
              height={380}
              startFrame={-28}
            />
            <SourceBadge tag="MORGAN STANLEY" text="Ninth Annual Swiss Watch Report (Feb 2026)" left={88} bottom={84} />
            <ContrastPenTag text="Four private houses take 3 out of every 4 francs of profit!" right={88} bottom={84} fontSize={36} tone="red" startFrame={8} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={423}>
            <SafeKicker label="MARGIN GAP · PRIVATE DISCIPLINE VS PUBLIC PRESSURE" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="TOP 4 PRIVATE HOUSES AVG MARGIN"
              leftValue={33}
              leftSuffix="%"
              leftDecimals={0}
              leftSub="Rolex · Patek Philippe · Audemars Piguet · Richard Mille"
              unitCount={66}
              unitShape="box"
              rightEyebrow="3 PUBLIC LUXURY GROUPS"
              rightStat="~10%"
              rightSub="Swatch Group · Richemont · LVMH watch divisions"
              rightCutoutSrc="media/ep22/steel_watch_cutout.png"
              startFrame={-10}
              slamFrame={16}
              y={178}
              height={740}
            />
            <SourceBadge tag="PROFIT POOL" text="Morgan Stanley & LuxeConsult Operating Margin Estimates (2025)" left={88} bottom={62} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_13_boardroom_charts.mp4"
          mode="fullbleed"
          kicker="PUBLIC CONGLOMERATE PRESSURE"
          badgeText="3 PUBLIC GIANTS: 18%"
          badgeSub="Swatch Group, Richemont, and LVMH split barely 18% of Swiss watch profits."
        />
      </Sequence>

      {/* ==================== BEAT 4: public_group_squeeze (1834..2692) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={431}>
              <SafeKicker label="THE QUARTERLY EARNINGS SQUEEZE" tone="red" />
              <PnLStatement
                filingTag="INCENTIVE COMPARISON · SLOW QUARTER STRESS TEST"
                title="Public Watch Conglomerate vs. Private Foundation"
                period="WHAT HAPPENS WHEN LUXURY DEMAND SOFTENS"
                unitNote="GOVERNANCE COMPARISON"
                valueColLabel="MOVE"
                pctColLabel="RESULT"
                rows={[
                  { label: "Public Group: Hit Q3 Revenue Guidance", value: "PUSH STOCK", pct: "DISCOUNT" },
                  { label: "Public Group: Catalog Variations", value: "FLOOD SKUs", pct: "DILUTION" },
                  { label: "Private Foundation: Earnings Pressure", value: "ZERO CALLS", pct: "SHIELDED" },
                  { label: "Private Foundation: Supply Move", value: "SIT TIGHT", pct: "PROTECT", highlightRed: true, isTotal: true },
                ]}
                circleRowIndex={3}
                circleStartFrame={12}
                startFrame={-24}
                x={88}
                y={212}
                width={1140}
                footnote="Based on Morgan Stanley & LuxeConsult governance analysis (Feb 2026)."
              />
              <CutoutSpecimenStrip
                src="media/nbe/marble_bank_cutout.png"
                tag="PATIENT CAPITAL"
                caption="Private governance removes the incentive to sacrifice brand equity for a 90-day beat."
                right={88}
                bottom={116}
                width={520}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_07_bright_desk.mp4"
          mode="fullbleed"
          kicker="QUARTERLY ANALYST PRESSURE"
          badgeText="PUSH EXTRA STOCK"
          badgeSub="Public executives face immediate pressure to hit quarterly shipment targets."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="90-DAY TARGETS"
            sublabel="Discounts kill prestige!"
            position="top-right"
            startFrame={8}
            durationFrames={100}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={433}>
            <SafeKicker label="THE DISCOUNTER'S TRAP" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1030 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
                Discount Once to{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Please</span>
                </RedPenWrap>{" "}
                Wall Street — Train Buyers to Wait for Sales.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.red, marginTop: 24 }}>
                Flooding retail channels solves one quarter and ruins ten years!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="PUBLIC AVG MARGIN" sub="Thinner margins · higher pressure" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>~10%</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep22/watch_box_cutout.png"
              tag="CHANNEL DISCIPLINE"
              caption="Authorized dealers never put new steel Rolex crowns on clearance markdown."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={434}>
            <SafeKicker label="THE PRIVATE FOUNDATION EDGE" tone="red" />
            <ThermalReceipt
              header="PRIVATE PATIENCE LEDGER"
              subHeader="WHEN DEMAND SOFTENS"
              items={[
                { label: "ACTIVIST HEDGE FUNDS", price: "NONE" },
                { label: "FACTORY OVERSTOCK DUMP", price: "NEVER" },
                { label: "CLEARANCE MARKDOWNS", price: "0.0%" },
                { label: "HARDEST LUXURY ASSET", price: "SAYING NO" },
              ]}
              circleIndex={3}
              circleStartFrame={10}
              printStartFrame={-45}
              x={88}
              y={214}
              width={810}
              rotationDeg={-0.8}
              footer="FONDATION HANS WILSDORF · PERMANENT DISCIPLINE"
            />
            <div style={{ position: "absolute", right: 88, top: 238 }}>
              <HeroMetricCard tag="PRIVATE HOUSES" sub="Capture ~76% of all Swiss profits" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>76%</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_03_gold_movement.mp4"
          mode="fullbleed"
          kicker="NOT GOLD. NOT SAPPHIRE CRYSTAL."
          badgeText="FREEDOM TO SAY NO"
          badgeSub="The hardest luxury asset to buy is the patience to leave inventory unsold."
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[5].startFrame} durationInFrames={S4[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={436}>
            <SafeKicker label="CHAPTER 04 THESIS" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1030 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                The Hardest Asset in Luxury Is the{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Freedom</span>
                </RedPenWrap>{" "}
                to Say No.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Not 18-karat gold. Not sapphire crystal. Pure governance patience!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="MOAT SUMMARY" sub="Charity-owned since 1960" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>SAY NO</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep22/cpo_wax_seal_cutout.png"
              tag="ACT 2 PIVOT NEXT"
              caption="Next: how Rolex took over Bucherer and entered the billion-dollar used-watch market."
              left={88}
              bottom={132}
              width={680}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[6].startFrame} durationInFrames={S4[6].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={437}>
            <SafeKicker label="ACT 1 → ACT 2 TRANSITION" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep22/cpo_wax_seal_cutout.png"
              backgroundWord="RESALE"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={560}
              rotationDeg={-3}
              startFrame={4}
            />
            <ContrastPenTag
              text="Now watch Geneva lock down the door — and capture resale!"
              left={88}
              bottom={84}
              fontSize={38}
              tone="ink"
              startFrame={8}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
