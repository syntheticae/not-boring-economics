import React from "react";
import { AbsoluteFill, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CashFloatDiorama } from "../../../components/nbe/CashFloatDiorama";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  Vertical3DStageCard,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
  VerticalStatCard,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { buildVerticalSfx, getEp01Vertical, getVBeat, splitHalf } from "./verticalHelpers";

const CLIP = getEp01Vertical("short2");
const B = (role: string) => getVBeat(CLIP, role);

const bHook = B("balance_sheet_hook");
const bBleed = B("normal_retail_bleed");
const bBack = B("costco_backward");
const bInv = B("inventory_18b");
const bDio = B("dio_27_6d");
const bAp = B("payable_19_8b");
const bDpo = B("dpo_30_1d");
const bSup = B("supplier_float_167b");
const bDef = B("deferred_fees_285b");
const bComb = B("combined_452b");
const bDio3d = B("diorama_float");
const bVerdict = B("verdict_zero_interest");

const [blA, blB] = splitHalf(bBleed.durationFrames);
const [dioA, dioB] = splitHalf(bDio.durationFrames);
const [supA, supB] = splitHalf(bSup.durationFrames);
const [defA, defB] = splitHalf(bDef.durationFrames);
const [coA, coB] = splitHalf(bComb.durationFrames);
const [veA, veB] = splitHalf(bVerdict.durationFrames);

// Exact B-roll frames (sum = fullbleed footage sequences; excludes broll_02_cart.mp4!)
export const brollDurationFrames = 674;

const DioDpoRaceCard: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [4, Math.min(48, dur - 12)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const dioW = (27.6 / 34) * 100 * p;
  const dpoW = (30.1 / 34) * 100 * p;

  return (
    <GraphPaperDesk drift scale={1.03}>
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left,
          top: 505,
          width: SAFE_9X16.width,
          backgroundColor: NBE_COLORS.receipt,
          border: `3.5px solid ${NBE_COLORS.ink}`,
          padding: "42px 36px",
          boxShadow: "0 24px 48px rgba(17,19,22,0.16)",
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2, color: NBE_COLORS.red }}>
          NEGATIVE CASH CYCLE · FY2025
        </div>
        <div style={{ marginTop: 12, fontFamily: NBE_FONTS.serif, fontSize: 48, fontWeight: 900, color: NBE_COLORS.ink }}>
          Who Gets Paid First?
        </div>

        <div style={{ marginTop: 38 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700 }}>
            <span>INVENTORY SOLD (DIO)</span>
            <span>27.6 DAYS</span>
          </div>
          <div style={{ marginTop: 10, height: 52, width: "100%", backgroundColor: "#E8E5DC", border: `2px solid ${NBE_COLORS.ink}` }}>
            <div style={{ height: "100%", width: `${dioW}%`, backgroundColor: NBE_COLORS.ink }} />
          </div>
        </div>

        <div style={{ marginTop: 34 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.red }}>
            <span>SUPPLIERS PAID (DPO)</span>
            <span>30.1 DAYS</span>
          </div>
          <div style={{ marginTop: 10, height: 52, width: "100%", backgroundColor: "#E8E5DC", border: `2px solid ${NBE_COLORS.ink}` }}>
            <div style={{ height: "100%", width: `${dpoW}%`, backgroundColor: NBE_COLORS.red }} />
          </div>
        </div>

        <div style={{ marginTop: 42, textAlign: "center", fontFamily: NBE_FONTS.hand, fontSize: 58, fontWeight: 700, color: NBE_COLORS.red }}>
          <RedPenWrap mode="underline" startFrame={16} durationFrames={12} strokeWidth={5}>
            -2.5 day cash advantage
          </RedPenWrap>
        </div>
      </div>
    </GraphPaperDesk>
  );
};

export const Ep01Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: bInv.startFrame + 8, src: "audio/ep01/sfx_receipt_print.wav", volume: 0.34, durationFrames: 34 },
    { frame: bSup.startFrame + 16, src: "audio/ep01/sfx_marker_squeak.wav", volume: 0.4, durationFrames: 26 },
    { frame: bDef.startFrame + defB - 4, src: "audio/ep01/sfx_cha_ching.wav", volume: 0.46, durationFrames: 42 },
    { frame: bComb.startFrame + coA + 6, src: "audio/ep01/sfx_punch_hit.wav", volume: 0.5, durationFrames: 28 },
    { frame: bVerdict.startFrame + veA + 8, src: "audio/ep01/sfx_card_slap.wav", volume: 0.5, durationFrames: 22 },
  ]);

  const silenceDips = [
    { startFrame: Math.max(0, bDef.startFrame + defA - 15), endFrame: bDef.startFrame + defA, fadeFrames: 4 },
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

      {/* Beat 1: Balance sheet hook */}
      <Sequence from={bHook.startFrame} durationInFrames={bHook.durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_13_office_ledger.mp4"
          kicker="FY2025 BALANCE SHEET"
          headline="$4.5B TRICK"
          markerSub="hidden in plain sight"
          durationFrames={bHook.durationFrames}
          headlineTop={450}
        />
      </Sequence>

      {/* Beat 2: Normal retail bleeds cash */}
      <Sequence from={bBleed.startFrame} durationInFrames={blA}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_17_cardboard_box.mp4"
          kicker="NORMAL RETAIL"
          headline="CASH BLEED"
          markerSub="pay vendors first, wait later"
          durationFrames={blA}
          headlineTop={460}
        />
      </Sequence>
      <Sequence from={bBleed.startFrame + blA} durationInFrames={blB}>
        <VerticalStatCard
          kicker="TRADITIONAL SUPERMARKET"
          bigNumber="PAY 1ST"
          unitLabel="Wait Weeks For Shoppers"
          subNote="ties up working capital"
          circle={false}
          durationFrames={blB}
        />
      </Sequence>

      {/* Beat 3: Costco runs the clock backward */}
      <Sequence from={bBack.startFrame} durationInFrames={bBack.durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_05_forklift.mp4"
          kicker="COSTCO REVERSAL"
          headline="BACKWARD."
          durationFrames={bBack.durationFrames}
          headlineTop={480}
        />
      </Sequence>

      {/* Beat 4: $18.12B Inventory ledger */}
      <Sequence from={bInv.startFrame} durationInFrames={bInv.durationFrames}>
        <GraphPaperDesk drift>
          <PnLStatement
            filingTag="FY2025 BALANCE SHEET"
            title="Working Capital"
            period="AUG 31, 2025"
            rows={[
              { label: "Merchandise Inventory", value: "$18,116", pct: "27.6d", highlightRed: false },
              { label: "Annual COGS Base", value: "$239,886", pct: "13.2x", indent: true },
              { label: "Accounts Payable", value: "$19,783", pct: "30.1d", isSubtotal: true },
              { label: "Deferred Fees", value: "$2,854", pct: "PREPAID", isTotal: true, highlightRed: true },
            ]}
            activeRowIndex={0}
            circleRowIndex={0}
            circleStartFrame={16}
            startFrame={0}
            framesPerRow={8}
            x={SAFE_9X16.left}
            y={500}
            width={SAFE_9X16.width}
            rotationDeg={0.5}
            footnote="Costco FY2025 Form 10-K (USD in millions)"
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 5: 27.6 days DIO */}
      <Sequence from={bDio.startFrame} durationInFrames={dioA}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_04_shelves.mp4"
          kicker="INVENTORY TURNOVER"
          headline="13.2× / YEAR"
          markerSub="pallets vanish fast"
          durationFrames={dioA}
          headlineTop={460}
        />
      </Sequence>
      <Sequence from={bDio.startFrame + dioA} durationInFrames={dioB}>
        <VerticalStatCard
          kicker="DAYS INVENTORY OUTSTANDING"
          bigNumber="27.6d"
          unitLabel="Average Pallet On Floor"
          subNote="member pays right at checkout"
          circle
          durationFrames={dioB}
        />
      </Sequence>

      {/* Beat 6: $19.78B Accounts Payable */}
      <Sequence from={bAp.startFrame} durationInFrames={bAp.durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_16_cargo_port.mp4"
          kicker="ACCOUNTS PAYABLE"
          headline="$19.78B"
          markerSub="owed to suppliers"
          durationFrames={bAp.durationFrames}
          headlineTop={460}
        />
      </Sequence>

      {/* Beat 7: 30.1 days DPO */}
      <Sequence from={bDpo.startFrame} durationInFrames={bDpo.durationFrames}>
        <VerticalStatCard
          kicker="DAYS PAYABLE OUTSTANDING"
          bigNumber="30.1d"
          unitLabel="Time To Pay Factories"
          subNote="2.5 days after you paid"
          circle={false}
          durationFrames={bDpo.durationFrames}
        />
      </Sequence>

      {/* Beat 8: DIO vs DPO race -> $1.67B supplier float */}
      <Sequence from={bSup.startFrame} durationInFrames={supA}>
        <DioDpoRaceCard dur={supA} />
      </Sequence>
      <Sequence from={bSup.startFrame + supA} durationInFrames={supB}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_14_cash_bills.mp4"
          kicker="VENDOR-FUNDED FLOAT"
          headline="$1.67B"
          markerSub="suppliers wait · Costco earns"
          durationFrames={supB}
          headlineTop={460}
        />
      </Sequence>

      {/* Beat 9: [SILENCE DIP] -> +$2.85B Deferred Membership Fees */}
      <Sequence from={bDef.startFrame} durationInFrames={defA}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_06_card.mp4"
          kicker="STACK ON TOP"
          headline="PREPAID FEES"
          durationFrames={defA}
          headlineTop={385}
        >
          <PhotoCutout src="media/nbe/exec_card_cutout.png" x={165} y={675} width={620} rotationDeg={-4} startFrame={2} />
        </VerticalFullBleedBroll>
      </Sequence>
      <Sequence from={bDef.startFrame + defA} durationInFrames={defB}>
        <VerticalStatCard
          kicker="DEFERRED MEMBERSHIP LIABILITY"
          bigNumber="+$2.85B"
          unitLabel="Prepaid Annual Card Cash"
          subNote="collected upfront every year"
          circle
          durationFrames={defB}
        />
      </Sequence>

      {/* Beat 10: Combined $4.52B float */}
      <Sequence from={bComb.startFrame} durationInFrames={coA}>
        <GraphPaperDesk drift>
          <MarkerChart
            title="Zero-Interest Float"
            subtitle="FY2025 BALANCE SHEET (USD BILLIONS)"
            data={[
              { label: "Vendor Float", value: 1.67, displayValue: "$1.67B" },
              { label: "Prepaid Fees", value: 2.85, displayValue: "$2.85B" },
              { label: "Total Float", value: 4.52, displayValue: "$4.52B", isRed: true },
            ]}
            maxValue={5.4}
            x={SAFE_9X16.left}
            y={380}
            width={SAFE_9X16.width}
            height={780}
            startFrame={0}
            seed={67}
          />
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={bComb.startFrame + coA} durationInFrames={coB}>
        <VerticalStatCard
          kicker="COMBINED WORKING CAPITAL FLOAT"
          bigNumber="~$4.52B"
          unitLabel="Zero-Interest Cash"
          subNote="built by shoppers + vendors"
          circle
          durationFrames={coB}
        />
      </Sequence>

      {/* Beat 11: Bright Studio 3D CashFloatDiorama */}
      <Sequence from={bDio3d.startFrame} durationInFrames={bDio3d.durationFrames}>
        <Vertical3DStageCard
          kicker="CASH-FLOW ENGINE · 3D AUDIT"
          headline="Paid 2.5 Days Early"
          pills={[
            { text: "FLOAT ~$4.52B", accent: true },
            { text: "DIO 27.6d" },
            { text: "DPO 30.1d" },
          ]}
        >
          <CashFloatDiorama
            width={1080}
            height={1100}
            showLabels={false}
            zoomScale={0.68}
            sweepDurationFrames={bDio3d.durationFrames}
          />
        </Vertical3DStageCard>
      </Sequence>

      {/* Beat 12: Verdict Stamp */}
      <Sequence from={bVerdict.startFrame} durationInFrames={veA}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_15_cash_fan.mp4"
          kicker="NOT NORMAL RETAIL"
          headline="FREE CAPITAL"
          durationFrames={veA}
          headlineTop={470}
        />
      </Sequence>
      <Sequence from={bVerdict.startFrame + veA} durationInFrames={veB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red, justifyContent: "center", alignItems: "center", paddingBottom: 390 }}>
          <div style={{ width: SAFE_9X16.width, marginRight: 120, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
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
            <div style={{ marginTop: 28, fontFamily: NBE_FONTS.serif, fontSize: 60, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
              Negative Working
              <br />
              Capital Machine.
            </div>
          </div>
          <ForensicStamp text="0% INTEREST" x={155} y={1020} width={650} startFrame={6} rotationDeg={-5} />
        </AbsoluteFill>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · CASH FLOAT" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
