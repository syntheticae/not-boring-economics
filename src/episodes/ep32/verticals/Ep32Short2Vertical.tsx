import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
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
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { CaptiveSupplyChainBoard } from "../../../components/nbe/CaptiveSupplyChainBoard";
import { buildVerticalBlooms, buildVerticalSfx, getEp32Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp32Vertical("short2");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..243 (243f)
const B2 = getVBeat(CLIP, "b02_voluntary_choice"); // 243..677 (434f)
const B3 = getVBeat(CLIP, "b03_fifty_fifty_rebate"); // 677..1185 (508f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 1185..1408 (223f)

const S1 = sliceVSubShots(B1, 90); // [81, 81, 81] (<= 2.70s)
const S2 = sliceVSubShots(B2, 90); // [87, 87, 87, 87, 86] (<= 2.90s)
const S3 = sliceVSubShots(B3, 90); // [85, 85, 85, 85, 84, 84] (<= 2.83s)
const S4 = sliceVSubShots(B4, 90); // [75, 74, 74] (<= 2.50s)

/**
 * 8 unique daylight B-roll shots from short2.brollClips (0 duplicates, strictly <= 2.90s per cut, disjoint from Short1):
 * S1[0](81, broll_09_highway_truck) + S2[0](87, broll_11_cardboard_machine) + S2[2](87, broll_12_box_rollers)
 * + S2[4](86, broll_16_bakery_conveyor) + S3[1](85, broll_13_counting_cash) + S3[3](85, broll_14_cash_margin)
 * + S3[5](84, broll_15_wheat_commodity) + S4[1](74, broll_10_interstate_freight)
 * = 669f (47.5% of 1408f).
 */
export const brollDurationFrames = 669;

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

export const Ep32Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B2.startFrame + S2[3].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[4].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B4.startFrame + S4[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.26}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 656, endFrame: 671, fadeFrames: 4 },
          { startFrame: 1165, endFrame: 1180, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..243) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep32/broll/broll_09_highway_truck.mp4"
          kicker="DPZ FY25 FORM 10-K · ITEM 1"
          headline="ZERO MANDATE"
          markerSub="Yet >99.5% of stores buy Domino's dough."
          durationFrames={S1[0].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/warehouse_cutout.png"
            label="VOLUNTARY BUY-IN"
            sublabel="$2.99B sent to HQ!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="VOLUNTARY SUPPLY LOCK-IN" sourceRight="DPZ FY25 10-K" />
          <CutoutStage
            mode="callout-pin"
            cutoutSrc="media/ep32/pizza_box_cutout.png"
            x={104}
            y={416}
            cutoutWidth={252}
            rotationDeg={-5}
            startFrame={-10}
            callouts={[
              {
                label: ">99.5% BUY\nNO MANDATE",
                noteX: 468,
                noteY: 422,
                fromX: 452,
                fromY: 470,
                toX: 344,
                toY: 492,
                curveOffset: -18,
                startFrame: -10,
              },
              {
                label: "$2.99B/YR\nTO CORP HQ",
                noteX: 468,
                noteY: 604,
                fromX: 452,
                fromY: 650,
                toX: 348,
                toY: 622,
                curveOffset: 20,
                startFrame: -8,
              },
            ]}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 856,
              width: SAFE_9X16.width - 16,
              backgroundColor: NBE_COLORS.ink,
              borderLeft: `8px solid ${NBE_COLORS.red}`,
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
              NORTH AMERICA FRANCHISE BUY-IN · DPZ 10-K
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
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                Total U.S. + Canada Stores
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
                7,836 STORES
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                Voluntarily Buying DPZ Food
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                &gt;7,800 (&gt;99.5%)
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/warehouse_cutout.png"
            tag="ZERO LEGAL FORCE"
            caption="Franchisees can source approved ingredients elsewhere — yet >99.5% stay inside."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="DPZ FY25 10-K"
            text="Item 1 Supply Chain · 7,186 U.S. + 650 Canada Stores"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-12}
          surface="ink"
          eyebrow="CAPTIVE WITHOUT COERCION"
          title=">99.5% VOLUNTARY"
          sub="Zero rule forces buy-in — yet stores wire HQ $2.99B!"
          sourceRight="DPZ FY25 10-K ITEM 1"
          rows={[
            { label: "U.S. + Canada Footprint", value: "7,836 STORES" },
            { label: "Voluntary DPZ Buyers", value: ">7,800 (>99.5%)", accent: true },
            { label: "FY25 Supply Revenue", value: "$2,989.5M", accent: true },
          ]}
          footer="DPZ FORM 10-K · 'SUBSTANTIALLY ALL' U.S. & CANADA STORES BUY IN"
          bottomCallout={{
            label: "NO CONTRACT TRAP",
            note: "Approved external suppliers are allowed",
            metric: "$2.99B",
          }}
        />
      </Sequence>

      {/* Beat 2: b02_voluntary_choice (243..677) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep32/broll/broll_11_cardboard_machine.mp4"
          kicker="FAST-FOOD SUPPLY CONTRACTS"
          headline="MOST CHAINS TRAP"
          markerSub="Strict clauses lock franchisees to HQ."
          durationFrames={S2[0].durationFrames}
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep32/pizza_box_cutout.png"
            label="RIVAL PLAYBOOK"
            sublabel="Mandated dough purchases!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S2[0].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-12}
            surface="cream"
            eyebrow="PIZZA RIVAL CONTRACT AUDIT"
            title="MANDATED VS. VOLUNTARY"
            sub="Papa John's requires dough orders — Domino's doesn't!"
            sourceRight="DPZ · PZZA · YUM 10-K"
            rows={[
              { label: "Papa John's (PZZA)", value: "MANDATED", accent: true },
              { label: "Domino's (DPZ)", value: "VOLUNTARY", accent: true },
              { label: "Pizza Hut (YUM)", value: "OUTSOURCED" },
            ]}
            footer="PZZA 10-K (13 QC CENTERS) · DPZ 10-K (30 CENTERS) · YUM (RSCS)"
            bottomCallout={{
              label: "TWO OPPOSITE MODELS",
              note: "Papa John's forces buy-in; Domino's earns it",
              metric: "NO FORCE",
            }}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep32/broll/broll_12_box_rollers.mp4"
          kicker="DOMESTIC DOUGH RULES"
          headline="FREE TO SWITCH"
          markerSub="U.S. owners can source approved food elsewhere."
          durationFrames={S2[2].durationFrames}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="SUPPLY SHARE OF REV"
            unitLabel="FY25 10-K"
            bars={[
              { label: "Domino's (Voluntary)", value: 60.5, displayValue: "60.5%", isRed: true },
              { label: "Papa John's (Mandated)", value: 45.3, displayValue: "45.3%" },
              { label: "Pizza Hut (Outsourced)", value: 0.5, displayValue: "0.0%" },
            ]}
            position="bottom-right"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={S2[2].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="VOLUNTARY PARTICIPATION RATE" sourceRight="DPZ FY25 10-K" />
            <MarkerSplitBar
              title=">7,800 OF *7,836 STORES*"
              subtitle="North American stores choosing corporate supply centers voluntarily"
              segments={[
                { label: ">7,800 Voluntary Buyers", value: 88, displayValue: ">99.5% BUY", isRed: true },
                { label: "<0.5%", value: 12, displayValue: "<36" },
              ]}
              surface="ink"
              x={SAFE_9X16.left + 6}
              y={376}
              width={SAFE_9X16.width - 12}
              height={356}
              startFrame={-16}
              seed={323}
            />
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
                  U.S. + CANADA
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 54,
                    fontWeight: 700,
                    lineHeight: 0.98,
                    color: "#FAFAF7",
                    marginTop: 6,
                  }}
                >
                  7,836
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 6 }}>
                  7,186 U.S. + 650 CA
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
                  VOLUNTARY BUY
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 54,
                    fontWeight: 700,
                    lineHeight: 0.98,
                    color: NBE_SURFACES.ink.accentText,
                    marginTop: 6,
                  }}
                >
                  &gt;99.5%
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 6 }}>
                  Virtually zero exit
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep32/dough_ball_cutout.png"
              tag="OPEN EXIT DOOR"
              caption="Domino's leaves the supplier exit unlocked — yet almost nobody ever walks away."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="DPZ FY25 10-K"
              text="Item 1 · >7,800 Stores Supplied Voluntarily"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep32/broll/broll_06_dough_conveyor.mp4"
          kicker="NOBODY WALKS AWAY"
          headline="WHY STAY IN?"
          markerSub="The answer sits in one year-end clause."
          durationFrames={S2[4].durationFrames}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep32/dough_ball_cutout.png"
            label="ALMOST ZERO DEFECTION"
            sublabel="One clause locks them in!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S2[4].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 3: b03_fifty_fifty_rebate (677..1185) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="50/50 PROFIT-SHARING BOARD" sourceRight="DPZ FY25 10-K" />
            <MotionHold seed={322}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 8,
                  top: 362,
                  width: 860,
                  transform: "scale(0.93)",
                  transformOrigin: "top left",
                }}
              >
                <CaptiveSupplyChainBoard
                  compact
                  width={860}
                  startFrame={-12}
                  stampFrame={6}
                  sourceTag="DPZ FY2025 FORM 10-K · ITEM 1 & NOTE 1"
                  modelBadge="50/50 REBATE LOCK-IN"
                  headline="Buy 100% Food. *Split 50% Profit.*"
                  leftHeader="1. VOLUNTARY 100% BUY-IN"
                  leftBadge=">99.5% STORES"
                  leftHeroValue="$193M"
                  leftHeroSub="FY25 50% profit-sharing rebate"
                  leftMarginBadge="~$25.5K / STORE"
                  leftDetailLine="Contra-revenue paid back at year-end"
                  conduitTopLabel="50 / 50 SPLIT"
                  conduitCenterBadge="~$25.5K / YR"
                  rightHeader="2. SUPPLY CENTER PROFIT SPLIT"
                  rightBadge="PRE-TAX REBATE"
                  splitRows={[
                    {
                      label: "FRANCHISEES (100% BUY-IN)",
                      revenuePct: 50,
                      revenueLabel: "50% PROFIT",
                      profitPct: 99.5,
                      profitLabel: "$193M BACK",
                      isHeroRed: true,
                    },
                    {
                      label: "CORPORATE HQ (RETAINED)",
                      revenuePct: 50,
                      revenueLabel: "50% PROFIT",
                      profitPct: 27,
                      profitLabel: "10.7% MARGIN",
                    },
                  ]}
                  metrics={[
                    { label: "VOLUNTARY", value: ">99.5%" },
                    { label: "FY25 REBATE", value: "$193M", isRed: true },
                    { label: "AVG / STORE", value: "~$25.5K", isRed: true },
                  ]}
                  footerLeft="Profit-sharing turns wholesale markup into a co-op dividend."
                  footerRight="50/50 REBATE"
                  cutoutSrc="media/nbe/cash_brick_cutout.png"
                />
              </div>
            </MotionHold>
            <SourceBadge
              tag="DPZ 10-K NOTE 1"
              text="50% Pre-Tax Center Profits · $193.0M Returned in FY25"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep32/broll/broll_13_counting_cash.mp4"
          kicker="50/50 PROFIT-SHARING CLAUSE"
          headline="50% HANDED BACK"
          markerSub="Buy 100% food & split center profits 50/50."
          durationFrames={S3[1].durationFrames}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="50% PRE-TAX REBATE"
            sublabel="Paid back at year-end!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S3[1].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="50% REBATE GROWTH · FY23–FY25" sourceRight="DPZ FY25 10-K" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="50% *REBATE GROWTH*"
                subtitle="Annual supply profit-sharing checks returned to stores"
                rows={[
                  { label: "FY2023", value: 138.7, displayValue: "$138.7M", note: "50% share" },
                  { label: "FY2024", value: 164.0, displayValue: "$164.0M", note: "+18.2% YoY" },
                  { label: "FY2025", value: 193.0, displayValue: "$193.0M", isRed: true, note: "+39% vs 23" },
                ]}
                maxValue={215}
                surface="ink"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={540}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={324}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="CONTRA-REVENUE DIVIDEND"
              caption="Profit-sharing checks climbed +39% in two years — from $138.7M to $193.0M."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="DPZ FY25 10-K"
              text="Item 1 & Note 1 · FY23 $138.7M · FY24 $164.0M · FY25 $193.0M"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep32/broll/broll_14_cash_margin.mp4"
          kicker="FY2025 REBATE PAYOUT"
          headline="$193 MILLION"
          markerSub="Returned straight to franchised store owners."
          durationFrames={S3[3].durationFrames}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="50% REBATE CLIMB"
            unitLabel="DPZ 10-K"
            bars={[
              { label: "FY25 (~$25.5K / Store)", value: 193.0, displayValue: "$193.0M", isRed: true },
              { label: "FY24 Profit-Sharing", value: 164.0, displayValue: "$164.0M" },
              { label: "FY23 Profit-Sharing", value: 138.7, displayValue: "$138.7M" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={S3[3].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-12}
            surface="crimson"
            eyebrow="PER-STORE ANNUAL CHECK"
            title="~$25.5K / STORE"
            sub="Average year-end rebate across U.S. & Canada stores!"
            sourceRight="DPZ FY25 10-K ITEM 1"
            rows={[
              { label: "FY25 Rebate Pool", value: "$193.0M", accent: true },
              { label: "Avg Check / Fr. Store", value: "~$25,500 / YR", accent: true },
              { label: "Avg U.S. Owner Fleet", value: "~9 STORES" },
            ]}
            footer="754 U.S. FRANCHISEES · ~9 STORES AVG · ~99% RENEWAL RATE"
            bottomCallout={{
              label: "GOLDEN HANDCUFF",
              note: "Walking away forfeits ~$25.5K per kitchen",
              metric: "~$25.5K",
            }}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep32/broll/broll_15_wheat_commodity.mp4"
          kicker="U.S. & CANADA SUPPLY NETWORK"
          headline="CO-OP SCALE"
          markerSub="30 centers pool bulk flour & cheese buying."
          durationFrames={S3[5].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/thermal_receipt_cutout.png"
            label="U.S. + CANADA POOL"
            sublabel="~$25.5K avg annual bonus!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S3[5].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 4: b04_loop_turn (1185..1408) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="MARKUP RESENTMENT VS. CO-OP BONUS" sourceRight="DPZ FY25 10-K" />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 374,
              width: SAFE_9X16.width - 16,
              backgroundColor: NBE_COLORS.receipt,
              border: `3px solid ${NBE_COLORS.ink}`,
              borderTop: `9px solid ${NBE_COLORS.red}`,
              padding: "22px 24px",
              boxSizing: "border-box",
              boxShadow: "0 18px 36px rgba(17,17,17,0.14)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <Img
                src={staticFile("media/nbe/cash_brick_cutout.png")}
                style={{
                  width: 112,
                  height: 112,
                  objectFit: "contain",
                  flexShrink: 0,
                  filter: "drop-shadow(0 10px 18px rgba(17,17,17,0.22))",
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: 1.5,
                    color: NBE_COLORS.red,
                  }}
                >
                  INCENTIVE ALIGNMENT FLIP
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 48,
                    fontWeight: 700,
                    color: NBE_COLORS.ink,
                    lineHeight: 1.0,
                    marginTop: 6,
                  }}
                >
                  HQ = BULK-BUYING CO-OP
                </div>
              </div>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
                marginTop: 22,
                paddingTop: 18,
                borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`,
              }}
            >
              <div style={{ backgroundColor: "#F2EFE7", border: `2px solid ${NBE_COLORS.ink}`, padding: "14px 16px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted }}>
                  MANDATED CHAIN
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6 }}>
                  RESENTED TAX
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 15, fontWeight: 600, color: NBE_COLORS.muted, marginTop: 4 }}>
                  Forced markup · 0% rebate
                </div>
              </div>
              <div style={{ backgroundColor: NBE_COLORS.ink, border: `2px solid ${NBE_COLORS.red}`, padding: "14px 16px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  DOMINO&apos;S 50/50
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF", marginTop: 6 }}>
                  CO-OP BONUS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 15, fontWeight: 600, color: "#D5D2CA", marginTop: 4 }}>
                  Voluntary · ~$25.5K/yr back
                </div>
              </div>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/red_storefront_cutout.png"
            tag="SHARED BULK DIVIDEND"
            caption="Store owners treat headquarters like a bulk-buying co-op paying a yearly bonus."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="DPZ FY25 10-K"
            text="~99% Franchise Renewal · $193.0M Profit-Sharing Pool"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep32/broll/broll_10_interstate_freight.mp4"
          headline="YEARLY BONUS"
          markerSub="Bulk co-op checks lock in >99.5% buy-in."
          headlineTop={428}
          durationFrames={S4[1].durationFrames}
          brightness={1.08}
        >
          <SafeEvidenceStrip badge="BULK-BUYING CO-OP FLYWHEEL" sourceRight="DPZ FY25 10-K" />
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/red_storefront_cutout.png"
            label="~$25.5K / STORE"
            sublabel="Shared co-op dividend!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S4[1].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-12}
            surface="ink"
            eyebrow="THE VOLUNTARY MOAT"
            title="BULK CO-OP DIVIDEND: $25.5K/YR"
            sub="A yearly profit-sharing bonus — which explains why..."
            sourceRight="DPZ FY25 10-K · NOTE 1"
            rows={[
              { label: "Voluntary Store Buy-In", value: ">99.5% (>7,800)" },
              { label: "FY25 50% Rebate Pool", value: "$193.0M", accent: true },
              { label: "Avg Yearly Store Check", value: "~$25,500 / YR", accent: true },
            ]}
            footer="DPZ FY25 FORM 10-K · 50% SUPPLY CENTER PROFIT-SHARING · LOOP SEAM"
            bottomCallout={{
              label: "DPZ FY25 FORM 10-K",
              note: "Shared profits turn suppliers into partners",
              metric: "$25.5K/YR",
            }}
          >
            <SafeEvidenceStrip badge="THE VOLUNTARY MOAT" sourceRight="DPZ FY25 10-K" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
