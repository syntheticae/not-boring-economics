import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  buildBeatSfx,
  getBeat,
  getEp03Chapter,
  sliceSubShots,
  wordCueLocal,
} from "./chapterHelpers";

const CH01 = getEp03Chapter("ch01");
const B1 = getBeat(CH01, "open_runway");
const B2 = getBeat(CH01, "paradox_split");
const B3 = getBeat(CH01, "amex_check_slam");

const S1 = sliceSubShots(B1, 145);
const S2 = sliceSubShots(B2, 145);
const S3 = sliceSubShots(B3, 145);

/** Exact sum of fullbleed & split B-roll <Sequence> durations in ch01 (101+124+139+116+79+99+75+127+75+102+84+106 = 1227f / 2273f = 54.0%). */
export const brollDurationFrames = 1227;

/** Small reusable kinetic badge for the cold-open PriceTagParadoxSplit cards. */
const ParadoxBadge: React.FC<{
  tag: string;
  figure: string;
  sub: string;
  accent?: boolean;
  align?: "left" | "right";
  startFrame: number;
}> = ({ tag, figure, sub, accent = false, align = "left", startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.78 },
  });
  const ty = interpolate(p, [0, 1], [48, 0]);
  return (
    <div
      style={{
        backgroundColor: accent ? NBE_COLORS.red : "rgba(253,253,251,0.97)",
        border: `4px solid ${accent ? "#FFFFFF" : NBE_COLORS.ink}`,
        padding: "18px 28px 20px 28px",
        boxShadow: "0 20px 44px rgba(17,17,17,0.34)",
        textAlign: align,
        transform: `translateY(${ty.toFixed(1)}px) scale(${(0.92 + p * 0.08).toFixed(3)})`,
        opacity: Math.min(1, p * 1.6),
      }}
    >
      <div
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: 2.2,
          color: accent ? "rgba(255,255,255,0.88)" : NBE_COLORS.muted,
        }}
      >
        {tag}
      </div>
      <div
        style={{
          fontFamily: NBE_FONTS.condensed,
          fontSize: 82,
          fontWeight: 700,
          lineHeight: 0.94,
          color: accent ? "#FFFFFF" : NBE_COLORS.ink,
          marginTop: 6,
          letterSpacing: -1,
        }}
      >
        {figure}
      </div>
      <div
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 17,
          fontWeight: 700,
          color: accent ? "#FFD43B" : NBE_COLORS.red,
          marginTop: 6,
        }}
      >
        {sub}
      </div>
    </div>
  );
};

/** Animated diagonal crack divider used on beat 3 opening. */
const SplitCrack: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <path
        d="M 1020 0 L 945 270 L 995 470 L 915 740 L 955 1080"
        fill="none"
        stroke={NBE_COLORS.red}
        strokeWidth={10}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - p}
      />
    </svg>
  );
};

/**
 * EP03 Chapter 1 — Cold Open (`PriceTagParadoxSplit` archetype, 2273f / 75.77s).
 * Beats: open_runway (364f), paradox_split (684f), amex_check_slam (1225f).
 *
 * All numbers strictly verified against `data/ep03_sources.md` (DAL FY25 10-K, Q3 26 10-Q).
 * Non-10-K framing ("Credit card banks with wings") explicitly labeled as Wall Street commentary.
 */
export const Ep03Ch01ColdOpen: React.FC = () => {
  const s1Cue299 = wordCueLocal(CH01, B1, "ninety", 40);
  const s3CueEight = wordCueLocal(CH01, B3, "eight", 235);
  const s3CueSix = wordCueLocal(CH01, B3, "six", 680);

  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.4, durationFrames: 18 },
    { frame: 20, src: "audio/sfx/shutter-modern.wav", volume: 0.34, durationFrames: 16 },
    { frame: 32, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.38, durationFrames: 20 },
    { frame: B1.startFrame + S1[1].startFrame + 8, src: "audio/sfx/paper_snap.wav", volume: 0.32, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + Math.min(24, s1Cue299 % 40), src: "audio/sfx/sfx_punch_hit.wav", volume: 0.38, durationFrames: 20 },
    { frame: B2.startFrame + 6, src: "audio/sfx/seismic_impact.wav", volume: 0.36, durationFrames: 26 },
    { frame: B2.startFrame + S2[1].startFrame + 16, src: "audio/sfx/paper_snap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[3].startFrame + 6, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.3, durationFrames: 26 },
    { frame: B2.startFrame + S2[4].startFrame + 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.42, durationFrames: 20 },
    { frame: B2.startFrame + S2[6].startFrame + 12, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.36, durationFrames: 38 },
    { frame: B3.startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.44, durationFrames: 28 },
    { frame: B3.startFrame + S3[2].startFrame + 4, src: "audio/sfx/seismic_impact.wav", volume: 0.4, durationFrames: 26 },
    { frame: B3.startFrame + S3[2].startFrame + 18, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.34, durationFrames: 26 },
    { frame: B3.startFrame + S3[3].startFrame + 24, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.42, durationFrames: 20 },
    { frame: B3.startFrame + S3[6].startFrame + 8, src: "audio/sfx/shutter-modern.wav", volume: 0.34, durationFrames: 16 },
    { frame: B3.startFrame + S3[6].startFrame + Math.min(34, s3CueSix % 45), src: "audio/sfx/sfx_cha_ching.wav", volume: 0.32, durationFrames: 26 },
    { frame: B3.startFrame + S3[8].startFrame + 10, src: "audio/sfx/paper_snap.wav", volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[10].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.4, durationFrames: 42 },
    { frame: B3.startFrame + S3[10].startFrame + 56, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.38, durationFrames: 22 },
    { frame: B3.startFrame + S3[11].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.38, durationFrames: 26 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc={CH01.bgmSrc}
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.125}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 943, endFrame: 959, fadeFrames: 5 }, // Before "$29/pax"
          { startFrame: 1266, endFrame: 1282, fadeFrames: 5 }, // Before "$8.2B"
          { startFrame: 1709, endFrame: 1726, fadeFrames: 5 }, // Before "$6.9B"
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: open_runway (364f) — PriceTagParadoxSplit ==================== */}
      {/* S1[0]: 0..101f — Full-bleed sunlit ANA widebody + $299 Ticket vs $8.2B Check */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_01_takeoff.mp4"
          mode="fullbleed"
          kicker="EXHIBIT A  ·  DELTA FY2025 FORM 10-K"
          brightness={1.08}
          contrast={1.07}
          saturate={1.1}
        >
          {/* Crisp top-right kinetic marker hook (safe top >= 96px) */}
          <div
            style={{
              position: "absolute",
              left: 88,
              top: 144,
              fontFamily: NBE_FONTS.hand,
              fontSize: 82,
              fontWeight: 700,
              color: "#FFFFFF",
              lineHeight: 0.94,
              transform: "rotate(-2deg)",
              textShadow: "0 8px 28px rgba(17,17,17,0.78)",
            }}
          >
            <RedPenWrap
              mode="underline"
              startFrame={16}
              durationFrames={12}
              color="#FFD43B"
              strokeWidth={7}
              padX={8}
              padY={4}
            >
              Which business actually pays?
            </RedPenWrap>
          </div>

          {/* Left: Boarding Pass Cutout ($299 TICKET) */}
          <PhotoCutout
            src="media/ep03/boarding_pass_cutout.png"
            x={88}
            y={308}
            width={610}
            startFrame={4}
            rotationDeg={-4.5}
            stickerBorderPx={9}
            zIndex={12}
          />
          <div style={{ position: "absolute", left: 108, top: 656, width: 470, zIndex: 14 }}>
            <ParadoxBadge
              tag="WHAT YOU PAID"
              figure="$299 TICKET"
              sub="ROW 32B · MIDDLE SEAT"
              startFrame={10}
            />
          </div>

          {/* Center VS divider pill */}
          <div
            style={{
              position: "absolute",
              left: 912,
              top: 476,
              width: 96,
              height: 96,
              borderRadius: "50%",
              backgroundColor: NBE_COLORS.ink,
              border: "4px solid #FFFFFF",
              color: "#FFFFFF",
              fontFamily: NBE_FONTS.mono,
              fontSize: 32,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 18px 36px rgba(17,17,17,0.4)",
              zIndex: 20,
            }}
          >
            VS
          </div>

          {/* Right: Gold Card Cutout ($8.2B CHECK) */}
          <PhotoCutout
            src="media/ep03/gold_card_cutout.png"
            x={1320}
            y={260}
            width={430}
            startFrame={14}
            rotationDeg={5.5}
            stickerBorderPx={10}
            zIndex={12}
          />
          <div style={{ position: "absolute", left: 1290, top: 656, width: 540, zIndex: 14 }}>
            <ParadoxBadge
              tag="AMEX REMUNERATION · FY25"
              figure="$8.2B CHECK"
              sub="CASH FROM CREDIT CARDS"
              accent
              align="right"
              startFrame={20}
            />
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* S1[1]: 101..225f — Split sky cruise + "$200M aluminum tube" */}
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_12_sky_cruise.mp4"
          mode="split"
          side="left"
          kicker="HARDWARE REALITY"
          markerNote="Expensive aluminum."
          brightness={1.08}
          contrast={1.06}
          saturate={1.08}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 72, top: 144 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: 2.4,
                  color: NBE_COLORS.red,
                }}
              >
                WHAT YOU THINK YOU BOUGHT
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 122,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 0.96,
                  marginTop: 18,
                }}
              >
                <RedPenWrap
                  mode="circle"
                  startFrame={36}
                  durationFrames={12}
                  color={NBE_COLORS.red}
                  strokeWidth={7}
                  padX={22}
                  padY={10}
                >
                  $200M
                </RedPenWrap>
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 28,
                  fontWeight: 700,
                  color: NBE_COLORS.inkSoft,
                  marginTop: 28,
                }}
              >
                PRESSURIZED ALUMINUM TUBE
              </div>
              <PhotoCutout
                src="media/nbe/airplane_card_cutout.png"
                x={0}
                y={404}
                width={560}
                startFrame={8}
                rotationDeg={-2.5}
                stickerBorderPx={8}
              />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 642,
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 56,
                  fontWeight: 700,
                  color: NBE_COLORS.red,
                  transform: "rotate(-2deg)",
                }}
              >
                Wait until you check the ledger.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* S1[2]: 225..364f — Full-bleed cabin B-roll + Row 32 middle seat */}
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_02_cabin.mp4"
          mode="fullbleed"
          kicker="ECONOMY CABIN  ·  ROW 32"
          brightness={1.14}
          contrast={1.08}
          saturate={1.08}
        >
          <PhotoCutout
            src="media/ep03/boarding_pass_cutout.png"
            x={1160}
            y={220}
            width={630}
            startFrame={6}
            rotationDeg={4}
            stickerBorderPx={10}
          />
          <div
            style={{
              position: "absolute",
              left: 88,
              top: 430,
              backgroundColor: "rgba(253,253,251,0.97)",
              border: `4px solid ${NBE_COLORS.ink}`,
              padding: "28px 50px 32px 50px",
              boxShadow: "0 26px 52px rgba(17,17,17,0.32)",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: 2.2,
                color: NBE_COLORS.muted,
              }}
            >
              CRAMPED MIDDLE SEAT · SEAT 32B
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: 128,
                fontWeight: 800,
                color: NBE_COLORS.ink,
                lineHeight: 0.96,
                marginTop: 14,
              }}
            >
              <RedPenWrap
                mode="circle"
                startFrame={22}
                durationFrames={12}
                color={NBE_COLORS.red}
                strokeWidth={7}
                padX={22}
                padY={8}
              >
                $299
              </RedPenWrap>
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.hand,
                fontSize: 54,
                fontWeight: 700,
                color: NBE_COLORS.red,
                marginTop: 14,
                transform: "rotate(-1.8deg)",
              }}
            >
              Is that where the profit actually lives?
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: paradox_split (684f) ==================== */}
      {/* S2[0]: 364..462f — Graph paper: Slam open Delta FY25 Form 10-K */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[0].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 120, bottom: 88, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div
                style={{
                  width: 1420,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                  padding: "62px 76px",
                  transform: "rotate(-1deg)",
                  boxShadow: "0 34px 70px rgba(17,17,17,0.18)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    borderBottom: `3px solid ${NBE_COLORS.ink}`,
                    paddingBottom: 20,
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 19,
                    fontWeight: 700,
                    letterSpacing: 2.4,
                    color: NBE_COLORS.muted,
                  }}
                >
                  <span>UNITED STATES SEC  ·  CIK 0000027904</span>
                  <span>ACCESSION 0000027904-26-000013</span>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 126,
                    fontWeight: 700,
                    color: NBE_COLORS.ink,
                    lineHeight: 0.94,
                    marginTop: 42,
                    letterSpacing: -1,
                  }}
                >
                  FORM 10-K{" "}
                  <RedPenWrap
                    mode="circle"
                    startFrame={18}
                    durationFrames={12}
                    color={NBE_COLORS.red}
                    strokeWidth={8}
                    padX={22}
                    padY={8}
                  >
                    AUDITED
                  </RedPenWrap>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.serif,
                    fontSize: 58,
                    fontWeight: 700,
                    color: NBE_COLORS.inkSoft,
                    marginTop: 26,
                  }}
                >
                  Delta Air Lines, Inc. (DAL) — FY2025
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 44,
                    marginTop: 40,
                    paddingTop: 24,
                    borderTop: `1.5px solid ${NBE_COLORS.ruleStrong}`,
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 22,
                    fontWeight: 600,
                    color: NBE_COLORS.muted,
                  }}
                >
                  <span>YEAR ENDED: DEC 31, 2025</span>
                  <span>FILED: FEB 11, 2026</span>
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S2[1]: 462..578f — Split airport right + 103,000 employees */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_03_airport.mp4"
          mode="split"
          side="right"
          kicker="DELTA SCALE · FY2025"
          markerNote="Massive operation."
          brightness={1.08}
          contrast={1.05}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 82, right: 64, top: 200 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  letterSpacing: 2.5,
                  color: NBE_COLORS.red,
                }}
              >
                YEAR-END WORKFORCE (FTEs)
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 138,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 0.96,
                  letterSpacing: -3,
                  marginTop: 18,
                }}
              >
                <AnimatedNumberRoll
                  from={0}
                  to={103000}
                  startFrame={24}
                  durationFrames={28}
                  decimals={0}
                />
              </div>
              <div style={{ width: 520, height: 7, backgroundColor: NBE_COLORS.ink, marginTop: 28 }} />
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 23,
                  fontWeight: 600,
                  color: NBE_COLORS.inkSoft,
                  marginTop: 26,
                  lineHeight: 1.45,
                }}
              >
                Pilots, crew, mechanics & ground staff
                <br />
                approx. full-time equivalents · FY2025 10-K
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 58,
                  fontWeight: 700,
                  color: NBE_COLORS.red,
                  marginTop: 34,
                  transform: "rotate(-2deg)",
                }}
              >
                Global airline payroll.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* S2[2]: 578..657f — Full-bleed boarding B-roll: >200M customers */}
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_11_boarding.mp4"
          mode="fullbleed"
          kicker="CUSTOMERS SERVED  ·  FY2025"
          badgeText=">200 Million"
          badgeSub="Passengers flown in a single year."
          brightness={1.08}
          contrast={1.07}
        />
      </Sequence>

      {/* S2[3]: 657..737f — Crimson slam: $63.364B total revenue */}
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S2[3].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.06}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 156 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 3.4,
                  color: "rgba(255,255,255,0.88)",
                }}
              >
                DELTA AIR LINES · FY2025 TOTAL OPERATING REVENUE
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 238,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  lineHeight: 0.9,
                  marginTop: 26,
                  letterSpacing: -2,
                }}
              >
                <AnimatedNumberRoll
                  from={0}
                  to={63.364}
                  startFrame={2}
                  durationFrames={22}
                  decimals={3}
                  prefix="$"
                  suffix="B"
                />
              </div>
              <div style={{ width: "100%", height: 5, backgroundColor: "rgba(255,255,255,0.45)", marginTop: 48 }} />
              <div style={{ display: "flex", gap: 64, marginTop: 38 }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: "rgba(255,255,255,0.8)" }}>FY2024 REVENUE</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 42, fontWeight: 700, color: "#FFFFFF", marginTop: 6 }}>$61.643B</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: "rgba(255,255,255,0.8)" }}>PASSENGERS FLOWN</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 42, fontWeight: 700, color: "#FFFFFF", marginTop: 6 }}>&gt;200M</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: "rgba(255,255,255,0.8)" }}>SOURCE</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 42, fontWeight: 700, color: "#FFD43B", marginTop: 6 }}>FY25 10-K</div>
                </div>
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 66,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  marginTop: 52,
                  transform: "rotate(-1.5deg)",
                }}
              >
                Now watch how much stays as operating profit.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S2[4]: 737..851f — Ink slam: $5.822B operating income (9.2%) */}
      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S2[4].durationFrames} entry="whip-right" fromScale={1.0} toScale={1.05}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 152 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 3.2,
                  color: NBE_COLORS.red,
                }}
              >
                AUDITED OPERATING INCOME  ·  DAL FY2025 FORM 10-K
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 196,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 0.96,
                  letterSpacing: -4,
                  marginTop: 26,
                }}
              >
                <RedPenWrap
                  mode="circle"
                  startFrame={38}
                  durationFrames={12}
                  color={NBE_COLORS.red}
                  strokeWidth={9}
                  padX={32}
                  padY={12}
                >
                  $5.822B
                </RedPenWrap>
              </div>
              {/* Proportional share bar: 9.2% profit vs 90.8% operating costs */}
              <div
                style={{
                  display: "flex",
                  width: "100%",
                  height: 102,
                  marginTop: 64,
                  border: "3px solid rgba(255,255,255,0.45)",
                }}
              >
                <div
                  style={{
                    width: "9.2%",
                    minWidth: 162,
                    backgroundColor: NBE_COLORS.red,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 24,
                    fontWeight: 700,
                    color: "#FFFFFF",
                  }}
                >
                  9.2%
                </div>
                <div
                  style={{
                    flex: 1,
                    backgroundColor: "#26282E",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 36px",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 24,
                    fontWeight: 700,
                    color: NBE_COLORS.barGrey,
                  }}
                >
                  <span>OPERATING EXPENSES (FUEL, LABOR, FLEET)</span>
                  <span>$57.542B  (90.8%)</span>
                </div>
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 24,
                  color: NBE_COLORS.barGrey,
                  marginTop: 34,
                }}
              >
                Net Income: $5.005B &nbsp;·&nbsp; Operating Margin: 9.2% &nbsp;·&nbsp; Best-in-class U.S. peer
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S2[5]: 851..950f — Split cash B-roll left + per-passenger math */}
      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_06_cash.mp4"
          mode="split"
          side="left"
          kicker="UNIT ECONOMICS MATH"
          markerNote="Divide it out."
          brightness={1.08}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 76, right: 72, top: 204 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: 2.4,
                  color: NBE_COLORS.muted,
                }}
              >
                DERIVED ILLUSTRATION (NOT A 10-K LINE)
              </div>
              <div
                style={{
                  marginTop: 36,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "36px 40px",
                  boxShadow: "0 20px 44px rgba(17,17,17,0.14)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 38, fontWeight: 700, color: NBE_COLORS.ink }}>
                  $5,822,000,000
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.muted, marginTop: 6 }}>
                  FY2025 OPERATING INCOME
                </div>
                <div style={{ borderTop: `4px solid ${NBE_COLORS.red}`, margin: "24px 0" }} />
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 38, fontWeight: 700, color: NBE_COLORS.ink }}>
                  200,000,000+
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.muted, marginTop: 6 }}>
                  CUSTOMERS SERVED (FY2025)
                </div>
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 56,
                  fontWeight: 700,
                  color: NBE_COLORS.red,
                  marginTop: 34,
                  transform: "rotate(-2deg)",
                }}
              >
                Do the division...
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* S2[6]: 950..1048f — Graph paper: ~$29/pax operating profit receipt */}
      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[6].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <ThermalReceipt
              header="DELTA AIR LINES (DAL)"
              subHeader="FY2025 DERIVED PER-PASSENGER AUDIT"
              items={[
                { label: "Total Revenue", price: "$63.364B", sublabel: "FY2025 Form 10-K" },
                { label: "Operating Income", price: "$5.822B", sublabel: "9.2% operating margin" },
                { label: "Customers Served", price: ">200M", sublabel: "FY2025 10-K scale" },
                { label: "Profit / Passenger", price: "~$29", sublabel: "Derived: $5.822B ÷ 200M" },
              ]}
              highlightIndex={3}
              highlightStartFrame={10}
              circleIndex={3}
              circleStartFrame={16}
              printStartFrame={0}
              framesPerLine={6}
              x={116}
              y={128}
              width={720}
              rotationDeg={-1.8}
              footer="DERIVED ARITHMETIC — NOT A PRINTED LINE"
            />
            <div style={{ position: "absolute", left: 952, top: 184, width: 880 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: 2.6,
                  color: NBE_COLORS.red,
                }}
              >
                OPERATING PROFIT PER TRAVELER
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 196,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 0.94,
                  marginTop: 18,
                }}
              >
                <RedPenWrap
                  mode="circle"
                  startFrame={14}
                  durationFrames={12}
                  color={NBE_COLORS.red}
                  strokeWidth={8}
                  padX={28}
                  padY={10}
                >
                  ~$29
                </RedPenWrap>
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 64,
                  fontWeight: 700,
                  color: NBE_COLORS.red,
                  marginTop: 32,
                  transform: "rotate(-2deg)",
                }}
              >
                Roughly one dinner at the airport.
              </div>
            </div>
            <PhotoCutout
              src="media/ep03/boarding_pass_cutout.png"
              x={1110}
              y={612}
              width={610}
              startFrame={10}
              rotationDeg={3}
              stickerBorderPx={9}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: amex_check_slam (1225f) ==================== */}
      {/* S3[0]: 1048..1181f — Ink crack: "Flip one section deeper..." */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <SplitCrack startFrame={62} />
          <MultiAngleShotDirector durationFrames={S3[0].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.06}>
            <div style={{ position: "absolute", left: 88, top: 230, width: 780 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: 3,
                  color: NBE_COLORS.red,
                }}
              >
                NOW FLIP ONE SECTION DEEPER
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 106,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 0.96,
                  marginTop: 22,
                }}
              >
                Watch the whole{" "}
                <RedPenWrap
                  mode="strike"
                  startFrame={78}
                  durationFrames={12}
                  color={NBE_COLORS.red}
                  strokeWidth={10}
                  padX={10}
                  padY={4}
                >
                  illusion
                </RedPenWrap>{" "}
                break.
              </div>
            </div>
            <PhotoCutout
              src="media/ep03/gold_card_cutout.png"
              x={1180}
              y={248}
              width={520}
              startFrame={26}
              rotationDeg={7}
              stickerBorderPx={11}
            />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S3[1]: 1181..1256f — Full-bleed daylight shopping/card swipe */}
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_05_shopping.mp4"
          mode="fullbleed"
          kicker="LOYALTY PARTNER  ·  AMERICAN EXPRESS"
          badgeText="Same Exact Year"
          badgeSub="Everyday card swipes — far from the runway."
          brightness={1.08}
          contrast={1.07}
        />
      </Sequence>

      {/* S3[2]: 1256..1354f — Crimson slam: $8.2B Amex Cash Remuneration */}
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S3[2].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.06}>
            <div style={{ position: "absolute", left: 88, top: 146, width: 1120 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 3.2,
                  color: "rgba(255,255,255,0.9)",
                }}
              >
                AMEX CASH REMUNERATION  ·  FY2025 FORM 10-K
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 274,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  lineHeight: 0.88,
                  marginTop: 22,
                  letterSpacing: -3,
                }}
              >
                <RedPenWrap
                  mode="underline"
                  startFrame={Math.max(12, Math.min(34, s3CueEight % 50))}
                  durationFrames={12}
                  color="#FFFFFF"
                  strokeWidth={11}
                  padX={6}
                  padY={4}
                >
                  $8.2B
                </RedPenWrap>
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 34,
                  fontWeight: 700,
                  color: "#FFD43B",
                  marginTop: 34,
                }}
              >
                +11% YoY &nbsp;·&nbsp; SKYMILES CO-BRAND CARDS
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 66,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  marginTop: 26,
                  transform: "rotate(-1.5deg)",
                }}
              >
                More cash than Delta&apos;s entire operating profit.
              </div>
            </div>
            <PhotoCutout
              src="media/ep03/gold_card_cutout.png"
              x={1290}
              y={260}
              width={490}
              startFrame={6}
              rotationDeg={-6}
              stickerBorderPx={11}
            />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S3[3]: 1354..1481f — Split Bank HQ right + ~$41/pax Amex */}
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_09_bank_hq.mp4"
          mode="split"
          side="right"
          kicker="PER-PASSENGER COMPARISON"
          markerNote="Flip the ratio."
          brightness={1.08}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 74, right: 64, top: 162 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: 2.2,
                  color: NBE_COLORS.muted,
                }}
              >
                DERIVED PER 200M+ CUSTOMERS (FY2025)
              </div>
              <div
                style={{
                  marginTop: 30,
                  border: `2px solid ${NBE_COLORS.ruleStrong}`,
                  backgroundColor: NBE_COLORS.receipt,
                  padding: "26px 32px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, color: NBE_COLORS.muted }}>
                  TOTAL OPERATING PROFIT / PAX
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 6 }}>
                  ~$29
                </div>
              </div>
              <div
                style={{
                  marginTop: 26,
                  border: `3.5px solid ${NBE_COLORS.red}`,
                  backgroundColor: "#FFF8F7",
                  padding: "26px 32px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, color: NBE_COLORS.red }}>
                  AMEX CASH REMUNERATION / PAX
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 96, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 8 }}>
                  <RedPenWrap
                    mode="circle"
                    startFrame={58}
                    durationFrames={12}
                    color={NBE_COLORS.red}
                    strokeWidth={6}
                    padX={20}
                    padY={6}
                  >
                    ~$41
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, color: NBE_COLORS.muted, marginTop: 14 }}>
                  Derived: $8.2B ÷ 200M (not net income line)
                </div>
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* S3[4]: 1481..1586f — Graph paper: MarkerChart $29 vs $41 (+$12 gap) */}
      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[4].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, top: 158, width: 700 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: 2.6,
                  color: NBE_COLORS.red,
                }}
              >
                THE $12 PER-SEAT GAP
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 96,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 0.96,
                  marginTop: 18,
                }}
              >
                <RedPenWrap mode="circle" startFrame={12} durationFrames={12} color={NBE_COLORS.red} strokeWidth={7} padX={20} padY={8}>
                  +$12
                </RedPenWrap>{" "}
                per seat.
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 58,
                  fontWeight: 700,
                  color: NBE_COLORS.red,
                  marginTop: 34,
                  transform: "rotate(-2deg)",
                }}
              >
                Amex cash beats Delta&apos;s entire operating profit per traveler.
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 16,
                  color: NBE_COLORS.muted,
                  marginTop: 42,
                  lineHeight: 1.5,
                }}
              >
                Note: Cash remuneration includes multi-year
                <br />
                marketing &amp; deferred loyalty revenue.
              </div>
            </div>
            <MarkerChart
              title="Per-Passenger Comparison ($)"
              subtitle="Derived from DAL FY2025 10-K ÷ 200M+ customers"
              x={868}
              y={144}
              width={960}
              height={760}
              startFrame={4}
              maxValue={50}
              data={[
                { label: "Op Profit / Pax", value: 29, displayValue: "~$29" },
                { label: "Amex Cash / Pax", value: 41, displayValue: "~$41", isRed: true },
              ]}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S3[5]: 1586..1661f — Full-bleed ledger footage: 9M 2026 Q3 10-Q */}
      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_10_ledger.mp4"
          mode="fullbleed"
          kicker="Q3 2026 FORM 10-Q  ·  9M ENDED SEP 30, 2026"
          badgeText="It Accelerated"
          badgeSub="Check the first nine months of 2026."
          brightness={1.08}
          contrast={1.07}
        />
      </Sequence>

      {/* S3[6]: 1661..1763f — Split piggy bank left + $6.9B (+14% YoY) */}
      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_04_piggy_bank.mp4"
          mode="split"
          side="left"
          kicker="9M 2026 AMEX CHECK"
          markerNote="Still climbing."
          brightness={1.09}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 74, right: 64, top: 192 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  letterSpacing: 2.4,
                  color: NBE_COLORS.red,
                }}
              >
                AMEX REMUNERATION · 9M 2026
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 162,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 0.94,
                  letterSpacing: -3,
                  marginTop: 18,
                }}
              >
                <RedPenWrap
                  mode="circle"
                  startFrame={58}
                  durationFrames={12}
                  color={NBE_COLORS.red}
                  strokeWidth={7}
                  padX={24}
                  padY={10}
                >
                  <AnimatedNumberRoll
                    from={0}
                    to={6.9}
                    startFrame={36}
                    durationFrames={22}
                    decimals={1}
                    prefix="$"
                    suffix="B"
                  />
                </RedPenWrap>
              </div>
              <div
                style={{
                  display: "inline-block",
                  marginTop: 34,
                  backgroundColor: NBE_COLORS.red,
                  color: "#FFFFFF",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 30,
                  fontWeight: 700,
                  padding: "10px 22px",
                }}
              >
                +14% YoY
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 56,
                  fontWeight: 700,
                  color: NBE_COLORS.ink,
                  marginTop: 32,
                  transform: "rotate(-2deg)",
                }}
              >
                Three quarters in — already $6.9B.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* S3[7]: 1763..1883f — Graph paper: 9M26 Amex $6.9B vs Op Inc $3.819B */}
      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[7].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, top: 152, width: 690 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: 2.6,
                  color: NBE_COLORS.red,
                }}
              >
                9M 2026 REALITY CHECK
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 82,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  lineHeight: 0.98,
                  marginTop: 18,
                }}
              >
                1.8× Delta&apos;s operating profit.
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 22,
                  color: NBE_COLORS.inkSoft,
                  marginTop: 28,
                  lineHeight: 1.55,
                }}
              >
                9M 2026 Revenue: $55.797B
                <br />
                9M 2026 Op Income: $3.819B
                <br />
                9M 2026 Amex Cash: $6.9B (+14%)
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 58,
                  fontWeight: 700,
                  color: NBE_COLORS.red,
                  marginTop: 28,
                  transform: "rotate(-2deg)",
                }}
              >
                Q3 2026 Form 10-Q.
              </div>
            </div>
            <MarkerChart
              title="Delta 9M 2026 ($B)"
              subtitle="Operating Income vs. Amex Cash Remuneration"
              x={868}
              y={144}
              width={960}
              height={760}
              startFrame={4}
              maxValue={8}
              seed={71}
              data={[
                { label: "9M26 Op Income", value: 3.819, displayValue: "$3.82B" },
                { label: "9M26 Amex Cash", value: 6.9, displayValue: "$6.9B", isRed: true },
              ]}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S3[8]: 1883..1967f — Full-bleed takeoff (startFrom 90) introducing quote */}
      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_01_takeoff.mp4"
          startFrom={90}
          mode="fullbleed"
          kicker="INDUSTRY COMMENTARY"
          badgeText="“Banks with Wings”"
          badgeSub="What Wall Street commentators sometimes call them."
          brightness={1.08}
          contrast={1.07}
        />
      </Sequence>

      {/* S3[9]: 1967..2058f — Ink card: explicit Commentary attribution */}
      <Sequence from={B3.startFrame + S3[9].startFrame} durationInFrames={S3[9].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[9].durationFrames} entry="whip-right" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 158, textAlign: "center" }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: 3.2,
                  color: NBE_COLORS.red,
                }}
              >
                DISTINCTION MATTERS
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 98,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 1.02,
                  marginTop: 32,
                  maxWidth: 1500,
                  marginLeft: "auto",
                  marginRight: "auto",
                }}
              >
                &ldquo;Credit card banks with wings&rdquo;
              </div>
              <div
                style={{
                  display: "inline-block",
                  marginTop: 34,
                  border: "2.5px solid rgba(255,255,255,0.45)",
                  padding: "12px 28px",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#FFD43B",
                  letterSpacing: 1.4,
                }}
              >
                &mdash; Wall Street commentary, not a 10-K line
              </div>
              <div style={{ position: "relative", height: 340, marginTop: 36 }}>
                <PhotoCutout
                  src="media/nbe/airplane_card_cutout.png"
                  x={290}
                  y={80}
                  width={540}
                  startFrame={6}
                  rotationDeg={-4}
                  stickerBorderPx={9}
                />
                <PhotoCutout
                  src="media/ep03/gold_card_cutout.png"
                  x={980}
                  y={24}
                  width={390}
                  startFrame={12}
                  rotationDeg={5}
                  stickerBorderPx={9}
                />
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* S3[10]: 2058..2167f — Graph paper: Receipt audit summary + Stamp */}
      <Sequence from={B3.startFrame + S3[10].startFrame} durationInFrames={S3[10].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[10].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.04}>
            <ThermalReceipt
              header="FORENSIC FACT CHECK"
              subHeader="DAL FY2025 10-K & Q3 2026 10-Q"
              items={[
                { label: "“Bank w/ wings” nickname", price: "COMMENTARY", sublabel: "Wall Street framing, not a 10-K line" },
                { label: "FY25 Amex Cash Check", price: "$8.2B", sublabel: "+11% YoY remuneration" },
                { label: "FY25 Operating Income", price: "$5.822B", sublabel: "9.2% margin on $63.364B rev" },
                { label: "9M26 Amex Cash Check", price: "$6.9B", sublabel: "+14% YoY (Q3 2026 10-Q)" },
                { label: "9M26 Operating Income", price: "$3.819B", sublabel: "vs $6.9B Amex check" },
              ]}
              highlightIndex={3}
              highlightStartFrame={18}
              circleIndex={3}
              circleStartFrame={28}
              printStartFrame={0}
              framesPerLine={6}
              x={140}
              y={116}
              width={780}
              rotationDeg={-1.4}
              footer="SOURCE: SEC EDGAR PRIMARY FILINGS"
            />
            <ForensicStamp
              topLabel="SOURCE SEPARATION"
              text="FILING vs. COMMENTARY"
              subLabel="NOT AN ACCOUNTING LINE"
              startFrame={22}
              x={1010}
              y={290}
              width={760}
              rotationDeg={5.5}
              color={NBE_COLORS.red}
            />
            <div
              style={{
                position: "absolute",
                left: 1030,
                top: 632,
                width: 720,
                fontFamily: NBE_FONTS.hand,
                fontSize: 60,
                fontWeight: 700,
                color: NBE_COLORS.ink,
                lineHeight: 0.98,
                transform: "rotate(-1.8deg)",
              }}
            >
              Read the numbers once — impossible to unsee.
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* S3[11]: 2167..2273f — Full-bleed sky cruise bridge into Ch02 */}
      <Sequence from={B3.startFrame + S3[11].startFrame} durationInFrames={S3[11].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_12_sky_cruise.mp4"
          startFrom={90}
          mode="fullbleed"
          kicker="NEXT  ·  PART 02: THE FLYING MATH"
          badgeText="Impossible to Unsee"
          badgeSub="First, look at what flying the planes actually costs."
          brightness={1.08}
          contrast={1.07}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
