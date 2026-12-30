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
import { CaptiveSupplyChainBoard } from "../../../components/nbe/CaptiveSupplyChainBoard";
import { DoughCommissaryDiorama } from "../components/DoughCommissaryDiorama";
import { buildVerticalBlooms, buildVerticalSfx, getEp32Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp32Vertical("short1");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..216 (216f)
const B2 = getVBeat(CLIP, "b02_revenue_shock"); // 216..585 (369f)
const B3 = getVBeat(CLIP, "b03_profit_inversion"); // 585..1305 (720f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 1305..1457 (152f)

const S1 = sliceVSubShots(B1, 90); // [72, 72, 72] (<= 2.40s)
const S2 = sliceVSubShots(B2, 93); // [93, 92, 92, 92] (<= 3.10s)
const S3 = sliceVSubShots(B3, 90); // [90, 90, 90, 90, 90, 90, 90, 90] (<= 3.00s)
const S4 = sliceVSubShots(B4, 90); // [76, 76] (<= 2.53s)

/**
 * 8 unique daylight B-roll shots from short1.brollClips (0 duplicates, strictly <= 3.10s per cut):
 * S1[0](72, broll_01_pepperoni_pizza) + S2[0](93, broll_06_dough_conveyor) + S2[2](92, broll_03_dough_balls_tray)
 * + S3[0](90, broll_05_cheese_pizza_oven) + S3[2](90, broll_02_dough_pressing) + S3[4](90, broll_04_pizza_baking)
 * + S3[6](90, broll_07_kneading_dough) + S4[0](76, broll_08_pizza_prep_overhead)
 * = 693f (47.6% of 1457f).
 */
export const brollDurationFrames = 693;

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

export const Ep32Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B2.startFrame + S2[3].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[3].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[5].startFrame + 12, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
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
          { startFrame: 569, endFrame: 585, fadeFrames: 4 },
          { startFrame: 1283, endFrame: 1298, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..216) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep32/broll/broll_01_pepperoni_pizza.mp4"
          kicker="DPZ FY25 FORM 10-K · AUDIT"
          headline="60% FROM DOUGH"
          markerSub="Not from selling hot pizzas."
          durationFrames={S1[0].durationFrames}
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep32/pizza_box_cutout.png"
            label="HOT PIZZAS? NO."
            sublabel="60.5% raw dough & goods!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="WHOLESALE DOUGH VS. HOT PIES" sourceRight="DPZ FY25 10-K" />
          <CutoutStage
            mode="callout-pin"
            cutoutSrc="media/ep32/dough_ball_cutout.png"
            x={108}
            y={412}
            cutoutWidth={248}
            rotationDeg={-5}
            startFrame={-10}
            callouts={[
              {
                label: "60.5% REV\nRAW DOUGH",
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
                label: "$2.99B/YR\nWHOLESALE",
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
              DPZ FY2025 REVENUE SPLIT · $4.94B TOTAL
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
                Supply Chain (Dough & Food)
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                $2.99B (60.5%)
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                Company-Owned Pizza Stores
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FAFAF7" }}>
                $375M (7.6%)
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/ep32/pizza_box_cutout.png"
            tag="THE WHOLESALE MASK"
            caption="Corporate bills franchisees for fresh dough, cheese, sauce & boxes before pies bake."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="DPZ FY25 10-K"
            text="Item 1 & Item 8 · Supply Chain $2,989.5M / $4,940.0M"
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
          eyebrow="DPZ FY25 REVENUE PARADOX"
          title="60.5% SUPPLY CHAIN"
          sub="Corporate pulls $2.99B shipping dough, cheese & boxes!"
          sourceRight="DPZ FY25 10-K ITEM 8"
          rows={[
            { label: "Supply Chain Revenue", value: "$2,989.5M", accent: true },
            { label: "Total FY25 Revenue", value: "$4,940.0M" },
            { label: "Supply Chain Share", value: "60.52%", accent: true },
          ]}
          footer="AUDITED DPZ FY25 10-K · SUPPLY CHAIN = DOUGH, CHEESE, SAUCE & BOXES"
          bottomCallout={{
            label: "WHOLESALE BEFORE RETAIL",
            note: "3-year supply share held 60.5%–60.6%",
            metric: "60.5% REV",
          }}
        />
      </Sequence>

      {/* Beat 2: b02_revenue_shock (216..585) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep32/broll/broll_06_dough_conveyor.mp4"
          kicker="NORTH AMERICA LOGISTICS"
          headline="30 SUPPLY HUBS"
          markerSub="25 U.S. + 5 Canada regional centers."
          durationFrames={S2[0].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/warehouse_cutout.png"
            label="30 SUPPLY CENTERS"
            sublabel="22 dough + 2 thin + 1 veg + 5 CA!"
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
            <SafeEvidenceStrip badge="AUDITED FY25 REVENUE STACK" sourceRight="DPZ FY25 10-K" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="DPZ *REVENUE MIX*"
                subtitle="FY2025 audited revenue by line ($4.94B total)"
                rows={[
                  { label: "Supply Chain", value: 2989.5, displayValue: "$2.99B", isRed: true, note: "60.5% rev" },
                  { label: "U.S. Royalty", value: 677.1, displayValue: "$677M", note: "13.7% rev" },
                  { label: "U.S. Ad Fund", value: 559.5, displayValue: "$560M", note: "11.3% pass" },
                  { label: "Co-Owned+Intl", value: 713.9, displayValue: "$714M", note: "14.5% rev" },
                ]}
                maxValue={3350}
                surface="cream"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={552}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={321}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/warehouse_cutout.png"
              tag="REGIONAL DOUGH NETWORK"
              caption="30 facilities & 1,100+ leased trucks haul dough, cheese & boxes across North America."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="DPZ FY25 10-K"
              text="Item 8 Consolidated Statements of Income ($4,940.0M)"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep32/broll/broll_03_dough_balls_tray.mp4"
          kicker="FRESH DOUGH TRAYS & BOXES"
          headline="1,100+ TRUCKS"
          markerSub="Hauling fresh dough to franchised kitchens."
          startFrom={90}
          playbackRate={0.8}
          durationFrames={S2[2].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep32/dough_ball_cutout.png"
            label="FRESH DOUGH TRAYS"
            sublabel="Served to >7,800 kitchens!"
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
          <VerticalForensicSlab
            revealStartFrame={-12}
            surface="ink"
            eyebrow="WHOLESALE NETWORK SCALE"
            title="$2.99B WHOLESALE"
            sub="30 centers + 1,100+ leased trucks feed >99.5% of stores!"
            sourceRight="DPZ FY25 10-K ITEM 1"
            rows={[
              { label: "FY25 Supply Chain Rev", value: "$2,989.5M", accent: true },
              { label: "Regional Supply Centers", value: "30 CENTERS" },
              { label: "North America Fleet", value: "1,100+ TRUCKS", accent: true },
            ]}
            footer="SUPPLIES >7,800 OF 7,836 U.S. & CANADA STORES · ~3,200 STAFF"
            bottomCallout={{
              label: "60.5% OF TOTAL SALES",
              note: "Flip to the profit column and it inverts",
              metric: "$2.99B",
            }}
          />
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 3: b03_profit_inversion (585..1305) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep32/broll/broll_05_cheese_pizza_oven.mp4"
          kicker="FLIP TO THE PROFIT COLUMN"
          headline="STORY INVERTS"
          markerSub="Top-line dough giant is not the profit king."
          durationFrames={S3[0].durationFrames}
          brightness={1.1}
        >
          <BrollFloatingStatChartNBE
            title="REVENUE VS. PROFIT"
            unitLabel="DPZ NOTE 11"
            bars={[
              { label: "Supply Chain Revenue", value: 60.5, displayValue: "60.5%" },
              { label: "Supply Chain Seg. Inc", value: 27.0, displayValue: "27.0%", isRed: true },
              { label: "Royalties Ex-Ad Gross", value: 71.8, displayValue: "71.8%", isRed: true },
            ]}
            position="bottom-right"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={S3[0].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="EP32 FORENSIC BOARD · PROFIT FLIP" sourceRight="DPZ FY25 10-K" />
            <MotionHold seed={321}>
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
                  sourceTag="DPZ FY2025 FORM 10-K · ITEM 1 & NOTE 11"
                  modelBadge="PROFIT INVERSION"
                  headline="60.5% of Revenue. *Only 27% of Income.*"
                  footerLeft="Low-margin dough logistics fuels $0-COGS royalties."
                  footerRight="71.8% GROSS"
                />
              </div>
            </MotionHold>
            <SourceBadge
              tag="DPZ NOTE 11"
              text="Supply Chain $320.1M (27%) vs. Royalties $1,015.8M (72% Gross)"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep32/broll/broll_02_dough_pressing.mp4"
          kicker="GRITTY, LOW-MARGIN FREIGHT"
          headline="JUST 27% INCOME"
          markerSub="Shipping flour & mozzarella runs thin margins."
          durationFrames={S3[2].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep32/dough_ball_cutout.png"
            label="27% SEGMENT INCOME"
            sublabel="10.7% margin · 85% CapEx!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S3[2].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="27% SEG INC VS. 72% GROSS" sourceRight="DPZ NOTE 11" />
            <MarkerSplitBar
              title="27% INC VS. *72% GROSS*"
              subtitle="Ex-ad gross profit ($1.41B): $0-COGS royalties vs. supply + stores"
              segments={[
                { label: "Franchise Royalties ($0 COGS)", value: 72, displayValue: "71.8% GROSS", isRed: true },
                { label: "Supply + Stores", value: 28, displayValue: "28.2%" },
              ]}
              surface="ink"
              x={SAFE_9X16.left + 6}
              y={376}
              width={SAFE_9X16.width - 12}
              height={356}
              startFrame={-16}
              seed={322}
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
                  SUPPLY CHAIN INC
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
                  27.0%
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 6 }}>
                  $320.1M · 10.7% mgn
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
                  ROYALTY GROSS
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
                  71.8%
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 6 }}>
                  $1.02B · $0 food cost
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="ZERO INGREDIENT COST"
              caption="U.S. ($677M) & Intl ($339M) royalties carry $0 COS and yield 71.8% of ex-ad gross."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="DPZ FY25 10-K"
              text="Ex-Ad Gross Profit $1,414.1M · Note 11 Segment Income"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep32/broll/broll_04_pizza_baking.mp4"
          kicker="FRANCHISE ROYALTIES · $0 COS"
          headline="72% GROSS PROFIT"
          markerSub="Pure royalty checks excluding ad funds."
          durationFrames={S3[4].durationFrames}
          brightness={1.1}
        >
          <BrollFloatingStatChartNBE
            title="EX-AD GROSS SHARE"
            unitLabel="$1.41B TOTAL"
            bars={[
              { label: "Franchise Royalties", value: 71.8, displayValue: "71.8%", isRed: true },
              { label: "Supply Chain Gross", value: 24.4, displayValue: "24.4%" },
              { label: "U.S. Co-Owned Stores", value: 3.8, displayValue: "3.8%" },
            ]}
            position="bottom-right"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={S3[4].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: "#FAFAF7" }}>
          <DoughCommissaryDiorama
            width={1080}
            height={1920}
            mode="commissary_loop"
            startFrame={-24}
            sweepDurationFrames={180}
            zoomScale={0.56}
            showCallouts={false}
            showLedgerGrid={false}
            editorialLayer={{
              showLedgerGrid: true,
              avoidRects: [{ x: 180, y: 720, w: 720, h: 320 }],
              notes: [
                {
                  badge: "30 CENTERS",
                  text: "Low-margin\ndough trucks",
                  x: SAFE_9X16.left + 12,
                  y: 384,
                  arrowStartX: 224,
                  arrowStartY: 506,
                  targetX: 300,
                  targetY: 830,
                  curveOffset: 28,
                  startFrame: -12,
                  fontSize: 33,
                  maxWidth: 320,
                  seed: 321,
                },
                {
                  badge: "$0 DOUGH COST",
                  text: "5.5% royalty\nflows home",
                  x: SAFE_9X16.left + 448,
                  y: 384,
                  arrowStartX: 690,
                  arrowStartY: 506,
                  targetX: 745,
                  targetY: 810,
                  curveOffset: -36,
                  startFrame: -6,
                  fontSize: 33,
                  maxWidth: 348,
                  seed: 322,
                },
              ],
              miniChart: {
                title: "TWO-ENGINE SPLIT",
                unitLabel: "DPZ FY25",
                bars: [
                  { label: "Royalties Gross", value: 71.8, displayValue: "71.8%", isRed: true },
                  { label: "Supply Seg. Inc", value: 27.0, displayValue: "27.0%" },
                ],
                position: "bottom-left",
                tone: "ink",
                startFrame: -6,
                durationFrames: S3[5].durationFrames + 24,
                width: 396,
              },
              stamp: {
                topLabel: "98.8% FRANCHISED",
                text: "ROYALTY LOOP",
                subLabel: "TRUCKS FEED STORES",
                x: 504,
                y: 1094,
                width: 374,
                rotationDeg: -2.0,
                startFrame: -4,
              },
            }}
          />
          <SafeEvidenceStrip badge="3D DOUGH LOOP · TRUCKS TO ROYALTIES" sourceRight="DPZ FY25 10-K" />
          <SourceBadge
            tag="DPZ 10-K ITEM 1"
            text="30 Centers · 1,100+ Trucks · 22,142 Global Stores"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep32/broll/broll_07_kneading_dough.mp4"
          kicker="STORE OWNERS KEEP EXPANDING"
          headline="22,142 STORES"
          markerSub="Profitable kitchens open +776 net new sites."
          durationFrames={S3[6].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/red_storefront_cutout.png"
            label="98.8% FRANCHISED"
            sublabel="Est. $166K U.S. store EBITDA!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S3[6].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-12}
            surface="crimson"
            eyebrow="WHY RUN LOW-MARGIN TRUCKS"
            title="5.5% PURE ROYALTY"
            sub="Healthy owners open more stores & wire $0-COGS checks!"
            sourceRight="DPZ FY25 10-K · IR"
            rows={[
              { label: "U.S. Royalty Rate", value: "5.5% SALES" },
              { label: "FY25 Total Royalties", value: "$1,015.8M", accent: true },
              { label: "Est. U.S. Store EBITDA", value: "$166K / YR", accent: true },
            ]}
            footer="22,142 STORES (98.8% FRANCHISED) · +776 NET NEW STORES IN FY25"
            bottomCallout={{
              label: "ALIGNMENT PAYOFF",
              note: "Low-margin dough protects store profits",
              metric: "$1.02B ROY",
            }}
          />
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 4: b04_loop_turn (1305..1457) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep32/broll/broll_08_pizza_prep_overhead.mp4"
          headline="HIDDEN IN SIGHT"
          markerSub="Fast food's cleanest royalty engine."
          headlineTop={428}
          durationFrames={S4[0].durationFrames}
          brightness={1.12}
        >
          <SafeEvidenceStrip badge="TWO-ENGINE ROYALTY MACHINE" sourceRight="DPZ FY25 10-K" />
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="$0 DOUGH COST"
            sublabel="71.8% ex-ad gross profit!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S4[0].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-12}
            surface="ink"
            eyebrow="THE ROYALTY INVERSION"
            title="0% DOUGH COST · 72% GROSS PROFIT"
            sub="Low-margin trucks hide fast food's cleanest engine — because..."
            sourceRight="DPZ FY25 10-K · NOTE 11"
            rows={[
              { label: "Supply Chain Revenue", value: "60.5% ($2.99B)" },
              { label: "Supply Chain Seg. Inc", value: "27.0% ($320M)" },
              { label: "Royalty Ex-Ad Gross", value: "71.8% ($1.02B)", accent: true },
            ]}
            footer="DPZ FY25 FORM 10-K · ZERO INGREDIENT COST ON ROYALTIES · LOOP SEAM"
            bottomCallout={{
              label: "DPZ FY25 FORM 10-K",
              note: "Wholesale dough powers pure royalty cash",
              metric: "0% → 72%",
            }}
          >
            <SafeEvidenceStrip badge="THE ROYALTY INVERSION" sourceRight="DPZ FY25 10-K" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
