import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { PrimeTollDiorama } from "../../../components/nbe/PrimeTollDiorama";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { buildVerticalSfx, getEp04Vertical, getVBeat, splitHalf } from "./verticalHelpers";

const CLIP = getEp04Vertical("short2");
const B = (role: string) => getVBeat(CLIP, role);

const bHook = B("hook_float");
const bInv25 = B("inv_ap_25");
const bSpread = B("spread_26");
const bGap = B("gap_116");
const bPrime = B("add_prime");
const bVerdict = B("verdict");

// Exact sub-cut durations tuned for 48.6% B-roll and <= 95f (3.17s) max hold
const [hfA, hfB] = splitHalf(bHook.durationFrames); // 95 (B-roll), 95 (Crimson $116B @ 0%)

const iaA = 76; // B-roll
const iaB = 77; // Paper ThermalReceipt FY25 Inv vs AP
const iaC = bInv25.durationFrames - iaA - iaB; // 76 (B-roll)

const spA = 77; // Ink Q3-26 surge card
const spB = 76; // B-roll
const spC = bSpread.durationFrames - spA - spB; // 77 (Paper MarkerChart chronological FY25 -> Q3-26)

const gpA = 44; // B-roll
const gpB = bGap.durationFrames - gpA; // 56 (3D capex_vault)

const [apA, apB] = splitHalf(bPrime.durationFrames); // 81 (B-roll), 81 (Paper ThermalReceipt total)

const vdA = 38; // B-roll
const vdB = bVerdict.durationFrames - vdA; // 50 (Crimson stamp)

// Exact B-roll frames: hfA (95) + iaA (76) + iaC (76) + spB (76) + gpA (44) + apA (81) + vdA (38) = 486 (48.6%)
export const brollDurationFrames = 486;

const Q3SurgeInkCard: React.FC = () => (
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
        SEP 30, 2026 · Q3 FORM 10-Q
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
        The Gap Exploded
      </div>

      {/* Inventory bar */}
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
            INVENTORIES · Q3-26
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 38,
              fontWeight: 700,
              color: "#C6C6C1",
            }}
          >
            $42.63B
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
          <div style={{ width: "26.9%", height: "100%", backgroundColor: NBE_COLORS.barGrey }} />
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: NBE_FONTS.mono,
            fontSize: 17,
            color: "#9A9A94",
          }}
        >
          up +$4.3B vs FY25 ($38.33B)
        </div>
      </div>

      {/* Accounts Payable bar */}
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
            ACCOUNTS PAYABLE
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 42,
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
              $158.72B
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
          up +$36.8B in 9 months (vs $121.91B FY25)
        </div>
      </div>

      <div
        style={{
          marginTop: 38,
          textAlign: "center",
          fontFamily: NBE_FONTS.hand,
          fontSize: 50,
          fontWeight: 700,
          color: "#FFFFFF",
          transform: "rotate(-1.6deg)",
        }}
      >
        suppliers wait. Amazon keeps the cash.
      </div>
    </div>
  </AbsoluteFill>
);

export const Ep04Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    {
      frame: bHook.startFrame + hfA,
      src: "audio/sfx/sfx_punch_hit.wav",
      volume: 0.44,
      durationFrames: 26,
    },
    {
      frame: bInv25.startFrame + iaA + 6,
      src: "audio/sfx/sfx_receipt_print.wav",
      volume: 0.34,
      durationFrames: 36,
    },
    {
      frame: bGap.startFrame + gpA,
      src: "audio/sfx/sfx_cha_ching.wav",
      volume: 0.48,
      durationFrames: 42,
    },
    {
      frame: bPrime.startFrame + apA + 6,
      src: "audio/sfx/sfx_receipt_print.wav",
      volume: 0.34,
      durationFrames: 36,
    },
    {
      frame: bVerdict.startFrame + vdA,
      src: "audio/sfx/sfx_card_slap.wav",
      volume: 0.48,
      durationFrames: 24,
    },
  ]);

  // 0.50s (15f) silence dip right before the hero 3D capex_vault $116.08B float reveal
  const silenceDips = [
    {
      startFrame: Math.max(0, bGap.startFrame + gpA - 15),
      endFrame: bGap.startFrame + gpA,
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

      {/* Beat 1: hook_float — $100 bills B-roll -> crimson $116B @ 0% slam */}
      <Sequence from={bHook.startFrame} durationInFrames={hfA}>
        <VerticalFullBleedBroll
          src="media/ep04/broll/broll_11_card_cash.mp4"
          kicker="Q3 2026 BALANCE SHEET · AMZN"
          headline="$116B @ 0%"
          markerSub="lent by suppliers upfront"
          durationFrames={hfA}
          brightness={0.96}
          contrast={1.1}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bHook.startFrame + hfA} durationInFrames={hfB}>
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
                fontSize: 21,
                fontWeight: 700,
                letterSpacing: 2.3,
                color: "#FFFFFF",
              }}
            >
              ZERO-INTEREST SUPPLIER FLOAT
            </div>
            <div
              style={{
                marginTop: 22,
                fontFamily: NBE_FONTS.serif,
                fontSize: 138,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 0.92,
                letterSpacing: -4,
              }}
            >
              $116B
            </div>
            <div
              style={{
                marginTop: 22,
                fontFamily: NBE_FONTS.condensed,
                fontSize: 40,
                fontWeight: 700,
                letterSpacing: 1.4,
                color: "#FFFFFF",
              }}
            >
              AT 0.0% INTEREST RATE
            </div>
            <div
              style={{
                marginTop: 22,
                fontFamily: NBE_FONTS.hand,
                fontSize: 56,
                fontWeight: 700,
                color: "#FFFFFF",
                transform: "rotate(-2deg)",
              }}
            >
              before a single item sells
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Beat 2: inv_ap_25 — warehouse B-roll -> FY25 ThermalReceipt -> taping box B-roll */}
      <Sequence from={bInv25.startFrame} durationInFrames={iaA}>
        <VerticalFullBleedBroll
          src="media/ep04/broll/broll_05_warehouse_aisle.mp4"
          kicker="FY2025 FORM 10-K · BALANCE SHEET"
          headline="INV: $38.3B"
          markerSub="goods sitting on shelves"
          durationFrames={iaA}
          brightness={1.06}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bInv25.startFrame + iaA} durationInFrames={iaB}>
        <GraphPaperDesk drift>
          <ThermalReceipt
            header="AMZN · FY2025 10-K"
            subHeader="DEC 31, 2025 BALANCE SHEET"
            items={[
              {
                label: "INVENTORIES",
                price: "$38.33B",
                sublabel: "stock in warehouses",
                muted: true,
              },
              {
                label: "ACCOUNTS PAYABLE",
                price: "$121.91B",
                sublabel: "still owed to suppliers",
              },
              {
                label: "AP − INVENTORY",
                price: "$83.58B",
                sublabel: "free working-capital float",
              },
            ]}
            footer="DERIVED SPREAD · FY2025 10-K"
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
      <Sequence from={bInv25.startFrame + iaA + iaB} durationInFrames={iaC}>
        <VerticalFullBleedBroll
          src="media/ep04/broll/broll_04_taping_box.mp4"
          kicker="FY2025 SUPPLIER SPREAD"
          headline="$121.9B OWED"
          markerSub="3.2× larger than inventory"
          durationFrames={iaC}
          brightness={1.14}
          headlineTop={455}
        />
      </Sequence>

      {/* Beat 3: spread_26 — Ink Q3 surge -> conveyor B-roll -> chronological MarkerChart */}
      <Sequence from={bSpread.startFrame} durationInFrames={spA}>
        <Q3SurgeInkCard />
      </Sequence>
      <Sequence from={bSpread.startFrame + spA} durationInFrames={spB}>
        <VerticalFullBleedBroll
          src="media/ep04/broll/broll_03_conveyor.mp4"
          kicker="Q3 2026 · ACCOUNTS PAYABLE"
          headline="$158.72B"
          markerSub="up from $121.91B in FY25"
          durationFrames={spB}
          brightness={1.1}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bSpread.startFrame + spA + spB} durationInFrames={spC}>
        <GraphPaperDesk drift>
          <MarkerChart
            title="Supplier Float (AP − Inv)"
            subtitle="FY25 10-K → Q3-26 10-Q ($B)"
            data={[
              { label: "FY25", value: 83.584, displayValue: "$83.6B" },
              { label: "Q3-26", value: 116.083, displayValue: "$116.1B", isRed: true },
            ]}
            maxValue={138}
            x={SAFE_9X16.left}
            y={380}
            width={SAFE_9X16.width}
            height={740}
            startFrame={0}
            seed={64}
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
              +$32.5B more float in 9 months!
            </RedPenWrap>
          </div>
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 4: gap_116 — server rack B-roll -> [SILENCE DIP] -> 3D capex_vault */}
      <Sequence from={bGap.startFrame} durationInFrames={gpA}>
        <VerticalFullBleedBroll
          src="media/ep04/broll/broll_10_server_rack.mp4"
          kicker="SUBTRACT THE TWO · Q3-26"
          headline="$116.08B"
          markerSub="free supplier float"
          durationFrames={gpA}
          brightness={1.26}
          contrast={1.1}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bGap.startFrame + gpA} durationInFrames={gpB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.dioramaBg, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: -80, width: 1080, height: 1920 }}>
            <PrimeTollDiorama
              mode="capex_vault"
              width={1080}
              height={1920}
              zoomScale={1.26}
              showCallouts={false}
              sweepDurationFrames={gpB}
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
              AP $158.72B − INV $42.63B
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
              $116.08B Free Float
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
              { text: "FLOAT $116.1B", accent: true },
              { text: "0% INTEREST" },
              { text: "Q3-26 10-Q" },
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

      {/* Beat 5: add_prime — porch box B-roll -> total float ThermalReceipt */}
      <Sequence from={bPrime.startFrame} durationInFrames={apA}>
        <VerticalFullBleedBroll
          src="media/ep04/broll/broll_01_porch_box.mp4"
          kicker="PLUS UNEARNED REVENUE"
          headline="+$21.71B"
          markerSub="Prime fees & gift cards upfront"
          durationFrames={apA}
          brightness={1.24}
          contrast={1.12}
          headlineTop={455}
        />
      </Sequence>
      <Sequence from={bPrime.startFrame + apA} durationInFrames={apB}>
        <GraphPaperDesk drift>
          <ThermalReceipt
            header="TOTAL FREE FLOAT"
            subHeader="AMZN Q3-26 FORM 10-Q (DERIVED)"
            items={[
              {
                label: "AP − INVENTORY",
                price: "$116.08B",
                sublabel: "$158.72B AP − $42.63B Inv",
              },
              {
                label: "UNEARNED REVENUE",
                price: "+$21.71B",
                sublabel: "prepaid Prime & gift cards",
              },
              {
                label: "TOTAL FLOAT",
                price: "$137.79B",
                sublabel: "held at 0% before delivery",
              },
            ]}
            footer="SEP 30, 2026 · SEC FORM 10-Q"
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

      {/* Beat 6: verdict — delivery van B-roll -> crimson verdict + ForensicStamp */}
      <Sequence from={bVerdict.startFrame} durationInFrames={vdA}>
        <VerticalFullBleedBroll
          src="media/ep04/broll/broll_02_delivery_van.mp4"
          kicker="THE REAL BUSINESS MODEL"
          headline="NOT JUST A STORE."
          markerSub="a hidden bank."
          durationFrames={vdA}
          brightness={1.12}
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
            <div
              style={{
                marginTop: 28,
                fontFamily: NBE_FONTS.serif,
                fontSize: 68,
                fontWeight: 800,
                color: "#FFFFFF",
                lineHeight: 0.98,
              }}
            >
              Hidden Bank.
            </div>
          </div>
          <ForensicStamp
            topLabel="AUDITED · AMZN Q3-26 10-Q"
            text="$137.8B FLOAT"
            subLabel="VERIFIED ECONOMICS"
            x={165}
            y={920}
            width={560}
            startFrame={0}
            rotationDeg={-5}
          />
        </AbsoluteFill>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · $116B FLOAT" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
