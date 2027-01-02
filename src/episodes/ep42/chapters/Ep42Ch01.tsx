import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PerforatedStubTeardown } from "../../../components/nbe/PerforatedStubTeardown";
import { PriceTagFlipCompare } from "../../../components/nbe/PriceTagFlipCompare";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  type BeatSpec,
  type SubBeatSpec,
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp42Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH01 = getEp42Chapter("ch01"); // 2157f (71.9s)
const B1 = getBeat(CH01, "b01_price_paradox_hook"); // 0..421 (421f)
const B2 = getBeat(CH01, "b02_porch_drop_scene"); // 421..944 (523f)
const B3 = getBeat(CH01, "b03_free_miles_payoff"); // 944..1276 (332f)
const B4 = getBeat(CH01, "b04_arbitrage_scale"); // 1276..1709 (433f)
const B5 = getBeat(CH01, "b05_chapter_bridge"); // 1709..2157 (448f)

/** Reserves a lead B-roll sub-shot and partitions the remainder via sliceSubShots (<= 135f). */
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

/** Beat 1 opens on PriceTagParadoxSplit (112f), then daylight B-roll (135f), then 2x <=135f sub-shots. */
function sliceCh01Beat1(beat: BeatSpec): SubBeatSpec[] {
  const openFrames = 112;
  const brollFrames = 135;
  const tail = sliceSubShots(
    { ...beat, durationFrames: beat.durationFrames - openFrames - brollFrames },
    135,
  );
  return [
    { id: `${beat.id}_s01`, startFrame: 0, durationFrames: openFrames },
    { id: `${beat.id}_s02`, startFrame: openFrames, durationFrames: brollFrames },
    ...tail.map((s, idx) => ({
      id: `${beat.id}_s${String(idx + 3).padStart(2, "0")}`,
      startFrame: s.startFrame + openFrames + brollFrames,
      durationFrames: s.durationFrames,
    })),
  ];
}

const S1 = sliceCh01Beat1(B1); // [112, 135, 87, 87] = 421f
const S2 = sliceWithLead(B2, 135); // [135, 130, 129, 129] = 523f
const S3 = sliceWithLead(B3, 135); // [135, 99, 98] = 332f
const S4 = sliceWithLead(B4, 135); // [135, 100, 99, 99] = 433f
const S5 = sliceWithLead(B5, 135); // [135, 105, 104, 104] = 448f

/**
 * Disjoint single-mount fullbleed daylight B-roll clips for Ep42Ch01 (5 clips x 135f = 675f, 31.29% of 2157f):
 * S1[1](135f, 03) + S2[0](135f, 04) + S3[0](135f, 01) + S4[0](135f, 05) + S5[0](135f, 02) = 675f.
 */
export const brollDurationFrames = 675;

export const Ep42Ch01: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.19, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[3].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/paper_snap.wav", volume: 0.19, durationFrames: 16 },
    { frame: B3.startFrame + S3[2].startFrame + 8, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.16, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 8, src: "audio/sfx/metal_clank.wav", volume: 0.17, durationFrames: 18 },
    { frame: B5.startFrame + S5[3].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + S5[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B5.startFrame - 12, endFrame: B5.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_price_paradox_hook (0..421) ==================== */}
      {/* Opening Archetype: PriceTagParadoxSplit */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4201}>
            <SafeKicker label="THE $1 PARADOX · U.S. MINT DIRECT SHIP PROGRAM (2008–2011)" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 190,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <PriceTagFlipCompare
                leftTagLabel="USMINT.GOV · DIRECT SHIP"
                leftItemTitle="$1.00 COIN AT PAR"
                leftBaseYear="2008"
                leftEndYear="FACE VALUE"
                leftDelta="$1.00"
                leftEquivLine="$250 BOX · 10 SEALED ROLLS"
                leftNote="Zero markup · legal tender"
                gapRatio="$0"
                gapLabel="NET OUTLAY"
                rightTagLabel="CARDHOLDER REWARDS"
                rightItemTitle="$0 SHIPPING + FREE MILES"
                rightBaseYear="POSTAGE"
                rightEndYear="REWARDS"
                rightDelta="+$20/K"
                rightEquivLine="$0 SHIP · 2% AIRLINE MILES"
                rightNote="Billed like an online sweater"
                rightFooterNote="Pay $1 for $1 — fly for free."
                sourceLabel="U.S. MINT DIRECT SHIP (JUN 11, 2008) · S. HRG. 111-845"
                startFrame={-8}
                width={1360}
                playSfx={false}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep42/dollar_coin_cutout.png"
              items={[
                { label: "MINT BOX PRICE", value: "$250 AT EXACT PAR" },
                { label: "STANDARD SHIPPING", value: "$0.00 POSTAGE", accent: true },
                { label: "CARD PAYMENT", value: "VISA / MASTERCARD ACCEPTED" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_03_card_payment.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="USMINT.GOV CHECKOUT · BUYING LEGAL TENDER ON A CREDIT CARD"
          badgeText="$0 MARKUP · $0 SHIP"
          badgeSub="Open your laptop, visit usmint.gov, and buy a box of cash like an online sweater."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep42/dollar_coin_cutout.png"
            label="$1 COIN AT PAR"
            sublabel="Zero markup · zero postage!"
            position="top-right"
            stickerSize={192}
            startFrame={6}
            durationFrames={120}
            seed={4202}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4203}>
              <SafeKicker label="THE FEDERAL STOREFRONT · THREE CHECKOUT RULES THAT BROKE THE MATH" tone="red" />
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
                <HeroMetricCard tag="01 · BOX PRICE" sub="250 legal-tender $1 coins" accent="light" width={510} startFrame={-12}>
                  $250 PAR
                </HeroMetricCard>
                <HeroMetricCard tag="02 · SHIPPING COST" sub="Standard delivery to your door" accent="red" width={510} startFrame={-12}>
                  $0.00
                </HeroMetricCard>
                <HeroMetricCard tag="03 · CARD BILLING" sub="Coded as ordinary purchase" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    2% MILES
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep42/coin_box_cutout.png"
                tag="DIRECT FROM USMINT.GOV"
                caption="Buyers paid zero collector premium and zero parcel postage on sealed 250-coin boxes."
                left={88}
                bottom={242}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/card_cutout.png"
                tag="ORDINARY RETAIL CHARGE"
                caption="No cash-advance fee — the checkout billed your credit card like a normal sweater purchase."
                right={88}
                bottom={242}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/office_stamp_cutout.png"
                items={[
                  { label: "LAUNCH DATE", value: "JUNE 11, 2008" },
                  { label: "CHECKOUT PORTAL", value: "USMINT.GOV DIRECT SHIP", accent: true },
                  { label: "MARKUP & POSTAGE", value: "$0.00 / $0.00" },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4204}>
            <SafeKicker label="OFFICIAL PROGRAM TERMS · U.S. MINT PRESS RELEASE (JUNE 11, 2008)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="UNITED STATES MINT · DIRECT SHIP PROGRAM LAUNCH NOTICE"
              filingMeta="USMINT.GOV PRESS RELEASE · JUNE 11, 2008 · FACE-VALUE DISTRIBUTION"
              excerptLines={[
                {
                  text: "Under the Direct Ship Program, the U.S. Mint offered 250-coin boxes of circulating $1 coins at exact face value ($250) with $0 standard shipping to the public.",
                  highlightPhrase: "exact face value ($250) with $0 standard shipping",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "Checkout accepted standard credit and debit cards online — billing boxes of legal tender just like any ordinary retail purchase.",
                  highlightPhrase: "accepted standard credit and debit cards online",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
              ]}
              marginNote="Cash on a rewards card!"
              x={116}
              y={184}
              width={1688}
              rotationDeg={-0.6}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep42/coin_box_cutout.png"
              items={[
                { label: "BOX SPEC", value: "10 ROLLS × 25 COINS" },
                { label: "PRICE PAID", value: "$250 FACE VALUE", accent: true },
                { label: "SHIPPING FEE", value: "$0 STANDARD POSTAGE" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_porch_drop_scene (421..944) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep42/broll/broll_04_warehouse_boxes.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="PORCH DELIVERY · HEAVY BROWN PARCELS OF GLEAMING BRASS"
            badgeText="4.5 LBS PER BOX"
            badgeSub="A driver hauls 250 gleaming brass coins onto your porch — then you walk them to the bank."
            brightness={1.06}
          >
            <BrollRedMarkerSpotNBE
              kind="bracket"
              x={1110}
              y={174}
              width={700}
              height={224}
              label="250 BRASS $1 COINS · 4.464 LBS/BOX"
              color={NBE_COLORS.red}
              startFrame={8}
              durationFrames={120}
              seed={4205}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4206}>
            <SafeKicker label="THE PHYSICAL PARCEL · 250 LEGAL-TENDER COINS INSIDE EVERY CARTON" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 170,
                height: 500,
                display: "grid",
                gridTemplateColumns: "1fr 480px 1fr",
                alignItems: "center",
                gap: 28,
              }}
            >
              <div style={{ textAlign: "right", paddingRight: 10 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.8 }}>
                  FACE VALUE AT CHECKOUT
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 184, fontWeight: 900, color: NBE_COLORS.red, lineHeight: 0.9, letterSpacing: -2 }}>
                  $250
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 10 }}>
                  ZERO MARKUP · $0 POSTAGE
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Img
                  src={staticFile("media/ep42/coin_box_cutout.png")}
                  style={{
                    width: 448,
                    height: 410,
                    objectFit: "contain",
                    transform: "rotate(-3deg)",
                    filter: "drop-shadow(0 24px 26px rgba(17,17,17,0.22))",
                  }}
                />
              </div>

              <div style={{ textAlign: "left", paddingLeft: 10 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.8 }}>
                  U.S. MINT CARTON
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 184, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 0.9, letterSpacing: -2 }}>
                  BOX
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red, marginTop: 10 }}>
                  TEN 25-COIN SEALED ROLLS
                </div>
              </div>
            </div>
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
                boxShadow: "0 14px 30px rgba(17,17,17,0.22)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 27, fontStyle: "italic", fontWeight: 700, color: "#FAFAF7" }}>
                Exact legal tender at face value, dropped straight onto your front porch with zero postage.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                8.100 G × 250 = 4.464 LBS
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep42/dollar_coin_cutout.png"
              items={[
                { label: "COIN MASS (31 U.S.C. §5112)", value: "8.100 GRAMS BRASS" },
                { label: "PARCEL WEIGHT", value: "4.464 LBS (~4.5 LBS)", accent: true },
                { label: "BANK ACCEPTANCE", value: "100% LEGAL TENDER" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4207}>
            <SafeKicker label="FROM FRONT PORCH TO TELLER WINDOW · ZERO FRICTION DEPOSIT" tone="red" />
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
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.5 }}>
                    STEP 01 · PORCH DELIVERY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    10 SEALED ROLLS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    Every heavy brown parcel holds ten factory-wrapped rolls of twenty-five gleaming brass coins — ready to carry straight inside a bank branch.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(250,250,247,0.24)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>BILLED AS ONLINE PURCHASE</span>
                  <Img src={staticFile("media/ep42/coin_box_cutout.png")} style={{ width: 84, height: 68, objectFit: "contain" }} />
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    STEP 02 · LOCAL BANK TELLER
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      100% INTO CHECKING
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    Hand the unopened rolls across the counter. Because the coins are U.S. legal tender, your teller credits the full $250 balance straight into checking.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>ZERO DISCOUNT · FULL PAR</span>
                  <Img src={staticFile("media/nbe/marble_bank_cutout.png")} style={{ width: 84, height: 68, objectFit: "contain" }} />
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "CARD CHARGE", value: "$250.00 PURCHASE" },
                { label: "BANK DEPOSIT", value: "$250.00 CHECKING", accent: true },
                { label: "CASH LOST IN TRANSIT", value: "$0.00" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4208}>
            <SafeKicker label="THE PHYSICAL PIPE · FOUR SHORT STOPS FROM CHECKOUT TO CHECKING" tone="red" />
            <MarkerFlowDiagram
              title="HOW A *PARCEL OF BRASS* BECAME *INSTANT CHECKING CASH*"
              subtitle="Zero resale risk, zero eBay auction, zero price markdown — legal tender converts 1:1 at every branch"
              layout="horizontal"
              surface="cream"
              x={88}
              y={176}
              width={1744}
              height={535}
              startFrame={-12}
              seed={4208}
              nodes={[
                { id: "mint", label: "01 · USMINT.GOV", sub: "$250 Card Swipe" },
                { id: "porch", label: "02 · FRONT PORCH", sub: "4.5-lb Box · $0 Ship", isRed: true },
                { id: "teller", label: "03 · BANK TELLER", sub: "10 Sealed Rolls" },
                { id: "checking", label: "04 · CHECKING", sub: "+$250 Full Par" },
              ]}
              edges={[
                { from: "mint", to: "porch", label: "Free Delivery", isRed: true },
                { from: "porch", to: "teller", label: "Walk In" },
                { from: "teller", to: "checking", label: "1:1 Deposit", isRed: true },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "RESALE SPREAD", value: "$0.00 (LEGAL TENDER)" },
                { label: "POSTAGE COST", value: "$0.00 PAID BY BUYER", accent: true },
                { label: "NEXT STEP", value: "PAY CARD BILL IN FULL" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_free_miles_payoff (944..1276) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep42/broll/broll_01_hands_cash.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="THE ZERO-SPEND PAYOFF · PAY THE BILL, KEEP EVERY MILE"
            badgeText="$0 NET OUTLAY"
            badgeSub="Pay your credit card bill using that exact checking balance — every airline mile stays yours."
            brightness={1.06}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4209}>
            <SafeKicker label="THE CHECKOUT TEARDOWN · $250 CARD CHARGE → $0 NET OUTLAY + FREE MILES" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 206,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <PerforatedStubTeardown
                faceLabel="USMINT.GOV CARD CHARGE"
                faceValue="$250"
                stubTag="LEGAL TENDER"
                revealTitle="$0 NET OUTLAY + FREE MILES"
                rows={[
                  { label: "Credit Card Swipe (usmint.gov)", amount: "$250.00", note: "Billed as ordinary online retail purchase" },
                  { label: "Local Bank Deposit (10 Rolls)", amount: "-$250.00", note: "Credited 1:1 straight into checking" },
                  { label: "Net Cash Outlay", amount: "$0.00", note: "Bill paid in full before interest hits" },
                  { label: "Airline Rewards Kept (2%)", amount: "+$5 / BOX", note: "+$20 per $1,000 · 100% legal", accent: true },
                ]}
                footerNote="COMPLETELY LEGAL · ZERO REAL PRODUCT PURCHASED"
                tearStartFrame={6}
                width={1360}
                playSfx={false}
                onDarkSurface
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/boarding_pass_cutout.png"
              items={[
                { label: "CARD BALANCE AFTER DEPOSIT", value: "$0.00 OWED" },
                { label: "NET CASH SPENT", value: "$0.00 OUTLAY", accent: true },
                { label: "AIRLINE MILES KEPT", value: "100% RETAINED" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4210}>
            <SafeKicker label="THE PERFECT ARBITRAGE · ZERO INTEREST, ZERO OUTLAY, COMPLETELY LEGAL" tone="ink" />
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
              <HeroMetricCard tag="01 · CARD SWIPE" sub="Standard online purchase" accent="light" width={510} startFrame={-12}>
                $250.00
              </HeroMetricCard>
              <HeroMetricCard tag="02 · NET OUTLAY" sub="Cleared by bank deposit" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  $0.00
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="03 · LEGAL STATUS" sub="Followed printed rules" accent="light" width={510} startFrame={-12}>
                100% LEGAL
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/boarding_pass_cutout.png"
              tag="REWARDS STAYED INTACT"
              caption="Card issuers credited points on every Mint checkout — turning $0 net spending into free flights."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/card_cutout.png"
              tag="ZERO INTEREST CHARGED"
              caption="Depositing sealed rolls at the branch paid off the card balance well before the monthly due date."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep42/dollar_coin_cutout.png"
              items={[
                { label: "NET OUTLAY", value: "$0.00 CASH SPENT", accent: true },
                { label: "REWARD RATE (2% CARD)", value: "+$20 PER $1,000" },
                { label: "CRIMINAL STATUTE BROKEN", value: "NONE" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_arbitrage_scale (1276..1709) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep42/broll/broll_05_stacked_cartons.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="REPEAT THE LOOP · COMMUTERS STACKING FREE UPGRADES & FLIGHTS"
            badgeText="HEAVY METAL MAIL"
            badgeSub="Travel forums traded checkout tips while postal carriers hauled heavy cartons upstairs."
            brightness={1.06}
          >
            <BrollFloatingStatChartNBE
              title="ONE $1,000 CYCLE (4 BOXES)"
              unitLabel="17.86 LBS"
              bars={[
                { label: "Coins Ordered & Deposited", value: 1000, displayValue: "$1,000" },
                { label: "Net Cash Outlay", value: 10, displayValue: "$0" },
                { label: "2% Miles / Cash Back", value: 240, displayValue: "+$20", isRed: true },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={130}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4211}>
            <SafeKicker label="THE REPEAT CHECKOUT RECEIPT · USMINT.GOV DIRECT SHIP" tone="red" />
            <ThermalReceipt
              header="USMINT.GOV DIRECT SHIP"
              subHeader="4-BOX ORDER · 1,000 BRASS $1 COINS · 17.86 LBS"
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
                { label: "4 × $250 PRES. $1 COIN BOXES", price: "$1,000.00", sublabel: "40 sealed rolls · 17.86 lbs brass" },
                { label: "STANDARD PARCEL SHIPPING", price: "$0.00", sublabel: "Absorbed by U.S. Mint at launch" },
                { label: "BANK TELLER DEPOSIT (PAR)", price: "-$1,000.00", sublabel: "Paid card balance in full" },
                { label: "2% AIRLINE REWARDS KEPT", price: "+$20.00", sublabel: "1,000–2,000 miles · $0 real spend" },
              ]}
              footer="ALL SALES FINAL · REPEAT NEXT CYCLE"
            />
            <div
              style={{
                position: "absolute",
                left: 794,
                right: 88,
                top: 184,
                backgroundColor: NBE_COLORS.ink,
                border: `3.5px solid ${NBE_COLORS.ink}`,
                borderTop: `10px solid ${NBE_COLORS.red}`,
                padding: "30px 36px",
                color: "#FAFAF7",
                boxShadow: "12px 12px 0px rgba(17,17,17,0.14)",
                minHeight: 454,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  TRAVEL FORUMS VS. APARTMENT STAIRS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 72, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 14 }}>
                  FREE FLIGHTS →{" "}
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                    17.86 LB STACKS
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.34, marginTop: 18 }}>
                  Frequent flyers traded checkout tips on travel forums for cross-country upgrades and international tickets, while postal carriers complained about lugging dense metal cartons upstairs.
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderTop: "2px dashed rgba(250,250,247,0.24)",
                  paddingTop: 16,
                  gap: 16,
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    ZERO REAL PRODUCT CONSUMED
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: "#FAFAF7", marginTop: 2 }}>
                    Ordinary commuters manufactured miles straight off a government website.
                  </div>
                </div>
                <Img
                  src={staticFile("media/nbe/boarding_pass_cutout.png")}
                  style={{ width: 96, height: 82, objectFit: "contain", flexShrink: 0 }}
                />
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep42/coin_box_cutout.png"
              items={[
                { label: "4-BOX ORDER WEIGHT", value: "17.86 LBS BRASS" },
                { label: "BUYER POSTAGE COST", value: "$0.00 STANDARD", accent: true },
                { label: "REWARDS STACKED", value: "UPGRADES & INT'L FLIGHTS" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4212}>
            <SafeKicker label="THE WEIGHT OF FREE MILES · HAULING METAL FOR POINTS" tone="red" />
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
                label="WEIGHT PER $1,000 CYCLE"
                fromValue="4.5 LBS"
                toValue="17.86 LB"
                flipFrame={6}
                flipDuration={10}
                tone="red"
                width={520}
                fontSize={84}
              />
              <div
                style={{
                  flex: 1,
                  backgroundColor: "#181B22",
                  border: "3px solid rgba(250,250,247,0.28)",
                  borderLeft: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  color: "#FAFAF7",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  SCALE WITHOUT SPENDING A DIME
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
                  REPEAT THE CYCLE → STACK INTERNATIONAL TICKETS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32 }}>
                  Every $1,000 rotation weighed 17.86 pounds of manganese-brass — delivered free to apartment doors and carried straight to local bank tellers.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/boarding_pass_cutout.png"
              tag="FREQUENT FLYER PLAYBOOK"
              caption="Travel forums mapped order limits, delivery windows, and cooperative neighborhood branches."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep42/coin_box_cutout.png"
              tag="FRUSTRATED CARRIERS"
              caption="Four boxes weighed nearly 18 pounds — turning daily mail routes into heavy metal deliveries."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/card_cutout.png"
              items={[
                { label: "SINGLE BOX", value: "4.464 LBS ($250)" },
                { label: "4-BOX $1K ORDER", value: "17.86 LBS BRASS", accent: true },
                { label: "REWARD OUTPUT", value: "1K–2K MILES / CYCLE" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4213}>
            <SafeKicker label="MULTIPLYING THE LOOP · FOUR BOXES PER $1,000 ROTATION" tone="red" />
            <CutoutStage
              mode="stack-multiply"
              cutoutSrc="media/ep42/coin_box_cutout.png"
              stackCount={4}
              multiplierBadge="4× $250"
              x={88}
              y={136}
              width={1744}
              height={590}
              cutoutWidth={360}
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
                Stack four boxes a week and ordinary commuters booked free cross-country flights without buying a thing.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                +$20 PER $1,000 LOOP
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/boarding_pass_cutout.png"
              items={[
                { label: "4 BOXES = 1,000 COINS", value: "$1,000 FACE VALUE" },
                { label: "2% CARD REWARDS", value: "+$20 PER ROTATION", accent: true },
                { label: "PRODUCTS BOUGHT", value: "ZERO" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_chapter_bridge (1709..2157) ==================== */}
      <Sequence from={B5.startFrame + S5[0].startFrame} durationInFrames={S5[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_02_one_dollar_bills.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="NO HACKS · NO FORGED RECEIPTS · PRINTED ON A FEDERAL STOREFRONT"
          badgeText="WHO PAID THE TAB?"
          badgeSub="Buyers simply followed official rules — so why did Washington subsidize an open cash loop?"
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B5.startFrame + S5[1].startFrame} durationInFrames={S5[1].durationFrames}>
        <DeskCameraCanvas
          worldWidth={1920}
          worldHeight={1080}
          keyframes={[
            { frame: 0, fx: 944, fy: 536, zoom: 1.02 },
            { frame: 52, fx: 976, fy: 544, zoom: 1.045 },
            { frame: S5[1].durationFrames - 1, fx: 960, fy: 540, zoom: 1.015 },
          ]}
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              right: 88,
              top: 112,
              bottom: 92,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                borderLeft: `10px solid ${NBE_COLORS.red}`,
                padding: "16px 26px",
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  FORENSIC CASE FILE · WHY THE FEDERAL STOREFRONT KEPT THE LOOP OPEN
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: "#FFFFFF", marginTop: 4 }}>
                  NOBODY HACKED A DATABASE — BUYERS FOLLOWED PRINTED RULES
                </div>
              </div>
              <Img src={staticFile("media/nbe/office_stamp_cutout.png")} style={{ width: 78, height: 68, objectFit: "contain" }} />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 28 }}>
              <div style={{ backgroundColor: "#FFFFFF", border: `3px solid ${NBE_COLORS.ink}`, padding: "26px 28px", boxShadow: "8px 8px 0px rgba(17,17,17,0.12)" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted }}>EXHIBIT A · ZERO FRAUD</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 8, lineHeight: 0.98 }}>NO HACKS</div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 12, lineHeight: 1.3 }}>
                  Zero forged receipts or stolen cards — every order passed standard usmint.gov checkout.
                </div>
              </div>
              <div style={{ backgroundColor: "#FFFFFF", border: `3px solid ${NBE_COLORS.ink}`, padding: "26px 28px", boxShadow: "8px 8px 0px rgba(17,17,17,0.12)" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted }}>EXHIBIT B · THE MYSTERY</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, color: NBE_COLORS.red, marginTop: 8, lineHeight: 0.98 }}>3+ YEARS OPEN</div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 12, lineHeight: 1.3 }}>
                  From June 2008 to July 2011, the federal government kept funding free shipping on credit cards.
                </div>
              </div>
              <div style={{ backgroundColor: NBE_COLORS.ink, border: `3px solid ${NBE_COLORS.red}`, padding: "26px 28px", boxShadow: "8px 8px 0px rgba(215,38,30,0.18)" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>EXHIBIT C · THE BILL</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, color: "#FFFFFF", marginTop: 8, lineHeight: 0.98 }}>WHO PAID?</div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", marginTop: 12, lineHeight: 1.3 }}>
                  Follow the legislation, the Mint ledger, and Treasury&apos;s hidden card-fee bucket.
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                backgroundColor: "rgba(253,253,251,0.96)",
                border: `3px solid ${NBE_COLORS.ink}`,
                borderTop: `6px solid ${NBE_COLORS.red}`,
                padding: "16px 26px",
              }}
            >
              <Img src={staticFile("media/nbe/gavel_cutout.png")} style={{ width: 92, height: 72, objectFit: "contain", flexShrink: 0 }} />
              <div style={{ display: "flex", flex: 1, justifyContent: "space-between", gap: 18 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted }}>NEXT: CHAPTER 02</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 36, fontWeight: 700, color: NBE_COLORS.ink }}>CONGRESS&apos;S $5.5B PITCH</div>
                </div>
                <div style={{ flex: 1, borderLeft: "2px dashed rgba(17,17,17,0.22)", paddingLeft: 18 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted }}>MISSING CLAUSE</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 36, fontWeight: 700, color: NBE_COLORS.red }}>KEPT THE $1 PAPER BILL</div>
                </div>
                <div style={{ flex: 1, borderLeft: "2px dashed rgba(17,17,17,0.22)", paddingLeft: 18 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted }}>RESULT</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 36, fontWeight: 700, color: NBE_COLORS.ink }}>OPEN CASH ARBITRAGE</div>
                </div>
              </div>
            </div>
          </div>
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B5.startFrame + S5[2].startFrame} durationInFrames={S5[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4214}>
            <SafeKicker label="TWO SIDES OF THE SAME SWIPE · WHO WON VS. WHO GOT STUCK WITH THE TAB" tone="red" />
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
                    SIDE A · CARDHOLDER LEDGER
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    $0 SPENT + FREE FLIGHTS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 14 }}>
                    Exact face-value coins entered checking, cleared the monthly card bill, and left thousands of airline miles behind.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(250,250,247,0.24)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>PRIVATE REWARDS HARVEST</span>
                  <Img src={staticFile("media/nbe/boarding_pass_cutout.png")} style={{ width: 84, height: 66, objectFit: "contain" }} />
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
                    SIDE B · PUBLIC LEDGER
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      SWIPE + SHIP + MINT TAB
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 14 }}>
                    Someone still funded Visa/Mastercard interchange fees, cross-country parcel postage, and brass coin stamping.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>TAXPAYER &amp; BANK SUBSIDY</span>
                  <Img src={staticFile("media/nbe/mint_scale_cutout.png")} style={{ width: 84, height: 66, objectFit: "contain" }} />
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_wheel_cutout.png"
              items={[
                { label: "STEP 1 (CH02)", value: "THE $5.5B CONGRESS PITCH" },
                { label: "STEP 2 (CH03)", value: "THE 4-STEP MILEAGE LOOP", accent: true },
                { label: "STEP 3 (CH04)", value: "SPLIT-BUDGET BLIND SPOT" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[3].startFrame} durationInFrames={S5[3].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4215}>
              <SafeKicker label="THE CORE QUESTION · WHY DID WASHINGTON SUBSIDIZE AN OPEN CASH LOOP?" tone="ink" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 202,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "stretch",
                  gap: 36,
                }}
              >
                <HeroMetricCard tag="01 · THE RULES" sub="Printed right on usmint.gov" accent="light" width={510} startFrame={-12}>
                  LEGAL LOOP
                </HeroMetricCard>
                <HeroMetricCard tag="02 · THE ORIGIN" sub="Signed in December 2005" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    P.L. 109-145
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="03 · THE TAB" sub="Hidden on another ledger" accent="light" width={510} startFrame={-12}>
                  TAXPAYERS
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/gavel_cutout.png"
                tag="START AT THE CAPITOL — DECEMBER 2005"
                caption="The loophole began with a reasonable spreadsheet idea inside Congress — and one crucial clause lawmakers left out."
                left={88}
                bottom={242}
                width={1744}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep42/dollar_coin_cutout.png"
                items={[
                  { label: "DIRECT SHIP WINDOW", value: "2008 – JULY 2011" },
                  { label: "WHO GOT STUCK", value: "TREASURY + BANKS", accent: true },
                  { label: "UP NEXT", value: "CH02 · THE $5.5B PITCH" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
