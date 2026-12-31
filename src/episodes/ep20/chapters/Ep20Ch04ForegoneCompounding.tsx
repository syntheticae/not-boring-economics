import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerDonutChart, MarkerSplitBar, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep20Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp20Chapter, sliceSubShots } from "./chapterHelpers";

const CH04 = getEp20Chapter("ch04");
const B1 = getBeat(CH04, "peer_earnings_divergence"); // 0..833 (833f)
const B2 = getBeat(CH04, "seven_year_profit_gap"); // 833..2206 (1373f)
const B3 = getBeat(CH04, "fee_income_pivot"); // 2206..3365 (1159f)

const S1 = sliceSubShots(B1, 140); // 6 shots: [139, 139, 139, 139, 139, 138]
const S2 = sliceSubShots(B2, 140); // 10 shots: [138, 138, 138, 137, 137, 137, 137, 137, 137, 137]
const S3 = sliceSubShots(B3, 130); // 9 shots: [129, 129, 129, 129, 129, 129, 129, 128, 128]

/**
 * 10 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](139, broll_08) + S1[3](139, broll_11) + S1[5](138, broll_01)
 * + S2[1](138, broll_04) + S2[3](137, broll_17) + S2[6](137, broll_18) + S2[8](137, broll_03)
 * + S3[0](129, broll_15) + S3[3](129, broll_16) + S3[5](129, broll_13)
 * = 1352f (40.2% of 3365f).
 */
export const brollDurationFrames = 1352;

export const Ep20Ch04ForegoneCompounding: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B2.startFrame - 16, endFrame: B2.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: peer_earnings_divergence (0..833) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_08.mp4"
          mode="fullbleed"
          kicker="CHAPTER 04 · THE FOREGONE COMPOUNDING AUDIT"
          badgeText="BIG FOUR 10-K COMPARISON"
          badgeSub="JPMorgan, Bank of America, and Citigroup all grew uncapped through 2017–2024."
        >
          <BrollFloatingStatChartNBE
            title="ASSET GROWTH (2017–2024)"
            unitLabel="SEC 10-K"
            bars={[
              { label: "JPMorgan Chase", value: 58, displayValue: "+58.0%" },
              { label: "Bank of America", value: 43, displayValue: "+43.0%" },
              { label: "Citigroup", value: 27.7, displayValue: "+27.7%" },
              { label: "Wells Fargo", value: 2, displayValue: "-1.1%", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={10}
            durationFrames={114}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S1[1]: V5.0 SELECTIVE MOTION — StagedMarkerLineChart (2017–2025 Peer Asset Divergence) */}
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={411}>
              <SafeKicker label="AUDITED ASSET CURVE · TOTAL ASSETS ($ TRILLIONS)" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 190 }}>
                <StagedMarkerLineChart
                  title="Uncapped Rivals Pulled Away While Wells Fargo Flatlined"
                  subtitle="AUDITED YEAR-END ASSETS ($T) · SEC FORM 10-K (2017 → 2025)"
                  surface="cream"
                  width={1744}
                  height={670}
                  maxValue={4.8}
                  calloutText="JPM +$1.89T VS. WFC FLATLINE"
                  calloutFrame={38}
                  series={[
                    {
                      name: "JPMorgan Chase",
                      revealStartFrame: 0,
                      revealDurationFrames: 34,
                      points: [
                        { label: "2017", value: 2.53, displayValue: "$2.53T" },
                        { label: "2019", value: 2.69, displayValue: "$2.69T" },
                        { label: "2021", value: 3.74, displayValue: "$3.74T" },
                        { label: "2024", value: 4.00, displayValue: "$4.00T" },
                        { label: "2025", value: 4.42, displayValue: "$4.42T" },
                      ],
                    },
                    {
                      name: "Wells Fargo (Capped '18–'25)",
                      isRed: true,
                      revealStartFrame: 16,
                      revealDurationFrames: 34,
                      points: [
                        { label: "2017", value: 1.95, displayValue: "$1.95T" },
                        { label: "2019", value: 1.93, displayValue: "$1.93T" },
                        { label: "2021", value: 1.95, displayValue: "$1.95T" },
                        { label: "2024", value: 1.93, displayValue: "$1.93T" },
                        { label: "2025", value: 2.15, displayValue: "$2.15T" },
                      ],
                    },
                  ]}
                />
              </div>
              <SourceBadge tag="SEC EDGAR" text="JPM & WFC Audited Form 10-K Filings (FY2017–FY2025)" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={412}>
            <SafeKicker label="THE DEPOSIT SCALE CHASM" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 226, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                JPMorgan Added{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>$962 Billion</span>
                </RedPenWrap>{" "}
                in Deposits Alone.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                JPM&apos;s new deposit growth alone was half of Wells Fargo&apos;s entire bank!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <HeroMetricCard tag="JPMORGAN ASSET GROWTH" sub="$2.53T (2017) → $4.00T (2024)" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>+58.0%</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep20/marble_bank_cutout.png"
              tag="BANK OF AMERICA TOO"
              caption="BAC expanded +43.0% ($2.28T → $3.26T) over the exact same seven years."
              left={88}
              bottom={112}
              width={560}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_11.mp4"
          mode="fullbleed"
          kicker="EVEN CITIGROUP SURGED RIGHT PAST WELLS FARGO"
          badgeText="3RD → 4TH IN U.S."
          badgeSub="Citigroup started $109B smaller in 2017 and finished $423B larger by 2024."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={414}>
            <SafeKicker label="RANKING DROP · CITIGROUP OVERTAKE" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1000 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Citigroup Started Smaller — and Passed WFC by{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>$423 Billion.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                WFC dropped from #3 U.S. megabank to #4 — and still sits #4 today!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="CITIGROUP VS. WELLS FARGO (2024)"
                fromValue="WFC $1.93T"
                toValue="CITI $2.35T"
                flipFrame={16}
                flipDuration={14}
                tone="ink"
                width={500}
                fontSize={62}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep20/vault_clamp_cutout.png"
              tag="PERMANENT MARKET SHARE"
              caption="Citi grew +27.7% ($1.84T → $2.35T) while Wells Fargo stayed bolted to 2017."
              right={88}
              bottom={112}
              width={500}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_01.mp4"
          mode="fullbleed"
          kicker="NOW CONVERT ASSETS INTO NET INTEREST INCOME"
          badgeText="THE RATE-HIKE WINDFALL WFC MISSED"
          badgeSub="When the Fed hiked rates in 2022–2024, larger uncapped deposit books printed billions."
        />
      </Sequence>

      {/* ==================== BEAT 2: seven_year_profit_gap (833..2206) ==================== */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={420}>
              <SafeKicker label="NET INTEREST INCOME · 2017 VS. 2025" tone="red" />
              <MarkerChart
                title="Rivals Nearly Doubled Net Interest Income — WFC Shrank -4.2%"
                subtitle="AUDITED ANNUAL NET INTEREST INCOME ($ BILLIONS) · FY2017 VS. FY2025 10-K"
                data={[
                  { label: "WFC '17", value: 49.56, displayValue: "$49.6B" },
                  { label: "WFC '25", value: 47.48, displayValue: "$47.5B", isRed: true },
                  { label: "BAC '25", value: 60.10, displayValue: "$60.1B" },
                  { label: "JPM '25", value: 95.44, displayValue: "$95.4B" },
                ]}
                x={88}
                y={192}
                width={1744}
                height={660}
                startFrame={-36}
              />
              <SourceBadge tag="SEC 10-K" text="JPM NII jumped +90.5% ($50.1B → $95.4B) while WFC fell -4.2%" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_04.mp4"
          mode="fullbleed"
          kicker="2021 TROUGH · ZERO RATES + HARD ASSET CAP"
          badgeText="$35.8B NII TROUGH"
          badgeSub="With rates near zero and assets capped, Wells Fargo's core lending income plunged."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={422}>
            <SafeKicker label="SEC 10-K · 7-YEAR CUMULATIVE NET INCOME" tone="red" />
            <PnLStatement
              filingTag="CUMULATIVE NET INCOME · FY2018–FY2024"
              title="Seven Full Years Under the Fed Asset Cap"
              period="AUDITED FORM 10-K TOTALS"
              rows={[
                { label: "JPMorgan Chase (2018–2024 Total)", value: "$292.06B" },
                { label: "Bank of America (2018–2024 Total)", value: "$186.25B" },
                { label: "Wells Fargo (2018–2024 Total)", value: "$120.13B", highlightRed: true },
                { label: "WFC Gap Behind Bank of America", value: "-$66.12B", highlightRed: true },
                { label: "WFC Gap Behind JPMorgan Chase", value: "-$171.93B", isTotal: true, highlightRed: true },
              ]}
              circleRowIndex={4}
              circleStartFrame={14}
              startFrame={-30}
              x={88}
              y={204}
              width={1120}
              footnote="Audited GAAP Net Income summed across FY2018–FY2024 Form 10-K filings."
            />
            <div style={{ position: "absolute", right: 88, top: 235 }}>
              <HeroMetricCard tag="PROFIT CHASM VS. JPM" sub="2018–2024 cumulative net income" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={12} padX={14} padY={10} color="#FFFFFF">
                  <span>-$172B</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_17.mp4"
          mode="fullbleed"
          kicker="DO THE 7-YEAR PROFIT BRIDGE"
          badgeText="$120.1B VS. $292.1B"
          badgeSub="Even excluding JPM's investment bank, WFC trailed Bank of America by $66.1B."
        />
      </Sequence>

      {/* S2[4]: ~50% midpoint of Ch04 — MarkerWaterfallChart of Cumulative Profit Gap */}
      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={424}>
            <SafeKicker label="THE 7-YEAR CUMULATIVE PROFIT WATERFALL (2018–2024)" tone="red" />
            <MarkerWaterfallChart
              title="Cumulative Net Income: Wells Fargo vs. Uncapped Rivals ($B)"
              subtitle="AUDITED 7-YEAR TOTALS (FY2018–FY2024 SEC FORM 10-K)"
              steps={[
                { label: "WFC 7-Yr Profit", delta: 120.1, displayValue: "$120.1B", kind: "start" },
                { label: "BofA Extra", delta: 66.2, displayValue: "+$66.2B", kind: "positive" },
                { label: "JPM Extra", delta: 105.8, displayValue: "+$105.8B", kind: "positive", isRed: true },
                { label: "JPM 7-Yr Total", delta: 292.1, displayValue: "$292.1B", kind: "total", isRed: true },
              ]}
              x={88}
              y={192}
              width={1744}
              height={660}
              startFrame={-36}
            />
            <SourceBadge tag="AUDITED 10-K" text="WFC $120.13B vs BAC $186.25B (-$66.1B) vs JPM $292.06B (-$171.9B)" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={425}>
            <SafeKicker label="WHY WALL STREET CALLS THIS THE COSTLIEST CAP" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1000 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                $66B to $172B in Foregone Scale — From{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>$2.6M in Fees.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Not every dollar was the cap — but being frozen for 7.3 years locked the gap!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <HeroMetricCard tag="7-YR GAP VS. BOFA" sub="Closer retail-bank peer" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>-$66.1B</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep20/deposit_stack_cutout.png"
              tag="FAIR FORENSIC NOTE"
              caption="JPM's larger investment bank drove part of the gap; BofA is the cleaner retail comp."
              left={88}
              bottom={112}
              width={560}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_18.mp4"
          mode="fullbleed"
          kicker="HOW WELLS FARGO SURVIVED UNDER THE ROOF"
          badgeText="THE FEE-INCOME PIVOT"
          badgeSub="If you can't grow your balance sheet, you have to squeeze more fees out of every dollar."
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={88}
            y={772}
            width={560}
            height={54}
            startFrame={8}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={427}>
            <SafeKicker label="PRIMARY FILINGS · BIG-THREE NET INTEREST INCOME" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="AUDITED SEC FORM 10-K FILINGS · FY2017–FY2025"
              filingMeta="EDGAR XBRL CROSS-AUDIT · WFC, JPM, BAC"
              excerptLines={[
                {
                  text: "JPMorgan net interest income rose from $50.1B (2017) to $95.4B (2025);",
                  highlightPhrase: "$50.1B (2017) to $95.4B (2025)",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Bank of America climbed from $45.2B to $60.1B over the same period;",
                },
                {
                  text: "Wells Fargo slipped -4.2% from $49.6B down to $47.5B in FY2025.",
                  highlightPhrase: "slipped -4.2% from $49.6B down to $47.5B",
                  highlightColor: "red",
                  highlightFrame: 14,
                },
              ]}
              marginNote="Identical rate cycle — opposite balance sheets!"
              x={140}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="XBRL VERIFIED" text="WFC 0000072971 · JPM 0000019617 · BAC 0000070858" left={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_03.mp4"
          mode="fullbleed"
          kicker="SQUEEZING EVERY DOLLAR OF ASSETS"
          badgeText="CAP-LIGHT REVENUE"
          badgeSub="Asset-light fees don't expand the balance sheet — so Scharf pivoted hard into fees."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[9].startFrame} durationInFrames={S2[9].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={429}>
            <SafeKicker label="THE SURVIVAL PLAYBOOK" tone="red" />
            <ThermalReceipt
              header="CAP-ERA SURVIVAL RECEIPT"
              subHeader="HOW WFC HELD ~$20B PROFIT UNDER THE CAP"
              items={[
                { label: "ASSET-LIGHT FEE MIX (FY25)", price: "43.3%" },
                { label: "NONINTEREST FEES (FY25)", price: "$36.22B" },
                { label: "BRANCHES CUT (2016 → '26)", price: "-1,932" },
                { label: "STAFF REDUCED (2017 → '26)", price: "-57,700" },
              ]}
              circleIndex={0}
              circleStartFrame={8}
              printStartFrame={-40}
              x={88}
              y={208}
              width={780}
              rotationDeg={-1.1}
              footer="SOURCE: WFC FY2025 FORM 10-K & Q3 2026 10-Q"
            />
            <div style={{ position: "absolute", right: 88, top: 244 }}>
              <HeroMetricCard tag="FY2025 NET INCOME" sub="Leaner bank still earned $21.3B" accent="red" width={490}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>$21.3B</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: fee_income_pivot (2206..3365) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_15.mp4"
          mode="fullbleed"
          kicker="THE CAP-ERA PIVOT · FEE INCOME & COST CUTS"
          badgeText="43.3% FEE REVENUE"
          badgeSub="Wealth management, credit cards, and advisory fees don't eat asset-cap space."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep20/marble_bank_cutout.png"
            label="CAP-LIGHT MIX"
            sublabel="$36.2B in FY25 fees!"
            position="top-right"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S3[1]: ~75% sampled still — MarkerDonutChart of FY2025 WFC Revenue Mix! */}
      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={431}>
              <SafeKicker label="FY2025 FORM 10-K · $83.7B REVENUE MIX" tone="red" />
              <MarkerDonutChart
                title="How Wells Fargo Pivoted Into Asset-Light Fee Revenue"
                subtitle="FY2025 TOTAL REVENUE ($83.70B) — NONINTEREST FEES REACHED 43.3%"
                centerLabel="43.3%"
                centerSub="FEE REVENUE"
                slices={[
                  { label: "Net Interest Income", value: 47.48, displayValue: "$47.5B (56.7%)" },
                  { label: "Wealth & Invest. Mgmt Fees", value: 12.64, displayValue: "$12.6B", isRed: true },
                  { label: "Corp & Inv. Banking Fees", value: 11.68, displayValue: "$11.7B", isRed: true },
                  { label: "Consumer & Comm. Fees", value: 11.90, displayValue: "$11.9B" },
                ]}
                x={88}
                y={192}
                width={1744}
                height={660}
                startFrame={-36}
              />
              <SourceBadge tag="WFC FY25 10-K" text="Noninterest income $36.22B / $83.70B total revenue" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={432}>
            <SafeKicker label="FY2025 SEGMENT NONINTEREST FEE ENGINES" tone="red" />
            <PnLStatement
              filingTag="WFC FY2025 FORM 10-K · NOTE 25 SEGMENTS"
              title="Balance-Sheet-Light Fee Divisions"
              period="FY2025 AUDITED"
              rows={[
                { label: "Wealth & Investment Management (WIM)", value: "$12.64B", highlightRed: true },
                { label: "Corporate & Investment Banking (CIB)", value: "$11.68B", highlightRed: true },
                { label: "Consumer Banking & Lending (CBL)", value: "$8.18B" },
                { label: "Commercial Banking", value: "$4.08B" },
                { label: "Total Noninterest Expense", value: "$54.84B", isTotal: true },
              ]}
              circleRowIndex={0}
              circleStartFrame={12}
              startFrame={-28}
              x={88}
              y={210}
              width={1120}
              footnote="Asset-light advisory, wealth & card fees bypassed the $1.95T ceiling."
            />
            <div style={{ position: "absolute", right: 88, top: 235 }}>
              <HeroMetricCard tag="FY2025 DILUTED EPS" sub="Up via buybacks & cost cuts" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>$6.26</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_16.mp4"
          mode="fullbleed"
          kicker="RESTRUCTURING UNDER THE CEILING"
          badgeText="58,000 FEWER ROLES"
          badgeSub="Unable to grow assets, management trimmed 22% of headcount and a third of branches."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={434}>
            <SafeKicker label="THE PHYSICAL FOOTPRINT SHRINK (2016 → Q3 2026)" tone="ink" />
            <MarkerSplitBar
              title="Retail Branch Network Slimmed by Nearly One-Third"
              subtitle="OVER 6,000 BRANCHES IN 2016 → 4,068 BRANCHES BY Q3 2026 (FORM 10-Q)"
              segments={[
                { label: "Active Branches (4,068)", value: 67, displayValue: "4,068 OPEN" },
                { label: "Closed Since 2016 (~1,932)", value: 33, displayValue: "-33% CUT", isRed: true },
              ]}
              x={88}
              y={236}
              width={1744}
              height={380}
              startFrame={-36}
            />
            <SourceBadge tag="Q3 2026 10-Q" text="Employees fell from ~262,700 (2017) to 205,000 (Q3 2026)" left={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_13.mp4"
          mode="fullbleed"
          kicker="SMALLER FOOTPRINT · HIGHER EFFICIENCY"
          badgeText="205,000 EMPLOYEES"
          badgeSub="Down ~58,000 roles from 2017 — freeing capital for buybacks and compliance."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={436}>
            <SafeKicker label="THE LEANER FOOTPRINT" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1000 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Fewer Branches. Leaner Staff. Still{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Pinned at $1.95T.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Let&apos;s put the whole balance-sheet cage on our bright studio 3D desk!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="WELLS FARGO RETAIL BRANCHES"
                fromValue="6,000+ ('16)"
                toValue="4,068 ('26)"
                flipFrame={16}
                flipDuration={14}
                tone="ink"
                width={500}
                fontSize={62}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep20/marble_bank_cutout.png"
              tag="EFFICIENCY DRIVE"
              caption="Cost discipline kept net income near $21B even with zero balance-sheet growth."
              right={88}
              bottom={112}
              width={500}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={437}>
            <SafeKicker label="NEXT · 3D VAULT MECHANICS" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep20/marble_bank_cutout.png"
              callouts={[
                { fromX: 430, fromY: 420, toX: 630, toY: 465, label: "4,068 active branches", noteX: 90, noteY: 345, startFrame: 6 },
                { fromX: 1470, fromY: 425, toX: 1280, toY: 470, label: "43.3% fee-driven mix", noteX: 1310, noteY: 345, startFrame: 12 },
              ]}
              x={575}
              y={260}
              cutoutWidth={770}
              startFrame={-8}
              stickerBorderPx={0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={438}>
            <SafeKicker label="CHAPTER 05 · INSIDE THE HYDRAULIC CAGE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 226, width: 820 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                See Both Halves of the Cap in 3D: Freeze vs. Release.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                Watch where the rejected deposits spilled — and what snapped open in 2025!
              </div>
            </div>
            <ForensicStamp
              topLabel="CHAPTER 05 · STUDIO 3D"
              text="CAGE VS. SURGE"
              subLabel="2018–2025 CAP → JUNE 2025 BREAKOUT"
              startFrame={6}
              x={980}
              y={254}
              width={780}
              rotationDeg={-3.5}
              color={NBE_COLORS.red}
            />
            <CutoutSpecimenStrip
              src="media/ep20/vault_clamp_cutout.png"
              tag="3D VAULT MODEL"
              caption="Next: our 3D diorama tracks the exact cash deflection under the $1.95T roof."
              right={88}
              bottom={112}
              width={540}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
