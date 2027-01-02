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
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { EscrowFloatCalendarBoard } from "../../../components/nbe/EscrowFloatCalendarBoard";
import { buildVerticalBlooms, buildVerticalSfx, getEp41Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp41Vertical("short1");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..141 (141f)
const B2 = getVBeat(CLIP, "b02_checkout_gap"); // 141..361 (220f)
const B3 = getVBeat(CLIP, "b03_terms_yield"); // 361..721 (360f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 721..1034 (313f)

// Beat 1 (141f): Hook — "Why do you pay Airbnb while it holds $12.22 billion?"
const B1_S0_DUR = 71; // 0..71 (01_white_villa_daylight + booking_calendar_cutout)
const B1_S1_DUR = B1.durationFrames - B1_S0_DUR; // 70f: 71..141 (ink $12.22B Q2 2026 peak customer float slab)

// Beat 2 (220f): Checkout Gap — "Book a summer rental in March... host gets nothing until 24h after check-in"
const B2_S0_DUR = 84; // 141..225 (07_patio_laptop_booking + key_lockbox_cutout)
const B2_S1_DUR = 74; // 225..299 (cream settled ThermalReceipt March booking -> check-in + 24h)
const B2_S2_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR; // 62f: 299..361 (02_courtyard_villa_pool + BrollFloatingStatChartNBE)

// Beat 3 (360f): Terms & Yield — EscrowFloatCalendarBoard width=760 compact="vertical", Q2 peak, Payments Terms §3.9
const B3_S0_DUR = 104; // 361..465 (cream HERO native unscaled EscrowFloatCalendarBoard width={760} compact="vertical" at top: 368)
const B3_S1_DUR = 84; // 465..549 (05_aerial_beach_peninsula + vault_wheel_cutout)
const B3_S2_DUR = 86; // 549..635 (ink SplitFlapCounterNBE Payments Terms §3.9 yield retention)
const B3_S3_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR - B3_S2_DUR; // 86f: 635..721 (08_bright_home_office + BrollFloatingStatChartNBE 63x interest surge)

// Beat 4 (313f): Loop Turn — Combined corp cash + float pool -> $705M FY25 interest while guest & host earn $0
const B4_S0_DUR = 84; // 721..805 (cream MarkerSplitBar ~$20B combined pool: 57% corp cash vs 43% avg float)
const B4_S1_DUR = 84; // 805..889 (04_resort_pool_umbrellas + cash_brick_cutout)
const B4_S2_DUR = 72; // 889..961 (ink EditorialBarChart FY24 $818M / FY25 $705M / FY21 $13M / Host $0)
const B4_S3_DUR = B4.durationFrames - B4_S0_DUR - B4_S1_DUR - B4_S2_DUR; // 73f: 961..1034 (crimson settled payoff slab)

/**
 * Strictly disjoint Short 1 B-roll pool (ONLY clips from short1.brollClips 01..08; 1 mount each, zero overlap with Short 2):
 * B1_S0(71, 01) + B2_S0(84, 07) + B2_S2(62, 02) + B3_S1(84, 05) + B3_S3(86, 08) + B4_S1(84, 04)
 * = 471f (45.6% of 1034f).
 */
export const brollDurationFrames = 471;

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

export const Ep41Short1Vertical: React.FC = () => {
  const b1S1Start = B1.startFrame + B1_S0_DUR;

  const b2S1Start = B2.startFrame + B2_S0_DUR;
  const b2S2Start = b2S1Start + B2_S1_DUR;

  const b3S1Start = B3.startFrame + B3_S0_DUR;
  const b3S2Start = b3S1Start + B3_S1_DUR;
  const b3S3Start = b3S2Start + B3_S2_DUR;

  const b4S1Start = B4.startFrame + B4_S0_DUR;
  const b4S2Start = b4S1Start + B4_S1_DUR;
  const b4S3Start = b4S2Start + B4_S2_DUR;

  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: b1S1Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 16 },
    { frame: b2S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: b3S2Start + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b3S2Start + 10, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 16 },
    { frame: b4S2Start + 2, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b4S3Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 341, endFrame: 356, fadeFrames: 4 },
          { startFrame: 699, endFrame: 714, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..141) */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep41/broll/01_white_villa_daylight.mp4"
          kicker="AIRBNB Q2 2026 SEC 10-Q"
          headline="$12.22B HELD"
          markerSub="Guest cash parked before check-in."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B1_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep41/booking_calendar_cutout.png"
            label="Q2 2026 PEAK FLOAT"
            sublabel="$12.22B held 1:1 segregated!"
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
          eyebrow="SEGREGATED CUSTOMER FLOAT"
          title="$12.22B PREPAID"
          sub="You pay upfront — Airbnb holds the pool!"
          sourceRight="ABNB Q2 2026 10-Q"
          rows={[
            { label: "Q2 2026 Peak Customer Funds", value: "$12.22B", accent: true },
            { label: "Unearned Service Fees", value: "+$2.83B" },
            { label: "Total Pre-Check-In Cash", value: "$15.06B", accent: true },
          ]}
          footer="AIRBNB INC. (ABNB) Q2 2026 FORM 10-Q · JUN 30, 2026"
          bottomCallout={{
            label: "1:1 SEGREGATED POOL",
            note: "Held in cash & money-market funds (Funds Held = Funds Payable)",
            metric: "$12.22B",
          }}
        >
          <SafeEvidenceStrip badge="Q2 2026 PEAK CUSTOMER FLOAT" sourceRight="ABNB Q2 2026 10-Q" />
        </VerticalForensicSlab>
      </Sequence>

      {/* Beat 2: b02_checkout_gap (141..361) */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep41/broll/07_patio_laptop_booking.mp4"
          kicker="CHECKOUT TIMING FLIP"
          headline="PAID IN MARCH"
          markerSub="Your card gets charged on day one."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B2_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep41/key_lockbox_cutout.png"
            label="CHARGED AT BOOKING"
            sublabel="Months before you unlock!"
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
            <SafeEvidenceStrip badge="THE CHECKOUT-TO-CHECK-IN LAG" sourceRight="ABNB 10-K · HELP #92" />
            <ThermalReceipt
              header="AIRBNB PAYMENT ESCROW LOG"
              subHeader="SUMMER RENTAL BOOKED IN MARCH"
              items={[
                {
                  label: "DAY 1 · MARCH BOOKING",
                  price: "100% PAID",
                  sublabel: "Guest card charged immediately at checkout",
                },
                {
                  label: "SPRING ESCROW HOLD",
                  price: "$0 TO HOST",
                  sublabel: "Cash sits in Airbnb segregated bank & MMF pool",
                },
                {
                  label: "CHECK-IN + 24 HOURS",
                  price: "PAYOUT",
                  sublabel: "Host payout releases ~24h post check-in",
                },
              ]}
              footer="GUEST PAYS UPFRONT · HOST WAITS UNTIL CHECK-IN + 24H"
              highlightIndex={1}
              highlightStartFrame={-4}
              circleIndex={2}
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
              src="media/ep41/booking_calendar_cutout.png"
              tag="CHECK-IN + 24H RELEASE"
              caption="Airbnb Help #92 & FY25 10-K: host payouts release roughly 24 hours after scheduled check-in."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="PAYOUT RULE"
              text="Airbnb FY2025 Form 10-K Item 1 · Help Article #92"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b2S2Start} durationInFrames={B2_S2_DUR}>
        <VerticalFullBleedBroll
          src="media/ep41/broll/02_courtyard_villa_pool.mp4"
          kicker="HOST PAYOUT RULE · HELP #92"
          headline="CHECK-IN + 24H"
          markerSub="Host gets $0 until after you arrive."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B2_S2_DUR}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="CUSTOMER FLOAT SAWTOOTH"
            unitLabel="ABNB SEC"
            bars={[
              { label: "Q2 26 Summer Peak", value: 12.22, displayValue: "$12.22B", isRed: true },
              { label: "Q4 25 Winter Floor", value: 6.96, displayValue: "$6.96B" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B2_S2_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 3: b03_terms_yield (361..721) */}
      {/* Sub 0: HERO Native Unscaled EscrowFloatCalendarBoard width={760} compact="vertical" at top: 368 */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="EP41 SEASONAL ESCROW ENGINE" sourceRight="ABNB Q2 26 10-Q · §3.9" />
            <MotionHold seed={411}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 28,
                  top: 368,
                  width: 760,
                }}
              >
                <EscrowFloatCalendarBoard
                  width={760}
                  compact="vertical"
                  startFrame={-20}
                  stampFrame={8}
                  sourceTag="ABNB FY25 10-K & Q1–Q3 2026 10-Q"
                  modelBadge="ESCROW FLOAT"
                  headline="Prepaid Bookings Build a *$12.22B* Float"
                  leftTitle="1. CHECKOUT-TO-CHECK-IN CLOCK"
                  leftBadge="TIMING FLIP"
                  timelines={[
                    {
                      label: "DIRECT HOTEL",
                      tag: "$0 PREPAID",
                      startLabel: "MAR: Card hold",
                      midLabel: "No float held",
                      endLabel: "JUL: Checkout",
                      isEscrowHero: false,
                    },
                    {
                      label: "AIRBNB ESCROW",
                      tag: "§3.9 YIELD KEPT",
                      startLabel: "MAR: 100% Paid",
                      midLabel: "Held 1:1 in Vault",
                      endLabel: "JUL +24h Host",
                      isEscrowHero: true,
                    },
                  ]}
                  rightTitle="2. QUARTERLY FLOAT SAWTOOTH"
                  rightBadge="SEC 10-K / 10-Q"
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b3S1Start} durationInFrames={B3_S1_DUR}>
        <VerticalFullBleedBroll
          src="media/ep41/broll/05_aerial_beach_peninsula.mp4"
          kicker="533M NIGHTS & SEATS (FY25)"
          headline="RECORD $12.22B"
          markerSub="Every spring surge swells the vault."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B3_S1_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/vault_wheel_cutout.png"
            label="Q2 2026 RECORD HIGH"
            sublabel="$12.22B peak vs $6.96B Q4 floor!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B3_S1_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b3S2Start} durationInFrames={B3_S2_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="PAYMENTS TERMS SECTION 3.9" sourceRight="AIRBNB HELP #2909" />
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
                label="AIRBNB PAYMENTS TERMS · CLAUSE"
                fromValue="HOST FUNDS"
                toValue="SECTION 3.9"
                flipFrame={4}
                flipDuration={10}
                tone="ink"
                width={740}
                fontSize={70}
              />
              <SplitFlapCounterNBE
                label="WHO KEEPS INTEREST ON POOLED CASH?"
                fromValue="0% TO HOST"
                toValue="AIRBNB KEEPS"
                flipFrame={12}
                flipDuration={10}
                tone="red"
                width={740}
                fontSize={68}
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
                AIRBNB PAYMENTS TERMS §3.9 · HANDLING OF FUNDS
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
                &ldquo;Airbnb Payments will retain any interest it earns on those investments.&rdquo;
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/vault_wheel_cutout.png"
              tag="100% 1:1 SAFEGUARDED"
              caption="Q2 2026 10-Q: $12.16B held in segregated bank deposits & money-market funds — never spent on ops."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="TERMS §3.9"
              text="Airbnb Payments Terms of Service · Help Article #2909"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b3S3Start} durationInFrames={B3_S3_DUR}>
        <VerticalFullBleedBroll
          src="media/ep41/broll/08_bright_home_office.mp4"
          kicker="LEGAL INTEREST RETENTION"
          headline="KEEPS THE YIELD"
          markerSub="Invested in bank deposits & MMFs."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B3_S3_DUR}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="COMBINED INTEREST SURGE"
            unitLabel="ABNB 10-K"
            bars={[
              { label: "FY24 Peak", value: 818, displayValue: "$818M" },
              { label: "FY25 Combined", value: 705, displayValue: "$705M", isRed: true },
              { label: "FY21 Base", value: 13, displayValue: "$13M" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B3_S3_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 4: b04_loop_turn (721..1034) */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="COMBINED $20B AVG CASH POOL" sourceRight="ABNB FY2025 10-K" />
          <MarkerSplitBar
            title="THE *$20B* YIELD POOL"
            subtitle="FY25 avg combined cash: corp cash + customer float"
            segments={[
              { label: "CORP CASH ($11.4B)", value: 57, displayValue: "57%" },
              { label: "FLOAT ($8.6B)", value: 43, displayValue: "43%", isRed: true },
            ]}
            surface="cream"
            x={SAFE_9X16.left + 8}
            y={376}
            width={SAFE_9X16.width - 16}
            height={356}
            startFrame={-10}
            seed={412}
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
              FY2025 COMBINED INTEREST INCOME · ABNB 10-K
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
                Combined Interest Income (FY25)
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_COLORS.red,
                }}
              >
                $705M
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: NBE_COLORS.ink }}>
                Share of FY25 Operating Income
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: NBE_COLORS.ink }}>
                27.7% ($2.54B)
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/cash_brick_cutout.png"
            tag="COMBINED POOL DISCLOSURE"
            caption="Airbnb reports $705M combined across corporate cash (~$11.4B) and customer funds (~$8.6B avg)."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="ABNB FY25 10-K"
            text="$705M Int. Inc. (28.1% of $2.51B Net Inc.) · 9M 26: $520M"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b4S1Start} durationInFrames={B4_S1_DUR}>
        <VerticalFullBleedBroll
          src="media/ep41/broll/04_resort_pool_umbrellas.mp4"
          kicker="AIRBNB FY2025 FORM 10-K"
          headline="$705M INTEREST"
          markerSub="Corporate cash + customer float combined."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B4_S1_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="27.7% OF OP INCOME"
            sublabel="$705M interest vs $2.54B OpInc!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B4_S1_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b4S2Start} durationInFrames={B4_S2_DUR}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="ANNUAL INTEREST TRAJECTORY" sourceRight="ABNB FY2025 10-K" />
          <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
            <EditorialBarChart
              title="*$705M* ANNUAL YIELD"
              subtitle="Combined interest income (corp cash + float · $M)"
              rows={[
                { label: "FY24 PEAK", value: 818, displayValue: "$818M", note: "Peak rate cycle" },
                { label: "FY25 POOL", value: 705, displayValue: "$705M", isRed: true, note: "28.1% of Net Inc" },
                { label: "FY21 BASE", value: 13, displayValue: "$13M", note: "Near-0% rates" },
                { label: "HOST YIELD", value: 0, displayValue: "$0", note: "Terms §3.9" },
              ]}
              maxValue={900}
              surface="ink"
              framed={false}
              width={SAFE_9X16.width - 12}
              height={510}
              startFrame={-12}
              rowStaggerFrames={4}
              barDurationFrames={12}
              seed={413}
            />
          </div>
          <CutoutSpecimenStrip
            src="media/ep41/key_lockbox_cutout.png"
            tag="0% TO GUEST & HOST"
            caption="Guests pay upfront and hosts wait until check-in + 24h — neither shares the interest yield."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="SEC 10-K · §3.9"
            text="FY21 $13M → FY24 $818M → FY25 $705M (Combined Pool)"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b4S3Start} durationInFrames={B4_S3_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-14}
            surface="crimson"
            eyebrow="AIRBNB PRE-CHECK-IN FLOAT"
            title="$12.22B → $705M"
            sub="You pay in March — Airbnb keeps the yield!"
            sourceRight="ABNB 10-K & Q2 26 10-Q"
            rows={[
              { label: "Q2 2026 Peak Customer Pool", value: "$12.22B (1:1)", accent: true },
              { label: "Host Payout Release Rule", value: "CHECK-IN + 24H" },
              { label: "FY25 Combined Interest", value: "$705M (28% NI)", accent: true },
            ]}
            footer="ABNB FY25 10-K · Q2 26 10-Q · PAYMENTS TERMS §3.9"
            bottomCallout={{
              label: "THE TIMING SPREAD",
              note: "Combined corp cash + customer float earned $705M while hosts earned $0",
              metric: "$705M",
            }}
          >
            <SafeEvidenceStrip badge="PREPAID FLOAT · TERMS §3.9" sourceRight="ABNB SEC FILINGS" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
