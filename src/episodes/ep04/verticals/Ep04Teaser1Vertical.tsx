import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { PrimeTollDiorama } from "../../../components/nbe/PrimeTollDiorama";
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
import { buildVerticalSfx, getEp04Vertical, getVBeat, splitHalf } from "./verticalHelpers";

const CLIP = getEp04Vertical("teaser1");
const B = (role: string) => getVBeat(CLIP, role);

const bHook = B("hook_box");
const bShip = B("ship_cost");
const bOp = B("op_profit");
const bAd = B("ad_toll");
const bSeller = B("seller_cross");
const bCta = B("cta_audit");

// Exact sub-cut durations tuned for 49.8% B-roll and <= 86f (2.87s) max hold
const hookA = bHook.durationFrames; // 64 (B-roll)
const shipA = 80; // Crimson x-strike slam
const shipB = bShip.durationFrames - shipA; // 86 (B-roll)
const [opA, opB] = splitHalf(bOp.durationFrames); // 55 (Paper), 55 (B-roll)
// 222f split into 3 punchy sub-cuts (74f each = 2.47s)
const adA = 74; // 3D box_toll
const adB = 74; // B-roll
const adC = bAd.durationFrames - adA - adB; // 74 (Ink compare)
const [slA, slB] = splitHalf(bSeller.durationFrames); // 67 (B-roll), 67 (Paper receipt)
const [ctaA, ctaB] = splitHalf(bCta.durationFrames); // 55 (B-roll), 55 (Crimson CTA)

// Exact B-roll frames: hookA (64) + shipB (86) + opB (55) + adB (74) + slA (67) + ctaA (55) = 401 (49.8%)
export const brollDurationFrames = 401;

const AdVsYoutubeInkCard: React.FC = () => (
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
          fontSize: 19,
          fontWeight: 700,
          letterSpacing: 2.1,
          color: NBE_COLORS.red,
        }}
      >
        SEC FILINGS · AD REVENUE BENCHMARK
      </div>
      <div
        style={{
          marginTop: 14,
          fontFamily: NBE_FONTS.serif,
          fontSize: 56,
          fontWeight: 900,
          color: "#FFFFFF",
          lineHeight: 1.0,
        }}
      >
        Nearly 2× YouTube
      </div>

      {/* YouTube FY25 bar */}
      <div style={{ marginTop: 44 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 34,
              fontWeight: 700,
              color: "#C6C6C1",
            }}
          >
            YOUTUBE ADS · FY25
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 38,
              fontWeight: 700,
              color: "#C6C6C1",
            }}
          >
            $40.4B
          </span>
        </div>
        <div
          style={{
            marginTop: 10,
            height: 44,
            width: "100%",
            backgroundColor: "#24262B",
            border: "2.5px solid #6B6B6B",
          }}
        >
          <div style={{ width: "51.4%", height: "100%", backgroundColor: NBE_COLORS.barGrey }} />
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: NBE_FONTS.mono,
            fontSize: 17,
            color: "#9A9A94",
          }}
        >
          Alphabet FY2025 Form 10-K ($40.367B)
        </div>
      </div>

      {/* Amazon Q3-26 Annualized bar */}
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
            AMAZON ADS · Q3-26*
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 44,
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            <RedPenWrap
              mode="circle"
              startFrame={6}
              durationFrames={12}
              color={NBE_COLORS.red}
              strokeWidth={5}
              padX={14}
              padY={6}
            >
              $78.5B
            </RedPenWrap>
          </span>
        </div>
        <div
          style={{
            marginTop: 14,
            height: 48,
            width: "100%",
            backgroundColor: "#24262B",
            border: "2.5px solid #FFFFFF",
          }}
        >
          <div style={{ width: "100%", height: "100%", backgroundColor: NBE_COLORS.red }} />
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: NBE_FONTS.mono,
            fontSize: 17,
            color: "#E5E2D9",
            fontWeight: 700,
          }}
        >
          *Derived: Q3-26 $19.64B×4 · FY25 actual $68.6B (1.7×)
        </div>
      </div>

      <div
        style={{
          marginTop: 36,
          textAlign: "center",
          fontFamily: NBE_FONTS.hand,
          fontSize: 50,
          fontWeight: 700,
          color: "#FFFFFF",
          transform: "rotate(-1.6deg)",
        }}
      >
        ads pay for the cardboard
      </div>
    </div>
  </AbsoluteFill>
);

export const Ep04Teaser1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    {
      frame: bShip.startFrame,
      src: "audio/sfx/sfx_punch_hit.wav",
      volume: 0.44,
      durationFrames: 26,
    },
    {
      frame: bAd.startFrame,
      src: "audio/sfx/sfx_cha_ching.wav",
      volume: 0.48,
      durationFrames: 42,
    },
    {
      frame: bAd.startFrame + adA + adB,
      src: "audio/sfx/sfx_card_slap.wav",
      volume: 0.42,
      durationFrames: 24,
    },
    {
      frame: bSeller.startFrame + slA + 6,
      src: "audio/sfx/sfx_receipt_print.wav",
      volume: 0.34,
      durationFrames: 36,
    },
  ]);

  // 0.50s (15f) silence dip right before the hero 3D PrimeTollDiorama $78.5B reveal
  const silenceDips = [
    {
      startFrame: Math.max(0, bAd.startFrame - 15),
      endFrame: bAd.startFrame,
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

      {/* Beat 1: hook_box — daylight porch box B-roll (64f) */}
      <Sequence from={bHook.startFrame} durationInFrames={hookA}>
        <VerticalFullBleedBroll
          src="media/ep04/broll/broll_01_porch_box.mp4"
          kicker="PRIME SHIPPING · AUDIT"
          headline="FREE SHIPPING?"
          markerSub="never actually free."
          durationFrames={hookA}
          brightness={1.24}
          contrast={1.12}
          headlineTop={450}
        />
      </Sequence>

      {/* Beat 2: ship_cost — crimson single-line x-strike -> delivery truck B-roll */}
      <Sequence from={bShip.startFrame} durationInFrames={shipA}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 470,
              width: SAFE_9X16.width,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 21,
                fontWeight: 700,
                letterSpacing: 2.3,
                color: "#FFFFFF",
              }}
            >
              AMZN · FY2025 FORM 10-K
            </div>
            <div style={{ marginTop: 32 }}>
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
                  fontSize: 40,
                  fontWeight: 700,
                  letterSpacing: 2,
                  color: "#FFFFFF",
                  whiteSpace: "nowrap",
                }}
              >
                FREE SHIPPING
              </RedPenWrap>
            </div>
            <div
              style={{
                marginTop: 28,
                fontFamily: NBE_FONTS.serif,
                fontSize: 122,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 0.94,
                letterSpacing: -3,
              }}
            >
              FY25 Bill
            </div>
            <div
              style={{
                marginTop: 26,
                fontFamily: NBE_FONTS.hand,
                fontSize: 58,
                fontWeight: 700,
                color: "#FFFFFF",
                transform: "rotate(-2deg)",
              }}
            >
              check the shipping line →
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
      <Sequence from={bShip.startFrame + shipA} durationInFrames={shipB}>
        <VerticalFullBleedBroll
          src="media/ep04/broll/broll_02_delivery_van.mp4"
          kicker="FY2025 SHIPPING ALONE"
          headline="$102.7B"
          markerSub="plus $109.1B fulfillment"
          durationFrames={shipB}
          brightness={1.12}
          headlineTop={455}
        />
      </Sequence>

      {/* Beat 3: op_profit — Paper stat card -> warehouse aisle B-roll */}
      <Sequence from={bOp.startFrame} durationInFrames={opA}>
        <VerticalStatCard
          kicker="FY2025 OPERATING PROFIT"
          bigNumber="$79.98B"
          unitLabel="11.2% Operating Margin"
          subNote="less than shipping alone (1.28×)!"
          tickerText="AMAZON.COM, INC. · FY2025 FORM 10-K · "
          circle
          durationFrames={opA}
        />
      </Sequence>
      <Sequence from={bOp.startFrame + opA} durationInFrames={opB}>
        <VerticalFullBleedBroll
          src="media/ep04/broll/broll_05_warehouse_aisle.mp4"
          kicker="HOW DID IT STILL PROFIT?"
          headline="+$79.98B"
          markerSub="after a $102.7B shipping bill"
          durationFrames={opB}
          brightness={1.06}
          headlineTop={455}
        />
      </Sequence>

      {/* Beat 4: ad_toll — [SILENCE DIP] -> 3D box_toll -> laptop B-roll -> ink YouTube compare */}
      <Sequence from={bAd.startFrame} durationInFrames={adA}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.dioramaBg, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: -80, width: 1080, height: 1920 }}>
            <PrimeTollDiorama
              mode="box_toll"
              width={1080}
              height={1920}
              zoomScale={1.26}
              showCallouts={false}
              sweepDurationFrames={adA}
            />
          </div>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 300,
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
              AMZN · Q3 2026 FORM 10-Q
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: NBE_FONTS.serif,
                fontSize: 52,
                fontWeight: 800,
                color: NBE_COLORS.ink,
                lineHeight: 1.02,
              }}
            >
              $78.5B Ad Tollbooth*
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 1200,
              width: SAFE_9X16.width,
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            {[
              { text: "Q3-26 $19.64B×4", accent: true },
              { text: "FY25 $68.6B" },
              { text: "YOUTUBE $40.4B" },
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
      <Sequence from={bAd.startFrame + adA} durationInFrames={adB}>
        <VerticalFullBleedBroll
          src="media/ep04/broll/broll_08_ad_laptop.mp4"
          kicker="HIDDEN PROFIT ENGINE"
          headline="$78.5B ADS"
          markerSub="Q3-26 annualized pace*"
          durationFrames={adB}
          brightness={1.0}
          contrast={1.08}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bAd.startFrame + adA + adB} durationInFrames={adC}>
        <AdVsYoutubeInkCard />
      </Sequence>

      {/* Beat 5: seller_cross — taping box B-roll -> Q3-26 tollbooth ThermalReceipt */}
      <Sequence from={bSeller.startFrame} durationInFrames={slA}>
        <VerticalFullBleedBroll
          src="media/ep04/broll/broll_04_taping_box.mp4"
          kicker="Q3 2026 FORM 10-Q · TOLLBOOTH"
          headline="3P + ADS = 96.6%"
          markerSub="of Amazon's own online store"
          durationFrames={slA}
          brightness={1.14}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bSeller.startFrame + slA} durationInFrames={slB}>
        <GraphPaperDesk drift>
          <ThermalReceipt
            header="Q3-26 TOLLBOOTH"
            subHeader="FORM 10-Q · DERIVED SHARE"
            items={[
              {
                label: "ONLINE STORES",
                price: "$68.47B",
                sublabel: "first-party retail sales",
                muted: true,
              },
              {
                label: "3P SELLER FEES",
                price: "$46.49B",
                sublabel: "FBA, shipping & commissions",
              },
              {
                label: "AD SERVICES",
                price: "$19.64B",
                sublabel: "+10.9% YoY in Q3-26",
              },
              {
                label: "3P + ADS TOTAL",
                price: "$66.13B",
                sublabel: "96.6% of online stores",
              },
            ]}
            footer="WITH SUBS ($14.0B) → $80.1B > STORE"
            highlightIndex={3}
            highlightStartFrame={6}
            circleIndex={3}
            circleStartFrame={10}
            printStartFrame={-6}
            framesPerLine={4}
            x={SAFE_9X16.left + 32}
            y={405}
            width={752}
            rotationDeg={-1.2}
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 6: cta_audit — conveyor B-roll -> crimson CTA funnel + prime_box_cutout */}
      <Sequence from={bCta.startFrame} durationInFrames={ctaA}>
        <VerticalFullBleedBroll
          src="media/ep04/broll/broll_03_conveyor.mp4"
          kicker="FULL FORENSIC 10-K AUDIT"
          headline="THE TOLLBOOTH."
          markerSub="AMZN · WMT · GOOGL · META"
          durationFrames={ctaA}
          brightness={1.1}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bCta.startFrame + ctaA} durationInFrames={ctaB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 345,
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
                marginTop: 22,
                fontFamily: NBE_FONTS.serif,
                fontSize: 62,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 0.98,
              }}
            >
              Prime Math Audited
            </div>
            <div
              style={{
                marginTop: 22,
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                border: "3.5px solid #FFFFFF",
                padding: "13px 22px",
                fontFamily: NBE_FONTS.condensed,
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: 1.0,
                boxShadow: "6px 6px 0px #111316",
              }}
            >
              TAP RELATED VIDEO → FULL 10-K AUDIT
            </div>
          </div>
          <PhotoCutout
            src="media/ep04/prime_box_cutout.png"
            x={340}
            y={825}
            width={280}
            rotationDeg={-4}
            startFrame={0}
          />
        </AbsoluteFill>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · EP04 TEASER" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
