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
import { CapexBacklogBridgeBoard } from "../../../components/nbe/CapexBacklogBridgeBoard";
import { CloudMortgageRackDiorama } from "../../../components/nbe/CloudMortgageRackDiorama";
import { buildVerticalBlooms, buildVerticalSfx, getEp44Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp44Vertical("short2");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..81 (81f)
const B2 = getVBeat(CLIP, "b02_backlog_illusion"); // 81..461 (380f)
const B3 = getVBeat(CLIP, "b03_equity_u_turn"); // 461..859 (398f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 859..1019 (160f)

// Beat 1 (81f): Hook — "How do you pay 19 years of rent on short deals?"
const B1_S0_DUR = B1.durationFrames; // 81f: 0..81 (broll_13 contract desk + ep44_bond_certificate_cutout)

// Beat 2 (380f): Backlog Illusion — $638B RPO IOU until racks turn on -> Nov '26 bond yield 8.65% -> HERO CapexBacklogBridgeBoard (ink)
const B2_S0_DUR = 110; // 81..191 (broll_16 financial chart pen + RPO $638B / Nov Bond 8.65% floating stat chart)
const B2_S1_DUR = 124; // 191..315 (cream VerticalForensicSlab $638B RPO IOU & 8.65% Nov bond)
const B2_S2_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR; // 146f: 315..461 (ink HERO unscaled CapexBacklogBridgeBoard width={760} at top: 368)

// Beat 3 (398f): Equity U-Turn — $0 buybacks + $34.7B new preferred & common stock -> 3D CloudMortgageRackDiorama + SplitFlapCounterNBE
const B3_S0_DUR = 114; // 461..575 (broll_09 glass towers + ep44_database_cylinder_cutout)
const B3_S1_DUR = 142; // 575..717 (cream Bright Studio 3D CloudMortgageRackDiorama vertical_focus)
const B3_S2_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR; // 142f: 717..859 (ink SplitFlapCounterNBE $0 BUYBACKS -> $34.7B NEW STOCK + CutoutSpecimenStrip)

// Beat 4 (160f): Loop Turn — Order book later, building landlords demand rent first -> seamless open loop (0 promo outro)
const B4_S0_DUR = 88; // 859..947 (broll_15 analyst reading filing)
const B4_S1_DUR = B4.durationFrames - B4_S0_DUR; // 72f: 947..1019 (crimson settled loop payoff slab)

/**
 * Strictly disjoint Short 2 B-roll pool (4 unique clips, 1 mount each, zero overlap with Short 1):
 * B1_S0(81, broll_13) + B2_S0(110, broll_16) + B3_S0(114, broll_09) + B4_S0(88, broll_15)
 * = 393f (38.6% of 1019f).
 */
export const brollDurationFrames = 393;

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

export const Ep44Short2Vertical: React.FC = () => {
  const b2S1Start = B2.startFrame + B2_S0_DUR;
  const b2S2Start = b2S1Start + B2_S1_DUR;

  const b3S1Start = B3.startFrame + B3_S0_DUR;
  const b3S2Start = b3S1Start + B3_S1_DUR;

  const b4S1Start = B4.startFrame + B4_S0_DUR;

  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: b2S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 18 },
    { frame: b2S2Start + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b2S2Start + 12, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 18 },
    { frame: b3S1Start + 2, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b3S2Start + 6, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 16 },
    { frame: b4S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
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
          { startFrame: 441, endFrame: 457, fadeFrames: 4 },
          { startFrame: 837, endFrame: 852, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..81) — Daylight contract desk hook + bond certificate sticker */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep44/broll/broll_13.mp4"
          kicker="ORACLE (ORCL) · SEC Q2 FY27 10-Q"
          headline="19-YR RENT"
          markerSub="Signed against short cloud deals."
          startFrom={12}
          objectPosition="50% 45%"
          durationFrames={B1_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep44/ep44_bond_certificate_cutout.png"
            label="8.65% LONG BOND"
            sublabel="Yield jumped +250 bps in 9m!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B1_S0_DUR + 24}
            seed={448}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 2: b02_backlog_illusion (81..461) — Financial chart B-roll + RPO/Bond slab + HERO CapexBacklogBridgeBoard (ink) */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep44/broll/broll_16.mp4"
          kicker="REMAINING PERFORMANCE OBLIGATIONS"
          headline="$638B BACKLOG"
          markerSub="An IOU until servers turn on."
          startFrom={0}
          objectPosition="50% 50%"
          durationFrames={B2_S0_DUR}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="BACKLOG VS. BOND YIELD"
            unitLabel="NOV 2026"
            bars={[
              { label: "Signed Cloud RPO", value: 100, displayValue: "$638B" },
              { label: "Nov '26 Bond Yield", value: 86.5, displayValue: "8.65%", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-28}
            durationFrames={B2_S0_DUR + 56}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S1Start} durationInFrames={B2_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-14}
            surface="cream"
            eyebrow="BACKLOG VS. BOND SHOCK"
            title="$638B IOU · 8.65%"
            sub="Only 15% converts in 12m while bond yields spiked"
            sourceRight="ORCL Q2 FY27 10-Q"
            rows={[
              { label: "Signed Cloud RPO (11/26)", value: "$638B (15% < 12m)" },
              { label: "Feb '26 Notes Pricing", value: "4.55% – 6.85%" },
              { label: "Nov '26 20-Yr Bond (2046)", value: "8.65% (+250 BPS)", accent: true },
            ]}
            footer="ORCL Q2 FY27 10-Q (NOV 30, 2026) · $10B NOV 2026 NOTES (7.00%–8.65%)"
            bottomCallout={{
              label: "IOU UNTIL RACKS TURN ON",
              note: "Building halls drained cash so fast bond buyers demanded 8.65% on long debt",
              metric: "8.65% BOND",
            }}
          >
            <SafeEvidenceStrip badge="$638B RPO · 8.65% NOV BOND" sourceRight="ORCL 10-Q · NOV '26" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      {/* Sub 2: HERO Native Unscaled CapexBacklogBridgeBoard width={760} compact="vertical" at top: 368 (ink surface) */}
      <Sequence from={b2S2Start} durationInFrames={B2_S2_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="BACKLOG VS. BOND YIELD" sourceRight="ORCL 10-K / 10-Q" />
            <MotionHold seed={449}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 28,
                  top: 368,
                  width: 760,
                }}
              >
                <CapexBacklogBridgeBoard
                  width={760}
                  compact="vertical"
                  startFrame={-24}
                  stampFrame={6}
                  modelBadge="BACKLOG VS. BOND YIELD"
                  headline="IOU BACKLOG VS. 8.65% DEBT"
                  stampLabel="YIELD SHOCK"
                  bridgeLeftTop="NOV '26 LONG BOND"
                  bridgeLeftVal="8.65%"
                  bridgeLeftSub="+250 bps jump in 9m"
                  bridgeCenterLabel="IOU VS. 8.65% DEBT"
                  bridgeRightTop="SIGNED RPO"
                  bridgeRightVal="$638B"
                  bridgeRightSub="85% after 12 months"
                  kpis={[
                    { label: "NOV 26 BOND", value: "8.65%", sub: "+250 bps in 9m", isRed: true },
                    { label: "NEW EQUITY", value: "$34.7B", sub: "FY26 + 6M FY27", isRed: true },
                    { label: "BUYBACKS", value: "$0", sub: "Cut from $103.9B", isRed: false },
                  ]}
                />
              </div>
            </MotionHold>
            <CutoutSpecimenStrip
              src="media/ep44/ep44_bond_certificate_cutout.png"
              tag="BOND MARKET REPRICING"
              caption="Nov 2026 $10B notes priced 7.00% ('29) to 8.65% ('46) as quarterly interest hit a $6.12B run-rate."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="ORCL 10-Q"
              text="Nov '26 Notes 7.00%–8.65% · Equity Sold $34.7B"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 3: b03_equity_u_turn (461..859) — Glass towers B-roll + 3D CloudMortgageRackDiorama + SplitFlapCounterNBE */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep44/broll/broll_09.mp4"
          kicker="CAPITAL ALLOCATION U-TURN · FY26–27"
          headline="$0 BUYBACKS"
          markerSub="From buyback king to stock seller."
          startFrom={12}
          objectPosition="50% 45%"
          durationFrames={B3_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep44/ep44_database_cylinder_cutout.png"
            label="$34.7B NEW EQUITY"
            sublabel="Common + 6.50% preferred sold!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B3_S0_DUR + 24}
            seed={450}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b3S1Start} durationInFrames={B3_S1_DUR}>
        <GraphPaperDesk surface="cream" vertical>
          <CloudMortgageRackDiorama
            width={1080}
            height={1920}
            mode="vertical_focus"
            zoomScale={0.88}
            showCallouts={false}
            showLedgerGrid={false}
            sweepDurationFrames={B3_S1_DUR}
            editorialLayer={{
              showLedgerGrid: true,
              avoidRects: [{ x: 160, y: 720, w: 760, h: 380 }],
              notes: [
                {
                  badge: "EQUITY REBUILD",
                  text: "$29.8B common +\n$4.95B preferred",
                  x: SAFE_9X16.left + 12,
                  y: 424,
                  arrowStartX: 230,
                  arrowStartY: 540,
                  targetX: 400,
                  targetY: 840,
                  curveOffset: 24,
                  startFrame: -12,
                  fontSize: 32,
                  maxWidth: 340,
                  seed: 451,
                },
                {
                  badge: "SERVER BUILD",
                  text: "Net PP&E up 3.5x\nto $152.8B (11/26)",
                  x: SAFE_9X16.left + 448,
                  y: 424,
                  arrowStartX: 680,
                  arrowStartY: 540,
                  targetX: 700,
                  targetY: 830,
                  curveOffset: -24,
                  startFrame: -6,
                  fontSize: 32,
                  maxWidth: 348,
                  seed: 452,
                },
              ],
              miniChart: {
                title: "BOOK EQUITY REBUILD",
                unitLabel: "ORCL $B",
                bars: [
                  { label: "May 2025 Equity", value: 20.5, displayValue: "$20.5B" },
                  { label: "May 2026 Equity", value: 42.5, displayValue: "$42.5B" },
                  { label: "Nov 2026 Equity", value: 81.2, displayValue: "$81.2B", isRed: true },
                ],
                position: "bottom-left",
                tone: "ink",
                startFrame: -12,
                durationFrames: B3_S1_DUR + 30,
                width: 350,
              },
              stamp: {
                topLabel: "FY26–6M27 ISSUANCE",
                text: "EQUITY FLIP",
                subLabel: "+9.0% shares in 6m",
                x: 530,
                y: 1054,
                width: 342,
                rotationDeg: -1.0,
                startFrame: -12,
              },
            }}
          />
          <SafeEvidenceStrip badge="3D: EQUITY FUNDING RACKS" sourceRight="ORCL 10-K / 10-Q" />
          <SourceBadge
            tag="ORCL 10-Q"
            text="$29.8B Common + $4.95B Pref · Shares 2.88B → 3.14B"
            left={SAFE_9X16.left + 8}
            bottom={596}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b3S2Start} durationInFrames={B3_S2_DUR}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="CAPITAL U-TURN · BUYBACKS TO SALES" sourceRight="ORCL FY18–Q2 FY27" />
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
              label="SHARE BUYBACKS (FY18–22 → 6M FY27)"
              fromValue="$103.9B BOUGHT"
              toValue="$0 BUYBACKS"
              flipFrame={6}
              flipDuration={10}
              tone="ink"
              width={740}
              fontSize={54}
            />
            <SplitFlapCounterNBE
              label="NEW STOCK ISSUED (FY26 + 6M FY27)"
              fromValue="$0 BUYBACKS"
              toValue="$34.7B NEW STOCK"
              flipFrame={6}
              flipDuration={10}
              tone="red"
              width={740}
              fontSize={54}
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
              ORCL Q2 FY27 EQUITY REVERSAL · NOV 30, 2026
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
              After spending $103.9B on FY18–22 buybacks, Oracle sold $29.8B common and $4.95B 6.50% mandatory convertible preferred stock to rebuild equity to $81.2B.
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/ep44/ep44_database_cylinder_cutout.png"
            tag="SHARE COUNT +9.0% IN 6 MONTHS"
            caption="Shares rose from 2,880M (May '26) to 3,139M (Nov '26) via $19.9B ATM & $9.9B underwritten stock sales."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="SEC EDGAR"
            text="ORCL FY20–FY26 10-K & Q2 FY27 10-Q"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 4: b04_loop_turn (859..1019) — Seamless open-loop payoff into b01_hook (ZERO promo outro!) */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep44/broll/broll_15.mp4"
          kicker="BACKLOG REALITY CHECK · ORCL"
          headline="RENT DUE FIRST"
          markerSub="Order books never pay today's rent."
          startFrom={12}
          objectPosition="50% 45%"
          durationFrames={B4_S0_DUR}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/server_rack_cutout.png"
            label="CASH TIMING GAP"
            sublabel="$638B later · landlords now!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B4_S0_DUR + 24}
            seed={453}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b4S1Start} durationInFrames={B4_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-14}
            surface="crimson"
            eyebrow="ORDER BOOK VS. CASH RENT"
            title="ORDER BOOK · RENT FIRST"
            sub="A giant backlog stays an IOU while landlords bill today"
            sourceRight="ORCL Q2 FY27 10-Q"
            rows={[
              { label: "Signed Cloud Backlog (RPO)", value: "$638B (15% < 12m)" },
              { label: "Nov 2026 20-Yr Bond Yield", value: "8.65% (+250 BPS)", accent: true },
              { label: "New Equity Sold / Buybacks", value: "$34.7B / $0", accent: true },
            ]}
            footer="ORCL FY26 10-K & Q2 FY27 10-Q (NOV 30, 2026) · SEC EDGAR"
            bottomCallout={{
              label: "ORDER BOOK LATER · RENT FIRST",
              note: "Landlords collect cash every quarter long before multi-year RPO converts",
              metric: "$34.7B SOLD",
            }}
          >
            <SafeEvidenceStrip badge="ORDER BOOK LATER · RENT FIRST" sourceRight="ORCL SEC EDGAR" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
