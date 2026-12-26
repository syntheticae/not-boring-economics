import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerDonutChart, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  DarkLedgerGrid,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep18Ui";
import { buildBeatSfx, getBeat, getEp18Chapter, sliceSubShots } from "./chapterHelpers";

const CH04 = getEp18Chapter("ch04");
const B1 = getBeat(CH04, "lottery_two_way_trap"); // 0..1085 (1085f)
const B2 = getBeat(CH04, "radford_instant_money_rebirth"); // 1085..2055 (970f)
const B3 = getBeat(CH04, "soviet_dacha_nomenklatura"); // 2055..3234 (1179f)

const S1 = sliceSubShots(B1, 138); // 8 shots: [136,136,136,136,136,135,135,135]
const S2 = sliceSubShots(B2, 139); // 7 shots: [139,139,139,139,138,138,138]
const S3 = sliceSubShots(B3, 132); // 9 shots: [131 x 9]

/**
 * 8 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](136, broll_16_canyon_cliffs) + S1[4](136, broll_07_california_sand)
 * + S1[7](135, broll_08_beach_umbrellas) + S2[0](139, broll_05_factory_line)
 * + S2[4](138, broll_13_desk_clock) + S3[0](131, broll_09_waterfront_homes)
 * + S3[4](131, broll_17_key_handover) + S3[7](131, broll_18_coastal_cliffs)
 * = 1077f (33.3% of 3234f).
 */
export const brollDurationFrames = 1077;

export const Ep18Ch04LotteriesAndShadowMarkets: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.19}
        bgmUnderVoVol={0.1}
        bgmOutroVol={0.18}
        silenceDips={[
          { startFrame: 1069, endFrame: 1085, fadeFrames: 5 },
          { startFrame: 2039, endFrame: 2055, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: lottery_two_way_trap (0..1085) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_16_canyon_cliffs.mp4"
            mode="fullbleed"
            kicker="CHAPTER 04 · CURRENCY #2: RANDOM PERMIT LOTTERIES"
          />
          <div style={{ position: "absolute", right: 88, top: 238, zIndex: 32 }}>
            <HeroMetricCard tag="BLM 'THE WAVE' CAP" sub="64 daily hikers allowed on fragile sandstone!" accent="red" width={480}>
              64 / DAY
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="America's rarest wilderness permits already ration access by lottery!" left={88} bottom={118} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={48}>
            <SafeKicker label="U.S. BUREAU OF LAND MANAGEMENT · PARIA CANYON 'THE WAVE' LOTTERY" tone="ink" />
            <MarkerDonutChart
              title="BLM 'The Wave' Permit Lottery Odds"
              subtitle="168,317 APPLICATIONS · 64 DAILY HIKERS CAP (RECREATION.GOV)"
              slices={[
                { label: "Winners", value: 2, displayValue: "~2.0%", isRed: true },
                { label: "Rejected", value: 98, displayValue: "~98.0%" },
              ]}
              centerLabel="2%"
              centerSub="WIN RATE"
              x={88}
              y={178}
              width={960}
              height={680}
              startFrame={-20}
            />
            <div style={{ position: "absolute", right: 88, top: 262 }}>
              <HeroMetricCard tag="NON-TRANSFERABLE RULE" sub="Photo ID checked at trailhead — zero trades!" accent="ink" width={490}>
                ID LOCKED
              </HeroMetricCard>
            </div>
            <SourceBadge tag="RECREATION.GOV" text="COYOTE BUTTES NORTH PERMIT LOTTERY · U.S. DEPT. OF THE INTERIOR" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={49}>
              <SafeKicker label="FORK A: BAN TRADING — THE MISALLOCATION TRAP" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="ALVIN E. ROTH (2015) · WHO GETS WHAT — AND WHY · MARKET DESIGN AXIOM"
                filingMeta="PREFERENCE INTENSITY BLINDNESS IN UNTRADEABLE LOTTERIES"
                excerptLines={[
                  { text: "A random draw treats mild curiosity and a lifelong passion as identical 1-ticket entries." },
                  {
                    text: "Ban secondary trades and a winner who hates sand gets Malibu while a dedicated surfer stays locked inland.",
                    highlightPhrase: "winner who hates sand gets Malibu",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Both households want to swap — yet non-transferable rules outlaw a mutually beneficial trade.",
                    highlightPhrase: "outlaw a mutually beneficial trade",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Randomness is fair on paper — wasteful in human joy!"
                startFrame={0}
                x={88}
                y={192}
                width={1180}
              />
              <div style={{ position: "absolute", right: 88, top: 264 }}>
                <HeroMetricCard tag="PARETO EFFICIENCY" sub="Wrong house, wrong family, zero swap!" accent="red" width={460}>
                  MISMATCH
                </HeroMetricCard>
              </div>
              <SourceBadge tag="ROTH (2015)" text="2012 NOBEL MEMORIAL PRIZE IN ECONOMIC SCIENCES · MARKET DESIGN" left={88} bottom={64} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <DeskCameraCanvas
          worldWidth={1920}
          worldHeight={1080}
          keyframes={[
            { frame: 0, fx: 945, fy: 540, zoom: 1.01 },
            { frame: S1[3].durationFrames - 8, fx: 975, fy: 540, zoom: 1.03 },
          ]}
        >
          <SafeKicker label="THE BLOCKED SWAP INSIDE AN UNTRADEABLE LOTTERY" tone="ink" left={104} />
          <ThermalReceipt
            header="WINNER #0412 · SKIER IN DENVER"
            subHeader="WON MALIBU JULY PERMIT"
            items={[
              { label: "Loves Mountain Powder", price: "10 / 10" },
              { label: "Hates Sunburn & Sand", price: "1 / 10" },
              { label: "Wants Aspen Cabin Instead", price: "BLOCKED" },
              { label: "Legal Right to Swap?", price: "FORBIDDEN" },
            ]}
            circleIndex={3}
            circleStartFrame={8}
            printStartFrame={-45}
            x={108}
            y={202}
            width={560}
            rotationDeg={-1.4}
          />
          <PnLStatement
            filingTag="ROTH (2015)  ·  LOTTERY MISMATCH"
            title="LOSER #2,891 · LIFELONG SURFER"
            period="LOCKED INLAND BY RANDOM DRAW"
            x={736}
            y={214}
            width={1060}
            rows={[
              { label: "Wakes at 5:30 AM for Pacific Swell", value: "10 / 10 VALUE" },
              { label: "Annual Malibu Lottery Odds (1 / 3,000)", value: "0.033% CHANCE" },
              { label: "Expected Wait Between Winning Years", value: "3,000 YEARS", highlightRed: true },
              { label: "Welfare Lost by Blocking Voluntary Swap", value: "MASSIVE WASTE", isTotal: true },
            ]}
            circleRowIndex={2}
            circleStartFrame={10}
          />
          <SourceBadge tag="DEADWEIGHT MISMATCH" text="ZERO PRICE SIGNAL = ZERO MATCH BETWEEN PASSION AND PLACE" left={108} bottom={66} />
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_07_california_sand.mp4"
            mode="fullbleed"
            kicker="FORK B: ALLOW WINNERS TO TRADE THEIR BEACH PERMIT"
          />
          <div style={{ position: "absolute", right: 88, top: 242, zIndex: 32 }}>
            <HeroMetricCard tag="PERMIT EXCHANGE OPENS" sub="Watch what happens before sunset!" accent="light" width={480}>
              SWAP ON
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Let lottery winners swap beach weeks for ski cabins & Courtside seats!" left={88} bottom={118} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={50}>
            <SafeKicker label="THE 24-HOUR REBIRTH OF MONEY" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 234, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 94, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96 }}>
                THE SECOND SCARCE PERMITS BECOME TRADEABLE, EXCHANGE RATES SNAP INTO PLACE.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.red, backgroundColor: "#FFFFFF", display: "inline-block", padding: "8px 22px", marginTop: 26 }}>
                1 Malibu August Week = 3 Aspen Weeks = 2 Finals Floor Seats!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 224 }}>
              <HeroMetricCard tag="TIME TO REINVENT $" sub="A liquid unit of account emerges overnight!" accent="red" width={470}>
                &lt; 24 HRS
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep18/house_key_cutout.png"
              tag="PERMIT CLEARING RATE"
              caption="Tradeable beach permits price themselves instantly"
              width={470}
            />
            <SourceBadge dark tag="SPONTANEOUS PRICES" text="TRADEABLE RATION COUPONS AUTOMATICALLY BECOME SHADOW CURRENCY" left={88} bottom={64} />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={51}>
            <SafeKicker label="THE LOTTERY PARADOX IN TWO LINES" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep18/house_key_cutout.png"
              backgroundWord="SHADOW $"
              backgroundWordColor={NBE_COLORS.red}
              x={88}
              y={178}
              width={1060}
              height={736}
              cutoutWidth={480}
            />
            <div style={{ position: "absolute", right: 88, top: 258 }}>
              <HeroMetricCard tag="TWO-WAY LOTTERY TRAP" sub="Untradeable = waste · Tradeable = money!" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>2 TRAPS</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="MECHANISM PROOF" text="YOU CANNOT ALLOW VOLUNTARY EXCHANGE WITHOUT RECREATING PRICE SIGNALS" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_08_beach_umbrellas.mp4"
            mode="fullbleed"
            kicker="HISTORICAL PROOF · R. A. RADFORD (ECONOMICA, NOV 1945)"
          />
          <div style={{ position: "absolute", right: 88, top: 242, zIndex: 32 }}>
            <HeroMetricCard tag="1945 ECONOMICA PAPER" sub="Zero factories, zero wages, equal rations!" accent="red" width={480}>
              1945 PROOF
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="British economist R. A. Radford watched money sprout from equal parcels!" left={88} bottom={118} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: radford_instant_money_rebirth (1085..2055) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_05_factory_line.mp4"
            mode="fullbleed"
            kicker="EQUAL RED CROSS PARCELS · ZERO JOBS, ZERO PAYCHECKS"
          />
          <div style={{ position: "absolute", right: 88, top: 240, zIndex: 32 }}>
            <HeroMetricCard tag="STARTING ENDOWMENT" sub="Identical tinned milk, jam, coffee & chocolate!" accent="light" width={480}>
              100% EQUAL
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Everyone received the exact same weekly parcel — yet tastes differed!" left={88} bottom={118} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={52}>
              <SafeKicker label="R. A. RADFORD (NOV 1945) · ECONOMICA VOL. 12, NO. 48, PP. 189–201" tone="ink" />
              <EvidenceHighlightCard
                sourceHeader='R. A. RADFORD (1945) · "THE ECONOMIC ORGANISATION OF A P.O.W. CAMP" · ECONOMICA'
                filingMeta="HOW PRICE BOARDS EMERGE WITHOUT FACTORIES OR WAGES"
                excerptLines={[
                  { text: "Prisoners performed zero production and received identical Red Cross ration parcels." },
                  {
                    text: "Within days, barter gave way to posted Exchange & Mart price boards quoted in a single unit of account.",
                    highlightPhrase: "posted Exchange & Mart price boards",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Coffee lovers, tea drinkers, and non-smokers cleared trades effortlessly using posted market prices.",
                    highlightPhrase: "cleared trades effortlessly using posted market prices",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Money wasn't invented for factories — it emerged from different human tastes!"
                startFrame={0}
                x={88}
                y={192}
                width={1180}
              />
              <div style={{ position: "absolute", right: 88, top: 264 }}>
                <HeroMetricCard tag="POSTED EXCHANGE BOARD" sub="1 tin milk, 1 jam, 1 chocolate — priced live!" accent="ink" width={460}>
                  LIVE PRICES
                </HeroMetricCard>
              </div>
              <SourceBadge tag="ECONOMICA (1945)" text="LONDON SCHOOL OF ECONOMICS · DOI 10.2307/2550133" left={88} bottom={64} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={53}>
            <SafeKicker label="FROM EQUAL PARCELS TO SPONTANEOUS CURRENCY" tone="red" />
            <MarkerWaterfallChart
              title="How Equal Non-Cash Endowments Reinvent Money"
              subtitle="RADFORD (1945) EXCHANGE EMERGENCE BRIDGE (INDEXED LIQUIDITY SCORE)"
              steps={[
                { label: "Equal Parcels", delta: 20, displayValue: "Equal Rations", kind: "start" },
                { label: "Different Tastes", delta: 25, displayValue: "+25 Swap Gain", kind: "positive" },
                { label: "Barter Friction", delta: -15, displayValue: "-15 Mismatch", kind: "negative" },
                { label: "Unit of Account", delta: 70, displayValue: "+70 Price Board", kind: "positive", isRed: true },
                { label: "Shadow Money", delta: 100, displayValue: "100% Currency", kind: "total", isRed: true },
              ]}
              x={88}
              y={184}
              width={1150}
              height={650}
              startFrame={-20}
            />
            <div style={{ position: "absolute", right: 88, top: 262 }}>
              <HeroMetricCard tag="WHY MONEY EMERGED" sub="Different humans value scarce things differently!" accent="red" width={470}>
                TASTE ≠
              </HeroMetricCard>
            </div>
            <SourceBadge tag="RADFORD LESSON" text="EVEN WITH ZERO LABOR & EQUAL GOODS, PRICE SIGNALS MAXIMIZE HUMAN WELFARE" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={54}>
            <SafeKicker label="POST-AI SHADOW EXCHANGE BOARD" tone="ink" />
            <ThermalReceipt
              header="POST-CASH PERMIT CLEARINGHOUSE"
              subHeader="SPONTANEOUS SHADOW RATES"
              items={[
                { label: "1 Wk Malibu Carbon Beach", price: "1,000 PTS" },
                { label: "1 Wk Aspen Powder Chalet", price: "340 PTS" },
                { label: "2 Floor Seats · Finals G7", price: "480 PTS" },
                { label: "10,000 GPU Training Hours", price: "180 PTS" },
              ]}
              circleIndex={0}
              circleStartFrame={8}
              printStartFrame={-45}
              x={108}
              y={198}
              width={560}
              rotationDeg={-1.2}
            />
            <div style={{ position: "absolute", right: 88, top: 256 }}>
              <HeroMetricCard tag="CONGRATULATIONS" sub="You banned dollars — and reinvented money!" accent="light" width={490}>
                NEW CASH
              </HeroMetricCard>
            </div>
            <SourceBadge tag="SHADOW LEDGER" text="COMPUTE CREDITS OR PERMIT TOKENS IMMEDIATELY ACT AS MONEY" left={108} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_13_desk_clock.mp4"
            mode="fullbleed"
            kicker="WHAT IF THE STATE OUTLAWS ALL PERMIT TRADING?"
          />
          <div style={{ position: "absolute", right: 88, top: 240, zIndex: 32 }}>
            <HeroMetricCard tag="ENTER CURRENCY #3" sub="Merit boards, AI committees & social rank!" accent="ink" width={480}>
              COMMITTEE
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Ban both prices AND trading, and someone must sit on an allocation committee!" left={88} bottom={118} fontSize={40} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.78} />
          <MotionHold seed={55}>
            <SafeKicker label="CURRENCY #3 · MERIT BOARDS, ALGORITHMS & POLITICAL STATUS" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 236, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 96, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96 }}>
                {"\"LET AN IMPARTIAL COUNCIL AWARD THE BEACH HOUSE TO ARTISTS & HEROES!\""}
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                The twentieth century ran a seventy-year continental test of that exact rule!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 224 }}>
              <HeroMetricCard tag="70-YEAR TEST CASE" sub="Zero-ruble Soviet Black Sea coastal villas!" accent="ink" width={470}>
                U.S.S.R.
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep18/beach_house_cutout.png"
              tag="STATE GOSDACHI ARCHIVE"
              caption="Crimea, Sochi & Peredelkino coastal estates"
              width={470}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={56}>
            <SafeKicker label="JÁNOS KORNAI (1980) & MIKHAIL VOSLENSKY (1984)" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="JÁNOS KORNAI (1980) ECONOMICS OF SHORTAGE · MIKHAIL VOSLENSKY (1984) NOMENKLATURA"
              filingMeta="BUREAUCRATIC ALLOCATION OF ZERO-PRICE COASTAL VILLAS (GOSDACHI)"
              excerptLines={[
                { text: "In the Soviet Union, private coastal land sales were abolished and state dachas carried near-zero ruble rent." },
                {
                  text: "Black Sea villas in Crimea & Sochi and pine estates in Peredelkino were assigned exclusively by rank.",
                  highlightPhrase: "assigned exclusively by rank",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Lose committee favor and your family lost the villa keys overnight — turning privilege into obedience.",
                  highlightPhrase: "lost the villa keys overnight",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Abolish open bidding and bureaucracy becomes the landlord!"
              startFrame={0}
              x={88}
              y={192}
              width={1180}
            />
            <div style={{ position: "absolute", right: 88, top: 264 }}>
              <HeroMetricCard tag="OFFICIAL VILLA RENT" sub="Free on paper — priceless in political rank!" accent="red" width={460}>
                ~0 RUBLES
              </HeroMetricCard>
            </div>
            <SourceBadge tag="KORNAI & VOSLENSKY" text="NORTH-HOLLAND (1980) · DOUBLEDAY ARCHIVE (1984)" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: soviet_dacha_nomenklatura (2055..3234) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_09_waterfront_homes.mp4"
            mode="fullbleed"
            kicker="CRIMEA, SOCHI & PEREDELKINO · ZERO-PRICE COASTAL ESTATES"
          />
          <div style={{ position: "absolute", right: 88, top: 240, zIndex: 32 }}>
            <HeroMetricCard tag="WHO GOT THE KEYS?" sub="Ministries, generals, academy & writers' chairs!" accent="ink" width={480}>
              <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color={NBE_COLORS.red}>
                <span>TOP ~1.5%</span>
              </RedPenWrap>
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Ordinary factory workers got crowded dormitories — insiders got Black Sea cliffs!" left={88} bottom={118} fontSize={40} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={57}>
            <SafeKicker label="NOMENKLATURA PRIVILEGE vs. ORDINARY CITIZEN ACCESS" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="SOVIET HOUSEHOLDS OUTSIDE NOMENKLATURA"
              leftValue={98.5}
              leftPrefix=""
              leftSuffix="%"
              leftDecimals={1}
              leftSub="SHARED SANATORIUM BUNK VOUCHERS & MULTI-YEAR LISTS"
              unitCount={80}
              unitShape="dot"
              rightEyebrow="PARTY & MINISTRY NOMENKLATURA"
              rightStat="100% KEYS"
              rightSub="CAPTURED EVERY PRIME STATE COASTAL DACHA"
              rightCutoutSrc="media/ep18/house_key_cutout.png"
              startFrame={-8}
              slamFrame={12}
              x={88}
              y={176}
              width={1744}
              height={760}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <DarkLedgerGrid />
            <MotionHold seed={58}>
              <SafeKicker label="WHAT IF AN 'OBJECTIVE' AI ALGORITHM DECIDES MERIT?" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 234, width: 1080 }}>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96 }}>
                  WHO WRITES THE AI WEIGHTS FOR CIVIC SCORE, ARTISTIC MERIT, OR CARBON CREDITS?
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                  Goodhart's Law: everyone immediately games the metric and lobbies the coders!
                </div>
              </div>
              <div style={{ position: "absolute", right: 88, top: 224 }}>
                <HeroMetricCard tag="NEW RULING CLASS" sub="Prompt-weight writers become the new Politburo!" accent="red" width={470}>
                  CODE ELITE
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep18/house_key_cutout.png"
                tag="ALGORITHMIC PATRONAGE"
                caption="Whoever sets the merit score holds every beach key"
                width={470}
              />
              <SourceBadge dark tag="GOODHART'S LAW" text="WHEN A SOCIAL SCORE ALLOCATES SCARCE COASTLINES, GAMING REPLACES HONESTY" left={88} bottom={64} />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={59}>
            <SafeKicker label="WHY CASH IS ACTUALLY MORE HONEST THAN PATRONAGE" tone="ink" />
            <PnLStatement
              filingTag="KORNAI (1980)  ·  GOVERNANCE AUDIT"
              title="TRANSPARENCY AUDIT · OPEN PRICE BID vs. COMMITTEE RANK"
              period="COMPARING ACCOUNTABILITY & NON-WINNER COMPENSATION"
              x={88}
              y={202}
              width={1090}
              rows={[
                { label: "Rule Visibility to Ordinary Citizens", value: "PUBLIC BID vs. OPAQUE BOARD" },
                { label: "Requires Flattering Officials / Scoring System?", value: "NO vs. MANDATORY" },
                { label: "Revenue Available to Pay Excluded Families", value: "100% vs $0", highlightRed: true },
                { label: "Freedom to Dissent Without Losing Home", value: "PROTECTED vs. REVOCABLE", isTotal: true },
              ]}
              circleRowIndex={2}
              circleStartFrame={8}
            />
            <ForensicStamp
              topLabel="KORNAI & VOSLENSKY ARCHIVE"
              text="RANK CAPTURED"
              subLabel="NOMENKLATURA DACHA TRAP"
              x={1320}
              y={324}
              width={500}
              startFrame={6}
              rotationDeg={-3.5}
            />
            <SourceBadge tag="KORNAI (1980)" text="BUREAUCRATIC SHORTAGE RATIONING BREEDS PATRONAGE, NOT EQUALITY" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_17_key_handover.mp4"
            mode="fullbleed"
            kicker="THREE NON-MONEY CURRENCIES TESTED — THREE FAILURES"
          />
          <div style={{ position: "absolute", right: 88, top: 242, zIndex: 32 }}>
            <HeroMetricCard tag="NON-CASH SCORECARD" sub="Time, Luck, and Rank all fail the Malibu test!" accent="red" width={480}>
              0 FOR 3
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Waitlists burn youth · Lotteries mismatch · Committees breed insiders!" left={88} bottom={118} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={60}>
            <SafeKicker label="THE THREE FAILED SUBSTITUTES FOR PRICE SIGNALS" tone="red" />
            <ThermalReceipt
              header="POST-CASH FAILURE SUMMARY"
              subHeader="CURRENCIES #1, #2, AND #3"
              items={[
                { label: "01 Waitlist Queue", price: "21 YRS" },
                { label: "02 Locked Lottery", price: "MISMATCH" },
                { label: "02b Tradeable Lottery", price: "SHADOW $" },
                { label: "03 Merit Committee", price: "INSIDERS" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-45}
              x={108}
              y={198}
              width={560}
              rotationDeg={-1.3}
            />
            <div style={{ position: "absolute", right: 88, top: 256 }}>
              <HeroMetricCard tag="WHAT'S LEFT?" sub="Keep price signals — decouple them from wages!" accent="ink" width={490}>
                MODEL #4
              </HeroMetricCard>
            </div>
            <SourceBadge tag="DESIGN BREAKTHROUGH" text="WHAT IF EVERY CITIZEN STARTS WITH EQUAL CREDITS & RENT RECYCLES 100%?" left={108} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={61}>
            <SafeKicker label="THE FOURTH MECHANISM · RECYCLED COMMONS LEASE" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep18/beach_house_cutout.png"
              backgroundWord="COMMONS"
              backgroundWordColor={NBE_COLORS.red}
              x={88}
              y={178}
              width={1060}
              height={738}
              cutoutWidth={520}
            />
            <div style={{ position: "absolute", right: 88, top: 262 }}>
              <HeroMetricCard tag="2,999 NON-WINNERS" sub="Paid directly by the 1 family on the sand!" accent="light" width={480}>
                <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>ALL PAID</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="CHAPTER 05 NEXT" text="STEP INSIDE THE 3D POSITIONAL BOTTLENECK & DIVIDEND LOOP" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_18_coastal_cliffs.mp4"
            mode="fullbleed"
            kicker="NEXT: INSIDE THE 3D COASTAL BOTTLENECK DIORAMA"
          />
          <div style={{ position: "absolute", right: 88, top: 242, zIndex: 32 }}>
            <HeroMetricCard tag="3D MECHANISM TOUR" sub="Watch 3,000 households hit 1 oceanfront lot!" accent="ink" width={480}>
              3D MODEL
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Let's step onto the 3D coastline and flip from queue gridlock to dividend loop!" left={88} bottom={118} fontSize={40} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={62}>
            <SafeKicker label="ENTERING CHAPTER 05 · BRIGHT STUDIO 3D SET-PIECE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 246, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 88, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.98 }}>
                MODE 1: ZERO-COST FACTORY vs. 21-YEAR WAITLIST GATE.
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 84, fontWeight: 700, color: NBE_COLORS.red, backgroundColor: "#FFFFFF", display: "inline-block", padding: "6px 20px", marginTop: 18 }}>
                MODE 2: VICKREY LEASE & DIVIDEND LOOP.
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep18/beach_house_cutout.png"
              tag="3D COASTAL MODEL"
              caption="Architectural funnel vs. citizen dividend recycle"
              width={470}
            />
            <SourceBadge dark tag="3D SET-PIECE" text="ARCHITECTURAL STUDIO DIORAMA · GEORGE (1879) × VICKREY (1961)" left={88} bottom={64} />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
