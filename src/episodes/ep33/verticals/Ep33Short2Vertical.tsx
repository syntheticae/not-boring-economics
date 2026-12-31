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
import { LemonLotDiorama } from "../components/LemonLotDiorama";
import { buildVerticalBlooms, buildVerticalSfx, getEp33Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp33Vertical("short2");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..222 (222f)
const B2 = getVBeat(CLIP, "b02_rejections"); // 222..566 (344f)
const B3 = getVBeat(CLIP, "b03_nobel_proof"); // 566..1247 (681f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 1247..1429 (182f)

const S1 = sliceVSubShots(B1, 90); // [74, 74, 74] (<= 2.47s)
const S2 = sliceVSubShots(B2, 90); // [86, 86, 86, 86] (<= 2.87s)
const S3 = sliceVSubShots(B3, 86); // [86, 85, 85, 85, 85, 85, 85, 85] (<= 2.87s)
const S4 = sliceVSubShots(B4, 92); // [91, 91] (<= 3.03s)

/**
 * 8 unique daylight B-roll shots (broll_09..broll_16, 0 duplicates, disjoint from Short1, strictly <= 3.03s per cut):
 * S1[0](74, broll_11) + S2[0](86, broll_16) + S2[2](86, broll_14) + S3[0](86, broll_12)
 * + S3[2](85, broll_09) + S3[4](85, broll_10) + S3[6](85, broll_13) + S4[0](91, broll_15)
 * = 678f (47.4% of 1429f).
 */
export const brollDurationFrames = 678;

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

export const Ep33Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B2.startFrame + S2[3].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[3].startFrame + 10, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[5].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[7].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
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
          { startFrame: 546, endFrame: 562, fadeFrames: 4 },
          { startFrame: 1225, endFrame: 1240, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..222) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep33/broll/broll_11.mp4"
          kicker="NOBEL ARCHIVE · 1970 PAPER"
          headline="3x REJECTED"
          markerSub="Yet it explained your $5,100 curb loss."
          durationFrames={S1[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep33/fresh_lemon_cutout.png"
            label="3 TOP REJECTIONS"
            sublabel="Won the 2001 Nobel Prize!"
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
          <SafeEvidenceStrip badge="THE REJECTED USED-CAR PAPER" sourceRight="NOBELPRIZE.ORG" />
          <CutoutStage
            mode="callout-pin"
            cutoutSrc="media/ep33/red_sedan_cutout.png"
            x={98}
            y={424}
            cutoutWidth={256}
            rotationDeg={-4}
            startFrame={-10}
            callouts={[
              {
                label: "3 TOP\nREJECTIONS",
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
                label: "1970 QJE\nNOBEL PAPER",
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
              GEORGE AKERLOF · MARKET FOR LEMONS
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
                Instant Curb Loss Explained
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
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                Elite Journal Rejections
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
                3 OF 4 DESKS
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/gavel_cutout.png"
            tag="THREE STRAIGHT NOS"
            caption="Three flagship economics journals tossed out Akerlof's draft before QJE published it in 1970."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="AKERLOF 1970"
            text="Quarterly Journal of Economics · Vol. 84(3), pp. 488–500"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-12}
          surface="ink"
          eyebrow="NOBEL ARCHIVE · 1970–2001"
          title="3 NOS TO NOBEL PRIZE"
          sub="Top editors dismissed a 13-page used-car manuscript!"
          sourceRight="NOBELPRIZE.ORG (2001)"
          rows={[
            { label: "Curb Loss Explained", value: "-$5,109 (~10%)", accent: true },
            { label: "Flagship Rejections", value: "3 JOURNALS" },
            { label: "Published in QJE", value: "AUG 1970", accent: true },
          ]}
          footer="GEORGE A. AKERLOF · 2001 NOBEL MEMORIAL PRIZE IN ECONOMICS"
          bottomCallout={{
            label: "FROM TRIVIAL TO NOBEL",
            note: "Why shiny paint still triggers a 10% tax",
            metric: "2001 NOBEL",
          }}
        />
      </Sequence>

      {/* Beat 2: b02_rejections (222..566) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep33/broll/broll_16.mp4"
          kicker="UC BERKELEY · YOUNG ECONOMIST"
          headline="SHADY USED CARS"
          markerSub="Akerlof sent a 13-page draft to top editors."
          durationFrames={S2[0].durationFrames}
          brightness={1.05}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/thermal_receipt_cutout.png"
            label="13-PAGE DRAFT"
            sublabel="AER called it 'trivial'!"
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
            revealStartFrame={-16}
            surface="crimson"
            eyebrow="PEER-REVIEW REJECTION LOG"
            title="3 ELITE REJECTIONS"
            sub="AER & REStud said trivial; JPE called it wrong!"
            sourceRight="NOBEL ESSAY · 2001"
            rows={[
              { label: "1. Amer. Econ. Review", value: "TRIVIAL" },
              { label: "2. J. Political Economy", value: "WRONG", accent: true },
              { label: "3. Rev. Econ. Studies", value: "TRIVIAL" },
            ]}
            footer="4TH SUBMISSION ACCEPTED · QUARTERLY JOURNAL OF ECONOMICS (AUG 1970)"
            bottomCallout={{
              label: "PUBLISHED ON TRY #4",
              note: "QJE Vol. 84(3) · Aug. 1970 · pp. 488–500",
              metric: "QJE 1970",
            }}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep33/broll/broll_14.mp4"
          kicker="JOURNAL OF POLITICAL ECONOMY"
          headline="CALLED IT WRONG"
          markerSub="'If correct, economics would be different.'"
          durationFrames={S2[2].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gavel_cutout.png"
            label="JPE VERDICT"
            sublabel="Dismissed as flat-out wrong!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S2[2].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="3 REJECTIONS TO 2001 NOBEL" sourceRight="NOBELPRIZE.ORG" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="3 NOS TO *2001 NOBEL*"
                subtitle="Editorial verdicts on Akerlof's 1970 Market for Lemons"
                rows={[
                  { label: "AER (#1 Desk)", value: 18, displayValue: "TRIVIAL", note: "Rejected" },
                  { label: "JPE (#2 Desk)", value: 24, displayValue: "WRONG", note: "Rejected" },
                  { label: "REStud (#3)", value: 18, displayValue: "TRIVIAL", note: "Rejected" },
                  { label: "QJE (Aug 1970)", value: 100, displayValue: "2001 NOBEL", isRed: true, note: "Accepted #4" },
                ]}
                maxValue={112}
                surface="ink"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={552}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={334}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/gavel_cutout.png"
              tag="FOURTH TIME LUCKY"
              caption="Rejected as 'trivial' or 'wrong' three times before QJE published the Nobel breakthrough."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="NOBEL ARCHIVE"
              text="Akerlof (2001) Nobel Essay · QJE Vol. 84(3) Aug. 1970"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 3: b03_nobel_proof (566..1247) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep33/broll/broll_12.mp4"
          kicker="AKERLOF (1970) · SEC. II PROOF"
          headline="BRUTAL RULE"
          markerSub="Shiny paint hides unseen engine defects."
          durationFrames={S3[0].durationFrames}
          brightness={1.0}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep33/fresh_lemon_cutout.png"
            label="BLIND OFFER TRAP"
            sublabel="0.75p < p stalls honest trade!"
            position="bottom-right"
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
            <SafeEvidenceStrip badge="EP33 FORENSIC BOARD · LEMON SPIRAL" sourceRight="AKERLOF 1970 QJE" />
            <MotionHold seed={332}>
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
                  modelBadge="ADVERSE SELECTION"
                  headline="Blind Bids. *Peaches Walk.*"
                />
              </div>
            </MotionHold>
            <CutoutSpecimenStrip
              src="media/ep33/red_sedan_cutout.png"
              tag="UNRAVELING EQUILIBRIUM"
              caption="Buyers offer midpoint value, so clean-car owners walk out until defective lemons dominate."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="AKERLOF 1970"
              text="q ~ Uniform[0,2] · Buyer WTP (3/2)(p/2) = 0.75p < p"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep33/broll/broll_09.mp4"
          kicker="ASYMMETRIC QUALITY CHECK"
          headline="LOW AVERAGE BID"
          markerSub="Blind buyers price in hidden lemon repairs."
          durationFrames={S3[2].durationFrames}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep33/car_key_fob_cutout.png"
            label="SHINY PAINT TRAP"
            sublabel="Buyers bid for average!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S3[2].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: "#FAFAF7" }}>
          <LemonLotDiorama
            width={1080}
            height={1920}
            mode="curb_split"
            startFrame={-24}
            sweepDurationFrames={180}
            zoomScale={0.62}
            showCallouts={false}
            showLedgerGrid={false}
            editorialLayer={{
              showLedgerGrid: true,
              avoidRects: [{ x: 180, y: 720, w: 720, h: 320 }],
              notes: [
                {
                  badge: "DEALER LOT",
                  text: "83.3% clean\ninspected cars",
                  x: SAFE_9X16.left + 12,
                  y: 384,
                  arrowStartX: 224,
                  arrowStartY: 506,
                  targetX: 292,
                  targetY: 826,
                  curveOffset: 26,
                  startFrame: -12,
                  fontSize: 33,
                  maxWidth: 320,
                  seed: 331,
                },
                {
                  badge: "PRIVATE LOT",
                  text: "52.7% clean\nlemon hazard",
                  x: SAFE_9X16.left + 448,
                  y: 384,
                  arrowStartX: 690,
                  arrowStartY: 506,
                  targetX: 745,
                  targetY: 810,
                  curveOffset: -34,
                  startFrame: -12,
                  fontSize: 33,
                  maxWidth: 348,
                  seed: 332,
                },
              ],
              miniChart: {
                title: "DEFECT-FREE RATE",
                unitLabel: "SWISS AUDIT",
                bars: [
                  { label: "Dealer Lot", value: 83.3, displayValue: "83.3%" },
                  { label: "Private Lot", value: 52.7, displayValue: "52.7%", isRed: true },
                ],
                position: "bottom-left",
                tone: "ink",
                startFrame: -12,
                durationFrames: S3[3].durationFrames + 24,
                width: 396,
              },
              stamp: {
                topLabel: "AKERLOF 1970",
                text: "LEMON SPIRAL",
                subLabel: "PEACHES EXIT FIRST",
                x: 504,
                y: 1094,
                width: 374,
                rotationDeg: -2.0,
                startFrame: -12,
              },
            }}
          />
          <SafeEvidenceStrip badge="3D LEMON LOT · DEALER VS. PRIVATE" sourceRight="EMONS & SHELDON 2009" />
          <SourceBadge
            tag="SWISS AUDIT"
            text="5,333 Inspections · 83.3% Dealer vs 52.7% Private"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep33/broll/broll_10.mp4"
          kicker="EMONS & SHELDON (2009) · SWITZERLAND"
          headline="TRADE UNRAVELS"
          markerSub="Unverified private cars hide far more defects."
          durationFrames={S3[4].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cpo_wax_seal_cutout.png"
            label="5,333 INSPECTIONS"
            sublabel="Private lots fail at 47.3%!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S3[4].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="52.7% PRIVATE VS. 83.3% DEALER CLEAN" sourceRight="APPLIED ECON 2009" />
            <MarkerSplitBar
              title="PRIVATE: *52.7% CLEAN*"
              subtitle="Swiss inspection split on private used cars vs. 83.3% dealer clean"
              segments={[
                { label: "Private Defect-Free", value: 52.7, displayValue: "52.7% CLEAN" },
                { label: "Private Defective", value: 47.3, displayValue: "47.3% FLAW", isRed: true },
              ]}
              surface="ink"
              x={SAFE_9X16.left + 6}
              y={376}
              width={SAFE_9X16.width - 12}
              height={356}
              startFrame={-16}
              seed={335}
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
                  PRIVATE CLEAN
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
                  52.7%
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 6 }}>
                  47.3% had defects
                </div>
              </div>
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
                  DEALER CLEAN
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
                  83.3%
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 6 }}>
                  +30.6 pt trust edge
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cpo_wax_seal_cutout.png"
              tag="EMPIRICAL PROOF"
              caption="Across 5,333 Swiss inspections, dealer-sold cars passed defect-free 83.3% vs 52.7% private."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="EMONS & SHELDON"
              text="Applied Economics (2009) · 5,333 Basle-City Inspections"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep33/broll/broll_13.mp4"
          kicker="2001 NOBEL PRIZE · MARKET FIXES"
          headline="TRUST TOOLS"
          markerSub="Warranties, CPO seals & history logs fix fear."
          durationFrames={S3[6].durationFrames}
          brightness={1.0}
        >
          <BrollFloatingStatChartNBE
            title="DEFECT-FREE TRUST GAP"
            unitLabel="SWISS STUDY"
            bars={[
              { label: "Dealer Inspected", value: 83.3, displayValue: "83.3%" },
              { label: "Market Average", value: 77.0, displayValue: ">77%" },
              { label: "Private Unverified", value: 52.7, displayValue: "52.7%", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={S3[6].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="SEC. IV COUNTERACTING INSTITUTIONS" sourceRight="AKERLOF · COX AUTO" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/cpo_wax_seal_cutout.png"
              x={108}
              y={416}
              cutoutWidth={246}
              rotationDeg={-4}
              startFrame={-10}
              callouts={[
                {
                  label: "2.61M CPO\n+3.6% VALUE",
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
                  label: "40B+ CARFAX\nHISTORY LOG",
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
                HOW MARKETS BEAT THE LEMON TRAP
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
                  CPO Certified Sales (2025)
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  2.61M (+3.6%)
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                  CARFAX Database Scale
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
                  &gt;151K SOURCES
                </span>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="PRICE OF PROOF"
              caption="Factory warranties, CPO badges & 40B+ vehicle history records pay buyers back for certainty."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="COX AUTO · CARFAX"
              text="2.61M U.S. CPO (2025) · iSeeCars +3.6% CPO Premium"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 4: b04_loop_turn (1247..1429) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep33/broll/broll_15.mp4"
          headline="HIDDEN FEAR"
          markerSub="Buyer doubt slashes blind resale offers."
          headlineTop={428}
          durationFrames={S4[0].durationFrames}
          brightness={1.12}
        >
          <SafeEvidenceStrip badge="WHY STRANGERS SLASH OFFERS" sourceRight="AKERLOF 1970 QJE" />
          <BrollStickerPopupNBE
            stickerSrc="media/ep33/red_sedan_cutout.png"
            label="BLIND OFFER PENALTY"
            sublabel="Doubt cuts resale by ~10%!"
            position="bottom-left"
            stickerSize={114}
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
            eyebrow="THE REJECTED NOBEL LAW"
            title="HIDDEN FEAR SLASHES BIDS"
            sub="Whenever strangers doubt a barely used car, so..."
            sourceRight="NOBELPRIZE.ORG · 2001"
            rows={[
              { label: "Elite Journal Rejections", value: "3 DESKS (AER/JPE)" },
              { label: "2001 Nobel Breakthrough", value: "ADVERSE SELECTION", accent: true },
              { label: "10-Ft Curb Discount", value: "-$5,109 (~10%)", accent: true },
            ]}
            footer="AKERLOF (1970) QJE · 2001 NOBEL MEMORIAL PRIZE · SEAMLESS LOOP"
            bottomCallout={{
              label: "AKERLOF (1970) · NOBEL",
              note: "Hidden lemon fear taxes every barely used car",
              metric: "-$5,109",
            }}
          >
            <SafeEvidenceStrip badge="THE REJECTED NOBEL LAW" sourceRight="NOBELPRIZE.ORG" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
