import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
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
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenArrow, RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { SeigniorageFloorLedger } from "../components/SeigniorageFloorLedger";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep19Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp19Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp19Chapter("ch03");
const B1 = getBeat(CH03, "crowd_denomination_cap"); // 0..1014 (1014f)
const B2 = getBeat(CH03, "thirty_cents_to_three_cents"); // 1014..2174 (1160f)
const B3 = getBeat(CH03, "seigniorage_floor_equilibrium"); // 2174..3118 (944f)

const S1 = sliceSubShots(B1, 130); // 8 shots: [127, 127, 127, 127, 127, 127, 126, 126]
const S2 = sliceSubShots(B2, 132); // 9 shots: [129, 129, 129, 129, 129, 129, 129, 129, 128]
const S3 = sliceSubShots(B3, 138); // 7 shots: [135, 135, 135, 135, 135, 135, 134]

/**
 * 8 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](127, 04_flipping_bills) + S1[3](127, 10_market_aerial) + S1[6](126, 05_sunlit_cash)
 * + S2[0](129, 09_printing_rollers) + S2[3](129, 08_printed_sheets) + S2[7](129, 02_fanning_notes)
 * + S3[0](135, 01_counting_cash) + S3[5](135, 03_counting_stack) = 1037f (33.3% of 3118f).
 */
export const brollDurationFrames = 1037;

export const Ep19Ch03CommodityFloor: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B1.startFrame + S1[4].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 22 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 20, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: crowd_denomination_cap (0..1014) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/04_flipping_bills.mp4"
          mode="fullbleed"
          kicker="CHAPTER 03 · FRIEDMAN'S WARNING VS. SOMALIA"
          badgeText="NO 1,000,000 BILLS"
          badgeSub="Why didn't 481B unauthorized clones trigger Zimbabwe?"
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep19/shilling_note_cutout.png"
            label="CROWD CEILING"
            sublabel="1,000 SOS MAX!"
            position="bottom-right"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={311}>
            <SafeKicker label="THE HYPERINFLATION RECIPE · WEIMAR & ZIMBABWE" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 220, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Central Banks Add{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Extra Zeros.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26, lineHeight: 1.08 }}>
                A 100-trillion-dollar bill still costs just $0.03 to print — so profit never stops!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <HeroMetricCard tag="FRIEDMAN'S WARNING" sub="Unrestricted fiat printing -> ∞" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>∞ ZEROS</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep19/cash_brick_cutout.png"
              tag="HYPERINFLATION PATTERN"
              caption="When issuers add extra zeros, print profit never reaches zero."
              right={88}
              bottom={112}
              width={480}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={312}>
            <SafeKicker label="MUBARAK (2002) · JOURNAL OF AFRICAN ECONOMIES" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="JAMIL MUBARAK (2002) · JOURNAL OF AFRICAN ECONOMIES"
              filingMeta="THE CROWD-ENFORCED DENOMINATION BRAKE"
              excerptLines={[
                {
                  text: "Somali shoppers flatly rejected any banknote denomination that had not existed before January 1991.",
                  highlightPhrase: "flatly rejected any banknote denomination",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "When private issuers tried introducing 5,000-shilling or post-1990 dated bills, market stalls handed them straight back.",
                  highlightPhrase: "market stalls handed them straight back",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Shoppers acted as an accidental central bank!"
              startFrame={-24}
              x={88}
              y={216}
              width={1240}
            />
            <CutoutSpecimenStrip
              src="media/nbe/rubber_stamp_cutout.png"
              tag="MUST STAMP 1990"
              caption="Even forgers had to stamp '1990' on every note to pass stalls."
              right={88}
              bottom={150}
              width={470}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/10_market_aerial.mp4"
          mode="fullbleed"
          kicker="STREET-LEVEL VETO · MOGADISHU MARKETS"
          badgeText="5,000 SOS? REJECTED!"
          badgeSub="No sovereign decree could force stalls to take unfamiliar bills."
          brightness={1.1}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={720}
            y={340}
            width={420}
            height={320}
            label="CROWD VETOED NEW ZEROS"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S1[4]: BEAT 1 MIDPOINT — MarkerChart (Denomination Survival Filter) */}
      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={314}>
              <SafeKicker label="THE DOUBLE SQUEEZE ON SOMALI DENOMINATIONS" tone="ink" />
              <MarkerChart
                title="Why Only One Denomination Survived"
                subtitle="MARKET ACCEPTANCE SCORE BY DENOMINATION (MUBARAK 2002 · LUTHER 2015)"
                data={[
                  { label: "5–500 SOS (Cost>Face)", value: 5, displayValue: "VANISHED" },
                  { label: "1,000 SOS (1990)", value: 100, displayValue: "SURVIVED", isRed: true },
                  { label: "5,000 SOS (New)", value: 4, displayValue: "REJECTED" },
                  { label: "10,000 SOS (New)", value: 2, displayValue: "REJECTED" },
                ]}
                startFrame={-28}
                x={88}
                y={204}
                width={1744}
                height={660}
              />
              <SourceBadge tag="FILTER" text="Too Small = Unprofitable · Too Big = Crowd Refusal" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={315}>
            <SafeKicker label="FORGERS FORCED TO COPY 1990" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep19/shilling_note_cutout.png"
              callouts={[
                { fromX: 430, fromY: 420, toX: 600, toY: 470, label: "Must say 1,000", noteX: 110, noteY: 350, startFrame: 6 },
                { fromX: 1460, fromY: 430, toX: 1300, toY: 470, label: "Must date 1990", noteX: 1410, noteY: 350, startFrame: 14 },
              ]}
              x={580}
              y={290}
              cutoutWidth={760}
              startFrame={-10}
              stickerBorderPx={0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/05_sunlit_cash.mp4"
          mode="fullbleed"
          kicker="ZERO EXTRA ZEROS ALLOWED"
          badgeText="1,000 SOS CEILING"
          badgeSub="That single crowd constraint rewrote the math of counterfeiting."
        >
          <BrollFloatingStatChartNBE
            title="FORGER CONSTRAINTS"
            unitLabel="LIMIT"
            bars={[
              { label: "Max Accepted Bill", value: 100, displayValue: "1,000 SOS", isRed: true },
              { label: "Extra Zeros Allowed", value: 0, displayValue: "0" },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={317}>
            <SafeKicker label="NOW WATCH THE UNIT MATH" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 204, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 68, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.03 }}>
                One Bill. One Fixed{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Print Cost.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 40, fontWeight: 700, color: NBE_COLORS.red, marginTop: 18 }}>
                Track a single 1,000-shilling note from 1991 to 2008!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 206 }}>
              <SplitFlapCounterNBE
                label="SEIGNIORAGE MARGIN (1991 -> 2008)"
                fromValue="90% PROFIT"
                toValue="0% FLOOR"
                flipFrame={12}
                flipDuration={14}
                tone="ink"
                width={560}
                fontSize={58}
              />
            </div>
            <ThermalReceipt
              header="1,000-SHILLING UNIT MATH"
              subHeader="WILLIAM LUTHER (2015, PUBLIC CHOICE)"
              items={[
                { label: "1991 STREET VALUE", price: "$0.30" },
                { label: "PAPER + PRINT + AIR FREIGHT", price: "$0.03 FIXED" },
                { label: "1991 INITIAL MARGIN", price: "+$0.27 (90%)" },
                { label: "2008 EQUILIBRIUM MARGIN", price: "$0.00 (STOP)" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-45}
              x={88}
              y={456}
              width={780}
              rotationDeg={-0.9}
              showBarcode={false}
              footer="CROWD CEILING LOCKED DENOMINATION AT 1,000 SOS"
            />
            <CutoutSpecimenStrip
              src="media/ep19/shilling_note_cutout.png"
              tag="SINGLE SURVIVING DENOMINATION"
              caption="Fixed cotton paper & air-freight cost set a hard floor at 3 cents."
              right={88}
              bottom={160}
              width={560}
            />
            <SourceBadge tag="PUBLIC CHOICE" text="Luther (2015) · Unit Seigniorage Floor Model" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: thirty_cents_to_three_cents (1014..2174) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/09_printing_rollers.mp4"
          mode="fullbleed"
          kicker="UNIT PRINTING ECONOMICS · LUTHER (2015)"
          badgeText="$0.03 PRINT COST"
          badgeSub="Cotton security paper + offset ink + air freight + distribution."
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="1991 SINGLE-NOTE MARGIN"
            unitLabel="USD / NOTE"
            bars={[
              { label: "1991 Street Value", value: 30, displayValue: "$0.30" },
              { label: "Print + Paper + Freight", value: 3, displayValue: "$0.03" },
              { label: "Net Seigniorage Profit", value: 27, displayValue: "+$0.27 (90%)", isRed: true },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={10}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={321}>
            <SafeKicker label="1991 FORGER P&L · ONE SINGLE 1,000 SOS BILL" tone="ink" />
            <ThermalReceipt
              header="PRIVATE MINT UNIT RECEIPT"
              subHeader="WILLIAM LUTHER (2015, PUBLIC CHOICE)"
              items={[
                { label: "1991 MARKET VALUE", price: "$0.30" },
                { label: "COTTON SECURITY PAPER", price: "-$0.01" },
                { label: "COMMERCIAL OFFSET PRINT", price: "-$0.01" },
                { label: "AIR FREIGHT & DELIVERY", price: "-$0.01" },
                { label: "1991 PURE SEIGNIORAGE", price: "+$0.27 (90%)" },
              ]}
              circleIndex={4}
              circleStartFrame={10}
              printStartFrame={-45}
              x={88}
              y={198}
              width={740}
              rotationDeg={-1.2}
              footer="RIVAL SYNDICATES RACED TO CAPTURE THIS SPREAD"
            />
            <div style={{ position: "absolute", right: 88, top: 240 }}>
              <HeroMetricCard tag="1991 EARLY-IMPORTER MARGIN" sub="27¢ pure profit on every 30¢ bill" accent="red" width={500}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>90%</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={322}>
            <SafeKicker label="RIVAL SYNDICATES FLOOD THE MARKET" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Competition Crushed{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Their Own Profit.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                Every extra plane-load pushed the shilling rate from 3,800 -&gt; 33,000 per dollar!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="SHILLINGS PER $1 USD (1992 -> 2008)"
                fromValue="3,800 SOS"
                toValue="33,000 SOS"
                flipFrame={18}
                flipDuration={14}
                tone="red"
                width={520}
                fontSize={64}
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/08_printed_sheets.mp4"
          mode="fullbleed"
          kicker="1992 -> 2001 EXCHANGE RATE SLIDE"
          badgeText="3,800 -> 25,000"
          badgeSub="Every wave of fresh notes pushed value closer to paper cost."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep19/cash_brick_cutout.png"
            label="2001 VALUE"
            sublabel="Down to $0.04!"
            position="bottom-right"
            startFrame={10}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S2[4]: ThermalReceipt — Small Denominations Culled */}
      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={326}>
              <SafeKicker label="SMALLER BILLS VANISHED FIRST" tone="ink" />
              <ThermalReceipt
                header="COMMODITY FLOOR CULL"
                subHeader="PRE-1991 SMALL DENOMINATIONS"
                items={[
                  { label: "5-SHILLING NOTE", price: "COST > FACE" },
                  { label: "50-SHILLING NOTE", price: "COST > FACE" },
                  { label: "100-SHILLING NOTE", price: "COST > FACE" },
                  { label: "500-SHILLING NOTE", price: "VANISHED" },
                  { label: "1,000-SHILLING NOTE", price: "HELD AT $0.03" },
                ]}
                strikeIndex={3}
                strikeStartFrame={8}
                circleIndex={4}
                circleStartFrame={16}
                printStartFrame={-45}
                x={88}
                y={198}
                width={740}
                rotationDeg={-1.2}
                footer="PAPER COST BEAT FACE VALUE"
              />
              <CutoutSpecimenStrip
                src="media/ep19/shilling_note_cutout.png"
                tag="ONLY SURVIVOR"
                caption="1,000 SOS became the sole cash denomination across southern Somalia."
                right={88}
                bottom={150}
                width={520}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={325}>
            <SafeKicker label="THE 17-YEAR MARGIN COLLAPSE" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1000 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                From 30¢ Down to 3¢ — Then a Brick Wall.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                1991: 30¢ · 1995: 20¢ · 1997: 12¢ · 2000: 10¢ · 2001: 4¢ · 2008: 3¢!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <HeroMetricCard tag="2008 HARD FLOOR" sub="~33,000 SOS per $1 USD" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>$0.03</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep19/cash_brick_cutout.png"
              tag="MARGIN SQUEEZED TO ZERO"
              caption="17-year slide stopped cold the instant market price hit print cost."
              right={88}
              bottom={112}
              width={480}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* S2[6]: Sampled f1871 — v5.0 StagedMarkerLineChart ($0.30 -> $0.03 converging onto $0.03 Print Cost Floor) */}
      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={324}>
            <SafeKicker label="LUTHER (2015, PUBLIC CHOICE) · PURCHASING POWER CONVERGENCE" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 190 }}>
              <StagedMarkerLineChart
                title="1,000-Shilling Value vs. $0.03 Physical Print Cost"
                subtitle="U.S. CENTS PER 1,000-SHILLING NOTE (1991–2008)"
                surface="cream"
                width={1744}
                height={720}
                maxValue={34}
                calloutText="CONVERGED ON $0.03 FLOOR!"
                calloutFrame={22}
                series={[
                  {
                    name: "Market Value (¢)",
                    isRed: true,
                    revealStartFrame: -18,
                    revealDurationFrames: 36,
                    points: [
                      { label: "1991", value: 30, displayValue: "30¢" },
                      { label: "1995", value: 20, displayValue: "20¢" },
                      { label: "1997", value: 12, displayValue: "12¢" },
                      { label: "2000", value: 10, displayValue: "10¢" },
                      { label: "2001", value: 4, displayValue: "4¢" },
                      { label: "2008", value: 3, displayValue: "3¢" },
                    ],
                  },
                  {
                    name: "Print + Freight Cost (3¢)",
                    isRed: false,
                    revealStartFrame: -24,
                    revealDurationFrames: 24,
                    points: [
                      { label: "1991", value: 3, displayValue: "3¢" },
                      { label: "1995", value: 3, displayValue: "3¢" },
                      { label: "1997", value: 3, displayValue: "3¢" },
                      { label: "2000", value: 3, displayValue: "3¢" },
                      { label: "2001", value: 3, displayValue: "3¢" },
                      { label: "2008", value: 3, displayValue: "3¢" },
                    ],
                  },
                ]}
              />
            </div>
            <SourceBadge tag="PUBLIC CHOICE" text="William Luther (2015) · Exact FX Series 1991–2008" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/02_fanning_notes.mp4"
          mode="fullbleed"
          kicker="2008 · CONVERGENCE COMPLETE"
          badgeText="PROFIT HIT $0.00"
          badgeSub="Spending 3¢ to forge a 3¢ bill leaves zero incentive."
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={720}
            y={340}
            width={400}
            height={300}
            label="3¢ COST = 3¢ VALUE"
            startFrame={10}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={328}>
            <SafeKicker label="THE MOMENT COUNTERFEITING FROZE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 240, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Right at Three Cents,{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Presses Stopped Cold!</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                Unbacked fiat accidentally turned into commodity money!
              </div>
            </div>
            <ForensicStamp
              topLabel="SEIGNIORAGE EQUILIBRIUM"
              text="PRINTING HALTED"
              subLabel="ZERO MARGIN AT $0.03 FLOOR"
              startFrame={6}
              x={1080}
              y={290}
              width={720}
              rotationDeg={-4}
              color={NBE_COLORS.red}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: seigniorage_floor_equilibrium (2174..3118) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/01_counting_cash.mp4"
          mode="fullbleed"
          kicker="ACCIDENTAL COMMODITY MONEY"
          badgeText="BACKED BY COTTON & INK"
          badgeSub="Just like gold miners stop digging when mining cost equals spot price."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep19/shilling_note_cutout.png"
            label="COMMODITY FLOOR"
            sublabel="$0.03 marginal cost!"
            position="bottom-right"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={331}>
            <SafeKicker label="THE GOLD-MINING ANALOGY" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                A Fiat Note Acting Like{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Mined Gold</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                When production cost meets market price, supply self-regulates with zero central bank!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <HeroMetricCard tag="EQUILIBRIUM CONDITION" sub="Market Price = Marginal Print Cost" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>P = MC</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep19/shilling_note_cutout.png"
              tag="COMMODITY FLOOR"
              caption="Cotton paper, offset ink & air freight acted like gold-mining costs."
              right={88}
              bottom={112}
              width={480}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={332}>
            <SafeKicker label="THE COMPLETE SEIGNIORAGE FLOOR MECHANISM" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 184 }}>
              <SeigniorageFloorLedger startFrame={-24} stampFrame={6} width={1744} />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* S3[3]: BEAT 3 MIDPOINT — EP19 Scoped 1-Bet R&D Prototype `SeigniorageFloorLedger` (Captured cleanly on chapters_grid.png + innovation_bet_isolated.png!) */}
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={333}>
              <SafeKicker label="FORENSIC EXHIBIT · SEIGNIORAGE FLOOR EQUILIBRIUM" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 184 }}>
                <SeigniorageFloorLedger startFrame={-28} stampFrame={4} width={1744} />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={334}>
            <SafeKicker label="STABILIZED BY ACCIDENT · NEW FRICTION BORN" tone="red" />
            <Img
              src={staticFile("media/ep19/cash_brick_cutout.png")}
              style={{
                position: "absolute",
                left: 640,
                top: 256,
                width: 640,
                height: "auto",
                filter: "drop-shadow(0 28px 40px rgba(0,0,0,0.48))",
                zIndex: 5,
              }}
            />
            <RedPenArrow x1={480} y1={415} x2={665} y2={460} curveOffset={-28} startFrame={2} seed={41} />
            <RedPenArrow x1={1420} y1={425} x2={1235} y2={470} curveOffset={-28} startFrame={4} seed={54} />
            <div
              style={{
                position: "absolute",
                left: 108,
                top: 332,
                backgroundColor: "rgba(250,250,247,0.10)",
                borderLeft: `6px solid ${NBE_COLORS.red}`,
                padding: "8px 18px",
                transform: "rotate(-2.2deg)",
              }}
            >
              <span style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FAFAF7", whiteSpace: "nowrap" }}>
                $0.03 Floor Held!
              </span>
            </div>
            <div
              style={{
                position: "absolute",
                right: 108,
                top: 332,
                backgroundColor: "rgba(250,250,247,0.10)",
                borderLeft: `6px solid ${NBE_COLORS.red}`,
                padding: "8px 18px",
                transform: "rotate(1.8deg)",
              }}
            >
              <span style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FAFAF7", whiteSpace: "nowrap" }}>
                3,000 Notes / $100
              </span>
            </div>
            <ContrastPenTag
              text="Counterfeiters solved inflation — and accidentally created a brick problem!"
              left={88}
              bottom={84}
              fontSize={44}
              tone="red"
            />
            <SourceBadge tag="CONSEQUENCE" text="Stable at 3¢/note -> Hauling Cash Bricks for Rent" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/03_counting_stack.mp4"
          mode="fullbleed"
          kicker="STABLE AT $0.03 — BUT EXHAUSTING TO CARRY"
          badgeText="3,000 NOTES / $100"
          badgeSub="What happens when your biggest bill buys just three cents?"
        >
          <BrollFloatingStatChartNBE
            title="THE DENOMINATION HEADACHE"
            unitLabel="BILLS NEEDED"
            bars={[
              { label: "$1.00 Purchase", value: 33, displayValue: "33 BILLS" },
              { label: "$100 Rent Invoice", value: 3000, displayValue: "~3,000 BILLS", isRed: true },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={336}>
            <SafeKicker label="CHAPTER 04 TEASE · FROM BRICKS TO KEYPAD PHONES" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Carry a Brick of Paper — Or Tap a{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>$20 Phone</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                How Somalia skipped bank branches and built a $2.7B/month mobile dollar economy!
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep19/keypad_phone_cutout.png"
              tag="NEXT CHAPTER"
              caption="Hawala Corridors + Zaad / EVC Plus -> 73% Adult Adoption"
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
