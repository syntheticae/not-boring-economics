import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { LiveTicketDiorama } from "../../../components/nbe/LiveTicketDiorama";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
  VerticalStatCard,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { buildVerticalSfx, getEp05Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp05Vertical("short2");
const B = (role: string) => getVBeat(CLIP, role);

const bHook = B("hook_float"); // 0–168 (168f)
const bSheet = B("balance_sheet"); // 168–513 (345f)
const bRatio = B("ratio_slam"); // 513–766 (253f)
const bKicker = B("interest_kicker"); // 766–997 (231f)

// Exact sub-cut durations: every cut <= 96f (3.20s), alternating high-contrast surfaces
const hflA = 96; // B-roll broll_04_stadium_day
const hflB = bHook.durationFrames - hflA; // 72f — Ink Nov->Aug bank timeline

const bsA = 94; // B-roll broll_10_cash_bills
const bsB = 79; // Paper ThermalReceipt width={720}
const bsC = 92; // B-roll broll_09_accounting_desk
const bsD = bSheet.durationFrames - bsA - bsB - bsC; // 80f — Crimson $4.41B + $3.19B = $7.60B

const rsA = 88; // Paper 3D LiveTicketDiorama (float_vault) — _diorama_3d global frame: 565
const rsB = 90; // B-roll broll_08_office_charts
const rsC = bRatio.durationFrames - rsA - rsB; // 75f — Ink ForensicStamp (16.6× EQUITY)

const ikA = 83; // B-roll broll_10_cash_bills (window 95..178)
const ikB = 78; // Paper VerticalStatCard ($150M Interest Income)
const ikC = bKicker.durationFrames - ikA - ikB; // 70f — Crimson follow CTA card

// Exact B-roll frames: hflA (96) + bsA (94) + bsC (92) + rsB (90) + ikA (83) = 455 (45.6%)
export const brollDurationFrames = 455;

export const Ep05Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    {
      frame: bHook.startFrame + hflA,
      src: NBE_TRANSITION_SFX.deskSlide,
      volume: 0.3,
      durationFrames: 22,
    },
    {
      frame: bSheet.startFrame + bsA,
      src: NBE_TRANSITION_SFX.paperTear,
      volume: 0.32,
      durationFrames: 24,
    },
    {
      frame: bSheet.startFrame + bsA + 6,
      src: "audio/sfx/sfx_receipt_print.wav",
      volume: 0.34,
      durationFrames: 36,
    },
    {
      frame: bSheet.startFrame + bsA + bsB + bsC,
      src: "audio/sfx/sfx_card_slap.wav",
      volume: 0.42,
      durationFrames: 24,
    },
    {
      frame: bRatio.startFrame,
      src: NBE_TRANSITION_SFX.shutterSnap,
      volume: 0.34,
      durationFrames: 20,
    },
    {
      frame: bRatio.startFrame + rsA + rsB,
      src: NBE_TRANSITION_SFX.redMarker,
      volume: 0.34,
      durationFrames: 22,
    },
    {
      frame: bRatio.startFrame + rsA + rsB + 6,
      src: "audio/sfx/sfx_punch_hit.wav",
      volume: 0.46,
      durationFrames: 26,
    },
    {
      frame: bKicker.startFrame + ikA,
      src: "audio/sfx/sfx_cha_ching.wav",
      volume: 0.42,
      durationFrames: 38,
    },
  ]);

  // 0.50s (15f) silence dip right before the 3D FloatVault $7.60B diorama reveal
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

      {/* Beat 1: hook_float — stadium daylight B-roll (96f) -> Ink timeline card (72f) */}
      <Sequence from={bHook.startFrame} durationInFrames={hflA}>
        <VerticalFullBleedBroll
          src="media/ep05/broll/broll_04_stadium_day.mp4"
          kicker="LIVE NATION · Q3-26 FORM 10-Q"
          headline="BUY IN NOV."
          markerSub="show isn't until August."
          durationFrames={hflA}
          brightness={1.08}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bHook.startFrame + hflA} durationInFrames={hflB}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={9}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left,
                top: 390,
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
                ADVANCE TICKET CASH FLOW
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 64,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 0.98,
                }}
              >
                You Are the Bank
              </div>

              <div
                style={{
                  marginTop: 38,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                <div
                  style={{
                    flex: 1,
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid #FFFFFF`,
                    padding: "20px 14px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      color: NBE_COLORS.muted,
                    }}
                  >
                    NOV 1
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 34,
                      fontWeight: 700,
                      color: NBE_COLORS.ink,
                    }}
                  >
                    FAN PAYS
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 40,
                    fontWeight: 700,
                    color: NBE_COLORS.red,
                  }}
                >
                  →
                </div>
                <div
                  style={{
                    flex: 1,
                    backgroundColor: NBE_COLORS.red,
                    border: `3px solid #FFFFFF`,
                    padding: "20px 14px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      color: "#FFFFFF",
                    }}
                  >
                    9 MONTHS LATER
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 34,
                      fontWeight: 700,
                      color: "#FFFFFF",
                    }}
                  >
                    SHOW DAY
                  </div>
                </div>
              </div>

              <div
                style={{
                  marginTop: 30,
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 52,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  transform: "rotate(-1.5deg)",
                }}
              >
                0% interest customer float
              </div>
            </div>
            <PhotoCutout
              src="media/ep05/concert_ticket_cutout.png"
              x={345}
              y={880}
              width={270}
              rotationDeg={4}
              startFrame={4}
            />
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 2: balance_sheet — cash B-roll (94f) -> ThermalReceipt (79f) -> accounting B-roll (92f) -> Crimson sum (80f) */}
      <Sequence from={bSheet.startFrame} durationInFrames={bsA}>
        <VerticalFullBleedBroll
          src="media/ep05/broll/broll_10_cash_bills.mp4"
          kicker="SEPT 30, 2026 · FORM 10-Q"
          headline="$4.41B PREPAID"
          markerSub="deferred future events"
          startFrom={0}
          durationFrames={bsA}
          brightness={1.06}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bSheet.startFrame + bsA} durationInFrames={bsB}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk drift>
            <ThermalReceipt
              header="Q3-26 BALANCE SHEET"
              subHeader="LYV FORM 10-Q · FLOAT AUDIT"
              items={[
                {
                  label: "DEFERRED REV",
                  price: "$4.41B",
                  sublabel: "prepaid tickets & future events",
                },
                {
                  label: "CLIENT A/P",
                  price: "$3.19B",
                  sublabel: "owed to venues, artists & teams",
                },
                {
                  label: "TOTAL FLOAT",
                  price: "$7.60B",
                  sublabel: "customer & client cash held",
                },
                {
                  label: "EQUITY",
                  price: "$0.46B",
                  sublabel: "stockholders' equity ($457M)",
                  muted: true,
                },
              ]}
              footer="FLOAT IS 16.6× BOOK EQUITY"
              highlightIndex={2}
              highlightStartFrame={18}
              circleIndex={2}
              circleStartFrame={22}
              printStartFrame={-6}
              framesPerLine={4}
              x={SAFE_9X16.left + 48}
              y={395}
              width={720}
              rotationDeg={-1.1}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={bSheet.startFrame + bsA + bsB} durationInFrames={bsC}>
        <VerticalFullBleedBroll
          src="media/ep05/broll/broll_09_accounting_desk.mp4"
          kicker="CLIENT ACCOUNTS PAYABLE"
          headline="+$3.19B OWED"
          markerSub="to venues & sports teams"
          startFrom={10}
          durationFrames={bsC}
          brightness={1.06}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bSheet.startFrame + bsA + bsB + bsC} durationInFrames={bsD}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 405,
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
                color: "#FFFFFF",
              }}
            >
              Q3-26 · INTEREST-FREE FLOAT
            </div>
            <div
              style={{
                marginTop: 34,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 24,
              }}
            >
              <div
                style={{
                  backgroundColor: "rgba(17,17,17,0.22)",
                  border: "3px solid #FFFFFF",
                  padding: "18px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 42, fontWeight: 700, color: "#FFFFFF" }}>
                  $4.41B
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 700, color: "#FFFFFF", marginTop: 4 }}>
                  DEFERRED
                </div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 54, fontWeight: 900, color: "#FFFFFF" }}>+</div>
              <div
                style={{
                  backgroundColor: "rgba(17,17,17,0.22)",
                  border: "3px solid #FFFFFF",
                  padding: "18px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 42, fontWeight: 700, color: "#FFFFFF" }}>
                  $3.19B
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 700, color: "#FFFFFF", marginTop: 4 }}>
                  CLIENT A/P
                </div>
              </div>
            </div>
            <div
              style={{
                marginTop: 34,
                fontFamily: NBE_FONTS.serif,
                fontSize: 142,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 0.94,
                letterSpacing: -4,
              }}
            >
              = $7.60B
            </div>
            <div
              style={{
                marginTop: 22,
                fontFamily: NBE_FONTS.hand,
                fontSize: 54,
                fontWeight: 700,
                color: "#FFFFFF",
                transform: "rotate(-1.8deg)",
              }}
            >
              held before the show even starts
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Beat 3: ratio_slam — [SILENCE DIP] -> 3D float_vault (88f) -> charts B-roll (90f) -> Ink stamp (75f) */}
      <Sequence from={bRatio.startFrame} durationInFrames={rsA}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={8}>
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
                mode="float_vault"
                width={1080}
                height={820}
                zoomScale={1.08}
                showCallouts={false}
                sweepDurationFrames={rsA}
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
                Q3-26 · FORM 10-Q VAULT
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
                $7.60B Customer Float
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
                { text: "$7.60B / 16.6×", accent: true },
                { text: "DEFERRED $4.41B" },
                { text: "EQUITY $0.46B" },
              ].map((p) => (
                <div
                  key={p.text}
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 20,
                    fontWeight: 700,
                    letterSpacing: 0.8,
                    color: p.accent ? "#FFFFFF" : NBE_COLORS.ink,
                    backgroundColor: p.accent ? NBE_COLORS.red : "rgba(255,255,255,0.96)",
                    border: `2.5px solid ${NBE_COLORS.ink}`,
                    padding: "10px 16px",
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
      <Sequence from={bRatio.startFrame + rsA} durationInFrames={rsB}>
        <VerticalFullBleedBroll
          src="media/ep05/broll/broll_08_office_charts.mp4"
          kicker="FLOAT VS STOCKHOLDER EQUITY"
          headline="NEARLY 17×"
          markerSub="$7.60B vs $0.46B"
          startFrom={12}
          durationFrames={rsB}
          brightness={1.06}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bRatio.startFrame + rsA + rsB} durationInFrames={rsC}>
        <BeatTransitionWrap kind="redMarker" durationFrames={9}>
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
                Q3-26 · BALANCE SHEET RATIO
              </div>
              <div
                style={{
                  marginTop: 16,
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 56,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.0,
                }}
              >
                Float Dwarfs Equity
              </div>
            </div>
            <ForensicStamp
              topLabel="Q3-26 · FORM 10-Q"
              text="16.6× EQUITY"
              subLabel="$7.60B FLOAT / $0.46B EQUITY"
              startFrame={6}
              x={SAFE_9X16.left + Math.round((SAFE_9X16.width - 560) / 2)}
              y={645}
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
                fontSize: 52,
                fontWeight: 700,
                color: "#FFFFFF",
                transform: "rotate(-1.6deg)",
              }}
            >
              interest-free fan financing
            </div>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 4: interest_kicker — cash B-roll (83f) -> Paper stat (78f) -> Crimson follow CTA (70f) */}
      <Sequence from={bKicker.startFrame} durationInFrames={ikA}>
        <VerticalFullBleedBroll
          src="media/ep05/broll/broll_10_cash_bills.mp4"
          kicker="FY2025 HEADLINE CASH"
          headline="$150M INTEREST"
          markerSub="in interest income alone"
          startFrom={95}
          durationFrames={ikA}
          brightness={1.08}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bKicker.startFrame + ikA} durationInFrames={ikB}>
        <VerticalStatCard
          kicker="FY2025 FORM 10-K · INTEREST INCOME"
          bigNumber="$150M"
          unitLabel="Interest on Headline Cash Alone"
          subNote="1.75× Concerts GAAP OI ($85.5M)"
          tickerText="INTEREST INCOME · FY2025 FORM 10-K · "
          circle
          top={465}
          durationFrames={ikB}
        />
      </Sequence>
      <Sequence from={bKicker.startFrame + ikA + ikB} durationInFrames={ikC}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 380,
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
                width: 156,
                height: 156,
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
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 0.98,
              }}
            >
              More Forensic Filings
            </div>
            <div
              style={{
                marginTop: 26,
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                border: "3.5px solid #FFFFFF",
                padding: "14px 26px",
                fontFamily: NBE_FONTS.condensed,
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: 1.2,
                boxShadow: "6px 6px 0px #111316",
              }}
            >
              FOLLOW · NOT BORING ECONOMICS
            </div>
            <div
              style={{
                marginTop: 28,
                fontFamily: NBE_FONTS.mono,
                fontSize: 17,
                fontWeight: 700,
                color: "#FFFFFF",
                letterSpacing: 0.8,
              }}
            >
              Educational analysis · FY25 10-K &amp; Q3-26 10-Q
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · EP05 SHORT 2" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
