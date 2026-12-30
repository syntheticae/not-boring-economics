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
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { AsymmetricLemonCollapseBoard } from "../../../components/nbe/AsymmetricLemonCollapseBoard";
import { buildVerticalBlooms, buildVerticalSfx, getEp33Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp33Vertical("short1");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..214 (214f)
const B2 = getVBeat(CLIP, "b02_myth_vs_math"); // 214..661 (447f)
const B3 = getVBeat(CLIP, "b03_lemon_twist"); // 661..1169 (508f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 1169..1316 (147f)

const S1 = sliceVSubShots(B1, 90); // [72, 71, 71] (<= 2.40s)
const S2 = sliceVSubShots(B2, 92); // [90, 90, 89, 89, 89] (<= 3.00s)
const S3 = sliceVSubShots(B3, 90); // [85, 85, 85, 85, 84, 84] (<= 2.83s)
const S4 = sliceVSubShots(B4, 90); // [74, 73] (<= 2.47s)

/**
 * 8 unique daylight B-roll shots (broll_01..broll_08, 0 duplicates, strictly <= 3.00s per cut):
 * S1[0](72, broll_01) + S2[0](90, broll_03) + S2[2](89, broll_04) + S2[4](89, broll_05)
 * + S3[0](85, broll_06) + S3[2](85, broll_08) + S3[4](84, broll_07) + S4[0](74, broll_02)
 * = 668f (50.8% of 1316f).
 */
export const brollDurationFrames = 668;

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

export const Ep33Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B2.startFrame + S2[3].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[3].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[5].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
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
          { startFrame: 639, endFrame: 655, fadeFrames: 4 },
          { startFrame: 1148, endFrame: 1163, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..214) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep33/broll/broll_03.mp4"
          kicker="KBB / COX AUTO · NOV 2026"
          headline="LOSE $5,100"
          markerSub="In 10 feet without a single dent."
          durationFrames={S1[0].durationFrames}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep33/red_sedan_cutout.png"
            label="10-FOOT CURB DROP"
            sublabel="-10% (~$5,109) instant hit!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="ZERO WEAR · INSTANT PRICE DROP" sourceRight="KBB · EDMUNDS" />
          <CutoutStage
            mode="callout-pin"
            cutoutSrc="media/ep33/car_key_fob_cutout.png"
            x={108}
            y={412}
            cutoutWidth={248}
            rotationDeg={-5}
            startFrame={-10}
            callouts={[
              {
                label: "10-FT DROP\n-$5,109",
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
                label: "0 MILES\nNO DAMAGE",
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
              backgroundColor: "#181B22",
              border: "2px solid rgba(250,250,247,0.24)",
              borderLeft: `8px solid ${NBE_SURFACES.ink.accentText}`,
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
              U.S. NEW-CAR BENCHMARK · NOV 2026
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
                Avg New Car Price (KBB)
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FAFAF7" }}>
                $51,091
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                Instant Off-Lot Title Drop
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                -$5,109 (~10%)
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/ep33/red_sedan_cutout.png"
            tag="UNTOUCHED ENGINE"
            caption="Zero miles of wear and zero scratches — yet resale value plunges the instant the title signs."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="KBB / COX AUTO"
            text="Nov 2026 ATP $51,091 · Edmunds / CARFAX Day-1 Drop"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-12}
          surface="cream"
          eyebrow="THE 10-FOOT PARADOX"
          title="ZERO BREAKDOWN · -$5,109"
          sub="Nothing inside the engine broke at the curb!"
          sourceRight="KBB · CARFAX 2026"
          rows={[
            { label: "Avg U.S. New Car ATP", value: "$51,091" },
            { label: "Instant Day-1 Drop", value: "~10% (-$5,109)", accent: true },
            { label: "Mechanical Wear", value: "0 MILES", accent: true },
          ]}
          footer="BEFORE NON-REFUNDABLE SALES TAX & DOC FEES · COX AUTOMOTIVE NOV 2026"
          bottomCallout={{
            label: "NOT MECHANICAL WEAR",
            note: "Price drops 10% in ten feet of pavement",
            metric: "-$5,109",
          }}
        />
      </Sequence>

      {/* Beat 2: b02_myth_vs_math (214..661) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep33/broll/broll_01.mp4"
          kicker="DEPRECIATION FACT CHECK"
          headline="20% IS A MYTH"
          markerSub="The bigger 20% slide takes a full year."
          durationFrames={S2[0].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep33/car_key_fob_cutout.png"
            label="20% CURB MYTH?"
            sublabel="No — 10% day-1, 20% yr-1!"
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
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="MYTH VS. REALITY · AUTO TRACKERS" sourceRight="KBB · ISEECARS 2026" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="MYTH VS. *REALITY*"
                subtitle="Verified U.S. new-car depreciation milestones (2026)"
                rows={[
                  { label: "DAY-1 DROP", value: 10.0, displayValue: "-10%", isRed: true, note: "9–11% curb" },
                  { label: "YEAR-1 DROP", value: 20.0, displayValue: "-20%", note: "KBB / Edmunds" },
                  { label: "5-YR AVG", value: 41.8, displayValue: "-41.8%", note: ">950K cars" },
                ]}
                maxValue={48}
                surface="cream"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={540}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={331}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="VERIFIED CURVE"
              caption="Day-1 title transfer wipes ~10% (~$5,109); classic 20% takes a full year; 5-yr actual is 41.8%."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="EDMUNDS · ISEECARS"
              text="2026 Study (>950K Cars) · CARFAX & KBB Benchmarks"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep33/broll/broll_04.mp4"
          kicker="DEALERSHIP EXIT MATH"
          headline="ROUGHLY 10% OFF"
          markerSub="Title transfer immediately cuts ~10%."
          durationFrames={S2[2].durationFrames}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="DEPRECIATION CURVE"
            unitLabel="KBB / ISEECARS"
            bars={[
              { label: "Day-1 Curb Drop", value: 10.0, displayValue: "-10%", isRed: true },
              { label: "End of Year 1", value: 20.0, displayValue: "-20%" },
              { label: "5-Year Actual Avg", value: 41.8, displayValue: "-41.8%" },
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
            <SafeEvidenceStrip badge="$51,091 AVG NEW CAR · 10-FT SPLIT" sourceRight="KBB NOV 2026" />
            <MarkerSplitBar
              title="KEEP $45.9K · *LOSE $5.1K*"
              subtitle="Instant 10% off-lot drop on $51,091 U.S. average new car"
              segments={[
                { label: "Kept Resale Value (90%)", value: 90, displayValue: "$45,982" },
                { label: "-10%", value: 10, displayValue: "-$5,109", isRed: true },
              ]}
              surface="ink"
              x={SAFE_9X16.left + 6}
              y={376}
              width={SAFE_9X16.width - 12}
              height={356}
              startFrame={-16}
              seed={332}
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
                  RESALE KEPT (90%)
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
                  $45,982
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 6 }}>
                  Of $51,091 KBB avg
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
                  10-FT LOSS (10%)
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
                  -$5,109
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 6 }}>
                  Before tax & fees
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep33/red_sedan_cutout.png"
              tag="INSTANT TITLE HIT"
              caption="On a $51,091 average U.S. new car, a 10% curb hit deletes ~$5,109 before you reach the street."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="KBB / COX AUTO"
              text="Nov 2026 ATP $51,091 · CARFAX >10% Month-1 Drop"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep33/broll/broll_05.mp4"
          kicker="AVERAGE AMERICAN NEW CAR"
          headline="$51,091 STICKER"
          markerSub="~$5,109 vanishes off the lot."
          durationFrames={S2[4].durationFrames}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep33/red_sedan_cutout.png"
            label="$51,091 KBB AVG"
            sublabel="10% wiped off the curb!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={S2[4].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 3: b03_lemon_twist (661..1169) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep33/broll/broll_06.mp4"
          kicker="THE BUYER SUSPICION TRAP"
          headline="WHY WON'T THEY?"
          markerSub="No stranger pays full price moments later."
          durationFrames={S3[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep33/fresh_lemon_cutout.png"
            label="HIDDEN LEMON FEAR"
            sublabel="Strangers discount blind!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S3[0].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="EP33 FORENSIC BOARD · ADVERSE SELECTION" sourceRight="AKERLOF 1970 QJE" />
            <MotionHold seed={331}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 8,
                  top: 364,
                  width: 850,
                  transform: "scale(0.94)",
                  transformOrigin: "top left",
                }}
              >
                <AsymmetricLemonCollapseBoard
                  compact
                  width={850}
                  startFrame={-12}
                  stampFrame={6}
                  sourceTag="AKERLOF (1970) · QJE VOL. 84(3) · SEC. II"
                  modelBadge="LEMON COLLAPSE"
                  headline="Hidden Flaws. *Peaches Exit.*"
                />
              </div>
            </MotionHold>
            <CutoutSpecimenStrip
              src="media/ep33/fresh_lemon_cutout.png"
              tag="ASYMMETRIC INFORMATION"
              caption="Sellers know true quality q, while blind buyers discount every quick resale as a potential lemon."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="AKERLOF 1970"
              text="QJE Vol. 84(3) · Buyer Max WTP (3/2)(p/2) = 0.75p < p"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep33/broll/broll_08.mp4"
          kicker="HIDDEN DEFECT ASSUMPTION"
          headline="UNSEEN FLAWS"
          markerSub="Buyers assume you spotted a defect."
          durationFrames={S3[2].durationFrames}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="DEFECT-FREE PASS RATE"
            unitLabel="5,333 CARS"
            bars={[
              { label: "Dealer-Sold Cars", value: 83.3, displayValue: "83.3%" },
              { label: "Overall Inspection Avg", value: 77.0, displayValue: ">77%" },
              { label: "Private Unverified", value: 52.7, displayValue: "52.7%", isRed: true },
            ]}
            position="bottom-right"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={S3[2].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-12}
            surface="crimson"
            eyebrow="AKERLOF (1970) · QJE VOL. 84"
            title="ADVERSE SELECTION"
            sub="Seller secrecy taxes every clean car at the curb!"
            sourceRight="NOBEL MODEL · 2001"
            rows={[
              { label: "Seller Information", value: "KNOWS TRUE q" },
              { label: "Blind Buyer Max Bid", value: "0.75p < p", accent: true },
              { label: "Unverified Outcome", value: "Q = 0 COLLAPSE", accent: true },
            ]}
            footer="GEORGE A. AKERLOF (1970) · THE MARKET FOR LEMONS · QJE PP. 488–500"
            bottomCallout={{
              label: "BAD DRIVES OUT GOOD",
              note: "Honest sellers pay for unseen lemon risk",
              metric: "0.75p < p",
            }}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep33/broll/broll_07.mp4"
          kicker="2001 NOBEL PRIZE IN ECONOMICS"
          headline="LEMON PROOF"
          markerSub="George Akerlof proved why clean cars lose out."
          durationFrames={S3[4].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep33/fresh_lemon_cutout.png"
            label="GEORGE AKERLOF"
            sublabel="2001 Nobel Prize paper!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S3[4].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="AKERLOF (1970) · NOBEL INSIGHT" sourceRight="NOBELPRIZE.ORG" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep33/fresh_lemon_cutout.png"
              x={108}
              y={416}
              cutoutWidth={246}
              rotationDeg={-5}
              startFrame={-10}
              callouts={[
                {
                  label: "1970 QJE\nLEMON PAPER",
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
                  label: "2001 NOBEL\nASYMMETRY",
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
                backgroundColor: "#181B22",
                border: "2px solid rgba(250,250,247,0.24)",
                borderLeft: `8px solid ${NBE_SURFACES.ink.accentText}`,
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
                COUNTERACTING INSTITUTIONS · SEC. IV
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
                  CPO Trust Premium (2.61M/yr)
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  +3.6% VALUE
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                  Vehicle History Records
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FAFAF7" }}>
                  35–40B+ LOGS
                </span>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cpo_wax_seal_cutout.png"
              tag="THE TRUST REMEDY"
              caption="Warranties, CPO inspections, and history logs exist to neutralize Akerlof's curb suspicion."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="AKERLOF 1970"
              text="QJE Sec. IV (pp. 499–500) · Cox Auto & iSeeCars CPO Data"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 4: b04_loop_turn (1169..1316) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep33/broll/broll_02.mp4"
          headline="ZERO TIRE WEAR"
          markerSub="You are paying for buyer suspicion."
          headlineTop={428}
          startFrom={48}
          durationFrames={S4[0].durationFrames}
          brightness={1.04}
        >
          <SafeEvidenceStrip badge="SUSPICION TAX · NOT WEAR" sourceRight="AKERLOF 1970 QJE" />
          <BrollStickerPopupNBE
            stickerSrc="media/ep33/car_key_fob_cutout.png"
            label="PURE SUSPICION TAX"
            sublabel="Title transfer flips trust!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S4[0].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-20}
            surface="ink"
            eyebrow="THE CURB SUSPICION TAX"
            title="0% TIRE WEAR · -10% PRICE"
            sub="Not mechanical wear — just buyer suspicion, so..."
            sourceRight="KBB · AKERLOF (1970)"
            rows={[
              { label: "Avg U.S. New Car ATP", value: "$51,091" },
              { label: "10-Ft Curb Drop (~10%)", value: "-$5,109", accent: true },
              { label: "Root Economic Cause", value: "ADVERSE SELECTION", accent: true },
            ]}
            footer="KBB NOV 2026 · GEORGE AKERLOF (1970) QJE · SEAMLESS LOOP"
            bottomCallout={{
              label: "AKERLOF (1970) · QJE",
              note: "Buyer suspicion costs ~$5,109 in 10 feet",
              metric: "-$5,109",
            }}
          >
            <SafeEvidenceStrip badge="THE CURB SUSPICION TAX" sourceRight="KBB · AKERLOF 1970" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
