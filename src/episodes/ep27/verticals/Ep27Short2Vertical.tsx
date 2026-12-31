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
import { HarborCommonsDiorama } from "../components/HarborCommonsDiorama";
import { buildVerticalBlooms, buildVerticalSfx, getEp27Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp27Vertical("short2");
const B1 = getVBeat(CLIP, "hook"); // 0..188 (188f)
const B2 = getVBeat(CLIP, "top_down_vs_bottom_up"); // 188..521 (333f)
const B3 = getVBeat(CLIP, "pocketknife_biology"); // 521..1186 (665f)
const B4 = getVBeat(CLIP, "loop_turn"); // 1186..1367 (181f)

const S1 = sliceVSubShots(B1, 64); // [63, 63, 62]
const S2 = sliceVSubShots(B2, 84); // [84, 83, 83, 83]
const S3 = sliceVSubShots(B3, 84); // [84, 83, 83, 83, 83, 83, 83, 83]
const S4 = sliceVSubShots(B4, 91); // [91, 90]

/**
 * 8 unique daylight B-roll shots (exact ep27_tsx_plan short2 allocation, 0 duplicates, <= 2.80s per cut):
 * S1[0](63, broll_09_wooden_pier)
 * + S2[0](84, broll_14_us_capitol) + S2[2](83, broll_10_overfishing_net) + S2[3](83, broll_11_coastal_bay)
 * + S3[0](84, broll_13_seafood_ice) + S3[3](83, broll_15_legislature_hall) + S3[5](83, broll_12_wooden_skiff) + S3[7](83, broll_16_coastal_headland)
 * = 646f (47.3% of 1367f).
 */
export const brollDurationFrames = 646;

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

export const Ep27Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 24 },
    { frame: B1.startFrame + S1[2].startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[4].startFrame + 14, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[6].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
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
          { startFrame: 506, endFrame: 521, fadeFrames: 4 },
          { startFrame: 1171, endFrame: 1185, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..188) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep27/broll/broll_09_wooden_pier.mp4"
          kicker="NEW ENGLAND FISHERIES · NOAA"
          headline="POCKETKNIFE LAW"
          markerSub="Outlasted federal quotas while cod crashed."
          durationFrames={S1[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep27/lobster_cutout.png"
            label="V-NOTCH CODE"
            sublabel="Cod fell -98.5%!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={4}
            durationFrames={54}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="NOAA & MAINE DMR AUDIT"
          title="COD: -98.5%"
          sub="A pocketknife tail notch beat top-down federal rules by decades!"
          sourceRight="NOAA · MAINE DMR"
          rows={[
            { label: "U.S. Cod Catch (1990–24)", value: "-98.5% LBS", accent: true },
            { label: "Maine Lobster 2021 Peak", value: "$743M DOCK", accent: true },
            { label: "Conservation Tool", value: '1/4" V-NOTCH' },
          ]}
          footer="1990 TIE ($61M EACH) → COMPLETE DIVERGENCE"
          bottomCallout={{
            label: "ATLANTIC COD",
            note: "95.9M lbs → 1.4M lbs (2024)",
            metric: "-98.5%",
          }}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="BOTTOM-UP BIOLOGY · 1948 STATUTE" sourceRight="ME TITLE 12 §6436" />
          <CutoutStage
            mode="z-depth-sandwich"
            cutoutSrc="media/ep27/lobster_cutout.png"
            backgroundWord="NOTCH"
            backgroundWordColor={NBE_COLORS.red}
            x={SAFE_9X16.left}
            y={356}
            width={SAFE_9X16.width}
            height={470}
            cutoutWidth={268}
            rotationDeg={-5}
            startFrame={-24}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 852,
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
              THE POCKETKNIFE BREEDER SHIELD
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
                Right Tail Flipper Mark
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
                1/4&quot; V-NOTCH
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                Large Breeder Egg Yield
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                ~100K (16×)
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/ep27/lobster_trap_cutout.png"
            tag="PROTECTED ACROSS MOLTS"
            caption="Clip one tiny V-notch in an egg-bearing hen's tail and no boat can legally sell her."
            left={SAFE_9X16.left + 8}
            bottom={704}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="ME TITLE 12 §6436"
            text="1948 V-Notch Law · Voluntary Habit Codified"
            left={SAFE_9X16.left + 8}
            bottom={642}
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 2: top_down_vs_bottom_up (188..521) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep27/broll/broll_14_us_capitol.mp4"
          kicker="1990 NATURAL EXPERIMENT"
          headline="TIED AT $61M"
          markerSub="Cod & Maine lobster started dead even."
          durationFrames={S2[0].durationFrames}
          brightness={1.08}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="1990 DOCKSIDE BASELINE"
          title="1990 TIE: $61M"
          sub="Same $61M starting line in 1990 — completely opposite rules!"
          sourceRight="NOAA · MAINE DMR"
          rows={[
            { label: "U.S. Atlantic Cod (1990)", value: "$61.3M" },
            { label: "Maine Lobster (1990)", value: "$61.6M", accent: true },
            { label: "Cod Management Model", value: "FEDERAL QUOTA", accent: true },
          ]}
          footer="WASHINGTON PATROL BOATS vs. MAINE HARBOR GANGS"
          bottomCallout={{
            label: "1990 STARTING GAP",
            note: "$61.3M cod vs. $61.6M lobster",
            metric: "DEAD EVEN",
          }}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep27/broll/broll_10_overfishing_net.mp4"
          kicker="TOP-DOWN FEDERAL QUOTAS"
          headline="PATROL BOATS"
          markerSub="Washington policed cod from afar."
          durationFrames={S2[2].durationFrames}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="1990 DOCKSIDE TIE"
            unitLabel="NOAA / DMR"
            bars={[
              { label: "U.S. Atlantic Cod", value: 61.3, displayValue: "$61.3M" },
              { label: "Maine Lobster", value: 61.6, displayValue: "$61.6M", isRed: true },
            ]}
            position="bottom-left"
            tone="paper"
            vertical
            startFrame={6}
            durationFrames={70}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep27/broll/broll_11_coastal_bay.mp4"
          kicker="BOTTOM-UP HARBOR COMMONS"
          headline="OWN COVES"
          markerSub="Maine harbor crews guarded local waters."
          durationFrames={S2[3].durationFrames}
          brightness={1.08}
        />
      </Sequence>

      {/* Beat 3: pocketknife_biology (521..1186) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep27/broll/broll_13_seafood_ice.mp4"
          kicker="1933 DOUBLE-GAUGE WINDOW"
          headline="KEEP BREEDERS"
          markerSub="Toss back juveniles & giant hens first."
          durationFrames={S3[0].durationFrames}
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep27/lobster_cutout.png"
            label="3¼–5 INCH RULE"
            sublabel="100K eggs saved!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={72}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="cream"
          eyebrow="BIOLOGICAL RULEBOOK · 1933 & 1948"
          title="16× EGGS SAVED"
          sub="Big breeders lay ~100,000 eggs — a tail notch protects them for years!"
          sourceRight="ME TITLE 12 §6431/36"
          rows={[
            { label: "Small Adult Female", value: "~6,000 EGGS" },
            { label: 'Giant Breeder (>5")', value: "~100,000 (16×)", accent: true },
            { label: "V-Notched Hen Sale", value: "ILLEGAL (1948)", accent: true },
          ]}
          footer="CLASS D CRIME TO SELL ANY V-NOTCHED HEN"
          bottomCallout={{
            label: "BREEDER MULTIPLIER",
            note: "1933 double-gauge + 1948 V-notch",
            metric: "16× EGGS",
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="1990 TIE → OPPOSITE FATES" sourceRight="NOAA · MAINE DMR" />
            <MarkerSplitBar
              title="1990 *TIE* → DIVERGENCE"
              subtitle="1990 dockside split ($61.3M vs. $61.6M) before opposite trajectories"
              segments={[
                { label: "U.S. Cod (1990)", value: 61.3, displayValue: "$61.3M" },
                { label: "ME Lobster (1990)", value: 61.6, displayValue: "$61.6M", isRed: true },
              ]}
              surface="ink"
              x={SAFE_9X16.left + 6}
              y={364}
              width={SAFE_9X16.width - 12}
              height={328}
              startFrame={-24}
              seed={272}
            />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 726,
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
                  borderTop: "7px solid rgba(250,250,247,0.68)",
                  padding: "24px 20px",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    color: "rgba(250,250,247,0.74)",
                  }}
                >
                  FEDERAL QUOTAS · COD
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 66,
                    fontWeight: 700,
                    lineHeight: 0.96,
                    color: "#FFFFFF",
                    marginTop: 12,
                  }}
                >
                  -98.5%
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.body,
                    fontSize: 17,
                    fontWeight: 600,
                    color: "rgba(250,250,247,0.88)",
                    marginTop: 12,
                    lineHeight: 1.25,
                  }}
                >
                  95.9M lbs (1990) → 1.4M lbs ($2.8M) in 2024
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 12,
                    fontWeight: 700,
                    color: "rgba(250,250,247,0.62)",
                    marginTop: 12,
                    paddingTop: 10,
                    borderTop: "1.5px dashed rgba(250,250,247,0.22)",
                  }}
                >
                  GOM SSB HIT 3%–4% OF TARGET
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#231417",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `7px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "24px 20px",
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
                  V-NOTCH CODE · LOBSTER
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 66,
                    fontWeight: 700,
                    lineHeight: 0.96,
                    color: NBE_SURFACES.ink.accentText,
                    marginTop: 12,
                  }}
                >
                  $743M
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.body,
                    fontSize: 17,
                    fontWeight: 600,
                    color: "#FFFFFF",
                    marginTop: 12,
                    lineHeight: 1.25,
                  }}
                >
                  2021 Maine dockside peak ($536M in 2024)
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 12,
                    fontWeight: 700,
                    color: NBE_SURFACES.ink.accentText,
                    marginTop: 12,
                    paddingTop: 10,
                    borderTop: "1.5px dashed rgba(255,98,91,0.32)",
                  }}
                >
                  4.7× VOLUME GROWTH (1990–2016)
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep27/lobster_cutout.png"
              tag="SAME $61M START · OPPOSITE END"
              caption="Federally managed cod collapsed 98.5% while Maine's V-notch rules helped lobster peak at $743M."
              left={SAFE_9X16.left + 8}
              bottom={704}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="NOAA & ME DMR"
              text="Cod -98.5% Collapse vs. Lobster $743M Peak"
              left={SAFE_9X16.left + 8}
              bottom={642}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep27/broll/broll_15_legislature_hall.mp4"
          kicker="ME TITLE 12 §6436 · 1948 LAW"
          headline="HABIT → LAW"
          markerSub="Voluntary V-notch became binding state law."
          durationFrames={S3[3].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: "#F3F1EA" }}>
          <HarborCommonsDiorama
            width={1080}
            height={1920}
            mode="open_vs_defended"
            startFrame={-36}
            sweepDurationFrames={150}
            zoomScale={0.73}
            showCallouts={false}
            showLedgerGrid={false}
            editorialLayer={{
              showLedgerGrid: true,
              notes: [
                {
                  badge: "DEFENDED COVES",
                  text: "V-notch + caps\n→ $743M peak",
                  x: SAFE_9X16.left + 28,
                  y: 406,
                  arrowStartX: 278,
                  arrowStartY: 534,
                  targetX: 405,
                  targetY: 805,
                  curveOffset: 28,
                  startFrame: 10,
                  fontSize: 35,
                  maxWidth: 330,
                  seed: 271,
                },
                {
                  badge: "OPEN FRINGE",
                  text: "Top-down quotas\n→ -98.5% cod",
                  x: SAFE_9X16.left + 440,
                  y: 420,
                  arrowStartX: 705,
                  arrowStartY: 548,
                  targetX: 778,
                  targetY: 966,
                  curveOffset: -110,
                  startFrame: 22,
                  fontSize: 35,
                  maxWidth: 350,
                  seed: 272,
                },
              ],
              stamp: {
                topLabel: "OSTROM COMMONS MODEL",
                text: "BOTTOM-UP",
                subLabel: "DEFENDED COVES BEAT QUOTAS",
                x: SAFE_9X16.left + 28,
                y: 1110,
                width: 410,
                rotationDeg: -2.2,
                startFrame: 28,
              },
            }}
          />
          <SafeEvidenceStrip badge="3D COMMONS MODEL · DEFENDED vs. OPEN" sourceRight="OSTROM · ME DMR" />
          <SourceBadge
            tag="ME DMR & NOAA"
            text="Bottom-Up Coves → $743M Peak vs. -98.5% Cod"
            left={SAFE_9X16.left + 8}
            bottom={642}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep27/broll/broll_12_wooden_skiff.mp4"
          kicker="ATLANTIC COD · 1990 → 2024"
          headline="95.9M → 1.4M"
          markerSub="GoM cod spawning stock fell to 3%–4%."
          durationFrames={S3[5].durationFrames}
          brightness={1.08}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="DOCKSIDE OUTCOME · PEAK vs. CRASH" sourceRight="NOAA · ME DMR" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 366 }}>
              <EditorialBarChart
                title="OPPOSITE *DOCKS*"
                subtitle="1990 dockside tie vs. 2021 lobster peak & 2024 cod"
                rows={[
                  { label: "ME Lobster (2021 Peak)", value: 743, displayValue: "$743M", isRed: true, note: "all-time dock peak" },
                  { label: "ME Lobster (1990 Tie)", value: 61.6, displayValue: "$61.6M", note: "28.1M lbs" },
                  { label: "U.S. Cod (1990 Tie)", value: 61.3, displayValue: "$61.3M", note: "95.9M lbs" },
                  { label: "U.S. Cod (2024 Crash)", value: 2.8, displayValue: "$2.8M", note: "-98.5% lbs" },
                ]}
                surface="cream"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={620}
                startFrame={-18}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={273}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep27/lobster_buoy_cutout.png"
              tag="4.7× VOLUME SURGE (1990–2016)"
              caption="Maine's dockside lobster catch peaked at $743M in 2021 ($536M in 2024) as cod fell to $2.8M."
              left={SAFE_9X16.left + 8}
              bottom={704}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="ME DMR · NOAA"
              text="2021 Peak $742.99M vs. 2024 U.S. Cod $2.8M"
              left={SAFE_9X16.left + 8}
              bottom={642}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep27/broll/broll_16_coastal_headland.mp4"
          kicker="MAINE DMR REVISED LANDINGS"
          headline="$743M PEAK"
          markerSub="2021 dockside peak ($536M in 2024)."
          durationFrames={S3[7].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep27/lobster_buoy_cutout.png"
            label="2021 PEAK"
            sublabel="$743M at Maine docks!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={70}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 4: loop_turn (1186..1367) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="2009 ECONOMICS NOBEL PRIZE"
          title="OSTROM COMMONS"
          sub="Local crews beat distant regulators when rules match real biology!"
          sourceRight="NOBEL PRIZE (2009)"
          rows={[
            { label: "2009 Economics Nobel", value: "ELINOR OSTROM", accent: true },
            { label: "Maine Lobster 2021 Peak", value: "$743M DOCK", accent: true },
            { label: "Federal Cod Collapse", value: "-98.5% VOLUME" },
          ]}
          footer="NOBEL LECTURE CITED MAINE LOBSTER SELF-GOVERNANCE"
          bottomCallout={{
            label: "NOBEL VERDICT",
            note: "8 Design Principles · Ostrom (1990)",
            metric: "2009 NOBEL",
          }}
        >
          <Img
            src={staticFile("media/ep27/lobster_trap_cutout.png")}
            style={{
              position: "absolute",
              right: SAFE_9X16.right + 18,
              top: 344,
              width: 118,
              height: "auto",
              transform: "rotate(-6deg)",
              filter: "drop-shadow(0 12px 20px rgba(0,0,0,0.45))",
              pointerEvents: "none",
              zIndex: 30,
            }}
          />
        </VerticalForensicSlab>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="crimson" vertical>
          <SafeEvidenceStrip badge="2009 NOBEL · OSTROM COMMONS" sourceRight="NOBEL · ME DMR" />
          <CutoutStage
            mode="z-depth-sandwich"
            cutoutSrc="media/ep27/lobster_trap_cutout.png"
            backgroundWord="COD"
            x={SAFE_9X16.left}
            y={356}
            width={SAFE_9X16.width}
            height={470}
            cutoutWidth={256}
            rotationDeg={4}
            startFrame={-24}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 852,
              width: SAFE_9X16.width - 16,
              backgroundColor: NBE_COLORS.ink,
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
              2009 NOBEL · OSTROM COMMONS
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
                Local Rules vs. Federal Quotas
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
                $743M vs. -98.5%
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                Local Crews Beat Regulators
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                EVEN THOUGH...
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/ep27/lobster_cutout.png"
            tag="EVEN THOUGH..."
            caption="A pocketknife tail notch outlasted federal rules while Atlantic cod crashed 98.5%."
            left={SAFE_9X16.left + 8}
            bottom={704}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="OSTROM 2009 NOBEL"
            text="Maine Lobster V-Notch vs. Federal Cod Collapse"
            left={SAFE_9X16.left + 8}
            bottom={642}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
