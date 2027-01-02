import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import {
  CutoutSpecimenStrip,
  MotionHold,
  SourceBadge,
  VerticalEvidenceStrip,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
  VerticalStatCard,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { ArbitrageLoopLedgerBoard } from "../../../components/nbe/ArbitrageLoopLedgerBoard";
import { buildVerticalBlooms, buildVerticalSfx, getEp42Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp42Vertical("short1");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..119 (119f)
const B2 = getVBeat(CLIP, "b02_loop_steps"); // 119..461 (342f)
const B3 = getVBeat(CLIP, "b03_hidden_fee"); // 461..850 (389f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 850..1087 (237f)

// Beat 1 (119f): Hook — "Your $1 coins shipped free, yet why did taxpayers pay?"
const B1_S0_DUR = 66; // 0..66 (broll_03_card_payment + dollar_coin_cutout)
const B1_S1_DUR = B1.durationFrames - B1_S0_DUR; // 53f: 66..119 (ink par-value credit loophole slab)

// Beat 2 (342f): Loop Steps — Order $1,000 online at par -> heavy boxes to bank -> deposit & pay bill
const B2_S0_DUR = 88; // 119..207 (broll_05_stacked_cartons + coin_box_cutout)
const B2_S1_DUR = 86; // 207..293 (cream settled ThermalReceipt Direct Ship $1,000 par cycle)
const B2_S2_DUR = 80; // 293..373 (ink EditorialBarChart box weight & order caps: 4.5 / 17.9 / 89.3 lbs)
const B2_S3_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR - B2_S2_DUR; // 88f: 373..461 (broll_01_hands_cash + floating stat chart)

// Beat 3 (389f): Hidden Fee — +$20 travel points at $0 out-of-pocket; Treasury General Fund paid 1.9% separately
const B3_S0_DUR = 78; // 461..539 (broll_07_plane_wing_clouds + boarding_pass_cutout)
const B3_S1_DUR = 96; // 539..635 (cream HERO native unscaled ArbitrageLoopLedgerBoard width={760} compact="vertical" at top: 368)
const B3_S2_DUR = 68; // 635..703 (ink SplitFlapCounterNBE $100 AT PAR / 1.9% GEN. FUND FEE)
const B3_S3_DUR = 69; // 703..772 (cream MarkerSplitBar +$20 Private Gain vs -$19 Treasury 1.9% Fee)
const B3_S4_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR - B3_S2_DUR - B3_S3_DUR; // 78f: 772..850 (broll_04_warehouse_boxes + floating stat chart)

// Beat 4 (237f): Loop Turn — $284M cycled before July 2011 card ban -> settled crimson payoff slab
const B4_S0_DUR = 86; // 850..936 (broll_06_freight_truck + coin_box_cutout)
const B4_S1_DUR = 73; // 936..1009 (cream VerticalStatCard $284M cycled before card ban)
const B4_S2_DUR = B4.durationFrames - B4_S0_DUR - B4_S1_DUR; // 78f: 1009..1087 (crimson settled payoff slab)

/**
 * Strictly disjoint Short 1 B-roll pool (ONLY clips from 01..07; 1 mount each, zero overlap with Short 2):
 * B1_S0(66, 03) + B2_S0(88, 05) + B2_S3(88, 01) + B3_S0(78, 07) + B3_S4(78, 04) + B4_S0(86, 06)
 * = 484f (44.5% of 1087f).
 */
export const brollDurationFrames = 484;

/** Aligns VerticalEvidenceStrip cleanly inside SAFE_9X16 (x: 72..888) below VerticalProgressBar (top: 298). */
const SafeEvidenceStrip: React.FC<{ badge: string; sourceRight: string }> = ({ badge, sourceRight }) => (
  <div
    style={{
      position: "absolute",
      left: 12,
      top: 0,
      width: SAFE_9X16.width + 120,
      height: 380,
      pointerEvents: "none",
      zIndex: 34,
    }}
  >
    <VerticalEvidenceStrip badge={badge} sourceRight={sourceRight} top={298} />
  </div>
);

export const Ep42Short1Vertical: React.FC = () => {
  const b1S1Start = B1.startFrame + B1_S0_DUR;

  const b2S1Start = B2.startFrame + B2_S0_DUR;
  const b2S2Start = b2S1Start + B2_S1_DUR;
  const b2S3Start = b2S2Start + B2_S2_DUR;

  const b3S1Start = B3.startFrame + B3_S0_DUR;
  const b3S2Start = b3S1Start + B3_S1_DUR;
  const b3S3Start = b3S2Start + B3_S2_DUR;
  const b3S4Start = b3S3Start + B3_S3_DUR;

  const b4S1Start = B4.startFrame + B4_S0_DUR;
  const b4S2Start = b4S1Start + B4_S1_DUR;

  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: b1S1Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 16 },
    { frame: b2S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 18 },
    { frame: b2S2Start + 2, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b3S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: b3S2Start + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b3S2Start + 10, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 16 },
    { frame: b3S3Start + 2, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 16 },
    { frame: b4S1Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b4S2Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 440, endFrame: 456, fadeFrames: 4 },
          { startFrame: 836, endFrame: 849, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..119) */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep42/broll/broll_02_one_dollar_bills.mp4"
          kicker="U.S. MINT DIRECT SHIP · 2008–2011"
          headline="$0 SHIPPING"
          markerSub="Ordered at par on a rewards card."
          startFrom={20}
          objectPosition="50% 50%"
          durationFrames={B1_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep42/dollar_coin_cutout.png"
            label="FACE VALUE COINS"
            sublabel="$250 boxes · $0 std shipping!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B1_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b1S1Start} durationInFrames={B1_S1_DUR}>
        <VerticalForensicSlab
          revealStartFrame={-14}
          surface="ink"
          eyebrow="THE PAR-VALUE CREDIT LOOPHOLE"
          title="FREE MILES?"
          sub="You paid $0 — taxpayers ate the card fee!"
          sourceRight="S. HRG. 111-845 · GAO"
          rows={[
            { label: "Mint Direct Ship Price", value: "$1,000 PAR", accent: true },
            { label: "Cardholder 2% Rewards", value: "+$20 MILES" },
            { label: "Treasury General Fund Fee", value: "-1.9% AVG", accent: true },
          ]}
          footer="U.S. MINT DIRECT SHIP (2008–2011) · SENATE HEARING S. HRG. 111-845"
          bottomCallout={{
            label: "SPLIT-BUDGET LEAK",
            note: "Mint kept $100 at par while Treasury General Fund paid the card fee",
            metric: "-$19 / $1K",
          }}
        >
          <SafeEvidenceStrip badge="U.S. MINT PAR-VALUE LOOPHOLE" sourceRight="S. HRG. 111-845" />
        </VerticalForensicSlab>
      </Sequence>

      {/* Beat 2: b02_loop_steps (119..461) */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep42/broll/broll_05_stacked_cartons.mp4"
          kicker="DIRECT SHIP LAUNCH · JUN 11, 2008"
          headline="$1,000 AT PAR"
          markerSub="Four heavy coin boxes — $0 shipping."
          startFrom={0}
          objectPosition="30% center"
          durationFrames={B2_S0_DUR}
          brightness={1.05}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep42/coin_box_cutout.png"
            label="4 × $250 BOXES"
            sublabel="1,000 coins · 17.86 lbs free post!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B2_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S1Start} durationInFrames={B2_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="THE 3-STEP ZERO-SPEND CYCLE" sourceRight="U.S. MINT · NUMIS. NEWS" />
            <ThermalReceipt
              header="U.S. MINT DIRECT SHIP ORDER"
              subHeader="4 BOXES ($1,000 FACE · 17.86 LBS)"
              items={[
                {
                  label: "STEP 1 · ONLINE CARD ORDER",
                  price: "$1,000 PAR",
                  sublabel: "Credit card accepted online · $0 std shipping",
                },
                {
                  label: "STEP 2 · LOCAL BANK DEPOSIT",
                  price: "$1,000 CASH",
                  sublabel: "Sealed 25-coin rolls dropped straight at teller",
                },
                {
                  label: "STEP 3 · PAY CARD STATEMENT",
                  price: "$0 NET SPEND",
                  sublabel: "Balance paid in full — keep 2% travel points",
                },
              ]}
              footer="2% REWARDS CARD CREDITS +$20 · ZERO OUT-OF-POCKET COST"
              highlightIndex={2}
              highlightStartFrame={-4}
              circleIndex={0}
              circleStartFrame={6}
              printStartFrame={-18}
              framesPerLine={4}
              x={SAFE_9X16.left + 48}
              y={372}
              width={720}
              rotationDeg={-1.1}
              showBarcode
            />
            <CutoutSpecimenStrip
              src="media/nbe/card_cutout.png"
              tag="FACE VALUE + FREE SHIPPING"
              caption="U.S. Mint (Jun 11, 2008): $250 boxes sold online at par with $0 standard shipping and credit-card checkout."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="MINT LAUNCH"
              text="U.S. Mint Direct Ship Press Release · Jun 11, 2008 (8.100 g/coin)"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b2S2Start} durationInFrames={B2_S2_DUR}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="HEAVY BOXES CARRIED TO BANKS" sourceRight="31 U.S.C. § 5112 · MINT" />
          <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
            <EditorialBarChart
              title="PARCEL *WEIGHT* PER ORDER"
              subtitle="Manganese-brass $1 coins (8.100 g each · $0 shipping)"
              rows={[
                { label: "$250 BOX", value: 4.5, displayValue: "4.5 lbs", note: "250 coins" },
                { label: "$1,000 CAP", value: 17.9, displayValue: "17.9 lbs", isRed: true, note: "4 boxes" },
                { label: "$5,000 PEAK", value: 89.3, displayValue: "89.3 lbs", note: "2009–10 max" },
              ]}
              maxValue={100}
              surface="ink"
              framed={false}
              width={SAFE_9X16.width - 12}
              height={510}
              startFrame={-12}
              rowStaggerFrames={4}
              barDurationFrames={12}
              seed={422}
            />
          </div>
          <CutoutSpecimenStrip
            src="media/ep42/coin_box_cutout.png"
            tag="17.86 LBS PER $1,000"
            caption="Buyers hauled 4.464-lb coin boxes straight from their doorstep to bank tellers and cleared the card bill."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="COIN WEIGHT"
            text="P.L. 109-145 (31 U.S.C. § 5112) · 4.464 lbs/box · 17.86 lbs/$1K"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b2S3Start} durationInFrames={B2_S3_DUR}>
        <VerticalFullBleedBroll
          src="media/ep42/broll/broll_01_hands_cash.mp4"
          kicker="LOCAL BANK DEPOSIT LOOP"
          headline="PAID OFF AT $0"
          markerSub="Cash cleared the card before interest hit."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B2_S3_DUR}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="PER $1,000 LOOP"
            unitLabel="2% CARD"
            bars={[
              { label: "Bank Cash Deposit", value: 1000, displayValue: "$1,000" },
              { label: "Card Bill Cleared", value: 1000, displayValue: "$1,000" },
              { label: "Net Buyer Miles", value: 200, displayValue: "+$20", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B2_S3_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 3: b03_hidden_fee (461..850) */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep42/broll/broll_07_plane_wing_clouds.mp4"
          kicker="2% REWARDS CARD ARBITRAGE"
          headline="+$20 PER $1K"
          markerSub="Travel points earned with $0 real spend."
          startFrom={0}
          objectPosition="55% center"
          durationFrames={B3_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/boarding_pass_cutout.png"
            label="1K–2K TRAVEL MILES"
            sublabel="+$20 cash back per $1,000 cycled!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B3_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Sub 1: HERO Native Unscaled ArbitrageLoopLedgerBoard width={760} compact="vertical" at top: 368 */}
      <Sequence from={b3S1Start} durationInFrames={B3_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="EP42 CLOSED-LOOP ARBITRAGE ENGINE" sourceRight="S. HRG. 111-845 · GAO" />
            <MotionHold seed={421}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 28,
                  top: 368,
                  width: 760,
                }}
              >
                <ArbitrageLoopLedgerBoard
                  width={760}
                  compact="vertical"
                  startFrame={-20}
                  stampFrame={8}
                  sourceTag="U.S. MINT (2008–2011) · S. HRG. 111-845"
                  modelBadge="ARBITRAGE LOOP"
                  headline="*$1,000* PAR LOOP → PUBLIC COST"
                  leftTitle="1. 4-STEP ZERO-SPEND CYCLE"
                  leftBadge="$1,000 / CYCLE"
                  rightTitle="2. PRIVATE GAIN VS. PUBLIC COST"
                  rightBadge="PER $1,000"
                  leakBars={[
                    {
                      label: "CARDHOLDER (2%)",
                      amountLabel: "+$20",
                      valueNumeric: 20,
                      side: "private",
                      tag: "GAIN",
                    },
                    {
                      label: "TREASURY FEE (1.9%)",
                      amountLabel: "-$19",
                      valueNumeric: 19,
                      side: "public",
                      tag: "GEN. FUND",
                    },
                    {
                      label: "MINTING (15¢/COIN)",
                      amountLabel: "-$150",
                      valueNumeric: 150,
                      side: "public",
                      tag: "1,000 COINS",
                    },
                  ]}
                  stampLabel="SPLIT-BUDGET LEAK"
                  stampSub="ZERO REAL SPEND"
                  footerLeft="$0 std shipping + $150 minting · S. Hrg. 111-845 & GAO-11-281"
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b3S2Start} durationInFrames={B3_S2_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="SWORN SENATE TESTIMONY · JUN 2010" sourceRight="S. HRG. 111-845" />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 38,
                top: 394,
                display: "flex",
                flexDirection: "column",
                gap: 34,
              }}
            >
              <SplitFlapCounterNBE
                label="U.S. MINT DIRECT SHIP BOOKED"
                fromValue="CARD SWIPE"
                toValue="$100 AT PAR"
                flipFrame={4}
                flipDuration={10}
                tone="ink"
                width={740}
                fontSize={68}
              />
              <SplitFlapCounterNBE
                label="TREASURY GENERAL FUND BILLED"
                fromValue="HIDDEN COST"
                toValue="1.9% GEN. FUND FEE"
                flipFrame={12}
                flipDuration={10}
                tone="red"
                width={740}
                fontSize={58}
              />
            </div>
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 856,
                width: SAFE_9X16.width - 16,
                backgroundColor: "#14161C",
                border: "2.5px solid rgba(250,250,247,0.3)",
                borderLeft: `8px solid ${NBE_SURFACES.ink.accentText}`,
                padding: "16px 22px",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: 1.4,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                SENATE HEARING S. HRG. 111-845 · JUN 16, 2010
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.body,
                  fontSize: 20,
                  fontWeight: 600,
                  color: "#FAFAF7",
                  marginTop: 8,
                  lineHeight: 1.3,
                }}
              >
                Agencies like the U.S. Mint kept $100 at par while Treasury&apos;s General Fund paid the 1.9% card fee separately.
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/card_cutout.png"
              tag="SEPARATE BUDGET LINE"
              caption="Treasury paid $116M in FY09 credit-card fees on $8.6B (1.9% federal avg; 1%–3% Visa/MC)."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="S. HRG. 111-845"
              text="U.S. Senate Judiciary Hearing · Jun 16, 2010 (FY09 1.9% Avg Fee)"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b3S3Start} durationInFrames={B3_S3_DUR}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="WHO FUNDED THE FREE MILES?" sourceRight="S. HRG. 111-845" />
          <MarkerSplitBar
            title="THE *1.9%* SWIPE LEAK"
            subtitle="Per $1,000 Direct Ship order: buyer rebate vs. Treasury fee"
            segments={[
              { label: "BUYER MILES (+$20)", value: 51, displayValue: "+$20" },
              { label: "TREASURY FEE (-$19)", value: 49, displayValue: "-$19", isRed: true },
            ]}
            surface="cream"
            x={SAFE_9X16.left + 8}
            y={376}
            width={SAFE_9X16.width - 16}
            height={356}
            startFrame={-10}
            seed={423}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 762,
              width: SAFE_9X16.width - 16,
              backgroundColor: NBE_COLORS.receipt,
              border: `2.5px solid ${NBE_COLORS.ink}`,
              borderLeft: `8px solid ${NBE_COLORS.red}`,
              padding: "18px 22px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: 1.5,
                color: NBE_COLORS.red,
              }}
            >
              IMPLIED TREASURY INTERCHANGE BILL · S. HRG. 111-845
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginTop: 10,
                borderBottom: "1.5px dashed rgba(17,17,17,0.22)",
                paddingBottom: 8,
              }}
            >
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: NBE_COLORS.ink }}>
                FY09 Federal Credit-Card Avg Fee
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_COLORS.red,
                }}
              >
                1.9%
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: NBE_COLORS.ink }}>
                Implied Fee on $284M Shipped
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: NBE_COLORS.ink }}>
                ~$5.4M
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/cash_brick_cutout.png"
            tag="TAXPAYER-FUNDED REWARDS"
            caption="Because the Mint wasn't billed for swipe fees, its books looked break-even while Treasury absorbed ~$5.4M."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="S. HRG. 111-845"
            text="$116M FY09 Fed Card Fees · 1.9% Avg → ~$5.4M on $284M"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b3S4Start} durationInFrames={B3_S4_DUR}>
        <VerticalFullBleedBroll
          src="media/ep42/broll/broll_04_warehouse_boxes.mp4"
          kicker="SEPARATE TREASURY LEDGER"
          headline="1.9% PAID OUT"
          markerSub="General Fund billed — not the Mint."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B3_S4_DUR}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="HIDDEN PUBLIC BILL"
            unitLabel="PER $1K"
            bars={[
              { label: "Buyer Miles (2%)", value: 20, displayValue: "+$20" },
              { label: "Treasury Fee (1.9%)", value: 19, displayValue: "-$19", isRed: true },
              { label: "Minting (15¢/coin)", value: 150, displayValue: "-$150", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B3_S4_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 4: b04_loop_turn (850..1087) */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep42/broll/broll_06_freight_truck.mp4"
          kicker="JUL 22, 2011 · CREDIT CARD BAN"
          headline="$284M CYCLED"
          markerSub="260,794 orders before cards stopped."
          startFrom={0}
          objectPosition="45% center"
          durationFrames={B4_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep42/coin_box_cutout.png"
            label="32,150 BUYERS"
            sublabel="Averaged $8,834 ordered per buyer!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B4_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b4S1Start} durationInFrames={B4_S1_DUR}>
        <VerticalStatCard
          kicker="DIRECT SHIP VOLUME TO JUL 22, 2011"
          bigNumber="$284M"
          unitLabel="CYCLED BEFORE CREDIT CARDS BANNED"
          subNote="~$5.4M implied Treasury swipe fees!"
          top={410}
          tickerText="U.S. MINT DIRECT SHIP · 260,794 ORDERS · 32,150 BUYERS · "
          durationFrames={B4_S1_DUR}
        >
          <SafeEvidenceStrip badge="JUL 22, 2011 CREDIT BAN" sourceRight="NUMISMATIC NEWS · MINT" />
          <CutoutSpecimenStrip
            src="media/ep42/dollar_coin_cutout.png"
            tag="$8,834 AVG PER BUYER"
            caption="Mint data (Jul 2011): 32,150 buyers cycled 284M $1 coins before credit/debit checkout was shut off."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="MINT DATA"
            text="$284M Shipped (260,794 Orders) · Card Sales Ended Jul 22, 2011"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </VerticalStatCard>
      </Sequence>

      <Sequence from={b4S2Start} durationInFrames={B4_S2_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-14}
            surface="crimson"
            eyebrow="U.S. MINT CREDIT LOOPHOLE"
            title="$284M CYCLED"
            sub="Full Mint loophole audit linked right below!"
            sourceRight="S. HRG. 111-845 · MINT"
            rows={[
              { label: "Direct Ship Volume (to Jul '11)", value: "$284M (32.1K)", accent: true },
              { label: "Treasury General Fund Fee", value: "1.9% (~$5.4M)" },
              { label: "Credit & Debit Card Ban", value: "JUL 22, 2011", accent: true },
            ]}
            footer="$284M CYCLED · FULL AUDIT BELOW · S. HRG. 111-845 & GAO-11-281"
            bottomCallout={{
              label: "$284M CYCLED · FULL AUDIT BELOW",
              note: "Free shipping + separate General Fund swipe fee fueled the loop",
              metric: "$284M",
            }}
          >
            <SafeEvidenceStrip badge="$284M CYCLED · FULL AUDIT BELOW" sourceRight="S. HRG. 111-845 · GAO" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
