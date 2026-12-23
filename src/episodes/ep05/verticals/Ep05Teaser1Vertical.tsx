import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { LiveTicketDiorama } from "../../../components/nbe/LiveTicketDiorama";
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
import { PerforatedStubTeardown } from "../../../components/nbe/PerforatedStubTeardown";
import { buildVerticalSfx, getEp05Vertical, getVBeat, vWordCueLocal } from "./verticalHelpers";

const CLIP = getEp05Vertical("teaser1");
const B = (role: string) => getVBeat(CLIP, role);

const bHook = B("hook_rip"); // 0–154 (154f)
const bShock = B("shock_stat"); // 154–487 (333f)
const bHidden = B("hidden_engine"); // 487–763 (276f)
const bCta = B("cta"); // 763–883 (120f)

// Exact sub-cut durations: every cut <= 96f (3.20s), alternating high-contrast surfaces
const hrA = 80; // B-roll broll_01_concert_crowd
const hrB = bHook.durationFrames - hrA; // 74f — Paper PerforatedStubTeardown

const ssA = 90; // B-roll broll_03_arena_aerial
const ssB = 78; // Paper VerticalStatCard ($20.86B)
const ssC = 86; // B-roll broll_05_live_band
const ssD = bShock.durationFrames - ssA - ssB - ssC; // 79f — Ink ForensicStamp (0.4% MARGIN)

const heA = 96; // Paper 3D LiveTicketDiorama (fee_split) — _diorama_3d global frame: 539
const heB = 92; // B-roll broll_02_phone_buy
const heC = bHidden.durationFrames - heA - heB; // 88f — Ink margin-tower bar compare

const ctA = 60; // B-roll broll_04_stadium_day
const ctB = bCta.durationFrames - ctA; // 60f — Crimson CTA card

// Exact B-roll frames: hrA (80) + ssA (90) + ssC (86) + heB (92) + ctA (60) = 408 (46.2%)
export const brollDurationFrames = 408;

const MarginTowersInkCard: React.FC = () => {
  const rows = [
    { label: "CONCERTS · $20.86B REV", pct: "0.4%", widthPct: "3%", note: "$85.5M GAAP OI", red: false },
    { label: "TICKETMASTER · $3.08B REV", pct: "29.2%", widthPct: "50%", note: "$899M GAAP OI", red: true },
    { label: "SPONSORSHIP · $1.33B REV", pct: "58.2%", widthPct: "100%", note: "$773.5M GAAP OI", red: true },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left,
          top: 390,
          width: SAFE_9X16.width,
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
          FY2025 FORM 10-K · SEGMENT MARGINS
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: NBE_FONTS.serif,
            fontSize: 56,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 1.0,
          }}
        >
          Where the Money Hides
        </div>

        <div style={{ marginTop: 42, display: "flex", flexDirection: "column", gap: 34 }}>
          {rows.map((r, i) => (
            <div key={r.label}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 30,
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
                    fontSize: i === 2 ? 42 : 34,
                    fontWeight: 700,
                    color: i === 0 ? "#C6C6C1" : "#FFFFFF",
                  }}
                >
                  {i === 2 ? (
                    <RedPenWrap
                      mode="circle"
                      startFrame={10}
                      durationFrames={12}
                      color={NBE_COLORS.red}
                      strokeWidth={5}
                      padX={12}
                      padY={5}
                    >
                      {r.pct}
                    </RedPenWrap>
                  ) : (
                    r.pct
                  )}
                </span>
              </div>
              <div
                style={{
                  marginTop: 10,
                  height: 40,
                  width: "100%",
                  backgroundColor: "#24262B",
                  border: i === 2 ? "2.5px solid #FFFFFF" : "2px solid #6B6B6B",
                }}
              >
                <div
                  style={{
                    width: r.widthPct,
                    height: "100%",
                    backgroundColor: r.red ? NBE_COLORS.red : NBE_COLORS.barGrey,
                  }}
                />
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 16,
                  color: i === 0 ? "#9A9A94" : "#E5E2D9",
                }}
              >
                {r.note}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 42,
            textAlign: "center",
            fontFamily: NBE_FONTS.hand,
            fontSize: 50,
            fontWeight: 700,
            color: "#FFFFFF",
            transform: "rotate(-1.6deg)",
          }}
        >
          shows are the funnel, not the margin
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Ep05Teaser1Vertical: React.FC = () => {
  const stampLocal = Math.max(4, Math.min(18, vWordCueLocal(CLIP, bShock, "zero", 264) - (ssA + ssB + ssC)));

  const sfxCues = buildVerticalSfx(CLIP.beats, [
    {
      frame: bHook.startFrame + hrA,
      src: NBE_TRANSITION_SFX.paperTear,
      volume: 0.34,
      durationFrames: 24,
    },
    {
      frame: bShock.startFrame + ssA,
      src: NBE_TRANSITION_SFX.deskSlide,
      volume: 0.28,
      durationFrames: 22,
    },
    {
      frame: bShock.startFrame + ssA + ssB + ssC,
      src: NBE_TRANSITION_SFX.shutterSnap,
      volume: 0.36,
      durationFrames: 20,
    },
    {
      frame: bShock.startFrame + ssA + ssB + ssC + stampLocal,
      src: "audio/sfx/sfx_punch_hit.wav",
      volume: 0.44,
      durationFrames: 26,
    },
    {
      frame: bHidden.startFrame,
      src: NBE_TRANSITION_SFX.redMarker,
      volume: 0.32,
      durationFrames: 22,
    },
    {
      frame: bHidden.startFrame + heA + heB,
      src: "audio/sfx/sfx_card_slap.wav",
      volume: 0.42,
      durationFrames: 24,
    },
    {
      frame: bCta.startFrame + ctA,
      src: "audio/sfx/sfx_cha_ching.wav",
      volume: 0.34,
      durationFrames: 36,
    },
  ]);

  // 0.50s (15f) silence dip right before the 3D LiveTicketDiorama profit-tower reveal
  const silenceDips = [
    {
      startFrame: Math.max(0, bHidden.startFrame - 15),
      endFrame: bHidden.startFrame,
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

      {/* Beat 1: hook_rip — concert crowd B-roll (80f) -> PerforatedStubTeardown (74f) */}
      <Sequence from={bHook.startFrame} durationInFrames={hrA}>
        <VerticalFullBleedBroll
          src="media/ep05/broll/broll_01_concert_crowd.mp4"
          kicker="LIVE NATION · LYV · 10-K AUDIT"
          headline="$135 TICKET?"
          markerSub="stop blaming the artist."
          durationFrames={hrA}
          brightness={1.14}
          contrast={1.12}
          saturate={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bHook.startFrame + hrA} durationInFrames={hrB}>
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
                  letterSpacing: 1.9,
                  padding: "7px 16px",
                }}
              >
                ILLUSTRATIVE CHECKOUT STUB
              </div>
              <div
                style={{
                  marginTop: 18,
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 56,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 1.0,
                }}
              >
                Rip the $90 Stub
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left,
                top: 635,
                width: SAFE_9X16.width,
              }}
            >
              <PerforatedStubTeardown
                faceLabel="ILLUSTRATIVE FACE"
                faceValue="$90"
                stubTag="ADMIT ONE"
                revealTitle="HIDDEN CHECKOUT JUMP"
                width={816}
                tearStartFrame={16}
                rows={[
                  { label: "Face Value", amount: "$90", note: "artist + promoter pool" },
                  { label: "Added Fees", amount: "+$45", note: "upper illustrative range", accent: true },
                  { label: "Fan Total", amount: "$135", note: "what hits your card" },
                ]}
                footerNote="where does it go?"
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 2: shock_stat — B-roll (90f) -> Paper stat (78f) -> B-roll (86f) -> Ink stamp (79f) */}
      <Sequence from={bShock.startFrame} durationInFrames={ssA}>
        <VerticalFullBleedBroll
          src="media/ep05/broll/broll_03_arena_aerial.mp4"
          kicker="CONCERTS SEGMENT · FY2025"
          headline="$20.9B REV"
          markerSub="55,000 live concerts"
          startFrom={10}
          durationFrames={ssA}
          brightness={1.22}
          contrast={1.12}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bShock.startFrame + ssA} durationInFrames={ssB}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={9}>
          <VerticalStatCard
            kicker="LIVE NATION · FY2025 FORM 10-K"
            bigNumber="$20.86B"
            unitLabel="82.8% of Total Revenue"
            subNote="55,000+ live concerts staged"
            tickerText="CONCERTS SEGMENT · FY2025 FORM 10-K · "
            circle
            top={465}
            durationFrames={ssB}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={bShock.startFrame + ssA + ssB} durationInFrames={ssC}>
        <VerticalFullBleedBroll
          src="media/ep05/broll/broll_05_live_band.mp4"
          kicker="CONCERTS GAAP OPERATING PROFIT"
          headline="JUST $85.5M"
          markerSub="on $20.9B in concerts revenue"
          startFrom={15}
          durationFrames={ssC}
          brightness={1.18}
          contrast={1.1}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bShock.startFrame + ssA + ssB + ssC} durationInFrames={ssD}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={8}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left,
                top: 410,
                width: SAFE_9X16.width,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  letterSpacing: 2.2,
                  color: NBE_COLORS.red,
                }}
              >
                AUDITED · FY2025 FORM 10-K
              </div>
              <div
                style={{
                  marginTop: 18,
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 58,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.0,
                }}
              >
                Concerts Barely Clears
              </div>
            </div>
            <ForensicStamp
              topLabel="CONCERTS · GAAP OI"
              text="0.4% MARGIN"
              subLabel="$85.5M / $20.9B"
              startFrame={stampLocal}
              x={SAFE_9X16.left + Math.round((SAFE_9X16.width - 560) / 2)}
              y={650}
              width={560}
              rotationDeg={-5}
            />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left,
                top: 1020,
                width: SAFE_9X16.width,
                textAlign: "center",
                fontFamily: NBE_FONTS.hand,
                fontSize: 54,
                fontWeight: 700,
                color: "#FFFFFF",
                transform: "rotate(-1.8deg)",
              }}
            >
              so where does the profit live?
            </div>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 3: hidden_engine — [SILENCE DIP] -> 3D fee_split (96f) -> B-roll (92f) -> Ink bars (88f) */}
      <Sequence from={bHidden.startFrame} durationInFrames={heA}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.dioramaBg, overflow: "hidden" }}>
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 350,
                width: 1080,
                height: 820,
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)",
              }}
            >
              <LiveTicketDiorama
                mode="fee_split"
                width={1080}
                height={820}
                zoomScale={1.08}
                showCallouts={false}
                sweepDurationFrames={heA}
              />
            </div>

            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left,
                top: 304,
                width: SAFE_9X16.width,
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
                  padding: "7px 14px",
                }}
              >
                LYV · FY2025 FORM 10-K
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 50,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 1.02,
                }}
              >
                The Real Margin Towers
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
                { text: "CONCERTS 0.4%" },
                { text: "TM 29.2%", accent: true },
                { text: "SPONS. 58.2%", accent: true },
              ].map((p) => (
                <div
                  key={p.text}
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 19,
                    fontWeight: 700,
                    letterSpacing: 0.6,
                    padding: "9px 14px",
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
      <Sequence from={bHidden.startFrame + heA} durationInFrames={heB}>
        <VerticalFullBleedBroll
          src="media/ep05/broll/broll_02_phone_buy.mp4"
          kicker="TICKETMASTER · 29.2% MARGIN"
          headline="$899M PROFIT"
          markerSub="on $3.08B revenue"
          startFrom={10}
          durationFrames={heB}
          brightness={1.06}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bHidden.startFrame + heA + heB} durationInFrames={heC}>
        <MarginTowersInkCard />
      </Sequence>

      {/* Beat 4: cta — stadium B-roll (60f) -> crimson CTA card (60f) */}
      <Sequence from={bCta.startFrame} durationInFrames={ctA}>
        <VerticalFullBleedBroll
          src="media/ep05/broll/broll_04_stadium_day.mp4"
          kicker="FULL FORENSIC 10-K AUDIT"
          headline="THE REAL SPLIT."
          markerSub="concerts · fees · float"
          startFrom={30}
          durationFrames={ctA}
          brightness={1.08}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bCta.startFrame + ctA} durationInFrames={ctB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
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
                marginTop: 24,
                fontFamily: NBE_FONTS.serif,
                fontSize: 60,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 0.98,
              }}
            >
              Ticket Fees Audited
            </div>
            <div
              style={{
                marginTop: 24,
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                border: "3.5px solid #FFFFFF",
                padding: "14px 24px",
                fontFamily: NBE_FONTS.condensed,
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: 1.0,
                boxShadow: "6px 6px 0px #111316",
              }}
            >
              Tap Related Video — Full 10-K Audit
            </div>
          </div>
          <PhotoCutout
            src="media/ep05/concert_ticket_cutout.png"
            x={330}
            y={825}
            width={300}
            rotationDeg={-5}
            startFrame={0}
          />
        </AbsoluteFill>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · EP05 TEASER" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
