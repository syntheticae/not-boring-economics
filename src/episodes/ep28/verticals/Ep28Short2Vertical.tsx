import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  CutoutSpecimenStrip,
  SourceBadge,
  VerticalEvidenceStrip,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerDonutChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { SelfCheckoutKioskDiorama } from "../../../components/nbe/SelfCheckoutKioskDiorama";
import { buildVerticalBlooms, buildVerticalSfx, getEp28Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp28Vertical("short2");
const B1 = getVBeat(CLIP, "hook"); // 0..214 (214f)
const B2 = getVBeat(CLIP, "error_split"); // 214..600 (386f)
const B3 = getVBeat(CLIP, "friction_math"); // 600..1177 (577f)
const B4 = getVBeat(CLIP, "loop_turn"); // 1177..1407 (230f)

const S1 = sliceVSubShots(B1, 72); // [72, 71, 71]
const S2 = sliceVSubShots(B2, 78); // [78, 77, 77, 77, 77]
const S3 = sliceVSubShots(B3, 83); // [83, 83, 83, 82, 82, 82, 82]
const S4 = sliceVSubShots(B4, 77); // [77, 77, 76]

/**
 * 8 unique daylight B-roll shots (exact ep28_tsx_plan short2 allocation broll_09..broll_16, 0 duplicates, <= 2.77s per cut):
 * S1[0](72, broll_15_mall_escalators)
 * + S2[0](78, broll_14_lumber_warehouse) + S2[2](77, broll_10_cash_hands)
 * + S3[0](83, broll_09_dollar_spread) + S3[2](83, broll_13_warehouse_forklift) + S3[3](82, broll_11_apples_produce) + S3[6](82, broll_12_produce_fresh)
 * + S4[1](77, broll_16_retail_atrium)
 * = 634f (45.1% of 1407f).
 */
export const brollDurationFrames = 634;

/** Aligns VerticalEvidenceStrip cleanly inside SAFE_9X16 (x: 72..888) below VerticalProgressBar (top: 300). */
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
    <VerticalEvidenceStrip badge={badge} sourceRight={sourceRight} top={300} />
  </div>
);

export const Ep28Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_barcode_beep.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + S2[3].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[4].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[5].startFrame + 10, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 578, endFrame: 593, fadeFrames: 4 },
          { startFrame: 1154, endFrame: 1169, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..214) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep28/broll/broll_15_mall_escalators.mp4"
          kicker="RETAIL CHECKOUT RETREAT · 2024"
          headline="12,000 STORES"
          markerSub="Pulled kiosks — yet theft isn't #1."
          durationFrames={S1[0].durationFrames}
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
            label="NOT JUST THEFT"
            sublabel=">50% non-theft loss!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={4}
            durationFrames={64}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="ECR / LEICESTER AUDIT · 93 CHAINS"
          title=">50% NON-THEFT"
          sub="Over half of self-checkout shrink happens without malicious theft!"
          sourceRight="UNIV. OF LEICESTER"
          rows={[
            { label: "Dollar General Pullout", value: "12,000 STORES" },
            { label: "Deliberate Theft Share", value: "< HALF (~48%)" },
            { label: "Honest Error & Friction", value: "> HALF (~52%)", accent: true },
          ]}
          footer="GLOBAL SURVEY ACROSS 93 MAJOR RETAIL CHAINS (ECR)"
          bottomCallout={{
            label: "HIDDEN CULPRIT",
            note: "Rushed shoppers, not just thieves",
            metric: ">50% ERROR",
          }}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="ZERO MALICE NEEDED · SCAN FRICTION" sourceRight="ECR · LEICESTER" />
          <CutoutStage
            mode="callout-pin"
            cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
            x={558}
            y={404}
            cutoutWidth={268}
            rotationDeg={-5}
            startFrame={-24}
            callouts={[
              {
                label: "MISSED BEEP\nNO MALICE",
                noteX: 84,
                noteY: 422,
                fromX: 356,
                fromY: 492,
                toX: 564,
                toY: 486,
                curveOffset: -24,
                startFrame: -14,
              },
              {
                label: "HONEST ERRORS\n>50% OF LOSS",
                noteX: 84,
                noteY: 632,
                fromX: 392,
                fromY: 696,
                toX: 632,
                toY: 668,
                curveOffset: 22,
                startFrame: -8,
              },
            ]}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 862,
              width: SAFE_9X16.width - 16,
              backgroundColor: "#181B22",
              border: "2px solid rgba(250,250,247,0.22)",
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
              EVERY SHOPPER PAYS THE SHRINK BILL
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
                Major Kiosk Pullout Wave
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
                12,000 STORES
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                Loss Without Deliberate Theft
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                &gt;50% SHARE
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/ep28/cutouts/banana_bunch_cutout.png"
            tag="FRICTION BEATS THEFT"
            caption="Untrained shoppers mis-scan barcodes and produce codes without intending to steal."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="ECR · LEICESTER"
            text="93-Chain Global Audit · >50% Non-Theft Loss"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 2: error_split (214..600) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep28/broll/broll_14_lumber_warehouse.mp4"
          kicker="THE CORPORATE HEADLINE"
          headline="BLAME THIEVES"
          markerSub="Chains pinned pullouts on shoplifters."
          durationFrames={S2[0].durationFrames}
          brightness={1.14}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="GLOBAL SURVEY · 93 MAJOR CHAINS"
          title="93 CHAINS AUDITED"
          sub="University of Leicester auditors split theft from honest errors!"
          sourceRight="BECK · ECR LOSS"
          rows={[
            { label: "Chains Surveyed Globally", value: "93 RETAILERS" },
            { label: "Deliberate Theft Share", value: "<50% OF LOSS" },
            { label: "Non-Theft & Friction", value: ">50% OF LOSS", accent: true },
          ]}
          footer="PROF. ADRIAN BECK · ECR RETAIL LOSS GROUP"
          bottomCallout={{
            label: "AUDIT SURPRISE",
            note: "Malicious theft drives under half",
            metric: "93 CHAINS",
          }}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep28/broll/broll_10_cash_hands.mp4"
          kicker="INVENTORY AUDIT · LEICESTER"
          headline="LOSS BREAKDOWN"
          markerSub="Auditors separated malice from error."
          durationFrames={S2[2].durationFrames}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="SCO SHRINK DRIVERS"
            unitLabel="ECR / LEICESTER"
            bars={[
              { label: "Honest Error & Friction", value: 52, displayValue: "52% (>HALF)", isRed: true },
              { label: "Deliberate Theft", value: 48, displayValue: "48% (<HALF)" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-8}
            durationFrames={72}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="SELF-CHECKOUT LOSS SPLIT · 93 CHAINS" sourceRight="ECR · LEICESTER" />
            <MarkerDonutChart
              title="NOT JUST *THEFT*"
              subtitle="Self-checkout loss drivers across 93 major chains"
              slices={[
                { label: "Honest Error & Friction", value: 52, displayValue: "52%", isRed: true },
                { label: "Deliberate Theft", value: 48, displayValue: "48%" },
              ]}
              centerLabel=">50%"
              centerSub="NON-THEFT"
              surface="cream"
              x={SAFE_9X16.left + 6}
              y={362}
              width={SAFE_9X16.width - 12}
              height={524}
              startFrame={-24}
              seed={282}
            />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 906,
                width: SAFE_9X16.width - 16,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  borderTop: "6px solid rgba(250,250,247,0.68)",
                  padding: "16px 18px",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 12,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    color: "rgba(250,250,247,0.74)",
                  }}
                >
                  DELIBERATE THEFT
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 52,
                    fontWeight: 700,
                    lineHeight: 0.98,
                    color: "#FFFFFF",
                    marginTop: 6,
                  }}
                >
                  48%
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.body,
                    fontSize: 16,
                    fontWeight: 600,
                    color: "rgba(250,250,247,0.88)",
                    marginTop: 6,
                  }}
                >
                  Less than half of SCO loss
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#231417",
                  border: `2.5px solid ${NBE_COLORS.red}`,
                  borderTop: `6px solid ${NBE_COLORS.red}`,
                  padding: "16px 18px",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 12,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  HONEST ERROR &amp; FRICTION
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 52,
                    fontWeight: 700,
                    lineHeight: 0.98,
                    color: NBE_SURFACES.ink.accentText,
                    marginTop: 6,
                  }}
                >
                  52%
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.body,
                    fontSize: 16,
                    fontWeight: 600,
                    color: "#FFFFFF",
                    marginTop: 6,
                  }}
                >
                  Over half — rushed mistakes
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep28/cutouts/barcode_scanner_cutout.png"
              tag="THE REAL LEAK DRIVER"
              caption="Over half of self-checkout loss comes from honest scan slips & machine friction."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="ECR · LEICESTER"
              text="93-Chain Global Audit · 48% Theft vs. 52% Error"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="THE AUDIT TWIST · ECR"
          title="<50% DELIBERATE"
          sub="Blaming shoplifters missed the bigger half of kiosk losses!"
          sourceRight="UNIV. OF LEICESTER"
          rows={[
            { label: "Intentional Shoplifting", value: "< HALF (48%)" },
            { label: "Accidental Scan Slips", value: "> HALF (52%)", accent: true },
            { label: "Chains Audited Globally", value: "93 CHAINS" },
          ]}
          footer="HALF THE LEAK HAPPENS WITH ZERO MALICIOUS INTENT"
          bottomCallout={{
            label: "NEXT QUESTION",
            note: "Where does the other 52% vanish?",
            metric: "52% ERROR",
          }}
        />
      </Sequence>

      {/* Beat 3: friction_math (600..1177) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep28/broll/broll_09_dollar_spread.mp4"
          kicker="WHERE THE OTHER 52% VANISHES"
          headline="HONEST ERRORS"
          markerSub="Rushed shoppers, not organized gangs."
          durationFrames={S3[0].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="THE UNPAID CASHIER PROBLEM"
          title="RUSHED SHOPPERS"
          sub="Untrained, tired customers make predictable mistakes on full carts!"
          sourceRight="ECR FRICTION AUDIT"
          rows={[
            { label: "Soda & Multipacks", value: "MISSED BARCODE", accent: true },
            { label: "Bottom-of-Cart Water", value: "UNSCANNED CASE", accent: true },
            { label: "Loose Produce PLUs", value: "WRONG CODE TAP" },
          ]}
          footer="HONEST FRICTION COMPOUNDS AT EVERY FULL-CART LANE"
          bottomCallout={{
            label: "ZERO TRAINING",
            note: "Customers never trained on POS",
            metric: "3 TRAPS",
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep28/broll/broll_13_warehouse_forklift.mp4"
          kicker="BOTTOM-OF-BASKET LEAK"
          headline="WATER UNDER CART"
          markerSub="Heavy cases & soda packs slip right past."
          durationFrames={S3[2].durationFrames}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
            label="MISSED BARCODE"
            sublabel="Honest rush error!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={72}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep28/broll/broll_11_apples_produce.mp4"
          kicker="FINICKY PRODUCE MENUS"
          headline="WRONG PLU CODE"
          markerSub="Wrong fruit tapped on a laggy touchscreen."
          durationFrames={S3[3].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep28/cutouts/banana_bunch_cutout.png"
            label="PLU 4011"
            sublabel="Cheap banana lookup!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={70}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="THE BANANA TRICK · PLU 4011" sourceRight="ECR · PRODUCE AUDIT" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep28/cutouts/banana_bunch_cutout.png"
              x={495}
              y={404}
              cutoutWidth={360}
              rotationDeg={-3}
              startFrame={-24}
              callouts={[
                {
                  label: "PLU 4011\nCHEAP BANANAS",
                  noteX: 84,
                  noteY: 408,
                  fromX: 374,
                  fromY: 486,
                  toX: 634,
                  toY: 574,
                  curveOffset: -26,
                  startFrame: -14,
                },
                {
                  label: "FINICKY SCREEN\n= SCALE FREEZE",
                  noteX: 84,
                  noteY: 640,
                  fromX: 382,
                  fromY: 706,
                  toX: 556,
                  toY: 694,
                  curveOffset: 24,
                  startFrame: -8,
                },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 862,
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
                BEYOND THE CODE 4011 JOKE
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
                  Famous Produce Shortcut
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
                  PLU 4011
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                  Daily Lane Bottleneck
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  HONEST MIS-TAPS
                </span>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep28/cutouts/barcode_scanner_cutout.png"
              tag="EVERYDAY ERRORS FREEZE KIOSKS"
              caption="Wrong produce codes and scale alerts halt lanes faster than deliberate tricks."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="ECR RETAIL LOSS"
              text="PLU 4011 & Everyday Produce Scan Friction"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: "#F6F4EC" }}>
          <SelfCheckoutKioskDiorama
            width={1080}
            height={1920}
            mode="six_kiosk_pod"
            startFrame={-28}
            sweepDurationFrames={150}
            zoomScale={0.76}
            showCallouts={false}
            showLedgerGrid={false}
            editorialLayer={{
              showLedgerGrid: true,
              notes: [
                {
                  badge: "EXPRESS <= 10",
                  text: "Small baskets\n→ smooth flow",
                  x: SAFE_9X16.left + 20,
                  y: 392,
                  arrowStartX: 268,
                  arrowStartY: 516,
                  targetX: 372,
                  targetY: 790,
                  curveOffset: 24,
                  startFrame: -12,
                  fontSize: 34,
                  maxWidth: 330,
                  seed: 281,
                },
                {
                  badge: "1 ATTENDANT · 6 LANES",
                  text: "Frozen scales\n→ 2× shrink leak",
                  x: SAFE_9X16.left + 430,
                  y: 406,
                  arrowStartX: 695,
                  arrowStartY: 530,
                  targetX: 742,
                  targetY: 855,
                  curveOffset: -92,
                  startFrame: 6,
                  fontSize: 34,
                  maxWidth: 360,
                  seed: 282,
                },
              ],
              stamp: {
                topLabel: "6-KIOSK POD BOTTLENECK",
                text: "1 VS. 6 LANES",
                subLabel: "ERROR FREEZES BREAK THE SCALE",
                x: SAFE_9X16.left + 20,
                y: 1104,
                width: 420,
                rotationDeg: -2.2,
                startFrame: 12,
              },
            }}
          />
          <SafeEvidenceStrip badge="3D POD FLOOR · 1 ATTENDANT vs. 6 KIOSKS" sourceRight="ECR · TARGET" />
          <SourceBadge
            tag="ECR FLOOR AUDIT"
            text="1 Attendant Across 6 Kiosks → Error Freeze Cascade"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep28/broll/broll_12_produce_fresh.mp4"
          kicker="ONE ATTENDANT · SIX LANES"
          headline="1 VS. 6 SPRINT"
          markerSub="Every red alert leaves five carts unwatched."
          durationFrames={S3[6].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      {/* Beat 4: loop_turn (1177..1407) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="2024 FLOOR RESPONSE · CAPS & CASHIERS" sourceRight="TARGET · DG" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="EXPRESS *LIMIT*"
                subtitle="Target item cap vs. typical full weekly grocery cart"
                rows={[
                  { label: "Full Weekly Cart", value: 45, displayValue: "40+ ITEMS", isRed: true, note: "staffed lanes return" },
                  { label: "Target Express Cap", value: 10, displayValue: "10 ITEMS", note: "March 2024 rule" },
                  { label: "Quick Grab Basket", value: 5, displayValue: "1–5 ITEMS", note: "kiosks still win" },
                ]}
                surface="ink"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={540}
                startFrame={-18}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={283}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep28/cutouts/banana_bunch_cutout.png"
              tag="TARGET MARCH 2024 CAP"
              caption="Target capped express kiosks at 10 items and reopened staffed lanes for full carts."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="TARGET · DG (2024)"
              text="10-Item Express Cap · Cashiers Return to Full Carts"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep28/broll/broll_16_retail_atrium.mp4"
          kicker="STAFFED LANES RETURN · 2024"
          headline="CASHIERS BACK"
          markerSub="Chains brought trained humans back to lanes."
          durationFrames={S4[1].durationFrames}
          brightness={1.12}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="HIDDEN FRICTION · LOOP"
          title="WHICH IS WHY..."
          sub="Over half of kiosk shrink wasn't even deliberate theft!"
          sourceRight="ECR · TARGET · DG"
          rows={[
            { label: "Non-Theft Error Share", value: ">50% OF LOSS", accent: true },
            { label: "Target Express Limit", value: "<= 10 ITEMS" },
            { label: "Retail Kiosk Pullout", value: "12,000 STORES", accent: true },
          ]}
          footer="YOU PAY THE PRICE AFTER 12,000 STORES PULLED KIOSKS..."
          bottomCallout={{
            label: "LOOP BACK",
            note: "Friction pushed cashiers back",
            metric: "12K STORES",
          }}
        />
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
