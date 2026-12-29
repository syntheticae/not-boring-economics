import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import {
  CutoutSpecimenStrip,
  SourceBadge,
  VerticalEvidenceStrip,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS } from "../../../design/tokens";
import { FloatYieldLedgerBoard } from "../../../components/nbe/FloatYieldLedgerBoard";
import { StoredValueVaultDiorama } from "../components/StoredValueVaultDiorama";
import { buildVerticalBlooms, buildVerticalSfx, getEp26Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp26Vertical("short2");
const B1 = getVBeat(CLIP, "hook"); // 0..222 (222f)
const B2 = getVBeat(CLIP, "breakage_proof"); // 222..557 (335f)
const B3 = getVBeat(CLIP, "washington_loophole"); // 557..1202 (645f)
const B4 = getVBeat(CLIP, "loop_turn"); // 1202..1357 (155f)

const S1 = sliceVSubShots(B1, 74); // [74, 74, 74]
const S2 = sliceVSubShots(B2, 84); // [84, 84, 84, 83]
const S3 = sliceVSubShots(B3, 81); // [81, 81, 81, 81, 81, 80, 80, 80]
const S4 = sliceVSubShots(B4, 78); // [78, 77]

/**
 * 8 unique daylight B-roll shots (exact ep26_tsx_plan short2 allocation, 0 duplicates, <= 2.80s per cut):
 * S1[0](74, broll_15_morning_cup) + S1[2](74, broll_11_fanning_hundreds)
 * + S2[0](84, broll_16_desk_notes_coffee) + S2[2](84, broll_12_counting_cash)
 * + S3[3](81, broll_09_portafilter_lock) + S3[5](80, broll_14_glass_banks_sky) + S3[6](80, broll_10_financial_towers)
 * + S4[0](78, broll_13_cash_hands_bright)
 * = 635f (46.8% of 1357f).
 */
export const brollDurationFrames = 635;

/** Aligns VerticalEvidenceStrip cleanly inside SAFE_9X16 (x: 72..888) below VerticalProgressBar (top: 300). */
const SafeEvidenceStrip: React.FC<{ badge: string; sourceRight: string }> = ({ badge, sourceRight }) => (
  <div
    style={{
      position: "absolute",
      left: 12,
      top: 0,
      width: SAFE_9X16.width + 120,
      height: 380,
      pointerEvents: "none",
      zIndex: 34,
    }}
  >
    <VerticalEvidenceStrip badge={badge} sourceRight={sourceRight} top={300} />
  </div>
);

export const Ep26Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 26 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.2, durationFrames: 20 },
    { frame: B3.startFrame + S3[1].startFrame + 14, src: "audio/sfx/paper_snap.wav", volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 536, endFrame: 552, fadeFrames: 4 },
          { startFrame: 1181, endFrame: 1196, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..222) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep26/broll/broll_15_morning_cup.mp4"
          kicker="GIFT CARD AUDIT · FY2026 10-K"
          headline="$222M FREE"
          markerSub="Never toss your old Starbucks card..."
          durationFrames={S1[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep26/green_coffee_cup_cutout.png"
            label="FORGOTTEN BAL."
            sublabel="$222.2M / yr!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={62}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-18}
          surface="crimson"
          eyebrow="SBUX FY26 FORM 10-K · NOTE 1"
          title="$222.2M FREE"
          sub="Forgotten gift cards paid Starbucks $222M at literally zero coffee cost!"
          sourceRight="SBUX FY26 10-K"
          rows={[
            { label: "FY26 Breakage Revenue", value: "$222.2M", accent: true },
            { label: "Coffee & Milk Cost", value: "$0.00" },
            { label: "Share of Operating Profit", value: "6.02%", accent: true },
          ]}
          footer="$652.2M CUMULATIVE BREAKAGE (FY24–FY26)"
          bottomCallout={{
            label: "ZERO-COGS PROFIT",
            note: "Zero beans · zero labor",
            metric: "6.02%",
          }}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep26/broll/broll_11_fanning_hundreds.mp4"
          kicker="ZERO BEANS · ZERO MILK · ZERO LABOR"
          headline="ZERO COST"
          markerSub="Pure corporate profit from forgotten cards."
          durationFrames={S1[2].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      {/* Beat 2: breakage_proof (222..557) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep26/broll/broll_16_desk_notes_coffee.mp4"
          kicker="BURIED IN A KITCHEN DRAWER"
          headline="STRAY DOLLARS"
          markerSub="Half-spent cards & forgotten app logins add up."
          durationFrames={S2[0].durationFrames}
          brightness={1.08}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="BREAKAGE & FLOAT LEDGER · NOTE 1" sourceRight="SBUX FY26 10-K" />
            <div style={{ position: "absolute", left: SAFE_9X16.left, top: 356, width: SAFE_9X16.width }}>
              <FloatYieldLedgerBoard
                compact
                startFrame={-24}
                stampFrame={10}
                modelBadge="BREAKAGE PROFIT LEDGER"
                headline="Forgotten Cards → *$222.2M* Annual Breakage"
                leftStageTitle="STAGE 1 · UNREDEEMED FLOAT"
                rightStageTitle="STAGE 2 · ANNUAL BREAKAGE SCALE"
                stampLabel="$222.2M BREAKAGE · $0 COFFEE COST"
                floatRows={[
                  {
                    label: "FY26 BREAKAGE REVENUE",
                    value: "$222.2M",
                    sub: "6.02% of GAAP operating profit",
                    accent: true,
                  },
                  {
                    label: "3-YEAR CUMULATIVE",
                    value: "$652.2M",
                    sub: "FY24 $207.6M + FY25 $222.4M + FY26",
                  },
                  {
                    label: "TOTAL PREPAID FLOAT",
                    value: "$1.68B",
                    sub: "0.00% interest · never expires",
                    accent: true,
                  },
                ]}
                spreadBars={[
                  {
                    label: "CHIPOTLE (FY25)",
                    ratePct: 0.69,
                    rateLabel: "$27.9M",
                    annualCostLabel: "1.0× BASE",
                  },
                  {
                    label: "SBUX FY24 BREAKAGE",
                    ratePct: 5.14,
                    rateLabel: "$207.6M",
                    annualCostLabel: "3.84% OP",
                  },
                  {
                    label: "SBUX FY26 BREAKAGE",
                    ratePct: 5.5,
                    rateLabel: "$222.2M",
                    annualCostLabel: "6.02% OP",
                    isRed: true,
                  },
                ]}
                settlementMetrics={[
                  { label: "FY26 BREAKAGE", value: "$222.2M", isRed: true },
                  { label: "COFFEE COST", value: "$0.00" },
                  { label: "OP PROFIT %", value: "6.02%", isRed: true },
                ]}
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep26/broll/broll_12_counting_cash.mp4"
          kicker="ASC 606 REVENUE ACCOUNTING"
          headline="BOOKED AS CASH"
          markerSub="Unredeemed balances become corporate revenue."
          durationFrames={S2[2].durationFrames}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="3-YEAR BREAKAGE"
            unitLabel="SBUX 10-K"
            bars={[
              { label: "FY2024 Audited", value: 207.6, displayValue: "$207.6M" },
              { label: "FY2025 Audited", value: 222.4, displayValue: "$222.4M" },
              { label: "FY2026 Audited", value: 222.2, displayValue: "$222.2M", isRed: true },
            ]}
            position="bottom-right"
            tone="paper"
            vertical
            startFrame={6}
            durationFrames={72}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-18}
          surface="ink"
          eyebrow="CORPORATE ACCOUNTING · ASC 606"
          title='"BREAKAGE"'
          sub="Permanently unredeemed card balances turn straight into booked revenue!"
          sourceRight="SBUX FY26 10-K"
          rows={[
            { label: "Company-Op Breakage", value: "$198.2M" },
            { label: "Licensed Store Breakage", value: "$24.0M" },
            { label: "FY26 Audited Total", value: "$222.2M", accent: true },
          ]}
          footer="ZERO EXPIRATION DATES · ZERO DORMANCY FEES"
          bottomCallout={{
            label: "3-YEAR TOTAL",
            note: "FY24 + FY25 + FY26 audited",
            metric: "$652.2M",
          }}
        />
      </Sequence>

      {/* Beat 3: washington_loophole (557..1202) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="AUDITED BREAKAGE RECEIPT · NOTE 1" sourceRight="SBUX FY26 10-K" />
          <ThermalReceipt
            header="STARBUCKS BREAKAGE"
            subHeader="FY2026 FORM 10-K · NOTE 1 AUDITED"
            items={[
              { label: "FY26 BREAKAGE", price: "$222.2M", sublabel: "Abandoned card & app balances" },
              { label: "COFFEE COST", price: "$0.00", sublabel: "Zero beans roasted or milk steamed" },
              { label: "OP PROFIT SHARE", price: "6.0%", sublabel: "6.02% of $3,691.1M GAAP op income" },
              { label: "3-YR BREAKAGE", price: "$652.2M", sublabel: "FY2024–FY2026 cumulative" },
            ]}
            footer="ZERO COFFEE SERVED · PURE PROFIT"
            highlightIndex={0}
            highlightStartFrame={-10}
            circleIndex={0}
            circleStartFrame={6}
            printStartFrame={-24}
            framesPerLine={3}
            x={SAFE_9X16.left + 24}
            y={374}
            width={SAFE_9X16.width - 48}
            rotationDeg={-1.1}
          />
          <CutoutSpecimenStrip
            src="media/ep26/green_coffee_cup_cutout.png"
            tag="ZERO DRINKS BREWED"
            caption="$222.2M booked in FY26 at $0 beverage COGS — supplying 6.0% of total operating profit."
            left={SAFE_9X16.left + 8}
            bottom={706}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="SBUX FY26 10-K"
            text="Note 1: $222.2M Breakage · 6.02% Op Profit"
            left={SAFE_9X16.left + 8}
            bottom={644}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: "#F2EFE9" }}>
          <StoredValueVaultDiorama
            width={1080}
            height={1920}
            mode="breakage_siphon"
            startFrame={-36}
            sweepDurationFrames={150}
            zoomScale={0.86}
            showCallouts={false}
            showLedgerGrid={false}
            editorialLayer={{
              showLedgerGrid: true,
              notes: [
                {
                  badge: "0% PREPAID VAULT",
                  text: "$1.68B float\nfeeds the siphon",
                  x: SAFE_9X16.left + 8,
                  y: 406,
                  arrowStartX: 256,
                  arrowStartY: 536,
                  targetX: 490,
                  targetY: 790,
                  curveOffset: 30,
                  startFrame: 22,
                  fontSize: 38,
                  maxWidth: 340,
                  seed: 261,
                },
                {
                  badge: "BREAKAGE SIPHON",
                  text: "$222.2M / yr\n6.0% op profit!",
                  x: SAFE_9X16.left + 428,
                  y: 452,
                  arrowStartX: 696,
                  arrowStartY: 582,
                  targetX: 742,
                  targetY: 825,
                  curveOffset: -24,
                  startFrame: 42,
                  fontSize: 38,
                  maxWidth: 360,
                  seed: 262,
                },
              ],
              stamp: {
                topLabel: "FY2026 FORM 10-K · NOTE 1",
                text: "ZERO COGS",
                subLabel: "$222.2M PURE PROFIT",
                x: SAFE_9X16.left + 12,
                y: 1106,
                width: 410,
                rotationDeg: -2.4,
                startFrame: 50,
              },
            }}
          />
          <SafeEvidenceStrip badge="3D BREAKAGE SIPHON · FY2026" sourceRight="SBUX FY26 10-K" />
          <SourceBadge
            tag="SBUX NOTE 1 & 11"
            text="$1.68B 0% Vault → $222.2M Zero-COGS Breakage"
            left={SAFE_9X16.left + 8}
            bottom={642}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="PEER BREAKAGE COMPARISON · 10-K" sourceRight="SBUX & CMG 10-K" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 366 }}>
              <EditorialBarChart
                title="*8×* BIGGER BREAKAGE"
                subtitle="Audited annual unredeemed gift card revenue"
                rows={[
                  { label: "Starbucks (FY26)", value: 222.2, displayValue: "$222.2M", isRed: true, note: "6.0% op profit" },
                  { label: "Chipotle (FY25)", value: 27.9, displayValue: "$27.9M", note: "1.4% op profit" },
                ]}
                surface="ink"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={470}
                startFrame={-18}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={262}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep26/vault_wheel_cutout.png"
              tag="6.02% OF OPERATING PROFIT"
              caption="Forgotten Starbucks balances beat Chipotle's gift card breakage 8.0× ($222.2M vs. $27.9M)."
              left={SAFE_9X16.left + 8}
              bottom={706}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="SEC FORM 10-K"
              text="SBUX $222.2M (FY26) vs. CMG $27.9M (FY25)"
              left={SAFE_9X16.left + 8}
              bottom={644}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep26/broll/broll_09_portafilter_lock.mp4"
          kicker="6.02% OF FY26 OPERATING PROFIT"
          headline="ZERO BEANS ROASTED"
          markerSub="$222.2M booked without pulling a single shot."
          durationFrames={S3[3].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep26/green_coffee_cup_cutout.png"
            label="$0 COGS"
            sublabel="6.0% op profit!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={68}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-18}
          surface="crimson"
          eyebrow="UNCLAIMED PROPERTY · ESCHEATMENT"
          title="19 STATES SEIZE"
          sub="Abandon cash in a bank or card in 19 states — and the state seizes it!"
          sourceRight="WA RCW 63.30"
          rows={[
            { label: "Dormant Bank Accounts", value: "STATE SEIZES" },
            { label: "States Seizing Gift Cards", value: "19 STATES (INCL. DE)", accent: true },
            { label: "Washington State Law", value: "EXEMPT (RCW 63.30)" },
          ]}
          footer="INCORPORATION STATE DECIDES WHO KEEPS IT"
          bottomCallout={{
            label: "ESCHEATMENT GAP",
            note: "19 states seize dormant cards",
            metric: "19 STATES",
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep26/broll/broll_14_glass_banks_sky.mp4"
          kicker="BANKS MUST REMIT DORMANT CASH"
          headline="SEIZED BY STATE"
          markerSub="Unclaimed checking balances go to state treasuries."
          durationFrames={S3[5].durationFrames}
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep26/broll/broll_10_financial_towers.mp4"
          kicker="INCORPORATED IN WASHINGTON STATE"
          headline="WA STATE EXEMPT"
          markerSub="Local statute exempts compliant gift cards."
          durationFrames={S3[6].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep26/vault_wheel_cutout.png"
            label="RCW 63.30"
            sublabel="WA State Exempt!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={68}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-18}
          surface="ink"
          eyebrow="WASHINGTON STATE · RCW 63.30 EXEMPT"
          title="EXEMPT BY LAW"
          sub="Washington exempts compliant gift cards from state seizure — vs. 19 states that seize!"
          sourceRight="WA RCW 63.30"
          rows={[
            { label: "19 States (incl. Delaware)", value: "SEIZE DORMANT CARDS" },
            { label: "Washington (RCW 63.30)", value: "EXEMPT", accent: true },
            { label: "FY26 Breakage Retained", value: "$222.2M", accent: true },
          ]}
          footer="ASC 606 BREAKAGE NET OF STATE REMITTANCES"
          bottomCallout={{
            label: "WA STATUTE",
            note: "RCW 63.30 / ch. 19.240",
            metric: "EXEMPT",
          }}
        />
      </Sequence>

      {/* Beat 4: loop_turn (1202..1357) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep26/broll/broll_13_cash_hands_bright.mp4"
          kicker="STRAY DOLLARS → CORPORATE PROFIT"
          headline="PURE PROFIT"
          markerSub="Your stray coffee change goes straight to the books."
          durationFrames={S4[0].durationFrames}
          brightness={1.04}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-18}
          surface="crimson"
          eyebrow="ZERO-COGS BREAKAGE · SEAMLESS LOOP"
          title="SO NEVER TOSS..."
          sub="Most of your stray coffee change turns directly into pure corporate profit, so..."
          sourceRight="SBUX FY26 10-K"
          rows={[
            { label: "FY26 Breakage Revenue", value: "$222.2M", accent: true },
            { label: "Operating Profit Share", value: "6.02% ($0 COGS)", accent: true },
          ]}
          footer="SO..."
          bottomCallout={{
            label: "3-YR BREAKAGE",
            note: "Straight to operating profit",
            metric: "$652.2M",
          }}
        />
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
