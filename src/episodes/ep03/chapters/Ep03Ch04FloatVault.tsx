import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AirlineBankDiorama } from "../../../components/nbe/AirlineBankDiorama";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenNote, RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  buildBeatSfx,
  getBeat,
  getEp03Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH04 = getEp03Chapter("ch04");
const B1 = getBeat(CH04, "float_open");
const B2 = getBeat(CH04, "big3_50b");
const B3 = getBeat(CH04, "central_bank");

const S1 = sliceSubShots(B1, 145); // 7 slices: 106, 107, 104, 92, 132, 113, 86
const S2 = sliceSubShots(B2, 145); // 9 slices: 84, 122, 142, 79, 89, 103, 98, 114, 98
const S3 = sliceSubShots(B3, 145); // 13 slices: 103, 109, 98, 77, 142, 91, 77, 114, 119, 103, 104, 103, 103

/** Exact sum of fullbleed & split B-roll <Sequence> durations in ch04 (S1[0,2,3,6]+S2[0,2,7,8]+S3[0,3,4,6,10,12]). */
export const brollDurationFrames = 1432;

const PillBadge: React.FC<{
  text: string;
  bg?: string;
  color?: string;
}> = ({ text, bg = NBE_COLORS.red, color = "#FFFFFF" }) => (
  <div
    style={{
      display: "inline-block",
      backgroundColor: bg,
      color,
      fontFamily: NBE_FONTS.mono,
      fontSize: 18,
      fontWeight: 700,
      letterSpacing: 2.5,
      padding: "9px 18px",
    }}
  >
    {text}
  </div>
);

const VaultCornerOverlays: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 16, stiffness: 145, mass: 0.85 },
  });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Top-left Hero Float Badge */}
      <div
        style={{
          position: "absolute",
          left: 72,
          top: 98,
          backgroundColor: NBE_COLORS.red,
          color: "#FFFFFF",
          border: `3.5px solid ${NBE_COLORS.ink}`,
          padding: "16px 28px",
          boxShadow: "0 14px 30px rgba(17,17,17,0.22)",
          transform: `translateY(${(1 - pop) * -20}px)`,
          opacity: Math.min(1, pop * 1.4),
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.9)" }}>
          BIG THREE ZERO-INTEREST FLOAT
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 700, lineHeight: 0.96, marginTop: 4 }}>
          <AnimatedNumberRoll from={34} to={50.05} startFrame={6} durationFrames={38} decimals={2} prefix="$" suffix="B" />
        </div>
      </div>

      {/* Top-right Breakdown Pill */}
      <div
        style={{
          position: "absolute",
          right: 72,
          top: 102,
          backgroundColor: "rgba(253,253,251,0.96)",
          border: `3px solid ${NBE_COLORS.ink}`,
          padding: "14px 24px",
          fontFamily: NBE_FONTS.mono,
          fontSize: 18,
          fontWeight: 700,
          color: NBE_COLORS.ink,
          boxShadow: "0 12px 26px rgba(17,17,17,0.16)",
        }}
      >
        AAL $17.72B &nbsp;·&nbsp; DAL $16.42B &nbsp;·&nbsp; UAL $15.91B
      </div>

      {/* Bottom-left Source Pill */}
      <div
        style={{
          position: "absolute",
          left: 72,
          bottom: 84,
          backgroundColor: NBE_COLORS.ink,
          color: "#FFFFFF",
          padding: "11px 22px",
          fontFamily: NBE_FONTS.mono,
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: 2.0,
        }}
      >
        DERIVED SUM · FY2025 FORM 10-K LIABILITIES
      </div>

      {/* Bottom-right Rate Pill */}
      <div
        style={{
          position: "absolute",
          right: 72,
          bottom: 84,
          backgroundColor: "rgba(253,253,251,0.96)",
          border: `3px solid ${NBE_COLORS.red}`,
          color: NBE_COLORS.red,
          padding: "11px 22px",
          fontFamily: NBE_FONTS.mono,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 1.8,
        }}
      >
        0.00% INTEREST PAID
      </div>
    </AbsoluteFill>
  );
};

const RepricingArrowFill: React.FC = () => {
  const frame = useCurrentFrame();
  const barW = interpolate(frame, [16, 72], [40, 80], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <div style={{ marginTop: 44 }}>
      <div
        style={{
          width: "100%",
          height: 68,
          backgroundColor: NBE_COLORS.receipt,
          border: `3.5px solid ${NBE_COLORS.ink}`,
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${barW.toFixed(1)}%`,
            backgroundColor: barW > 55 ? NBE_COLORS.red : NBE_COLORS.barGreyDark,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingRight: 22,
            fontFamily: NBE_FONTS.mono,
            fontSize: 24,
            fontWeight: 700,
            color: "#FFFFFF",
          }}
        >
          {Math.round(barW * 1000).toLocaleString("en-US")} MI
        </div>
      </div>
    </div>
  );
};

/**
 * EP03 Chapter 4 — The $50 Billion Zero-Interest Vault (3012f / 100.40s).
 * Beats: float_open, big3_50b, central_bank.
 */
export const Ep03Ch04FloatVault: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: 16, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.30, durationFrames: 24 },
    { frame: B1.startFrame + S1[1].startFrame + 14, src: "audio/sfx/sfx_card_slap.wav", volume: 0.38, durationFrames: 18 },
    { frame: B1.startFrame + S1[4].startFrame + 82, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.42, durationFrames: 18 },
    { frame: B1.startFrame + S1[5].startFrame + 12, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.40, durationFrames: 20 },
    { frame: B2.startFrame + S2[1].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.40, durationFrames: 42 },
    { frame: B2.startFrame + S2[2].startFrame + 76, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.42, durationFrames: 18 },
    { frame: B2.startFrame + S2[3].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.36, durationFrames: 18 },
    { frame: B2.startFrame + S2[5].startFrame + 4, src: "audio/sfx/metal_clank.wav", volume: 0.36, durationFrames: 22 },
    { frame: B2.startFrame + S2[5].startFrame + 46, src: "audio/sfx/seismic_impact.wav", volume: 0.44, durationFrames: 28 },
    { frame: B2.startFrame + S2[6].startFrame + 8, src: "audio/sfx/sub_drop.wav", volume: 0.42, durationFrames: 28 },
    { frame: B2.startFrame + S2[8].startFrame + 32, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.44, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 8, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.42, durationFrames: 22 },
    { frame: B3.startFrame + S3[4].startFrame + 20, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.28, durationFrames: 24 },
    { frame: B3.startFrame + S3[7].startFrame + 32, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.36, durationFrames: 18 },
    { frame: B3.startFrame + S3[8].startFrame + 16, src: "audio/sfx/sub_drop.wav", volume: 0.46, durationFrames: 28 },
    { frame: B3.startFrame + S3[9].startFrame + 16, src: "audio/sfx/switch.wav", volume: 0.38, durationFrames: 16 },
    { frame: B3.startFrame + S3[10].startFrame + 18, src: "audio/sfx/sfx_card_slap.wav", volume: 0.38, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.12}
        bgmOutroVol={0.20}
        silenceDips={[
          { startFrame: B2.startFrame + 550, endFrame: B2.startFrame + 566, fadeFrames: 4 }, // Before "$50.05B"
          { startFrame: B3.startFrame + 898, endFrame: B3.startFrame + 916, fadeFrames: 4 }, // Before "in half"
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: float_open (740f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_04_piggy_bank.mp4"
          mode="fullbleed"
          kicker="THE HIDDEN SECOND ENGINE  ·  CUSTOMER FLOAT"
          brightness={1.22}
          contrast={1.08}
          saturate={1.08}
        >
          <div style={{ position: "absolute", left: 88, top: 430, maxWidth: 1080 }}>
            <PillBadge text="EVEN BETTER THAN HIGH-MARGIN REVENUE" />
            <div
              style={{
                fontFamily: NBE_FONTS.hand,
                fontSize: 98,
                fontWeight: 700,
                color: "#FFFFFF",
                lineHeight: 0.94,
                marginTop: 18,
                transform: "rotate(-2deg)",
                textShadow: "0 8px 26px rgba(17,17,17,0.74)",
              }}
            >
              The Costco trick at 35,000 ft.
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[1].durationFrames} entry="desk-settle" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, top: 132, maxWidth: 860 }}>
              <PillBadge text="NBE CALLBACK  ·  EP01 COSTCO MODEL" bg={NBE_COLORS.ink} />
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 22, lineHeight: 0.98 }}>
                Collect the cash <span style={{ color: NBE_COLORS.red }}>first.</span>
                <br />
                Deliver the product later.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 23, color: NBE_COLORS.muted, marginTop: 28, lineHeight: 1.5 }}>
                Membership fees upfront before one chicken leaves the warmer — same float playbook, scaled to airlines.
              </div>
              <RedPenNote text={"Free working capital!"} x={0} y={540} startFrame={30} fontSize={66} rotationDeg={-2.5} />
            </div>
            <PhotoCutout
              src="media/nbe/chicken_cutout.png"
              x={1130}
              y={170}
              width={480}
              startFrame={8}
              rotationDeg={-4}
              stickerBorderPx={10}
            />
            <PhotoCutout
              src="media/nbe/exec_card_cutout.png"
              x={1240}
              y={565}
              width={460}
              startFrame={20}
              rotationDeg={6}
              stickerBorderPx={10}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_03_airport.mp4"
          mode="fullbleed"
          startFrom={40}
          kicker="ADVANCE CASH TIMING"
          brightness={1.1}
          contrast={1.06}
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              right: 88,
              bottom: 118,
              display: "flex",
              alignItems: "center",
              backgroundColor: "rgba(253,253,251,0.96)",
              border: `4px solid ${NBE_COLORS.ink}`,
              padding: "26px 40px",
              boxShadow: "0 20px 44px rgba(17,17,17,0.28)",
            }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: NBE_COLORS.red }}>DAY 0</div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 700, color: NBE_COLORS.ink }}>BILLIONS COLLECTED</div>
            </div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, color: NBE_COLORS.red, padding: "0 28px" }}>→</div>
            <div style={{ flex: 1, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: NBE_COLORS.muted }}>HOLD PERIOD</div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 700, color: NBE_COLORS.red }}>MONTHS OR YEARS</div>
            </div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, color: NBE_COLORS.ink, padding: "0 28px" }}>→</div>
            <div style={{ flex: 1, textAlign: "right" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: NBE_COLORS.muted }}>REDEMPTION</div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 700, color: NBE_COLORS.ink }}>YOU BOARD</div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_11_boarding.mp4"
          mode="split"
          side="left"
          startFrom={30}
          kicker="PREPAID BOARDING"
          markerNote="Cash in hand today."
          brightness={1.08}
          contrast={1.05}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 72, top: 152 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
                INTEREST RATE PAID TO YOU
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 128, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 12 }}>
                0.00%
              </div>
              <PhotoCutout
                src="media/ep03/boarding_pass_cutout.png"
                x={0}
                y={330}
                width={660}
                startFrame={6}
                rotationDeg={-3.5}
                stickerBorderPx={9}
              />
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[4].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 100, right: 100, top: 146 }}>
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `4px solid ${NBE_COLORS.ink}`,
                  padding: "48px 62px",
                  boxShadow: "0 26px 56px rgba(17,17,17,0.16)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: `3px solid ${NBE_COLORS.ink}`, paddingBottom: 18, fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, color: NBE_COLORS.muted }}>
                  <span>CONSOLIDATED BALANCE SHEET</span>
                  <span>LIABILITIES SECTION · AUDITED</span>
                </div>
                <div style={{ marginTop: 40, fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.muted }}>
                  Accounts payable &amp; accrued salaries ··· $X,XXXM
                </div>
                <div style={{ marginTop: 32, fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink }}>
                  <RedPenWrap mode="circle" startFrame={82} durationFrames={14} color={NBE_COLORS.red} strokeWidth={7} padX={22} padY={6}>
                    Air traffic liability
                  </RedPenWrap>
                </div>
                <div style={{ marginTop: 32, fontFamily: NBE_FONTS.serif, fontSize: 54, fontWeight: 700, color: NBE_COLORS.inkSoft }}>
                  Loyalty program deferred revenue
                </div>
                <div style={{ marginTop: 34, fontFamily: NBE_FONTS.hand, fontSize: 60, fontWeight: 700, color: NBE_COLORS.red, transform: "rotate(-1.8deg)" }}>
                  Two innocent-sounding lines holding billions.
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S1[5].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 158 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: NBE_COLORS.barGrey }}>
                DECODING THE TWO ZERO-INTEREST BUCKETS
              </div>
              <div style={{ display: "flex", gap: 38, marginTop: 48 }}>
                <div style={{ flex: 1, backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.ink}`, padding: "46px 42px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, color: NBE_COLORS.muted }}>BUCKET 01</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 70, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 14, lineHeight: 0.96 }}>
                    AIR TRAFFIC LIABILITY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 30, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 24 }}>
                    Tickets paid upfront for future flights not yet flown.
                  </div>
                </div>
                <div style={{ flex: 1, backgroundColor: NBE_COLORS.red, border: "4px solid #FFFFFF", padding: "46px 42px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, color: "rgba(255,255,255,0.9)" }}>BUCKET 02</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 70, fontWeight: 700, color: "#FFFFFF", marginTop: 14, lineHeight: 0.96 }}>
                    LOYALTY DEFERRED REV
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 30, fontWeight: 600, color: "#FFFFFF", marginTop: 24 }}>
                    Unredeemed miles already sold to banks for real USD.
                  </div>
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_05_shopping.mp4"
          mode="split"
          side="right"
          startFrom={20}
          kicker="IN YOUR APP RIGHT NOW"
          markerNote="Already their cash."
          brightness={1.08}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 72, top: 205 }}>
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `4px solid ${NBE_COLORS.ink}`,
                  padding: "36px 40px",
                  boxShadow: "0 20px 44px rgba(17,17,17,0.14)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, letterSpacing: 2, color: NBE_COLORS.red }}>
                  UNREDEEMED MILES STATUS
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 14, lineHeight: 0.98 }}>
                  Sitting in your app.
                </div>
                <div style={{ width: "100%", height: 4, backgroundColor: NBE_COLORS.ink, margin: "28px 0" }} />
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.inkSoft }}>
                  BANK CASH ALREADY RECEIVED → 0% APR
                </div>
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: big3_50b (929f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_09_bank_hq.mp4"
          mode="fullbleed"
          startFrom={35}
          kicker="BIG THREE BALANCE SHEET ROLL-CALL  ·  FY2025"
          brightness={1.18}
          contrast={1.06}
        >
          <div style={{ position: "absolute", left: 88, top: 430 }}>
            <PillBadge text="AS OF DECEMBER 31, 2025" bg={NBE_COLORS.ink} />
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 94, fontWeight: 800, color: "#FFFFFF", marginTop: 18, textShadow: "0 8px 26px rgba(17,17,17,0.72)" }}>
              Stack all three vaults.
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[1].durationFrames} entry="desk-settle" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, top: 142, maxWidth: 660 }}>
              <PillBadge text="1 OF 3  ·  DELTA (DAL)" />
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 22, lineHeight: 0.98 }}>
                Delta Air Lines FY2025 float.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red, marginTop: 32, transform: "rotate(-2deg)" }}>
                Current + noncurrent loyalty.
              </div>
            </div>
            <ThermalReceipt
              header="DELTA AIR LINES (DAL)"
              subHeader="ZERO-INTEREST FLOAT // DEC 31, 2025"
              items={[
                { label: "AIR TRAFFIC LIABILITY", sublabel: "Advance ticket cash", price: "$7,157M" },
                { label: "LOYALTY DEFERRED (CURR)", sublabel: "Within 12 months", price: "$4,876M" },
                { label: "LOYALTY DEFERRED (NONCURR)", sublabel: "Beyond 12 months", price: "$4,386M" },
                { label: "LOYALTY SUBTOTAL", sublabel: "$4,876M + $4,386M", price: "$9,262M" },
              ]}
              footer="SOURCE: DAL FY25 FORM 10-K"
              highlightIndex={3}
              highlightStartFrame={64}
              printStartFrame={4}
              framesPerLine={14}
              x={860}
              y={132}
              width={680}
              rotationDeg={-1.2}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_01_takeoff.mp4"
          mode="split"
          side="left"
          startFrom={60}
          kicker="DELTA TOTAL FLOAT"
          markerNote="Zero interest owed."
          brightness={1.04}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 74, right: 74, top: 205 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.red }}>
                DELTA (DAL) · FY2025 YEAR-END
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 146, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 18 }}>
                <RedPenWrap mode="circle" startFrame={76} durationFrames={12} color={NBE_COLORS.red} strokeWidth={8} padX={22} padY={6}>
                  <AnimatedNumberRoll from={7.16} to={16.42} startFrame={14} durationFrames={46} decimals={2} prefix="$" suffix="B" />
                </RedPenWrap>
              </div>
              <div style={{ display: "flex", width: "100%", height: 58, marginTop: 42, border: `3px solid ${NBE_COLORS.ink}` }}>
                <div style={{ width: "43.6%", backgroundColor: NBE_COLORS.barGrey, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: NBE_COLORS.ink }}>
                  $7.16B Tickets
                </div>
                <div style={{ flex: 1, backgroundColor: NBE_COLORS.red, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: "#FFFFFF" }}>
                  $9.26B Loyalty
                </div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, color: NBE_COLORS.muted, marginTop: 18 }}>
                Exact sum: $16,419M · DAL FY25 10-K
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[3].durationFrames} entry="whip-right" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 100, right: 100, top: 152 }}>
              <PillBadge text="2 OF 3  ·  AMERICAN AIRLINES (AAL)" />
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 176, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 18, lineHeight: 0.94 }}>
                <RedPenWrap mode="underline" startFrame={22} durationFrames={12} color={NBE_COLORS.red} strokeWidth={9} padX={8} padY={6}>
                  $17.72B
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 28, fontWeight: 700, color: NBE_COLORS.inkSoft, marginTop: 32 }}>
                $10,564M Loyalty Program &nbsp;+&nbsp; $7,158M Air Traffic Liability &nbsp;=&nbsp; $17,722M
              </div>
              <div style={{ marginTop: 48, display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ height: 52, width: "92%", backgroundColor: NBE_COLORS.red, border: `3px solid ${NBE_COLORS.ink}`, display: "flex", alignItems: "center", paddingLeft: 24, fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: "#FFFFFF" }}>
                  AAL: $17.72B (Largest of the Big Three)
                </div>
                <div style={{ height: 48, width: "85%", backgroundColor: NBE_COLORS.barGrey, border: `3px solid ${NBE_COLORS.ink}`, display: "flex", alignItems: "center", paddingLeft: 24, fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink }}>
                  DAL: $16.42B
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S2[4].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 100, right: 100, top: 152 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>
                3 OF 3  ·  UNITED AIRLINES (UAL) · FY2025
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 162, fontWeight: 800, color: "#FFFFFF", marginTop: 14, lineHeight: 0.94 }}>
                $15.91B
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 26, color: NBE_COLORS.barGrey, marginTop: 22 }}>
                $8,131M Advance Tickets + $7,777M Frequent Flyer Deferred = $15,908M
              </div>
              <div style={{ marginTop: 48, display: "flex", gap: 28 }}>
                {[
                  { co: "AMERICAN (AAL)", v: "$17.72B", red: false },
                  { co: "DELTA (DAL)", v: "$16.42B", red: false },
                  { co: "UNITED (UAL)", v: "$15.91B", red: true },
                ].map((b) => (
                  <div
                    key={b.co}
                    style={{
                      flex: 1,
                      backgroundColor: b.red ? NBE_COLORS.red : "rgba(255,255,255,0.08)",
                      border: `3px solid ${b.red ? "#FFFFFF" : "rgba(255,255,255,0.3)"}`,
                      padding: "26px 28px",
                    }}
                  >
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: "rgba(255,255,255,0.85)" }}>{b.co}</div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 70, fontWeight: 700, color: "#FFFFFF", marginTop: 6 }}>{b.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* HERO 3D DIORAMA: Miles Vault (showLabels={false} so Ch05's 4.1x debt labels stay unspoiled!) */}
      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <AbsoluteFill>
          <AirlineBankDiorama
            mode="miles_vault"
            width={1920}
            height={1080}
            startFrame={0}
            sweepDurationFrames={S2[5].durationFrames}
            zoomScale={1}
            showLabels={false}
          />
          <VaultCornerOverlays />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S2[6].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.055}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 158, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 23, fontWeight: 700, letterSpacing: 3.4, color: "rgba(255,255,255,0.9)" }}>
                INTEREST RATE ON $50.05 BILLION OF CUSTOMER FLOAT
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 290, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.92, marginTop: 28 }}>
                0.00%
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 80, fontWeight: 700, color: "#FFFFFF", marginTop: 32, transform: "rotate(-1.5deg)" }}>
                Try borrowing $50B at zero percent anywhere else.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_06_cash.mp4"
          mode="split"
          side="right"
          startFrom={25}
          kicker="Q3 2026 UPDATE  ·  STILL CLIMBING"
          markerNote="+$2.77B in 9 months!"
          brightness={1.1}
          contrast={1.06}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 74, right: 74, top: 205 }}>
              <PillBadge text="DELTA (DAL) · SEP 30, 2026" bg={NBE_COLORS.ink} />
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 26, color: NBE_COLORS.muted, marginTop: 30 }}>
                FY2025: $16.419B
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 138, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 12 }}>
                <RedPenWrap mode="circle" startFrame={66} durationFrames={12} color={NBE_COLORS.red} strokeWidth={7} padX={20} padY={6}>
                  $19.19B
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, color: NBE_COLORS.red, marginTop: 26 }}>
                $9,560M tickets + $9,632M loyalty
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.muted, marginTop: 10 }}>
                Source: DAL Q3 2026 Form 10-Q
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_10_ledger.mp4"
          mode="fullbleed"
          startFrom={40}
          kicker="Q3 2026 FLOAT SCOREBOARD  ·  SEP 30, 2026"
          brightness={1.22}
          contrast={1.08}
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              right: 88,
              top: 382,
              display: "flex",
              gap: 36,
            }}
          >
            <div style={{ flex: 1, backgroundColor: "rgba(253,253,251,0.96)", border: `4px solid ${NBE_COLORS.ink}`, padding: "32px 44px", boxShadow: "0 22px 46px rgba(17,17,17,0.3)" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, color: NBE_COLORS.muted }}>DELTA (DAL) · Q3 2026</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 106, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 10 }}>$19.192B</div>
            </div>
            <div style={{ flex: 1, backgroundColor: "rgba(253,253,251,0.97)", border: `4px solid ${NBE_COLORS.red}`, padding: "32px 44px", boxShadow: "0 22px 46px rgba(17,17,17,0.3)" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, color: NBE_COLORS.red }}>AMERICAN (AAL) · Q3 2026</div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 106, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 10 }}>
                <RedPenWrap mode="circle" startFrame={30} durationFrames={12} color={NBE_COLORS.red} strokeWidth={8} padX={20} padY={4}>
                  $20.928B
                </RedPenWrap>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: central_bank (1343f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_09_bank_hq.mp4"
          mode="fullbleed"
          startFrom={75}
          kicker="MENTAL MODEL  ·  MONETARY POLICY"
          brightness={1.18}
          contrast={1.06}
        >
          <div style={{ position: "absolute", left: 88, top: 430 }}>
            <PillBadge text="10-SECOND THOUGHT EXPERIMENT" />
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 98, fontWeight: 700, color: "#FFFFFF", marginTop: 16, transform: "rotate(-2deg)", textShadow: "0 8px 26px rgba(17,17,17,0.72)" }}>
              Think like a central banker.
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[1].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 100, right: 100, top: 152 }}>
              <PillBadge text="HOW A NORMAL BANK WORKS" bg={NBE_COLORS.ink} />
              <div style={{ marginTop: 46, display: "flex", flexDirection: "column", gap: 30 }}>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `3.5px solid ${NBE_COLORS.ink}`, padding: "36px 46px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 58, fontWeight: 800, color: NBE_COLORS.ink }}>01. Pays depositors interest</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 28, fontWeight: 700, color: NBE_COLORS.muted }}>REAL COST</div>
                </div>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `3.5px solid ${NBE_COLORS.ink}`, padding: "36px 46px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 58, fontWeight: 800, color: NBE_COLORS.ink }}>02. Answers to federal regulators</div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 28, fontWeight: 700, color: NBE_COLORS.muted }}>STRICT CAPS</div>
                </div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red, marginTop: 42, transform: "rotate(-1.8deg)" }}>
                Print too much? Regulators step in.
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S3[2].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.06}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 210, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 23, fontWeight: 700, letterSpacing: 3.6, color: "rgba(255,255,255,0.9)" }}>
                NOW COMPARE THAT TO
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 162, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 24 }}>
                AN AIRLINE LOYALTY PROGRAM?
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 82, fontWeight: 700, color: "#FFFFFF", marginTop: 38, transform: "rotate(-2deg)" }}>
                Completely different rulebook.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_10_ledger.mp4"
          mode="split"
          side="left"
          startFrom={15}
          kicker="PRIVATE CURRENCY MINT"
          markerNote="Minted in software."
          brightness={1.22}
          contrast={1.08}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, right: 72, top: 235 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.red }}>
                MARGINAL COST TO ISSUE 1 MILE
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 146, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 18 }}>
                ~$0.00
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.inkSoft, marginTop: 22 }}>
                Pure software ledger entry — no vault gold required.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_06_cash.mp4"
          mode="fullbleed"
          startFrom={70}
          kicker="THE THREE-STEP MONETIZATION LOOP"
          brightness={1.1}
          contrast={1.06}
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              right: 88,
              bottom: 112,
              display: "flex",
              gap: 28,
            }}
          >
            {[
              { step: "1", title: "MINT MILES", sub: "Software cost ≈ $0" },
              { step: "2", title: "SELL FOR USD", sub: "Real bank cash upfront" },
              { step: "3", title: "HOLD 0% FLOAT", sub: "No depositor interest" },
            ].map((s, i) => (
              <div
                key={s.step}
                style={{
                  flex: 1,
                  backgroundColor: i === 2 ? NBE_COLORS.red : "rgba(253,253,251,0.96)",
                  border: `4px solid ${NBE_COLORS.ink}`,
                  padding: "24px 28px",
                  boxShadow: "0 18px 40px rgba(17,17,17,0.28)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: i === 2 ? "rgba(255,255,255,0.9)" : NBE_COLORS.red }}>
                  STEP 0{s.step}
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 700, color: i === 2 ? "#FFFFFF" : NBE_COLORS.ink, marginTop: 4 }}>
                  {s.title}
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: i === 2 ? "#FFFFFF" : NBE_COLORS.muted, marginTop: 6 }}>
                  {s.sub}
                </div>
              </div>
            ))}
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[5].durationFrames} entry="drop-up" fromScale={1.0} toScale={1.05}>
            <div style={{ position: "absolute", left: 100, right: 100, top: 182 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 3.2, color: NBE_COLORS.red }}>
                THE SUPERPOWER IN THE FINE PRINT
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 112, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98, marginTop: 28 }}>
                <RedPenWrap mode="underline" startFrame={16} durationFrames={12} color={NBE_COLORS.red} strokeWidth={9} padX={8} padY={6}>
                  Unilateral right
                </RedPenWrap>{" "}
                to set the exchange rate.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 26, color: NBE_COLORS.barGrey, marginTop: 42 }}>
                Terms &amp; Conditions govern how many miles a seat costs tomorrow morning.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_07_jet_engine.mp4"
          mode="split"
          side="right"
          kicker="EXCHANGE RATE CONTROL"
          markerNote="Devalue on demand."
          brightness={1.2}
          contrast={1.08}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 74, right: 74, top: 215 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.red }}>
                DYNAMIC AWARD PRICING
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 18, lineHeight: 1.0 }}>
                Same seat.
                <br />
                New price tomorrow morning.
              </div>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[7].durationFrames} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 100, right: 100, top: 146 }}>
              <PillBadge text="ILLUSTRATIVE AWARD REPRICING EXAMPLE" bg={NBE_COLORS.ink} />
              <div style={{ display: "flex", alignItems: "baseline", gap: 48, marginTop: 44 }}>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 128, fontWeight: 700, color: NBE_COLORS.muted }}>
                  <RedPenWrap mode="x-strike" startFrame={30} durationFrames={12} color={NBE_COLORS.red} strokeWidth={9} padX={12} padY={6}>
                    40,000 MI
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 104, color: NBE_COLORS.red }}>→</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 146, fontWeight: 700, color: NBE_COLORS.ink }}>
                  80,000 MI
                </div>
              </div>
              <RepricingArrowFill />
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red, marginTop: 34, transform: "rotate(-1.8deg)" }}>
                Same exact economy seat. Double the miles.
              </div>
            </div>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <MultiAngleShotDirector durationFrames={S3[8].durationFrames} entry="punch-zoom" fromScale={1.0} toScale={1.06} punchAtFrame={88} punchBoost={0.04}>
            <div style={{ position: "absolute", left: 88, right: 88, top: 158, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 23, fontWeight: 700, letterSpacing: 3.4, color: "rgba(255,255,255,0.9)" }}>
                PURCHASING POWER OF THEIR OWN LIABILITY
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 300, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.9, marginTop: 24 }}>
                <RedPenWrap mode="underline" startFrame={68} durationFrames={12} color="#FFFFFF" strokeWidth={10} padX={16} padY={6}>
                  -50%
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 80, fontWeight: 700, color: "#FFFFFF", marginTop: 32, transform: "rotate(-1.5deg)" }}>
                Cut in half — instantaneously.
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[9].startFrame} durationInFrames={S3[9].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[9].durationFrames} entry="desk-settle" fromScale={1.0} toScale={1.045}>
            <div style={{ position: "absolute", left: 100, right: 100, top: 205 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 3, color: NBE_COLORS.red }}>
                MONETARY POLICY · ILLUSTRATIVE
              </div>
              <div
                style={{
                  marginTop: 28,
                  backgroundColor: "#1D1F24",
                  border: `4px solid ${NBE_COLORS.red}`,
                  padding: "46px 56px",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 48,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  lineHeight: 1.4,
                  boxShadow: "0 30px 64px rgba(0,0,0,0.45)",
                }}
              >
                <span style={{ color: NBE_COLORS.red }}>UPDATE</span> award_chart
                <br />
                <span style={{ color: NBE_COLORS.red }}>SET</span> miles = miles * 2;
                <div style={{ fontSize: 24, color: NBE_COLORS.barGrey, marginTop: 24 }}>
                  -- 1 database update · 0 Fed meetings required
                </div>
              </div>
            </div>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[10].startFrame} durationInFrames={S3[10].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_12_sky_cruise.mp4"
          mode="fullbleed"
          startFrom={10}
          kicker="UNITED AIRLINES  ·  FY2025 FORM 10-K"
          brightness={1.08}
          contrast={1.06}
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              top: 400,
              backgroundColor: "rgba(253,253,251,0.97)",
              border: `4px solid ${NBE_COLORS.ink}`,
              padding: "32px 56px",
              boxShadow: "0 24px 50px rgba(17,17,17,0.3)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.red }}>
              MILEAGEPLUS FLIGHT AWARDS · FY2025
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 128, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 12 }}>
              <AnimatedNumberRoll from={0} to={10.9} startFrame={6} durationFrames={38} decimals={1} suffix="M" />
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, color: NBE_COLORS.inkSoft, marginTop: 12 }}>
              Award tickets redeemed in a single year
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[11].startFrame} durationInFrames={S3[11].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[11].durationFrames} entry="whip-right" fromScale={1.0} toScale={1.04}>
            <div style={{ position: "absolute", left: 88, top: 128, width: 700 }}>
              <PillBadge text="UAL SHARE OF PASSENGER MILES" />
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 22, lineHeight: 0.98 }}>
                Over 10% flown on awards.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 23, color: NBE_COLORS.muted, marginTop: 24, lineHeight: 1.5 }}>
                10.3% of total RPMs (UAL FY2025 10-K)
              </div>
              <PhotoCutout
                src="media/ep03/boarding_pass_cutout.png"
                x={0}
                y={505}
                width={520}
                startFrame={10}
                rotationDeg={-3}
                stickerBorderPx={8}
              />
            </div>
            <MarkerChart
              title="United Total RPM Split (%)"
              subtitle="FY2025 Form 10-K · Revenue Passenger Miles"
              x={880}
              y={140}
              width={940}
              height={790}
              startFrame={4}
              maxValue={100}
              seed={61}
              data={[
                { label: "Paid Passenger", value: 89.7, displayValue: "89.7%" },
                { label: "MileagePlus Award", value: 10.3, displayValue: "10.3%", isRed: true },
              ]}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[12].startFrame} durationInFrames={S3[12].durationFrames}>
        <SplitFootageDesk
          src="media/ep03/broll/broll_02_cabin.mp4"
          mode="fullbleed"
          startFrom={40}
          kicker="THE ULTIMATE FLOAT ENGINE"
          brightness={1.3}
          contrast={1.08}
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              top: 410,
              backgroundColor: "rgba(253,253,251,0.96)",
              border: `4px solid ${NBE_COLORS.ink}`,
              padding: "30px 54px",
              boxShadow: "0 24px 50px rgba(17,17,17,0.3)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2.4, color: NBE_COLORS.red }}>
              SEATS THAT MIGHT FLY HALF-EMPTY
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 12 }}>
              Filled for pennies. Funded upfront.
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.inkSoft, marginTop: 14 }}>
              Big Three FY25 Float: $50.05B &nbsp;·&nbsp; 0.00% Interest
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
