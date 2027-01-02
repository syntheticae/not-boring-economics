import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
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
  getEp41Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH01 = getEp41Chapter("ch01"); // 2392f (79.7s)
const B1 = getBeat(CH01, "b01_filing_line_slam"); // 0..601 (601f)
const B2 = getBeat(CH01, "b02_guest_checkout_scene"); // 601..995 (394f)
const B3 = getBeat(CH01, "b03_host_empty_hand"); // 995..1421 (426f)
const B4 = getBeat(CH01, "b04_cash_pool_scale"); // 1421..1921 (500f)
const B5 = getBeat(CH01, "b05_chapter_bridge"); // 1921..2392 (471f)

/** Reserves a lead B-roll sub-shot (<= 135f) and partitions the remainder via sliceSubShots (<= 135f). */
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

/** Beat 1 opens on Form10KLineAuditSlam (117f), then daylight B-roll (135f), then 3x <=117f sub-shots. */
function sliceCh01Beat1(beat: BeatSpec): SubBeatSpec[] {
  const openFrames = 117;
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

const S1 = sliceCh01Beat1(B1); // [117, 135, 117, 116, 116] = 601f
const S2 = sliceWithLead(B2, 135); // [135, 130, 129] = 394f
const S3 = sliceWithLead(B3, 135); // [135, 97, 97, 97] = 426f
const S4 = sliceWithLead(B4, 135); // [135, 122, 122, 121] = 500f
const S5 = sliceWithLead(B5, 135); // [135, 112, 112, 112] = 471f

/**
 * Disjoint single-mount fullbleed daylight B-roll clips for Ep41Ch01 (5 clips x 135f = 675f, 28.22% of 2392f):
 * S1[1](135f, 01) + S2[0](135f, 02) + S3[0](135f, 03) + S4[0](135f, 04) + S5[0](135f, 05) = 675f.
 */
export const brollDurationFrames = 675;

export const Ep41Ch01: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.19, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[4].startFrame + 8, src: "audio/sfx/metal_clank.wav", volume: 0.17, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 8, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + S5[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B5.startFrame + S5[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B5.startFrame - 12, endFrame: B5.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_filing_line_slam (0..601) ==================== */}
      {/* Opening Archetype: Form10KLineAuditSlam */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4101}>
            <SafeKicker label="AIRBNB INC. (ABNB) · SEC FORM 10-Q (JUN 30, 2026) · CURRENT ASSETS AUDIT" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="FORM 10-Q · CONDENSED CONSOLIDATED BALANCE SHEET · AS OF JUNE 30, 2026"
              filingMeta="SEC EDGAR 0001559720-26-000027 · CURRENT ASSETS (IN MILLIONS)"
              excerptLines={[
                {
                  text: "Funds receivable and amounts held on behalf of customers: $12,224 million ($12.22 billion) as of June 30, 2026 — matched 1:1 against Funds payable on the liability side.",
                  highlightPhrase: "Funds receivable and amounts held on behalf of customers: $12,224 million",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "That $12.22 billion line is NOT Airbnb's revenue — it is prepaid guest travel cash parked inside segregated accounts until host payouts release after check-in.",
                  highlightPhrase: "NOT Airbnb's revenue — it is prepaid guest travel cash",
                  highlightColor: "red",
                  highlightFrame: 14,
                },
              ]}
              marginNote="Peak summer float: $12,224M!"
              x={116}
              y={178}
              width={1688}
              rotationDeg={-0.6}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep41/key_lockbox_cutout.png"
              items={[
                { label: "Q2 2026 PEAK LINE ITEM", value: "$12,224M ($12.22B)", accent: true },
                { label: "ACCOUNTING STATUS", value: "CUSTOMER FUNDS · NOT REV" },
                { label: "LIABILITY MATCH", value: "1:1 FUNDS PAYABLE" },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep41/broll/01_white_villa_daylight.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="PREPAID VACATION CASH · AIRBNB Q2 2026 FORM 10-Q"
          badgeText="$12.22B HELD CASH"
          badgeSub="Your host can't touch your payment until check-in — Airbnb holds it first."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep41/key_lockbox_cutout.png"
            label="$12.22B LOCKED FLOAT"
            sublabel="Held before hosts get paid!"
            position="top-right"
            stickerSize={192}
            startFrame={6}
            durationFrames={120}
            seed={4102}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4103}>
              <SafeKicker label="BALANCE SHEET REALITY · THREE LINES THAT EXPLAIN THE VAULT" tone="red" />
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
                <HeroMetricCard tag="01 · CURRENT ASSET" sub="Jun 30, 2026 10-Q peak" accent="red" width={510} startFrame={-12}>
                  $12.22B
                </HeroMetricCard>
                <HeroMetricCard tag="02 · MATCHED LIABILITY" sub="1:1 owed to hosts & guests" accent="light" width={510} startFrame={-12}>
                  $12.22B
                </HeroMetricCard>
                <HeroMetricCard tag="03 · REVENUE BOOKED" sub="Earned only at check-in!" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    $0 YET
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/property_deed_cutout.png"
                tag="HALFWAY DOWN CURRENT ASSETS"
                caption="Buried right beside corporate cash sits $12,224M of guest deposits waiting for summer check-in dates."
                left={88}
                bottom={238}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep41/booking_calendar_cutout.png"
                tag="SEASONAL PEAK (NOT YEAR-ROUND)"
                caption="Customer funds surge ahead of summer travel ($12.22B Q2 26) and trough after winter check-ins ($6.96B YE25)."
                right={88}
                bottom={238}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/vault_wheel_cutout.png"
                items={[
                  { label: "Q2 26 FUNDS HELD", value: "$12,224M PEAK", accent: true },
                  { label: "YE25 WINTER FLOOR", value: "$6,959M TROUGH" },
                  { label: "SOURCE FILING", value: "ABNB Q2 2026 10-Q" },
                ]}
                bottom={88}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4104}>
            <SafeKicker label="Q2 2026 CURRENT ASSETS COMPARISON · CUSTOMER FLOAT TOPS CORP CASH" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <EditorialBarChart
                title="CUSTOMER *FUNDS HELD* SURPASSED *CORPORATE CASH* AT SUMMER PEAK"
                subtitle="Airbnb Inc. (ABNB) Condensed Consolidated Balance Sheet as of June 30, 2026 (SEC Form 10-Q)"
                rows={[
                  {
                    label: "Funds Receivable & Held for Customers",
                    value: 12.224,
                    displayValue: "$12.22B",
                    isRed: true,
                    note: "42.5% of Airbnb's $28.75B total assets",
                  },
                  {
                    label: "Corporate Cash & Short-Term Investments",
                    value: 12.069,
                    displayValue: "$12.07B",
                    note: "Airbnb's own unrestricted corporate war chest",
                  },
                  {
                    label: "Unearned Booking Fees (Current Liability)",
                    value: 2.831,
                    displayValue: "$2.83B",
                    note: "Prepaid Airbnb service fees awaiting check-in",
                  },
                ]}
                maxValue={14}
                surface="cream"
                framed={false}
                width={1744}
                height={560}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={4104}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "CUSTOMER FUNDS HELD", value: "$12.22B (42.5% ASSETS)", accent: true },
                { label: "CORPORATE CASH + STI", value: "$12.07B OWN WAR CHEST" },
                { label: "COMBINED LIQUID POOL", value: "$24.29B TOTAL POOL" },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4105}>
            <SafeKicker label="THE ACCOUNTING DISTINCTION · OTHER PEOPLE'S TRAVEL CASH" tone="ink" />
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
                label="BALANCE SHEET LABEL"
                fromValue="REVENUE?"
                toValue="$12.22B"
                flipFrame={6}
                flipDuration={10}
                tone="ink"
                width={520}
                fontSize={86}
              />
              <div
                style={{
                  flex: 1,
                  backgroundColor: NBE_COLORS.ink,
                  border: "3.5px solid #FFFFFF",
                  padding: "28px 34px",
                  color: "#FAFAF7",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "12px 12px 0px rgba(17,17,17,0.28)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  WHY THIS LINE ITEM MATTERS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
                  OTHER PEOPLE&apos;S CASH — PARKED IN AIRBNB&apos;S ACCOUNTS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.3 }}>
                  Guests already paid for summer trips. Hosts haven&apos;t been paid yet. Airbnb sits in the middle holding every dollar.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep41/key_lockbox_cutout.png"
              tag="LOCKED UNTIL CHECK-IN"
              caption="Airbnb legally records $12,224M as customer funds payable — not earned service revenue."
              left={88}
              bottom={236}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="FOLLOW ONE BEACH BOOKING"
              caption="Watch how a single March checkout turns into months of held cash before a July stay."
              right={88}
              bottom={236}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/office_stamp_cutout.png"
              items={[
                { label: "Q2 26 CUSTOMER FLOAT", value: "$12.22B HELD", accent: true },
                { label: "OWNERSHIP", value: "HOSTS & GUESTS (NOT REV)" },
                { label: "NEXT AUDIT", value: "MARCH → JULY CHECKOUT" },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_guest_checkout_scene (601..995) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep41/broll/02_courtyard_villa_pool.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="GUEST CHECKOUT · MARCH BOOKING FOR A JULY BEACH HOUSE"
            badgeText="CHARGED TODAY · MAR"
            badgeSub="You tap confirm in March — the full charge leaves your account immediately."
            brightness={1.06}
          >
            <BrollRedMarkerSpotNBE
              kind="bracket"
              x={1110}
              y={170}
              width={710}
              height={224}
              label="CARD DEBITED IN MARCH · STAY IS IN JULY"
              color={NBE_COLORS.red}
              startFrame={8}
              durationFrames={120}
              seed={4106}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4107}>
            <SafeKicker label="THE CHECKOUT RECEIPT · MARCH PAYMENT VS. JULY HOST PAYOUT" tone="red" />
            <ThermalReceipt
              header="VACATION RENTAL CHECKOUT"
              subHeader="BOOKED MAR 14 · CHECK-IN JUL 18 · ILLUSTRATIVE STAY"
              x={108}
              y={176}
              width={628}
              rotationDeg={-1.6}
              scale={0.96}
              printStartFrame={-18}
              framesPerLine={4}
              circleIndex={3}
              circleStartFrame={8}
              items={[
                { label: "7 NIGHTS · BEACH HOUSE", price: "$2,100.00", sublabel: "Reserved 4 months ahead (Jul 18–25)" },
                { label: "CLEANING & SERVICE FEES", price: "$420.00", sublabel: "Booked into unearned fees upfront" },
                { label: "CHARGED TO GUEST (MAR)", price: "$2,520.00", sublabel: "Debited from your card immediately" },
                { label: "HOST PAYOUT TODAY (MAR)", price: "$0.00", sublabel: "Releases Jul 19 (Check-In + 24h)" },
              ]}
              footer="RESERVATION CONFIRMED · FUNDS HELD IN ESCROW"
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
                  GUEST ASSUMPTION VS. PAYMENT REALITY
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 14 }}>
                  PAID MAR →{" "}
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                    $0 TO HOST
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.34, marginTop: 18 }}>
                  Your trip sits on your calendar and the full charge leaves your bank right away — so you naturally assume your cash went straight to the homeowner.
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
                    WHERE THE MONEY ACTUALLY PARKS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: "#FAFAF7", marginTop: 2 }}>
                    Airbnb holds 100% until ~24 hours after July check-in.
                  </div>
                </div>
                <Img
                  src={staticFile("media/nbe/beach_house_cutout.png")}
                  style={{ width: 92, height: 84, objectFit: "contain", flexShrink: 0 }}
                />
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/contactless_terminal_cutout.png"
              items={[
                { label: "GUEST DEBIT DATE", value: "MARCH (BOOKING DAY)" },
                { label: "HOST RECEIVES IN MAR", value: "$0.00 PENDING", accent: true },
                { label: "HOST PAYOUT TRIGGER", value: "JULY CHECK-IN + ~24H" },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4108}>
            <SafeKicker label="THE PAYMENT DETOUR · WHERE YOUR MARCH CHARGE ACTUALLY SITS" tone="red" />
            <MarkerFlowDiagram
              title="YOUR CASH STOPS AT *AIRBNB'S VAULT* LONG BEFORE *HOST CHECK-IN*"
              subtitle="Why paying in full at checkout creates a multi-month holding window before the homeowner sees a dollar"
              layout="horizontal"
              surface="ink"
              x={88}
              y={174}
              width={1744}
              height={540}
              startFrame={-12}
              seed={4108}
              nodes={[
                { id: "guest", label: "01 · MARCH TAP", sub: "Card charged 100%" },
                { id: "vault", label: "02 · AIRBNB VAULT", sub: "Funds Held 1:1", isRed: true },
                { id: "wait", label: "03 · MONTHS PASS", sub: "Trip awaits summer" },
                { id: "host", label: "04 · JUL + 24 HRS", sub: "Host finally paid" },
              ]}
              edges={[
                { from: "guest", to: "vault", label: "Instant Debit", isRed: true },
                { from: "vault", to: "wait", label: "Held in Escrow", isRed: true },
                { from: "wait", to: "host", label: "Post Check-In" },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep41/booking_calendar_cutout.png"
              items={[
                { label: "GUEST VIEW", value: "PAID & CONFIRMED IN MAR" },
                { label: "AIRBNB VAULT", value: "HOLDS 100% OF CASH", accent: true },
                { label: "HOST VIEW", value: "$0 UNTIL JUL CHECK-IN + 24H" },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_host_empty_hand (995..1421) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep41/broll/03_coastal_cliff_villas.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="THE HOST'S SIDE OF THE SCREEN · CONFIRMED BOOKING, EMPTY BALANCE"
            badgeText="CHECK-IN + 24 HRS"
            badgeSub="Under Airbnb's payout schedule, hosts wait until ~24 hours after arrival."
            brightness={1.06}
          >
            <BrollFloatingStatChartNBE
              title="PAYMENT RELEASE TIMING"
              unitLabel="AIRBNB HELP"
              bars={[
                { label: "Guest Card Charged", value: 100, displayValue: "DAY 0 (BOOK)" },
                { label: "Host Payout Released", value: 100, displayValue: "STAY + 24H", isRed: true },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={130}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4109}>
            <SafeKicker label="THE ESCROW LOCKBOX · WHY THE HOST WAITS UNTIL YOU TURN THE KEY" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep41/key_lockbox_cutout.png"
              x={720}
              y={204}
              cutoutWidth={440}
              rotationDeg={-2.5}
              startFrame={-10}
              callouts={[
                {
                  fromX: 548,
                  fromY: 356,
                  toX: 740,
                  toY: 382,
                  label: "HOST SCREEN: CONFIRMED BOOKING",
                  noteX: 96,
                  noteY: 224,
                  curveOffset: -24,
                  startFrame: -16,
                },
                {
                  fromX: 1270,
                  fromY: 306,
                  toX: 1126,
                  toY: 360,
                  label: "BANK DEPOSIT IN MARCH: $0.00",
                  noteX: 1292,
                  noteY: 222,
                  curveOffset: 24,
                  startFrame: -12,
                },
                {
                  fromX: 1260,
                  fromY: 528,
                  toX: 1112,
                  toY: 492,
                  label: "UNLOCKS: CHECK-IN + ~24 HOURS",
                  noteX: 1292,
                  noteY: 492,
                  curveOffset: -24,
                  startFrame: -8,
                },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 238,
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
                Months can pass between your card swipe and the homeowner&apos;s bank deposit.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                AIRBNB PAYOUT RULE
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/house_key_cutout.png"
              items={[
                { label: "RESERVATION STATUS", value: "CONFIRMED ON DAY 0" },
                { label: "HOST BANK DEPOSIT", value: "$0 UNTIL ARRIVAL", accent: true },
                { label: "PAYOUT RELEASE", value: "~24 HRS POST CHECK-IN" },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4110}>
            <SafeKicker label="TWO SIDES OF ONE SCREEN · SAME BOOKING, OPPOSITE CASH REALITIES" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 194,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "3.5px solid rgba(250,250,247,0.34)",
                  borderTop: "10px solid rgba(250,250,247,0.72)",
                  padding: "28px 32px",
                  color: "#FAFAF7",
                  minHeight: 364,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.76)", letterSpacing: 1.5 }}>
                    GUEST SCREEN · BOOKING DAY (MARCH)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.94, marginTop: 12 }}>
                    100% PAID
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32, marginTop: 14 }}>
                    Card charged right away. Trip locked onto your summer calendar. Cash leaves your bank account on day zero.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(250,250,247,0.22)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.78)" }}>
                  STATUS: CARD DEBITED · TRIP CONFIRMED
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 32px",
                  color: "#FAFAF7",
                  minHeight: 364,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    HOST SCREEN · SAME DAY (MARCH)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.94, marginTop: 12 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      $0.00 BANKED
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.32, marginTop: 14 }}>
                    Homeowner sees a confirmed reservation — and an empty deposit line until roughly 24 hours after you walk through the door.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(255,98,91,0.36)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  STATUS: PENDING PAYOUT · CHECK-IN + 24 HRS
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/exec_card_cutout.png"
              tag="UPFRONT COLLECTION"
              caption="Airbnb collects guest payments immediately upon confirmation via card, bank, or digital wallet."
              left={88}
              bottom={236}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/house_key_cutout.png"
              tag="DELAYED HOST RELEASE"
              caption="Payouts wait until roughly one business day (24 hours) after the guest's scheduled check-in."
              right={88}
              bottom={236}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep41/key_lockbox_cutout.png"
              items={[
                { label: "GUEST OUTFLOW", value: "DAY 0 (AT BOOKING)" },
                { label: "HOST INFLOW", value: "CHECK-IN + ~24 HOURS", accent: true },
                { label: "IN-BETWEEN HOLDER", value: "AIRBNB PAYMENTS VAULT" },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4111}>
            <SafeKicker label="OFFICIAL PAYOUT SCHEDULE · AIRBNB HELP & FORM 10-K ITEM 1" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="AIRBNB PAYOUT POLICY · HELP CENTER ARTICLE #92 & FY25 FORM 10-K"
              filingMeta="HOST SETTLEMENT SCHEDULE · STANDARD CHECK-IN RELEASE"
              excerptLines={[
                {
                  text: "Airbnb collects payment from guests when a reservation is confirmed, holding those funds on behalf of customers prior to the scheduled stay.",
                  highlightPhrase: "collects payment from guests when a reservation is confirmed",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "Host payouts are typically released approximately 24 hours (one business day) after the guest's scheduled check-in time — creating a multi-week or multi-month holding gap.",
                  highlightPhrase: "approximately 24 hours (one business day) after the guest's scheduled check-in",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
              ]}
              marginNote="Every early booking feeds the vault!"
              x={116}
              y={178}
              width={1688}
              rotationDeg={-0.6}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/rubber_stamp_cutout.png"
              items={[
                { label: "SOURCE RECORD", value: "ABNB 10-K + HELP #92" },
                { label: "RELEASE TRIGGER", value: "CHECK-IN + ~24 HOURS", accent: true },
                { label: "AGGREGATE EFFECT", value: "BILLIONS HELD IN SPRING" },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_cash_pool_scale (1421..1921) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep41/broll/04_resort_pool_umbrellas.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="GLOBAL SCALE · 9M+ LISTINGS ACROSS 220+ COUNTRIES"
            badgeText="$15.06B ADVANCE CASH"
            badgeSub="Fold in $2.83B unearned fees and pre-check-in customer cash hits $15.06B."
            brightness={1.06}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/beach_house_cutout.png"
              label="9M+ ACTIVE LISTINGS"
              sublabel="5.5M+ hosts · 0 owned hotels!"
              position="top-right"
              stickerSize={192}
              startFrame={6}
              durationFrames={120}
              seed={4112}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4113}>
            <SafeKicker label="THE SUMMER RESERVOIR · COMBINED ADVANCE CUSTOMER CASH (Q2 2026)" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 206,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 32,
              }}
            >
              <SplitFlapCounterNBE
                label="PRE-CHECK-IN CASH POOL"
                fromValue="$12.22B"
                toValue="$15.06B"
                flipFrame={6}
                flipDuration={10}
                tone="paper"
                width={500}
                fontSize={86}
              />
              <SplitFlapCounterNBE
                label="OWNED HOTEL TOWERS"
                fromValue="9M+ HOMES"
                toValue="0 OWNED"
                flipFrame={12}
                flipDuration={10}
                tone="red"
                width={460}
                fontSize={74}
              />
              <div
                style={{
                  flex: 1,
                  backgroundColor: "#181B22",
                  border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "24px 28px",
                  color: "#FAFAF7",
                  minHeight: 208,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                  Q2 2026 PRE-CHECK-IN MATH (10-Q)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.04 }}>
                  $12.22B FUNDS HELD + $2.83B UNEARNED FEES
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.3 }}>
                  Stacked across 9M+ listings &amp; 5.5M+ hosts without owning a single hotel tower or resort chain.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/deposit_stack_cutout.png"
              tag="$12.22B HOST & GUEST ESCROW"
              caption="Segregated customer funds waiting for summer check-ins across 220+ countries."
              left={88}
              bottom={236}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="+$2.83B UNEARNED SERVICE FEES"
              caption="Airbnb's own upfront booking fees collected ahead of check-in — bringing advance cash to $15.06B."
              right={88}
              bottom={236}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_wheel_cutout.png"
              items={[
                { label: "CUSTOMER FUNDS HELD", value: "$12.22B (Q2 26)" },
                { label: "UNEARNED BOOKING FEES", value: "+$2.83B (Q2 26)" },
                { label: "TOTAL PRE-CHECK-IN CASH", value: "$15.06B PEAK", accent: true },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4114}>
            <SafeKicker label="INSIDE THE $15.06B RESERVOIR · TWO ADVANCE CASH BUCKETS (Q2 2026)" tone="red" />
            <MarkerSplitBar
              title="Q2 2026 ADVANCE CASH: *81.2%* CUSTOMER FUNDS + *18.8%* UNEARNED FEES"
              subtitle="Airbnb Inc. (ABNB) Q2 2026 Form 10-Q (Jun 30, 2026): $12,224M Funds Held + $2,831M Unearned Fees = $15,055M ($15.06B)"
              x={88}
              y={170}
              width={1744}
              height={320}
              surface="cream"
              startFrame={-12}
              seed={4114}
              segments={[
                { label: "Customer Funds Held ($12.22B)", value: 12.224, displayValue: "$12.22B (81.2%)", isRed: true },
                { label: "Unearned Fees ($2.83B)", value: 2.831, displayValue: "$2.83B (18.8%)" },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 242,
                backgroundColor: NBE_COLORS.ink,
                border: `3.5px solid ${NBE_COLORS.red}`,
                borderTop: `8px solid ${NBE_COLORS.red}`,
                padding: "20px 28px",
                color: "#FAFAF7",
                boxShadow: "0 16px 34px rgba(17,17,17,0.22)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                  GLOBAL MARKETPLACE SCALE · AIRBNB NEWSROOM &amp; FY25 10-K
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>
                  9M+ LISTINGS · 5.5M+ HOSTS · 220+ COUNTRIES
                </div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.92)", lineHeight: 1.32 }}>
                Millions of small early bookings aggregate into a $15.06 billion summer cash reservoir — without owning a hotel tower or a resort chain.
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/beach_house_cutout.png"
              items={[
                { label: "ACTIVE LISTINGS", value: "9M+ GLOBALLY" },
                { label: "FY25 GROSS BOOKINGS", value: "$91.27B GBV" },
                { label: "Q2 26 ADVANCE CASH", value: "$15.06B PEAK", accent: true },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4115}>
            <SafeKicker label="ZERO REAL ESTATE · MASSIVE PRE-CHECK-IN LIQUIDITY" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 198,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard tag="01 · SUPPLY FOOTPRINT" sub="5.5M+ hosts · 220+ countries" accent="light" width={510} startFrame={-12}>
                9M+ HOMES
              </HeroMetricCard>
              <HeroMetricCard tag="02 · Q2 26 ADVANCE CASH" sub="$12.22B float + $2.83B fees" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  $15.06B
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="03 · OWNED HOTELS" sub="Zero towers or resort chains" accent="light" width={510} startFrame={-12}>
                0 TOWERS
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/property_deed_cutout.png"
              tag="HOSTS OWN THE REAL ESTATE"
              caption="Homeowners carry the mortgages, taxes, and repairs across 9M+ global listings."
              left={88}
              bottom={238}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/vault_wheel_cutout.png"
              tag="AIRBNB HOLDS THE ADVANCE CASH"
              caption="Every spring booking surge funnels billions into Airbnb's accounts ahead of summer check-ins."
              right={88}
              bottom={238}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "Q2 26 FUNDS HELD", value: "$12.22B CUSTOMER FLOAT", accent: true },
                { label: "Q2 26 UNEARNED FEES", value: "$2.83B PREPAID FEES" },
                { label: "OWNED HOTEL CHAINS", value: "ZERO" },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_chapter_bridge (1921..2392) ==================== */}
      <Sequence from={B5.startFrame + S5[0].startFrame} durationInFrames={S5[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep41/broll/05_aerial_beach_peninsula.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="THE HIDDEN HALF OF AIRBNB · MORE THAN A LISTING APP"
          badgeText="TWO-ENGINE MACHINE"
          badgeSub="Calling Airbnb a simple booking app misses the $12.22B timing machine."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={1160}
            y={180}
            width={640}
            height={224}
            label="LEVERAGE HIDES IN PAYMENT TIMING"
            color={NBE_COLORS.red}
            startFrame={8}
            durationFrames={120}
            seed={4116}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[1].startFrame} durationInFrames={S5[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4117}>
            <SafeKicker label="TWO COMPOUNDING ENGINES · WHAT TRAVELERS MISS AT CHECKOUT" tone="red" />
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
                  boxShadow: "10px 10px 0px rgba(17,17,17,0.12)",
                  minHeight: 374,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                    ENGINE 01 · WHAT EVERYONE SEES
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>
                    13.4% LISTING CUT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 14 }}>
                    Travelers see the booking fee tacked onto checkout — generating $12.24B in FY25 revenue on $91.27B gross bookings.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>VISIBLE FEE LAYER</span>
                  <Img src={staticFile("media/nbe/house_key_cutout.png")} style={{ width: 76, height: 64, objectFit: "contain" }} />
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3.5px solid ${NBE_COLORS.red}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "28px 34px",
                  color: "#FAFAF7",
                  boxShadow: "10px 10px 0px rgba(215,38,30,0.18)",
                  minHeight: 374,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    ENGINE 02 · THE HIDDEN HALF
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      $12.22B CASH FLOAT
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.32, marginTop: 14 }}>
                    Holding billions of prepaid travel cash between checkout and check-in transforms how Airbnb finances itself.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>PAYMENT TIMING ENGINE</span>
                  <Img src={staticFile("media/nbe/vault_wheel_cutout.png")} style={{ width: 76, height: 64, objectFit: "contain" }} />
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep41/booking_calendar_cutout.png"
              items={[
                { label: "ENGINE 01 (VISIBLE)", value: "13.4% TAKE RATE ($12.24B)" },
                { label: "ENGINE 02 (HIDDEN)", value: "$12.22B ESCROW FLOAT", accent: true },
                { label: "KEY CLAUSE", value: "PAYMENT TERMS §3.9" },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[2].startFrame} durationInFrames={S5[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4118}>
            <SafeKicker label="THE PAYMENT TERMS MECHANISM · CHECKOUT TO CHECK-IN LEVERAGE" tone="red" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/nbe/vault_wheel_cutout.png"
              backgroundWord="FLOAT"
              x={88}
              y={140}
              width={1744}
              height={590}
              cutoutWidth={440}
              rotationDeg={-3}
              startFrame={-10}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 232,
                backgroundColor: "#181B22",
                border: "2px solid rgba(250,250,247,0.26)",
                borderLeft: `9px solid ${NBE_SURFACES.ink.accentText}`,
                padding: "16px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 27, fontStyle: "italic", fontWeight: 700, color: "#FAFAF7" }}>
                Holding billions between checkout and check-in rewires how the entire company finances itself.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                CHAPTER 02 NEXT
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gavel_cutout.png"
              items={[
                { label: "STEP 1 (CH02)", value: "HOW SPRING FLOAT BUILDS" },
                { label: "STEP 2 (CH03)", value: "TERMS §3.9 YIELD ENGINE", accent: true },
                { label: "STEP 3 (CH04)", value: "ABNB VS BKNG, EXPE, MAR" },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[3].startFrame} durationInFrames={S5[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4119}>
              <SafeKicker label="THE FINE PRINT YOU SCROLLED PAST · HOW THE SPRING WAVE BUILDS" tone="ink" />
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
                <HeroMetricCard tag="GUEST CHECKOUT" sub="Full cash collected upfront" accent="light" width={510} startFrame={-12}>
                  DAY 0
                </HeroMetricCard>
                <HeroMetricCard tag="SUMMER PEAK VAULT" sub="Matched 1:1 to customer payable" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    $12.22B
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="NEXT CHAPTER" sub="Why hotels never get this float" accent="light" width={510} startFrame={-12}>
                  CASH CLOCK
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep41/booking_calendar_cutout.png"
                tag="THE PAYMENT TERMS YOU SCROLLED PAST"
                caption="Flipping traditional hotel checkout timing turns every spring vacation booking into a seasonal cash tide."
                left={88}
                bottom={236}
                width={1744}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep41/key_lockbox_cutout.png"
                items={[
                  { label: "Q2 26 FUNDS HELD", value: "$12.22B PEAK", accent: true },
                  { label: "TOTAL PRE-CHECK-IN", value: "$15.06B (+UNEARNED FEES)" },
                  { label: "UP NEXT", value: "CH02 · THE SPRING FLOAT WAVE" },
                ]}
                bottom={88}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
