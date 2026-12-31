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
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { buildVerticalSfx, getEp03Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp03Vertical("short2");
const B = (role: string) => getVBeat(CLIP, role);

const bHook = B("hook_collateral");
const bPlane = B("plane_debt");
const bMiles = B("miles_debt");
const bDebt4 = B("debt_4b");
const bRatio = B("ratio_4x");
const bVerdict = B("verdict");

// Exact sub-cut durations tuned for >= 46% B-roll and < 3.1s (<= 90f) max hold
const hcA = 75;
const hcB = bHook.durationFrames - hcA; // 52

const pdA = 88;
const pdB = 74;
const pdC = bPlane.durationFrames - pdA - pdB; // 73

const mdA = 75;
const mdB = bMiles.durationFrames - mdA; // 60

const d4A = 75;
const d4B = 90;
const d4C = bDebt4.durationFrames - d4A - d4B; // 80

const r4A = 60;
const r4B = bRatio.durationFrames - r4A; // 48

const vdA = 64;
const vdB = bVerdict.durationFrames - vdA; // 56

// Exact B-roll frames: hcA (75) + pdA (88) + mdA (75) + d4B (90) + r4A (60) + vdA (64) = 452 (46.6%)
export const brollDurationFrames = 452;

const SkyMilesSubsidiaryCard: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
    <div style={{ position: "absolute", left: SAFE_9X16.left, top: 390, width: SAFE_9X16.width, textAlign: "center" }}>
      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.3, color: "#FFD43B" }}>
        DELTA FY2025 FORM 10-K · STRUCTURE
      </div>
      <div style={{ marginTop: 14, fontFamily: NBE_FONTS.serif, fontSize: 54, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.02 }}>
        Points Ring-Fenced
      </div>

      {/* Parent entity */}
      <div
        style={{
          marginTop: 44,
          backgroundColor: "#24262B",
          border: `3px solid ${NBE_COLORS.paper}`,
          padding: "24px 28px",
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, letterSpacing: 2, color: "#C6C6C1" }}>
          OPERATING AIRLINE
        </div>
        <div style={{ marginTop: 6, fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 700, color: "#FFFFFF" }}>
          DELTA AIR LINES, INC.
        </div>
      </div>

      <div style={{ margin: "14px auto", fontFamily: NBE_FONTS.mono, fontSize: 34, fontWeight: 700, color: "#FFD43B" }}>
        ↓
      </div>

      {/* Subsidiary entity */}
      <div
        style={{
          backgroundColor: NBE_COLORS.red,
          border: `4px solid ${NBE_COLORS.paper}`,
          padding: "30px 28px",
          boxShadow: "0 18px 36px rgba(215,38,30,0.34)",
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, letterSpacing: 2, color: "#FFD43B" }}>
          SEPARATE COLLATERAL SUBSIDIARY
        </div>
        <div style={{ marginTop: 8, fontFamily: NBE_FONTS.serif, fontSize: 48, fontWeight: 900, color: "#FFFFFF" }}>
          SkyMiles IP Ltd.
        </div>
        <div style={{ marginTop: 10, fontFamily: NBE_FONTS.mono, fontSize: 19, color: "#FFFFFF" }}>
          owns brand · member data · partner deals
        </div>
      </div>

      <div style={{ marginTop: 32, fontFamily: NBE_FONTS.hand, fontSize: 52, fontWeight: 700, color: "#FFD43B", transform: "rotate(-1.6deg)" }}>
        pledged directly to lenders!
      </div>
    </div>
  </AbsoluteFill>
);

export const Ep03Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: bHook.startFrame + hcA, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.44, durationFrames: 26 },
    { frame: bPlane.startFrame + pdA + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.34, durationFrames: 36 },
    { frame: bDebt4.startFrame + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.34, durationFrames: 36 },
    { frame: bDebt4.startFrame + d4A + d4B, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.48, durationFrames: 42 },
    { frame: bVerdict.startFrame + vdB, src: "audio/sfx/sfx_card_slap.wav", volume: 0.48, durationFrames: 24 },
  ]);

  // 0.50s (15f) silence dip right before the hero 3D miles_vault $4.01B reveal
  const silenceDips = [
    {
      startFrame: Math.max(0, bDebt4.startFrame + d4A + d4B - 15),
      endFrame: bDebt4.startFrame + d4A + d4B,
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

      {/* Beat 1: hook_collateral — jet engine B-roll -> crimson NOT JETS slam */}
      <Sequence from={bHook.startFrame} durationInFrames={hcA}>
        <VerticalFullBleedBroll
          src="media/ep03/broll/broll_07_jet_engine.mp4"
          kicker="BANKRUPTCY QUESTION"
          headline="SEIZE FIRST?"
          markerSub="what Wall Street wants most"
          durationFrames={hcA}
          brightness={1.22}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bHook.startFrame + hcA} durationInFrames={hcB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <div style={{ position: "absolute", left: SAFE_9X16.left, top: 470, width: SAFE_9X16.width, textAlign: "center" }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 2.5, color: "#FFD43B" }}>
              WALL STREET COLLATERAL
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.serif, fontSize: 132, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.92, letterSpacing: -3 }}>
              Not Jets.
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 700, letterSpacing: 1.4, color: "#FFFFFF" }}>
              CHECK THE 10-K DEBT SCHEDULE
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.hand, fontSize: 58, fontWeight: 700, color: "#FFD43B", transform: "rotate(-2deg)" }}>
              the real collateral is points →
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Beat 2: plane_debt — takeoff B-roll -> aircraft receipt -> ink $972M + boarding pass */}
      <Sequence from={bPlane.startFrame} durationInFrames={pdA}>
        <VerticalFullBleedBroll
          src="media/ep03/broll/broll_01_takeoff.mp4"
          kicker="DELTA FY2025 DEBT SCHEDULE"
          headline="AIRCRAFT DEBT"
          markerSub="backed by physical metal"
          durationFrames={pdA}
          brightness={1.06}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bPlane.startFrame + pdA} durationInFrames={pdB}>
        <GraphPaperDesk drift>
          <ThermalReceipt
            header="DELTA · FY25 10-K"
            subHeader="AIRCRAFT-BACKED FINANCING"
            items={[
              { label: "CERTIFICATES", price: "$894M", sublabel: "equipment trust debt" },
              { label: "AIRCRAFT NOTES", price: "$78M", sublabel: "secured by fleet" },
              { label: "TOTAL AIRCRAFT", price: "$972M", sublabel: "$0.97B total physical collateral" },
            ]}
            footer="FY2025 FORM 10-K DEBT SCHEDULE"
            highlightIndex={2}
            highlightStartFrame={6}
            circleIndex={2}
            circleStartFrame={10}
            printStartFrame={-6}
            framesPerLine={5}
            x={SAFE_9X16.left + 32}
            y={425}
            width={752}
            rotationDeg={-1.3}
          />
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={bPlane.startFrame + pdA + pdB} durationInFrames={pdC}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <div style={{ position: "absolute", left: SAFE_9X16.left, top: 410, width: SAFE_9X16.width, textAlign: "center" }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.3, color: "#FFD43B" }}>
              PHYSICAL FLEET COLLATERAL
            </div>
            <div style={{ marginTop: 18, fontFamily: NBE_FONTS.serif, fontSize: 138, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.92 }}>
              $972M
            </div>
            <div style={{ marginTop: 18, fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, letterSpacing: 1.4, color: NBE_COLORS.paper }}>
              UNDER $1 BILLION ON JETS
            </div>
          </div>
          <PhotoCutout
            src="media/ep03/boarding_pass_cutout.png"
            x={200}
            y={875}
            width={560}
            rotationDeg={-3}
            startFrame={0}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Beat 3: miles_debt — piggy bank B-roll -> SkyMiles IP Ltd. entity diagram (ink) */}
      <Sequence from={bMiles.startFrame} durationInFrames={mdA}>
        <VerticalFullBleedBroll
          src="media/ep03/broll/broll_04_piggy_bank.mp4"
          kicker="ONE LINE HIGHER · FY25 10-K"
          headline="SKYMILES IP"
          markerSub="the points subsidiary"
          durationFrames={mdA}
          brightness={1.22}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bMiles.startFrame + mdA} durationInFrames={mdB}>
        <SkyMilesSubsidiaryCard />
      </Sequence>

      {/* Beat 4: debt_4b — ThermalReceipt ($4.01B) -> cash B-roll -> [SILENCE DIP] -> 3D miles_vault */}
      <Sequence from={bDebt4.startFrame} durationInFrames={d4A}>
        <GraphPaperDesk drift>
          <ThermalReceipt
            header="SKYMILES IP LTD."
            subHeader="SECURED LOYALTY DEBT (FY25)"
            items={[
              { label: "SKYMILES NOTES", price: "$3.42B", sublabel: "4.75% · due 2026–2028" },
              { label: "TERM LOAN", price: "$588M", sublabel: "SOFR + 1.50% · thru Oct 2028" },
              { label: "TOTAL MILES DEBT", price: "$4.01B", sublabel: "exact $4,010M on 10-K" },
            ]}
            footer="FY2025 FORM 10-K DEBT SCHEDULE"
            highlightIndex={2}
            highlightStartFrame={6}
            circleIndex={2}
            circleStartFrame={10}
            printStartFrame={-6}
            framesPerLine={5}
            x={SAFE_9X16.left + 32}
            y={425}
            width={752}
            rotationDeg={1.2}
          />
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={bDebt4.startFrame + d4A} durationInFrames={d4B}>
        <VerticalFullBleedBroll
          src="media/ep03/broll/broll_06_cash.mp4"
          kicker="SKYMILES NOTES + TERM LOAN"
          headline="$3.42B + $588M"
          markerSub="= $4.01B secured on points"
          durationFrames={d4B}
          brightness={1.16}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bDebt4.startFrame + d4A + d4B} durationInFrames={d4C}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.dioramaBg, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: -36, width: 1080, height: 1920 }}>
            <AirlineBankDiorama
              mode="miles_vault"
              width={1080}
              height={1920}
              zoomScale={0.78}
              showLabels={false}
              sweepDurationFrames={d4C}
            />
          </div>
          <div style={{ position: "absolute", left: SAFE_9X16.left, top: 300, width: SAFE_9X16.width }}>
            <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.red, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 700, letterSpacing: 1.8, padding: "7px 14px" }}>
              DELTA FY2025 COLLATERAL AUDIT
            </div>
            <div style={{ marginTop: 12, fontFamily: NBE_FONTS.serif, fontSize: 52, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.02 }}>
              $4.01B Points Vault
            </div>
          </div>
          <div style={{ position: "absolute", left: SAFE_9X16.left, top: 1205, width: SAFE_9X16.width, display: "flex", flexWrap: "wrap", gap: 12 }}>
            {[
              { text: "MILES $4.01B", accent: true },
              { text: "AIRCRAFT $0.97B" },
              { text: "4.1× GAP" },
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

      {/* Beat 5: ratio_4x — runway B-roll -> MarkerChart 4.1x gap */}
      <Sequence from={bRatio.startFrame} durationInFrames={r4A}>
        <VerticalFullBleedBroll
          src="media/ep03/broll/broll_08_fuel_truck.mp4"
          kicker="DERIVED RATIO · FY2025 10-K"
          headline="4.1× MORE"
          markerSub="debt on points than jets"
          durationFrames={r4A}
          brightness={1.04}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bRatio.startFrame + r4A} durationInFrames={r4B}>
        <GraphPaperDesk drift>
          <MarkerChart
            title="Secured Debt ($B)"
            subtitle="Delta FY25 10-K Debt Schedule"
            data={[
              { label: "Aircraft", value: 0.972, displayValue: "$0.97B" },
              { label: "SkyMiles IP", value: 4.01, displayValue: "$4.01B", isRed: true },
            ]}
            maxValue={5.0}
            x={SAFE_9X16.left}
            y={380}
            width={SAFE_9X16.width}
            height={740}
            startFrame={0}
            seed={41}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 1148,
              width: SAFE_9X16.width,
              textAlign: "center",
              fontFamily: NBE_FONTS.hand,
              fontSize: 54,
              fontWeight: 700,
              color: NBE_COLORS.red,
            }}
          >
            <RedPenWrap mode="underline" startFrame={6} durationFrames={12} strokeWidth={5}>
              4.1× more debt on miles!
            </RedPenWrap>
          </div>
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 6: verdict — sky cruise B-roll -> crimson verdict + ForensicStamp */}
      <Sequence from={bVerdict.startFrame} durationInFrames={vdA}>
        <VerticalFullBleedBroll
          src="media/ep03/broll/broll_12_sky_cruise.mp4"
          kicker="THE VERDICT"
          headline="SOFTWARE > METAL"
          markerSub="points beat jet engines"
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
              Points Over
              <br />
              Jet Engines.
            </div>
          </div>
          <ForensicStamp
            topLabel="AUDITED · DAL FY2025 10-K"
            text="4.1× MILES DEBT"
            subLabel="VERIFIED ECONOMICS"
            x={165}
            y={920}
            width={560}
            startFrame={0}
            rotationDeg={-5}
          />
        </AbsoluteFill>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · 4.1× MILES DEBT" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
