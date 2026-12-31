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
import { HubFareArbitrageBoard } from "../../../components/nbe/HubFareArbitrageBoard";
import { HubSpokeRunwayDiorama } from "../../../components/nbe/HubSpokeRunwayDiorama";
import { buildVerticalBlooms, buildVerticalSfx, getEp30Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp30Vertical("short1");
const B1 = getVBeat(CLIP, "hook"); // 0..205 (205f)
const B2 = getVBeat(CLIP, "fortress_monopoly"); // 205..764 (559f)
const B3 = getVBeat(CLIP, "contested_spoke"); // 764..1254 (490f)
const B4 = getVBeat(CLIP, "loop_turn"); // 1254..1447 (193f)

const S1 = sliceVSubShots(B1, 103); // [103, 102]
const S2 = sliceVSubShots(B2, 94); // [94, 93, 93, 93, 93, 93]
const S3 = sliceVSubShots(B3, 98); // [98, 98, 98, 98, 98]
const S4 = sliceVSubShots(B4, 97); // [97, 96]

/**
 * 6 unique daylight B-roll shots (exact ep30 short1 allocation, 0 duplicates, <= 3.43s per cut):
 * S1[0](103, broll_01_apron_hub) + S2[0](94, broll_02_wing_clouds) + S2[3](93, broll_06_tarmac_hub_lineup)
 * + S3[0](98, broll_03_terminal_walk) + S3[2](98, broll_14_business_skyline) + S4[0](97, broll_04_jet_apron)
 * = 583f (40.3% of 1447f).
 */
export const brollDurationFrames = 583;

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

export const Ep30Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B2.startFrame + S2[4].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 16, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[3].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.32}
        bgmUnderVoVol={0.22}
        bgmOutroVol={0.3}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 748, endFrame: 763, fadeFrames: 4 },
          { startFrame: 1230, endFrame: 1245, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..205) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep30/broll/broll_01_apron_hub.mp4"
          kicker="CHARLOTTE HUB AUDIT · CBS 2023"
          headline="$400+ VS. $150"
          markerSub="Direct to CLT vs. flying past to NYC."
          durationFrames={S1[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep30/cutouts/boarding_pass_cutout.png"
            label="$400+ CLT · $150 NYC"
            sublabel="Longer trip costs $250+ less!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={4}
            durationFrames={94}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="THE $250+ FARE INVERSION"
          title="$150 PAST CLT"
          sub="Flying farther on the same first jet costs over $200 less!"
          sourceRight="CBS NEWS JUL 2023 · DOT"
          rows={[
            { label: "Nonstop GNV → CLT", value: "$400+" },
            { label: "Through GNV → CLT → NYC", value: "$150", accent: true },
            { label: "Extra-Distance Discount", value: "-$250+", accent: true },
          ]}
          footer="SAME FIRST AIRCRAFT INTO CHARLOTTE · DIFFERENT CITY-PAIR PRICE"
          bottomCallout={{
            label: "FARE PARADOX",
            note: "Longer trip burns extra fuel — costs less",
            metric: "-$250+ GAP",
          }}
        />
      </Sequence>

      {/* Beat 2: fortress_monopoly (205..764) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep30/broll/broll_02_wing_clouds.mp4"
          kicker="FUEL MATH VS. PRICING POWER"
          headline="EXTRA JET FUEL"
          markerSub="More miles, second jet — cheaper ticket."
          durationFrames={S2[0].durationFrames}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/airplane_card_cutout.png"
            label="LONGER ROUTE"
            sublabel="Burns more fuel, costs less!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={82}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="O&D PRICING · NOT MILEAGE" sourceRight="U.S. GAO-01-831" />
          <CutoutStage
            mode="callout-pin"
            cutoutSrc="media/ep30/cutouts/boarding_pass_cutout.png"
            x={528}
            y={404}
            cutoutWidth={304}
            rotationDeg={-5}
            startFrame={-24}
            callouts={[
              {
                label: "NOT PRICED BY\nMILES FLOWN",
                noteX: 84,
                noteY: 424,
                fromX: 356,
                fromY: 492,
                toX: 544,
                toY: 486,
                curveOffset: -24,
                startFrame: -14,
              },
              {
                label: "PRICED BY\nCITY RIVALRY",
                noteX: 84,
                noteY: 632,
                fromX: 354,
                fromY: 696,
                toX: 606,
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
              ORIGIN &amp; DESTINATION YIELD MODEL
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
                What Flyers Assume
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
                MILES + FUEL
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                What Airlines Price
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                CITY RIVALRY
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/airplane_card_cutout.png"
            tag="THIRD-DEGREE PRICE DISCRIMINATION"
            caption="Carriers separate inelastic hub flyers from price-sensitive connecting travelers."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="U.S. GAO-01-831"
            text="O&D Pricing Tracks Route Competition, Not Distance"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="EP30 FORENSIC BOARD · FARE SPLIT" sourceRight="DOT BTS · CBS 2023" />
            <MotionHold seed={301}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 7,
                  top: 368,
                  width: 900,
                  transform: "scale(0.89)",
                  transformOrigin: "top left",
                }}
              >
                <HubFareArbitrageBoard
                  compact
                  width={900}
                  startFrame={-24}
                  stampFrame={10}
                  sourceTag="DOT BTS · CBS JUL 2023 · GAO"
                  modelBadge="O&D FARE SPLIT"
                  headline="Same Jet. *$250+ Price Inversion.*"
                  footerLeft="Airlines price city-pair rivalry, not jet fuel."
                  stampLabel="O&D POWER"
                  stampSub="NOT MILEAGE"
                />
              </div>
            </MotionHold>
            <SourceBadge
              tag="CBS 2023 · DOT BTS"
              text="GNV → CLT $400+ vs. GNV → CLT → NYC $150"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep30/broll/broll_06_tarmac_hub_lineup.mp4"
          kicker="FORTRESS HUB CONCENTRATION"
          headline="CLT: ~89% AA"
          markerSub="Mainline + regional partners own the gates."
          durationFrames={S2[3].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep30/cutouts/luggage_tag_cutout.png"
            label="CHARLOTTE HUB"
            sublabel="58.8M pax · ~89% AA!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={82}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="U.S. FORTRESS HUB TRAFFIC SHARE" sourceRight="U.S. DOT BTS T-100" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="FORTRESS *HUBS*"
                subtitle="System passenger share incl. regional partners (2024–25)"
                rows={[
                  { label: "Charlotte · CLT (AA)", value: 89, displayValue: "~89%", isRed: true, note: "58.8M pax" },
                  { label: "Atlanta · ATL (Delta)", value: 80, displayValue: ">80%", note: "w/ Endeavor" },
                  { label: "Dallas · DFW (AA)", value: 71, displayValue: "~71%", note: "system share" },
                ]}
                maxValue={100}
                surface="ink"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={540}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={301}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep30/cutouts/boarding_pass_cutout.png"
              tag="CAPTIVE LOCAL DEMAND"
              caption="Under 25% of Charlotte traffic is local O&D — leaving nonstop flyers with minimal rivals."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="U.S. DOT BTS T-100"
              text="2024–25 System Share incl. Regional Partners"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="cream"
          eyebrow="NONSTOP MONOPOLY LEVERAGE"
          title="ALMOST NO RIVALS"
          sub="Want direct into Charlotte? American sets the fare floor!"
          sourceRight="DOT BTS · BORENSTEIN"
          rows={[
            { label: "CLT System Share (AA)", value: "~88%–89%", accent: true },
            { label: "50% vs 10% Hub Markup", value: "+12% AVG" },
            { label: "Nonstop GNV → CLT", value: "$400+", accent: true },
          ]}
          footer="BORENSTEIN (1989) PROVED MARKET POWER — NOT COST — DRIVES HUB MARKUPS"
          bottomCallout={{
            label: "CAPTIVE HUB",
            note: "Nonstop business flyers face weak rivalry",
            metric: "~89% SHARE",
          }}
        />
      </Sequence>

      {/* Beat 3: contested_spoke (764..1254) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep30/broll/broll_03_terminal_walk.mp4"
          kicker="CONTESTED SPOKE ROUTE · NYC"
          headline="RIVALS JUMP IN"
          markerSub="Delta & United fight for GNV → NYC flyers."
          durationFrames={S3[0].durationFrames}
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep30/cutouts/luggage_tag_cutout.png"
            label="DELTA + UNITED"
            sublabel="Rival hubs cap the fare!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={86}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: "#F6F4EC" }}>
          <HubSpokeRunwayDiorama
            width={1080}
            height={1920}
            mode="hub_split"
            startFrame={-24}
            sweepDurationFrames={180}
            zoomScale={0.68}
            showCallouts={false}
            showLedgerGrid={false}
            editorialLayer={{
              showLedgerGrid: true,
              avoidRects: [{ x: 310, y: 740, w: 460, h: 270 }],
              notes: [
                {
                  badge: "FORTRESS HUB",
                  text: "Direct CLT\n$400+ fare",
                  x: SAFE_9X16.left + 14,
                  y: 382,
                  arrowStartX: 248,
                  arrowStartY: 504,
                  targetX: 504,
                  targetY: 820,
                  curveOffset: 34,
                  startFrame: 0,
                  fontSize: 34,
                  maxWidth: 310,
                  seed: 301,
                },
                {
                  badge: "CONTESTED SPOKE",
                  text: "Past CLT → NYC\n$150 fare",
                  x: SAFE_9X16.left + 444,
                  y: 386,
                  arrowStartX: 696,
                  arrowStartY: 508,
                  targetX: 730,
                  targetY: 846,
                  curveOffset: -64,
                  startFrame: 10,
                  fontSize: 34,
                  maxWidth: 350,
                  seed: 302,
                },
              ],
              miniChart: {
                title: "SAME FLIGHT #1",
                unitLabel: "CBS 2023",
                bars: [
                  { label: "Nonstop CLT", value: 400, displayValue: "$400+", isRed: true },
                  { label: "Past CLT → NYC", value: 150, displayValue: "$150" },
                ],
                position: "bottom-left",
                tone: "ink",
                startFrame: 4,
                durationFrames: 140,
                width: 396,
              },
              stamp: {
                topLabel: "2001 DOT AUDIT",
                text: "+41% TAX",
                subLabel: "24.7M HUB PASSENGERS",
                x: 504,
                y: 1094,
                width: 374,
                rotationDeg: -2.0,
                startFrame: 16,
              },
            }}
          />
          <SafeEvidenceStrip badge="3D RUNWAY SPLIT · SAME FIRST JET" sourceRight="DOT BTS · CBS 2023" />
          <SourceBadge
            tag="CBS 2023 · DOT"
            text="Hub Monopoly $400+ vs. Contested Connecting $150"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep30/broll/broll_14_business_skyline.mp4"
          kicker="PERISHABLE SEAT ECONOMICS"
          headline="$0 AT TAKEOFF"
          markerSub="Extra passenger costs ~$20–$50; empty seat earns $0."
          durationFrames={S3[2].durationFrames}
          brightness={1.1}
        >
          <BrollFloatingStatChartNBE
            title="SEAT MARGINAL MATH"
            unitLabel="DOT BTS 2024–25"
            bars={[
              { label: "Connecting Fare (NYC)", value: 150, displayValue: "$150", isRed: true },
              { label: "Extra-Pax Cost (MC)", value: 35, displayValue: "~$20–$50" },
              { label: "Unsold Seat at Takeoff", value: 4, displayValue: "$0" },
            ]}
            position="bottom-right"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={90}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-46}
            surface="ink"
            eyebrow="DOMINATED HUB FARES · GAO"
            title="+41% PREMIUM"
            sub="24.7 million hub flyers without budget rivals paid 41% more!"
            sourceRight="DOT · GAO-01-518T"
            rows={[
              { label: "Dominated Hub Markup", value: "+41% AVG", accent: true },
              { label: "Affected Hub Flyers", value: "24.7M PAX", accent: true },
              { label: "Audited Fortress Hubs", value: "10 U.S. HUBS" },
            ]}
            footer="U.S. DOT DOMINATED HUB FARES AUDIT (JAN 2001) · NO LOW-COST RIVAL"
            bottomCallout={{
              label: "FEDERAL AUDIT",
              note: "10 hubs lacking low-cost carrier rivalry",
              metric: "+41% MORE",
            }}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="HUB PREMIUM PROOF · 2001 DOT" sourceRight="GAO-01-518T" />
          <MarkerSplitBar
            title="+41% *HUB MARKUP*"
            subtitle="Competitive hub fare baseline (100) vs. dominated premium (+41)"
            segments={[
              { label: "Competitive Base", value: 100, displayValue: "100%" },
              { label: "Dominated Hub Tax", value: 41, displayValue: "+41%", isRed: true },
            ]}
            surface="cream"
            x={SAFE_9X16.left + 6}
            y={376}
            width={SAFE_9X16.width - 12}
            height={360}
            startFrame={-16}
            seed={302}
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
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                borderTop: `6px solid ${NBE_COLORS.red}`,
                padding: "16px 18px",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: 1.4,
                  color: NBE_COLORS.red,
                }}
              >
                AFFECTED FLYERS
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 54,
                  fontWeight: 700,
                  lineHeight: 0.98,
                  color: NBE_COLORS.ink,
                  marginTop: 6,
                }}
              >
                24.7M
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: NBE_COLORS.muted, marginTop: 6 }}>
                10 hubs w/o LCC rival
              </div>
            </div>
            <div
              style={{
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                borderTop: `6px solid ${NBE_COLORS.ink}`,
                padding: "16px 18px",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: 1.4,
                  color: NBE_COLORS.muted,
                }}
              >
                U.S. LOAD FACTOR
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 54,
                  fontWeight: 700,
                  lineHeight: 0.98,
                  color: NBE_COLORS.ink,
                  marginTop: 6,
                }}
              >
                80–85%
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: NBE_COLORS.muted, marginTop: 6 }}>
                Sunk aircraft &amp; crew
              </div>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/airplane_card_cutout.png"
            tag="COMPETITION SETS THE PRICE"
            caption="Without a low-cost rival at the fortress hub, nonstop travelers pay the +41% spread."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="DOT · GAO-01-518T"
            text="24.7M Dominated-Hub Pax Paid +41% More"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 4: loop_turn (1254..1447) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep30/broll/broll_04_jet_apron.mp4"
          headline="NOT A GLITCH"
          markerSub="Monopoly leverage beats fuel math."
          headlineTop={428}
          durationFrames={S4[0].durationFrames}
          brightness={1.06}
        >
          <SafeEvidenceStrip badge="MONOPOLY LEVERAGE > FUEL MATH" sourceRight="U.S. DOT BTS · CBS 2023" />
          <BrollStickerPopupNBE
            stickerSrc="media/ep30/cutouts/boarding_pass_cutout.png"
            label="O&D PRICING"
            sublabel="Competition sets fares!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={85}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-46}
            surface="crimson"
            eyebrow="THE HUB PARADOX · LOOP"
            title="FLYERS ASK..."
            sub="Monopoly leverage beats fuel math — every single day!"
            sourceRight="U.S. DOT BTS · CBS 2023"
            rows={[
              { label: "Charlotte Hub Share (AA)", value: "~89% CLT" },
              { label: "Dominated Hub Premium", value: "+41% AVG", accent: true },
              { label: "Same Jet · Past to NYC", value: "$150 vs $400+", accent: true },
            ]}
            footer="WHY CHARGE OVER $400 TO LAND IN CHARLOTTE, YET $150 PAST IT?"
            bottomCallout={{
              label: "LOOP BACK",
              note: "City rivalry beats jet-fuel distance math",
              metric: "$400 → $150",
            }}
          />
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
