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
import { BuffetSteamTableDiorama } from "../components/BuffetSteamTableDiorama";
import { buildVerticalBlooms, buildVerticalSfx, getEp34Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp34Vertical("short2");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..182 (182f)
const B2 = getVBeat(CLIP, "b02_waste_trap"); // 182..569 (387f)
const B3 = getVBeat(CLIP, "b03_floor_tricks"); // 569..1128 (559f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 1128..1326 (198f)

const S1 = sliceVSubShots(B1, 91); // [91, 91] (<= 3.03s)
const B2_S0_DUR = 97; // 182..279 (3.23s, broll_02)
const B2_S1_DUR = 194; // 279..473 (6.47s <= 200f 3D hero, BuffetSteamTableDiorama)
const B2_S2_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR; // 96f: 473..569 (3.20s, broll_04)
const S3 = sliceVSubShots(B3, 80); // [80, 80, 80, 80, 80, 80, 79] (<= 2.67s)
const S4 = sliceVSubShots(B4, 100); // [99, 99] (<= 3.30s)

/**
 * 7 unique daylight B-roll shots (0 within-vertical duplicates, disjoint from Short1, strictly <= 3.30s per cut):
 * S1[0](91, broll_05) + B2_S0(97, broll_02) + B2_S2(96, broll_04)
 * + S3[1](80, broll_15) + S3[3](80, broll_16) + S3[5](80, broll_12) + S4[0](99, broll_10)
 * = 623f (47.0% of 1326f).
 */
export const brollDurationFrames = 623;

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

export const Ep34Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + B2_S0_DUR + 6, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[4].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[6].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.26}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 549, endFrame: 565, fadeFrames: 4 },
          { startFrame: 1107, endFrame: 1122, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..182) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep34/broll/broll_05.mp4"
          kicker="BUFFET FLOOR AUDIT · 52 HOTELS"
          headline="-3CM & $3.99"
          markerSub="Smaller plates + pricey soda hide the math."
          durationFrames={S1[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep34/buffet_plate_cutout.png"
            label="3CM PLATE SHRINK"
            sublabel="Plus $3.99 separate soda!"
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
          <SafeEvidenceStrip badge="TWO HIDDEN PROFIT BRAKES" sourceRight="ECON. LETTERS · BIB" />
          <CutoutStage
            mode="callout-pin"
            cutoutSrc="media/nbe/iced_coffee_cup_cutout.png"
            x={116}
            y={408}
            cutoutWidth={206}
            rotationDeg={-4}
            startFrame={-10}
            callouts={[
              {
                label: "3CM SMALLER\n24→21CM",
                noteX: 468,
                noteY: 422,
                fromX: 452,
                fromY: 470,
                toX: 332,
                toY: 492,
                curveOffset: -18,
                startFrame: -10,
              },
              {
                label: "$3.99 SODA\n~90% MARGIN",
                noteX: 468,
                noteY: 604,
                fromX: 452,
                fromY: 650,
                toX: 332,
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
              BUFFET SURVIVAL ENGINEERING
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
                Plate Shrink (24 → 21 cm)
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FAFAF7" }}>
                -19.5% WASTE
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                Separate Fountain Drink
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                $3.99 (~90% GM)
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/ep34/buffet_plate_cutout.png"
            tag="QUIET NUDGES"
            caption="Almost nobody notices a 3 cm plate cut or a $3.99 drink — yet both keep the buffet alive."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="FIELD DATA"
            text="Kallbekken & Saelen (2013) · 5-Gal BIB Fountain Math"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 2: b02_waste_trap (182..569) */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep34/broll/broll_02.mp4"
          kicker="ABUNDANCE PENALTY · FULL ALL NIGHT"
          headline="ALWAYS FULL"
          markerSub="Buffets cook ahead even for empty tables."
          durationFrames={B2_S0_DUR}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep34/chafing_dish_cutout.png"
            label="NO COOK-TO-ORDER"
            sublabel="Trays must look full all night!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B2_S0_DUR + 20}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* 9:16 3D Hero Diorama (194f <= 200f) */}
      <Sequence from={B2.startFrame + B2_S0_DUR} durationInFrames={B2_S1_DUR}>
        <AbsoluteFill style={{ backgroundColor: "#FAFAF7" }}>
          <BuffetSteamTableDiorama
            width={1080}
            height={1920}
            zoomScale={0.62}
            mode="steam_table_waste"
            startFrame={0}
            sweepDurationFrames={195}
            showCallouts={false}
            showLedgerGrid={false}
            editorialLayer={{
              showLedgerGrid: true,
              avoidRects: [{ x: 180, y: 720, w: 720, h: 320 }],
              notes: [
                {
                  badge: "STEAM TABLE",
                  text: "11.3% dumped\noff serving line",
                  x: SAFE_9X16.left + 12,
                  y: 494,
                  arrowStartX: 224,
                  arrowStartY: 616,
                  targetX: 298,
                  targetY: 822,
                  curveOffset: 24,
                  startFrame: -12,
                  fontSize: 32,
                  maxWidth: 320,
                  seed: 341,
                },
                {
                  badge: "CARVING LINE",
                  text: "35% food cost\nprotein squeeze",
                  x: SAFE_9X16.left + 448,
                  y: 494,
                  arrowStartX: 686,
                  arrowStartY: 616,
                  targetX: 740,
                  targetY: 810,
                  curveOffset: -32,
                  startFrame: -6,
                  fontSize: 32,
                  maxWidth: 344,
                  seed: 342,
                },
              ],
              miniChart: {
                title: "FINNISH BUFFET AUDIT",
                unitLabel: "51 BUFFETS",
                bars: [
                  { label: "Total Food Wasted", value: 17.5, displayValue: "17.5%", isRed: true },
                  { label: "Steam-Line Dump", value: 11.3, displayValue: "11.3%", isRed: true },
                ],
                position: "bottom-left",
                tone: "ink",
                startFrame: -12,
                durationFrames: B2_S1_DUR + 30,
                width: 396,
              },
              stamp: {
                topLabel: "SILVENNOINEN 2019",
                text: "17.5% WASTED",
                subLabel: "11.3% SERVING LINE",
                x: 504,
                y: 1126,
                width: 374,
                rotationDeg: -2.0,
                startFrame: -12,
              },
            }}
          />
          <SafeEvidenceStrip badge="3D STEAM TABLE · 17.5% WASTE TRAP" sourceRight="SILVENNOINEN 2019" />
          <SourceBadge
            tag="WASTE MGMT"
            text="Silvennoinen et al. (2019) · 51 Buffets / 482 Days"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + B2_S0_DUR + B2_S1_DUR} durationInFrames={B2_S2_DUR}>
        <VerticalFullBleedBroll
          src="media/ep34/broll/broll_04.mp4"
          kicker="SILVENNOINEN ET AL. (2019) · FINLAND"
          headline="17.5% WASTED"
          markerSub="Most food is dumped right off the serving line."
          durationFrames={B2_S2_DUR}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="WHERE BUFFET FOOD GOES"
            unitLabel="51 BUFFETS"
            bars={[
              { label: "Steam-Line Leftovers", value: 11.3, displayValue: "11.3%", isRed: true },
              { label: "Guest Plate Waste", value: 3.9, displayValue: "3.9%" },
              { label: "Kitchen Prep Loss", value: 2.2, displayValue: "2.2%" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B2_S2_DUR + 20}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 3: b03_floor_tricks (569..1128) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-12}
            surface="crimson"
            eyebrow="BUFFET SURVIVAL PLAYBOOK"
            title="EVERY STEP ENGINEERED"
            sub="Operators build 3 hidden brakes into the floor!"
            sourceRight="52 HOTELS · BIB MATH"
            rows={[
              { label: "1. Front-Line Buffer", value: "SALAD & POTATOES" },
              { label: "2. Plate Shrink Brake", value: "24→21CM (-19.5%)", accent: true },
              { label: "3. Separate Soda Cup", value: "~90% MARGIN", accent: true },
            ]}
            footer="KALLBEKKEN & SAELEN (2013) · SILVENNOINEN (2019) · FOUNTAIN BIB"
            bottomCallout={{
              label: "WHY FLOORS ARE RIGGED",
              note: "Appetite brakes + drink margin protect protein",
              metric: "3 BRAKES",
            }}
          >
            <SafeEvidenceStrip badge="HOW BUFFETS FIGHT WASTE" sourceRight="ECON. LETTERS · BIB" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep34/broll/broll_15.mp4"
          kicker="TRAFFIC & LAYOUT DESIGN"
          headline="CARBS UP FRONT"
          markerSub="Cheap salad & potatoes fill your plate first."
          durationFrames={S3[1].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep34/chafing_dish_cutout.png"
            label="FRONT-LINE BUFFER"
            sublabel="Beef waits behind slow carver!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={S3[1].durationFrames + 20}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="STEAM-LINE VS. PLATE WASTE" sourceRight="WASTE MGMT 2019" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="17.5% *FOOD LOST*"
                subtitle="Prepared buffet weight wasted across 482 outlet-days"
                rows={[
                  { label: "TOTAL WASTED", value: 17.5, displayValue: "17.5%", isRed: true, note: "Median 18.4%" },
                  { label: "STEAM LINE", value: 11.3, displayValue: "11.3%", isRed: true, note: "65% of loss" },
                  { label: "GUEST PLATES", value: 3.9, displayValue: "3.9%", note: "Leftovers" },
                  { label: "KITCHEN PREP", value: 2.2, displayValue: "2.2%", note: "Trim & prep" },
                ]}
                maxValue={20}
                surface="cream"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={548}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={345}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep34/serving_tongs_cutout.png"
              tag="SLOW CARVER BRAKE"
              caption="Front carbs and a staffed meat carver slow guests down so high-cost roast beef lasts."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="LUKE FINLAND"
              text="Silvennoinen et al. (2019) · 51 Buffet Kitchens"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep34/broll/broll_16.mp4"
          kicker="NORWEGIAN HOTEL FIELD TEST · 52 SITES"
          headline="24→21CM = -19.5%"
          markerSub="Shrinking plates 3 cm cut waste by 19.5%."
          durationFrames={S3[3].durationFrames}
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep34/buffet_plate_cutout.png"
            label="24→21CM PLATE BRAKE"
            sublabel="-19.5% waste (~7.4%/cm)!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={S3[3].durationFrames + 20}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="NORWEGIAN PLATE-SHRINK TEST" sourceRight="ECON. LETTERS 2013" />
            <MarkerSplitBar
              title="3CM CUT: *-19.5% WASTE*"
              subtitle="Reducing buffet plates from 24 cm to 21 cm across 52 hotels"
              segments={[
                { label: "Remaining Plate Waste", value: 80.5, displayValue: "80.5%" },
                { label: "Waste Eliminated", value: 19.5, displayValue: "-19.5%", isRed: true },
              ]}
              surface="ink"
              x={SAFE_9X16.left + 6}
              y={376}
              width={SAFE_9X16.width - 12}
              height={356}
              startFrame={-16}
              seed={346}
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
                  PLATE DIAMETER
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 52,
                    fontWeight: 700,
                    lineHeight: 0.98,
                    color: "#FAFAF7",
                    marginTop: 6,
                  }}
                >
                  24→21CM
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 6 }}>
                  -7.4% waste per 1 cm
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
                  WASTE SAVINGS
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
                  -19.5%
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 6 }}>
                  ~$9/kg saved (52 hotels)
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep34/buffet_plate_cutout.png"
              tag="FRICTION NUDGE"
              caption="Smaller rims lower first-trip pileups without ever telling guests to take less food."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="ECON. LETTERS"
              text="Kallbekken & Saelen (2013) · Vol. 119(3), pp. 325–327"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep34/broll/broll_12.mp4"
          kicker="5-GAL BIB FOUNTAIN ECONOMICS"
          headline="90% SODA GM"
          markerSub="$0.28 syrup sells for $3.99 at the register."
          durationFrames={S3[5].durationFrames}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="90% SODA GM ENGINE"
            unitLabel="5-GAL BIB"
            bars={[
              { label: "Menu Fountain Price", value: 3.99, displayValue: "$3.99" },
              { label: "Branded Syrup + CO2", value: 0.28, displayValue: "$0.28", isRed: true },
              { label: "Gross Profit Margin", value: 3.59, displayValue: "~90% GM", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={S3[5].durationFrames + 20}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="SODA PAYS FOR THE MEAT" sourceRight="5-GAL BIB · SEC S-4" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/iced_coffee_cup_cutout.png"
              x={116}
              y={408}
              cutoutWidth={206}
              rotationDeg={-4}
              startFrame={-10}
              callouts={[
                {
                  label: "$0.28 SYRUP\n342 CUPS/BOX",
                  noteX: 468,
                  noteY: 422,
                  fromX: 452,
                  fromY: 470,
                  toX: 332,
                  toY: 492,
                  curveOffset: -18,
                  startFrame: -10,
                },
                {
                  label: "$3.99 MENU\n~90% MARGIN",
                  noteX: 468,
                  noteY: 604,
                  fromX: 452,
                  fromY: 650,
                  toX: 332,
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
                BEVERAGE CROSS-SUBSIDY · SEPARATE CHECK LINE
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
                  Fountain Soda Margin (1.4×)
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  ~85–90% GM
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                  Buffet Food Cost Ratio
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
                  34–35% SALES
                </span>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="LIQUID SUBSIDY"
              caption="One $3.99 fountain drink nets ~$3.60 in gross profit — directly paying for carving-station meat."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="BIB · SEC"
              text="5-Gal BIB (342 16-oz Cups) · $0.23–$0.28 Branded Cost"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 4: b04_loop_turn (1128..1326) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep34/broll/broll_08.mp4"
          headline="HIDDEN BRAKES"
          markerSub="Without plate & drink math, buffets bleed cash."
          headlineTop={428}
          durationFrames={S4[0].durationFrames}
          brightness={1.06}
        >
          <SafeEvidenceStrip badge="WHY UNLIMITED BLEEDS CASH" sourceRight="51 BUFFETS · 52 HOTELS" />
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="90% DRINK CUSHION"
            sublabel="Pays for carving-line meat!"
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
            eyebrow="THE BUFFET FLOOR EQUATION"
            title="UNLIMITED BLEEDS CASH"
            sub="Without smaller plates & $3.99 drinks, margins vanish — which is why..."
            sourceRight="WASTE MGMT · ECON. LETTERS"
            rows={[
              { label: "Steam-Table Food Waste", value: "17.5% (11.3% LINE)" },
              { label: "24→21 cm Plate Brake", value: "-19.5% WASTE", accent: true },
              { label: "Separate $3.99 Soda", value: "~90% GROSS MARGIN", accent: true },
            ]}
            footer="SILVENNOINEN (2019) · KALLBEKKEN & SAELEN (2013) · BIB MATH"
            bottomCallout={{
              label: "ENGINEERED SURVIVAL",
              note: "Appetite brakes & soda margin subsidize the meat",
              metric: "90% GM",
            }}
          >
            <SafeEvidenceStrip badge="THE BUFFET FLOOR EQUATION" sourceRight="51 BUFFETS · 52 HOTELS" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
