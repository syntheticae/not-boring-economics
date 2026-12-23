import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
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
import { BaumolSplitDiorama } from "../../../components/nbe/BaumolSplitDiorama";
import { PriceTagFlipCompare } from "../../../components/nbe/PriceTagFlipCompare";
import { antiFreezeMotion } from "../components/ep06Ui";
import { buildVerticalSfx, getEp06Vertical, getVBeat, vWordCueLocal } from "./verticalHelpers";

const CLIP = getEp06Vertical("teaser1");
const B = (role: string) => getVBeat(CLIP, role);

const bHook = B("hook_gap"); // 0..145 (145f)
const bBls = B("bls_drop"); // 145..576 (431f)
const bRatio = B("ratio_slam"); // 576..860 (284f)
const bCta = B("cta"); // 860..968 (108f)

// Exact sub-cut durations: EVERY cut <= 104f (3.47s), strictly alternating high-contrast surfaces
const hgA = 74; // B-roll broll_01_tv_livingroom.mp4 (0..74)
const hgB = bHook.durationFrames - hgA; // 71f — Ink contrast teaser card

const bdA = 80; // Paper VerticalStatCard (1980 -> 2026)
const bdB = 96; // B-roll broll_08_factory_line.mp4 (-99.1%)
const bdC = 71; // Crimson shock card ($1,000 -> $9.31)
const bdD = 96; // B-roll broll_02_barber_cut.mp4 (+345% haircut)
const bdE = bBls.durationFrames - bdA - bdB - bdC - bdD; // 88f — Paper PriceTagFlipCompare

const rsA = 94; // Crimson 478x SPLIT slam
const rsB = 104; // Paper 3D BaumolSplitDiorama (factory_vs_chair)
const rsC = bRatio.durationFrames - rsA - rsB; // 86f — Ink Shared Wage Pull bars

const ctA = 54; // B-roll broll_03_barber_scissors.mp4
const ctB = bCta.durationFrames - ctA; // 54f — Crimson CTA card

// Exact summed B-roll frames: hgA (74) + bdB (96) + bdD (96) + ctA (54) = 320 (33.1%)
export const brollDurationFrames = 320;

const TwoPricesInkHookCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 195, mass: 0.78 } });

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: antiFreezeMotion(frame, 11) }}>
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
            PRICE TAG vs RECEIPT
          </div>
          <div
            style={{
              marginTop: 22,
              fontFamily: NBE_FONTS.serif,
              fontSize: 64,
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 0.98,
              letterSpacing: -1.8,
              transform: `scale(${(0.95 + enter * 0.05).toFixed(4)})`,
              transformOrigin: "left center",
            }}
          >
            The Weirdest Gap in{" "}
            <RedPenWrap
              mode="underline"
              startFrame={8}
              durationFrames={14}
              color={NBE_COLORS.red}
              strokeWidth={6}
              padX={4}
              padY={4}
            >
              Economics
            </RedPenWrap>
          </div>
        </div>

        <PhotoCutout
          src="media/ep06/flatscreen_tv_cutout.png"
          x={96}
          y={670}
          width={360}
          rotationDeg={-4}
          stickerBorderPx={7}
          startFrame={2}
        />
        <div
          style={{
            position: "absolute",
            left: 112,
            top: 1005,
            backgroundColor: NBE_COLORS.receipt,
            border: `3px solid ${NBE_COLORS.ink}`,
            padding: "8px 18px",
            fontFamily: NBE_FONTS.mono,
            fontSize: 22,
            fontWeight: 700,
            color: NBE_COLORS.ink,
          }}
        >
          TV TAG: -99.1%
        </div>

        <PhotoCutout
          src="media/ep06/barber_shears_cutout.png"
          x={590}
          y={640}
          width={235}
          rotationDeg={7}
          stickerBorderPx={7}
          startFrame={8}
        />
        <div
          style={{
            position: "absolute",
            left: 526,
            top: 1005,
            backgroundColor: NBE_COLORS.red,
            border: "3px solid #FFFFFF",
            padding: "8px 18px",
            fontFamily: NBE_FONTS.mono,
            fontSize: 22,
            fontWeight: 700,
            color: "#FFFFFF",
          }}
        >
          HAIRCUT: +345%
        </div>

        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 1120,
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
          same dollar. opposite speed.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const TvEquivalentCrimsonCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 13, stiffness: 210, mass: 0.72 } });

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: antiFreezeMotion(frame, 23) }}>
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
            BLS QUALITY-ADJUSTED TV INDEX
          </div>
          <div
            style={{
              marginTop: 22,
              fontFamily: NBE_FONTS.condensed,
              fontSize: 44,
              fontWeight: 700,
              letterSpacing: 1.4,
              color: "rgba(255,255,255,0.92)",
              textTransform: "uppercase",
            }}
          >
            $1,000 of 1980 TV Quality
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 560,
            width: SAFE_9X16.width,
            backgroundColor: NBE_COLORS.receipt,
            border: `5px solid ${NBE_COLORS.ink}`,
            boxShadow: "12px 12px 0px #111111",
            padding: "46px 36px 46px 42px",
            boxSizing: "border-box",
            transform: `scale(${(0.92 + pop * 0.08).toFixed(4)})`,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 2.2,
              color: NBE_COLORS.muted,
            }}
          >
            NOW COSTS JUST
          </div>
          <div
            style={{
              marginTop: 22,
              fontFamily: NBE_FONTS.serif,
              fontSize: 138,
              fontWeight: 800,
              letterSpacing: -4,
              lineHeight: 0.94,
              color: NBE_COLORS.red,
            }}
          >
            <RedPenWrap
              mode="circle"
              startFrame={10}
              durationFrames={13}
              color={NBE_COLORS.ink}
              strokeWidth={6}
              padX={22}
              padY={10}
            >
              $9.31
            </RedPenWrap>
          </div>
          <div
            style={{
              marginTop: 28,
              fontFamily: NBE_FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
              color: NBE_COLORS.ink,
              letterSpacing: 1.0,
            }}
          >
            -99.1% · 1980 THROUGH 2026
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 1030,
            width: SAFE_9X16.width,
            paddingLeft: 26,
            boxSizing: "border-box",
            fontFamily: NBE_FONTS.hand,
            fontSize: 58,
            fontWeight: 700,
            color: "#FFFFFF",
            transform: "rotate(-1.8deg)",
            transformOrigin: "left center",
          }}
        >
          less than a fast-food lunch.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const RatioSlamCrimsonCard: React.FC<{ stampStart: number }> = ({ stampStart }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam = spring({ frame, fps, config: { damping: 12, stiffness: 250, mass: 0.72 } });

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: antiFreezeMotion(frame, 37) }}>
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
              fontFamily: NBE_FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 2.2,
              color: "rgba(255,255,255,0.92)",
            }}
          >
            4.45× HAIRCUT ÷ 0.00931× TV
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: NBE_FONTS.serif,
              fontSize: 106,
              fontWeight: 800,
              lineHeight: 0.94,
              letterSpacing: -3,
              color: "#FFFFFF",
              transform: `scale(${(0.9 + slam * 0.1).toFixed(4)})`,
              transformOrigin: "left center",
            }}
          >
            478×
            <br />
            SPLIT
          </div>
        </div>

        <ForensicStamp
          topLabel="BLS CPI-U · 1980–2026"
          text="SAME DOLLAR"
          subLabel="TV -99.1% vs HAIRCUT +345%"
          startFrame={stampStart}
          x={SAFE_9X16.left + Math.round((SAFE_9X16.width - 600) / 2)}
          y={740}
          width={600}
          rotationDeg={-4}
          color={NBE_COLORS.ink}
        />

        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left,
            top: 1095,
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
          not greedy barbers — math.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const WagePullInkCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rows = [
    { label: "FACTORY / TECH PRODUCTIVITY", value: "SOARS", widthPct: "100%", red: false, note: "automation scales output" },
    { label: "SHARED MARKET WAGES", value: "RISES", widthPct: "78%", red: true, note: "competes for same workers" },
    { label: "HUMAN-TIME SERVICES", value: "+345%", widthPct: "78%", red: true, note: "still 30 min per haircut" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: antiFreezeMotion(frame, 49) }}>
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
              letterSpacing: 2.1,
              color: NBE_COLORS.red,
            }}
          >
            BAUMOL&apos;S COST DISEASE
          </div>
          <div
            style={{
              marginTop: 12,
              fontFamily: NBE_FONTS.serif,
              fontSize: 58,
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 0.98,
              transformOrigin: "left center",
            }}
          >
            Shared Wage Pull
          </div>

          <div style={{ marginTop: 44, display: "flex", flexDirection: "column", gap: 36 }}>
            {rows.map((r, i) => {
              const p = spring({
                frame: Math.max(0, frame - i * 8),
                fps,
                config: { damping: 16, stiffness: 190, mass: 0.8 },
              });
              return (
                <div key={r.label}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: 28,
                        fontWeight: 700,
                        letterSpacing: 0.8,
                        color: i === 0 ? "#C6C6C1" : "#FFFFFF",
                      }}
                    >
                      {r.label}
                    </span>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 32,
                        fontWeight: 700,
                        color: r.red ? NBE_COLORS.red : "#C6C6C1",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {r.value}
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      height: 36,
                      width: "100%",
                      backgroundColor: "#24262B",
                      border: r.red ? "2.5px solid #FFFFFF" : "2px solid #6B6B6B",
                    }}
                  >
                    <div
                      style={{
                        width: r.widthPct,
                        height: "100%",
                        backgroundColor: r.red ? NBE_COLORS.red : NBE_COLORS.barGrey,
                        transform: `scaleX(${Math.max(0.05, p).toFixed(4)})`,
                        transformOrigin: "left center",
                      }}
                    />
                  </div>
                  <div
                    style={{
                      marginTop: 7,
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 16,
                      color: i === 0 ? "#9A9A94" : "#E5E2D9",
                    }}
                  >
                    {r.note}
                  </div>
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
            jobs that can&apos;t be sped up.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Ep06Teaser1Vertical: React.FC = () => {
  const stampLocal = Math.max(
    6,
    Math.min(22, vWordCueLocal(CLIP, bRatio, "split", 50) - 34),
  );

  const sfxCues = buildVerticalSfx(CLIP.beats, [
    {
      frame: bHook.startFrame + hgA,
      src: NBE_TRANSITION_SFX.shutterSnap,
      volume: 0.34,
      durationFrames: 20,
    },
    {
      frame: bBls.startFrame,
      src: NBE_TRANSITION_SFX.deskSlide,
      volume: 0.28,
      durationFrames: 22,
    },
    {
      frame: bBls.startFrame + bdA + bdB,
      src: "audio/sfx/sfx_punch_hit.wav",
      volume: 0.4,
      durationFrames: 24,
    },
    {
      frame: bBls.startFrame + bdA + bdB + bdC + bdD + 2,
      src: "audio/sfx/paper_snap.wav",
      volume: 0.4,
      durationFrames: 24,
    },
    {
      frame: bBls.startFrame + bdA + bdB + bdC + bdD + 10,
      src: "audio/sfx/sfx_receipt_print.wav",
      volume: 0.34,
      durationFrames: 32,
    },
    {
      frame: bRatio.startFrame,
      src: "audio/sfx/seismic_impact.wav",
      volume: 0.42,
      durationFrames: 32,
    },
    {
      frame: bRatio.startFrame + stampLocal,
      src: "audio/sfx/sfx_card_slap.wav",
      volume: 0.4,
      durationFrames: 22,
    },
    {
      frame: bRatio.startFrame + rsA,
      src: NBE_TRANSITION_SFX.redMarker,
      volume: 0.3,
      durationFrames: 22,
    },
    {
      frame: bCta.startFrame + ctA,
      src: "audio/sfx/sfx_cha_ching.wav",
      volume: 0.34,
      durationFrames: 34,
    },
  ]);

  // 0.50s (15f) silence dip right before the 478x SPLIT punchline
  const silenceDips = [
    {
      startFrame: Math.max(0, bRatio.startFrame - 15),
      endFrame: bRatio.startFrame,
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

      {/* Beat 1: hook_gap — B-roll tv (74f) -> Ink cutout hook (71f) */}
      <Sequence from={bHook.startFrame} durationInFrames={hgA}>
        <VerticalFullBleedBroll
          src="media/ep06/broll/broll_01_tv_livingroom.mp4"
          kicker="BLS CPI-U · 1980–2026"
          headline="TV -99% vs +345%"
          markerSub="TVs plunged. Haircuts surged."
          startFrom={10}
          durationFrames={hgA}
          brightness={1.12}
          contrast={1.1}
          saturate={1.06}
          headlineTop={430}
          objectPosition="72% center"
        />
      </Sequence>
      <Sequence from={bHook.startFrame + hgA} durationInFrames={hgB}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={8}>
          <TwoPricesInkHookCard />
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 2: bls_drop — Paper stat (80f) -> B-roll factory (96f) -> Crimson $9.31 (71f) -> B-roll barber (96f) -> Paper PriceTagFlipCompare (88f) */}
      <Sequence from={bBls.startFrame} durationInFrames={bdA}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={9}>
          <VerticalStatCard
            kicker="OFFICIAL BLS CPI-U ARCHIVE"
            bigNumber="1980→26"
            unitLabel="46 Years of Price Data"
            subNote="quality-adjusted goods vs services"
            tickerText="BLS CPI-U · 1980–2026 · OFFICIAL ARCHIVE · "
            circle
            top={465}
            durationFrames={bdA}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={bBls.startFrame + bdA} durationInFrames={bdB}>
        <VerticalFullBleedBroll
          src="media/ep06/broll/broll_08_factory_line.mp4"
          kicker="PROGRESSIVE SECTOR · TVs"
          headline="-99.1% DROP"
          markerSub="quality-adjusted screen prices"
          startFrom={20}
          durationFrames={bdB}
          brightness={1.1}
          contrast={1.1}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bBls.startFrame + bdA + bdB} durationInFrames={bdC}>
        <BeatTransitionWrap kind="paperTear" durationFrames={9}>
          <TvEquivalentCrimsonCard />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={bBls.startFrame + bdA + bdB + bdC} durationInFrames={bdD}>
        <VerticalFullBleedBroll
          src="media/ep06/broll/broll_02_barber_cut.mp4"
          kicker="STAGNANT SECTOR · PERSONAL CARE"
          headline="HAIRCUTS +345%"
          markerSub="still one pair of hands"
          startFrom={15}
          durationFrames={bdD}
          brightness={1.14}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bBls.startFrame + bdA + bdB + bdC + bdD} durationInFrames={bdE}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={9}>
          <GraphPaperDesk drift>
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
                  backgroundColor: NBE_COLORS.red,
                  color: "#FFFFFF",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 17,
                  fontWeight: 700,
                  letterSpacing: 1.8,
                  padding: "6px 14px",
                }}
              >
                TAG vs RECEIPT · 1980–2026
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 50,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 1.0,
                }}
              >
                One Dollar, Two Worlds
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                left: 80,
                top: 525,
                width: 920,
              }}
            >
              <PriceTagFlipCompare
                width={920}
                compact
                playSfx={false}
                startFrame={2}
                leftDelta="-99.1%"
                leftEquivLine="$1,000 → $9.31"
                rightDelta="+345%"
                rightEquivLine="1.00× → 4.45×"
                gapRatio="478×"
                gapLabel="RELATIVE GAP"
                sourceLabel="BLS CPI-U · 1980–2026"
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 3: ratio_slam — [SILENCE DIP] -> Crimson 478x (94f) -> Paper 3D Diorama (104f) -> Ink wage pull (86f) */}
      <Sequence from={bRatio.startFrame} durationInFrames={rsA}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={8}>
          <RatioSlamCrimsonCard stampStart={stampLocal} />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={bRatio.startFrame + rsA} durationInFrames={rsB}>
        <BeatTransitionWrap kind="redMarker" durationFrames={9}>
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
                top: 444,
                width: 960,
                height: 716,
                border: "2.5px solid rgba(17,17,17,0.18)",
                boxShadow: "0 18px 36px rgba(17,19,22,0.10)",
                overflow: "hidden",
              }}
            >
              <BaumolSplitDiorama
                mode="factory_vs_chair"
                width={960}
                height={716}
                zoomScale={0.75}
                showCallouts={false}
                sweepDurationFrames={rsB}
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
                BAUMOL&apos;S COST DISEASE
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 48,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 1.0,
                }}
              >
                Factory vs Barber Chair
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
                gap: 12,
              }}
            >
              {[
                { text: "TV FACTORY -99.1%" },
                { text: "SHARED WAGES", accent: true },
                { text: "CHAIR +345%", accent: true },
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
      <Sequence from={bRatio.startFrame + rsA + rsB} durationInFrames={rsC}>
        <BeatTransitionWrap kind="paperTear" durationFrames={9}>
          <WagePullInkCard />
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 4: cta — B-roll scissors (54f) -> Crimson CTA card (54f) */}
      <Sequence from={bCta.startFrame} durationInFrames={ctA}>
        <VerticalFullBleedBroll
          src="media/ep06/broll/broll_03_barber_scissors.mp4"
          kicker="FULL 46-YEAR BREAKDOWN"
          headline="WHY IT HAPPENS"
          markerSub="TVs · haircuts · AI"
          startFrom={15}
          durationFrames={ctA}
          brightness={1.12}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bCta.startFrame + ctA} durationInFrames={ctB}>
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
                marginTop: 26,
                fontFamily: NBE_FONTS.serif,
                fontSize: 60,
                fontWeight: 800,
                color: "#FFFFFF",
                lineHeight: 0.98,
              }}
            >
              478× Price Split
            </div>
            <div
              style={{
                marginTop: 28,
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                border: "3.5px solid #FFFFFF",
                padding: "16px 28px",
                fontFamily: NBE_FONTS.condensed,
                fontSize: 34,
                fontWeight: 700,
                letterSpacing: 1.4,
                boxShadow: "6px 6px 0px #111111",
              }}
            >
              TAP RELATED VIDEO
            </div>
          </div>
          <PhotoCutout
            src="media/ep06/vintage_tv_cutout.png"
            x={305}
            y={825}
            width={340}
            rotationDeg={-4}
            startFrame={0}
          />
        </AbsoluteFill>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · EP06 TEASER" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
