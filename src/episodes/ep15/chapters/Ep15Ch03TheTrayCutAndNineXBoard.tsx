import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { CommodityBarterRateBoard } from "../components/CommodityBarterRateBoard";
import {
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep15Ui";
import { buildBeatSfx, getBeat, getEp15Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp15Chapter("ch03");
const B1 = getBeat(CH03, "tray_budget_cut"); // 0..1028 (1028f)
const B2 = getBeat(CH03, "barter_rate_board"); // 1028..1876 (848f)
const B3 = getBeat(CH03, "yard_service_economy"); // 1876..2589 (713f)

const S1 = sliceSubShots(B1, 145); // 8 shots: [129, 129, 129, 129, 128, 128, 128, 128]
const S2 = sliceSubShots(B2, 145); // 6 shots: [142, 142, 141, 141, 141, 141]
const S3 = sliceSubShots(B3, 145); // 5 shots: [143, 143, 143, 142, 142]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](129, broll_06_cafeteria_trays) + S1[4](128, broll_07_kitchen_prep_tray)
 * + S2[0](142, broll_04_pot_noodles) + S2[5](141, broll_16_textile_garment_work)
 * + S3[0](143, broll_08_cabbage_prep) + S3[3](142, broll_18_typing_hands_desk)
 * Total = 825f (31.9% of 2589f).
 */
export const brollDurationFrames = 825;

export const Ep15Ch03TheTrayCutAndNineXBoard: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.36, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 14, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
  ]);

  // Continuous 2-shot showcase for EP15 Innovation Bet: CommodityBarterRateBoard (frames 1312..1594 = 282f)
  const betSpan = S2[2].durationFrames + S2[3].durationFrames;

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 1012, endFrame: 1028, fadeFrames: 5 },
          { startFrame: 1860, endFrame: 1876, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: tray_budget_cut (0..1028) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_06_cafeteria_trays.mp4"
            mode="fullbleed"
            kicker="CHAPTER 03 · THE FISCAL SHOCK INSIDE THE DINING HALL"
            markerNote="After 2000, state corrections agencies outsourced prison kitchens to private contractors."
          />
          <ContrastPenTag text="A food-service supervisor gave Gibson-Light the exact per-tray number!" left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={301}>
            <SafeKicker label="SUNBELT STATE PRISON · CAFETERIA OUTSOURCING CUT" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 236, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)", marginBottom: 44 }}>
                PER-MEAL INMATE TRAY BUDGET ($2.00 → $1.25)
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginBottom: 44 }}>
                <RedPenWrap mode="circle" startFrame={10} padX={18} padY={12} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>-37.5%</span>
                </RedPenWrap>{" "}
                / TRAY
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: NBE_COLORS.paper }}>
                Audited contractor figure: $1.2491 spent per inmate meal!
              </div>
            </div>
            <ForensicStamp
              topLabel="FOOD SUPERVISOR"
              text="$1.25 MEAL TRAY"
              subLabel="Down from $2.00 state budget"
              x={1260}
              y={320}
              width={550}
              startFrame={8}
              rotationDeg={-2.8}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={302}>
              <SafeKicker label="PER-MEAL TRAY BUDGET WATERFALL ($2.00 → $1.25)" tone="ink" left={88} top={112} />
              <MarkerWaterfallChart
                title="Sunbelt State Prison Per-Meal Dining Budget Bridge"
                subtitle="GIBSON-LIGHT (2018) STAFF INTERVIEW · STATE KITCHEN vs. PRIVATE CONTRACTOR"
                steps={[
                  { label: "State Tray", delta: 2.0, displayValue: "$2.00", kind: "start" },
                  { label: "Cold Sack Cut", delta: -0.45, displayValue: "-$0.45", kind: "negative", isRed: true },
                  { label: "Portion Trim", delta: -0.3, displayValue: "-$0.30", kind: "negative", isRed: true },
                  { label: "Private Tray", delta: 1.25, displayValue: "$1.25", kind: "total", isRed: true },
                ]}
                x={140}
                y={192}
                width={1580}
                height={680}
                startFrame={-28}
              />
              <SourceBadge tag="QUALITATIVE SOCIOLOGY 2018" text="Exact contractor meal figure reported: $1.2491 per inmate tray" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={303}>
            <SafeKicker label="THREE SIMULTANEOUS DINING CUTS" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="CAFETERIA SCHEDULE SHIFT"
              subHeader="STATE RUN vs. OUTSOURCED CONTRACT"
              items={[
                { label: "Weekday Hot Lunch", price: "COLD SACK" },
                { label: "Evening Hot Dinner Portion", price: "SHRUNK" },
                { label: "Saturday & Sunday Lunch", price: "0 MEALS" },
                { label: "Weekend Meals Per Day", price: "2 ONLY" },
              ]}
              circleIndex={2}
              circleStartFrame={8}
              printStartFrame={-45}
              footer="WEEKEND LUNCH DISAPPEARED COMPLETELY FROM THE SCHEDULE"
              x={520}
              y={184}
              width={880}
              rotationDeg={-0.7}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep15/broll/broll_07_kitchen_prep_tray.mp4"
          mode="fullbleed"
          kicker="HUNGRY EVENINGS ON THE YARD · WEEKEND MEAL COUNT"
        >
          <div style={{ position: "absolute", left: 88, top: 244, zIndex: 30 }}>
            <HeroMetricCard tag="SATURDAY & SUNDAY" sub="Early breakfast + early afternoon dinner only" accent="red" width={500}>
              2 MEALS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="16+ overnight hours before Sunday breakfast!" left={88} bottom={96} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={305}>
            <SafeKicker label="PRIMARY ETHNOGRAPHIC RECORD · 'PUNITIVE FRUGALITY'" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="MICHAEL GIBSON-LIGHT (2018) · QUALITATIVE SOCIOLOGY"
              filingMeta="SECTION: COST-SHIFTING & INFORMAL MONETARY CHANGE"
              excerptLines={[
                {
                  text: "Per-meal spending fell from $2.00 under state management to $1.2491 under privatization.",
                  highlightPhrase: "$2.00 under state management to $1.2491",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "Hot weekday lunches became cold bag lunches, and weekend midday meals were eliminated.",
                  highlightPhrase: "weekend midday meals were eliminated",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "Prisoners shifted informal currency toward shelf-stable calories they could eat at night.",
                  highlightPhrase: "shelf-stable calories they could eat at night",
                  highlightColor: "red",
                  highlightFrame: 20,
                },
              ]}
              marginNote="When survival calories grow scarce, luxury tokens lose monetary status overnight."
              x={210}
              y={210}
              width={1500}
              rotationDeg={0.3}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={306}>
            <SafeKicker label="THE CALORIC TEST · TOBACCO vs. RAMEN" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="CALORIES IN 1 DRY RAMEN PACK"
              leftValue={380}
              leftPrefix=""
              leftSuffix=" KCAL"
              leftDecimals={0}
              leftSub="Warm carbohydrates + sodium + 12-month shelf life"
              unitCount={38}
              unitShape="box"
              rightEyebrow="CALORIES IN 1 CIGARETTE"
              rightStat="0 KCAL"
              rightSub="You cannot eat tobacco or a postage stamp after dinner"
              rightCutoutSrc="media/ep15/crossed_cigarette_stamp.svg"
              startFrame={-12}
              slamFrame={16}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={307}>
            <SafeKicker label="OPEN TABLE 2 OF GIBSON-LIGHT'S STUDY" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                WATCH THE TWO-PRICE PARADOX EMERGE
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                59¢ → $5.40 POWER
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                One sticker price at the canteen window — a 9.2× price out on the yard!
              </div>
            </div>
            <ForensicStamp
              topLabel="TABLE 2 AUDIT"
              text="9.2× MULTIPLIER"
              subLabel="2 soups ($1.18) buy $10.81 sweatshirt"
              x={1240}
              y={322}
              width={570}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: barter_rate_board (1028..1876) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_04_pot_noodles.mp4"
            mode="fullbleed"
            kicker="380 CALORIES SEALED IN CRINKLE FOIL"
          />
          <ContrastPenTag text="Lasts over 12 months in a locker with zero refrigeration!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={311}>
            <SafeKicker label="PRICE #1 · OFFICIAL COMMISSARY WINDOW STICKER" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="stack-multiply"
              cutoutSrc="media/ep15/ramen_pack_cutout.png"
              stackCount={2}
              multiplierBadge="2 SOUPS"
              x={190}
              y={235}
              cutoutWidth={380}
            />
            <div style={{ position: "absolute", left: 820, top: 252 }}>
              <HeroMetricCard tag="CANTEEN RETAIL STICKER" sub="2 packs cost $1.18 at the window" accent="light" width={520}>
                $0.59 / PACK
              </HeroMetricCard>
            </div>
            <SourceBadge tag="SUNBELT COMMISSARY LIST" text="Maruchan 3.0 oz instant ramen packet · Table 2 baseline" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* EP15 Scoped Innovation Bet Showcase: CommodityBarterRateBoard (S2[2] + S2[3] = 282f, global 1312..1594) */}
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={betSpan}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <SafeKicker label="TABLE 2 EXHIBIT · DUAL-PRICE YARD EXCHANGE BOARD" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 180 }}>
              <CommodityBarterRateBoard startFrame={0} stampFrame={14} width={1744} />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={314}>
            <SafeKicker label="WHY SELL AN $11 SWEATSHIRT FOR TWO 59¢ SOUPS?" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 236, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)", marginBottom: 44 }}>
                $10.81 RETAIL SWEATSHIRT ÷ $1.18 SOUP COST
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 126, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginBottom: 44 }}>
                <RedPenWrap mode="circle" startFrame={10} padX={18} padY={12} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>9.2×</span>
                </RedPenWrap>{" "}
                JUMP
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: NBE_COLORS.paper }}>
                Illiquid clothing trades at a deep discount for liquid midnight calories!
              </div>
            </div>
            <ForensicStamp
              topLabel="LIQUIDITY PREMIUM"
              text="$5.40 PER SOUP"
              subLabel="Implied yard purchasing power"
              x={1260}
              y={320}
              width={550}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep15/broll/broll_16_textile_garment_work.mp4"
          mode="fullbleed"
          kicker="LIQUIDITY BEATS STICKER PRICE · YARD EXCHANGE"
        >
          <div style={{ position: "absolute", left: 88, top: 244, zIndex: 30 }}>
            <HeroMetricCard tag="SWEATSHIRT YARD PRICE" sub="Canteen sticker: $10.81" accent="red" width={500}>
              2 SOUPS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Instant acceptance by every trader on the yard!" left={88} bottom={96} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: yard_service_economy (1876..2589) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_08_cabbage_prep.mp4"
            mode="fullbleed"
            kicker="PRICING THE ENTIRE INFORMAL SERVICE ECONOMY"
          />
          <ContrastPenTag text="1 soup ($0.59) buys $2.00 of cigarettes or smuggled fresh vegetables!" left={88} bottom={124} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={321}>
              <SafeKicker label="PURCHASING-POWER MULTIPLIER BY ITEM (TABLE 2)" tone="red" left={88} top={112} />
              <MarkerChart
                title="How Much Canteen Retail Value $1.00 of Ramen Buys on the Yard"
                subtitle="GIBSON-LIGHT (2018) TABLE 2 · RATIO OF CANTEEN RETAIL VALUE TO SOUP STICKER COST"
                data={[
                  { label: "Window Cash", value: 1.0, displayValue: "1.0×" },
                  { label: "5 Envelopes ($2.95)", value: 2.5, displayValue: "2.5×" },
                  { label: "5 Cigarettes ($2.00)", value: 3.4, displayValue: "3.4×" },
                  { label: "Sweatshirt ($10.81)", value: 9.2, displayValue: "9.2×", isRed: true },
                ]}
                x={140}
                y={192}
                width={1580}
                height={690}
                startFrame={-28}
              />
              <SourceBadge tag="TABLE 2 MULTIPLIERS" text="$2.95 / $1.18 = 2.5x · $2.00 / $0.59 = 3.4x · $10.81 / $1.18 = 9.2x" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={322}>
            <SafeKicker label="WEEKLY LABOR & KITCHEN PRODUCE CONTRACTS" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="YARD SERVICE CONTRACTS"
              subHeader="SETTLED WEEKLY IN SEALED RAMEN PACKS"
              items={[
                { label: "5 Tailor-Made Cigarettes", price: "1 SOUP" },
                { label: "Fresh Kitchen Onion / Pepper", price: "1 SOUP" },
                { label: "7 Days Bunk Cleaning", price: "1 SOUP" },
                { label: "Weekly Personal Laundry", price: "1 SOUP" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-45}
              footer="HUNGER TURNED A 59¢ NOODLE BLOCK INTO HIGH-POWERED BASE MONEY"
              x={520}
              y={184}
              width={880}
              rotationDeg={0.6}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep15/broll/broll_18_typing_hands_desk.mp4"
          mode="fullbleed"
          kicker="NEXT: LABOR-TIME MATH · WHY IS ONE 59¢ SOUP SO SCARCE?"
        >
          <div style={{ position: "absolute", left: 88, top: 244, zIndex: 30 }}>
            <HeroMetricCard tag="REGULAR PRISON WAGE" sub="ACLU & Prison Policy Initiative audit" accent="ink" width={500}>
              14¢ / HOUR
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="How many hours of mopping floors buys 1 soup?" left={88} bottom={96} fontSize={40} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={324}>
            <SafeKicker label="CHAPTER 04 · THE FOUR-HOUR NOODLE BLOCK" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                CONVERT 59 CENTS INTO CAPTIVE WORK HOURS
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.95, marginTop: 18 }}>
                4.2 HOURS / SOUP
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                And 7 states pay $0.00 an hour for regular institutional jobs →
              </div>
            </div>
            <ForensicStamp
              topLabel="WAGE AUDIT"
              text="14¢ TO 63¢ / HR"
              subLabel="PPI & ACLU 50-state schedules"
              x={1250}
              y={322}
              width={560}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
