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
import { AsymmetricDecoyMenuBoard } from "../../../components/nbe/AsymmetricDecoyMenuBoard";
import { ConcessionDecoyCounterDiorama } from "../components/ConcessionDecoyCounterDiorama";
import { buildVerticalBlooms, buildVerticalSfx, getEp40Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp40Vertical("short1");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..116 (116f)
const B2 = getVBeat(CLIP, "b02_menu_trap"); // 116..463 (347f)
const B3 = getVBeat(CLIP, "b03_concession_engine"); // 463..868 (405f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 868..1037 (169f)

// Beat 1 (116f): Hook — "Why do you pay more after skipping medium popcorn at $7?"
const B1_S0_DUR = 61; // 0..61 (broll_01 popping golden popcorn + popcorn_tub_cutout)
const B1_S1_DUR = B1.durationFrames - B1_S0_DUR; // 55f: 61..116 (ink SKIP $7 → PAY $7.50 slab)

// Beat 2 (347f): Menu Trap — "$3 small / $7 medium / $7.50 large — almost nobody orders medium, yet kept on every sign"
const B2_S0_DUR = 92; // 116..208 (broll_02 cinema popcorn machine + BrollFloatingStatChartNBE)
const B2_S1_DUR = 84; // 208..292 (cream ThermalReceipt $3.00 / $7.00 / $7.50 ladder)
const B2_S2_DUR = 93; // 292..385 (broll_16 sunlit multiplex counter + menu_stamp_cutout)
const B2_S3_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR - B2_S2_DUR; // 78f: 385..463 (ink SplitFlapCounterNBE +$4.00 jump vs +$0.50 upgrade)

// Beat 3 (405f): Concession Engine — AsymmetricDecoyMenuBoard width=760 compact="vertical", Cinemark 80.4% vs 43.2% GM
const B3_S0_DUR = 103; // 463..566 (cream HERO native unscaled AsymmetricDecoyMenuBoard width={760} compact="vertical" at top: 368)
const B3_S1_DUR = 94; // 566..660 (broll_14 golden corn cobs & kernels + cash_brick_cutout)
const B3_S2_DUR = 60; // 660..720 (ink MarkerSplitBar 80.4% Gross Profit vs 19.6% Supplies)
const B3_S3_DUR = 90; // 720..810 (broll_03 cinema film projector + BrollFloatingStatChartNBE 80.4% vs 43.2% GM)
const B3_S4_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR - B3_S2_DUR - B3_S3_DUR; // 58f: 810..868 (cream EditorialBarChart $986.7M snack GP vs $667.7M ticket GP)

// Beat 4 (169f): Loop Turn — Bright Studio 3D ConcessionDecoyCounterDiorama cameo + settled crimson payoff slab
const B4_S0_DUR = 94; // 868..962 (cream GraphPaperDesk + ConcessionDecoyCounterDiorama 9:16 cameo)
const B4_S1_DUR = B4.durationFrames - B4_S0_DUR; // 75f: 962..1037 (crimson settled SKIP $7 → 80.4% GM slab)

/**
 * Strictly disjoint Short 1 B-roll pool (ONLY broll_01, broll_02, broll_03, broll_14, broll_16; 1 mount each, zero overlap with Short 2):
 * B1_S0(61, broll_01) + B2_S0(92, broll_02) + B2_S2(93, broll_16) + B3_S1(94, broll_14) + B3_S3(90, broll_03)
 * = 430f (41.5% of 1037f).
 */
export const brollDurationFrames = 430;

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

export const Ep40Short1Vertical: React.FC = () => {
  const b1S1Start = B1.startFrame + B1_S0_DUR;

  const b2S1Start = B2.startFrame + B2_S0_DUR;
  const b2S2Start = b2S1Start + B2_S1_DUR;
  const b2S3Start = b2S2Start + B2_S2_DUR;

  const b3S1Start = B3.startFrame + B3_S0_DUR;
  const b3S2Start = b3S1Start + B3_S1_DUR;
  const b3S3Start = b3S2Start + B3_S2_DUR;
  const b3S4Start = b3S3Start + B3_S3_DUR;

  const b4S1Start = B4.startFrame + B4_S0_DUR;

  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: b1S1Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 16 },
    { frame: b2S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 18 },
    { frame: b2S3Start + 8, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: b3S2Start + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b3S4Start + 2, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b4S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 441, endFrame: 457, fadeFrames: 4 },
          { startFrame: 846, endFrame: 861, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..116) */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep40/broll/broll_01.mp4"
          kicker="CONCESSION PRICING TRAP"
          headline="SKIP $7, PAY MORE"
          markerSub="Why the middle cup is built to lose."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B1_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep40/popcorn_tub_cutout.png"
            label="$7 MEDIUM DECOY"
            sublabel="Pushes buyers to $7.50!"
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
          eyebrow="THEATER MENU ARCHITECTURE"
          title="SKIP $7 → PAY $7.50"
          sub="The middle cup makes Large feel like a steal!"
          sourceRight="MENU AUDIT · CNK 10-K"
          rows={[
            { label: "Small Popcorn (Entry)", value: "$3.00 CUP" },
            { label: "Medium Popcorn (Decoy)", value: "$7.00 (+$4.00)", accent: true },
            { label: "Large Popcorn (Target)", value: "$7.50 (+$0.50)", accent: true },
          ]}
          footer="ILLUSTRATIVE THEATER MENU · CINEMARK FY2025 FORM 10-K"
          bottomCallout={{
            label: "THE 50¢ UPGRADE NUDGE",
            note: "A $4 leap to Medium shrinks the step to Large down to 50¢",
            metric: "+$0.50",
          }}
        >
          <SafeEvidenceStrip badge="SKIP $7 MEDIUM → BUY $7.50 TUB" sourceRight="MENU AUDIT · CNK 10-K" />
        </VerticalForensicSlab>
      </Sequence>

      {/* Beat 2: b02_menu_trap (116..463) */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep40/broll/broll_02.mp4"
          kicker="ILLUSTRATIVE THEATER SIGN"
          headline="$3 · $7 · $7.50"
          markerSub="Medium climbs right near the ceiling."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B2_S0_DUR}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="POPCORN MENU LADDER"
            unitLabel="ILLUSTRATIVE"
            bars={[
              { label: "Large Target Tub", value: 7.5, displayValue: "$7.50", isRed: true },
              { label: "Medium Decoy Cup", value: 7.0, displayValue: "$7.00" },
              { label: "Small Entry Cup", value: 3.0, displayValue: "$3.00" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B2_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S1Start} durationInFrames={B2_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="ILLUSTRATIVE 3-TIER MENU GAP" sourceRight="THEATER PRICING LADDER" />
            <ThermalReceipt
              header="MULTIPLEX CONCESSION SIGN"
              subHeader="ILLUSTRATIVE 3-TIER POPCORN MENU"
              items={[
                {
                  label: "SMALL POPCORN",
                  price: "$3.00",
                  sublabel: "Frugal entry baseline tier",
                },
                {
                  label: "MEDIUM DECOY",
                  price: "$7.00",
                  sublabel: "+$4.00 jump above Small · almost 0 orders",
                },
                {
                  label: "LARGE TARGET TUB",
                  price: "$7.50",
                  sublabel: "Only +$0.50 above Medium · feels effortless",
                },
              ]}
              footer="MEDIUM ANCHORS THE CEILING SO LARGE READS AS A BARGAIN"
              highlightIndex={2}
              highlightStartFrame={-4}
              circleIndex={1}
              circleStartFrame={6}
              printStartFrame={-18}
              framesPerLine={3}
              x={SAFE_9X16.left + 48}
              y={372}
              width={720}
              rotationDeg={-1.1}
              showBarcode
            />
            <CutoutSpecimenStrip
              src="media/ep40/popcorn_tub_cutout.png"
              tag="50-CENT STEP ILLUSION"
              caption="Medium climbs $4 above Small, compressing the final upgrade to Large down to 50 cents."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="MENU BENCHMARK"
              text="Illustrative $3/$7/$7.50 · NatGeo Field Demo ($3/$6.50/$7)"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b2S2Start} durationInFrames={B2_S2_DUR}>
        <VerticalFullBleedBroll
          src="media/ep40/broll/broll_16.mp4"
          kicker="ZERO-DEMAND MIDDLE TIER"
          headline="STILL PRINTED"
          markerSub="Nobody buys medium — yet it stays live."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B2_S2_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep40/menu_stamp_cutout.png"
            label="BUILT NOT TO SELL"
            sublabel="Kept on every sign on purpose!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B2_S2_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S3Start} durationInFrames={B2_S3_DUR}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="ASYMMETRIC STEP COMPRESSION" sourceRight="SIMONSON 1989 · HUBER '82" />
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
              label="SMALL → MEDIUM JUMP (ILLUSTRATIVE)"
              fromValue="$3.00 CUP"
              toValue="+$4.00 STEP"
              flipFrame={6}
              flipDuration={10}
              tone="ink"
              width={740}
              fontSize={72}
            />
            <SplitFlapCounterNBE
              label="MEDIUM → LARGE UPGRADE NUDGE"
              fromValue="$7.00 CUP"
              toValue="+$0.50 TUB"
              flipFrame={14}
              flipDuration={10}
              tone="red"
              width={740}
              fontSize={72}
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
              REASON-BASED SHORTCUT · SIMONSON (JCR 1989)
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
              Without the $7 rung, $7.50 looks 2.5× costlier than $3. With it, upgrading costs only 50¢.
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/ep40/menu_stamp_cutout.png"
            tag="DOMINATED ANCHOR"
            caption="The middle price does its job even when zero patrons ever order it."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="CHOICE THEORY"
            text="Huber, Payne & Puto (JCR 1982) · Simonson (JCR 1989)"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 3: b03_concession_engine (463..868) */}
      {/* Sub 0: HERO Native Unscaled AsymmetricDecoyMenuBoard width={760} compact="vertical" at top: 368 */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="EP40 ASYMMETRIC DECOY MENU" sourceRight="CNK FY25 10-K · HUBER '82" />
            <MotionHold seed={401}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 28,
                  top: 368,
                  width: 760,
                }}
              >
                <AsymmetricDecoyMenuBoard
                  width={760}
                  compact="vertical"
                  startFrame={-20}
                  stampFrame={8}
                  modelBadge="CONCESSION AUDIT"
                  sourceTag="ILLUSTRATIVE MENU · HUBER '82 · CNK FY25 10-K"
                  headline="A Dead $7 Cup Pushes Buyers to $7.50"
                  leftHeader="ILLUSTRATIVE POPCORN MENU"
                  leftBadge="+$0.50 TOP STEP"
                  tiers={[
                    {
                      code: "T1",
                      role: "competitor",
                      roleBadge: "BASE CUP",
                      name: "Small Cup",
                      price: "$3.00",
                      spec: "Frugal entry",
                      shareAfter: "BASE TIER",
                    },
                    {
                      code: "T2",
                      role: "decoy",
                      roleBadge: "DECOY TRAP",
                      name: "Medium Cup",
                      price: "$7.00",
                      spec: "+$4 leap · skipped",
                      shareAfter: "SKIPPED",
                    },
                    {
                      code: "T3",
                      role: "target",
                      roleBadge: "TARGET TUB",
                      name: "Large Tub",
                      price: "$7.50",
                      spec: "Only +50¢ more",
                      shareAfter: "+50¢ DEAL",
                    },
                  ]}
                  dominanceCaption="50¢ STEP NUDGES PATRONS INTO 80.4%-MARGIN TUBS"
                  rightHeader="LAB DECOY FLIP (HUBER '82)"
                  rightBadge="+18 PP TARGET"
                  shareRows={[
                    {
                      id: "two_opt",
                      label: "2-TIER BASELINE (HUBER '82)",
                      subLabel: "Huber et al. JCR 1982 · 43% Entry vs 57% Target",
                      entryPct: 43,
                      decoyPct: 0,
                      targetPct: 57,
                      revenuePill: "NO DECOY",
                      isAfterDecoy: false,
                    },
                    {
                      id: "three_opt",
                      label: "3-TIER (+ DOMINATED DECOY)",
                      subLabel: "2% Decoy · 75% Target (+18 pp · NatGeo $3/$6.50/$7)",
                      entryPct: 23,
                      decoyPct: 2,
                      targetPct: 75,
                      revenuePill: "+18 PP FLIP",
                      isAfterDecoy: true,
                    },
                  ]}
                  mechanismNote="Cinemark FY25 10-K: snacks keep 80.4% gross margin vs. 43.2% on tickets."
                  metrics={[
                    { label: "UPGRADE STEP", value: "+$0.50", sub: "$7.00 → $7.50 tub" },
                    { label: "CONCESSION GM", value: "80.4% GM", sub: "Cinemark FY25 10-K", isRed: true },
                    { label: "TICKET GM", value: "43.2% GM", sub: "After 56.8% film rent" },
                  ]}
                  stampLabel="DECOY MENU"
                  stampSub="80.4% GM"
                  footerLeft="Illustrative Menu · Cinemark FY2025 SEC 10-K (80.4% GM)"
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Sub 1: broll_14 (Golden corn cobs & kernels — raw corn & oil ~20¢ per $1) */}
      <Sequence from={b3S1Start} durationInFrames={B3_S1_DUR}>
        <VerticalFullBleedBroll
          src="media/ep40/broll/broll_14.mp4"
          kicker="CINEMARK FY2025 FORM 10-K"
          headline="80.4% MARGIN"
          markerSub="Concessions keep 80¢ on every dollar."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B3_S1_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="$986.7M SNACK PROFIT"
            sublabel="$1,227.2M rev · $240.5M cost!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B3_S1_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Sub 2: MarkerSplitBar on ink — 80.4% Gross Margin vs 19.6% Supplies */}
      <Sequence from={b3S2Start} durationInFrames={B3_S2_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="80.4% CONCESSION GROSS MARGIN" sourceRight="CINEMARK FY2025 10-K" />
            <MarkerSplitBar
              title="EVERY *$1.00* OF POPCORN"
              subtitle="Cinemark FY2025 audited concession revenue split"
              segments={[
                { label: "GROSS PROFIT", value: 80.4, displayValue: "80.4%", isRed: true },
                { label: "SUPPLIES", value: 19.6, displayValue: "19.6%" },
              ]}
              surface="ink"
              x={SAFE_9X16.left + 8}
              y={376}
              width={SAFE_9X16.width - 16}
              height={356}
              startFrame={-10}
              seed={402}
            />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 762,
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
                AUDITED CONCESSION LEDGER · CNK FY2025 10-K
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
                  FY25 Concession Gross Profit
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  $986.7M
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                  U.S. Concession Spend (All Patrons)
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FAFAF7" }}>
                  $8.30 / PATRON
                </span>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep40/popcorn_tub_cutout.png"
              tag="AMC PEER BENCHMARK"
              caption="AMC's FY2025 Form 10-K reports a nearly identical 80.43% food & beverage gross margin."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="SEC FORM 10-K"
              text="Cinemark (CNK) & AMC FY2025 Audited Filings"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Sub 3: broll_03 (Cinema film projector — studio rentals take 56.8% of tickets) */}
      <Sequence from={b3S3Start} durationInFrames={B3_S3_DUR}>
        <VerticalFullBleedBroll
          src="media/ep40/broll/broll_03.mp4"
          kicker="SNACKS VS. BOX OFFICE"
          headline="NEARLY 2× GM"
          markerSub="Studio rentals take 56.8% of tickets."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B3_S3_DUR}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="CINEMARK FY25 GROSS MARGIN"
            unitLabel="SEC 10-K"
            bars={[
              { label: "Concessions ($986.7M)", value: 80.4, displayValue: "80.4%", isRed: true },
              { label: "Admissions ($667.7M)", value: 43.2, displayValue: "43.2%" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B3_S3_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Sub 4: EditorialBarChart on cream — Snack GP ($986.7M) vs Film Rent ($877.0M) vs Ticket GP ($667.7M) */}
      <Sequence from={b3S4Start} durationInFrames={B3_S4_DUR}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="+$319.0M MORE PROFIT FROM SNACKS" sourceRight="CINEMARK FY2025 10-K" />
          <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
            <EditorialBarChart
              title="WHERE *CINEMARK* PROFITS"
              subtitle="FY2025 gross profit vs. film rentals ($M · SEC 10-K)"
              rows={[
                { label: "SNACK GP", value: 986.7, displayValue: "$986.7M", isRed: true, note: "80.4% GM" },
                { label: "FILM RENT", value: 877.0, displayValue: "$877.0M", note: "56.8% to studios" },
                { label: "TICKET GP", value: 667.7, displayValue: "$667.7M", note: "43.2% GM" },
              ]}
              maxValue={1080}
              surface="cream"
              framed={false}
              width={SAFE_9X16.width - 12}
              height={510}
              startFrame={-12}
              rowStaggerFrames={4}
              barDurationFrames={12}
              seed={403}
            />
          </div>
          <CutoutSpecimenStrip
            src="media/ep40/popcorn_tub_cutout.png"
            tag="+47.8% SNACK PROFIT EDGE"
            caption="Cinemark earned $319.0M more gross profit from concessions than movie tickets in FY2025."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="CNK FY25 10-K"
            text="Total Rev $3,115.0M · OpInc $333.2M (10.7%) · Net $138.2M"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 4: b04_loop_turn (868..1037) — 9:16 3D ConcessionDecoyCounterDiorama cameo + settled crimson slab */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <GraphPaperDesk surface="cream" vertical>
          <ConcessionDecoyCounterDiorama
            width={1080}
            height={1920}
            mode="decoy_focus"
            zoomScale={0.68}
            showCallouts={false}
            showLedgerGrid={false}
            sweepDurationFrames={B4_S0_DUR}
            editorialLayer={{
              showLedgerGrid: true,
              avoidRects: [{ x: 180, y: 740, w: 720, h: 350 }],
              notes: [
                {
                  badge: "SKIPPED DECOY",
                  text: "$7.00 middle cup\nBuilt to lose",
                  x: SAFE_9X16.left + 12,
                  y: 454,
                  arrowStartX: 222,
                  arrowStartY: 572,
                  targetX: 390,
                  targetY: 838,
                  curveOffset: 24,
                  startFrame: -12,
                  fontSize: 32,
                  maxWidth: 336,
                  seed: 404,
                },
                {
                  badge: "TARGET UPGRADE",
                  text: "$7.50 large tub\n80.4% gross margin",
                  x: SAFE_9X16.left + 444,
                  y: 454,
                  arrowStartX: 684,
                  arrowStartY: 572,
                  targetX: 708,
                  targetY: 838,
                  curveOffset: -26,
                  startFrame: -6,
                  fontSize: 32,
                  maxWidth: 348,
                  seed: 405,
                },
              ],
              miniChart: {
                title: "GROSS MARGIN",
                unitLabel: "CNK 10-K",
                bars: [
                  { label: "Concessions", value: 80.4, displayValue: "80.4%", isRed: true },
                  { label: "Admissions", value: 43.2, displayValue: "43.2%" },
                ],
                position: "bottom-left",
                tone: "ink",
                startFrame: -12,
                durationFrames: B4_S0_DUR + 30,
                width: 396,
              },
              stamp: {
                topLabel: "CINEMARK FY25 10-K",
                text: "80.4% GM",
                subLabel: "$986.7M SNACK GP",
                x: 500,
                y: 1120,
                width: 376,
                rotationDeg: -2.0,
                startFrame: -12,
              },
            }}
          />
          <SafeEvidenceStrip badge="DECOY REJECTED → MULTIPLEX FUNDED" sourceRight="CINEMARK FY25 10-K" />
          <SourceBadge
            tag="CNK FY25 10-K"
            text="80.4% Concession GM ($986.7M) vs 43.2% Ticket GM ($667.7M)"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b4S1Start} durationInFrames={B4_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-14}
            surface="crimson"
            eyebrow="THE CONCESSION DECOY ENGINE"
            title="SKIP $7 → FUND 80.4% GM"
            sub="You reject the decoy — and fund the multiplex!"
            sourceRight="CINEMARK FY2025 10-K"
            rows={[
              { label: "Medium Decoy → Large Tub", value: "$7.00 → $7.50", accent: true },
              { label: "Cinemark Concession GM", value: "80.4% ($986.7M)", accent: true },
              { label: "Cinemark Ticket GM", value: "43.2% ($667.7M)" },
            ]}
            footer="ILLUSTRATIVE MENU · CINEMARK HOLDINGS FY2025 FORM 10-K"
            bottomCallout={{
              label: "THE MULTIPLEX PROFIT ENGINE",
              note: "Snacks earn +$319.0M (+47.8%) more gross profit than tickets",
              metric: "80.4%",
            }}
          >
            <SafeEvidenceStrip badge="SKIP $7 DECOY → 80.4% SNACK GM" sourceRight="CINEMARK FY25 10-K" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
