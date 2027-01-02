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
  ContrastPenTag,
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
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { EscrowFloatCalendarBoard } from "../../../components/nbe/EscrowFloatCalendarBoard";
import {
  type BeatSpec,
  type SubBeatSpec,
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp41Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH02 = getEp41Chapter("ch02"); // 2664f (88.8s)
const B1 = getBeat(CH02, "b01_traditional_hotel_timing"); // 0..507 (507f)
const B2 = getBeat(CH02, "b02_airbnb_escrow_flip"); // 507..1043 (536f)
const B3 = getBeat(CH02, "b03_seasonal_sawtooth"); // 1043..1589 (546f)
const B4 = getBeat(CH02, "b04_summer_peak_surge"); // 1589..2095 (506f)
const B5 = getBeat(CH02, "b05_open_loop_one"); // 2095..2664 (569f)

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

const S1 = sliceWithLead(B1, 135); // [135, 124, 124, 124] = 507f
const S2 = sliceSubShots(B2, 135); // [134, 134, 134, 134] = 536f
const S3 = sliceWithLead(B3, 135); // [135, 103, 103, 103, 102] = 546f
const S4 = sliceWithLead(B4, 135); // [135, 124, 124, 123] = 506f
const S5 = sliceWithLead(B5, 135); // [135, 109, 109, 108, 108] = 569f

/**
 * Disjoint single-mount fullbleed daylight B-roll clips for Ep41Ch02 (5 clips = 674f, 25.30% of 2664f):
 * S1[0](135f, 06) + S2[0](134f, 07) + S3[0](135f, 08) + S4[0](135f, 09) + S5[0](135f, 10) = 674f.
 */
export const brollDurationFrames = 674;

export const Ep41Ch02: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 8, src: "audio/sfx/metal_clank.wav", volume: 0.17, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 8, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 8, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + S4[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + S5[1].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B5.startFrame + S5[4].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B5.startFrame + S5[4].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B5.startFrame - 12, endFrame: B5.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_traditional_hotel_timing (0..507) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep41/broll/06_beachfront_hotel_strip.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="CLASSIC DIRECT HOTEL · FEBRUARY RESERVATION, JULY PAYMENT"
          badgeText="$0 HELD IN FEBRUARY"
          badgeSub="Direct hotel bookings put a card on file — your bank stays untouched until checkout."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/luggage_tag_cutout.png"
            label="DIRECT HOTEL CLOCK"
            sublabel="Card on file — pay at July checkout!"
            position="top-right"
            stickerSize={190}
            startFrame={6}
            durationFrames={120}
            seed={4120}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <DeskCameraCanvas
            worldWidth={1920}
            worldHeight={1080}
            keyframes={[
              { frame: 0, fx: 942, fy: 536, zoom: 1.02 },
              { frame: 62, fx: 978, fy: 544, zoom: 1.04 },
              { frame: S1[1].durationFrames - 1, fx: 960, fy: 540, zoom: 1.01 },
            ]}
          >
            <div
              style={{
                position: "absolute",
                left: 96,
                top: 112,
                width: 1724,
                height: 856,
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
                  boxShadow: "0 14px 28px rgba(17,17,17,0.18)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                    TRADITIONAL DIRECT HOTEL CASH CLOCK · FEB HOLD → JUL CHECKOUT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, lineHeight: 1.0, marginTop: 4 }}>
                    HOTEL CARRIES CALENDAR RISK WITHOUT HOLDING YOUR CASH
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: NBE_COLORS.red,
                    color: "#FFFFFF",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    padding: "8px 16px",
                    letterSpacing: 1.1,
                  }}
                >
                  $0 ADVANCE FLOAT
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, alignItems: "stretch" }}>
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderTop: `9px solid ${NBE_COLORS.ink}`,
                    padding: "24px 26px",
                    boxShadow: "8px 8px 0px rgba(17,17,17,0.10)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 14,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.4 }}>
                      STAGE 01 · FEBRUARY BOOKING
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 62, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>
                      CARD ON FILE
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 12 }}>
                      You reserve a summer room directly with a hotel chain. Your credit card holds the reservation, yet $0 leaves your bank.
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 14 }}>
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>BANK UNTOUCHED</span>
                    <Img src={staticFile("media/nbe/card_cutout.png")} style={{ width: 68, height: 56, objectFit: "contain" }} />
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.ink,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderTop: `9px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "24px 26px",
                    color: "#FAFAF7",
                    boxShadow: "8px 8px 0px rgba(17,17,17,0.14)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 14,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                      STAGE 02 · MARCH TO JUNE
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 62, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.96, marginTop: 10 }}>
                      $0 FLOAT BUILT
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32, marginTop: 12 }}>
                      The hotel absorbs empty-calendar and cancellation risk for five straight months while holding zero prepaid guest dollars.
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(250,250,247,0.26)", paddingTop: 14 }}>
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>ZERO PREPAID CASH</span>
                    <Img src={staticFile("media/nbe/luggage_tag_cutout.png")} style={{ width: 68, height: 56, objectFit: "contain" }} />
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.red,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    padding: "24px 26px",
                    color: "#FFFFFF",
                    boxShadow: "8px 8px 0px rgba(17,17,17,0.14)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 14,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.4, backgroundColor: NBE_COLORS.ink, display: "inline-block", padding: "4px 10px" }}>
                      STAGE 03 · JULY CHECKOUT
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 62, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                      PAY AT KEY DROP
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(255,255,255,0.94)", lineHeight: 1.32, marginTop: 12 }}>
                      Cash finally changes hands when you arrive at the front desk or hand back the plastic keycard at checkout.
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,255,255,0.34)", paddingTop: 14 }}>
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>COLLECTED AT DELIVERY</span>
                    <Img src={staticFile("media/nbe/house_key_cutout.png")} style={{ width: 68, height: 56, objectFit: "contain" }} />
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `6px solid ${NBE_COLORS.red}`,
                  padding: "14px 26px",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>FEBRUARY CHARGE</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink }}>$0.00 (CARD HOLD ONLY)</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>FLOAT WINDOW</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.red }}>0 MONTHS HELD</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>CASH SETTLEMENT</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink }}>AT CHECK-IN OR CHECKOUT</div>
                </div>
              </div>
            </div>
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4121}>
            <SafeKicker label="THE OLD HOSPITALITY CLOCK · ZERO PRE-STAY CASH BALANCE" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 210,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 32,
              }}
            >
              <SplitFlapCounterNBE
                label="FEB BOOKING CHARGE"
                fromValue="CARD HOLD"
                toValue="$0 HELD"
                flipFrame={6}
                flipDuration={10}
                tone="paper"
                width={470}
                fontSize={80}
              />
              <SplitFlapCounterNBE
                label="CASH SETTLEMENT"
                fromValue="FEBRUARY"
                toValue="JUL STAY"
                flipFrame={12}
                flipDuration={10}
                tone="red"
                width={470}
                fontSize={80}
              />
              <div
                style={{
                  flex: 1,
                  backgroundColor: "#181B22",
                  border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "24px 28px",
                  color: "#FAFAF7",
                  minHeight: 204,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  WHY DIRECT HOTELS DON&apos;T BUILD FLOAT
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.04 }}>
                  CALENDAR HELD FIRST — CASH COLLECTED LAST
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.3 }}>
                  Wait until check-in or checkout to collect and you never accumulate a multi-billion-dollar spring escrow balance.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/luggage_tag_cutout.png"
              tag="GUEST KEEPS LIQUIDITY"
              caption="Under direct pay-at-hotel rates, your checking account stays full from February right up to check-in."
              left={88}
              bottom={236}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/card_cutout.png"
              tag="AIRBNB REVERSED THE ARROW"
              caption="Peer-to-peer home rentals required a trusted middleman — flipping that entire cash timeline upside down."
              right={88}
              bottom={236}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/house_key_cutout.png"
              items={[
                { label: "DIRECT HOTEL FEB HOLD", value: "$0 CASH TAKEN" },
                { label: "CALENDAR RISK", value: "CARRIED BY HOTEL" },
                { label: "NEXT FLIP", value: "AIRBNB ESCROW MIDDLEMAN", accent: true },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4122}>
            <SafeKicker label="THE DIRECT HOTEL BASELINE · WHY CASH NEVER SITS IN ADVANCE" tone="ink" />
            <MarkerFlowDiagram
              title="CLASSIC *DIRECT HOTEL*: *CARD HOLD* IN FEB, *CASH* ONLY IN JULY"
              subtitle="Without upfront payment collection, the hospitality operator carries empty-room risk with zero advance float"
              layout="horizontal"
              surface="cream"
              x={88}
              y={174}
              width={1744}
              height={540}
              startFrame={-12}
              seed={4122}
              nodes={[
                { id: "feb", label: "01 · FEB RESERVE", sub: "Card on file only" },
                { id: "spring", label: "02 · MAR–JUN WAIT", sub: "$0 in hotel bank" },
                { id: "arrive", label: "03 · JUL ARRIVAL", sub: "Keycard handed over" },
                { id: "pay", label: "04 · CHECKOUT PAY", sub: "Bill finally settles", isRed: true },
              ]}
              edges={[
                { from: "feb", to: "spring", label: "$0 Debited" },
                { from: "spring", to: "arrive", label: "Zero Float" },
                { from: "arrive", to: "pay", label: "Paid at Stay", isRed: true },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/luggage_tag_cutout.png"
              items={[
                { label: "ADVANCE CASH HELD", value: "$0.00 (DIRECT FLEX)" },
                { label: "PAYMENT TIMING", value: "CHECK-IN / CHECKOUT" },
                { label: "WHAT CHANGES NEXT", value: "PEER-TO-PEER ESCROW", accent: true },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_airbnb_escrow_flip (507..1043) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep41/broll/07_patio_laptop_booking.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="THE ESCROW FLIP · STRANGERS RENTING PRIVATE HOMES NEED A MIDDLEMAN"
            badgeText="TRUST CREATES FLOAT"
            badgeSub="Guests get protection from fakes; hosts stop no-shows; Airbnb gets the cash."
            brightness={1.08}
          >
            <BrollFloatingStatChartNBE
              title="UPFRONT CASH COLLECTED (FEB)"
              unitLabel="CASH CLOCK"
              bars={[
                { label: "Classic Direct Hotel", value: 4, displayValue: "0% (HOLD)" },
                { label: "Airbnb Escrow Checkout", value: 100, displayValue: "100% PAID", isRed: true },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={128}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <DeskCameraCanvas
          worldWidth={1920}
          worldHeight={1080}
          keyframes={[
            { frame: 0, fx: 938, fy: 536, zoom: 1.02 },
            { frame: 66, fx: 982, fy: 544, zoom: 1.04 },
            { frame: S2[1].durationFrames - 1, fx: 960, fy: 540, zoom: 1.01 },
          ]}
        >
          <div
            style={{
              position: "absolute",
              left: 96,
              top: 112,
              width: 1724,
              height: 856,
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
                  HEAD-TO-HEAD CASH CLOCK · DIRECT HOTEL VS. AIRBNB ESCROW
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, lineHeight: 1.0, marginTop: 4 }}>
                  HOW AIRBNB FLIPPED THE ENTIRE TRAVEL CASH CLOCK
                </div>
              </div>
              <div style={{ backgroundColor: NBE_COLORS.red, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, padding: "8px 16px" }}>
                FEB → JUL TIMELINE
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, alignItems: "stretch" }}>
              {/* Direct Hotel */}
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_COLORS.ink}`,
                  padding: "28px 32px",
                  boxShadow: "10px 10px 0px rgba(17,17,17,0.12)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 18,
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.4 }}>
                    MODEL A · CLASSIC HOTEL DIRECT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 10 }}>
                    FEB HOLD → JUL CHECKOUT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.34, marginTop: 14 }}>
                    Guest drops a card on file in February. Hotel collects $0 in spring and waits until the keycard is returned in July.
                  </div>
                </div>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `2px solid ${NBE_COLORS.ink}`, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: NBE_COLORS.ink }}>SPRING FLOAT BALANCE</span>
                  <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 800, color: NBE_COLORS.muted }}>$0.00</span>
                </div>
              </div>

              {/* Airbnb Escrow */}
              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3.5px solid ${NBE_COLORS.red}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "28px 32px",
                  color: "#FAFAF7",
                  boxShadow: "10px 10px 0px rgba(215,38,30,0.18)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 18,
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                    MODEL B · AIRBNB ESCROW MIDDLEMAN
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98, marginTop: 10 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      FEB PAID → JUL + 24H
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.34, marginTop: 14 }}>
                    Guest pays upfront in February. Airbnb locks cash in segregated escrow until ~24 hours after July check-in — building billions in float.
                  </div>
                </div>
                <div style={{ backgroundColor: "#181B22", border: `2px solid ${NBE_SURFACES.ink.accentText}`, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: "#FFFFFF" }}>Q2 2026 PEAK ESCROW</span>
                  <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>$12.22 BILLION</span>
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: NBE_COLORS.receipt,
                border: `3px solid ${NBE_COLORS.ink}`,
                borderTop: `6px solid ${NBE_COLORS.red}`,
                padding: "14px 26px",
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>HOST BENEFIT</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink }}>UPFRONT PAYMENT STOPS NO-SHOWS</div>
              </div>
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>GUEST BENEFIT</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink }}>ESCROW STOPS FAKE LISTINGS</div>
              </div>
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>AIRBNB BENEFIT</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.red }}>MULTI-BILLION CASH FLOAT</div>
              </div>
            </div>
          </div>
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4123}>
            <SafeKicker label="THE THREE-WAY TRUST BARGAIN · WHY BOTH SIDES ACCEPT THE WAIT" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "3px solid rgba(250,250,247,0.32)",
                  borderTop: "10px solid rgba(250,250,247,0.72)",
                  padding: "28px 32px",
                  color: "#FAFAF7",
                  minHeight: 356,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.78)" }}>
                    PROTECTION 01 · FOR 5.5M+ HOSTS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                    NO-SHOW SHIELD
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32, marginTop: 14 }}>
                    Private homeowners can&apos;t afford phantom bookings blocking peak summer weeks. Charging guests upfront proves real commitment.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.78)", borderTop: "2px dashed rgba(250,250,247,0.22)", paddingTop: 12 }}>
                  UPFRONT PAYMENT = VERIFIED GUEST
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 32px",
                  color: "#FAFAF7",
                  minHeight: 356,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    PROTECTION 02 · FOR TRAVELERS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                    FAKE-LISTING SHIELD
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.32, marginTop: 14 }}>
                    Travelers won&apos;t wire thousands to an unknown stranger abroad. Holding funds until 24 hours after check-in guarantees the keys work.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 12 }}>
                  DELAYED RELEASE = PROTECTED STAY
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep41/key_lockbox_cutout.png"
              tag="BOTH SIDES GET TRUST"
              caption="Guests and hosts willingly accept escrow rules because strangers need a referee."
              left={88}
              bottom={236}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/vault_wheel_cutout.png"
              tag="AIRBNB GETS THE CASH FLOAT"
              caption="Sitting between 9M+ listings turns marketplace trust into a $12.22B seasonal vault."
              right={88}
              bottom={236}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/house_key_cutout.png"
              items={[
                { label: "HOSTS RECEIVE", value: "NO-SHOW PROTECTION" },
                { label: "GUESTS RECEIVE", value: "SCAM PROTECTION" },
                { label: "AIRBNB RECEIVES", value: "PRE-CHECK-IN FLOAT", accent: true },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4124}>
            <SafeKicker label="THE ESCROW RESULT · TRUST AS A BALANCE-SHEET ENGINE" tone="ink" />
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
              <HeroMetricCard tag="01 · HOSTS" sub="Protected from no-shows" accent="light" width={510} startFrame={-12}>
                TRUST
              </HeroMetricCard>
              <HeroMetricCard tag="02 · GUESTS" sub="Protected from fake homes" accent="light" width={510} startFrame={-12}>
                SAFETY
              </HeroMetricCard>
              <HeroMetricCard tag="03 · AIRBNB" sub="Holds cash through spring!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  FLOAT
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep41/booking_calendar_cutout.png"
              tag="OPEN THE QUARTERLY 10-Q FILINGS"
              caption="When millions of summer bookings stack up every January through June, a jagged seasonal wave jumps off the page."
              left={88}
              bottom={236}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_wheel_cutout.png"
              items={[
                { label: "WINTER TROUGH (Q4 25)", value: "$6.96B FLOOR" },
                { label: "SUMMER PEAK (Q2 26)", value: "$12.22B RECORD", accent: true },
                { label: "AUTUMN FLUSH (Q3 26)", value: "$7.42B POST-STAY" },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_seasonal_sawtooth (1043..1589) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep41/broll/08_bright_home_office.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="SEC 10-K & 10-Q FILING SERIES · THE RHYTHMIC SEASONAL WAVE"
            badgeText="$6.96B WINTER FLOOR"
            badgeSub="After holiday travel settles in December, customer funds hit their annual trough."
            brightness={1.04}
          >
            <BrollRedMarkerSpotNBE
              kind="bracket"
              x={1110}
              y={170}
              width={710}
              height={224}
              label="JANUARY ARRIVES · SUMMER BOOKING WAVE BEGINS"
              color={NBE_COLORS.red}
              startFrame={8}
              durationFrames={120}
              seed={4125}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* EP41 INNOVATION BET SHOWCASE #1: EscrowFloatCalendarBoard on cream surface */}
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4126}>
            <SafeKicker label="EP41 FORENSIC BOARD · AIRBNB QUARTERLY CUSTOMER FLOAT SAWTOOTH" tone="red" />
            <div style={{ position: "absolute", left: 190, top: 168 }}>
              <EscrowFloatCalendarBoard
                sourceTag="AIRBNB INC. (ABNB) FY25 FORM 10-K & Q1–Q3 2026 FORM 10-Q"
                modelBadge="ESCROW FLOAT CALENDAR"
                headline="HOW PREPAID SUMMER BOOKINGS BUILD A $12.22B SEASONAL SAWTOOTH"
                leftTitle="1. FEB BOOKING → JUL CHECK-IN CLOCK"
                leftBadge="TIMING FLIP"
                rightTitle="2. QUARTERLY FUNDS HELD SAWTOOTH"
                rightBadge="Q4 24 → Q3 26 SEC"
                seasonalBars={[
                  { quarter: "Q4 24", valueBillions: 5.93, displayLabel: "$5.93B", tag: "Winter" },
                  { quarter: "Q2 25", valueBillions: 11.07, displayLabel: "$11.07B", tag: "Peak" },
                  { quarter: "Q4 25", valueBillions: 6.96, displayLabel: "$6.96B", tag: "Floor" },
                  { quarter: "Q1 26", valueBillions: 10.55, displayLabel: "$10.55B", tag: "Surge" },
                  { quarter: "Q2 26", valueBillions: 12.22, displayLabel: "$12.22B", tag: "PEAK", isPeak: true },
                  { quarter: "Q3 26", valueBillions: 7.42, displayLabel: "$7.42B", tag: "Flush" },
                ]}
                stampLabel="SEASONAL WAVE"
                stampSub="1:1 SEGREGATED"
                cutoutSrc="media/ep41/booking_calendar_cutout.png"
                startFrame={-24}
                stampFrame={32}
                width={1540}
              />
            </div>
            <ContrastPenTag
              text="Q4 trough → Q2 peak repeats yearly!"
              right={88}
              top={112}
              fontSize={34}
              rotateDeg={-1.2}
              startFrame={10}
              tone="ink"
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/house_key_cutout.png"
              items={[
                { label: "Q4 24 WINTER FLOOR", value: "$5.93B" },
                { label: "Q4 25 WINTER FLOOR", value: "$6.96B" },
                { label: "Q2 26 RECORD PEAK", value: "$12.22B (+76% VS Q4 25)", accent: true },
              ]}
              bottom={72}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4127}>
            <SafeKicker label="WINTER FLOOR TO SPRING CLIMB · QUARTERLY SEC BALANCE COMPARISON" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <EditorialBarChart
                title="EVERY JANUARY, *NORTH AMERICA & EUROPE* START LOCKING IN *SUMMER*"
                subtitle="Airbnb Funds Receivable & Held on Behalf of Customers (SEC Form 10-K & 10-Q, quarter-end balances)"
                rows={[
                  {
                    label: "Q4 2024 Winter Floor (Dec 31)",
                    value: 5.931,
                    displayValue: "$5.93B",
                    note: "Annual trough after holiday payouts settle",
                  },
                  {
                    label: "Q4 2025 Winter Floor (Dec 31)",
                    value: 6.959,
                    displayValue: "$6.96B",
                    note: "Year-end baseline before January wave",
                  },
                  {
                    label: "Q1 2026 Spring Surge (Mar 31)",
                    value: 10.55,
                    displayValue: "$10.55B",
                    note: "+$3.59B poured in during Q1 alone",
                  },
                  {
                    label: "Q2 2026 Summer Peak (Jun 30)",
                    value: 12.224,
                    displayValue: "$12.22B",
                    isRed: true,
                    note: "Highest customer float on record",
                  },
                ]}
                maxValue={13.5}
                surface="ink"
                framed={false}
                width={1744}
                height={575}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={4127}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep41/booking_calendar_cutout.png"
              items={[
                { label: "DEC 31 TROUGH (YE25)", value: "$6.96B ANNUAL FLOOR" },
                { label: "JAN–MAR INFLOW", value: "+$3.59B IN 90 DAYS" },
                { label: "JUN 30 RECORD PEAK", value: "$12.22B CUSTOMER FLOAT", accent: true },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4128}>
            <SafeKicker label="THE ANNUAL CALENDAR CLOCK · WHY THE VAULT SWELLS EVERY SPRING" tone="ink" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep41/booking_calendar_cutout.png"
              x={724}
              y={204}
              cutoutWidth={432}
              rotationDeg={-3}
              startFrame={-10}
              callouts={[
                {
                  fromX: 548,
                  fromY: 360,
                  toX: 742,
                  toY: 382,
                  label: "DEC 31 FLOOR: $6.96B (YE25)",
                  noteX: 96,
                  noteY: 224,
                  curveOffset: -24,
                  startFrame: -16,
                },
                {
                  fromX: 1270,
                  fromY: 308,
                  toX: 1126,
                  toY: 358,
                  label: "JAN–JUN: BOOKINGS OUTRUN CHECK-INS",
                  noteX: 1292,
                  noteY: 222,
                  curveOffset: 24,
                  startFrame: -12,
                },
                {
                  fromX: 1260,
                  fromY: 528,
                  toX: 1110,
                  toY: 492,
                  label: "JUN 30 PEAK: $12.22B (+76% SURGE)",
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
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 27, fontStyle: "italic", fontWeight: 700, color: "#FAFAF7" }}>
                Winter check-ins are light while spring booking deposits surge — inflating the vault for six months straight.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                SEASONAL SAWTOOTH
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_wheel_cutout.png"
              items={[
                { label: "SEASONAL LOW", value: "$6.96B (DEC 31, 2025)" },
                { label: "SPRING BUILD", value: "JAN → JUN INFLOW SURGE" },
                { label: "SEASONAL HIGH", value: "$12.22B (JUN 30, 2026)", accent: true },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4129}>
            <SafeKicker label="FOUR-YEAR SAWTOOTH RECORD · HIGHER PEAKS EVERY SUMMER (2022–2026)" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <StagedMarkerLineChart
                title="CUSTOMER FLOAT *PEAKED ABOVE $10B* FOR *THREE STRAIGHT SUMMERS*"
                subtitle="Airbnb Funds Receivable & Held on Behalf of Customers ($B, SEC Form 10-K & 10-Q quarter-end filings)"
                surface="ink"
                width={1744}
                height={576}
                maxValue={13.8}
                calloutText="HIGHER SUMMER PEAKS: $9.14B (Q2 23) → $10.34B (Q2 24) → $11.07B (Q2 25) → $12.22B (Q2 26)"
                calloutFrame={-4}
                seed={4129}
                series={[
                  {
                    name: "Customer Funds Held ($B)",
                    isRed: true,
                    revealStartFrame: -18,
                    revealDurationFrames: 18,
                    points: [
                      { label: "Q4 22", value: 4.78, displayValue: "$4.78B" },
                      { label: "Q2 23", value: 9.14, displayValue: "$9.14B" },
                      { label: "Q4 23", value: 5.87, displayValue: "$5.87B" },
                      { label: "Q2 24", value: 10.34, displayValue: "$10.34B" },
                      { label: "Q4 24", value: 5.93, displayValue: "$5.93B" },
                      { label: "Q2 25", value: 11.07, displayValue: "$11.07B" },
                      { label: "Q4 25", value: 6.96, displayValue: "$6.96B" },
                      { label: "Q2 26", value: 12.22, displayValue: "$12.22B" },
                    ],
                  },
                ]}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep41/booking_calendar_cutout.png"
              items={[
                { label: "Q2 24 PEAK", value: "$10.34B" },
                { label: "Q2 25 PEAK", value: "$11.07B" },
                { label: "Q2 26 RECORD PEAK", value: "$12.22B (JUN 30)", accent: true },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_summer_peak_surge (1589..2095) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep41/broll/09_modern_apartment_facade.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="SUMMER PEAK TO AUTUMN FLUSH · $12.22B DOWN TO $7.42B"
            badgeText="THE TIDE REPEATS"
            badgeSub="Once July and August guests check in, host payouts flush $4.80B out by autumn."
            brightness={1.04}
          >
            <BrollFloatingStatChartNBE
              title="2026 FLOAT TIDE (ABNB 10-Q)"
              unitLabel="FUNDS HELD"
              bars={[
                { label: "Q4 25 Winter Floor", value: 6.96, displayValue: "$6.96B" },
                { label: "Q2 26 June Peak", value: 12.22, displayValue: "$12.22B", isRed: true },
                { label: "Q3 26 Autumn Flush", value: 7.42, displayValue: "$7.42B" },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={128}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* EP41 INNOVATION BET SHOWCASE #2: EscrowFloatCalendarBoard on dark ink surface */}
      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4130}>
            <SafeKicker label="THE 2026 TIDE · SPRING SURGE TO $12.22B & AUTUMN HOST PAYOUT FLUSH" tone="red" />
            <div style={{ position: "absolute", left: 190, top: 168 }}>
              <EscrowFloatCalendarBoard
                sourceTag="AIRBNB INC. (ABNB) Q4 2025 10-K THROUGH Q3 2026 FORM 10-Q"
                modelBadge="2026 FLOAT TIDE AUDIT"
                headline="SPRING INFLOWS HIT $12.22B BEFORE SUMMER CHECK-INS FLUSH $4.80B OUT"
                leftTitle="1. SUMMER PAYOUT RELEASE CYCLE"
                leftBadge="JUL–SEP FLUSH"
                rightTitle="2. SIX-QUARTER SAWTOOTH PEAK & FLUSH"
                rightBadge="Q4 24 → Q3 26"
                seasonalBars={[
                  { quarter: "Q4 24", valueBillions: 5.93, displayLabel: "$5.93B", tag: "Winter" },
                  { quarter: "Q2 25", valueBillions: 11.07, displayLabel: "$11.07B", tag: "Peak" },
                  { quarter: "Q4 25", valueBillions: 6.96, displayLabel: "$6.96B", tag: "Floor" },
                  { quarter: "Q1 26", valueBillions: 10.55, displayLabel: "$10.55B", tag: "Surge" },
                  { quarter: "Q2 26", valueBillions: 12.22, displayLabel: "$12.22B", tag: "RECORD", isPeak: true },
                  { quarter: "Q3 26", valueBillions: 7.42, displayLabel: "$7.42B", tag: "Flush" },
                ]}
                metrics={[
                  { label: "Q4 25 → Q2 26 BUILD", value: "+$5.26B", sub: "Spring deposits outrun check-ins", isRed: true },
                  { label: "Q2 26 → Q3 26 FLUSH", value: "-$4.80B", sub: "Jul–Sep host payouts release" },
                  { label: "Q3 26 AUTUMN BASE", value: "$7.42B", sub: "Still higher than Q4 25 floor", isRed: true },
                ]}
                stampLabel="+$5.26B BUILD"
                stampSub="-$4.80B FLUSH"
                cutoutSrc="media/ep41/booking_calendar_cutout.png"
                startFrame={-24}
                stampFrame={32}
                width={1540}
              />
            </div>
            <ContrastPenTag
              text="Jul–Sep payouts flush -$4.80B!"
              right={88}
              top={112}
              fontSize={34}
              rotateDeg={1.2}
              startFrame={10}
              tone="red"
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_wheel_cutout.png"
              items={[
                { label: "SPRING BUILDUP", value: "$6.96B → $12.22B (+$5.26B)", accent: true },
                { label: "SUMMER CHECK-IN FLUSH", value: "$12.22B → $7.42B (-$4.80B)" },
                { label: "ANNUAL CYCLE", value: "REPEATS EVERY SINGLE YEAR" },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4131}>
            <SafeKicker label="THE 2026 CASH WATERFALL · BUILD IN SPRING, PAY HOSTS IN SUMMER" tone="red" />
            <MarkerWaterfallChart
              title="FROM *$6.96B FLOOR* TO *$12.22B PEAK* TO *$7.42B AUTUMN FLUSH*"
              subtitle="Airbnb Customer Funds Held bridge from Dec 31, 2025 through Sep 30, 2026 (SEC Form 10-K & Q2–Q3 2026 10-Q)"
              surface="cream"
              x={88}
              y={174}
              width={1744}
              height={572}
              startFrame={-12}
              seed={4131}
              steps={[
                { label: "Q4 25 Floor", delta: 6.96, displayValue: "$6.96B", kind: "start" },
                { label: "Spring Surge", delta: 5.26, displayValue: "+$5.26B", kind: "positive", isRed: true },
                { label: "Q2 26 Peak", delta: 12.22, displayValue: "$12.22B", kind: "total", isRed: true },
                { label: "Jul–Sep Payouts", delta: -4.8, displayValue: "-$4.80B", kind: "negative" },
                { label: "Q3 26 Flush", delta: 7.42, displayValue: "$7.42B", kind: "total" },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/deposit_stack_cutout.png"
              items={[
                { label: "SPRING SURGE (H1 26)", value: "+$5.26B NET INFLOW", accent: true },
                { label: "SUMMER FLUSH (Q3 26)", value: "-$4.80B HOST PAYOUTS" },
                { label: "AUTUMN BALANCE", value: "$7.42B (SEP 30, 2026)" },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4132}>
            <SafeKicker label="THE REPEATING TIDE · NOT A ONE-TIME SPIKE, A PERMANENT CYCLE" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 32,
              }}
            >
              <SplitFlapCounterNBE
                label="SPRING SURGE"
                fromValue="$6.96B"
                toValue="$12.22B"
                flipFrame={6}
                flipDuration={10}
                tone="ink"
                width={510}
                fontSize={86}
              />
              <SplitFlapCounterNBE
                label="AUTUMN PAYOUT FLUSH"
                fromValue="$12.22B"
                toValue="$7.42B"
                flipFrame={14}
                flipDuration={10}
                tone="paper"
                width={510}
                fontSize={86}
              />
              <div
                style={{
                  flex: 1,
                  backgroundColor: NBE_COLORS.ink,
                  border: "3.5px solid #FFFFFF",
                  padding: "24px 28px",
                  color: "#FAFAF7",
                  minHeight: 208,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  ANNUAL FLOAT RHYTHM
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.0 }}>
                  NEVER DROPPED BELOW $6.96B ALL YEAR
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: "rgba(250,250,247,0.90)" }}>
                  Even after peak summer payouts drain the vault, billions still sit inside Airbnb&apos;s accounts year-round.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep41/booking_calendar_cutout.png"
              tag="Q2 2026 JUNE PEAK: $12.22B"
              caption="Prepaid summer bookings peak every June before July and August check-ins release host payouts."
              left={88}
              bottom={236}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/vault_wheel_cutout.png"
              tag="Q3 2026 AUTUMN FLOOR: $7.42B"
              caption="By autumn, the tide ebbs — then January bookings push the balance right back above $10B."
              right={88}
              bottom={236}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/house_key_cutout.png"
              items={[
                { label: "DEC 31 FLOOR (Q4 25)", value: "$6.96B" },
                { label: "JUN 30 PEAK (Q2 26)", value: "$12.22B", accent: true },
                { label: "SEP 30 FLUSH (Q3 26)", value: "$7.42B" },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_open_loop_one (2095..2664) ==================== */}
      <Sequence from={B5.startFrame + S5[0].startFrame} durationInFrames={S5[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep41/broll/10_urban_facade_sky_pan.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="FORM 10-K NOTE 2 FOOTNOTE · PAY LESS UPFRONT SPLIT PLANS"
          badgeText="100% FEE FIRST"
          badgeSub="Even on split payments, Airbnb pulls 100% of its service fee from installment #1."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep41/booking_calendar_cutout.png"
            label="10-K NOTE 2 FOOTNOTE"
            sublabel="100% service fee from payment #1!"
            position="top-right"
            stickerSize={190}
            startFrame={6}
            durationFrames={120}
            seed={4133}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[1].startFrame} durationInFrames={S5[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4134}>
            <SafeKicker label="ACCOUNTING FOOTNOTE AUDIT · ABNB FY25 FORM 10-K NOTE 2" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="AIRBNB INC. FY2025 FORM 10-K · NOTE 2 (SIGNIFICANT ACCOUNTING POLICIES)"
              filingMeta="SEC EDGAR 0001559720-26-000004 · PAY LESS UPFRONT INSTALLMENT ALLOCATION"
              excerptLines={[
                {
                  text: "Under Airbnb's Pay Less Upfront split-payment option, guests pay part of a reservation at booking and the remainder closer to check-in.",
                  highlightPhrase: "Pay Less Upfront split-payment option",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "Note 2 discloses that Airbnb allocates 100% of its full service fee into corporate cash and unearned fees from the guest's FIRST installment — before host funds settle.",
                  highlightPhrase: "100% of its full service fee into corporate cash and unearned fees from the guest's FIRST installment",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
              ]}
              marginNote="Airbnb pays itself from payment #1!"
              x={116}
              y={178}
              width={1688}
              rotationDeg={-0.6}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep41/booking_calendar_cutout.png"
              items={[
                { label: "INSTALLMENT #1", value: "100% AIRBNB FEE PULLED FIRST", accent: true },
                { label: "HOST BALANCE", value: "STILL WAITS FOR CHECK-IN + 24H" },
                { label: "SOURCE", value: "ABNB FY25 10-K NOTE 2" },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[2].startFrame} durationInFrames={S5[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4135}>
            <SafeKicker label="SPLIT-PAYMENT PRIORITY · WHO GETS PAID FIRST ON INSTALLMENT #1" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 32px",
                  color: "#FAFAF7",
                  minHeight: 356,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    INSTALLMENT #1 · AT BOOKING
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 70, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      100% SERVICE FEE
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.32, marginTop: 14 }}>
                    Airbnb books its entire full-stay service fee straight into corporate cash and unearned fees from payment #1.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 12 }}>
                  PRIORITY #1: AIRBNB CORP CASH + UNEARNED FEES
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "3.5px solid rgba(250,250,247,0.30)",
                  borderTop: "10px solid rgba(250,250,247,0.72)",
                  padding: "28px 32px",
                  color: "#FAFAF7",
                  minHeight: 356,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.78)" }}>
                    INSTALLMENT #2 + CHECK-IN
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 70, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                    HOST PAYOUT LAST
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32, marginTop: 14 }}>
                    The host&apos;s share sits in segregated customer funds and releases roughly 24 hours after the guest actually checks in.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.78)", borderTop: "2px dashed rgba(250,250,247,0.22)", paddingTop: 12 }}>
                  PRIORITY #2: HOST SETTLEMENT POST CHECK-IN
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep41/booking_calendar_cutout.png"
              tag="SPLIT PLAN STILL FEEDS CORP CASH"
              caption="Note 2 guarantees Airbnb collects its entire service fee from the very first payment."
              left={88}
              bottom={236}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/house_key_cutout.png"
              tag="ESCROW RULES NEVER BUDGE"
              caption="Whether paid in full or split, the host still waits until keys are in the guest's hand."
              right={88}
              bottom={236}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_wheel_cutout.png"
              items={[
                { label: "SPLIT FEE CAPTURE", value: "100% FROM PAYMENT #1", accent: true },
                { label: "Q2 26 PEAK FLOAT", value: "$12.22B HELD" },
                { label: "THE BIG QUESTION", value: "WHO KEEPS THE INTEREST?" },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[3].startFrame} durationInFrames={S5[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4136}>
            <SafeKicker label="THE THREE PARTS OF AIRBNB'S FLOAT MACHINE · AUDIT SUMMARY" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 26,
              }}
            >
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `9px solid ${NBE_COLORS.ink}`,
                  padding: "24px 26px",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.10)",
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>PART 01 · BOOKING CALENDAR</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 8 }}>
                    SPRING SURGE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 10, lineHeight: 1.3 }}>
                    Prepaid summer reservations push customer funds from $6.96B in winter up to $12.22B in June.
                  </div>
                </div>
                <Img src={staticFile("media/ep41/booking_calendar_cutout.png")} style={{ width: 120, height: 104, objectFit: "contain", alignSelf: "flex-end" }} />
              </div>

              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `9px solid ${NBE_COLORS.ink}`,
                  padding: "24px 26px",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.10)",
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>PART 02 · HOST KEY RELEASE</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 8 }}>
                    CHECK-IN + 24H
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 10, lineHeight: 1.3 }}>
                    Escrow protects both sides — and locks billions inside Airbnb accounts until travelers arrive.
                  </div>
                </div>
                <Img src={staticFile("media/nbe/house_key_cutout.png")} style={{ width: 120, height: 104, objectFit: "contain", alignSelf: "flex-end" }} />
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `9px solid ${NBE_COLORS.red}`,
                  padding: "24px 26px",
                  color: "#FAFAF7",
                  boxShadow: "8px 8px 0px rgba(215,38,30,0.16)",
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>PART 03 · SEGREGATED VAULT</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98, marginTop: 8 }}>
                    WHO KEEPS YIELD?
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.90)", marginTop: 10, lineHeight: 1.3 }}>
                    Over $12 billion legally belongs to hosts and guests — so who pockets the interest earned in the bank?
                  </div>
                </div>
                <Img src={staticFile("media/nbe/vault_wheel_cutout.png")} style={{ width: 120, height: 104, objectFit: "contain", alignSelf: "flex-end" }} />
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep41/key_lockbox_cutout.png"
              items={[
                { label: "STEP 01", value: "BOOKING CALENDAR SURGE" },
                { label: "STEP 02", value: "CHECK-IN + 24H RELEASE" },
                { label: "OPEN QUESTION", value: "WHO KEEPS BANK INTEREST?", accent: true },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[4].startFrame} durationInFrames={S5[4].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4137}>
              <SafeKicker label="OPEN LOOP #1 · $12.22B PARKED IN BANKS & MONEY MARKET FUNDS" tone="ink" />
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
                <HeroMetricCard tag="HELD AT SUMMER PEAK" sub="Legally owed to hosts & guests" accent="light" width={510} startFrame={-12}>
                  $12.22B
                </HeroMetricCard>
                <HeroMetricCard tag="THE LEDGER QUESTION" sub="Who pockets the interest?" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    YIELD?
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="NEXT CHAPTER" sub="Printed in black & white" accent="light" width={510} startFrame={-12}>
                  TERMS §3.9
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/vault_wheel_cutout.png"
                tag="THE ANSWER IS ALREADY IN THE CONTRACT"
                caption="Scroll down to Section 3.9 of Airbnb Payments Terms of Service — and watch a 63× interest rocket ship ignite."
                left={88}
                bottom={236}
                width={1744}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/gavel_cutout.png"
                items={[
                  { label: "PEAK HELD BALANCE", value: "$12.22B (JUN 30, 2026)" },
                  { label: "SPLIT PLAN RULE", value: "100% FEE FROM PAYMENT #1" },
                  { label: "UP NEXT", value: "CH03 · SECTION 3.9 CLAUSE", accent: true },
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
