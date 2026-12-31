import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { BaumolSplitDiorama } from "../../../components/nbe/BaumolSplitDiorama";
import { antiFreezeMotion } from "../components/ep06Ui";
import { buildVerticalSfx, getEp06Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp06Vertical("short2");
const B = (role: string) => getVBeat(CLIP, role);

const bHook = B("hook_mozart"); // 0..187 (187f)
const bRule = B("quartet_rule"); // 187..544 (357f)
const bWage = B("wage_pull"); // 544..797 (253f)
const bAi = B("ai_kicker"); // 797..979 (182f)

// Exact sub-cut durations: EVERY cut <= 97f (3.23s), alternating high-contrast surfaces
const hmA = 96; // B-roll broll_06_violin_quartet.mp4 ("77 / 118 months")
const hmB = bHook.durationFrames - hmA; // 91f — Paper MarkerSplitBar (77 vs 41)

const qrA = 88; // Ink 1966 Princeton Baumol & Bowen
const qrB = 90; // B-roll broll_06_violin_quartet.mp4 (second segment)
const qrC = 92; // Crimson 4 musicians x 30 min equation
const qrD = bRule.durationFrames - qrA - qrB - qrC; // 87f — Paper "Can't play 2x faster"

const wpA = 78; // B-roll broll_07_factory_robot.mp4
const wpB = 97; // Paper 3D BaumolSplitDiorama (workforce_shift)
const wpC = bWage.durationFrames - wpA - wpB; // 78f — Ink shared labor market sectors

const akA = 66; // B-roll broll_03_barber_scissors.mp4 + ForensicStamp disclaimer
const akB = 62; // Crimson "Faster AI -> Pricier Human Minutes"
const akC = bAi.durationFrames - akA - akB; // 54f — Paper NBE close card

// Exact summed B-roll frames: hmA (96) + qrB (90) + wpA (78) + akA (66) = 330 (33.7%)
export const brollDurationFrames = 330;

const MonthsSplitBarPaperCard: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <GraphPaperDesk drift>
      <div style={{ position: "absolute", inset: 0, transform: antiFreezeMotion(frame, 17) }}>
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
              display: "inline-block",
              backgroundColor: NBE_COLORS.red,
              color: "#FFFFFF",
              fontFamily: NBE_FONTS.mono,
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: 1.8,
              padding: "6px 14px",
            }}
          >
            BLS CPI-U · LAST 118 MONTHS
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: NBE_FONTS.serif,
              fontSize: 92,
              fontWeight: 800,
              letterSpacing: -2.5,
              lineHeight: 0.94,
              color: NBE_COLORS.red,
            }}
          >
            <RedPenWrap
              mode="circle"
              startFrame={10}
              durationFrames={13}
              color={NBE_COLORS.red}
              strokeWidth={6}
              padX={18}
              padY={8}
            >
              77 / 118
            </RedPenWrap>
          </div>
        </div>

        <MarkerSplitBar
          title="Months Haircuts Beat Inflation"
          subtitle="77 months above CPI vs 41 months at or below"
          x={SAFE_9X16.left}
          y={605}
          width={SAFE_9X16.width}
          height={370}
          startFrame={2}
          seed={113}
          segments={[
            { label: "Beat CPI (65%)", value: 77, displayValue: "77 MO", isRed: true },
            { label: "At / Below (35%)", value: 41, displayValue: "41 MO", isRed: false },
          ]}
        />

        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 1085,
            width: SAFE_9X16.width,
            paddingLeft: 26,
            boxSizing: "border-box",
            fontFamily: NBE_FONTS.hand,
            fontSize: 54,
            fontWeight: 700,
            color: NBE_COLORS.ink,
            transform: "rotate(-1.5deg)",
            transformOrigin: "left center",
          }}
        >
          nearly 2 out of every 3 months.
        </div>
      </div>
    </GraphPaperDesk>
  );
};

const PrincetonPaperInkCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 195, mass: 0.8 } });

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: antiFreezeMotion(frame, 29) }}>
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 370,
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
            1966 · PRINCETON UNIVERSITY
          </div>
          <div
            style={{
              marginTop: 22,
              fontFamily: NBE_FONTS.serif,
              fontSize: 64,
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 0.98,
              transform: `scale(${(0.95 + enter * 0.05).toFixed(4)})`,
              transformOrigin: "left center",
            }}
          >
            Baumol &amp;{" "}
            <RedPenWrap
              mode="underline"
              startFrame={10}
              durationFrames={13}
              color={NBE_COLORS.red}
              strokeWidth={6}
              padX={4}
              padY={4}
            >
              Bowen
            </RedPenWrap>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 660,
            width: SAFE_9X16.width,
            backgroundColor: NBE_COLORS.receipt,
            border: `4px solid ${NBE_COLORS.red}`,
            boxShadow: "10px 10px 0px #D7261E",
            padding: "36px 34px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: 2.0,
              color: NBE_COLORS.muted,
            }}
          >
            PERFORMING ARTS: THE ECONOMIC DILEMMA
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: NBE_FONTS.serif,
              fontSize: 44,
              fontWeight: 700,
              color: NBE_COLORS.ink,
              lineHeight: 1.12,
            }}
          >
            Why live human work gets pricier even when technology improves.
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 1090,
            width: SAFE_9X16.width,
            paddingLeft: 26,
            boxSizing: "border-box",
            fontFamily: NBE_FONTS.hand,
            fontSize: 54,
            fontWeight: 700,
            color: "#FFFFFF",
            transform: "rotate(-1.5deg)",
            transformOrigin: "left center",
          }}
        >
          a brilliantly simple trap.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const QuartetEquationCrimsonCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 13, stiffness: 215, mass: 0.75 } });

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: antiFreezeMotion(frame, 37) }}>
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 355,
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
              color: "rgba(255,255,255,0.92)",
            }}
          >
            THE MOZART PARADOX
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: NBE_FONTS.serif,
              fontSize: 64,
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 0.98,
            }}
          >
            4 Musicians × 30 Min
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 590,
            width: SAFE_9X16.width,
            display: "flex",
            flexDirection: "column",
            gap: 24,
            transform: `scale(${(0.94 + pop * 0.06).toFixed(4)})`,
          }}
        >
          {[
            { year: "1787 PREMIERE", hrs: "2.0 LABOR HRS", bg: NBE_COLORS.receipt, fg: NBE_COLORS.ink },
            { year: "2026 CONCERT", hrs: "2.0 LABOR HRS", bg: NBE_COLORS.ink, fg: "#FFFFFF" },
          ].map((row) => (
            <div
              key={row.year}
              style={{
                backgroundColor: row.bg,
                border: `4px solid ${NBE_COLORS.ink}`,
                boxShadow: "10px 10px 0px #111111",
                padding: "32px 32px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 1.4,
                  color: row.fg === "#FFFFFF" ? "#C6C6C1" : NBE_COLORS.muted,
                }}
              >
                {row.year}
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 44,
                  fontWeight: 800,
                  color: row.fg,
                }}
              >
                {row.hrs}
              </span>
            </div>
          ))}
        </div>

        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 1035,
            width: SAFE_9X16.width,
            paddingLeft: 26,
            boxSizing: "border-box",
            fontFamily: NBE_FONTS.hand,
            fontSize: 58,
            fontWeight: 700,
            color: "#FFFFFF",
            transform: "rotate(-1.6deg)",
            transformOrigin: "left center",
          }}
        >
          zero productivity gain in 239 years.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CantAutomatePaperCard: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <GraphPaperDesk drift>
      <div style={{ position: "absolute", inset: 0, transform: antiFreezeMotion(frame, 43) }}>
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 390,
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
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: 2.0,
              padding: "7px 16px",
            }}
          >
            STAGNANT SECTOR RULE
          </div>
          <div
            style={{
              marginTop: 28,
              fontFamily: NBE_FONTS.serif,
              fontSize: 66,
              fontWeight: 800,
              color: NBE_COLORS.ink,
              lineHeight: 1.0,
            }}
          >
            You Can&apos;t Automate the Viola Player.
          </div>

          <div
            style={{
              marginTop: 48,
              backgroundColor: NBE_COLORS.receipt,
              border: `4px solid ${NBE_COLORS.ink}`,
              boxShadow: "10px 10px 0px rgba(17,17,17,0.14)",
              padding: "36px 32px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: 2.0,
                color: NBE_COLORS.muted,
              }}
            >
              PLAYING MOZART AT
            </div>
            <div
              style={{
                marginTop: 18,
                fontFamily: NBE_FONTS.serif,
                fontSize: 98,
                fontWeight: 800,
                color: NBE_COLORS.ink,
                lineHeight: 0.94,
              }}
            >
              <RedPenWrap
                mode="x-strike"
                startFrame={10}
                durationFrames={12}
                color={NBE_COLORS.red}
                strokeWidth={7}
                padX={16}
                padY={8}
              >
                2× SPEED
              </RedPenWrap>
            </div>
          </div>

          <div
            style={{
              marginTop: 48,
              fontFamily: NBE_FONTS.hand,
              fontSize: 54,
              fontWeight: 700,
              color: NBE_COLORS.red,
              transform: "rotate(-1.5deg)",
              transformOrigin: "left center",
            }}
          >
            some output IS human time.
          </div>
        </div>
      </div>
    </GraphPaperDesk>
  );
};

const SharedSectorsInkCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const items = [
    { name: "BARBERSHOPS", tag: "1 chair · 30 min" },
    { name: "HOSPITALS", tag: "bedside human care" },
    { name: "COLLEGES", tag: "live instruction" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: antiFreezeMotion(frame, 59) }}>
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 350,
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
            SHARED LABOR MARKET
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: NBE_FONTS.serif,
              fontSize: 56,
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 1.0,
            }}
          >
            Raise Pay to Keep Staff
          </div>

          <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 24 }}>
            {items.map((item, i) => {
              const p = spring({
                frame: Math.max(0, frame - i * 7),
                fps,
                config: { damping: 14, stiffness: 210, mass: 0.78 },
              });
              return (
                <div
                  key={item.name}
                  style={{
                    backgroundColor: i === 0 ? NBE_COLORS.red : "#1F2227",
                    border: `3px solid ${i === 0 ? "#FFFFFF" : NBE_COLORS.red}`,
                    padding: "24px 28px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    transform: `translateX(${((1 - p) * -40).toFixed(1)}px)`,
                    opacity: Math.min(1, p * 1.4),
                  }}
                >
                  <span
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 38,
                      fontWeight: 700,
                      letterSpacing: 1.4,
                      color: "#FFFFFF",
                    }}
                  >
                    {item.name}
                  </span>
                  <span
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 17,
                      fontWeight: 700,
                      color: i === 0 ? "#FFFFFF" : "#C6C6C1",
                    }}
                  >
                    {item.tag}
                  </span>
                </div>
              );
            })}
          </div>

          <div
            style={{
              marginTop: 48,
              fontFamily: NBE_FONTS.hand,
              fontSize: 52,
              fontWeight: 700,
              color: "#FFFFFF",
              transform: "rotate(-1.5deg)",
              transformOrigin: "left center",
            }}
          >
            prices climb year after year.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const AiKickerCrimsonCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 13, stiffness: 210, mass: 0.74 } });

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: antiFreezeMotion(frame, 71) }}>
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 410,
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
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 2.0,
              padding: "7px 16px",
            }}
          >
            LOOKING AHEAD · AI ERA
          </div>
          <div
            style={{
              marginTop: 28,
              fontFamily: NBE_FONTS.serif,
              fontSize: 78,
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 0.96,
              transform: `scale(${(0.93 + pop * 0.07).toFixed(4)})`,
              transformOrigin: "left center",
            }}
          >
            Faster AI.
          </div>
          <div
            style={{
              marginTop: 24,
              backgroundColor: NBE_COLORS.receipt,
              border: `5px solid ${NBE_COLORS.ink}`,
              boxShadow: "10px 10px 0px #111111",
              padding: "28px 30px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: 58,
                fontWeight: 800,
                color: NBE_COLORS.red,
                lineHeight: 1.0,
              }}
            >
              Pricier Scarce Human Minutes.
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Ep06Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    {
      frame: bHook.startFrame + hmA,
      src: NBE_TRANSITION_SFX.redMarker,
      volume: 0.32,
      durationFrames: 22,
    },
    {
      frame: bRule.startFrame,
      src: NBE_TRANSITION_SFX.shutterSnap,
      volume: 0.34,
      durationFrames: 20,
    },
    {
      frame: bRule.startFrame + qrA + qrB,
      src: "audio/sfx/sfx_punch_hit.wav",
      volume: 0.4,
      durationFrames: 24,
    },
    {
      frame: bRule.startFrame + qrA + qrB + qrC,
      src: NBE_TRANSITION_SFX.paperTear,
      volume: 0.32,
      durationFrames: 22,
    },
    {
      frame: bWage.startFrame + wpA,
      src: NBE_TRANSITION_SFX.deskSlide,
      volume: 0.28,
      durationFrames: 22,
    },
    {
      frame: bWage.startFrame + wpA + wpB,
      src: "audio/sfx/sfx_card_slap.wav",
      volume: 0.38,
      durationFrames: 22,
    },
    {
      frame: bAi.startFrame + 2,
      src: "audio/sfx/sfx_card_slap.wav",
      volume: 0.4,
      durationFrames: 22,
    },
    {
      frame: bAi.startFrame + akA,
      src: "audio/sfx/seismic_impact.wav",
      volume: 0.36,
      durationFrames: 28,
    },
  ]);

  const silenceDips = [
    {
      startFrame: Math.max(0, bRule.startFrame + qrA + qrB - 15),
      endFrame: bRule.startFrame + qrA + qrB,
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

      {/* Beat 1: hook_mozart — B-roll quartet (96f) -> Paper MarkerSplitBar (91f) */}
      <Sequence from={bHook.startFrame} durationInFrames={hmA}>
        <VerticalFullBleedBroll
          src="media/ep06/broll/broll_06_violin_quartet.mp4"
          kicker="MOZART ECONOMICS · BLS CPI"
          headline="77 / 118 MONTHS"
          markerSub="haircuts outpaced inflation."
          startFrom={15}
          durationFrames={hmA}
          brightness={1.1}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bHook.startFrame + hmA} durationInFrames={hmB}>
        <BeatTransitionWrap kind="redMarker" durationFrames={9}>
          <MonthsSplitBarPaperCard />
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 2: quartet_rule — Ink Princeton (88f) -> B-roll quartet (90f) -> Crimson equation (92f) -> Paper 2x speed (87f) */}
      <Sequence from={bRule.startFrame} durationInFrames={qrA}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={8}>
          <PrincetonPaperInkCard />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={bRule.startFrame + qrA} durationInFrames={qrB}>
        <VerticalFullBleedBroll
          src="media/ep06/broll/broll_06_violin_quartet.mp4"
          kicker="4 MUSICIANS · 30 MINUTES"
          headline="1787 = 2026"
          markerSub="same live human time"
          startFrom={135}
          durationFrames={qrB}
          brightness={1.1}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bRule.startFrame + qrA + qrB} durationInFrames={qrC}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={9}>
          <QuartetEquationCrimsonCard />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={bRule.startFrame + qrA + qrB + qrC} durationInFrames={qrD}>
        <BeatTransitionWrap kind="paperTear" durationFrames={9}>
          <CantAutomatePaperCard />
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 3: wage_pull — B-roll robot (78f) -> Paper 3D workforce_shift (97f) -> Ink sectors (78f) */}
      <Sequence from={bWage.startFrame} durationInFrames={wpA}>
        <VerticalFullBleedBroll
          src="media/ep06/broll/broll_07_factory_robot.mp4"
          kicker="PROGRESSIVE SECTOR"
          headline="SOARING OUTPUT"
          markerSub="tech & factories raise wages"
          startFrom={20}
          durationFrames={wpA}
          brightness={1.12}
          contrast={1.1}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bWage.startFrame + wpA} durationInFrames={wpB}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={9}>
          <AbsoluteFill
            style={{
              backgroundColor: NBE_COLORS.dioramaBg,
              backgroundImage:
                "linear-gradient(rgba(60,110,180,0.11) 1px, transparent 1px), linear-gradient(90deg, rgba(60,110,180,0.11) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 60,
                top: 472,
                width: 960,
                height: 688,
                border: "2.5px solid rgba(17,17,17,0.18)",
                boxShadow: "0 18px 36px rgba(17,19,22,0.10)",
                overflow: "hidden",
              }}
            >
              <BaumolSplitDiorama
                mode="workforce_shift"
                width={960}
                height={688}
                zoomScale={0.73}
                showCallouts={false}
                sweepDurationFrames={wpB}
              />
            </div>

            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left,
                top: 292,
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
                  letterSpacing: 1.8,
                  padding: "6px 14px",
                }}
              >
                U.S. WORKFORCE SHIFT
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 44,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 1.02,
                }}
              >
                Factories Shrunk. Services Grew.
              </div>
            </div>

            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left,
                top: 1185,
                width: SAFE_9X16.width,
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: 10,
              }}
            >
              {[
                { text: "1953 MFG ~32%" },
                { text: "1953 SVC ~68%" },
                { text: "NOW MFG ~8%" },
                { text: "NOW SVC ~92%", accent: true },
              ].map((p) => (
                <div
                  key={p.text}
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    letterSpacing: 0.8,
                    padding: "8px 14px",
                    color: p.accent ? "#FFFFFF" : NBE_COLORS.ink,
                    backgroundColor: p.accent ? NBE_COLORS.red : "rgba(255,255,255,0.96)",
                    border: `2.5px solid ${NBE_COLORS.ink}`,
                    boxShadow: "0 8px 18px rgba(17,19,22,0.12)",
                  }}
                >
                  {p.text}
                </div>
              ))}
            </div>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={bWage.startFrame + wpA + wpB} durationInFrames={wpC}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={8}>
          <SharedSectorsInkCard />
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 4: ai_kicker — B-roll scissors w/ ForensicStamp (66f) -> Crimson AI kicker (62f) -> Paper close (54f) */}
      <Sequence from={bAi.startFrame} durationInFrames={akA}>
        <VerticalFullBleedBroll
          src="media/ep06/broll/broll_03_barber_scissors.mp4"
          kicker="IMPORTANT DISCLAIMER"
          startFrom={45}
          durationFrames={akA}
          brightness={1.06}
          contrast={1.08}
        >
          <ForensicStamp
            topLabel="NBE · EP06"
            text="NOT FINANCIAL ADVICE"
            subLabel="Educational analysis, not financial advice."
            startFrame={2}
            x={SAFE_9X16.left + Math.round((SAFE_9X16.width - 640) / 2)}
            y={565}
            width={640}
            rotationDeg={-4}
            color={NBE_COLORS.red}
          />
        </VerticalFullBleedBroll>
      </Sequence>
      <Sequence from={bAi.startFrame + akA} durationInFrames={akB}>
        <BeatTransitionWrap kind="redMarker" durationFrames={8}>
          <AiKickerCrimsonCard />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={bAi.startFrame + akA + akB} durationInFrames={akC}>
        <GraphPaperDesk drift>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 410,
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
                width: 164,
                height: 164,
                borderRadius: "50%",
                border: `4.5px solid ${NBE_COLORS.ink}`,
                boxShadow: "0 18px 36px rgba(17,19,22,0.22)",
              }}
            />
            <div
              style={{
                marginTop: 30,
                fontFamily: NBE_FONTS.serif,
                fontSize: 56,
                fontWeight: 800,
                color: NBE_COLORS.ink,
                lineHeight: 1.02,
              }}
            >
              Not Boring Economics
            </div>
            <div
              style={{
                marginTop: 22,
                backgroundColor: NBE_COLORS.red,
                color: "#FFFFFF",
                border: `3.5px solid ${NBE_COLORS.ink}`,
                padding: "14px 26px",
                fontFamily: NBE_FONTS.mono,
                fontSize: 21,
                fontWeight: 700,
                letterSpacing: 1.2,
                boxShadow: "6px 6px 0px #111111",
              }}
            >
              BAUMOL&apos;S COST DISEASE · EP06
            </div>
          </div>
        </GraphPaperDesk>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · EP06 SHORT 2" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
