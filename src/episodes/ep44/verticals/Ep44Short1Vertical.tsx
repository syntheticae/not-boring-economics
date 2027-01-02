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
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS } from "../../../design/tokens";
import { CapexBacklogBridgeBoard } from "../../../components/nbe/CapexBacklogBridgeBoard";
import { CloudMortgageRackDiorama } from "../../../components/nbe/CloudMortgageRackDiorama";
import { buildVerticalBlooms, buildVerticalSfx, getEp44Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp44Vertical("short1");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..128 (128f)
const B2 = getVBeat(CLIP, "b02_cash_shock"); // 128..572 (444f)
const B3 = getVBeat(CLIP, "b03_lease_trap"); // 572..938 (366f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 938..1123 (185f)

// Beat 1 (128f): Hook — "Why does your cloud landlord owe $135 billion yet bleed cash?"
const B1_S0_DUR = B1.durationFrames; // 128f: 0..128 (broll_04 + gpu_chip_cutout)

// Beat 2 (444f): Cash Shock — 6M FY27 CapEx 143% of rev -> TTM FCF -$43.2B -> HERO CapexBacklogBridgeBoard
const B2_S0_DUR = 110; // 128..238 (broll_08 tower crane + 6M CapEx / TTM FCF floating stat chart)
const B2_S1_DUR = 124; // 238..362 (cream VerticalForensicSlab Q2 FY27 SEC filing receipt)
const B2_S2_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR; // 210f: 362..572 (cream HERO unscaled CapexBacklogBridgeBoard width={760} at top: 368)

// Beat 3 (366f): Lease Trap — $263B off-BS leases (15-19 yr) vs 6-yr GPU servers & 1-5 yr cloud deals
const B3_S0_DUR = 102; // 572..674 (broll_05 high-voltage pylon + ep44_bond_certificate_cutout)
const B3_S1_DUR = 132; // 674..806 (ink EditorialBarChart: Off-BS $263B / Debt $135B / On-BS $53B)
const B3_S2_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR; // 132f: 806..938 (cream Bright Studio 3D CloudMortgageRackDiorama vertical_focus)

// Beat 4 (185f): Loop Turn — Asset-light software profit swapped for rigid quarterly utility bills (0 promo outro)
const B4_S0_DUR = 100; // 938..1038 (broll_02 circuit board macro + server_rack_cutout)
const B4_S1_DUR = B4.durationFrames - B4_S0_DUR; // 85f: 1038..1123 (crimson settled loop payoff slab)

/**
 * Strictly disjoint Short 1 B-roll pool (4 unique clips, 1 mount each, zero overlap with Short 2):
 * B1_S0(128, broll_04) + B2_S0(110, broll_08) + B3_S0(102, broll_05) + B4_S0(100, broll_02)
 * = 440f (39.2% of 1123f).
 */
export const brollDurationFrames = 440;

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

export const Ep44Short1Vertical: React.FC = () => {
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
    { frame: b2S2Start + 14, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 18 },
    { frame: b3S1Start + 2, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 16 },
    { frame: b3S2Start + 2, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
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
          { startFrame: 546, endFrame: 561, fadeFrames: 4 },
          { startFrame: 916, endFrame: 931, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..128) — Daylight ethernet rack hook + GPU chip sticker */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep44/broll/broll_04.mp4"
          kicker="ORACLE (ORCL) · SEC Q2 FY27 10-Q"
          headline="$135B · -$43B"
          markerSub="Booming cloud — bleeding cash."
          startFrom={8}
          objectPosition="50% 50%"
          durationFrames={B1_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gpu_chip_cutout.png"
            label="RENTING GPUs"
            sublabel="$134.9B debt · -$43.2B TTM FCF"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B1_S0_DUR + 24}
            seed={441}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 2: b02_cash_shock (128..572) — Tower crane B-roll + SEC receipt slab + HERO CapexBacklogBridgeBoard */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep44/broll/broll_08.mp4"
          kicker="ORACLE 6M FY27 · NOV 30, 2026"
          headline="143% CAPEX/REV"
          markerSub="Half-year build outran sales."
          startFrom={0}
          objectPosition="50% 45%"
          durationFrames={B2_S0_DUR}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="CASH REVERSAL (SEC 10-Q)"
            unitLabel="Q2 FY27"
            bars={[
              { label: "6M CapEx / Rev", value: 143, displayValue: "143% REV", isRed: true },
              { label: "TTM Free Cash Flow", value: 92, displayValue: "-$43.2B", isRed: true },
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
            eyebrow="Q2 FY27 SEC FILING"
            title="$134.9B · -$43.2B"
            sub="Cloud demand boomed while free cash flow collapsed"
            sourceRight="ORCL 10-K / 10-Q"
            rows={[
              { label: "Notes Payable & Debt (11/26)", value: "$134.9B" },
              { label: "6M FY27 CapEx / Total Rev", value: "$59.3B (143%)", accent: true },
              { label: "Trailing 12M Free Cash Flow", value: "-$43.2B", accent: true },
            ]}
            footer="ORCL FY26 10-K & Q2 FY27 10-Q (NOV 30, 2026) · TTM = FY26 + 6M27 - 6M26"
            bottomCallout={{
              label: "BRUTAL CASH REVERSAL",
              note: "Cash CapEx jumped 8.1x from FY24 ($6.9B) to FY26 ($55.7B) & $59.3B in 6M27",
              metric: "143% REV",
            }}
          >
            <SafeEvidenceStrip badge="Q2 FY27 SEC FILING" sourceRight="ORCL 10-Q · NOV '26" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      {/* Sub 2: HERO Native Unscaled CapexBacklogBridgeBoard width={760} compact="vertical" at top: 368 */}
      <Sequence from={b2S2Start} durationInFrames={B2_S2_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="THE CAPEX CHASM" sourceRight="ORCL 10-K / 10-Q" />
            <MotionHold seed={442}>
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
                  modelBadge="CAPEX-TO-BACKLOG BRIDGE"
                  headline="CASH OUT *TODAY* VS. IOUs *LATER*"
                  stampLabel="CASH CHASM"
                />
              </div>
            </MotionHold>
            <CutoutSpecimenStrip
              src="media/ep44/ep44_datacenter_chiller_cutout.png"
              tag="CASH OUT TODAY · IOUs LATER"
              caption="6M FY27 cash CapEx hit $59.3B vs $29.5B OCF — turning FY24's +$11.8B FCF into -$43.2B TTM."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="ORCL 10-Q"
              text="FY24–Q2 FY27 Cash CapEx · Excl. $7.9B Fin. Lease ROU"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 3: b03_lease_trap (572..938) — High-voltage pylon + Debt/Lease Bar Chart + 3D CloudMortgageRackDiorama */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep44/broll/broll_05.mp4"
          kicker="UNBOOKED DATA CENTER LEASES"
          headline="$263B LEASES"
          markerSub="Signed across 15–19 year terms."
          startFrom={10}
          objectPosition="50% 45%"
          durationFrames={B3_S0_DUR}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep44/ep44_bond_certificate_cutout.png"
            label="19-YEAR LOCK-IN"
            sublabel="$263B uncommenced DC halls!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B3_S0_DUR + 24}
            seed={443}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b3S1Start} durationInFrames={B3_S1_DUR}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="DEBT & LEASE STACK (11/26)" sourceRight="ORCL Q2 FY27 10-Q" />
          <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
            <EditorialBarChart
              title="ON-BS DEBT VS. OFF-BS *LEASES*"
              subtitle="Oracle Obligations as of Nov 30, 2026 ($ Billions)"
              rows={[
                { label: "OFF-BS LEASES", value: 263, displayValue: "$263B", isRed: true, note: "15-19 yr" },
                { label: "ON-BS DEBT", value: 135, displayValue: "$135B", isRed: true, note: "Notes" },
                { label: "ON-BS LEASES", value: 53, displayValue: "$53B", note: "Op + Fin" },
              ]}
              maxValue={285}
              surface="ink"
              framed={false}
              width={SAFE_9X16.width - 12}
              height={510}
              startFrame={-24}
              rowStaggerFrames={4}
              barDurationFrames={10}
              seed={444}
            />
          </div>
          <CutoutSpecimenStrip
            src="media/ep44/ep44_bond_certificate_cutout.png"
            tag="UNDISCOUNTED OFF-BOOK RENT"
            caption="Beyond $134.9B debt and $53.0B booked leases, $263B in undiscounted 15–19 yr data center leases wait off-book."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="ORCL 10-Q"
            text="On-BS: $134.9B Debt + $53.0B Leases · Off-BS: $263B"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b3S2Start} durationInFrames={B3_S2_DUR}>
        <GraphPaperDesk surface="cream" vertical>
          <CloudMortgageRackDiorama
            width={1080}
            height={1920}
            mode="vertical_focus"
            zoomScale={0.88}
            showCallouts={false}
            showLedgerGrid={false}
            sweepDurationFrames={B3_S2_DUR}
            editorialLayer={{
              showLedgerGrid: true,
              avoidRects: [{ x: 160, y: 720, w: 760, h: 380 }],
              notes: [
                {
                  badge: "6-YR HARDWARE",
                  text: "GPU racks wear\nout fast (Note 3)",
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
                  seed: 445,
                },
                {
                  badge: "DURATION TRAP",
                  text: "15–19 yr leases vs\n1–5 yr cloud deals",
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
                  seed: 446,
                },
              ],
              miniChart: {
                title: "DURATION MISMATCH",
                unitLabel: "YEARS",
                bars: [
                  { label: "DC Lease Term", value: 19, displayValue: "15–19 YR", isRed: true },
                  { label: "GPU Server Life", value: 6, displayValue: "6 YR" },
                  { label: "Cloud Deals", value: 5, displayValue: "1–5 YR" },
                ],
                position: "bottom-left",
                tone: "ink",
                startFrame: -12,
                durationFrames: B3_S2_DUR + 30,
                width: 396,
              },
              stamp: {
                topLabel: "ORCL ITEM 1A RISK",
                text: "MISMATCH",
                subLabel: "6-yr gear · 19-yr rent",
                x: 500,
                y: 1120,
                width: 376,
                rotationDeg: -1.0,
                startFrame: -12,
              },
            }}
          />
          <SafeEvidenceStrip badge="3D: THE CLOUD MORTGAGE SCALE" sourceRight="ORCL NOTE 3 & 10" />
          <SourceBadge
            tag="ORCL 10-Q"
            text="6-Yr Server Life · 15–19 Yr Leases · 1–5 Yr Deals"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 4: b04_loop_turn (938..1123) — Seamless open-loop payoff into b01_hook (ZERO promo outro!) */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep44/broll/broll_02.mp4"
          kicker="BUSINESS MODEL SWAP · ORCL"
          headline="UTILITY BILLS"
          markerSub="Fixed bills tick every quarter."
          startFrom={10}
          objectPosition="50% 50%"
          durationFrames={B4_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/server_rack_cutout.png"
            label="MARGIN SQUEEZE"
            sublabel="C&S gross margin 78.8% → 61.0%"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B4_S0_DUR + 24}
            seed={447}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b4S1Start} durationInFrames={B4_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-14}
            surface="crimson"
            eyebrow="SOFTWARE TO UTILITY SWAP"
            title="PROFIT → FIXED BILLS"
            sub="Asset-light software profit traded for rigid utility bills"
            sourceRight="ORCL FY24–Q2 FY27"
            rows={[
              { label: "C&S Gross Margin Drop", value: "78.8% → 61.0%", accent: true },
              { label: "On-BS Debt / Off-BS Leases", value: "$135B / $263B" },
              { label: "Trailing 12M Free Cash Flow", value: "-$43.2B", accent: true },
            ]}
            footer="ORCL FY24–FY26 10-K & Q2 FY27 10-Q (NOV 30, 2026) · SEC EDGAR"
            bottomCallout={{
              label: "RIGID UTILITY BILLS",
              note: "Lease rent, interest, and 6-yr GPU write-offs tick every calendar quarter",
              metric: "$135B DEBT",
            }}
          >
            <SafeEvidenceStrip badge="SOFTWARE PROFIT → RIGID BILLS" sourceRight="ORCL SEC EDGAR" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
