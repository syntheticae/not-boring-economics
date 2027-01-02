import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import {
  CutoutSpecimenStrip,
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
import { MintLoopArbitrageDiorama } from "../components/MintLoopArbitrageDiorama";
import { buildVerticalBlooms, buildVerticalSfx, getEp42Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp42Vertical("short2");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..133 (133f)
const B2 = getVBeat(CLIP, "b02_boomerang"); // 133..445 (312f)
const B3 = getVBeat(CLIP, "b03_vault_glut"); // 445..813 (368f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 813..1007 (194f)

// Beat 1 (133f): Hook — "Why are you still storing $715 million in dead coins?"
const B1_S0_DUR = 74; // 0..74 (broll_10_us_capitol + vault_wheel_cutout)
const B1_S1_DUR = B1.durationFrames - B1_S0_DUR; // 59f: 74..133 (ink $715M locked Federal Reserve vault slab)

// Beat 2 (312f): Boomerang — Congress kept $1 paper bill -> unwanted deliveries & card coin boxes dumped at local banks
const B2_S0_DUR = 92; // 133..225 (broll_12_cash_hand_count + dollar_coin_cutout)
const B2_S1_DUR = 66; // 225..291 (cream settled ThermalReceipt P.L. 109-145 mandate vs kept $1 paper bill)
const B2_S2_DUR = 62; // 291..353 (ink SplitFlapCounterNBE $284M SHIPPED -> FED VAULT GLUT)
const B2_S3_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR - B2_S2_DUR; // 92f: 353..445 (broll_11_desk_counting_cash + floating stat chart)

// Beat 3 (368f): Vault Glut — ~60% Native American bounced back (0 ordered), 3D diorama cameo, 1.4B peak before Dec 2011 halt
const B3_S0_DUR = 92; // 445..537 (cream MarkerSplitBar ~60% Native American returned / 0 ordered)
const B3_S1_DUR = 96; // 537..633 (cream Bright Studio 3D MintLoopArbitrageDiorama vault_glut zoomScale=0.56 <= 105f)
const B3_S2_DUR = 94; // 633..727 (broll_08_aerial_flight + boarding_pass_cutout)
const B3_S3_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR - B3_S2_DUR; // 86f: 727..813 (ink EditorialBarChart $67M 2007 -> 1.4B 2011 -> $715M 2026)

// Beat 4 (194f): Loop Turn — Leftover stash covers ~14 more years of demand -> settled crimson payoff slab
const B4_S0_DUR = 96; // 813..909 (broll_13_airport_tarmac + floating stat chart ~14 more years)
const B4_S1_DUR = B4.durationFrames - B4_S0_DUR; // 98f: 909..1007 (crimson settled payoff slab)

/**
 * Strictly disjoint Short 2 B-roll pool (ONLY clips from 08..14; 1 mount each, zero overlap with Short 1):
 * B1_S0(74, 10) + B2_S0(92, 12) + B2_S3(92, 11) + B3_S2(94, 08) + B4_S0(96, 13)
 * = 448f (44.5% of 1007f).
 */
export const brollDurationFrames = 448;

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

export const Ep42Short2Vertical: React.FC = () => {
  const b1S1Start = B1.startFrame + B1_S0_DUR;

  const b2S1Start = B2.startFrame + B2_S0_DUR;
  const b2S2Start = b2S1Start + B2_S1_DUR;
  const b2S3Start = b2S2Start + B2_S2_DUR;

  const b3S1Start = B3.startFrame + B3_S0_DUR;
  const b3S2Start = b3S1Start + B3_S1_DUR;
  const b3S3Start = b3S2Start + B3_S2_DUR;

  const b4S1Start = B4.startFrame + B4_S0_DUR;

  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: b1S1Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b2S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 18 },
    { frame: b2S2Start + 6, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b3S1Start + 2, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b3S2Start + 2, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 16 },
    { frame: b3S3Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b4S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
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
          { startFrame: 422, endFrame: 438, fadeFrames: 4 },
          { startFrame: 791, endFrame: 806, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..133) */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep42/broll/broll_10_us_capitol.mp4"
          kicker="FEDERAL RESERVE REPORT · DEC 2026"
          headline="$715M IDLE"
          markerSub="Dead $1 coins still sitting in vaults."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B1_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/vault_wheel_cutout.png"
            label="JUN 30, 2026 VAULT"
            sublabel="$715M dead $1 coins still stored!"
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
          eyebrow="UNWANTED COIN SURPLUS"
          title="$715M LOCKED"
          sub="15 years later, the Fed still stores a mountain!"
          sourceRight="FED 2011 & 2026 REPORTS"
          rows={[
            { label: "Peak Fed Vault Stock (Dec '11)", value: "~1.4B COINS", accent: true },
            { label: "Leftover Vault Stock (Jun '26)", value: "$715M COINS" },
            { label: "Remaining Demand Coverage", value: "~14 MORE YRS", accent: true },
          ]}
          footer="FEDERAL RESERVE BOARD $1 COIN REPORTS (2011 & DEC 2026)"
          bottomCallout={{
            label: "VAULT STORAGE GLUT",
            note: "Reserve Banks never ordered Native American $1 coins — banks dumped them",
            metric: "$715M",
          }}
        >
          <SafeEvidenceStrip badge="FEDERAL RESERVE $1 COIN GLUT" sourceRight="FED 2011 & 2026" />
        </VerticalForensicSlab>
      </Sequence>

      {/* Beat 2: b02_boomerang (133..445) */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep42/broll/broll_12_cash_hand_count.mp4"
          kicker="P.L. 109-145 · ENACTED DEC 2005"
          headline="KEPT THE $1 BILL"
          markerSub="Paper stayed — dollar coins stayed idle."
          startFrom={0}
          objectPosition="52% center"
          durationFrames={B2_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep42/dollar_coin_cutout.png"
            label="4 COINS / YR LAW"
            sublabel="Mandated minting without killing $1 note!"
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
            <SafeEvidenceStrip badge="WHY THE $1 COIN NEVER STUCK" sourceRight="GAO-11-281 · P.L. 109-145" />
            <ThermalReceipt
              header="CONGRESSIONAL MANDATE LEDGER"
              subHeader="PRESIDENTIAL $1 COIN ACT (P.L. 109-145)"
              items={[
                {
                  label: "STATUTORY MINTING",
                  price: "4 DESIGNS/YR",
                  sublabel: "Mandatory circulating $1 coin runs from 2007",
                },
                {
                  label: "PAPER $1 NOTE STATUS",
                  price: "NOT RETIRED",
                  sublabel: "Canada & UK killed small notes; Congress didn't",
                },
                {
                  label: "DIRECT SHIP LOOPHOLE",
                  price: "$284M DUMPED",
                  sublabel: "Credit-card coin boxes dropped at local banks",
                },
              ]}
              footer="NO $1 BILL RETIREMENT = COINS BOOMERANGED TO FED VAULTS"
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
              src="media/nbe/cash_brick_cutout.png"
              tag="$1 NOTE STAYED ALIVE"
              caption="GAO-11-281: Canada (1989) & UK (1984) drove coin adoption ONLY by ending paper $1/£1 notes."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="GAO-11-281"
              text="P.L. 109-145 (Dec 2005) · Canada & UK Retired Small Paper Notes"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b2S2Start} durationInFrames={B2_S2_DUR}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="DIRECT SHIP BANK BOOMERANG" sourceRight="FED 2011 REPORT · MINT" />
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
              label="DIRECT SHIP ORDERS ON CARDS"
              fromValue="MINT DOCK"
              toValue="$284M SHIPPED"
              flipFrame={4}
              flipDuration={10}
              tone="ink"
              width={740}
              fontSize={64}
            />
            <SplitFlapCounterNBE
              label="WHERE SEALED COIN ROLLS LANDED"
              fromValue="LOCAL BANK"
              toValue="FED VAULT GLUT"
              flipFrame={12}
              flipDuration={10}
              tone="red"
              width={740}
              fontSize={64}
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
              FEDERAL RESERVE 2011 REPORT · ARMORED RETURNS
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
              Rewards hunters dumped unopened boxes at tellers — banks paid armored trucks to ship surplus coins into Fed vaults.
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/ep42/coin_box_cutout.png"
            tag="ZERO CIRCULATION PAYOFF"
            caption="Fed budgeted ~$650K for a Dallas vault expansion plus >$3M in inter-vault shipping to absorb the glut."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="FED 2011 RPT"
            text="Dallas Vault: ~$650K · Shipping: >$3M · Direct Ship: $284M"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b2S3Start} durationInFrames={B2_S3_DUR}>
        <VerticalFullBleedBroll
          src="media/ep42/broll/broll_11_desk_counting_cash.mp4"
          kicker="LOCAL BANK TELLER DUMP"
          headline="BOOMERANG FLOW"
          markerSub="Unopened coin boxes flowed straight to Fed."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B2_S3_DUR}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="FED VAULT RETURN RATE"
            unitLabel="FED 2011"
            bars={[
              { label: "Native American $1", value: 60, displayValue: "~60%", isRed: true },
              { label: "Presidential $1", value: 40, displayValue: "~40%" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B2_S3_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 3: b03_vault_glut (445..813) */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="NATIVE AMERICAN $1 RETURN AUDIT" sourceRight="FED 2011 $1 REPORT" />
            <MarkerSplitBar
              title="*~60%* BOUNCED TO VAULTS"
              subtitle="Native American $1 coins returned · 0 ordered by Fed"
              segments={[
                { label: "RETURNED TO FED (~60%)", value: 60, displayValue: "~60%", isRed: true },
                { label: "NOT RETURNED (~40%)", value: 40, displayValue: "~40%" },
              ]}
              surface="cream"
              x={SAFE_9X16.left + 8}
              y={376}
              width={SAFE_9X16.width - 16}
              height={356}
              startFrame={-10}
              seed={426}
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
                NATIVE AMERICAN $1 COIN AUDIT · FED 2011 REPORT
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
                  Reserve Bank Orders Placed
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_COLORS.red,
                  }}
                >
                  0 COINS
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Direct Shipped Thru Jun 1, 2011
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: NBE_COLORS.ink }}>
                  $184M (~60% BACK)
                </span>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/vault_wheel_cutout.png"
              tag="0 ORDERED BY RESERVE BANKS"
              caption="Federal Reserve 2011 Report: Reserve Banks ordered zero Native American $1 coins — Direct Ship flooded vaults."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="FED 2011 RPT"
              text="~60% Native American & ~40% Presidential $1 Returned to Fed"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Sub 1: Tight 96f Bright Studio 3D MintLoopArbitrageDiorama vault_glut cameo (<= 105f) */}
      <Sequence from={b3S1Start} durationInFrames={B3_S1_DUR}>
        <GraphPaperDesk surface="cream" vertical>
          <MintLoopArbitrageDiorama
            width={1080}
            height={1920}
            mode="vault_glut"
            zoomScale={0.56}
            showCallouts={false}
            showLedgerGrid={false}
            sweepDurationFrames={B3_S1_DUR}
            editorialLayer={{
              showLedgerGrid: true,
              avoidRects: [{ x: 180, y: 740, w: 720, h: 360 }],
              notes: [
                {
                  badge: "0 FED ORDERS",
                  text: "~60% bounced back\nMint → Bank → Vault",
                  x: SAFE_9X16.left + 12,
                  y: 454,
                  arrowStartX: 222,
                  arrowStartY: 572,
                  targetX: 350,
                  targetY: 850,
                  curveOffset: 24,
                  startFrame: -12,
                  fontSize: 32,
                  maxWidth: 336,
                  seed: 424,
                },
                {
                  badge: "PEAK VAULT GLUT",
                  text: "1.4B idle coins\nDec 2011 halt",
                  x: SAFE_9X16.left + 444,
                  y: 454,
                  arrowStartX: 684,
                  arrowStartY: 572,
                  targetX: 730,
                  targetY: 840,
                  curveOffset: -26,
                  startFrame: -6,
                  fontSize: 32,
                  maxWidth: 348,
                  seed: 425,
                },
              ],
              miniChart: {
                title: "FED VAULT STOCK",
                unitLabel: "FED RPT",
                bars: [
                  { label: "Dec 2011 Peak", value: 1400, displayValue: "1.4B", isRed: true },
                  { label: "Jun 2026 Left", value: 715, displayValue: "$715M" },
                ],
                position: "bottom-left",
                tone: "ink",
                startFrame: -12,
                durationFrames: B3_S1_DUR + 30,
                width: 396,
              },
              stamp: {
                topLabel: "FED DEC 2026 RPT",
                text: "$715M LEFT",
                subLabel: "~14 yrs supply",
                x: 500,
                y: 1120,
                width: 376,
                rotationDeg: -2.0,
                startFrame: -12,
              },
            }}
          />
          <SafeEvidenceStrip badge="3D FLOW: MINT → BANK → FED VAULT" sourceRight="FED 2011 & 2026" />
          <SourceBadge
            tag="FED VAULT AUDIT"
            text="0 Fed Orders · ~1.4B Peak (Dec '11) · $715M Left (Jun '26)"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b3S2Start} durationInFrames={B3_S2_DUR}>
        <VerticalFullBleedBroll
          src="media/ep42/broll/broll_08_aerial_flight.mp4"
          kicker="DEC 13, 2011 · TREASURY HALT"
          headline="1.4B PEAK GLUT"
          markerSub="Miles hunters flew — vaults overflowed."
          startFrom={0}
          objectPosition="55% center"
          durationFrames={B3_S2_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/boarding_pass_cutout.png"
            label="DEC 2011 MINT HALT"
            sublabel="Avoided 1.6B more coins ($50M/yr)!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B3_S2_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b3S3Start} durationInFrames={B3_S3_DUR}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="FED VAULT INVENTORY TIMELINE" sourceRight="FED 2011 & DEC 2026" />
          <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
            <EditorialBarChart
              title="FED *$1 COIN* VAULT STOCK"
              subtitle="Federal Reserve surplus inventory (millions of $1 coins)"
              rows={[
                { label: "Q1 2007", value: 67, displayValue: "$67M", note: "Program start" },
                { label: "DEC 2011", value: 1400, displayValue: "1.4B", isRed: true, note: "Circ. halted" },
                { label: "JUN 2026", value: 715, displayValue: "$715M", isRed: true, note: "~14 yrs left" },
              ]}
              maxValue={1500}
              surface="ink"
              framed={false}
              width={SAFE_9X16.width - 12}
              height={510}
              startFrame={-12}
              rowStaggerFrames={4}
              barDurationFrames={12}
              seed={427}
            />
          </div>
          <CutoutSpecimenStrip
            src="media/ep42/dollar_coin_cutout.png"
            tag="$50M+/YR SAVED BY HALT"
            caption="Dec 13, 2011: Treasury halted circulating Presidential $1 coins, avoiding 1.6B extra coins through 2016."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="WHITE HOUSE · FED"
            text="$67M (Q1 '07) → ~1.4B (Dec '11) → $715M (Jun 30, 2026)"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 4: b04_loop_turn (813..1007) */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep42/broll/broll_13_airport_tarmac.mp4"
          kicker="JUNE 30, 2026 · FED INVENTORY"
          headline="~14 MORE YRS"
          markerSub="Zero new circulating $1 coins needed."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B4_S0_DUR}
          brightness={0.96}
        >
          <BrollFloatingStatChartNBE
            title="15-YEAR VAULT OVERHANG"
            unitLabel="FED RPT"
            bars={[
              { label: "Dec 2011 Peak", value: 1400, displayValue: "1.4B" },
              { label: "Jun 2026 Still Held", value: 715, displayValue: "$715M", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B4_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b4S1Start} durationInFrames={B4_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-14}
            surface="crimson"
            eyebrow="FEDERAL RESERVE $1 VAULT AUDIT"
            title="$715M STILL LOCKED"
            sub="Covers nearly 14 more years — full math below!"
            sourceRight="FED DEC 2026 REPORT"
            rows={[
              { label: "Native American Return Rate", value: "~60% (0 ORD.)", accent: true },
              { label: "Dec 2011 Peak Vault Stock", value: "~1.4B COINS" },
              { label: "Jun 2026 Leftover Supply", value: "$715M (~14 YRS)", accent: true },
            ]}
            footer="$715M STILL LOCKED · ~14 MORE YRS · FED 2011 & DEC 2026 REPORTS"
            bottomCallout={{
              label: "$715M STILL LOCKED · ~14 MORE YRS",
              note: "Circulating production halted Dec 2011; full vault math linked below",
              metric: "~14 YRS",
            }}
          >
            <SafeEvidenceStrip badge="$715M STILL LOCKED · ~14 MORE YRS" sourceRight="FED DEC 2026 REPORT" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
