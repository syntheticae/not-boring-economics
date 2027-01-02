import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { ArbitrageLoopLedgerBoard } from "../../../components/nbe/ArbitrageLoopLedgerBoard";
import {
  type BeatSpec,
  type SubBeatSpec,
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp42Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH03 = getEp42Chapter("ch03"); // 2195f (73.2s)
const B1 = getBeat(CH03, "b01_direct_ship_launch"); // 0..443 (443f)
const B2 = getBeat(CH03, "b02_credit_card_unlock"); // 443..833 (390f)
const B3 = getBeat(CH03, "b03_arbitrage_loop_board"); // 833..1248 (415f)
const B4 = getBeat(CH03, "b04_scale_surge"); // 1248..1627 (379f)
const B5 = getBeat(CH03, "b05_volume_reveal"); // 1627..2195 (568f)

function sliceWithLead(beat: BeatSpec, leadFrames: number, maxLen = 135): SubBeatSpec[] {
  const rest = sliceSubShots(
    { ...beat, durationFrames: Math.max(1, beat.durationFrames - leadFrames) },
    maxLen,
  );
  return [
    { id: `${beat.id}_s01`, startFrame: 0, durationFrames: leadFrames },
    ...rest.map((s, idx) => ({
      id: `${beat.id}_s${String(idx + 2).padStart(2, "0")}`,
      startFrame: s.startFrame + leadFrames,
      durationFrames: s.durationFrames,
    })),
  ];
}

/** Beat 3 holds EP42 innovationBet <ArbitrageLoopLedgerBoard> for 185f, then 2x 115f payoff sub-shots. */
function sliceCh03Beat3(beat: BeatSpec): SubBeatSpec[] {
  const heroFrames = 185;
  const tail = sliceSubShots(
    { ...beat, durationFrames: Math.max(1, beat.durationFrames - heroFrames) },
    135,
  );
  return [
    { id: `${beat.id}_s01`, startFrame: 0, durationFrames: heroFrames },
    ...tail.map((s, idx) => ({
      id: `${beat.id}_s${String(idx + 2).padStart(2, "0")}`,
      startFrame: s.startFrame + heroFrames,
      durationFrames: s.durationFrames,
    })),
  ];
}

const S1 = sliceWithLead(B1, 140); // [140, 101, 101, 101] = 443f
const S2 = sliceWithLead(B2, 140); // [140, 125, 125] = 390f
const S3 = sliceCh03Beat3(B3); // [185, 115, 115] = 415f
const S4 = sliceWithLead(B4, 140); // [140, 120, 119] = 379f
const S5 = sliceWithLead(B5, 140); // [140, 107, 107, 107, 107] = 568f

/**
 * Disjoint single-mount fullbleed daylight B-roll clips for Ep42Ch03 (4 clips x 140f = 560f, 25.51% of 2195f):
 * S1[0](140f, 11) + S2[0](140f, 12) + S4[0](140f, 13) + S5[0](140f, 14) = 560f.
 */
export const brollDurationFrames = 560;

export const Ep42Ch03: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 10, src: "audio/sfx/paper_snap.wav", volume: 0.19, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + 28, src: "audio/sfx/sfx_card_slap.wav", volume: 0.19, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 6, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.16, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 8, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + S5[1].startFrame + 2, src: NBE_TRANSITION_SFX.whipPan, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + S5[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + S5[4].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B5.startFrame - 12, endFrame: B5.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_direct_ship_launch (0..443) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_11_desk_counting_cash.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="BYPASSING THE BANKS · U.S. MINT DIRECT SHIP LAUNCH (JUNE 11, 2008)"
          badgeText="$250 · $0 SHIPPING"
          badgeSub="If banks wouldn't distribute $1 coins, the Mint shipped boxes straight to front doors."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep42/coin_box_cutout.png"
            label="JUNE 11, 2008"
            sublabel="Direct Ship opens at par!"
            position="top-right"
            stickerSize={192}
            startFrame={6}
            durationFrames={124}
            seed={4240}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4241}>
              <SafeKicker label="OFFICIAL LAUNCH NOTICE · U.S. MINT DIRECT SHIP (JUNE 11, 2008)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="UNITED STATES MINT · DIRECT SHIP PROGRAM"
                filingMeta="JUNE 11, 2008 · DIRECT SHIP · $250 BOX · $0 SHIPPING"
                excerptLines={[
                  {
                    text: "Effective June 11, 2008, the U.S. Mint launched Direct Ship so anyone could order a $250 box (ten 25-coin rolls) of fresh $1 coins straight from the government at exact face value.",
                    highlightPhrase: "$250 box (ten 25-coin rolls) of fresh $1 coins",
                    highlightColor: "red",
                    highlightFrame: 4,
                  },
                  {
                    text: "Orders shipped with $0 standard shipping and no premium — bypassing commercial banks that had stopped requesting circulating boxes from the Federal Reserve.",
                    highlightPhrase: "$0 standard shipping and no premium",
                    highlightColor: "red",
                    highlightFrame: 12,
                  },
                ]}
                marginNote="Direct to your porch!"
                x={116}
                y={184}
                width={1688}
                rotationDeg={-0.6}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep42/coin_box_cutout.png"
                items={[
                  { label: "LAUNCH DATE", value: "JUNE 11, 2008" },
                  { label: "UNIT OFFERED", value: "$250 BOX AT PAR", accent: true },
                  { label: "STANDARD SHIPPING", value: "$0.00 POSTAGE" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4242}>
            <SafeKicker label="DIRECT-TO-PUBLIC DISTRIBUTION · THREE TERMS INSIDE ONE CHECKOUT" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard tag="01 · LAUNCH DATE" sub="U.S. Mint Direct Ship" accent="light" width={510} startFrame={-12}>
                JUN 11, 2008
              </HeroMetricCard>
              <HeroMetricCard tag="02 · FACE VALUE BOX" sub="Ten 25-coin rolls (4.5 lbs)" accent="red" width={510} startFrame={-12}>
                $250 BOX
              </HeroMetricCard>
              <HeroMetricCard tag="03 · POSTAGE FEE" sub="Absorbed by the Mint" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  $0 SHIP
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep42/coin_box_cutout.png"
              tag="ALL SALES FINAL · NO MARKUP"
              caption="Unlike collector proof sets, Direct Ship sold circulating brass coins at strict dollar-for-dollar par."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="BANK BYPASS WORKAROUND"
              caption="The Mint hoped shipping straight to doors would jump-start daily retail circulation."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep42/dollar_coin_cutout.png"
              items={[
                { label: "INITIAL CAP", value: "2 BOXES ($500) / ISSUE" },
                { label: "STANDARD SHIPPING", value: "$0.00 FREE DELIVERY", accent: true },
                { label: "PAYMENT RAILS", value: "CREDIT & DEBIT CARDS" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4243}>
            <SafeKicker label="THE BYPASS DESIGN · ROUTING AROUND RELUCTANT COMMERCIAL BANKS" tone="red" />
            <MarkerFlowDiagram
              title="BANKS STOPPED ORDERING — SO THE MINT *SHIPPED DIRECTLY* AT *$0 POSTAGE*"
              subtitle="Skipping armored bank delivery lowered friction for buyers — and opened a direct credit-card portal"
              layout="horizontal"
              surface="cream"
              x={88}
              y={176}
              width={1744}
              height={535}
              startFrame={-12}
              seed={4243}
              nodes={[
                { id: "banks", label: "01 · BANKS", sub: "Refused Coin Orders" },
                { id: "mint", label: "02 · U.S. MINT", sub: "Opened Direct Ship", isRed: true },
                { id: "checkout", label: "03 · CHECKOUT", sub: "Accepted Credit Cards", isRed: true },
                { id: "door", label: "04 · FRONT DOOR", sub: "$250 Box · $0 Ship" },
              ]}
              edges={[
                { from: "banks", to: "mint", label: "Deadlock" },
                { from: "mint", to: "checkout", label: "Jun 2008", isRed: true },
                { from: "checkout", to: "door", label: "Free Parcel", isRed: true },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/card_cutout.png"
              items={[
                { label: "INTENDED BUYERS", value: "SHOPS & COLLECTORS" },
                { label: "KEY UNLOCK", value: "CREDIT CARD CHECKOUT", accent: true },
                { label: "ACTUAL BUYERS", value: "REWARD CARDHOLDERS" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_credit_card_unlock (443..833) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep42/broll/broll_12_cash_hand_count.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="THE CHECKOUT UNLOCK · ORDINARY CREDIT & DEBIT CARDS ACCEPTED"
            badgeText="INSTANT ARBITRAGE"
            badgeSub="The Mint pictured coffee shops and collectors — cardholders read the terms and saw profit."
            brightness={1.06}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4244}>
            <SafeKicker label="THE PEEL REVEAL · BEHIND ORDINARY PLASTIC SAT FREE-SHIPPING CASH" tone="red" />
            <CutoutStage
              mode="peel-reveal"
              cutoutSrc="media/nbe/card_cutout.png"
              hiddenCutoutSrc="media/ep42/coin_box_cutout.png"
              revealFrame={10}
              x={88}
              y={144}
              width={1744}
              height={575}
              cutoutWidth={440}
              rotationDeg={-4}
              startFrame={-8}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 236,
                backgroundColor: NBE_COLORS.ink,
                borderLeft: `9px solid ${NBE_COLORS.red}`,
                padding: "16px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 27, fontStyle: "italic", fontWeight: 700, color: "#FAFAF7" }}>
                One credit-card swipe unlocked $250 of spendable cash with zero cash-advance fee and full rewards.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                MERCHANT PURCHASE CODE
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/boarding_pass_cutout.png"
              items={[
                { label: "PAYMENT METHOD", value: "ORDINARY CREDIT CARD" },
                { label: "CASH-ADVANCE FEE", value: "$0 (CODED AS RETAIL)", accent: true },
                { label: "REWARDS EARNED", value: "MILES OR 2% CASH BACK" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4245}>
            <SafeKicker label="MINT EXPECTATION VS. REALITY · WHO ACTUALLY SHOWED UP AT CHECKOUT" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "3px solid rgba(250,250,247,0.26)",
                  borderTop: "10px solid #FAFAF7",
                  padding: "28px 34px",
                  minHeight: 400,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.5 }}>
                    WHAT THE MINT IMAGINED
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                    CAFES &amp; COLLECTORS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 14 }}>
                    Officials assumed local coffee shops would hand brass coins out as change and hobbyists would save shiny rolls.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(250,250,247,0.24)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>DAILY COMMERCE ASSUMPTION</span>
                  <Img src={staticFile("media/ep42/dollar_coin_cutout.png")} style={{ width: 80, height: 66, objectFit: "contain" }} />
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  minHeight: 400,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    WHO ACTUALLY CLICKED BUY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      REWARD CARDHOLDERS
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 14 }}>
                    Points hunters read the fine print on usmint.gov and recognized a zero-cost, zero-risk mileage printer.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>CLOSED-LOOP ARBITRAGE</span>
                  <Img src={staticFile("media/nbe/boarding_pass_cutout.png")} style={{ width: 84, height: 66, objectFit: "contain" }} />
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/card_cutout.png"
              items={[
                { label: "MINT GOAL", value: "SPEND INTO COMMERCE" },
                { label: "CARDHOLDER GOAL", value: "DEPOSIT & REPEAT", accent: true },
                { label: "NEXT EXHIBIT", value: "THE 4-STEP ENGINE" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_arbitrage_loop_board (833..1248) ==================== */}
      {/* EP42 INNOVATION BET HERO: <MotionHold> wrapping <ArbitrageLoopLedgerBoard /> on surface="cream" */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4246}>
              <SafeKicker label="THE 4-STEP MILEAGE MACHINE · $1,000 CLOSED-LOOP ARBITRAGE AUDIT" tone="red" />
              <ContrastPenTag
                text="$0 Net Spend · 100% Legal"
                right={88}
                top={112}
                fontSize={28}
                rotateDeg={-1.2}
                startFrame={22}
                tone="ink"
              />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 176,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <ArbitrageLoopLedgerBoard
                  width={1580}
                  startFrame={-6}
                  stampFrame={28}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4247}>
            <SafeKicker label="LOOP RECEIPT · HOW ONE $1,000 ORDER CLEARS AT $0 NET SPEND" tone="red" />
            <ThermalReceipt
              header="CLOSED-LOOP CYCLE RECEIPT"
              subHeader="$1,000 ORDER · 4 BOXES (17.86 LBS) · 2% REWARDS CARD"
              x={108}
              y={176}
              width={628}
              rotationDeg={-1.6}
              scale={0.95}
              printStartFrame={-18}
              framesPerLine={4}
              circleIndex={3}
              circleStartFrame={8}
              items={[
                { label: "01 · SWIPE 2% MILES CARD", price: "$1,000.00", sublabel: "4 boxes × $250 at usmint.gov" },
                { label: "02 · FREE DOORSTEP DELIVERY", price: "$0.00", sublabel: "17.86 lbs brass · $0 std shipping" },
                { label: "03 · DEPOSIT BOXES AT BANK", price: "-$1,000.00", sublabel: "Pay card bill before interest hits" },
                { label: "04 · AIRLINE REWARDS KEPT", price: "+$20.00", sublabel: "Instant profit per $1,000 cycle" },
              ]}
              footer="LOOP RESETS · READY FOR NEXT ORDER"
            />
            <div
              style={{
                position: "absolute",
                left: 794,
                right: 88,
                top: 184,
                backgroundColor: "#181B22",
                border: "3px solid rgba(250,250,247,0.26)",
                borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                padding: "30px 36px",
                color: "#FAFAF7",
                minHeight: 454,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  FOUR STATIONS · ZERO INTEREST
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 72, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 14 }}>
                  +$20 PER{" "}
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                    $1,000 CYCLE
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.34, marginTop: 18 }}>
                  Swipe online, wait for the brown parcels, deposit sealed rolls at your bank branch, and clear the statement before a single penny of card interest accrues.
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(250,250,247,0.24)", paddingTop: 16 }}>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>2% REBATE · 0% FINANCING COST</span>
                <Img src={staticFile("media/nbe/boarding_pass_cutout.png")} style={{ width: 92, height: 76, objectFit: "contain" }} />
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep42/coin_box_cutout.png"
              items={[
                { label: "STEP 01–02", value: "SWIPE $1K → +$20 MILES" },
                { label: "STEP 03–04", value: "DEPOSIT $1K → PAY BILL", accent: true },
                { label: "NET CARDHOLDER COST", value: "$0.00" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4248}>
            <SafeKicker label="THE ZERO-CONSUMPTION LOOP · PURE REWARD GENERATION" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <SplitFlapCounterNBE
                label="REWARD PER $1,000 CYCLE"
                fromValue="$0 SPENT"
                toValue="+$20"
                flipFrame={6}
                flipDuration={10}
                tone="red"
                width={520}
                fontSize={88}
              />
              <div
                style={{
                  flex: 1,
                  backgroundColor: NBE_COLORS.ink,
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                  borderLeft: `10px solid ${NBE_COLORS.red}`,
                  padding: "28px 34px",
                  color: "#FAFAF7",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  NO COFFEE · NO GROCERIES · NO TICKETS BOUGHT
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
                  MOVING GOVERNMENT METAL IN A TIGHT CIRCLE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32 }}>
                  Every cycle cleared at zero net spend, allowing repeat travelers to turn a single $1,000 credit limit into tens of thousands in annual points volume.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/card_cutout.png"
              tag="CARD ISSUER PAID MILES"
              caption="Airlines & banks credited rewards immediately because the Mint settled like any retail store."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="TELLER CLOSED THE CIRCLE"
              caption="Depositing sealed rolls at face value wiped out the credit card balance before interest hit."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep42/dollar_coin_cutout.png"
              items={[
                { label: "CYCLE SIZE", value: "$1,000 (4 BOXES)" },
                { label: "PRIVATE REWARD", value: "+$20 / ROTATION", accent: true },
                { label: "REAL GOODS PURCHASED", value: "NONE" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_scale_surge (1248..1627) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_13_airport_tarmac.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="THE SCALE SURGE · ORDER CAPS EXPANDED, THEN TIGHTENED"
          badgeText="WEEK AFTER WEEK"
          badgeSub="Travelers cycled shipments repeatedly — recruiting spouses and friends to stretch caps."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="DIRECT SHIP ORDER CAPS"
            unitLabel="USMINT.GOV"
            bars={[
              { label: "Jun 2008 Launch Cap", value: 500, displayValue: "$500" },
              { label: "2009–10 Peak Order Cap", value: 5000, displayValue: "$5,000", isRed: true },
              { label: "2010 Tightened Cap", value: 1000, displayValue: "$1,000/10d" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={130}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4249}>
              <SafeKicker label="THE ORDER-CAP ROLLERCOASTER · $500 LAUNCH → $5,000 PEAK → $1,000/10D" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 204,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "stretch",
                  gap: 32,
                }}
              >
                <SplitFlapCounterNBE
                  label="01 · JUN 2008 LAUNCH"
                  fromValue="$250"
                  toValue="$500"
                  flipFrame={4}
                  flipDuration={10}
                  tone="paper"
                  width={540}
                  fontSize={82}
                />
                <SplitFlapCounterNBE
                  label="02 · 2009–10 PEAK CAP"
                  fromValue="$500"
                  toValue="$5,000"
                  flipFrame={12}
                  flipDuration={10}
                  tone="red"
                  width={540}
                  fontSize={82}
                />
                <SplitFlapCounterNBE
                  label="03 · 2010 TIGHTENED"
                  fromValue="$5,000"
                  toValue="$1K/10D"
                  flipFrame={20}
                  flipDuration={10}
                  tone="ink"
                  width={540}
                  fontSize={82}
                />
              </div>
              <CutoutSpecimenStrip
                src="media/ep42/coin_box_cutout.png"
                tag="AT PEAK: 20 BOXES PER ORDER"
                caption="When caps expanded to $5,000 in 2009–10, a single checkout shipped nearly 90 pounds of brass coins."
                left={88}
                bottom={242}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/boarding_pass_cutout.png"
                tag="CAPS DIDN'T STOP THE LOOP"
                caption="Even after the Mint cut limits to 4 boxes ($1,000) every 10 days, buyers cycled orders relentlessly."
                right={88}
                bottom={242}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/card_cutout.png"
                items={[
                  { label: "JUN 2008 CAP", value: "2 BOXES ($500)" },
                  { label: "2009–10 PEAK CAP", value: "20 BOXES ($5,000)", accent: true },
                  { label: "2010 TIGHTENED CAP", value: "4 BOXES ($1,000 / 10D)" },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4250}>
            <SafeKicker label="HOW BUYERS SCALED PAST LIMITS · SPOUSES, FRIENDS & REPEAT ORDERS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_COLORS.ink}`,
                  padding: "28px 34px",
                  minHeight: 400,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "10px 10px 0px rgba(17,17,17,0.12)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                    MINT COUNTERMEASURE (2010)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>
                    $1,000 / 10 DAYS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 14 }}>
                    Officials capped household orders at four $250 boxes every ten days to slow bulk mileage hunters without shutting down card checkout.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>STILL $3,000 / MONTH PER PERSON</span>
                  <Img src={staticFile("media/ep42/coin_box_cutout.png")} style={{ width: 82, height: 66, objectFit: "contain" }} />
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3.5px solid ${NBE_COLORS.red}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "28px 34px",
                  color: "#FAFAF7",
                  minHeight: 400,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "10px 10px 0px rgba(215,38,30,0.18)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    BUYER WORKAROUND
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      SPOUSES &amp; FRIENDS
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.32, marginTop: 14 }}>
                    Frequent flyers recruited spouses, relatives, and friends to place parallel orders week after week — stretching limits into tens of thousands per year.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>LOOP KEPT RUNNING UNTIL JUL 2011</span>
                  <Img src={staticFile("media/nbe/card_cutout.png")} style={{ width: 82, height: 66, objectFit: "contain" }} />
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/boarding_pass_cutout.png"
              items={[
                { label: "SINGLE ACCOUNT PACE", value: "$3,000 / MONTH" },
                { label: "COUPLE / GROUP PACE", value: "$6,000+ / MONTH", accent: true },
                { label: "RESULT BY JULY 2011", value: "$284 MILLION SHIPPED" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_volume_reveal (1627..2195) ==================== */}
      <Sequence from={B5.startFrame + S5[0].startFrame} durationInFrames={S5[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_14_jet_boarding.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="FINAL TALLY AT JULY 2011 BAN · $284 MILLION CYCLED THROUGH DIRECT SHIP"
          badgeText="$284M SHIPPED"
          badgeSub="32,150 buyers cycled $284 million — averaging $8,834 each, far above pocket change."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B5.startFrame + S5[1].startFrame} durationInFrames={S5[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4251}>
              <SafeKicker label="MINT VOLUME AUDIT · 32,150 BUYERS · 260,794 ORDERS · $284M SHIPPED" tone="red" />
              <MarkerChart
                title="DIRECT SHIP HIT *$284 MILLION* BEFORE THE JULY 2011 CARD BAN"
                subtitle="Fed 2011 $1 Coin Report (thru Jun 1: $60M Pres. + $184M Native Am.) & Mint / Numismatic News (Jul 22, 2011: $284M)"
                data={[
                  { label: "Presidential (Jun '11)", value: 60, displayValue: "$60M" },
                  { label: "Native Am. (Jun '11)", value: 184, displayValue: "$184M" },
                  { label: "Total at Card Ban", value: 284, displayValue: "$284M", isRed: true },
                ]}
                maxValue={320}
                surface="cream"
                x={88}
                y={174}
                width={1744}
                height={560}
                startFrame={-10}
                seed={4251}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep42/coin_box_cutout.png"
                items={[
                  { label: "TOTAL BUYERS", value: "32,150" },
                  { label: "TOTAL ORDERS", value: "260,794" },
                  { label: "AVG PER BUYER", value: "$8,834", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B5.startFrame + S5[2].startFrame} durationInFrames={S5[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4252}>
            <SafeKicker label="THE THREE HEADLINE NUMBERS · MINT DATA AT JULY 22, 2011 BAN" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard tag="01 · TOTAL BUYERS" sub="260,794 total orders placed" accent="light" width={510} startFrame={-12}>
                32,150
              </HeroMetricCard>
              <HeroMetricCard tag="02 · COINS SHIPPED" sub="284 million brass $1 coins" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  $284M
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="03 · AVG PER BUYER" sub="~35 boxes per person" accent="red" width={510} startFrame={-12}>
                $8,834
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep42/coin_box_cutout.png"
              tag="FAR ABOVE CASUAL POCKET CHANGE"
              caption="An average buyer ordered $8,834 — more than 35 heavy four-and-a-half-pound coin boxes apiece."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/office_stamp_cutout.png"
              tag="WHY DIDN'T THE MINT STOP IT SOONER?"
              caption="Despite 260,794 card orders, the checkout page stayed open for more than three years."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/mint_scale_cutout.png"
              items={[
                { label: "DIRECT SHIP (TO JUL '11)", value: "$284M / 260,794 ORDERS", accent: true },
                { label: "AVG ORDER PER BUYER", value: "$8,834 (~158 LBS)" },
                { label: "SOURCE", value: "U.S. MINT / NUMISMATIC NEWS" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[3].startFrame} durationInFrames={S5[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4253}>
            <SafeKicker label="CASUAL CHANGE VS. ARBITRAGE VOLUME · WHY $8,834 EXPOSED THE LOOP" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="CASUAL COLLECTOR · ONE ROLL"
              leftValue={25}
              leftPrefix="$"
              leftSub="One 25-coin roll (~0.45 lbs) — ordinary souvenir or coffee-shop change"
              unitCount={25}
              unitShape="coin"
              rightEyebrow="AVG DIRECT SHIP BUYER · 35+ BOXES"
              rightStat="$8,834"
              rightSub="32,150 buyers × $8,834 avg = $284M shipped (~158 lbs of brass per buyer)"
              rightCutoutSrc="media/ep42/coin_box_cutout.png"
              startFrame={-10}
              slamFrame={16}
              x={88}
              y={178}
              width={1744}
              height={620}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep42/dollar_coin_cutout.png"
              items={[
                { label: "ONE CASUAL ROLL", value: "$25 (0.45 LBS)" },
                { label: "AVG DIRECT SHIP BUYER", value: "$8,834 (~158 LBS)", accent: true },
                { label: "AVG ORDERS / BUYER", value: "8.1 ORDERS EACH" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[4].startFrame} durationInFrames={S5[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4254}>
            <SafeKicker label="THE BLIND SPOT BRIDGE · WHY THE REAL COST NEVER APPEARED ON MINT SCREENS" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 200,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard tag="01 · MINT DASHBOARD" sub="Steady coin orders shipped" accent="light" width={510} startFrame={-12}>
                $284M SOLD
              </HeroMetricCard>
              <HeroMetricCard tag="02 · YEARS OPEN" sub="Jun 2008 to Jul 2011" accent="light" width={510} startFrame={-12}>
                3+ YEARS
              </HeroMetricCard>
              <HeroMetricCard tag="03 · MISSING COST" sub="Billed to another bucket" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  OFF-SCREEN
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/card_cutout.png"
              tag="NEXT: THE HIDDEN SPLIT-BUDGET BLIND SPOT"
              caption="Any corner grocery store selling cash on credit cards would go broke by Friday — see the Senate testimony that explained why the Mint didn't."
              left={88}
              bottom={242}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gavel_cutout.png"
              items={[
                { label: "DIRECT SHIP TOTAL", value: "$284 MILLION" },
                { label: "WHY IT RAN 3 YEARS", value: "SPLIT-BUDGET QUIRK", accent: true },
                { label: "UP NEXT", value: "CH04 · SENATE SMOKING GUN" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
