import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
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
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { UnitMarginLadderBoard } from "../../../components/nbe/UnitMarginLadderBoard";
import { buildVerticalBlooms, buildVerticalSfx, getEp38Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp38Vertical("short2");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..108 (108f)
const B2 = getVBeat(CLIP, "b02_shipped_less_made_more"); // 108..421 (313f)
const B3 = getVBeat(CLIP, "b03_allocation_ladder"); // 421..1043 (622f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 1043..1215 (172f)

// Beat 1 (108f): 2 tight hook shots aligned on "lose 84% / to past owners?" (all <= 64f / 2.13s)
const B1_S0_DUR = 64; // 0..64 (broll_02_showroom_coupe + BrollStickerPopupNBE red_supercar_cutout)
const B1_S1_DUR = B1.durationFrames - B1_S0_DUR; // 44f: 64..108 (crimson 84% TO PAST OWNERS slab)

// Beat 2 (313f): 3 crisp alternating shots aligned to "-112 fewer", "margins toward 30%", "volume dips" (all <= 105f / 3.50s)
const B2_S0_DUR = 105; // 108..213 (broll_10_italy_aerial: -112 FEWER CARS SHIPPED)
const B2_S1_DUR = 104; // 213..317 (ink SplitFlapCounterNBE: 13,752 -> 13,640 & 29.5% -> 30.2% EBIT)
const B2_S2_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR; // 104f: 317..421 (cream SHIPPED LESS, MADE MORE slab)

// Beat 3 (622f): 7 tightly paced shots showcasing 2028 waitlist, repeat-owner chart, Purosangue <20% split bar & resale moat (all <= 105f / 3.50s)
const B3_S0_DUR = 105; // 421..526 (broll_01_sports_cars_lineup: 2028 ORDER BOOK · 2+ YRS)
const B3_S1_DUR = 88; // 526..614 (cream EditorialBarChart: FY23 74%, FY24 81%, FY25 84%, MULTI-CAR 56%)
const B3_S2_DUR = 82; // 614..696 (ink VerticalForensicSlab: 56% MULTI-CAR COLLECTORS)
const B3_S3_DUR = 104; // 696..800 (broll_03_coastal_coupe: PUROSANGUE LIFECYCLE CAP)
const B3_S4_DUR = 74; // 800..874 (ink MarkerSplitBar: PUROSANGUE CAP < 20% vs 80%+ CORE & ICONA)
const B3_S5_DUR = 100; // 874..974 (broll_08_bespoke_stitching: 100% PERSONALIZED · RESALE MOAT)
const B3_S6_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR - B3_S2_DUR - B3_S3_DUR - B3_S4_DUR - B3_S5_DUR; // 69f: 974..1043 (cream CutoutStage tailor_swatch_cutout.png)

// Beat 4 (172f): 2 crisp loop-turn shots featuring native unscaled UnitMarginLadderBoard (all <= 94f / 3.13s; ZERO promo end-card)
const B4_S0_DUR = 94; // 1043..1137 (cream HERO UnitMarginLadderBoard width={760} compact="vertical")
const B4_S1_DUR = B4.durationFrames - B4_S0_DUR; // 78f: 1137..1215 (ink settled summary slab)

/**
 * Strictly disjoint Short 2 B-roll pool (ONLY broll_02, broll_10, broll_01, broll_03, broll_08; 1 mount each, zero overlap with Short 1):
 * B1_S0(64, broll_02) + B2_S0(105, broll_10) + B3_S0(105, broll_01) + B3_S3(104, broll_03) + B3_S5(100, broll_08)
 * = 478f (39.3% of 1215f; combined with Short 1 30.9% = 35.2% average).
 */
export const brollDurationFrames = 478;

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

export const Ep38Short2Vertical: React.FC = () => {
  const b1S1Start = B1.startFrame + B1_S0_DUR;

  const b2S1Start = B2.startFrame + B2_S0_DUR;
  const b2S2Start = b2S1Start + B2_S1_DUR;

  const b3S1Start = B3.startFrame + B3_S0_DUR;
  const b3S2Start = b3S1Start + B3_S1_DUR;
  const b3S3Start = b3S2Start + B3_S2_DUR;
  const b3S4Start = b3S3Start + B3_S3_DUR;
  const b3S5Start = b3S4Start + B3_S4_DUR;
  const b3S6Start = b3S5Start + B3_S5_DUR;

  const b4S1Start = B4.startFrame + B4_S0_DUR;

  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: b1S1Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b2S1Start + 8, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 16 },
    { frame: b2S2Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: b3S1Start + 2, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 16 },
    { frame: b3S2Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b3S4Start + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b3S6Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: b4S1Start + 2, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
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
          { startFrame: 398, endFrame: 416, fadeFrames: 4 },
          { startFrame: 1016, endFrame: 1034, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..108) */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep38/broll/broll_02_showroom_coupe.mp4"
          kicker="FERRARI FY25 FORM 20-F"
          headline="84% TAKEN"
          markerSub="Past owners claim nearly every build slot."
          startFrom={0}
          objectPosition="48% center"
          durationFrames={B1_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep38/red_supercar_cutout.png"
            label="84% TO PAST OWNERS"
            sublabel="Cash alone isn't enough!"
            position="bottom-left"
            stickerSize={126}
            vertical
            startFrame={-6}
            durationFrames={B1_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b1S1Start} durationInFrames={B1_S1_DUR}>
        <VerticalForensicSlab
          revealStartFrame={-14}
          surface="crimson"
          eyebrow="THE MARANELLO GATEKEEPER"
          title="84% TO PAST OWNERS"
          sub="Cash alone isn't enough to buy a new Ferrari!"
          sourceRight="RACE FY25 FORM 20-F"
          rows={[
            { label: "Sales to Existing Owners (FY25)", value: "~84% OF SHIPMENTS", accent: true },
            { label: "Multi-Ferrari Collectors", value: "~56% OF ALL CARS", accent: true },
            { label: "Factory Order Book", value: "2+ YRS (INTO 2028)" },
          ]}
          footer="FERRARI N.V. FY25 FORM 20-F · Q3 / 9M 2026 FORM 6-K"
          bottomCallout={{
            label: "CASH ALONE ISN'T ENOUGH",
            note: "Buyers climb an ownership ladder before top allocations",
            metric: "84%",
          }}
        >
          <SafeEvidenceStrip badge="84% TO PAST OWNERS · CASH ISN'T ENOUGH" sourceRight="RACE FY25 FORM 20-F" />
        </VerticalForensicSlab>
      </Sequence>

      {/* Beat 2: b02_shipped_less_made_more (108..421) */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep38/broll/broll_10_italy_aerial.mp4"
          kicker="MARANELLO · FY25 FORM 20-F"
          headline="-112 FEWER CARS"
          markerSub="Shipments fell — yet margins climbed to 30%."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B2_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/car_key_fob_cutout.png"
            label="-112 FEWER CARS SHIPPED"
            sublabel="13,752 → 13,640 (-0.8%)!"
            position="bottom-left"
            stickerSize={106}
            vertical
            startFrame={-6}
            durationFrames={B2_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* SplitFlapCounterNBE on ink: 13,752 -> 13,640 & 29.5% -> 30.2% EBIT */}
      <Sequence from={b2S1Start} durationInFrames={B2_S1_DUR}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="13,752 → 13,640 · 29.5% → 30.2%" sourceRight="RACE 20-F · 9M 26 6-K" />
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
              label="FERRARI ANNUAL SHIPMENTS (FY24 → FY25)"
              fromValue="13,752 CARS"
              toValue="13,640 CARS"
              flipFrame={8}
              flipDuration={10}
              tone="ink"
              width={740}
              fontSize={76}
            />
            <SplitFlapCounterNBE
              label="AUDITED EBIT MARGIN (FY25 → 9M 2026)"
              fromValue="29.5% EBIT"
              toValue="30.2% EBIT"
              flipFrame={18}
              flipDuration={10}
              tone="red"
              width={740}
              fontSize={76}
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
              SHIPPED LESS · MADE MORE (SEC AUDITED)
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
              FY25 deliveries dipped -112 units (-0.8%), yet revenue jumped +7.0% and operating profit surged +11.8%.
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/ep38/red_supercar_cutout.png"
            tag="9M 2026: -3.0% VOL · +7% EBIT"
            caption="Even when quarterly deliveries dip, higher mix and personalization lift margins past 30%."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="SEC 20-F / 6-K"
            text="FY25 €2,110M EBIT (29.52%) · 9M 26 €1,716M (30.20%)"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b2S2Start} durationInFrames={B2_S2_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-12}
            surface="cream"
            eyebrow="WHY FERRARI DOESN'T PANIC"
            title="SHIPPED LESS · MADE MORE"
            sub="Most carmakers panic when volume dips — Maranello expands!"
            sourceRight="RACE FY25 20-F · 9M 26"
            rows={[
              { label: "FY25 Shipments Delta", value: "-112 CARS (-0.8%)" },
              { label: "FY25 Revenue & EBIT Jump", value: "+7.0% REV · +11.8% EBIT", accent: true },
              { label: "9M 2026 Operating Margin", value: "30.20% (FROM 29.52%)", accent: true },
            ]}
            footer="FERRARI FY25 FORM 20-F · Q3 / 9M 2026 FORM 6-K"
            bottomCallout={{
              label: "ANTI-VOLUME ECONOMICS",
              note: "Fixed-cost mass OEMs bleed when factory runs slow",
              metric: "30.2%",
            }}
          >
            <SafeEvidenceStrip badge="13,752 → 13,640 · 30.2% EBIT" sourceRight="RACE FORM 20-F · 6-K" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 3: b03_allocation_ladder (421..1043) */}
      {/* Sub 1: broll_01_sports_cars_lineup (2028 ORDER BOOK · 2+ YRS) */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep38/broll/broll_01_sports_cars_lineup.mp4"
          kicker="ORDER BOOK · NOV 2026 6-K"
          headline="2028 WAITLIST"
          markerSub="Buyer demand fills production 2+ years ahead."
          startFrom={0}
          objectPosition="55% center"
          durationFrames={B3_S0_DUR}
          brightness={1.05}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/queue_dispenser_cutout.png"
            label="2028 ORDER BOOK · 2+ YRS"
            sublabel="Sold out years before build!"
            position="bottom-left"
            stickerSize={108}
            vertical
            startFrame={-6}
            durationFrames={B3_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Sub 2A: EditorialBarChart on cream (FY23 74%, FY24 81%, FY25 84%, MULTI-CAR 56%) */}
      <Sequence from={b3S1Start} durationInFrames={B3_S1_DUR}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="REPEAT OWNER SHARE · 20-F" sourceRight="RACE FY23–25 20-F" />
          <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 364 }}>
            <EditorialBarChart
              title="PAST OWNERS TAKE *84%*"
              subtitle="Share of new Ferrari deliveries to existing & multi-car owners"
              rows={[
                { label: "FY23 REPEAT", value: 74, displayValue: "74%", note: "Existing clients" },
                { label: "FY24 REPEAT", value: 81, displayValue: "81%", note: "+7 pts YoY" },
                { label: "FY25 REPEAT", value: 84, displayValue: "84%", isRed: true, note: "SEC Form 20-F" },
                { label: "MULTI-CAR", value: 56, displayValue: "56%", note: "2+ Ferraris owned" },
              ]}
              maxValue={100}
              surface="cream"
              framed={false}
              width={SAFE_9X16.width - 12}
              height={530}
              startFrame={-10}
              rowStaggerFrames={5}
              barDurationFrames={14}
              seed={385}
            />
          </div>
          <CutoutSpecimenStrip
            src="media/ep38/red_supercar_cutout.png"
            tag="90K ACTIVE CLIENTS"
            caption="Existing Ferrari clients climbed from 74% (FY23) to 81% (FY24) and ~84% (FY25)."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="SEC 20-F"
            text="RACE FY25 20-F: ~84% Existing Owners · ~56% Multi-Ferrari"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Sub 2B: VerticalForensicSlab on ink (56% MULTI-CAR GARAGES) */}
      <Sequence from={b3S2Start} durationInFrames={B3_S2_DUR}>
        <VerticalForensicSlab
          revealStartFrame={-12}
          surface="ink"
          eyebrow="THE ALLOCATION LADDER · 20-F"
          title="56% MULTI-CAR GARAGES"
          sub="Over half of every year's builds go to repeat collectors!"
          sourceRight="RACE FY25 20-F · CMD"
          rows={[
            { label: "Existing Owners (FY23 → FY25)", value: "74% → 81% → 84%", accent: true },
            { label: "Multi-Ferrari Collectors", value: "40% → 48% → 56%", accent: true },
            { label: "Active Client Pyramid (CMD)", value: "90K CLIENTS · 400M FANS" },
          ]}
          footer="FERRARI FY25 FORM 20-F · 2025 CAPITAL MARKETS DAY FORM 6-K"
          bottomCallout={{
            label: "LOYALTY FILTER",
            note: "Repeat ownership keeps allocations inside proven garages",
            metric: "56%",
          }}
        >
          <SafeEvidenceStrip badge="ALLOCATION LADDER · 56% COLLECTORS" sourceRight="RACE FY25 FORM 20-F" />
        </VerticalForensicSlab>
      </Sequence>

      {/* Sub 3A: broll_03_coastal_coupe (PUROSANGUE CAP) */}
      <Sequence from={b3S3Start} durationInFrames={B3_S3_DUR}>
        <VerticalFullBleedBroll
          src="media/ep38/broll/broll_03_coastal_coupe.mp4"
          kicker="CMD MODEL CAP RULE · 6-K"
          headline="PUROSANGUE CAP"
          markerSub="Ferrari refused easy four-door volume."
          startFrom={0}
          objectPosition="48% center"
          durationFrames={B3_S3_DUR}
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="LIFECYCLE VOLUME CAPS"
            unitLabel="CMD FORM 6-K"
            bars={[
              { label: "Core Sports & GT", value: 65, displayValue: "65%+" },
              { label: "Purosangue Cap", value: 20, displayValue: "< 20%", isRed: true },
              { label: "Special & Icona", value: 15, displayValue: "< 15%" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B3_S3_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Sub 3B: MarkerSplitBar on ink (PUROSANGUE CAP < 20% vs 80%+ CORE & ICONA) */}
      <Sequence from={b3S4Start} durationInFrames={B3_S4_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="PUROSANGUE CAP < 20% · CMD 6-K" sourceRight="RACE CMD FORM 6-K" />
            <MarkerSplitBar
              title="PUROSANGUE CAPPED *BELOW 20%*"
              subtitle="Lifecycle shipment quota split (Capital Markets Day Form 6-K)"
              segments={[
                { label: "PUROSANGUE CAP", value: 20, displayValue: "<20%", isRed: true },
                { label: "CORE, SPECIAL & ICONA", value: 80, displayValue: "80%+" },
              ]}
              surface="ink"
              x={SAFE_9X16.left + 8}
              y={376}
              width={SAFE_9X16.width - 16}
              height={360}
              startFrame={-10}
              seed={386}
            />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 766,
                width: SAFE_9X16.width - 16,
                backgroundColor: "#14161C",
                border: "2.5px solid rgba(250,250,247,0.3)",
                borderLeft: `8px solid ${NBE_SURFACES.ink.accentText}`,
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
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                STRICT MODEL-MIX GUARDRAILS · FORM 6-K
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginTop: 10,
                  borderBottom: "1.5px dashed rgba(255,255,255,0.22)",
                  paddingBottom: 8,
                }}
              >
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                  Four-Door Purosangue Ceiling
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  UNDER 20% CAP
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                  Icona & Supercar Tier (F80: 799)
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FAFAF7" }}>
                  UNDER 5% SHARE
                </span>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/vault_clamp_cutout.png"
              tag="FOUNDER'S LAW · VERBATIM"
              caption="Special Series stay ~10% and Icona/Supercars under 5% so easy volume never floods the market."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="CMD 6-K"
              text="Purosangue < 20% Lifecycle Cap · F80 Capped at 799 Units"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Sub 4A: broll_08_bespoke_stitching (RESALE PROTECTION MOAT) */}
      <Sequence from={b3S5Start} durationInFrames={B3_S5_DUR}>
        <VerticalFullBleedBroll
          src="media/ep38/broll/broll_08_bespoke_stitching.mp4"
          kicker="100% PERSONALIZED · ~20% MIX"
          headline="PROTECT RESALE"
          markerSub="Caps & bespoke craft defend collector values."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B3_S5_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep38/tailor_swatch_cutout.png"
            label="RESALE PROTECTION MOAT"
            sublabel="100% bespoke · ~20% mix!"
            position="bottom-left"
            stickerSize={116}
            vertical
            startFrame={-6}
            durationFrames={B3_S5_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Sub 4B: CutoutStage (tailor_swatch_cutout.png — RESALE PROTECTION MOAT) */}
      <Sequence from={b3S6Start} durationInFrames={B3_S6_DUR}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="RESALE PROTECTION MOAT" sourceRight="RACE FY25 FORM 20-F" />
          <CutoutStage
            mode="callout-pin"
            cutoutSrc="media/ep38/tailor_swatch_cutout.png"
            x={104}
            y={412}
            cutoutWidth={246}
            rotationDeg={-4}
            startFrame={-10}
            arrowColor={NBE_COLORS.red}
            noteColor={NBE_COLORS.ink}
            callouts={[
              {
                label: "RESALE\nMOAT",
                noteX: 472,
                noteY: 422,
                fromX: 454,
                fromY: 470,
                toX: 350,
                toY: 482,
                curveOffset: -18,
                startFrame: -10,
              },
              {
                label: "100%\nBESPOKE",
                noteX: 472,
                noteY: 594,
                fromX: 454,
                fromY: 640,
                toX: 344,
                toY: 582,
                curveOffset: 20,
                startFrame: -6,
              },
            ]}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 848,
              width: SAFE_9X16.width - 16,
              backgroundColor: "#14161C",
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
                color: NBE_SURFACES.ink.accentText,
              }}
            >
              RESALE PROTECTION INFRASTRUCTURE · 20-F
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginTop: 10,
                borderBottom: "1.5px dashed rgba(255,255,255,0.22)",
                paddingBottom: 8,
              }}
            >
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                Uniquely Personalized Builds
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                100% (~20% MIX)
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                Factory Service & Approved CPO
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FAFAF7" }}>
                7-YR · 24-MO CPO
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/cpo_wax_seal_cutout.png"
            tag="20-F RISK FACTOR AUDIT"
            caption="Ferrari's own 20-F warns oversupply erodes collectible resale values and brand exclusivity."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="RACE 20-F"
            text="Classiche · 24-Mo Approved CPO · 7-Yr Maintenance"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 4: b04_loop_turn (1043..1215) — HERO native unscaled UnitMarginLadderBoard compact="vertical" + settled summary (ZERO promo spam) */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="SAYING NO PROTECTS 30% MARGINS" sourceRight="RACE FY25 20-F · 9M 26" />
            <MotionHold seed={387}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 24,
                  top: 350,
                  width: 760,
                }}
              >
                <UnitMarginLadderBoard
                  width={760}
                  compact="vertical"
                  startFrame={-20}
                  stampFrame={8}
                  modelBadge="ALLOCATION MOAT"
                  sourceTag="RACE FY25 20-F · 9M 26 6-K · CMD"
                  headline="Saying No Protects *30% Margins*"
                  stampLabel="84% REPEAT OWNERS"
                  stampSub="56% MULTI-FERRARI"
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b4S1Start} durationInFrames={B4_S1_DUR}>
        <VerticalForensicSlab
          revealStartFrame={-20}
          surface="ink"
          eyebrow="SCARCITY DISCIPLINE · AUDIT"
          title="SAYING NO = 30% EBIT"
          sub="Capping supply protects resale — and luxury pricing power!"
          sourceRight="RACE FY25 20-F · 6-K"
          rows={[
            { label: "Sales to Past Ferrari Owners", value: "84% (56% MULTI-CAR)", accent: true },
            { label: "Purosangue Lifecycle Cap", value: "< 20% OF SHIPMENTS" },
            { label: "Operating Margin (FY25 → 9M 26)", value: "29.5% → 30.2% EBIT", accent: true },
          ]}
          footer="FERRARI N.V. FY25 FORM 20-F · Q3 / 9M 2026 FORM 6-K · CMD 6-K"
          bottomCallout={{
            label: "FOUNDER'S LAW",
            note: "Sell one car less than the market demands",
            metric: "84%",
          }}
        >
          <SafeEvidenceStrip badge="SAYING NO = 30% MARGINS · 84% REPEAT" sourceRight="RACE FORM 20-F · 6-K" />
        </VerticalForensicSlab>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
