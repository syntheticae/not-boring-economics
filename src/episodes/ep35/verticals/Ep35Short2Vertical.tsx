import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  CutoutSpecimenStrip,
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
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { EquipmentRefreshDiorama } from "../components/EquipmentRefreshDiorama";
import { buildVerticalBlooms, buildVerticalSfx, getEp35Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp35Vertical("short2");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..283 (283f)
const B2 = getVBeat(CLIP, "b02_franchise_tollbooth"); // 283..781 (498f)
const B3 = getVBeat(CLIP, "b03_mandatory_reequip"); // 781..1337 (556f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 1337..1528 (191f)

// Beat 1 (283f): 3 crisp sub-shots aligned to spoken clauses (all <= 103f / 3.43s)
const B1_S0_DUR = 90; // 0..90 (broll_09)
const B1_S1_DUR = 103; // 90..193 (89.9% FRANCHISED VerticalForensicSlab)
const B1_S2_DUR = B1.durationFrames - B1_S0_DUR - B1_S1_DUR; // 90f: 193..283 (broll_10)

// Beat 2 (498f): 5 crisp sub-shots (all <= 105f / 3.50s)
const B2_S0_DUR = 94; // 283..377 (broll_11)
const B2_S1_DUR = 105; // 377..482 (EditorialBarChart: 71.9% vs 37.8% vs 30.5%)
const B2_S2_DUR = 95; // 482..577 (broll_12)
const B2_S3_DUR = 105; // 577..682 (crimson CutoutStage callout-pin 7% POS CUT)
const B2_S4_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR - B2_S2_DUR - B2_S3_DUR; // 99f: 682..781 (broll_13)

// Beat 3 (556f): 5 sub-shots with ONE <=170f 3D EquipmentRefreshDiorama hero shot
const B3_S0_DUR = 92; // 781..873 (broll_14)
const B3_S1_DUR = 168; // 873..1041 (168f <= 170f 9:16 3D EquipmentRefreshDiorama)
const B3_S2_DUR = 94; // 1041..1135 (broll_15)
const B3_S3_DUR = 104; // 1135..1239 (MarkerSplitBar + $310.1M EQUIP · 87.8% RE-EQUIP GROWTH)
const B3_S4_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR - B3_S2_DUR - B3_S3_DUR; // 98f: 1239..1337 (broll_16)

// Beat 4 (191f): [96, 95] (<= 3.20s)
const S4 = sliceVSubShots(B4, 96);

/**
 * 8 unique daylight B-roll shots (broll_09..broll_16, 0 within-vertical duplicates, disjoint from Short 1, all <= 3.30s):
 * B1_S0(90, broll_09) + B1_S2(90, broll_10)
 * + B2_S0(94, broll_11) + B2_S2(95, broll_12) + B2_S4(99, broll_13)
 * + B3_S0(92, broll_14) + B3_S2(94, broll_15) + B3_S4(98, broll_16)
 * = 752f (49.2% of 1528f).
 */
export const brollDurationFrames = 752;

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

export const Ep35Short2Vertical: React.FC = () => {
  const b1S1Start = B1.startFrame + B1_S0_DUR;
  const b1S2Start = b1S1Start + B1_S1_DUR;

  const b2S1Start = B2.startFrame + B2_S0_DUR;
  const b2S2Start = b2S1Start + B2_S1_DUR;
  const b2S3Start = b2S2Start + B2_S2_DUR;
  const b2S4Start = b2S3Start + B2_S3_DUR;

  const b3S1Start = B3.startFrame + B3_S0_DUR;
  const b3S2Start = b3S1Start + B3_S1_DUR;
  const b3S3Start = b3S2Start + B3_S2_DUR;
  const b3S4Start = b3S3Start + B3_S3_DUR;

  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: b1S1Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b2S1Start + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b2S3Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: b3S1Start + 6, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b3S3Start + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.26}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 758, endFrame: 774, fadeFrames: 4 },
          { startFrame: 1315, endFrame: 1330, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..283) */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep35/broll/broll_09.mp4"
          kicker="PLNT FY2025 SEC 10-K · NOTE 19"
          headline="71.9% MARGIN"
          markerSub="Not from running clubs — from franchising them."
          durationFrames={B1_S0_DUR}
          brightness={1.03}
        >
          <BrollFloatingStatChartNBE
            title="71.9% SEG. EBITDA"
            unitLabel="FY25 10-K"
            bars={[
              { label: "Franchise Segment", value: 71.9, displayValue: "71.9%", isRed: true },
              { label: "Corporate Clubs", value: 37.8, displayValue: "37.8%" },
              { label: "Equipment Sales", value: 30.5, displayValue: "30.5%" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B1_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b1S1Start} durationInFrames={B1_S1_DUR}>
        <VerticalForensicSlab
          revealStartFrame={-12}
          surface="ink"
          eyebrow="ASSET-LIGHT EMPIRE · 2,896 CLUBS"
          title="89.9% FRANCHISED"
          sub="HQ skips leases on 2,604 clubs and clears 71.9% EBITDA!"
          sourceRight="PLNT FY25 10-K"
          rows={[
            { label: "Franchised Locations", value: "2,604 (89.9%)", accent: true },
            { label: "Corporate-Owned Clubs", value: "292 (10.1%)" },
            { label: "Franchise Seg. EBITDA", value: "$336.6M (71.9%)", accent: true },
          ]}
          footer="NOTE 19 SEGMENT AUDIT · $468.0M FRANCHISE REV · 88.4% EX-NAF"
          bottomCallout={{
            label: "THE REAL ENGINE",
            note: "Outside owners pay rent; HQ takes the toll",
            metric: "71.9%",
          }}
        >
          <SafeEvidenceStrip badge="89.9% FRANCHISED EMPIRE" sourceRight="PLNT FY25 10-K" />
        </VerticalForensicSlab>
      </Sequence>

      <Sequence from={b1S2Start} durationInFrames={B1_S2_DUR}>
        <VerticalFullBleedBroll
          src="media/ep35/broll/broll_10.mp4"
          kicker="86 FRANCHISE GROUPS · 12-YR TERMS"
          headline="2,604 OF 2,896"
          markerSub="Franchisees carry the leases and payroll."
          durationFrames={B1_S2_DUR}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/property_deed_cutout.png"
            label="89.9% FRANCHISED"
            sublabel="Only 292 corporate clubs!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B1_S2_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 2: b02_franchise_tollbooth (283..781) */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep35/broll/broll_11.mp4"
          kicker="SUBURBAN PLAZA REALITY"
          headline="NOT HQ'S RENT"
          markerSub="Outside operators carry leases & front-desk staff."
          durationFrames={B2_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/tollgate_booth_cutout.png"
            label="LEASE RISK OFFLOADED"
            sublabel="98% in 3+ club groups!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B2_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S1Start} durationInFrames={B2_S1_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="3-SEGMENT EBITDA MARGINS" sourceRight="PLNT FY25 10-K" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="FRANCHISE *MARGIN GAP*"
                subtitle="FY2025 Segment EBITDA % of revenue (Note 19 audit)"
                rows={[
                  { label: "FRANCHISE", value: 71.9, displayValue: "71.9%", isRed: true, note: "$336.6M" },
                  { label: "CORP. CLUBS", value: 37.8, displayValue: "37.8%", note: "$206.3M" },
                  { label: "EQUIPMENT", value: 30.5, displayValue: "30.5%", note: "$94.5M" },
                ]}
                maxValue={82}
                surface="cream"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={510}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={355}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="88.4% MARGIN EX-NAF"
              caption="Franchise revenue ($468.0M) drops $336.6M into segment EBITDA without local club leases."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="SEC NOTE 19"
              text="FY25: $1,324.1M Rev · $551.6M Adj. EBITDA (41.7%)"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b2S2Start} durationInFrames={B2_S2_DUR}>
        <VerticalFullBleedBroll
          src="media/ep35/broll/broll_12.mp4"
          kicker="FRANCHISE AGREEMENT · ITEM 1"
          headline="UP TO 7% CUT"
          markerSub="63% of clubs pay the full 7.0% royalty rate."
          durationFrames={B2_S2_DUR}
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep35/gym_padlock_cutout.png"
            label="POS AUTO-DEDUCT"
            sublabel="6.7% avg · $314.6M/yr!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B2_S2_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S3Start} durationInFrames={B2_S3_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="crimson" vertical>
            <SafeEvidenceStrip badge="FIRST-IN-LINE POS TOLLBOOTH" sourceRight="PLNT FY25 10-K" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep35/gym_padlock_cutout.png"
              x={108}
              y={408}
              cutoutWidth={228}
              rotationDeg={-3}
              startFrame={-10}
              arrowColor="#FFFFFF"
              noteColor="#FFFFFF"
              callouts={[
                {
                  label: "7% POS CUT\nAUTO-SKIM",
                  noteX: 472,
                  noteY: 422,
                  fromX: 456,
                  fromY: 470,
                  toX: 342,
                  toY: 496,
                  curveOffset: -18,
                  startFrame: -10,
                },
                {
                  label: "$314.6M/YR\nROYALTY FEE",
                  noteX: 472,
                  noteY: 604,
                  fromX: 456,
                  fromY: 650,
                  toX: 342,
                  toY: 626,
                  curveOffset: 20,
                  startFrame: -8,
                },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 850,
                width: SAFE_9X16.width - 16,
                backgroundColor: "#14161C",
                border: "2.5px solid rgba(255,255,255,0.34)",
                borderLeft: "8px solid #FFFFFF",
                padding: "18px 22px",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: 1.5,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                POS ROYALTY WATERFALL · FY2025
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
                  System-Wide Member Billings
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FAFAF7" }}>
                  $5.3 BILLION
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                  HQ Royalty + Fees Skim
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  $357.2M / YR
                </span>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="PAID BEFORE OWNERS"
              caption="The billing processor deducts HQ's royalty & ad fees before franchisees receive net cash."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="PLNT 10-K"
              text="$314.6M Royalties + $42.6M Fees + $87.0M NAF (FY25)"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b2S4Start} durationInFrames={B2_S4_DUR}>
        <VerticalFullBleedBroll
          src="media/ep35/broll/broll_13.mp4"
          kicker="DEDUCTED AT BILLING PROCESSOR"
          headline="PAID FIRST"
          markerSub="$5.3B system billings feed HQ's top-line skim."
          durationFrames={B2_S4_DUR}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="ROYALTY RATE CLIMB"
            unitLabel="PLNT 10-K"
            bars={[
              { label: "U.S. Royalty Ceiling", value: 7.0, displayValue: "7.0%", isRed: true },
              { label: "FY25 System Average", value: 6.7, displayValue: "6.7%", isRed: true },
              { label: "FY21 System Average", value: 6.4, displayValue: "6.4%" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-24}
            durationFrames={B2_S4_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 3: b03_mandatory_reequip (781..1337) */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep35/broll/broll_14.mp4"
          kicker="CAPTIVE SUPPLY CHAIN · ITEM 1"
          headline="CAPTIVE GEAR"
          markerSub="Franchisees must buy official PF machines."
          durationFrames={B3_S0_DUR}
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep35/gym_treadmill_cutout.png"
            label="MANDATORY GEAR SALES"
            sublabel="Bought straight from PLNT HQ!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B3_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* 9:16 3D Hero Diorama (168f <= 170f for fast cloud render) */}
      <Sequence from={b3S1Start} durationInFrames={B3_S1_DUR}>
        <AbsoluteFill style={{ backgroundColor: "#FAFAF7" }}>
          <EquipmentRefreshDiorama
            width={1080}
            height={1920}
            zoomScale={0.58}
            mode="refresh_cycle"
            startFrame={0}
            sweepDurationFrames={B3_S1_DUR}
            showCallouts={false}
            showLedgerGrid={false}
            editorialLayer={{
              showLedgerGrid: true,
              avoidRects: [{ x: 150, y: 700, w: 780, h: 350 }],
              notes: [
                {
                  badge: "2,604 CLUBS",
                  text: "Mandatory swap\nevery 5–9 years",
                  x: SAFE_9X16.left + 12,
                  y: 472,
                  arrowStartX: 222,
                  arrowStartY: 594,
                  targetX: 298,
                  targetY: 874,
                  curveOffset: 24,
                  startFrame: -12,
                  fontSize: 32,
                  maxWidth: 332,
                  seed: 356,
                },
                {
                  badge: "PLNT HQ HUB",
                  text: "$310.1M sales\n31.2% gross mgn",
                  x: SAFE_9X16.left + 448,
                  y: 472,
                  arrowStartX: 686,
                  arrowStartY: 594,
                  targetX: 742,
                  targetY: 858,
                  curveOffset: -28,
                  startFrame: -6,
                  fontSize: 32,
                  maxWidth: 344,
                  seed: 357,
                },
              ],
              miniChart: {
                title: "FY25 EQUIP GROWTH",
                unitLabel: "+$54.0M YoY",
                bars: [
                  { label: "Club Re-Equips", value: 47.4, displayValue: "$47.4M", isRed: true },
                  { label: "New Club Opens", value: 6.6, displayValue: "$6.6M" },
                ],
                position: "bottom-left",
                tone: "ink",
                startFrame: -12,
                durationFrames: B3_S1_DUR + 30,
                width: 396,
              },
              stamp: {
                topLabel: "CAPTIVE REFRESH",
                text: "87.8% RE-EQUIP",
                subLabel: "OF FY25 EQUIP GROWTH",
                x: 500,
                y: 1124,
                width: 376,
                rotationDeg: -2.0,
                startFrame: -12,
              },
            }}
          />
          <SafeEvidenceStrip badge="3D CAPTIVE EQUIPMENT ENGINE" sourceRight="PLNT FY25 10-K" />
          <SourceBadge
            tag="SEC ITEM 7"
            text="5–9 Yr Mandatory Refresh · $310.1M Rev · $94.5M EBITDA"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={b3S2Start} durationInFrames={B3_S2_DUR}>
        <VerticalFullBleedBroll
          src="media/ep35/broll/broll_15.mp4"
          kicker="NEW GROWTH MODEL · FY25 10-K"
          headline="$310.1M GEAR"
          markerSub="Up +21.1% YoY with 31.2% gross margin."
          durationFrames={B3_S2_DUR}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="$96.6M GROSS PROFIT"
            sublabel="31.2% margin on captive gear!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B3_S2_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b3S3Start} durationInFrames={B3_S3_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="$310.1M EQUIP · 87.8% RE-EQUIP GROWTH" sourceRight="PLNT FY25 10-K" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 372 }}>
              <EditorialBarChart
                title="87.8% FROM *RE-EQUIPS*"
                subtitle="FY2025 Equipment revenue growth breakdown (+$54.0M YoY)"
                rows={[
                  { label: "CLUB RE-EQUIPS", value: 47.4, displayValue: "$47.4M", isRed: true, note: "87.8% of gain" },
                  { label: "NEW CLUB OPENS", value: 6.6, displayValue: "$6.6M", note: "12.2% of gain" },
                ]}
                maxValue={54}
                surface="ink"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={380}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={358}
              />
            </div>
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 786,
                width: SAFE_9X16.width - 16,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "6px solid #FAFAF7",
                  padding: "16px 18px",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    color: "#D5D2CA",
                  }}
                >
                  EQUIPMENT SALES
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 50,
                    fontWeight: 700,
                    lineHeight: 0.98,
                    color: "#FAFAF7",
                    marginTop: 6,
                  }}
                >
                  $310.1M
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 6 }}>
                  +$54.0M YoY · 31.2% GM
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: `6px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "16px 18px",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  RE-EQUIP GROWTH
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 50,
                    fontWeight: 700,
                    lineHeight: 0.98,
                    color: NBE_SURFACES.ink.accentText,
                    marginTop: 6,
                  }}
                >
                  87.8%
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 6 }}>
                  $47.4M of $54.0M gain
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep35/gym_treadmill_cutout.png"
              tag="BUILT-IN REPEAT DEMAND"
              caption="Even lightly used treadmills hit the mandatory 5–9 year replacement clock — locking in HQ sales."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="PLNT 10-K"
              text="Item 7: $47.4M Re-Equip vs. $6.6M New Club Growth"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b3S4Start} durationInFrames={B3_S4_DUR}>
        <VerticalFullBleedBroll
          src="media/ep35/broll/broll_16.mp4"
          kicker="MANDATORY REFRESH SCHEDULE"
          headline="5–9 YR CYCLE"
          markerSub="Plus $22.9M placement fees & upfront deposits."
          durationFrames={B3_S4_DUR}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="5–9 YR CYCLE ENGINE"
            unitLabel="FY25 10-K"
            bars={[
              { label: "Re-Equip Growth Share", value: 87.8, displayValue: "87.8%", isRed: true },
              { label: "Equipment Gross Margin", value: 31.2, displayValue: "31.2%" },
              { label: "Equipment Seg. EBITDA", value: 30.5, displayValue: "30.5%" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-24}
            durationFrames={B3_S4_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 4: b04_loop_turn (1337..1528) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="TWO ASSET-LIGHT CASH STREAMS" sourceRight="PLNT FY25 10-K" />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 382,
              width: SAFE_9X16.width - 16,
              height: 412,
              backgroundColor: "#FFFFFF",
              border: `3px solid ${NBE_COLORS.ink}`,
              borderTop: `8px solid ${NBE_COLORS.red}`,
              padding: "20px 24px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 14px 32px rgba(17,17,17,0.12)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 82,
                  fontWeight: 700,
                  lineHeight: 0.9,
                  letterSpacing: 1,
                  color: NBE_COLORS.red,
                }}
              >
                TOLLBOOTH
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: 1.4,
                  color: NBE_COLORS.ink,
                  backgroundColor: "#F3F1E8",
                  border: `2px solid ${NBE_COLORS.ink}`,
                  padding: "5px 10px",
                }}
              >
                HQ ASSET-LIGHT MODEL
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                borderTop: "2px dashed rgba(17,17,17,0.22)",
                paddingTop: 14,
              }}
            >
              <Img
                src={staticFile("media/nbe/tollgate_booth_cutout.png")}
                style={{
                  width: 248,
                  height: 244,
                  objectFit: "contain",
                  flexShrink: 0,
                  filter: "drop-shadow(0 12px 18px rgba(17,17,17,0.22))",
                }}
              />
              <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                <div
                  style={{
                    backgroundColor: "#14161C",
                    color: "#FAFAF7",
                    padding: "10px 14px",
                    borderLeft: `6px solid ${NBE_COLORS.red}`,
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    STREAM 01 · POS ROYALTY SKIM
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 700, lineHeight: 1.05, marginTop: 2 }}>
                    UP TO 7.0% OFF THE TOP
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: "#F6F4EC",
                    color: NBE_COLORS.ink,
                    padding: "10px 14px",
                    border: `2px solid ${NBE_COLORS.ink}`,
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted }}>
                    STREAM 02 · CAPTIVE RE-EQUIPS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 700, lineHeight: 1.05, marginTop: 2 }}>
                    $310.1M · 87.8% REFRESH
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    color: NBE_COLORS.ink,
                    letterSpacing: 0.8,
                  }}
                >
                  OUTSIDE OWNERS CARRY 89.9% OF LEASES
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 816,
              width: SAFE_9X16.width - 16,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                backgroundColor: "#FFFFFF",
                border: `2.5px solid ${NBE_COLORS.ink}`,
                borderTop: `6px solid ${NBE_COLORS.ink}`,
                padding: "16px 18px",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.4, color: NBE_COLORS.muted }}>
                ROYALTY TOLL
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 700, lineHeight: 0.98, color: NBE_COLORS.ink, marginTop: 6 }}>
                71.9% EBITDA
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: NBE_COLORS.muted, marginTop: 6 }}>
                $336.6M Franchise EBITDA
              </div>
            </div>
            <div
              style={{
                backgroundColor: "#FFFFFF",
                border: `2.5px solid ${NBE_COLORS.red}`,
                borderTop: `6px solid ${NBE_COLORS.red}`,
                padding: "16px 18px",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.4, color: NBE_COLORS.red }}>
                CAPTIVE GEAR
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 700, lineHeight: 0.98, color: NBE_COLORS.red, marginTop: 6 }}>
                $310.1M
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: NBE_COLORS.muted, marginTop: 6 }}>
                5–9 yr mandatory refresh
              </div>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/ep35/gym_treadmill_cutout.png"
            tag="DOUBLE COMPOUNDER"
            caption="Franchisees carry 89.9% of club leases while paying HQ both a 7% POS royalty and gear re-equips."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="SEC 10-K"
            text="2,604 Franchised Clubs · $1.32B Consolidated Rev"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-20}
            surface="ink"
            eyebrow="THE ASSET-LIGHT SPLIT"
            title="TOLLBOOTH ENGINE"
            sub="Franchise leases & mandatory gear cycles create a split where..."
            sourceRight="PLNT FY25 10-K"
            rows={[
              { label: "Franchised Footprint", value: "89.9% (2,604 CLUBS)" },
              { label: "Franchise Seg. EBITDA", value: "71.9% ($336.6M)", accent: true },
              { label: "Captive Gear Sales", value: "$310.1M (87.8% RE-EQUIP)", accent: true },
            ]}
            footer="PLNT FY2025 FORM 10-K · NOTE 19 · 7.0% POS ROYALTY"
            bottomCallout={{
              label: "ASSET-LIGHT MOAT",
              note: "Franchisees pay rent; HQ takes royalties & gear",
              metric: "71.9%",
            }}
          >
            <SafeEvidenceStrip badge="TOLLBOOTH ENGINE" sourceRight="PLNT FY25 10-K" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
