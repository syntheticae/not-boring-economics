import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { AirlineBankDiorama } from "../../../components/nbe/AirlineBankDiorama";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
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

const CLIP = getEp03Vertical("short1");
const B = (role: string) => getVBeat(CLIP, role);

const bHook = B("hook_21pct");
const bDelta = B("delta_share");
const bLoans = B("loans_21");
const bFive = B("five_dollars");
const bCheck = B("check_82b");
const bCiti = B("citi_aal");
const bVerdict = B("verdict");

const [hkA, hkB] = splitHalf(bHook.durationFrames); // 64, 65
const [dsA, dsB] = splitHalf(bDelta.durationFrames); // 67, 67
const [lnA, lnB] = splitHalf(bLoans.durationFrames); // 57, 57
const [fdA, fdB] = splitHalf(bFive.durationFrames); // 63, 64
// 235f split into 3 punchy sub-cuts so every hold stays <= 79f (< 2.7s)
const ckA = 78;
const ckB = 79;
const ckC = bCheck.durationFrames - ckA - ckB; // 78
const [ciA, ciB] = splitHalf(bCiti.durationFrames); // 98, 98
const [vdA, vdB] = splitHalf(bVerdict.durationFrames); // 70, 70

// Exact B-roll frames: hkA (64) + dsA (67) + lnB (57) + fdB (64) + ckB (79) + ciA (98) + vdA (70) = 499 (46.4%)
export const brollDurationFrames = 499;

const FiveDollarGridCard: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: SAFE_9X16.left,
      top: 410,
      width: SAFE_9X16.width,
      backgroundColor: NBE_COLORS.receipt,
      border: `3px solid ${NBE_COLORS.ink}`,
      borderTop: `12px solid ${NBE_COLORS.red}`,
      padding: "40px 36px 46px 36px",
      boxShadow: "0 24px 48px rgba(17,19,22,0.14), 8px 8px 0px rgba(17,19,22,0.08)",
      textAlign: "center",
    }}
  >
    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.muted }}>
      AXP GLOBAL CARD MEMBER LOANS · FY25
    </div>
    <div style={{ marginTop: 18, fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.0 }}>
      More Than{" "}
      <RedPenWrap mode="circle" startFrame={6} durationFrames={12} color={NBE_COLORS.red} strokeWidth={5} padX={12} padY={6}>
        $1 in $5
      </RedPenWrap>
    </div>
    <div style={{ marginTop: 42, display: "flex", justifyContent: "space-between", gap: 12 }}>
      {[0, 1, 2, 3, 4].map((idx) => {
        const isDelta = idx === 4;
        return (
          <div
            key={idx}
            style={{
              flex: 1,
              height: 220,
              backgroundColor: isDelta ? NBE_COLORS.red : "#E5E2D9",
              border: `3.5px solid ${NBE_COLORS.ink}`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "16px 8px",
              boxShadow: isDelta ? "0 12px 24px rgba(215,38,30,0.3)" : "none",
              transform: isDelta ? "translateY(-10px) rotate(2deg)" : "none",
            }}
          >
            <div style={{ width: 34, height: 24, borderRadius: 4, backgroundColor: isDelta ? "#FFD43B" : "#C6C6C1", border: `2px solid ${NBE_COLORS.ink}`, margin: "0 auto" }} />
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 32, fontWeight: 700, color: isDelta ? "#FFFFFF" : NBE_COLORS.ink }}>
              $1
            </div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 18, fontWeight: 700, letterSpacing: 1, color: isDelta ? "#FFD43B" : NBE_COLORS.muted }}>
              {isDelta ? "DELTA" : "OTHER"}
            </div>
          </div>
        );
      })}
    </div>
    <div style={{ marginTop: 34, fontFamily: NBE_FONTS.hand, fontSize: 52, fontWeight: 700, color: NBE_COLORS.red }}>
      21% sits on a Delta card!
    </div>
  </div>
);

export const Ep03Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: bLoans.startFrame, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.46, durationFrames: 28 },
    { frame: bCheck.startFrame, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.48, durationFrames: 42 },
    { frame: bCiti.startFrame + ciB + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.34, durationFrames: 36 },
    { frame: bVerdict.startFrame + vdB, src: "audio/sfx/sfx_card_slap.wav", volume: 0.48, durationFrames: 24 },
  ]);

  // 0.50s (15f) silence dip right before the hero 3D AirlineBankDiorama $8.2B check reveal
  const silenceDips = [
    {
      startFrame: Math.max(0, bCheck.startFrame - 15),
      endFrame: bCheck.startFrame,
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

      {/* Beat 1: hook_21pct — bank HQ B-roll -> ink gold card slam */}
      <Sequence from={bHook.startFrame} durationInFrames={hkA}>
        <VerticalFullBleedBroll
          src="media/ep03/broll/broll_09_bank_hq.mp4"
          kicker="AMEX FY2025 FORM 10-K"
          headline="FREEZE HERE."
          markerSub="one buried bank footnote"
          durationFrames={hkA}
          brightness={1.18}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bHook.startFrame + hkA} durationInFrames={hkB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <div style={{ position: "absolute", left: SAFE_9X16.left, top: 410, width: SAFE_9X16.width, textAlign: "center" }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.3, color: "#FFD43B" }}>
              AXP · CIK 0000004962
            </div>
            <div style={{ marginTop: 18, fontFamily: NBE_FONTS.serif, fontSize: 132, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.94 }}>
              1 Line.
            </div>
            <div style={{ marginTop: 18, fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, letterSpacing: 1.4, color: NBE_COLORS.paper }}>
              CO-BRAND CONCENTRATION RISK
            </div>
            <div style={{ marginTop: 18, fontFamily: NBE_FONTS.hand, fontSize: 52, fontWeight: 700, color: NBE_COLORS.red }}>
              read the Delta number →
            </div>
          </div>
          <PhotoCutout
            src="media/ep03/gold_card_cutout.png"
            x={300}
            y={860}
            width={380}
            rotationDeg={4}
            startFrame={0}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Beat 2: delta_share — shopping card B-roll -> 13% stat card */}
      <Sequence from={bDelta.startFrame} durationInFrames={dsA}>
        <VerticalFullBleedBroll
          src="media/ep03/broll/broll_05_shopping.mp4"
          kicker="WORLDWIDE BILLED BUSINESS"
          headline="13% DELTA"
          markerSub="of all Amex card spending"
          durationFrames={dsA}
          brightness={1.12}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bDelta.startFrame + dsA} durationInFrames={dsB}>
        <VerticalStatCard
          kicker="AXP FY2025 FORM 10-K"
          bigNumber="13%"
          unitLabel="Worldwide Billed Business"
          subNote="on Delta co-brand cards"
          tickerText="AMERICAN EXPRESS · FY2025 10-K · "
          circle
          durationFrames={dsB}
        />
      </Sequence>

      {/* Beat 3: loans_21 — crimson 21% slam -> ledger B-roll */}
      <Sequence from={bLoans.startFrame} durationInFrames={lnA}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <div style={{ position: "absolute", left: SAFE_9X16.left, top: 470, width: SAFE_9X16.width, textAlign: "center" }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 2.4, color: "#FFD43B" }}>
              CARD MEMBER LOANS · DEC 31, 2025
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.serif, fontSize: 164, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.9, letterSpacing: -5 }}>
              21%
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 700, letterSpacing: 1.4, color: "#FFFFFF" }}>
              ENTIRE GLOBAL LOAN BOOK
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.hand, fontSize: 58, fontWeight: 700, color: "#FFD43B", transform: "rotate(-2deg)" }}>
              one airline. one portfolio.
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
      <Sequence from={bLoans.startFrame + lnA} durationInFrames={lnB}>
        <VerticalFullBleedBroll
          src="media/ep03/broll/broll_10_ledger.mp4"
          kicker="CREDIT CONCENTRATION · FY25"
          headline="21% OF LOANS"
          markerSub="vs 13% billed business"
          durationFrames={lnB}
          brightness={1.2}
          headlineTop={455}
        />
      </Sequence>

      {/* Beat 4: five_dollars — 5-card grid paper -> cash B-roll */}
      <Sequence from={bFive.startFrame} durationInFrames={fdA}>
        <GraphPaperDesk drift>
          <FiveDollarGridCard />
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={bFive.startFrame + fdA} durationInFrames={fdB}>
        <VerticalFullBleedBroll
          src="media/ep03/broll/broll_06_cash.mp4"
          kicker="GLOBAL LOAN BALANCE"
          headline="> $1 IN $5"
          markerSub="owed to Amex via Delta"
          durationFrames={fdB}
          brightness={1.16}
          headlineTop={455}
        />
      </Sequence>

      {/* Beat 5: check_82b — [SILENCE DIP] -> 3D card_plane -> runway B-roll -> MarkerChart */}
      <Sequence from={bCheck.startFrame} durationInFrames={ckA}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.dioramaBg, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: -36, width: 1080, height: 1920 }}>
            <AirlineBankDiorama
              mode="card_plane"
              width={1080}
              height={1920}
              zoomScale={0.78}
              showLabels={false}
              sweepDurationFrames={ckA}
            />
          </div>
          <div style={{ position: "absolute", left: SAFE_9X16.left, top: 300, width: SAFE_9X16.width }}>
            <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.red, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, letterSpacing: 1.8, padding: "7px 14px" }}>
              AMEX → DELTA REMUNERATION
            </div>
            <div style={{ marginTop: 12, fontFamily: NBE_FONTS.serif, fontSize: 52, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.02 }}>
              $8.2B FY25 Check
            </div>
          </div>
          <div style={{ position: "absolute", left: SAFE_9X16.left, top: 1205, width: SAFE_9X16.width, display: "flex", flexWrap: "wrap", gap: 12 }}>
            {[
              { text: "FY25 $8.2B", accent: true },
              { text: "21% LOANS" },
              { text: "THRU END 2029" },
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
      <Sequence from={bCheck.startFrame + ckA} durationInFrames={ckB}>
        <VerticalFullBleedBroll
          src="media/ep03/broll/broll_08_fuel_truck.mp4"
          kicker="DELTA Q3 2026 FORM 10-Q"
          headline="+14% YoY"
          markerSub="$6.9B in just 9 months"
          durationFrames={ckB}
          brightness={1.04}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bCheck.startFrame + ckA + ckB} durationInFrames={ckC}>
        <GraphPaperDesk drift>
          <MarkerChart
            title="Amex Cash to Delta"
            subtitle="FY25 10-K & 9M26 10-Q ($B)"
            data={[
              { label: "9M 2026", value: 6.9, displayValue: "$6.9B" },
              { label: "FY 2025", value: 8.2, displayValue: "$8.2B", isRed: true },
            ]}
            maxValue={10.5}
            x={SAFE_9X16.left}
            y={380}
            width={SAFE_9X16.width}
            height={740}
            startFrame={0}
            seed={33}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 1148,
              width: SAFE_9X16.width,
              textAlign: "center",
              fontFamily: NBE_FONTS.hand,
              fontSize: 50,
              fontWeight: 700,
              color: NBE_COLORS.red,
            }}
          >
            <RedPenWrap mode="underline" startFrame={8} durationFrames={12} strokeWidth={5}>
              9M26 +14% YoY (&gt; $3.82B op profit!)
            </RedPenWrap>
          </div>
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 6: citi_aal — airport B-roll -> AAL Citi ThermalReceipt */}
      <Sequence from={bCiti.startFrame} durationInFrames={ciA}>
        <VerticalFullBleedBroll
          src="media/ep03/broll/broll_03_airport.mp4"
          kicker="AMERICAN AIRLINES (AAL) · FY25"
          headline="$6.2B vs $111M"
          markerSub="Citi cash vs net profit"
          durationFrames={ciA}
          brightness={1.12}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bCiti.startFrame + ciA} durationInFrames={ciB}>
        <GraphPaperDesk drift>
          <ThermalReceipt
            header="AAL · FY2025 10-K"
            subHeader="CITI CO-BRAND VS NET PROFIT"
            items={[
              { label: "TOTAL REVENUE", price: "$54.63B", muted: true },
              { label: "NET PROFIT", price: "$111M", sublabel: "razor-thin 0.2% margin" },
              { label: "CITI CO-BRAND CASH", price: "$6.2B", sublabel: "55.9× full-year net profit" },
            ]}
            footer="EXCLUSIVE US ISSUER · 2026+"
            highlightIndex={2}
            highlightStartFrame={6}
            circleIndex={2}
            circleStartFrame={10}
            printStartFrame={-6}
            framesPerLine={5}
            x={SAFE_9X16.left + 32}
            y={425}
            width={752}
            rotationDeg={-1.4}
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 7: verdict — sky cruise B-roll -> crimson verdict + ForensicStamp */}
      <Sequence from={bVerdict.startFrame} durationInFrames={vdA}>
        <VerticalFullBleedBroll
          src="media/ep03/broll/broll_12_sky_cruise.mp4"
          kicker="THE REAL BUSINESS MODEL"
          headline="NOT SPONSORS."
          markerSub="printing high-income spend"
          durationFrames={vdA}
          brightness={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bVerdict.startFrame + vdA} durationInFrames={vdB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 390,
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
                width: 170,
                height: 170,
                borderRadius: "50%",
                border: `4px solid ${NBE_COLORS.ink}`,
                boxShadow: "0 16px 34px rgba(17,19,22,0.3)",
              }}
            />
            <div style={{ marginTop: 28, fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
              Not Airlines.
              <br />
              Spending Habits.
            </div>
          </div>
          <ForensicStamp
            topLabel="AUDITED · AXP & DAL 10-K"
            text="21% LOAN BOOK"
            subLabel="VERIFIED ECONOMICS"
            x={165}
            y={920}
            width={560}
            startFrame={0}
            rotationDeg={-5}
          />
        </AbsoluteFill>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · 21% AMEX BOOK" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
