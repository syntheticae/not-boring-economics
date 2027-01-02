import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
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
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import {
  EditorialBarChart,
  MarkerDonutChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp41Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH06 = getEp41Chapter("ch06");
const B1 = getBeat(CH06, "b01_not_a_real_bank"); // 0..497 (497f)
const B2 = getBeat(CH06, "b02_rate_cut_gravity"); // 497..975 (478f)
const B3 = getBeat(CH06, "b03_rnpl_self_disruption"); // 975..1421 (446f)
const B4 = getBeat(CH06, "b04_unearned_fee_dip"); // 1421..1915 (494f)
const B5 = getBeat(CH06, "b05_new_debt_era"); // 1915..2393 (478f)

/** Each of 4 disjoint Ch06 B-roll shots runs 160f with a mid-shot overlay shift at f76 (<= 2.7s per visual state). */
const BROLL_SHOT_DUR = 160;

const S1 = sliceSubShots({ ...B1, durationFrames: B1.durationFrames - BROLL_SHOT_DUR }, 135); // [113, 112, 112]
const S2 = sliceSubShots({ ...B2, durationFrames: B2.durationFrames - BROLL_SHOT_DUR }, 135); // [106, 106, 106]
const S3 = sliceSubShots({ ...B3, durationFrames: B3.durationFrames - BROLL_SHOT_DUR }, 135); // [96, 95, 95]
const S4 = sliceSubShots(B4, 135); // [124, 124, 123, 123]
const S5 = sliceSubShots({ ...B5, durationFrames: B5.durationFrames - BROLL_SHOT_DUR }, 135); // [106, 106, 106]

/**
 * 4 unique disjoint Ch06 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch05 or Ch07:
 * B1_S0(160, 09_modern_apartment_facade) + B2_S0(160, 10_urban_facade_sky_pan)
 * + B3_S0(160, 11_aerial_apartment_blocks) + B5_S0(160, 12_aerial_city_rooftops)
 * = 640f (26.7% of 2393f).
 */
export const brollDurationFrames = 640;

export const Ep41Ch06: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + BROLL_SHOT_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + BROLL_SHOT_DUR + 12, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + BROLL_SHOT_DUR + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + BROLL_SHOT_DUR + S2[0].durationFrames + S2[1].durationFrames + 6, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
    { frame: B3.startFrame + BROLL_SHOT_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + BROLL_SHOT_DUR + S3[0].durationFrames + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B4.startFrame + 14, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].durationFrames + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].durationFrames + S4[1].durationFrames + S4[2].durationFrames + 6, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
    { frame: B5.startFrame + BROLL_SHOT_DUR + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B5.startFrame + BROLL_SHOT_DUR + S5[0].durationFrames + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + BROLL_SHOT_DUR + S5[0].durationFrames + S5[1].durationFrames + 6, src: "audio/sfx/paper_snap.wav", volume: 0.18, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        bgmUnderVoVol={0.28}
        totalFrames={CH06.durationFrames}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_not_a_real_bank (0..497, 497f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={BROLL_SHOT_DUR}>
        <SplitFootageDesk
          src="media/ep41/broll/09_modern_apartment_facade.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · WHERE THE FLOAT ENGINE HITS ITS LIMITS"
          badgeText="FENCED VAULT"
          badgeSub="Calling Airbnb a shadow bank is catchy — yet strict safeguarding laws fence it in."
          playbackRate={0.85}
          brightness={1.03}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/marble_bank_cutout.png"
            label="NOT A COMMERCIAL BANK"
            sublabel="Cannot lend deposits into mortgages!"
            position="top-right"
            stickerSize={156}
            startFrame={-6}
            durationFrames={88}
            seed={4161}
          />
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1110}
            y={236}
            width={670}
            height={304}
            label="1:1 LIQUID SAFEGUARDING RULES"
            color={NBE_COLORS.red}
            startFrame={76}
            durationFrames={92}
            seed={4162}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + BROLL_SHOT_DUR + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4161}>
              <SafeKicker label="THE SAFEGUARDING FENCE · LIQUID CUSTODY VS. COMMERCIAL LENDING" tone="red" />
              <MarkerFlowDiagram
                title="STRICT *SAFEGUARDING LAWS* FENCE AIRBNB'S VAULT IN"
                subtitle="Unlike a commercial bank issuing long-term mortgages, Airbnb Payments must hold customer funds 1:1 in liquid accounts"
                layout="horizontal"
                nodes={[
                  { id: "guest", label: "1. GUEST DEPOSIT", sub: "$12.22B Q2 '26 Peak" },
                  { id: "fence", label: "2. LEGAL FENCE", sub: "1:1 Segregated Rule", isRed: true },
                  { id: "liquid", label: "3. G-SIB + MMFs", sub: "Liquid Cash Only" },
                  { id: "nolend", label: "4. ZERO LENDING", sub: "No Mortgages / Risk", isRed: true },
                ]}
                edges={[
                  { from: "guest", to: "fence", label: "CUSTODY WALL", isRed: true },
                  { from: "fence", to: "liquid", label: "100% BACKED" },
                  { from: "liquid", to: "nolend", label: "RATE-BOUND", isRed: true },
                  { from: "nolend", to: "guest", label: "24H CHECK-IN RELEASE" },
                ]}
                surface="cream"
                x={88}
                y={168}
                width={1744}
                height={545}
                startFrame={-12}
                seed={4161}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/marble_bank_cutout.png"
                items={[
                  { label: "COMMERCIAL BANK", value: "LENDS DEPOSITS INTO MORTGAGES" },
                  { label: "AIRBNB PAYMENTS", value: "1:1 G-SIB DEPOSITS + MMFs", accent: true },
                  { label: "YIELD CEILING", value: "ZERO LONG-DURATION RISK", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + BROLL_SHOT_DUR + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4162}>
            <SafeKicker label="REGULATORY BOUNDARY · COMMERCIAL BANK VS. PAYMENT INTERMEDIARY" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 36,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "8px solid rgba(250,250,247,0.72)",
                  padding: "28px 34px",
                  minHeight: 386,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.5 }}>
                    CHARTERED COMMERCIAL BANK
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 10 }}>
                    FRACTIONAL LENDING
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.86)", lineHeight: 1.34, marginTop: 14 }}>
                    Takes checking deposits and locks multi-year yields across 30-year mortgages, corporate loans, and credit portfolios.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  CAN CHASE CREDIT SPREADS &amp; TERM YIELD
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  minHeight: 386,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    AIRBNB PAYMENTS (SAFEGUARDING RULES)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.98, marginTop: 10 }}>
                    1:1 LIQUID CUSTODY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.34, marginTop: 14 }}>
                    Must park 100% of customer cash inside segregated global systemically important banks (G-SIBs) and money market funds.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  ZERO MORTGAGES · ZERO RISKY CREDIT BETS
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/deposit_stack_cutout.png"
              tag="AUDITED SEGREGATION · FY2025 10-K & Q2 2026 10-Q"
              caption="YE25 $6.96B = $4.73B G-SIB bank deposits + $2.16B MMFs + $68M in transit; Q2 '26 $12.22B = $12.16B liquid cash/equiv."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "YE25 G-SIB DEPOSITS", value: "$4.73B (68% OF FLOAT)" },
                { label: "YE25 MONEY MARKETS", value: "$2.16B (31% OF FLOAT)", accent: true },
                { label: "Q2 '26 PEAK BACKING", value: "$12.16B CASH / $12.22B", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + BROLL_SHOT_DUR + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4163}>
            <SafeKicker label="FY2025 10-K BREAKDOWN · 100% SEGREGATED CUSTOMER FUNDS ($6.96B YE25)" tone="red" />
            <MarkerSplitBar
              title="100% LIQUID CUSTODY: *G-SIB* DEPOSITS & *MONEY MARKETS*"
              subtitle="Airbnb FY2025 Form 10-K (Dec 31, 2025 trough): Every dollar of $6.96B customer float sits in short-duration cash"
              segments={[
                { label: "G-SIB Bank Deposits ($4.73B · 68%)", value: 68, displayValue: "$4.73B G-SIB" },
                { label: "Money Market Funds ($2.16B · 31%)", value: 31, displayValue: "$2.16B MMFs", isRed: true },
                { label: "In Transit ($68M · 1%)", value: 1, displayValue: "1%" },
              ]}
              surface="cream"
              x={88}
              y={174}
              width={1744}
              height={320}
              startFrame={-12}
              seed={4163}
            />

            <CutoutSpecimenStrip
              src="media/nbe/vault_wheel_cutout.png"
              tag="SAFE FOR TRAVELERS — EXPOSED TO RATE CUTS"
              caption="Because segregated cash stays strictly overnight and liquid, Airbnb's interest yield re-prices immediately when central banks cut."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/deposit_stack_cutout.png"
              items={[
                { label: "SEGREGATION RATIO", value: "100% DOLLAR-FOR-DOLLAR" },
                { label: "INVESTMENT RISK", value: "CASH & MMFs ONLY", accent: true },
                { label: "LIMIT #1", value: "CENTRAL BANK RATE CYCLES →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_rate_cut_gravity (497..975, 478f) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={BROLL_SHOT_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <SplitFootageDesk
            src="media/ep41/broll/10_urban_facade_sky_pan.mp4"
            mode="fullbleed"
            kicker="LIMIT #1 · CENTRAL BANK RATE-CUT GRAVITY"
            badgeText="-14% INTEREST"
            badgeSub="As benchmark rates eased off peak, annual interest income fell from $818M to $705M."
            playbackRate={0.85}
            brightness={1.04}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/brass_gauge_cutout.png"
              label="BENCHMARK RATE GRAVITY"
              sublabel="Float shrinks fast when rates ease!"
              position="top-right"
              stickerSize={154}
              startFrame={-6}
              durationFrames={88}
              seed={4164}
            />
            <BrollFloatingStatChartNBE
              title="COMBINED INTEREST INCOME"
              unitLabel="SEC 10-K / 10-Q"
              bars={[
                { label: "FY24 Peak Rate Year", value: 818, displayValue: "$818M" },
                { label: "FY25 Rate Cuts (-14%)", value: 705, displayValue: "$705M", isRed: true },
                { label: "9M 2026 (-4% YoY)", value: 520, displayValue: "$520M" },
              ]}
              position="top-right"
              tone="paper"
              startFrame={76}
              durationFrames={92}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + BROLL_SHOT_DUR + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4164}>
              <SafeKicker label="RATE-CYCLE EXPOSURE · ABNB FY2025 10-K & Q3 2026 10-Q" tone="red" />
              <MarkerChart
                title="RATE-CUT GRAVITY: INTEREST FELL *-14%* OFF PEAK"
                subtitle="Combined interest income on corp cash + customer float ($M): FY24 $818M → FY25 $705M (-14%); 9M '26 $520M (-4% vs. $543M)"
                data={[
                  { label: "FY22", value: 186, displayValue: "$186M" },
                  { label: "FY23", value: 721, displayValue: "$721M" },
                  { label: "FY24 Peak", value: 818, displayValue: "$818M" },
                  { label: "FY25 (-14%)", value: 705, displayValue: "$705M", isRed: true },
                  { label: "9M '26 (-4%)", value: 520, displayValue: "$520M" },
                ]}
                maxValue={960}
                surface="cream"
                x={88}
                y={168}
                width={1744}
                height={585}
                startFrame={-24}
                seed={4164}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/brass_gauge_cutout.png"
                items={[
                  { label: "FY24 → FY25 DROP", value: "$818M → $705M (-14%)", accent: true },
                  { label: "9M '25 → 9M '26", value: "$543M → $520M (-4%)" },
                  { label: "ACCOUNTING SCOPE", value: "CORP CASH + CUSTOMER FLOAT" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + BROLL_SHOT_DUR + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4165}>
            <SafeKicker label="WHY YIELD RE-PRICES OVERNIGHT · LIQUIDITY COMPOSITION" tone="red" />
            <MarkerDonutChart
              title="OVERNIGHT LIQUIDITY MEANS *ZERO* RATE LOCK-IN"
              subtitle="FY25 YE customer funds composition (ABNB 10-K): short-term bank & MMF rates track central bank cuts immediately"
              slices={[
                { label: "G-SIB Bank Deposits ($4.73B)", value: 68, displayValue: "68%" },
                { label: "Money Market Funds ($2.16B)", value: 31, displayValue: "31%", isRed: true },
                { label: "Funds in Transit ($68M)", value: 1, displayValue: "1%" },
              ]}
              centerLabel="-14%"
              centerSub="FY25 DROP"
              surface="ink"
              x={88}
              y={170}
              width={1744}
              height={585}
              startFrame={-12}
              seed={4165}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/deposit_stack_cutout.png"
              items={[
                { label: "FY21 FLOOR RATE", value: "JUST $13M TOTAL INTEREST" },
                { label: "FY24 PEAK RATE", value: "$818M COMBINED INTEREST" },
                { label: "RATE RULE", value: "TAILWIND ONLY AT HIGH RATES", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + BROLL_SHOT_DUR + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4166}>
            <SafeKicker label="LIMIT #1 TAKEAWAY · MACRO GRAVITY ON FLOAT YIELD" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "510px 1fr",
                gap: 36,
                alignItems: "stretch",
              }}
            >
              <HeroMetricCard
                tag="FY24 → FY25 INTEREST SLIDE"
                sub="$818M → $705M (-14%)!"
                accent="ink"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  -14%
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderLeft: `10px solid ${NBE_COLORS.ink}`,
                  padding: "30px 36px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 14,
                  boxShadow: "0 20px 44px rgba(0,0,0,0.32)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                  MACRO WIND CAN SHIFT FAST
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12 }}>
                  Float acts like a tailwind only while central bank rates stay elevated.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                  Even bigger than macro rate cuts, Airbnb began disrupting its own upfront cash clock to accelerate bookings.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/brass_gauge_cutout.png"
              tag="OVERNIGHT LIQUIDITY = INSTANT RATE EXPOSURE"
              caption="Segregated bank accounts and money market funds cannot lock in multi-year yields when central banks cut rates."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep41/booking_calendar_cutout.png"
              items={[
                { label: "FY25 INTEREST", value: "$705M (-14% VS. FY24)" },
                { label: "9M 2026 INTEREST", value: "$520M (-4% VS. 9M '25)", accent: true },
                { label: "LIMIT #2 (NEXT)", value: "RESERVE NOW, PAY LATER →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_rnpl_self_disruption (975..1421, 446f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={BROLL_SHOT_DUR}>
        <SplitFootageDesk
          src="media/ep41/broll/11_aerial_apartment_blocks.mp4"
          mode="fullbleed"
          kicker="LIMIT #2 · RESERVE NOW, PAY LATER (US AUG '25 · GLOBAL FEB '26)"
          badgeText="$0 UPFRONT"
          badgeSub="Airbnb launched Reserve Now, Pay Later to win more trips — squeezing its own float."
          playbackRate={0.85}
          brightness={1.05}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep41/booking_calendar_cutout.png"
            label="RESERVE NOW, PAY LATER"
            sublabel="Book eligible trips for $0 upfront!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={88}
            seed={4167}
          />
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={1160}
            y={236}
            width={580}
            height={286}
            label="SELF-DISRUPTED CASH CLOCK"
            color={NBE_COLORS.red}
            startFrame={76}
            durationFrames={92}
            seed={4168}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + BROLL_SHOT_DUR + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4167}>
              <SafeKicker label="THE CHECKOUT TRADEOFF · CLASSIC PREPAYMENT VS. $0 UPFRONT RNPL" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 196,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 36,
                }}
              >
                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderTop: `9px solid ${NBE_COLORS.ink}`,
                    padding: "28px 34px",
                    minHeight: 370,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                      CLASSIC AIRBNB CHECKOUT
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 10 }}>
                      100% PAID AT BOOKING
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.34, marginTop: 14 }}>
                      Guests swipe months ahead of check-in — maximizing Airbnb&apos;s customer-funds vault and unearned booking fees.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, borderTop: "1.5px dashed rgba(17,17,17,0.24)", paddingTop: 12 }}>
                    LONG FLOAT WINDOW · HIGHER CHECKOUT FRICTION
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderTop: `9px solid ${NBE_COLORS.red}`,
                    padding: "28px 34px",
                    minHeight: 370,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                      RESERVE NOW, PAY LATER (US AUG &apos;25 · GLOBAL FEB &apos;26)
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 0.98, marginTop: 10 }}>
                      $0 UPFRONT BOOKING
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.34, marginTop: 14 }}>
                      Travelers lock in eligible trips without paying today — boosting conversion while pushing cash collection close to check-in.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, borderTop: "1.5px dashed rgba(215,38,30,0.34)", paddingTop: 12 }}>
                    +21% Q3 &apos;26 GBV · -16% UNEARNED FEES
                  </div>
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/ep41/booking_calendar_cutout.png"
                tag="GUESTS LOVE KEEPING CASH — THE FLOAT FEELS THE PINCH"
                caption="Choosing growth over upfront cash collection deliberately trades float duration for higher marketplace volume."
                left={88}
                bottom={246}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/contactless_terminal_cutout.png"
                items={[
                  { label: "US LAUNCH", value: "AUGUST 2025 ($0 UPFRONT)" },
                  { label: "GLOBAL ROLLOUT", value: "FEBRUARY 2026", accent: true },
                  { label: "DIRECT EFFECT", value: "CASH ARRIVES LATER", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + BROLL_SHOT_DUR + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4168}>
            <SafeKicker label="THE SELF-DISRUPTION MECHANISM · WHY WINNING BOOKINGS SHRINKS FLOAT" tone="red" />
            <MarkerFlowDiagram
              title="HOW *RNPL* SQUEEZES AIRBNB'S OWN CASH CLOCK"
              subtitle="Airbnb Q3 2026 Form 10-Q: Offering $0 upfront lifted booking growth while delaying unearned-fee cash inflows"
              layout="horizontal"
              nodes={[
                { id: "zero", label: "1. $0 UPFRONT", sub: "RNPL checkout option", isRed: true },
                { id: "gbv", label: "2. +21% GBV", sub: "Guests book faster" },
                { id: "late", label: "3. LATER CHARGE", sub: "Nearer check-in date", isRed: true },
                { id: "dip", label: "4. -16% UNEARNED", sub: "Down to $1.54B Q3 '26" },
              ]}
              edges={[
                { from: "zero", to: "gbv", label: "MORE DEMAND" },
                { from: "gbv", to: "late", label: "DEFERRED PAY", isRed: true },
                { from: "late", to: "dip", label: "SHORTER FLOAT", isRed: true },
                { from: "dip", to: "zero", label: "GROWTH VS. FLOAT" },
              ]}
              surface="ink"
              x={88}
              y={168}
              width={1744}
              height={545}
              startFrame={-12}
              seed={4168}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep41/booking_calendar_cutout.png"
              items={[
                { label: "GUEST BENEFIT", value: "KEEP CASH UNTIL TRIP NEARS" },
                { label: "MARKETPLACE WIN", value: "Q3 '26 GBV JUMPED +21%", accent: true },
                { label: "FLOAT COST", value: "UNEARNED FEES FELL -16%", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + BROLL_SHOT_DUR + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4169}>
            <SafeKicker label="Q3 2026 SPLIT · BOOKINGS SURGED WHILE ADVANCE FEES SHRANK" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="Q3 '26 GROSS BOOKINGS"
              leftValue={21}
              leftPrefix="+"
              leftSuffix="%"
              leftSub="YOY BOOKING SURGE WITH GLOBAL RNPL ROLLOUT"
              unitCount={21}
              unitShape="ticket"
              rightEyebrow="UNEARNED FEES"
              rightStat="-16%"
              rightSub="Fell to $1.54B in Q3 2026!"
              rightCutoutSrc="media/ep41/booking_calendar_cutout.png"
              startFrame={-12}
              slamFrame={12}
              x={88}
              y={178}
              width={1744}
              height={640}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "Q3 '26 GBV GROWTH", value: "+21% YEAR OVER YEAR" },
                { label: "Q3 '26 UNEARNED FEES", value: "$1.54B (-16% YOY)", accent: true },
                { label: "NEXT: SEC PROOF", value: "READ THE Q3 2026 10-Q →", accent: true },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_unearned_fee_dip (1421..1915, 494f) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4170}>
              <SafeKicker label="PRIMARY FILING PROOF · AIRBNB Q3 2026 FORM 10-Q (FILED NOV 5, 2026)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="AIRBNB, INC. FORM 10-Q · Q3 2026 (ENDED SEPT 30, 2026)"
                filingMeta="Liquidity & Unearned Fees — Impact of Reserve Now, Pay Later (US Aug '25 / Global Feb '26)"
                excerptLines={[
                  {
                    text: "Reserve Now, Pay Later lets travelers lock in eligible stays with $0 upfront — pushing cash collection closer to check-in.",
                    highlightPhrase: "$0 upfront",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Even while Q3 2026 Gross Booking Value jumped +21% YoY, unearned fees declined 16% to $1.54 billion ($1,536M).",
                    highlightPhrase: "declined 16% to $1.54 billion",
                    highlightColor: "red",
                    highlightFrame: 26,
                  },
                ]}
                marginNote="+21% GBV yet -16% unearned fees!"
                startFrame={-10}
                x={88}
                y={168}
                width={1184}
                rotationDeg={-0.8}
                seed={4170}
              />

              <div
                style={{
                  position: "absolute",
                  right: 88,
                  top: 186,
                  width: 520,
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#181B22",
                    color: "#FAFAF7",
                    border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                    borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "24px 26px",
                    boxShadow: "0 18px 36px rgba(0,0,0,0.34)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    AUTUMN Q3 2026 10-Q SHIFT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 8 }}>
                    $1.82B → $1.54B
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", marginTop: 10, lineHeight: 1.3 }}>
                    Winning more trips via $0 upfront means Airbnb holds your travel cash for fewer weeks before check-in.
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: "2.5px solid rgba(250,250,247,0.28)",
                    padding: "18px 22px",
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <Img
                    src={staticFile("media/ep41/booking_calendar_cutout.png")}
                    style={{ width: 92, height: 76, objectFit: "contain", flexShrink: 0 }}
                  />
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                      TIMING COMPRESSION
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: "#FAFAF7", marginTop: 3 }}>
                      9M &apos;26 GBV hit $84.15B (+19%) — pacing &gt;$100B/yr.
                    </div>
                  </div>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "Q3 '25 UNEARNED FEES", value: "$1.82B (PRE-GLOBAL RNPL)" },
                  { label: "Q3 '26 UNEARNED FEES", value: "$1.54B (-16% YOY)", accent: true },
                  { label: "Q3 '26 GBV GROWTH", value: "+21% YOY (9M $84.15B)", accent: true },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4171}>
            <SafeKicker label="Q3 2025 VS. Q3 2026 UNEARNED FEES · SEC FORM 10-Q" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 170 }}>
              <EditorialBarChart
                title="UNEARNED FEES FELL *-16%* DESPITE *+21%* GBV GROWTH"
                subtitle="Airbnb Q3 Form 10-Q snapshots ($B): Reserve Now, Pay Later moved service-fee collection closer to check-in"
                rows={[
                  { label: "Q3 2025 Unearned Fees (Pre-Global RNPL)", value: 1.82, displayValue: "$1.82B", note: "Sept 30, 2025" },
                  { label: "Q3 2026 Unearned Fees (Post-Global RNPL)", value: 1.54, displayValue: "$1.54B", isRed: true, note: "-16% YoY · +21% GBV" },
                  { label: "Q3 2026 Customer Funds Held (Post-Summer)", value: 7.42, displayValue: "$7.42B", note: "Down from $12.22B Q2 peak" },
                ]}
                maxValue={8.2}
                surface="cream"
                width={1744}
                height={585}
                startFrame={-24}
                seed={4171}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep41/booking_calendar_cutout.png"
              items={[
                { label: "Q3 '25 UNEARNED", value: "$1.82B" },
                { label: "Q3 '26 UNEARNED", value: "$1.54B (-16% DROP)", accent: true },
                { label: "ROOT CAUSE", value: "RNPL SHIFTS CASH TO CHECK-IN", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4172}>
            <SafeKicker label="STRATEGIC REALITY · BOOKING GROWTH BEATS FLOAT MAXIMIZATION" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 36,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "8px solid rgba(250,250,247,0.72)",
                  padding: "28px 34px",
                  minHeight: 372,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.5 }}>
                    CORE MARKETPLACE PRIZE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 60, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 10 }}>
                    13.4% TAKE RATE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.86)", lineHeight: 1.34, marginTop: 14 }}>
                    Winning an extra booking earns Airbnb ~13.4% in marketplace fees — far larger than a few weeks of money-market interest.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  9M &apos;26 GBV: $84.15B (+19% YOY)
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  minHeight: 372,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    FLOAT DURATION TRADEOFF
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 60, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.98, marginTop: 10 }}>
                    SHORTER HOLD TIME
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.34, marginTop: 14 }}>
                    Every trip booked under Reserve Now, Pay Later compresses advance cash sitting in Airbnb&apos;s treasury before check-in.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  UNEARNED FEES DOWN -16% TO $1.54B
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="LESS ADVANCE CASH PER BOOKING"
              caption="Airbnb willingly gave up float weeks on eligible bookings to keep its $100B+ gross booking engine accelerating."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep41/booking_calendar_cutout.png"
              items={[
                { label: "CONVERSION BOOST", value: "+21% Q3 '26 GBV" },
                { label: "ADVANCE CASH DIP", value: "-16% UNEARNED FEES", accent: true },
                { label: "LIMIT #3 (NEXT)", value: "END OF 0% DEBT ERA →", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4173}>
            <SafeKicker label="THE RNPL PARADOX · MORE BOOKINGS, LESS TIME HOLDING YOUR CASH" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "510px 1fr",
                gap: 36,
                alignItems: "stretch",
              }}
            >
              <HeroMetricCard
                tag="Q3 '26 UNEARNED FEES"
                sub="-16% despite +21% GBV!"
                accent="ink"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  $1.54B
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderLeft: `10px solid ${NBE_COLORS.ink}`,
                  padding: "30px 36px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 14,
                  boxShadow: "0 20px 44px rgba(0,0,0,0.32)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                  BOOKING GROWTH VS. FLOAT CLOCK
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12 }}>
                  Winning more bookings with $0 upfront means Airbnb holds your cash for less time.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                  And right alongside RNPL, Airbnb&apos;s zero-percent debt era officially ended in March 2026.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep41/booking_calendar_cutout.png"
              tag="Q3 2026 FORM 10-Q · RNPL FLOAT COMPRESSION"
              caption="Reserve Now, Pay Later lifted Q3 '26 bookings +21% YoY while pulling unearned fees down -16% to $1.54B."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_clamp_cutout.png"
              items={[
                { label: "LIMIT #1", value: "RATE CUTS (-14% FY25)" },
                { label: "LIMIT #2", value: "RNPL (-16% UNEARNED FEES)", accent: true },
                { label: "LIMIT #3 (NEXT)", value: "$2.5B SENIOR NOTES →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_new_debt_era (1915..2393, 478f) ==================== */}
      <Sequence from={B5.startFrame} durationInFrames={BROLL_SHOT_DUR}>
        <SplitFootageDesk
          src="media/ep41/broll/12_aerial_city_rooftops.mp4"
          mode="fullbleed"
          kicker="LIMIT #3 · MARCH 2026 REFINANCING ($2.5B SENIOR NOTES)"
          badgeText="-$103M EXPENSE"
          badgeSub="0% convertibles matured Mar 2026; new $2.5B senior notes raised 9M '26 interest cost."
          playbackRate={0.85}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/vault_clamp_cutout.png"
            label="0% DEBT ERA ENDED"
            sublabel="Mar '26: $2.5B Senior Notes!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={88}
            seed={4174}
          />
          <BrollFloatingStatChartNBE
            title="9M 2026 NET INTEREST"
            unitLabel="ABNB Q3 '26 10-Q"
            bars={[
              { label: "Combined Interest Income", value: 520, displayValue: "+$520M" },
              { label: "Senior Notes Interest Exp.", value: 103, displayValue: "-$103M" },
              { label: "Net Interest Surplus", value: 417, displayValue: "+$417M", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={76}
            durationFrames={92}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B5.startFrame + BROLL_SHOT_DUR + S5[0].startFrame} durationInFrames={S5[0].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4174}>
              <SafeKicker label="THE NEW DEBT ERA · MARCH 2026 $2.5B SENIOR NOTES (Q3 2026 10-Q)" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/nbe/vault_clamp_cutout.png"
                cutoutWidth={366}
                rotationDeg={-3}
                x={204}
                y={204}
                arrowColor={NBE_SURFACES.ink.accentText}
                noteColor="#FAFAF7"
                startFrame={-12}
                callouts={[
                  {
                    fromX: 1100,
                    fromY: 274,
                    toX: 615,
                    toY: 326,
                    label: "MAR '26: $2.5B SENIOR NOTES",
                    noteX: 1130,
                    noteY: 232,
                    curveOffset: -18,
                    startFrame: -10,
                  },
                  {
                    fromX: 1100,
                    fromY: 462,
                    toX: 625,
                    toY: 466,
                    label: "9M '26 EXPENSE: -$103M",
                    noteX: 1130,
                    noteY: 420,
                    curveOffset: -4,
                    startFrame: -6,
                  },
                  {
                    fromX: 1100,
                    fromY: 644,
                    toX: 610,
                    toY: 590,
                    label: "NET SURPLUS STILL +$417M",
                    noteX: 1130,
                    noteY: 602,
                    curveOffset: 16,
                    startFrame: -2,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/vault_wheel_cutout.png"
                items={[
                  { label: "MATURED MAR 15, '26", value: "$2.0B 0% CONVERTIBLES" },
                  { label: "ISSUED MAR 16, '26", value: "$2.5B SENIOR NOTES", accent: true },
                  { label: "9M '26 NET INTEREST", value: "+$520M - $103M = +$417M", accent: true },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B5.startFrame + BROLL_SHOT_DUR + S5[1].startFrame} durationInFrames={S5[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4175}>
            <SafeKicker label="9M 2026 INTEREST BRIDGE · ABNB Q3 2026 FORM 10-Q" tone="red" />
            <MarkerWaterfallChart
              title="EVEN WITH NEW NOTES: *+$417M* NET INTEREST IN 9M '26"
              subtitle="Airbnb Q3 2026 Form 10-Q (Jan–Sept 2026): $520M combined interest income minus $103M senior-note interest expense"
              steps={[
                { label: "9M '26 Int. Income", delta: 520, displayValue: "+$520M", kind: "start" },
                { label: "Senior Notes Cost", delta: -103, displayValue: "-$103M", kind: "negative" },
                { label: "9M '26 Net Surplus", delta: 417, displayValue: "+$417M", kind: "total", isRed: true },
              ]}
              surface="cream"
              x={88}
              y={170}
              width={1744}
              height={585}
              startFrame={-20}
              seed={4175}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_clamp_cutout.png"
              items={[
                { label: "FY25 INTEREST EXP", value: "~$2M (0% CONVERTIBLES)" },
                { label: "9M '26 INTEREST EXP", value: "-$103M ($2.5B NOTES)", accent: true },
                { label: "9M '26 NET INTEREST", value: "+$417M POSITIVE SURPLUS", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + BROLL_SHOT_DUR + S5[2].startFrame} durationInFrames={S5[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4176}>
            <SafeKicker label="CHAPTER 06 SYNTHESIS · POSITIVE SURPLUS WITH REAL TRADE-OFFS" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "510px 1fr",
                gap: 36,
                alignItems: "stretch",
              }}
            >
              <HeroMetricCard
                tag="9M '26 NET INTEREST"
                sub="+$520M inc vs. -$103M exp!"
                accent="ink"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  +$417M
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderLeft: `10px solid ${NBE_COLORS.ink}`,
                  padding: "30px 36px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 14,
                  boxShadow: "0 20px 44px rgba(0,0,0,0.32)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                  REAL LIMITS — REAL ADVANTAGE
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12 }}>
                  Net interest stays firmly positive, yet the free-money cushion now carries real trade-offs.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                  Step back from the tables in Chapter 07 to see why payment timing rewires modern digital platforms.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/vault_wheel_cutout.png"
              tag="NEXT IN CHAPTER 07 · THE HIDDEN ECONOMICS OF PAYMENT TIMING"
              caption="Combining a 13.4% software marketplace with negative working capital turns growth itself into a cash generator."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_clamp_cutout.png"
              items={[
                { label: "RATE CUTS", value: "-14% FY25 · -4% 9M '26" },
                { label: "RNPL SELF-DISRUPTION", value: "-16% UNEARNED FEES" },
                { label: "CHAPTER 07", value: "PAYMENT-TIMING BLUEPRINT →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
