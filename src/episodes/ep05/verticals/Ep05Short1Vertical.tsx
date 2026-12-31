import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { PerforatedStubTeardown } from "../../../components/nbe/PerforatedStubTeardown";
import { buildVerticalSfx, getEp05Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp05Vertical("short1");
const B = (role: string) => getVBeat(CLIP, role);

const bHook = B("hook_fee"); // 0–148 (148f)
const bMath = B("ten_k_math"); // 148–443 (295f)
const bRebate = B("rebate_twist"); // 443–764 (321f)
const bClose = B("close_note"); // 764–944 (180f)

// Exact sub-cut durations: every cut <= 99f (3.30s), alternating high-contrast surfaces
const hfA = 78; // B-roll broll_02_phone_buy
const hfB = bHook.durationFrames - hfA; // 70f — Crimson myth x-strike

const tmA = 98; // B-roll broll_06_phone_hands (clip dur 204f)
const tmB = 99; // Paper PerforatedStubTeardown ($90 -> $8.91 TM vs ~$36 Venue/Other)
const tmC = bMath.durationFrames - tmA - tmB; // 98f — Ink stat slam ($3.08B ÷ 346M = $8.91)

const rtA = 80; // B-roll broll_07_stadium_arch
const rtB = 82; // Paper EvidenceHighlightCard (verbatim FY25 10-K)
const rtC = 79; // B-roll broll_03_arena_aerial
const rtD = bRebate.durationFrames - rtA - rtB - rtC; // 80f — Crimson split bar

const cnA = 92; // B-roll broll_12_court_gavel
const cnB = bClose.durationFrames - cnA; // 88f — Paper educational disclaimer close card

// Exact B-roll frames: hfA (78) + tmA (98) + rtA (80) + rtC (79) + cnA (92) = 427 (45.2%)
export const brollDurationFrames = 427;

const RebateSplitCrimsonCard: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
    <div
      style={{
        position: "absolute",
        left: SAFE_9X16.left,
        top: 410,
        width: SAFE_9X16.width,
      }}
    >
      <div
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 19,
          fontWeight: 700,
          letterSpacing: 2.1,
          color: "#FFFFFF",
        }}
      >
        EXCLUSIVE CONTRACT REBATES
      </div>
      <div
        style={{
          marginTop: 14,
          fontFamily: NBE_FONTS.serif,
          fontSize: 58,
          fontWeight: 900,
          color: "#FFFFFF",
          lineHeight: 0.98,
        }}
      >
        Who Keeps the Fee?
      </div>

      {/* Venue majority bar */}
      <div style={{ marginTop: 48 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 34,
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            VENUES &amp; PARTNERS
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 36,
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            MAJORITY*
          </span>
        </div>
        <div
          style={{
            marginTop: 10,
            height: 46,
            width: "100%",
            backgroundColor: "rgba(17,17,17,0.28)",
            border: "3px solid #FFFFFF",
          }}
        >
          <div style={{ width: "80%", height: "100%", backgroundColor: "#FFFFFF" }} />
        </div>
        <div
          style={{
            marginTop: 7,
            fontFamily: NBE_FONTS.mono,
            fontSize: 16,
            color: "#FFFFFF",
          }}
        >
          10-K: venues set &amp; typically retain most fees
        </div>
      </div>

      {/* Ticketmaster avg bar */}
      <div style={{ marginTop: 38 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 34,
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            TICKETMASTER AVG
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 38,
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            $8.91
          </span>
        </div>
        <div
          style={{
            marginTop: 10,
            height: 46,
            width: "100%",
            backgroundColor: "rgba(255,255,255,0.2)",
            border: "3px solid #111111",
          }}
        >
          <div style={{ width: "20%", height: "100%", backgroundColor: NBE_COLORS.ink }} />
        </div>
        <div
          style={{
            marginTop: 7,
            fontFamily: NBE_FONTS.mono,
            fontSize: 16,
            color: "#FFFFFF",
          }}
        >
          *Derived avg: $3.08B ÷ 346M tickets (FY25)
        </div>
      </div>

      <div
        style={{
          marginTop: 42,
          textAlign: "center",
          fontFamily: NBE_FONTS.hand,
          fontSize: 50,
          fontWeight: 700,
          color: "#FFFFFF",
          transform: "rotate(-1.5deg)",
        }}
      >
        cash rebates lock in stadiums
      </div>
    </div>
  </AbsoluteFill>
);

export const Ep05Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    {
      frame: bHook.startFrame + hfA,
      src: NBE_TRANSITION_SFX.redMarker,
      volume: 0.34,
      durationFrames: 22,
    },
    {
      frame: bMath.startFrame + tmA,
      src: NBE_TRANSITION_SFX.paperTear,
      volume: 0.34,
      durationFrames: 24,
    },
    {
      frame: bMath.startFrame + tmA + tmB,
      src: "audio/sfx/sfx_punch_hit.wav",
      volume: 0.44,
      durationFrames: 26,
    },
    {
      frame: bRebate.startFrame + rtA,
      src: NBE_TRANSITION_SFX.deskSlide,
      volume: 0.3,
      durationFrames: 22,
    },
    {
      frame: bRebate.startFrame + rtA + 12,
      src: "audio/sfx/sfx_marker_squeak.wav",
      volume: 0.28,
      durationFrames: 20,
    },
    {
      frame: bRebate.startFrame + rtA + rtB + rtC,
      src: "audio/sfx/sfx_card_slap.wav",
      volume: 0.4,
      durationFrames: 24,
    },
    {
      frame: bClose.startFrame + cnA,
      src: NBE_TRANSITION_SFX.paperTear,
      volume: 0.3,
      durationFrames: 22,
    },
  ]);

  // 0.50s (15f) silence dip right before the $8.91 per-ticket division slam
  const silenceDips = [
    {
      startFrame: Math.max(0, bMath.startFrame + tmA + tmB - 15),
      endFrame: bMath.startFrame + tmA + tmB,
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

      {/* Beat 1: hook_fee — phone buy B-roll (78f) -> crimson x-strike myth buster (70f) */}
      <Sequence from={bHook.startFrame} durationInFrames={hfA}>
        <VerticalFullBleedBroll
          src="media/ep05/broll/broll_02_phone_buy.mp4"
          kicker="CHECKOUT FEE MYTH"
          headline="WHO GETS $45?"
          markerSub="not just Ticketmaster."
          durationFrames={hfA}
          brightness={1.06}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bHook.startFrame + hfA} durationInFrames={hfB}>
        <BeatTransitionWrap kind="redMarker" durationFrames={9}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left,
                top: 465,
                width: SAFE_9X16.width,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: 2.2,
                  color: "#FFFFFF",
                }}
              >
                LIVE NATION · FORM 10-K
              </div>
              <div style={{ marginTop: 34 }}>
                <RedPenWrap
                  mode="x-strike"
                  startFrame={6}
                  durationFrames={12}
                  color="#FFFFFF"
                  strokeWidth={6}
                  padX={14}
                  padY={6}
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 42,
                    fontWeight: 700,
                    letterSpacing: 1.8,
                    color: "#FFFFFF",
                    whiteSpace: "nowrap",
                  }}
                >
                  100% TO TICKETMASTER
                </RedPenWrap>
              </div>
              <div
                style={{
                  marginTop: 32,
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 108,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 0.94,
                  letterSpacing: -3,
                }}
              >
                Check the 10-K
              </div>
              <div
                style={{
                  marginTop: 26,
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 56,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  transform: "rotate(-2deg)",
                }}
              >
                the math surprises everyone →
              </div>
            </div>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 2: ten_k_math — phone hands B-roll (98f) -> PerforatedStubTeardown (99f) -> Ink slam (98f) */}
      <Sequence from={bMath.startFrame} durationInFrames={tmA}>
        <VerticalFullBleedBroll
          src="media/ep05/broll/broll_06_phone_hands.mp4"
          kicker="FY2025 · FEE-BEARING VOLUME"
          headline="346M TICKETS"
          markerSub="$3.08B Ticketmaster rev"
          startFrom={0}
          durationFrames={tmA}
          brightness={1.05}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bMath.startFrame + tmA} durationInFrames={tmB}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk drift>
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left,
                top: 385,
                width: SAFE_9X16.width,
                textAlign: "center",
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
                  padding: "7px 15px",
                }}
              >
                DERIVED SPLIT · ILLUSTRATIVE $90
              </div>
              <div
                style={{
                  marginTop: 18,
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 52,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 1.0,
                }}
              >
                Inside the $45 Fee Jump
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left,
                top: 630,
                width: SAFE_9X16.width,
              }}
            >
              <PerforatedStubTeardown
                faceLabel="ILLUSTRATIVE SEAT"
                faceValue="$90"
                stubTag="FY25 10-K"
                revealTitle="WHERE $45 SPLITS"
                width={816}
                tearStartFrame={16}
                rows={[
                  { label: "Face Value", amount: "$90", note: "baseline concert seat" },
                  { label: "TM Avg Rev", amount: "$8.91", note: "$3.08B ÷ 346M tickets", accent: true },
                  { label: "Venue / Other*", amount: "~$36", note: "remainder of upper fee" },
                ]}
                footerNote="TM avg ≠ full fee"
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={bMath.startFrame + tmA + tmB} durationInFrames={tmC}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 430,
              width: SAFE_9X16.width,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: 2.2,
                color: NBE_COLORS.red,
              }}
            >
              FY2025 FORM 10-K · EXACT DIVISION
            </div>
            <div
              style={{
                marginTop: 28,
                fontFamily: NBE_FONTS.mono,
                fontSize: 40,
                fontWeight: 700,
                color: "#E5E2D9",
                letterSpacing: 0.5,
              }}
            >
              $3.081B ÷ 345.99M =
            </div>
            <div
              style={{
                marginTop: 42,
                fontFamily: NBE_FONTS.serif,
                fontSize: 152,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 0.94,
                letterSpacing: -4,
              }}
            >
              <RedPenWrap
                mode="circle"
                startFrame={6}
                durationFrames={12}
                color={NBE_COLORS.red}
                strokeWidth={7}
                padX={28}
                padY={14}
              >
                $8.91
              </RedPenWrap>
            </div>
            <div
              style={{
                marginTop: 46,
                fontFamily: NBE_FONTS.condensed,
                fontSize: 40,
                fontWeight: 700,
                letterSpacing: 1.4,
                color: "#FFFFFF",
              }}
            >
              PER FEE-BEARING TICKET
            </div>
            <div
              style={{
                marginTop: 22,
                fontFamily: NBE_FONTS.hand,
                fontSize: 52,
                fontWeight: 700,
                color: "#FFFFFF",
                backgroundColor: NBE_COLORS.red,
                display: "inline-block",
                padding: "6px 24px",
                transform: "rotate(-1.4deg)",
              }}
            >
              far less than a $45 jump!
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Beat 3: rebate_twist — stadium arch (80f) -> EvidenceHighlightCard (82f) -> arena aerial (79f) -> Crimson bar (80f) */}
      <Sequence from={bRebate.startFrame} durationInFrames={rtA}>
        <VerticalFullBleedBroll
          src="media/ep05/broll/broll_07_stadium_arch.mp4"
          kicker="$25–$45 CHECKOUT JUMP"
          headline="WHERE'S THE REST?"
          markerSub="follow the venue contract"
          startFrom={12}
          durationFrames={rtA}
          brightness={1.08}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bRebate.startFrame + rtA} durationInFrames={rtB}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={9}>
          <GraphPaperDesk drift>
            <EvidenceHighlightCard
              sourceHeader="LIVE NATION · FY2025 FORM 10-K"
              filingMeta="PRIMARY FILING EXCERPT · ITEM 1"
              x={72}
              y={400}
              width={816}
              rotationDeg={-1.0}
              seed={51}
              excerptLines={[
                {
                  text: "Venues set the ticketing service fee to be charged on tickets and typically retain the majority of these fees.",
                  highlightPhrase: "typically retain the majority of these fees.",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
              ]}
              marginNote="verbatim from the 10-K."
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={bRebate.startFrame + rtA + rtB} durationInFrames={rtC}>
        <VerticalFullBleedBroll
          src="media/ep05/broll/broll_03_arena_aerial.mp4"
          kicker="EXCLUSIVE ARENA DEALS"
          headline="REBATE CASH"
          markerSub="paid back to stadiums"
          startFrom={30}
          durationFrames={rtC}
          brightness={1.22}
          contrast={1.12}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bRebate.startFrame + rtA + rtB + rtC} durationInFrames={rtD}>
        <RebateSplitCrimsonCard />
      </Sequence>

      {/* Beat 4: close_note — gavel B-roll (92f) -> Paper educational close card (88f) */}
      <Sequence from={bClose.startFrame} durationInFrames={cnA}>
        <VerticalFullBleedBroll
          src="media/ep05/broll/broll_12_court_gavel.mp4"
          kicker="ANTITRUST REALITY CHECK"
          headline="VENUE FEES"
          markerSub="survive even a split"
          startFrom={10}
          durationFrames={cnA}
          brightness={1.08}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bClose.startFrame + cnA} durationInFrames={cnB}>
        <BeatTransitionWrap kind="paperTear" durationFrames={9}>
          <GraphPaperDesk drift>
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left,
                top: 370,
                width: SAFE_9X16.width,
                backgroundColor: NBE_COLORS.receipt,
                border: `3.5px solid ${NBE_COLORS.ink}`,
                borderTop: `12px solid ${NBE_COLORS.red}`,
                padding: "36px 36px 38px 36px",
                boxShadow: "0 24px 48px rgba(17,19,22,0.16), 8px 8px 0px rgba(17,19,22,0.09)",
                textAlign: "center",
              }}
            >
              <Img
                src={staticFile("media/brand/NBE_Logo_v5_SignalRed.png")}
                style={{
                  width: 112,
                  height: 112,
                  borderRadius: "50%",
                  border: `4px solid ${NBE_COLORS.ink}`,
                  marginBottom: 18,
                }}
              />
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 17,
                  fontWeight: 700,
                  letterSpacing: 2.0,
                  color: NBE_COLORS.red,
                }}
              >
                NOT BORING ECONOMICS
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 44,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 1.06,
                }}
              >
                Splitting Ticketmaster Doesn&apos;t Erase Venue Rebates
              </div>
              <div
                style={{
                  marginTop: 22,
                  borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`,
                  paddingTop: 18,
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 17,
                  fontWeight: 600,
                  color: NBE_COLORS.muted,
                  lineHeight: 1.45,
                }}
              >
                Educational business analysis — not financial advice.
                <br />
                Source: Live Nation FY2025 Form 10-K.
              </div>
            </div>
            <PhotoCutout
              src="media/ep05/gavel_cutout.png"
              x={375}
              y={950}
              width={210}
              rotationDeg={-4}
              startFrame={4}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · EP05 SHORT 1" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
