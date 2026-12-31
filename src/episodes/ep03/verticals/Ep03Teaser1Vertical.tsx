import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { AirlineBankDiorama } from "../../../components/nbe/AirlineBankDiorama";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
  VerticalStatCard,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { buildVerticalSfx, getEp03Vertical, getVBeat, splitHalf } from "./verticalHelpers";

const CLIP = getEp03Vertical("teaser1");
const B = (role: string) => getVBeat(CLIP, role);

const bHook = B("hook_ticket");
const bDal = B("dal_profit");
const bAmex = B("amex_check");
const bMain = B("main_drop");
const bFloat = B("float_50b");
const bCta = B("cta_audit");

const [hookA, hookB] = splitHalf(bHook.durationFrames); // 49, 49
const [dalA, dalB] = splitHalf(bDal.durationFrames); // 91, 91
// 222f split into 3 punchy sub-cuts so every hold stays <= 74f (< 2.5s)
const amexA = 74;
const amexB = 74;
const amexC = bAmex.durationFrames - amexA - amexB; // 74
const [mainA, mainB] = splitHalf(bMain.durationFrames); // 54, 54
const [fltA, fltB] = splitHalf(bFloat.durationFrames); // 62, 63
const [ctaA, ctaB] = splitHalf(bCta.durationFrames); // 73, 73

// Exact B-roll frames: hookA (49) + dalA (91) + amexA (74) + mainA (54) + fltA (62) + ctaA (73) = 403 (45.7%)
export const brollDurationFrames = 403;

const CabinDivergentCard: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: SAFE_9X16.left,
      top: 405,
      width: SAFE_9X16.width,
      backgroundColor: NBE_COLORS.receipt,
      border: `3px solid ${NBE_COLORS.ink}`,
      borderTop: `12px solid ${NBE_COLORS.red}`,
      padding: "40px 38px 44px 38px",
      boxShadow: "0 24px 48px rgba(17,19,22,0.14), 8px 8px 0px rgba(17,19,22,0.08)",
    }}
  >
    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.muted }}>
      DELTA FY2025 · 10-K TICKET MIX
    </div>
    <div style={{ marginTop: 12, fontFamily: NBE_FONTS.serif, fontSize: 54, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.02 }}>
      Two Different Airlines
    </div>

    {/* Main Cabin row */}
    <div style={{ marginTop: 38 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: NBE_COLORS.inkSoft }}>
          MAIN CABIN
        </span>
        <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 40, fontWeight: 700, color: NBE_COLORS.muted }}>
          −5% YoY
        </span>
      </div>
      <div style={{ marginTop: 10, height: 42, width: "100%", backgroundColor: "#EBEAE4", border: `2px solid ${NBE_COLORS.ink}`, position: "relative" }}>
        <div style={{ width: "68%", height: "100%", backgroundColor: NBE_COLORS.barGrey }} />
      </div>
      <div style={{ marginTop: 8, fontFamily: NBE_FONTS.mono, fontSize: 19, color: NBE_COLORS.muted }}>
        $23.39B (−$1.11B vs FY2024)
      </div>
    </div>

    {/* Premium Products row */}
    <div style={{ marginTop: 36 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: NBE_COLORS.ink }}>
          PREMIUM CABINS
        </span>
        <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 46, fontWeight: 700, color: NBE_COLORS.red }}>
          <RedPenWrap mode="circle" startFrame={6} durationFrames={12} color={NBE_COLORS.red} strokeWidth={5} padX={14} padY={6}>
            +7% YoY
          </RedPenWrap>
        </span>
      </div>
      <div style={{ marginTop: 14, height: 42, width: "100%", backgroundColor: "#EBEAE4", border: `2px solid ${NBE_COLORS.ink}`, position: "relative" }}>
        <div style={{ width: "92%", height: "100%", backgroundColor: NBE_COLORS.red }} />
      </div>
      <div style={{ marginTop: 8, fontFamily: NBE_FONTS.mono, fontSize: 19, color: NBE_COLORS.ink, fontWeight: 700 }}>
        $22.10B (+$1.50B vs FY2024)
      </div>
    </div>

    <div style={{ marginTop: 30, textAlign: "center", fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.red, transform: "rotate(-1.5deg)" }}>
      economy shrinks · upgrades fund the plane
    </div>
  </div>
);

export const Ep03Teaser1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: bHook.startFrame + hookA, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.44, durationFrames: 26 },
    { frame: bAmex.startFrame + amexA, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.48, durationFrames: 42 },
    { frame: bAmex.startFrame + amexA + amexB, src: "audio/sfx/sfx_card_slap.wav", volume: 0.42, durationFrames: 24 },
    { frame: bFloat.startFrame + fltB + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.34, durationFrames: 36 },
  ]);

  // 0.50s (15f) silence dip right before the hero 3D AirlineBankDiorama $8.2B reveal
  const silenceDips = [
    {
      startFrame: Math.max(0, bAmex.startFrame + amexA - 15),
      endFrame: bAmex.startFrame + amexA,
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

      {/* Beat 1: hook_ticket — daylight cabin B-roll -> crimson $299 slam */}
      <Sequence from={bHook.startFrame} durationInFrames={hookA}>
        <VerticalFullBleedBroll
          src="media/ep03/broll/broll_02_cabin.mp4"
          kicker="ECONOMY FARE · AUDIT"
          headline="$299 SEAT."
          markerSub="cramped middle row"
          durationFrames={hookA}
          brightness={1.28}
          contrast={1.12}
          headlineTop={450}
        />
      </Sequence>
      <Sequence from={bHook.startFrame + hookA} durationInFrames={hookB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <div style={{ position: "absolute", left: SAFE_9X16.left, top: 470, width: SAFE_9X16.width, textAlign: "center" }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 2.5, color: "#FFD43B" }}>
              TICKET PRICE ≠ PROFIT
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.serif, fontSize: 142, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.92, letterSpacing: -4 }}>
              $299
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 700, letterSpacing: 1.4, color: "#FFFFFF" }}>
              FOR ONE ECONOMY TICKET
            </div>
            <div style={{ marginTop: 24, fontFamily: NBE_FONTS.hand, fontSize: 60, fontWeight: 700, color: "#FFD43B", transform: "rotate(-2deg)" }}>
              not where the cash comes from
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Beat 2: dal_profit — airport B-roll -> ~$29/pax stat card */}
      <Sequence from={bDal.startFrame} durationInFrames={dalA}>
        <VerticalFullBleedBroll
          src="media/ep03/broll/broll_03_airport.mp4"
          kicker="DELTA FY2025 · FORM 10-K"
          headline="200M+ FLYERS"
          markerSub="$5.82B operating profit"
          durationFrames={dalA}
          brightness={1.12}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bDal.startFrame + dalA} durationInFrames={dalB}>
        <VerticalStatCard
          kicker="FY2025 OPERATING PROFIT (DERIVED)"
          bigNumber="~$29"
          unitLabel="Earned Per Passenger"
          subNote="$5.82B ÷ 200M+ travelers"
          tickerText="DELTA AIR LINES · FY2025 FORM 10-K · "
          circle
          durationFrames={dalB}
        />
      </Sequence>

      {/* Beat 3: amex_check — credit card B-roll -> 3D AirlineBankDiorama -> ink ~$41/pax + gold card */}
      <Sequence from={bAmex.startFrame} durationInFrames={amexA}>
        <VerticalFullBleedBroll
          src="media/ep03/broll/broll_05_shopping.mp4"
          kicker="SKYMILES CO-BRAND · FY25"
          headline="AMEX PAID."
          markerSub="for credit card access"
          durationFrames={amexA}
          brightness={1.12}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bAmex.startFrame + amexA} durationInFrames={amexB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.dioramaBg, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: -36, width: 1080, height: 1920 }}>
            <AirlineBankDiorama
              mode="card_plane"
              width={1080}
              height={1920}
              zoomScale={0.78}
              showLabels={false}
              sweepDurationFrames={amexB}
            />
          </div>
          <div style={{ position: "absolute", left: SAFE_9X16.left, top: 300, width: SAFE_9X16.width }}>
            <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.red, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, letterSpacing: 1.8, padding: "7px 14px" }}>
              AMEX REMUNERATION · FY2025
            </div>
            <div style={{ marginTop: 12, fontFamily: NBE_FONTS.serif, fontSize: 52, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.02 }}>
              $8.2B SkyMiles Check
            </div>
          </div>
          <div style={{ position: "absolute", left: SAFE_9X16.left, top: 1205, width: SAFE_9X16.width, display: "flex", flexWrap: "wrap", gap: 12 }}>
            {[
              { text: "AMEX $8.2B*", accent: true },
              { text: "OPS PROFIT $5.82B" },
              { text: "+11% YoY" },
            ].map((p, idx) => (
              <div
                key={idx}
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  letterSpacing: 1.1,
                  color: p.accent ? "#FFFFFF" : NBE_COLORS.ink,
                  backgroundColor: p.accent ? NBE_COLORS.red : "rgba(255,255,255,0.96)",
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  padding: "9px 16px",
                  boxShadow: "0 8px 18px rgba(17,19,22,0.12)",
                }}
              >
                {p.text}
              </div>
            ))}
          </div>
        </AbsoluteFill>
      </Sequence>
      <Sequence from={bAmex.startFrame + amexA + amexB} durationInFrames={amexC}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <div style={{ position: "absolute", left: SAFE_9X16.left, top: 410, width: SAFE_9X16.width, textAlign: "center" }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "#FFD43B" }}>
              DERIVED · $8.2B ÷ 200M+ FLYERS
            </div>
            <div style={{ marginTop: 18, fontFamily: NBE_FONTS.serif, fontSize: 126, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.94 }}>
              ~$41/pax
            </div>
            <div style={{ marginTop: 18, fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, letterSpacing: 1.4, color: NBE_COLORS.paper }}>
              FROM AMEX ALONE (VS ~$29 OPS PROFIT)
            </div>
            <div style={{ marginTop: 18, fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.red }}>
              cash collected over ~2 yrs*
            </div>
          </div>
          <PhotoCutout
            src="media/ep03/gold_card_cutout.png"
            x={300}
            y={860}
            width={380}
            rotationDeg={-4}
            startFrame={0}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Beat 4: main_drop — boarding B-roll -> divergent cabin split card */}
      <Sequence from={bMain.startFrame} durationInFrames={mainA}>
        <VerticalFullBleedBroll
          src="media/ep03/broll/broll_11_boarding.mp4"
          kicker="CABIN SPLIT · FY2025 10-K"
          headline="+7% PREMIUM"
          markerSub="while Main Cabin fell -5%"
          durationFrames={mainA}
          brightness={1.12}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bMain.startFrame + mainA} durationInFrames={mainB}>
        <GraphPaperDesk drift>
          <CabinDivergentCard />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 5: float_50b — cash B-roll -> Big Three float ThermalReceipt */}
      <Sequence from={bFloat.startFrame} durationInFrames={fltA}>
        <VerticalFullBleedBroll
          src="media/ep03/broll/broll_06_cash.mp4"
          kicker="BIG THREE · ZERO-INTEREST FLOAT"
          headline="$50.05B"
          markerSub="upfront tickets + miles cash"
          durationFrames={fltA}
          brightness={1.16}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bFloat.startFrame + fltA} durationInFrames={fltB}>
        <GraphPaperDesk drift>
          <ThermalReceipt
            header="BIG THREE FLOAT"
            subHeader="FY2025 YEAR-END 10-K TOTALS"
            items={[
              { label: "DELTA (DAL)", price: "$16.42B", sublabel: "ATL + SkyMiles deferred" },
              { label: "AMERICAN (AAL)", price: "$17.72B", sublabel: "ATL + AAdvantage liab." },
              { label: "UNITED (UAL)", price: "$15.91B", sublabel: "Adv. tickets + MileagePlus" },
              { label: "COMBINED FLOAT", price: "$50.05B", sublabel: "0% interest working capital" },
            ]}
            footer="DERIVED SUM · FY2025 SEC 10-K"
            highlightIndex={3}
            highlightStartFrame={6}
            circleIndex={3}
            circleStartFrame={10}
            printStartFrame={-6}
            framesPerLine={4}
            x={SAFE_9X16.left + 32}
            y={415}
            width={752}
            rotationDeg={-1.2}
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 6: cta_audit — daylight takeoff B-roll -> crimson CTA */}
      <Sequence from={bCta.startFrame} durationInFrames={ctaA}>
        <VerticalFullBleedBroll
          src="media/ep03/broll/broll_01_takeoff.mp4"
          kicker="FULL FORENSIC 10-K AUDIT"
          headline="SKY BANKS."
          markerSub="DAL · AAL · UAL · AXP"
          durationFrames={ctaA}
          brightness={1.06}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bCta.startFrame + ctaA} durationInFrames={ctaB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 430,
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
                width: 230,
                height: 230,
                borderRadius: "50%",
                border: `5px solid ${NBE_COLORS.ink}`,
                boxShadow: "0 20px 44px rgba(17,19,22,0.34)",
              }}
            />
            <div style={{ marginTop: 32, fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.98 }}>
              Sky Banks Audited
            </div>
            <div
              style={{
                marginTop: 26,
                backgroundColor: "#FFD43B",
                color: NBE_COLORS.ink,
                border: `3.5px solid ${NBE_COLORS.ink}`,
                padding: "14px 24px",
                fontFamily: NBE_FONTS.condensed,
                fontSize: 31,
                fontWeight: 700,
                letterSpacing: 1.1,
                boxShadow: "6px 6px 0px #111316",
              }}
            >
              TAP RELATED VIDEO → FULL 10-K AUDIT
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · EP03 TEASER" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
