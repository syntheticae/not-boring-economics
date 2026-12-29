import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { EditorialBarChart, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_SURFACES } from "../../../design/tokens";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp29Chapter, sliceSubShots } from "./chapterHelpers";

const CH04 = getEp29Chapter("ch04");
const B1 = getBeat(CH04, "b01_bank_risk_burden"); // 0..565 (565f)
const B2 = getBeat(CH04, "b02_amex_closed_loop"); // 565..1081 (516f)
const B3 = getBeat(CH04, "b03_visa_lean_operating"); // 1081..1558 (477f)
const B4 = getBeat(CH04, "b04_class_b_shield"); // 1558..2234 (676f)

const S1 = sliceSubShots(B1, 136); // [113, 113, 113, 113, 113]
const S2 = sliceSubShots(B2, 136); // [129, 129, 129, 129]
const S3 = sliceSubShots(B3, 136); // [120, 119, 119, 119]
const S4 = sliceSubShots(B4, 136); // [136, 135, 135, 135, 135]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch03 or Ch05:
 * S1[0](113, broll_16_overhead_shoppers) + S2[0](129, broll_01_cash_fan)
 * + S3[0](120, broll_02_dollar_count) + S4[0](136, broll_03_white_shirt_cash)
 * + S4[3](135, broll_04_barista_counter)
 * = 633f (28.3% of 2234f).
 */
export const brollDurationFrames = 633;

export const Ep29Ch04ZeroRiskMachine: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B1.startFrame + S1[3].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B2.startFrame + S2[3].startFrame + 10, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[4].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_bank_risk_burden (0..565) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_16_overhead_shoppers.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="CHAPTER 04 · WHY WALL STREET LENDERS CAN'T MATCH VISA'S MARGINS"
          badgeText="BIGGEST SLICE · SMALLER MARGIN"
          badgeSub="Banks collect ~80% of every swipe fee — yet lending to humans is brutally expensive."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/marble_bank_cutout.png"
            label="LENDING BURDEN"
            sublabel="Defaults eat profit!"
            position="top-right"
            stickerSize={192}
            startFrame={8}
            durationFrames={96}
            seed={2960}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2961}>
            <SafeKicker label="JPMORGAN CHASE FY2025 10-K · THE COST OF LENDING TO HUMANS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard
                tag="JPM CREDIT CARD LOANS"
                sub="Part of $1.49T total loan book!"
                accent="light"
                width={510}
              >
                $247.8B
              </HeroMetricCard>
              <HeroMetricCard
                tag="CREDIT-LOSS PROVISIONS"
                sub="Set aside for unpaid borrower debt!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  $14.2B
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="CARD SHARE OF LOSSES"
                sub="$10.83B hit from Card Services!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  76.2%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="MEGA-ISSUER BALANCE SHEET ($4.42T ASSETS)"
              caption="JPMorgan needs 318,512 employees, massive capital reserves, and branch overhead to run a $247.8B card book."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="3.31% CARD NET CHARGE-OFF RATE"
              caption="Cards generated 76.2% of JPMorgan's $14.21B FY2025 credit-loss provisions (incl. $2.2B Apple Card reserve)."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2962}>
            <SafeKicker label="AUDITED BANK LEDGER · JPMORGAN CHASE FY2025 FORM 10-K" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="JPMORGAN CHASE & CO. · AUDITED FY2025 FORM 10-K"
              filingMeta="FILED FEB 13, 2026 · $182.45B NET REV · $57.05B NET INCOME (31.3%)"
              excerptLines={[
                {
                  text: "JPMorgan carried $247.8 billion in credit card loans ($1.49T total loans) backed by 318,512 global staff.",
                  highlightPhrase: "$247.8 billion in credit card loans",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Annual provision for credit losses reached $14.21 billion — with Card Services driving $10.83 billion (76.2% of the hit).",
                  highlightPhrase: "$14.21 billion",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Lending to humans is brutally expensive!"
              x={140}
              y={192}
              width={1540}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_wheel_cutout.png"
              items={[
                { label: "JPM TOTAL ASSETS", value: "$4.42 TRILLION" },
                { label: "CREDIT-LOSS PROVISION", value: "$14.21 BILLION", accent: true },
                { label: "VISA CARD LOSSES", value: "$0.00 (PURE RAIL)", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2963}>
            <SafeKicker label="PEER CREDIT-LOSS AUDIT · LENDERS vs. PURE PAYMENT RAILS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 186 }}>
              <EditorialBarChart
                title="AUDITED *CREDIT-LOSS PROVISIONS*: BANKS vs. RAILS"
                subtitle="Annual provision for credit losses ($ Billions, audited SEC Form 10-K: JPM/AXP/MA FY25, Visa FY26)"
                rows={[
                  {
                    label: "JPMorgan Chase (Mega-Issuer)",
                    value: 14.21,
                    displayValue: "$14.2B",
                    isRed: true,
                    note: "76% from card book",
                  },
                  {
                    label: "American Express (Closed-Loop)",
                    value: 5.26,
                    displayValue: "$5.3B",
                    note: "7.3% of net rev",
                  },
                  {
                    label: "Mastercard (Pure Open-Loop Rail)",
                    value: 0,
                    displayValue: "$0",
                    note: "$0 cardholder debt",
                  },
                  {
                    label: "Visa (Pure Open-Loop Rail)",
                    value: 0,
                    displayValue: "$0",
                    note: "$0 cardholder debt",
                  },
                ]}
                surface="cream"
                framed={false}
                width={1744}
                height={530}
                startFrame={2}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={2963}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "JPMORGAN LOSS PROV.", value: "$14.2B / YR", accent: true },
                { label: "AMEX LOSS PROV.", value: "$5.3B / YR" },
                { label: "VISA & MASTERCARD", value: "$0 CARDHOLDER LOSS", accent: true },
              ]}
              bottom={68}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2964}>
            <SafeKicker label="THE BANK PARADOX · BIGGER SWIPE CUT, HEAVY CREDIT DRAG" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 232,
                width: 1744,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 40,
              }}
            >
              <SplitFlapCounterNBE
                label="JPMORGAN FY2025 CREDIT CARD BOOK"
                fromValue="$247.8B LOANS"
                toValue="$14.2B LOSSES"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={850}
                fontSize={72}
              />
              <HeroMetricCard
                tag="CARD SERVICES HIT"
                sub="$10.83B of JPM's $14.21B reserve!"
                accent="light"
                width={500}
              >
                <RedPenWrap mode="circle" padY={10} startFrame={14}>
                  76.2%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/card_cutout.png"
              items={[
                { label: "JPM NET REVENUE", value: "$182.45 BILLION" },
                { label: "JPM NET MARGIN", value: "31.3% ($57.05B)" },
                { label: "VISA NET MARGIN", value: "51.2% ($0 CARD LOANS)", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_amex_closed_loop (565..1081) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_01_cash_fan.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="CLOSED-LOOP STRESS TEST · AMERICAN EXPRESS (FY2025 10-K)"
          badgeText="BOTH THE RAIL & THE LENDER"
          badgeSub="American Express pulled in $72.2B in net revenue — far more than Visa — yet kept less than half the net profit."
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="REVENUE vs. NET PROFIT"
            unitLabel="AUDITED 10-K ($B)"
            bars={[
              { label: "Amex Net Revenue", value: 72.23, displayValue: "$72.2B" },
              { label: "Visa Net Revenue", value: 45.9, displayValue: "$45.9B" },
              { label: "Visa Net Income", value: 23.5, displayValue: "$23.5B", isRed: true },
              { label: "Amex Net Income", value: 10.83, displayValue: "$10.8B" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-8}
            durationFrames={120}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2966}>
              <SafeKicker label="AMEX FY2025 10-K RECEIPT · REWARDS & LOSSES DRAIN MARGIN" tone="red" />
              <ThermalReceipt
                header="AMEX CLOSED-LOOP P&L"
                subHeader="FY2025 SEC FORM 10-K (FILED FEB 6, 2026)"
                items={[
                  { label: "Total Net Revenue", price: "$72.23B", sublabel: "57% higher rev than Visa" },
                  { label: "Cardmember Rewards", price: "-$18.41B", sublabel: "25.5% of rev on points" },
                  { label: "Cardmember Services", price: "-$6.06B", sublabel: "Lounges & travel perks" },
                  { label: "Credit-Loss Provisions", price: "-$5.26B", sublabel: "$151.8B loans on books" },
                  { label: "GAAP Net Income", price: "$10.83B", sublabel: "15.0% net margin" },
                ]}
                footer="FAR MORE REVENUE THAN VISA — LESS THAN HALF THE PROFIT"
                circleIndex={3}
                circleStartFrame={14}
                x={104}
                y={178}
                width={660}
                printStartFrame={-18}
                framesPerLine={4}
              />
              <div style={{ position: "absolute", left: 836, top: 204, width: 996 }}>
                <HeroMetricCard
                  tag="AMEX REWARDS + LOSSES"
                  sub="$18.4B rewards + $5.3B credit losses!"
                  accent="red"
                  width={510}
                >
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={10}>
                    $23.7B
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/exec_card_cutout.png"
                tag="CLOSED-LOOP COST STRUCTURE"
                caption="Owning both the card rail and the loan book forced Amex to spend $24.5B on rewards/services plus $5.3B on credit losses."
                right={88}
                bottom={156}
                width={996}
              />
              <SourceBadge
                tag="AXP FY25 10-K"
                text="$151.8B Card Loans (+$62.0B Rec.) · $5.26B Prov. · 15.0% Net Margin"
                right={88}
                bottom={76}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2967}>
            <SafeKicker label="THE HEAD-TO-HEAD · AMEX CLOSED LOOP vs. VISA PURE RAIL" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="AMERICAN EXPRESS · CLOSED-LOOP LENDER"
              leftValue={151.8}
              leftPrefix="$"
              leftSuffix="B"
              leftDecimals={1}
              leftSub="$151.8B card loans + $5.3B provisions → 15.0% net margin ($10.83B)"
              unitCount={30}
              unitShape="card"
              rightEyebrow="VISA · PURE OPEN-LOOP RAIL"
              rightStat="51.2%"
              rightSub="$0 consumer loans · $0 loss provisions → $23.50B GAAP net profit!"
              rightCutoutSrc="media/nbe/tollgate_booth_cutout.png"
              startFrame={0}
              slamFrame={12}
              x={88}
              y={184}
              width={1744}
              height={630}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "AMEX ($72.2B REV)", value: "15.0% NET ($10.8B)" },
                { label: "VISA ($45.9B REV)", value: "51.2% NET ($23.5B)", accent: true },
                { label: "TOTAL ASSETS", value: "AMEX $300B vs VISA $94B", accent: true },
              ]}
              bottom={68}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2968}>
            <SafeKicker label="NOT EVEN CLOSE · ZERO MATCH ON PROFITABILITY" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 248 }}>
              <SplitFlapCounterNBE
                label="AUDITED AFTER-TAX NET MARGIN GAP"
                fromValue="AMEX 15.0% NET"
                toValue="VISA 51.2% NET"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={850}
                fontSize={72}
              />
            </div>
            <ForensicStamp
              topLabel="CLOSED-LOOP vs. PURE RAIL"
              text="3.4× MARGIN"
              subLabel="51.2% VISA vs. 15.0% AMEX NET"
              startFrame={10}
              x={1020}
              y={248}
              width={810}
              rotationDeg={-3}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/exec_card_cutout.png"
              items={[
                { label: "AMEX PRETAX MARGIN", value: "19.1% ($13.8B)" },
                { label: "AMEX NET MARGIN", value: "15.0% ($10.8B)" },
                { label: "VISA GAAP NET MARGIN", value: "51.2% ($23.5B)", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_visa_lean_operating (1081..1558) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_02_dollar_count.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="THE PURE TOLL-BOOTH DUOPOLY · VISA & MASTERCARD"
          badgeText="ONLY MASTERCARD COPIES IT"
          badgeSub="Visa shoved lending baggage onto partner banks — only Mastercard mirrors that zero-loan model at 57.6%."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={480}
            y={220}
            width={960}
            height={340}
            label="VISA 61.2% · MASTERCARD 57.6% GAAP OP MARGIN ($0 CARD LOANS)"
            startFrame={10}
            durationFrames={102}
            seed={2969}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <ForensicMapCanvas
            surface="cream"
            eyebrow="GLOBAL OPEN-LOOP RAIL DUOPOLY · ZERO BRANCHES · ZERO CARD LOANS"
            title="Visa (61.2%) & Mastercard (57.6%) Route Global Trade Over Pure Software Rails"
            center={[10, 24]}
            scale={390}
            pins={[
              { name: "San Francisco", lon: -122.42, lat: 37.77, tag: "VISA · 61.2% OP", isRed: true, revealFrame: 4, labelSide: "left" },
              { name: "Purchase, NY", lon: -73.71, lat: 41.04, tag: "MA · 57.6% OP", isRed: false, revealFrame: 12, labelSide: "top" },
              { name: "London, UK", lon: -0.13, lat: 51.51, tag: "EUROPE RAIL", isRed: false, revealFrame: 20, labelSide: "top" },
              { name: "Singapore", lon: 103.82, lat: 1.35, tag: "APAC HUB", isRed: true, revealFrame: 28, labelSide: "bottom" },
              { name: "Tokyo, JP", lon: 139.69, lat: 35.69, tag: "200+ COUNTRIES", isRed: false, revealFrame: 36, labelSide: "right" },
            ]}
            arcs={[
              { from: [-122.42, 37.77], to: [-73.71, 41.04], label: "U.S. RAILS", startFrame: 14, durationFrames: 24 },
              { from: [-73.71, 41.04], to: [-0.13, 51.51], label: "CROSS-BORDER", startFrame: 22, durationFrames: 24 },
              { from: [-0.13, 51.51], to: [103.82, 1.35], label: "281.3B TAPS", startFrame: 30, durationFrames: 24 },
              { from: [103.82, 1.35], to: [139.69, 35.69], label: "0 BRANCHES", startFrame: 38, durationFrames: 24 },
            ]}
          >
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/server_rack_cutout.png"
              items={[
                { label: "VISA FY26 OP MARGIN", value: "61.2% ($0 LOANS)", accent: true },
                { label: "MASTERCARD FY25 OP", value: "57.6% ($0 LOANS)" },
                { label: "BANK BRANCHES OWNED", value: "ZERO WORLDWIDE", accent: true },
              ]}
              bottom={64}
            />
          </ForensicMapCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2971}>
            <SafeKicker label="LEAN ENGINEERING · GLOBAL VISANET SERVERS FOR $1.07B / YEAR" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/server_rack_cutout.png"
              x={730}
              y={196}
              cutoutWidth={450}
              noteColor="#FAFAF7"
              arrowColor={NBE_SURFACES.ink.accentText}
              callouts={[
                {
                  fromX: 430,
                  fromY: 718,
                  toX: 748,
                  toY: 472,
                  label: "$1.07B / YEAR",
                  noteX: 112,
                  noteY: 726,
                  curveOffset: -42,
                  startFrame: -10,
                },
                {
                  fromX: 1378,
                  fromY: 718,
                  toX: 1168,
                  toY: 472,
                  label: "2.3% OF REV",
                  noteX: 1368,
                  noteY: 726,
                  curveOffset: 42,
                  startFrame: -6,
                },
              ]}
              startFrame={0}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "VISANET SERVER OPEX", value: "$1.07B (2.3% REV)", accent: true },
                { label: "NETWORK COST / TAP", value: "0.38¢ PER SWIPE" },
                { label: "HEADCOUNT LEVERAGE", value: "~34.8K vs JPM 318.5K", accent: true },
              ]}
              bottom={68}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2972}>
            <SafeKicker label="ENGINEERING vs. BRANCH PAYROLL · NET PROFIT PER EMPLOYEE" tone="red" />
            <MarkerChart
              title="NET INCOME PER EMPLOYEE: *$675K* vs. *$179K*"
              subtitle="Audited SEC Form 10-K net income per employee ($ Thousands: V FY26; MA/JPM/AXP FY25)"
              data={[
                { label: "Visa (34.8K)", value: 675, displayValue: "$675K", isRed: true },
                { label: "Mastercard (39.8K)", value: 376, displayValue: "$376K" },
                { label: "JPMorgan (318.5K)", value: 179, displayValue: "$179K" },
                { label: "Amex (76.8K)", value: 141, displayValue: "$141K" },
              ]}
              maxValue={780}
              startFrame={-8}
              surface="cream"
              x={88}
              y={178}
              width={1120}
              height={636}
              seed={2972}
            />
            <div style={{ position: "absolute", right: 88, top: 204 }}>
              <HeroMetricCard
                tag="VISA PROFIT PER EMPLOYEE"
                sub="3.8× JPMorgan & 4.8× Amex!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={10}>
                  $675K
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/server_rack_cutout.png"
              tag="LEAN ENGINEERING BEATS BRANCHES"
              caption="Visa generates $1.32M in revenue and $675K in net profit per employee — versus $573K rev / $179K profit at JPMorgan."
              right={88}
              bottom={156}
              width={580}
            />
            <SourceBadge
              tag="AUDITED 10-K PEERS"
              text="V ~34.8K · MA ~39.8K · AXP ~76.8K · JPM 318,512 Staff"
              right={88}
              bottom={76}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_class_b_shield (1558..2234) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_03_white_shirt_cash.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="BENEATH THE 61.2% HEADLINE · $1.76B IN LEGAL ACCRUALS"
          badgeText="STRONGER CORE UNDERNEATH"
          badgeSub="Visa's 61.2% GAAP operating margin already deducts $1.76B in FY2026 litigation charges."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gavel_cutout.png"
            label="$1.76B LEGAL HIT"
            sublabel="Core margin: 65.1%!"
            position="top-right"
            stickerSize={192}
            startFrame={8}
            durationFrames={118}
            seed={2973}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2974}>
              <SafeKicker label="VISA FY2026 MARGIN RECONCILIATION · STRIPPING OUT LEGAL NOISE" tone="red" />
              <PnLStatement
                filingTag="VISA FY2026 10-K · ITEMS 7 & 8 RECONCILIATION"
                title="Headline GAAP → Ex-Litigation Core Margin"
                period="FY2026 (9/30/26)"
                unitNote="(USD in millions)"
                valueColLabel="USD ($M)"
                pctColLabel="% NET REV"
                rows={[
                  { label: "Audited Net Revenue", value: "$45,903", pct: "100.0%", isSubtotal: true },
                  { label: "GAAP Operating Income", value: "$28,110", pct: "61.2%" },
                  { label: "Add Back: Litigation Provision", value: "+$1,764", pct: "+3.8%", indent: true },
                  { label: "Ex-Litigation Core Op Income", value: "$29,874", pct: "65.1%", isSubtotal: true, highlightRed: true },
                  { label: "Non-GAAP Operating Income", value: "$30,984", pct: "67.5%", isTotal: true },
                ]}
                circleRowIndex={3}
                circleStartFrame={14}
                x={88}
                y={178}
                width={1130}
                startFrame={-8}
                framesPerRow={5}
                rotationDeg={-0.3}
              />
              <div style={{ position: "absolute", right: 88, top: 204 }}>
                <HeroMetricCard
                  tag="EX-LITIGATION CORE MARGIN"
                  sub="Up +3.9 pts without legal accruals!"
                  accent="red"
                  width={510}
                >
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                    65.1%
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/gavel_cutout.png"
                tag="NON-GAAP CORE MARGIN: 67.5%"
                caption="Non-GAAP OpEx ($14.92B) also excludes severance ($563M), Foundation gift ($282M), and M&A intangibles."
                right={88}
                bottom={152}
                width={570}
              />
              <SourceBadge
                tag="VISA FY26 10-K"
                text="GAAP 61.2% · Ex-Litigation 65.1% · Non-GAAP 67.5%"
                right={88}
                bottom={72}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2975}>
            <SafeKicker label="THE PRE-IPO SHIELD · 65.1% CORE ECONOMICS + CLASS B MECHANISM" tone="red" />
            <MarkerSplitBar
              title="EX-LITIGATION CORE MARGIN JUMPS TO *65.1%*"
              subtitle="Audited FY2026 Net Revenue ($45.90B) split: $29.87B Ex-Litigation Core Op Income vs. $16.03B Core Operating Costs"
              segments={[
                { label: "Ex-Litigation Core Op Profit ($29.87B)", value: 65.1, displayValue: "65.1% CORE OP", isRed: true },
                { label: "Core Operating Costs Ex-Lit ($16.03B)", value: 34.9, displayValue: "34.9% CORE OPEX" },
              ]}
              surface="ink"
              x={88}
              y={204}
              width={1744}
              height={420}
              startFrame={4}
              seed={2975}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gavel_cutout.png"
              items={[
                { label: "GAAP OP MARGIN", value: "61.2% (-$1.76B LIT)" },
                { label: "EX-LITIGATION CORE", value: "65.1% ($29.87B)", accent: true },
                { label: "PRE-IPO LEGAL SHIELD", value: "CLASS B BANK ESCROW", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_04_barista_counter.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="RETROSPECTIVE RESPONSIBILITY PLAN · NOTES 5 & 20"
          badgeText="CLASS B → FEWER CLASS A SHARES"
          badgeSub="Whenever Visa funds covered U.S. legal escrows ($1.3B in FY26), legacy banks' Class B conversion rate drops."
          brightness={1.1}
        >
          <BrollFloatingStatChartNBE
            title="U.S. LEGAL ESCROW SHIELD"
            unitLabel="FY26 NOTE 5 & 20"
            bars={[
              { label: "FY26 Litigation Prov.", value: 1.76, displayValue: "$1.76B", isRed: true },
              { label: "FY26 Escrow Funded", value: 1.3, displayValue: "$1.30B" },
              { label: "Year-End Escrow Bal.", value: 0.63, displayValue: "$628M" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-8}
            durationFrames={124}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2976}>
            <SafeKicker label="THE ULTIMATE MOAT · EVEN THE LEGAL BILL CIRCLES BACK TO BANKS" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="VISA INC. FY2026 FORM 10-K · NOTES 5 & 20 (RETROSPECTIVE RESPONSIBILITY PLAN)"
              filingMeta="PRE-IPO BANK INDEMNIFICATION · U.S. MDL 1720 ESCROW MECHANISM"
              excerptLines={[
                {
                  text: "Whenever Visa deposits cash into the U.S. litigation escrow ($1.3B in FY26), legacy member banks' Class B shares convert into fewer Class A shares.",
                  highlightPhrase: "convert into fewer Class A shares",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "GAAP expenses the U.S. legal accruals upfront, yet the economic dilution from covered merchant settlements circles straight back to banks.",
                  highlightPhrase: "circles straight back to banks",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Even the legal bill circles back to banks!"
              x={140}
              y={192}
              width={1540}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "CARDHOLDER DEFAULTS", value: "ISSUING BANKS PAY" },
                { label: "CASH-BACK REWARDS", value: "ISSUING BANKS PAY" },
                { label: "COVERED U.S. ESCROW", value: "CLASS B BANKS DILUTE", accent: true },
              ]}
              bottom={72}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
