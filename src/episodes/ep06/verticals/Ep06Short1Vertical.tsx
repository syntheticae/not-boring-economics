import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
  VerticalStatCard,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { antiFreezeMotion } from "../components/ep06Ui";
import { buildVerticalSfx, getEp06Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp06Vertical("short1");
const B = (role: string) => getVBeat(CLIP, role);

const bHook = B("hook_sears"); // 0..132 (132f)
const bMath = B("catalog_math"); // 132..619 (487f)
const bTwist = B("rebate_twist"); // 619..913 (294f)
const bClose = B("close_note"); // 913..1009 (96f)

// Exact sub-cut durations: EVERY cut <= 88f (2.93s), alternating high-contrast surfaces
const hsA = 68; // B-roll broll_01_tv_livingroom.mp4
const hsB = bHook.durationFrames - hsA; // 64f — Ink Sears 1980 catalog reveal

const cmA = 80; // Paper vintage_tv_cutout.png + "NO REMOTE" tag
const cmB = 82; // Crimson $469.95 sticker price slam
const cmC = 86; // B-roll broll_04_vintage_clippers.mp4
const cmD = 88; // Paper VerticalStatCard ($1,917 real)
const cmE = 78; // Ink Deluxe wood-cabinet console ($3,874)
const cmF = bMath.durationFrames - cmA - cmB - cmC - cmD - cmE; // 73f — Paper MarkerChart

const rtA = 80; // B-roll broll_08_factory_line.mp4
const rtB = 82; // Paper vintage vs flatscreen vs $45 haircut comparison
const rtC = 64; // B-roll broll_02_barber_cut.mp4 (starts at 25 -> 89 <= 210!)
const rtD = bTwist.durationFrames - rtA - rtB - rtC; // 68f — Ink "Factories scaled. Scissors didn't."

const cnA = 42; // B-roll broll_05_salon_styling.mp4
const cnB = bClose.durationFrames - cnA; // 54f — Crimson follow CTA

// Exact summed B-roll frames: hsA (68) + cmC (86) + rtA (80) + rtC (64) + cnA (42) = 340 (33.7%)
export const brollDurationFrames = 340;

const SearsCatalogInkCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 190, mass: 0.8 } });

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: antiFreezeMotion(frame, 13) }}>
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 340,
            width: SAFE_9X16.width,
            paddingLeft: 26,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              display: "inline-block",
              backgroundColor: NBE_COLORS.red,
              color: "#FFFFFF",
              fontFamily: NBE_FONTS.mono,
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: 2.0,
              padding: "7px 16px",
            }}
          >
            1980 SEARS CATALOG · ARCHIVE
          </div>
          <div
            style={{
              marginTop: 20,
              fontFamily: NBE_FONTS.serif,
              fontSize: 66,
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 0.98,
              transform: `scale(${(0.95 + enter * 0.05).toFixed(4)})`,
              transformOrigin: "left center",
            }}
          >
            Brace Yourself.
          </div>
        </div>

        <PhotoCutout
          src="media/ep06/vintage_tv_cutout.png"
          x={220}
          y={605}
          width={520}
          rotationDeg={-3}
          stickerBorderPx={8}
          startFrame={2}
        />

        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 1090,
            width: SAFE_9X16.width,
            paddingLeft: 26,
            boxSizing: "border-box",
            fontFamily: NBE_FONTS.hand,
            fontSize: 56,
            fontWeight: 700,
            color: "#FFFFFF",
            transform: "rotate(-1.5deg)",
            transformOrigin: "left center",
          }}
        >
          no remote. huge sticker price.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const BaseModelPaperCard: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <GraphPaperDesk drift>
      <div style={{ position: "absolute", inset: 0, transform: antiFreezeMotion(frame, 19) }}>
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 330,
            width: SAFE_9X16.width,
            paddingLeft: 26,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 2.0,
              color: NBE_COLORS.red,
            }}
          >
            ENTRY-LEVEL COLOR MODEL · 1980
          </div>
          <div
            style={{
              marginTop: 12,
              fontFamily: NBE_FONTS.serif,
              fontSize: 58,
              fontWeight: 800,
              color: NBE_COLORS.ink,
              lineHeight: 1.0,
            }}
          >
            25&quot; Color TV
          </div>
          <div
            style={{
              marginTop: 22,
              display: "inline-block",
              fontFamily: NBE_FONTS.mono,
              fontSize: 28,
              fontWeight: 700,
              color: NBE_COLORS.red,
              border: `3px solid ${NBE_COLORS.red}`,
              backgroundColor: NBE_COLORS.receipt,
              padding: "10px 20px",
            }}
          >
            <RedPenWrap
              mode="x-strike"
              startFrame={14}
              durationFrames={12}
              color={NBE_COLORS.red}
              strokeWidth={5}
              padX={8}
              padY={4}
            >
              REMOTE CONTROL
            </RedPenWrap>
          </div>
        </div>

        <PhotoCutout
          src="media/ep06/vintage_tv_cutout.png"
          x={220}
          y={665}
          width={510}
          rotationDeg={2.5}
          stickerBorderPx={8}
          startFrame={2}
        />

        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 1125,
            width: SAFE_9X16.width,
            paddingLeft: 26,
            boxSizing: "border-box",
            fontFamily: NBE_FONTS.hand,
            fontSize: 52,
            fontWeight: 700,
            color: NBE_COLORS.red,
            transform: "rotate(-1.4deg)",
            transformOrigin: "left center",
          }}
        >
          you walked up to change channels.
        </div>
      </div>
    </GraphPaperDesk>
  );
};

const StickerPriceCrimsonCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 13, stiffness: 220, mass: 0.72 } });

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: antiFreezeMotion(frame, 29) }}>
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 375,
            width: SAFE_9X16.width,
            paddingLeft: 26,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 19,
              fontWeight: 700,
              letterSpacing: 2.2,
              color: "rgba(255,255,255,0.92)",
            }}
          >
            1980 SEARS CATALOG STICKER
          </div>
          <div
            style={{
              marginTop: 12,
              fontFamily: NBE_FONTS.condensed,
              fontSize: 44,
              fontWeight: 700,
              color: "#FFFFFF",
              letterSpacing: 1.0,
              textTransform: "uppercase",
            }}
          >
            Cheapest 25&quot; Color Set
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 575,
            width: SAFE_9X16.width,
            backgroundColor: NBE_COLORS.receipt,
            border: `5px solid ${NBE_COLORS.ink}`,
            boxShadow: "12px 12px 0px #111111",
            padding: "52px 30px",
            boxSizing: "border-box",
            textAlign: "center",
            transform: `scale(${(0.92 + pop * 0.08).toFixed(4)})`,
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.serif,
              fontSize: 118,
              fontWeight: 800,
              letterSpacing: -3,
              lineHeight: 0.94,
              color: NBE_COLORS.ink,
            }}
          >
            <RedPenWrap
              mode="circle"
              startFrame={8}
              durationFrames={14}
              color={NBE_COLORS.red}
              strokeWidth={6}
              padX={20}
              padY={10}
            >
              $469.95
            </RedPenWrap>
          </div>
          <div
            style={{
              marginTop: 28,
              fontFamily: NBE_FONTS.mono,
              fontSize: 22,
              fontWeight: 700,
              color: NBE_COLORS.red,
              letterSpacing: 1.2,
            }}
          >
            IN 1980 NOMINAL DOLLARS
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 1020,
            width: SAFE_9X16.width,
            paddingLeft: 26,
            boxSizing: "border-box",
            fontFamily: NBE_FONTS.hand,
            fontSize: 56,
            fontWeight: 700,
            color: "#FFFFFF",
            transform: "rotate(-1.5deg)",
            transformOrigin: "left center",
          }}
        >
          wait till you adjust for inflation.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const DeluxeConsoleInkCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 205, mass: 0.78 } });

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: antiFreezeMotion(frame, 41) }}>
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 345,
            width: SAFE_9X16.width,
            paddingLeft: 26,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              display: "inline-block",
              backgroundColor: NBE_COLORS.red,
              color: "#FFFFFF",
              fontFamily: NBE_FONTS.mono,
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: 2.0,
              padding: "7px 16px",
            }}
          >
            DELUXE WOOD-CABINET CONSOLE
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: NBE_FONTS.serif,
              fontSize: 112,
              fontWeight: 800,
              letterSpacing: -3,
              lineHeight: 0.96,
              color: "#FFFFFF",
              transform: `scale(${(0.93 + pop * 0.07).toFixed(4)})`,
              transformOrigin: "left center",
            }}
          >
            <RedPenWrap
              mode="underline"
              startFrame={10}
              durationFrames={13}
              color={NBE_COLORS.red}
              strokeWidth={7}
              padX={6}
              padY={4}
            >
              $3,874
            </RedPenWrap>
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: NBE_FONTS.mono,
              fontSize: 21,
              fontWeight: 700,
              color: "#C6C6C1",
              letterSpacing: 1.0,
            }}
          >
            IN TODAY&apos;S CPI-ADJUSTED DOLLARS
          </div>
        </div>

        <PhotoCutout
          src="media/ep06/vintage_tv_cutout.png"
          x={250}
          y={715}
          width={450}
          rotationDeg={-3.5}
          stickerBorderPx={7}
          startFrame={4}
        />

        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 1125,
            width: SAFE_9X16.width,
            paddingLeft: 26,
            boxSizing: "border-box",
            fontFamily: NBE_FONTS.hand,
            fontSize: 52,
            fontWeight: 700,
            color: "#FFFFFF",
            transform: "rotate(-1.5deg)",
            transformOrigin: "left center",
          }}
        >
          nearly four grand for living-room TV.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SearsComparisonChartCard: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <GraphPaperDesk drift>
      <div style={{ position: "absolute", inset: 0, transform: antiFreezeMotion(frame, 47) }}>
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 325,
            width: SAFE_9X16.width,
            paddingLeft: 26,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              display: "inline-block",
              backgroundColor: NBE_COLORS.ink,
              color: "#FFFFFF",
              fontFamily: NBE_FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: 1.8,
              padding: "6px 14px",
            }}
          >
            BLS CPI-ADJUSTED REAL DOLLARS
          </div>
        </div>

        <MarkerChart
          title="Same Living Room Screen"
          subtitle="1980 Sears Catalog vs 2026 Retail"
          x={SAFE_9X16.left}
          y={410}
          width={SAFE_9X16.width}
          height={640}
          startFrame={2}
          seed={61}
          data={[
            { label: "1980 Deluxe", value: 3874, displayValue: "$3,874", isRed: false },
            { label: "1980 Basic", value: 1917, displayValue: "$1,917", isRed: false },
            { label: 'Today 43"', value: 199, displayValue: "<$200", isRed: true },
          ]}
        />

        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 1110,
            width: SAFE_9X16.width,
            paddingLeft: 26,
            boxSizing: "border-box",
            fontFamily: NBE_FONTS.hand,
            fontSize: 52,
            fontWeight: 700,
            color: NBE_COLORS.red,
            transform: "rotate(-1.5deg)",
            transformOrigin: "left center",
          }}
        >
          bigger screen. 19× cheaper.
        </div>
      </div>
    </GraphPaperDesk>
  );
};

const CutoutComparePaperCard: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <GraphPaperDesk drift>
      <div style={{ position: "absolute", inset: 0, transform: antiFreezeMotion(frame, 53) }}>
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 320,
            width: SAFE_9X16.width,
            paddingLeft: 26,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              display: "inline-block",
              backgroundColor: NBE_COLORS.red,
              color: "#FFFFFF",
              fontFamily: NBE_FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: 1.8,
              padding: "6px 14px",
            }}
          >
            1980 vs 2026 RECEIPT CHECK
          </div>
          <div
            style={{
              marginTop: 12,
              fontFamily: NBE_FONTS.serif,
              fontSize: 48,
              fontWeight: 800,
              color: NBE_COLORS.ink,
              lineHeight: 1.0,
            }}
          >
            TVs Collapsed. Cuts Climbed.
          </div>
        </div>

        {/* Left: 1980 Sears Vintage TV */}
        <PhotoCutout
          src="media/ep06/vintage_tv_cutout.png"
          x={86}
          y={505}
          width={330}
          rotationDeg={-3}
          stickerBorderPx={6}
          startFrame={0}
        />
        <div
          style={{
            position: "absolute",
            left: 88,
            top: 785,
            width: 365,
            backgroundColor: NBE_COLORS.receipt,
            border: `3px solid ${NBE_COLORS.ink}`,
            padding: "12px 16px",
            boxSizing: "border-box",
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, color: NBE_COLORS.muted }}>
            1980 SEARS: $469.95
          </div>
          <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 32, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
            → $1,917 real
          </div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: NBE_COLORS.red, marginTop: 4 }}>
            Deluxe: $3,874
          </div>
        </div>

        {/* Right: Modern Flatscreen TV */}
        <PhotoCutout
          src="media/ep06/flatscreen_tv_cutout.png"
          x={504}
          y={480}
          width={345}
          rotationDeg={3}
          stickerBorderPx={6}
          startFrame={5}
        />
        <div
          style={{
            position: "absolute",
            left: 492,
            top: 785,
            width: 382,
            backgroundColor: NBE_COLORS.ink,
            border: `3px solid ${NBE_COLORS.ink}`,
            padding: "12px 16px",
            boxSizing: "border-box",
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, color: "#C6C6C1" }}>
            TODAY: 43&quot; &lt;$200
          </div>
          <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 32, fontWeight: 800, color: "#FFFFFF", marginTop: 4 }}>
            vs $45 Haircut
          </div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: NBE_COLORS.red, marginTop: 4 }}>
            30 human minutes
          </div>
        </div>

        {/* Bottom Accent Callout Bar */}
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 995,
            width: SAFE_9X16.width,
            backgroundColor: NBE_COLORS.red,
            border: `4px solid ${NBE_COLORS.ink}`,
            boxShadow: "8px 8px 0px #111111",
            padding: "20px 26px",
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 1.5, color: "rgba(255,255,255,0.9)" }}>
              ONE 1980 DELUXE TV
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 42, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.05, marginTop: 4 }}>
              ≈ 86 Modern Haircuts
            </div>
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 22,
              fontWeight: 700,
              color: NBE_COLORS.ink,
              backgroundColor: NBE_COLORS.receipt,
              padding: "8px 14px",
              border: `2.5px solid ${NBE_COLORS.ink}`,
            }}
          >
            $3,874
          </div>
        </div>
      </div>
    </GraphPaperDesk>
  );
};

const ScissorsCantScaleInkCard: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: antiFreezeMotion(frame, 67) }}>
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 375,
            width: SAFE_9X16.width,
            paddingLeft: 26,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 2.0,
              color: NBE_COLORS.red,
            }}
          >
            THE PRODUCTIVITY GAP
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: NBE_FONTS.serif,
              fontSize: 64,
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 0.98,
            }}
          >
            Factories scaled screens.
          </div>
          <div
            style={{
              marginTop: 22,
              fontFamily: NBE_FONTS.serif,
              fontSize: 60,
              fontWeight: 800,
              color: NBE_COLORS.red,
              lineHeight: 1.0,
            }}
          >
            Steel scissors{" "}
            <RedPenWrap
              mode="x-strike"
              startFrame={10}
              durationFrames={12}
              color="#FFFFFF"
              strokeWidth={5}
              padX={8}
              padY={4}
            >
              scaled.
            </RedPenWrap>
          </div>
        </div>

        <PhotoCutout
          src="media/ep06/barber_shears_cutout.png"
          x={595}
          y={745}
          width={240}
          rotationDeg={8}
          stickerBorderPx={7}
          startFrame={2}
        />

        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 1090,
            width: 480,
            paddingLeft: 26,
            boxSizing: "border-box",
            fontFamily: NBE_FONTS.hand,
            fontSize: 54,
            fontWeight: 700,
            color: "#FFFFFF",
            lineHeight: 0.95,
            transform: "rotate(-1.8deg)",
            transformOrigin: "left center",
          }}
        >
          still 30 human minutes.
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Ep06Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    {
      frame: bHook.startFrame + hsA,
      src: NBE_TRANSITION_SFX.shutterSnap,
      volume: 0.34,
      durationFrames: 20,
    },
    {
      frame: bMath.startFrame + cmA,
      src: "audio/sfx/sfx_punch_hit.wav",
      volume: 0.4,
      durationFrames: 24,
    },
    {
      frame: bMath.startFrame + cmA + cmB + cmC,
      src: NBE_TRANSITION_SFX.deskSlide,
      volume: 0.28,
      durationFrames: 22,
    },
    {
      frame: bMath.startFrame + cmA + cmB + cmC + cmD,
      src: "audio/sfx/sfx_card_slap.wav",
      volume: 0.38,
      durationFrames: 22,
    },
    {
      frame: bMath.startFrame + cmA + cmB + cmC + cmD + cmE,
      src: NBE_TRANSITION_SFX.redMarker,
      volume: 0.3,
      durationFrames: 22,
    },
    {
      frame: bTwist.startFrame + rtA,
      src: NBE_TRANSITION_SFX.paperTear,
      volume: 0.34,
      durationFrames: 22,
    },
    {
      frame: bTwist.startFrame + rtA + rtB + rtC,
      src: "audio/sfx/sfx_card_slap.wav",
      volume: 0.4,
      durationFrames: 22,
    },
    {
      frame: bClose.startFrame + cnA,
      src: "audio/sfx/sfx_cha_ching.wav",
      volume: 0.34,
      durationFrames: 34,
    },
  ]);

  const silenceDips = [
    {
      startFrame: Math.max(0, bMath.startFrame + cmA - 15),
      endFrame: bMath.startFrame + cmA,
      fadeFrames: 4,
    },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        totalFrames={CLIP.durationFrames}
        sfxCues={sfxCues}
        silenceDips={silenceDips}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.22}
      />

      {/* Beat 1: hook_sears — B-roll tv (68f) -> Ink catalog reveal (64f) */}
      <Sequence from={bHook.startFrame} durationInFrames={hsA}>
        <VerticalFullBleedBroll
          src="media/ep06/broll/broll_01_tv_livingroom.mp4"
          kicker="1980 SEARS CATALOG"
          headline="TVs WEREN'T CHEAP"
          markerSub="open the 1980 price page"
          startFrom={25}
          durationFrames={hsA}
          brightness={1.12}
          contrast={1.1}
          headlineTop={445}
        />
      </Sequence>
      <Sequence from={bHook.startFrame + hsA} durationInFrames={hsB}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={8}>
          <SearsCatalogInkCard />
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 2: catalog_math — Paper (80f) -> Crimson (82f) -> B-roll (86f) -> Paper stat (88f) -> Ink deluxe (78f) -> Paper chart (73f) */}
      <Sequence from={bMath.startFrame} durationInFrames={cmA}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={9}>
          <BaseModelPaperCard />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={bMath.startFrame + cmA} durationInFrames={cmB}>
        <BeatTransitionWrap kind="paperTear" durationFrames={8}>
          <StickerPriceCrimsonCard />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={bMath.startFrame + cmA + cmB} durationInFrames={cmC}>
        <VerticalFullBleedBroll
          src="media/ep06/broll/broll_04_vintage_clippers.mp4"
          kicker="BLS CPI-U ADJUSTMENT"
          headline="IN TODAY'S MONEY"
          markerSub="adjusting 1980 to 2026"
          startFrom={15}
          durationFrames={cmC}
          brightness={1.12}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bMath.startFrame + cmA + cmB + cmC} durationInFrames={cmD}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={9}>
          <VerticalStatCard
            kicker="1980 SEARS · $469.95 BASE MODEL"
            bigNumber="$1,917"
            unitLabel="In Today's CPI-Adjusted Dollars"
            subNote="25-inch color · zero remote control"
            tickerText="SEARS CATALOG 1980 · $469.95 NOMINAL · "
            circle
            top={465}
            durationFrames={cmD}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={bMath.startFrame + cmA + cmB + cmC + cmD} durationInFrames={cmE}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={8}>
          <DeluxeConsoleInkCard />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={bMath.startFrame + cmA + cmB + cmC + cmD + cmE} durationInFrames={cmF}>
        <BeatTransitionWrap kind="redMarker" durationFrames={9}>
          <SearsComparisonChartCard />
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 3: rebate_twist — B-roll factory (80f) -> Paper cutouts (82f) -> B-roll barber (64f) -> Ink twist (68f) */}
      <Sequence from={bTwist.startFrame} durationInFrames={rtA}>
        <VerticalFullBleedBroll
          src="media/ep06/broll/broll_08_factory_line.mp4"
          kicker="2026 RETAIL REALITY"
          headline={'43" SMART TV <$200'}
          markerSub="factories scaled screens"
          startFrom={35}
          durationFrames={rtA}
          brightness={1.1}
          contrast={1.1}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bTwist.startFrame + rtA} durationInFrames={rtB}>
        <BeatTransitionWrap kind="paperTear" durationFrames={9}>
          <CutoutComparePaperCard />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={bTwist.startFrame + rtA + rtB} durationInFrames={rtC}>
        <VerticalFullBleedBroll
          src="media/ep06/broll/broll_02_barber_cut.mp4"
          kicker="PERSONAL CARE RECEIPT"
          headline="$45 HAIRCUT"
          markerSub="still 30 human minutes"
          startFrom={25}
          durationFrames={rtC}
          brightness={1.14}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bTwist.startFrame + rtA + rtB + rtC} durationInFrames={rtD}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={8}>
          <ScissorsCantScaleInkCard />
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 4: close_note — B-roll salon (42f) -> Crimson CTA (54f) */}
      <Sequence from={bClose.startFrame} durationInFrames={cnA}>
        <VerticalFullBleedBroll
          src="media/ep06/broll/broll_05_salon_styling.mp4"
          kicker="EVERYDAY ECONOMICS"
          headline="CLEARLY EXPLAINED"
          markerSub="no jargon. real data."
          startFrom={20}
          durationFrames={cnA}
          brightness={1.12}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bClose.startFrame + cnA} durationInFrames={cnB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red, overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 350,
              width: SAFE_9X16.width,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <Img
              src={staticFile("media/brand/NBE_Logo_v5_SignalRed.png")}
              style={{
                width: 152,
                height: 152,
                borderRadius: "50%",
                border: `4.5px solid ${NBE_COLORS.ink}`,
                boxShadow: "0 18px 36px rgba(17,19,22,0.34)",
              }}
            />
            <div
              style={{
                marginTop: 28,
                fontFamily: NBE_FONTS.serif,
                fontSize: 54,
                fontWeight: 800,
                color: "#FFFFFF",
                lineHeight: 1.04,
                padding: "0 16px",
              }}
            >
              Follow for everyday economics
            </div>
            <div
              style={{
                marginTop: 26,
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                border: "3.5px solid #FFFFFF",
                padding: "14px 26px",
                fontFamily: NBE_FONTS.mono,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: 1.4,
                boxShadow: "6px 6px 0px #111111",
              }}
            >
              NBE · EP06 ARCHIVE
            </div>
          </div>
          <PhotoCutout
            src="media/ep06/flatscreen_tv_cutout.png"
            x={300}
            y={860}
            width={340}
            rotationDeg={-3}
            startFrame={0}
          />
        </AbsoluteFill>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · EP06 SHORT 1" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
