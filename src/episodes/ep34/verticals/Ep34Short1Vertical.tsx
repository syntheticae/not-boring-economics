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
import { FlatFeeAdverseSelectionBoard } from "../../../components/nbe/FlatFeeAdverseSelectionBoard";
import { buildVerticalBlooms, buildVerticalSfx, getEp34Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp34Vertical("short1");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..200 (200f)
const B2 = getVBeat(CLIP, "b02_subsidy_math"); // 200..619 (419f)
const B3 = getVBeat(CLIP, "b03_spiral_twist"); // 619..1214 (595f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 1214..1397 (183f)

const S1 = sliceVSubShots(B1, 90); // [67, 67, 66] (<= 2.23s)
const S2 = sliceVSubShots(B2, 105); // [105, 105, 105, 104] (<= 3.50s)
const S3 = sliceVSubShots(B3, 100); // [100, 99, 99, 99, 99, 99] (<= 3.33s)
const S4 = sliceVSubShots(B4, 92); // [92, 91] (<= 3.07s)

/**
 * 7 unique daylight B-roll shots (0 within-vertical duplicates, disjoint from Short2, strictly <= 3.50s per cut):
 * S1[0](67, broll_01) + S2[0](105, broll_03) + S2[2](105, broll_06)
 * + S3[0](100, broll_09) + S3[2](99, broll_07) + S3[4](99, broll_14) + S4[0](92, broll_13)
 * = 667f (47.7% of 1397f).
 */
export const brollDurationFrames = 667;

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

export const Ep34Short1Vertical: React.FC = () => {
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
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.26}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 597, endFrame: 612, fadeFrames: 4 },
          { startFrame: 1192, endFrame: 1207, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..200) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep34/broll/broll_01.mp4"
          kicker="BLS CPI · GOLDEN CORRAL 2015–26"
          headline="$12 → $19 HIKE"
          markerSub="Raising the ticket wrecks the math."
          durationFrames={S1[0].durationFrames}
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep34/buffet_plate_cutout.png"
            label="$12 → $19 BILL"
            sublabel="Same buffet, broken math!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 20}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="FLAT-FEE PRICE SHOCK" sourceRight="BLS · NRN 2026" />
          <CutoutStage
            mode="callout-pin"
            cutoutSrc="media/ep34/buffet_plate_cutout.png"
            x={98}
            y={422}
            cutoutWidth={248}
            rotationDeg={-4}
            startFrame={-10}
            callouts={[
              {
                label: "2015 DINNER\n$11.99 FLAT",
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
                label: "2026 CHECK\n$19+ W/ SODA",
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
              U.S. BUFFET DINNER BENCHMARK · 2015–2026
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
                2014–15 National Dinner Ad
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FAFAF7" }}>
                $11.99
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                2026 Dinner + Fountain Drink
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                $19–$23+
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/thermal_receipt_cutout.png"
            tag="THE PRICE TRAP"
            caption="Raising a flat door fee looks logical — yet it lifts average plate cost for everyone who stays."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="BLS · NRN"
            text="Food Away CPI +56.8% (2015–26) · Golden Corral Ads"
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
          eyebrow="THE $12 BUFFET PARADOX"
          title="HIGHER FEE · WORSE MATH"
          sub="Every hike reshapes who walks through the door!"
          sourceRight="BLS · SEC FORM S-4"
          rows={[
            { label: "2015 Buffet Dinner", value: "$11.99 FLAT" },
            { label: "2026 Dinner + Soda", value: "$19–$23+", accent: true },
            { label: "Buffet Food Cost %", value: "34–35% SALES", accent: true },
          ]}
          footer="BUFFETS INC. FORM S-4 (34%) · RYAN'S FY05 (35%) · BLS CPI"
          bottomCallout={{
            label: "WHY HIKES BACKFIRE",
            note: "A higher flat fee pushes out the cheapest guests",
            metric: "+56.8%",
          }}
        >
          <SafeEvidenceStrip badge="THE $12 BUFFET PARADOX" sourceRight="BLS · SEC S-4" />
        </VerticalForensicSlab>
      </Sequence>

      {/* Beat 2: b02_subsidy_math (200..619) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep34/broll/broll_03.mp4"
          kicker="FLAT-FEE ECONOMICS · NAHATA 1999"
          headline="CROSS-SUBSIDY"
          markerSub="Unlimited food survives on modest eaters."
          durationFrames={S2[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep34/chafing_dish_cutout.png"
            label="ONE FLAT TICKET"
            sublabel="Light trays fund heavy ones!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={S2[0].durationFrames + 20}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="WHO FUNDS THE STEAM TABLE?" sourceRight="SEC FORM S-4 · NRA" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="BUFFET *FOOD COST*"
                subtitle="Ingredient share of sales vs. 2.8% full-service net margin"
                rows={[
                  { label: "FULL-SVC AVG", value: 32.0, displayValue: "32.0%", note: "NRA '24–'25" },
                  { label: "BUFFETS INC.", value: 34.0, displayValue: "34.0%", note: "SEC Form S-4" },
                  { label: "RYAN'S GRILL", value: 35.0, displayValue: "35.0%", isRed: true, note: "FY05 10-K" },
                  { label: "NET MARGIN", value: 2.8, displayValue: "2.8%", isRed: true, note: "NRA 2025" },
                ]}
                maxValue={40}
                surface="cream"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={548}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={341}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep34/serving_tongs_cutout.png"
              tag="RAZOR MARGIN"
              caption="With 34–35% food costs and a 2.8% net margin, kitchens bet most guests will eat lightly."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="SEC · NRA"
              text="Buffets Form S-4 (34%) · Ryan's (35%) · NRA 2.8% Net"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep34/broll/broll_06.mp4"
          kicker="THE SILENT FUNDERS"
          headline="LIGHT EATERS"
          markerSub="Salad & a roll subsidize carving plates."
          durationFrames={S2[2].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep34/serving_tongs_cutout.png"
            label="SURPLUS GUESTS"
            sublabel="Salad & roll pay the house!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={S2[2].durationFrames + 20}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="FLAT-FEE SUBSIDY SPLIT" sourceRight="NAHATA ET AL. 1999" />
            <MarkerSplitBar
              title="LIGHT PAYS *HEAVY*"
              subtitle="Uniform door tickets rely on modest trays offsetting protein runs"
              segments={[
                { label: "Light Eater Surplus", value: 65, displayValue: "+SURPLUS" },
                { label: "Heavy Plate Deficit", value: 35, displayValue: "-DEFICIT", isRed: true },
              ]}
              surface="ink"
              x={SAFE_9X16.left + 6}
              y={376}
              width={SAFE_9X16.width - 12}
              height={356}
              startFrame={-16}
              seed={342}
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
                  LIGHT EATER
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
                  +SURPLUS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 6 }}>
                  Quick salad & warm roll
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
                  HEAVY EATER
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
                  -DEFICIT
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 6 }}>
                  Roast beef & shrimp stacks
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep34/buffet_plate_cutout.png"
              tag="POOL BALANCE"
              caption="Flat-fee buffets work only while light-plate surplus outweighs carving-station deficits."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="J. BUSINESS"
              text="Nahata, Ostaszewski & Sahoo (1999) · AYCE Pricing"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 3: b03_spiral_twist (619..1214) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep34/broll/broll_08.mp4"
          kicker="FRED BEEF CPI · 2019–NOV 2026"
          headline="+77% BEEF"
          markerSub="Ground beef surged $3.82 → $6.76/lb."
          durationFrames={S3[0].durationFrames}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="+77% BEEF COST SHOCK"
            unitLabel="FRED / BLS NOV '26"
            bars={[
              { label: "2019 Avg Ground Beef", value: 3.82, displayValue: "$3.82/lb" },
              { label: "Nov 2026 Ground Beef", value: 6.76, displayValue: "$6.76/lb", isRed: true },
              { label: "Aug 2026 Peak Price", value: 6.92, displayValue: "$6.92/lb", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={S3[0].durationFrames + 20}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="EP34 FORENSIC BOARD · DEATH SPIRAL" sourceRight="ROTHSCHILD-STIGLITZ" />
            <MotionHold seed={341}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 4,
                  top: 366,
                  width: 920,
                  transform: "scale(0.878)",
                  transformOrigin: "top left",
                }}
              >
                <FlatFeeAdverseSelectionBoard
                  width={920}
                  compact
                  startFrame={-12}
                  stampFrame={4}
                  cutoutSrc="media/ep34/buffet_plate_cutout.png"
                  sourceTag="ROTHSCHILD & STIGLITZ (1976) · QJE + NAHATA (1999)"
                  modelBadge="DEATH SPIRAL"
                  headline="Raise the Price. *Light Eaters Quit First.*"
                />
              </div>
            </MotionHold>
            <CutoutSpecimenStrip
              src="media/ep34/buffet_plate_cutout.png"
              tag="ADVERSE SELECTION"
              caption="Raising a flat door fee expels low-cost light diners first, pushing average kitchen cost up."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="QJE 1976"
              text="Rothschild & Stiglitz · Uniform Price Hike Exit Loop"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep34/broll/broll_07.mp4"
          kicker="WHO QUITS AT $19?"
          headline="NOT BIG EATERS"
          markerSub="Heavy diners still beat the house at $19."
          durationFrames={S3[2].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep34/buffet_plate_cutout.png"
            label="STILL WORTH $19"
            sublabel="Heavy eaters stay put!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={S3[2].durationFrames + 20}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-12}
            surface="crimson"
            eyebrow="ROTHSCHILD & STIGLITZ (1976)"
            title="MODEST DINERS EXIT"
            sub="Light eaters quit first — leaving heavier plates!"
            sourceRight="QJE VOL. 90(4)"
            rows={[
              { label: "1. Beef Cost Surge", value: "+77% ($6.76/LB)" },
              { label: "2. Door Ticket Hike", value: "$12 → $19+", accent: true },
              { label: "3. Who Walks First", value: "LIGHT EATERS", accent: true },
            ]}
            footer="UNIFORM HIKES DRIVE OUT LOW-COST USERS FIRST · POOL COST RISES"
            bottomCallout={{
              label: "ADVERSE SELECTION",
              note: "Each price hike leaves a hungrier guest pool",
              metric: "HIGHER COST",
            }}
          >
            <SafeEvidenceStrip badge="WHO QUITS FIRST?" sourceRight="ROTHSCHILD-STIGLITZ" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep34/broll/broll_14.mp4"
          kicker="GOLDEN CORRAL · 2015–2025"
          headline="-30.4% UNITS"
          markerSub="Even the category leader shrank from 500 → 348."
          durationFrames={S3[4].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep34/chafing_dish_cutout.png"
            label="-30.4% GOLDEN CORRAL"
            sublabel="500 → 348 stores (+7 shut '26)!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={S3[4].durationFrames + 20}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="BUFFET CHAIN CONTRACTION" sourceRight="NRN · SEC · COURT" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="BUFFET *SHAKEOUT*"
                subtitle="Store count contraction from historic U.S. chain peaks"
                rows={[
                  { label: "GOLDEN CORRAL", value: 30.4, displayValue: "-30.4%", isRed: true, note: "500 → 348" },
                  { label: "CICIS PIZZA", value: 58.6, displayValue: "-58.6%", note: "650 → 269" },
                  { label: "VEGAS STRIP", value: 80.0, displayValue: "-80.0%", note: "~35 → 7 left" },
                  { label: "OCB / RYAN'S", value: 100.0, displayValue: "-100%", isRed: true, note: "668 → 0" },
                ]}
                maxValue={108}
                surface="cream"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={548}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={343}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep34/chafing_dish_cutout.png"
              tag="INDUSTRY CASUALTIES"
              caption="Old Country Buffet hit 0 stores; surviving leader Golden Corral still shrank 30.4% from peak."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="NRN · SEC"
              text="Golden Corral 500→348 (Oct '26) · Buffets Inc. 668→0"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 4: b04_loop_turn (1214..1397) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep34/broll/broll_12.mp4"
          headline="SUBSIDY LOST"
          markerSub="Every hike chases off the light eaters."
          headlineTop={428}
          durationFrames={S4[0].durationFrames}
          brightness={1.06}
        >
          <SafeEvidenceStrip badge="WHO FUNDS YOUR PLATE?" sourceRight="ROTHSCHILD-STIGLITZ" />
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="LIGHT EATERS GONE"
            sublabel="Hungrier pool left behind!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={S4[0].durationFrames + 20}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-20}
            surface="ink"
            eyebrow="THE FLAT-FEE DEATH SPIRAL"
            title="HUNGRIER DINERS REMAIN"
            sub="Each hike expels the light eaters funding your plate, so..."
            sourceRight="BLS · NRN · QJE 1976"
            rows={[
              { label: "Ground Beef Surge", value: "+77% ($6.76/LB)" },
              { label: "Golden Corral Shrink", value: "-30.4% (348 LEFT)", accent: true },
              { label: "Root Economic Law", value: "ADVERSE SELECTION", accent: true },
            ]}
            footer="FRED BEEF CPI · NRN OCT 2026 · ROTHSCHILD & STIGLITZ (1976)"
            bottomCallout={{
              label: "ADVERSE SELECTION LOOP",
              note: "Raising flat fees pushes out low-cost diners first",
              metric: "-30.4%",
            }}
          >
            <SafeEvidenceStrip badge="THE FLAT-FEE DEATH SPIRAL" sourceRight="BLS · NRN · QJE" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
