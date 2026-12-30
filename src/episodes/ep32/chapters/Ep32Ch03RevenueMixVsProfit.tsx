import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { EditorialBarChart, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { CaptiveSupplyChainBoard } from "../../../components/nbe/CaptiveSupplyChainBoard";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp32Chapter,
} from "./chapterHelpers";

const CH03 = getEp32Chapter("ch03");
const B1 = getBeat(CH03, "b01_revenue_stack_audit"); // 0..476 (476f)
const B2 = getBeat(CH03, "b02_profit_inversion_board"); // 476..926 (450f)
const B3 = getBeat(CH03, "b03_royalty_cash_engine"); // 926..1391 (465f)
const B4 = getBeat(CH03, "b04_why_keep_the_trucks"); // 1391..1746 (355f)

const S1 = [
  { id: "b01_broll_boxes", startFrame: 0, durationFrames: 134 },
  { id: "b01_rev_bars", startFrame: 134, durationFrames: 120 },
  { id: "b01_rev_evidence", startFrame: 254, durationFrames: 112 },
  { id: "b01_rev_cards", startFrame: 366, durationFrames: B1.durationFrames - 366 }, // 110f
];

const S2 = [
  { id: "b02_hero_board", startFrame: 0, durationFrames: 316 },
  { id: "b02_broll_rollers", startFrame: 316, durationFrames: B2.durationFrames - 316 }, // 134f
];

const S3 = [
  { id: "b03_broll_cash", startFrame: 0, durationFrames: 134 },
  { id: "b03_pnl_bridge", startFrame: 134, durationFrames: 111 },
  { id: "b03_margin_bars", startFrame: 245, durationFrames: 110 },
  { id: "b03_royalty_cards", startFrame: 355, durationFrames: B3.durationFrames - 355 }, // 110f
];

const S4 = [
  { id: "b04_broll_margin", startFrame: 0, durationFrames: 132 },
  { id: "b04_split_inversion", startFrame: 132, durationFrames: 112 },
  { id: "b04_spinoff_close", startFrame: 244, durationFrames: B4.durationFrames - 244 }, // 111f
];

/**
 * 4 unique daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch02 or Ch04:
 * S1[0](134, broll_11_cardboard_machine) + S2[1](134, broll_12_box_rollers)
 * + S3[0](134, broll_13_counting_cash) + S4[0](132, broll_14_cash_margin)
 * = 534f (30.6% of 1746f).
 */
export const brollDurationFrames = 534;

export const Ep32Ch03RevenueMixVsProfit: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_revenue_stack_audit (0..476) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep32/broll/broll_11_cardboard_machine.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="FIVE REVENUE STREAMS · TWO COMPLETELY DIFFERENT BUSINESSES"
          badgeText="$4,940.0M TOTAL"
          badgeSub="Stack all five FY25 revenue lines — wholesale dough & supplies dwarfs royalties on the top line."
          brightness={1.1}
        >
          <BrollFloatingStatChartNBE
            title="FY25 REVENUE MIX ($4.94B)"
            unitLabel="DPZ 10-K"
            bars={[
              { label: "Supply Chain", value: 60.5, displayValue: "60.5%", isRed: true },
              { label: "U.S. Royalties", value: 13.7, displayValue: "13.7%" },
              { label: "U.S. Ad Fund", value: 11.3, displayValue: "11.3%" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3230}>
            <SafeKicker label="AUDITED TOP LINE · FIVE FY2025 REVENUE LINES SIDE BY SIDE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <EditorialBarChart
                title="DPZ FY2025 REVENUE: *60.5% SUPPLY CHAIN*"
                subtitle="Audited Form 10-K ($4,940.0M total) — wholesale freight dominates while royalties stay compact"
                rows={[
                  { label: "Supply Chain", value: 60.5, displayValue: "60.5%", isRed: true, note: "$2,989.5M" },
                  { label: "U.S. Royalties", value: 13.7, displayValue: "13.7%", note: "$677.1M" },
                  { label: "U.S. Ad Fund", value: 11.3, displayValue: "11.3%", note: "$559.5M ($0 profit)" },
                  { label: "U.S. Co-Stores", value: 7.6, displayValue: "7.6%", note: "$375.2M" },
                  { label: "Intl Royalties", value: 6.9, displayValue: "6.9%", note: "$338.7M" },
                ]}
                maxValue={68}
                surface="cream"
                framed={false}
                width={1744}
                height={610}
                startFrame={-10}
                rowStaggerFrames={4}
                barDurationFrames={14}
                seed={3230}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep32/pizza_box_cutout.png"
              items={[
                { label: "CONSOLIDATED REV", value: "$4,940.0M" },
                { label: "SUPPLY CHAIN SHARE", value: "60.5% ($2,989.5M)", accent: true },
                { label: "COMBINED ROYALTIES", value: "20.6% ($1,015.8M)" },
              ]}
              bottom={56}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3231}>
            <SafeKicker label="INCOME STATEMENT AUDIT · PASS-THROUGH ADS vs. REAL OPERATING LINES" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="DPZ FY2025 FORM 10-K · CONSOLIDATED STATEMENTS OF INCOME"
              filingMeta="SEC EDGAR · ITEM 8 AUDITED REVENUE DISAGGREGATION ($M)"
              excerptLines={[
                {
                  text: "Total revenues reached $4,940.0 million: Supply Chain $2,989.5M (60.5%), U.S. Royalties $677.1M (13.7%), and Intl Royalties $338.7M (6.9%).",
                  highlightPhrase: "$4,940.0 million: Supply Chain $2,989.5M (60.5%)",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "U.S. franchise advertising ($559.5M, 11.3%) is strictly pass-through with matching expense ($0 profit), alongside $375.2M (7.6%) from 262 U.S. Co-stores.",
                  highlightPhrase: "strictly pass-through with matching expense ($0 profit)",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Two worlds inside one filing: heavy freight vs. asset-light fees!"
              x={140}
              y={192}
              width={1540}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "U.S. AD FUND (DNAF)", value: "$559.5M ($0 PROFIT)" },
                { label: "262 U.S. CO-STORES", value: "$375.2M (7.6% REV)" },
                { label: "TOTAL TOP LINE", value: "$4,940.0M (100%)", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3232}>
            <SafeKicker label="THE TOP-LINE SPLIT · WHOLESALE VOLUME OUTGUNS FEES BY NEARLY 3×" tone="red" />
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
              <HeroMetricCard tag="SUPPLY CHAIN" sub="60.5% of consolidated sales!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  $2.99B
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="ALL ROYALTIES" sub="U.S. + Intl = 20.6% of sales!" accent="light" width={510}>
                $1.02B
              </HeroMetricCard>
              <HeroMetricCard tag="AD FUND (PASS-THRU)" sub="11.3% rev · $0 net profit!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  $559.5M
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/warehouse_cutout.png"
              tag="TOP-LINE GIANT"
              caption="On revenue alone, Domino's looks like a wholesale food distributor hauling nearly $3 billion of dough and ingredients."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="WAIT FOR NOTE 11"
              caption="Flip one page to the segment profit footnote, and that entire corporate scoreboard flips completely upside down."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_profit_inversion_board (476..926) — HERO INNOVATION BET ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3233}>
              <SafeKicker label="HERO FORENSIC BOARD · DPZ NOTE 11 CAPTIVE SUPPLY CHAIN INVERSION" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 192 }}>
                <CaptiveSupplyChainBoard
                  width={1744}
                  startFrame={-12}
                  stampFrame={8}
                  cutoutSrc="media/ep32/dough_ball_cutout.png"
                />
              </div>
              <SourceBadge
                tag="DPZ FY25 10-K · NOTE 11"
                text="Supply Chain: 60.5% Revenue ($2.99B) → 27.0% Segment Income ($320.1M) · 11.5% Gross Margin"
                right={88}
                bottom={52}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep32/broll/broll_12_box_rollers.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="HEAVY FREIGHT REALITY · THIN MARGINS ON MASSIVE VOLUME"
          badgeText="11.5% GROSS MARGIN"
          badgeSub="Shipping dough, cheese & boxes earned $320.1M in segment income — just 27% of total segment profit."
          brightness={1.05}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep32/dough_ball_cutout.png"
            label="60.5% REV → 27% INC"
            sublabel="10.7% segment margin!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S2[1].durationFrames + 24}
            seed={3234}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_royalty_cash_engine (926..1391) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep32/broll/broll_13_counting_cash.mp4"
            playbackRate={0.9}
            mode="fullbleed"
            kicker="THE REAL PROFIT ENGINE · ZERO COST OF SALES ON ROYALTIES"
            badgeText="$1.02B ROYALTIES"
            badgeSub="Combined U.S. & international royalties carry $0 cost of sales — generating 71.8% of ex-ad gross profit."
            brightness={1.02}
          >
            <BrollRedMarkerSpotNBE
              kind="bracket"
              x={420}
              y={220}
              width={1080}
              height={320}
              label="INTL FRANCHISING: 85.2% SEGMENT MARGIN"
              startFrame={-6}
              durationFrames={S3[0].durationFrames + 24}
              seed={3235}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3236}>
            <SafeKicker label="EX-AD GROSS PROFIT BRIDGE · ROYALTIES CARRY $0 COST OF SALES" tone="red" />
            <PnLStatement
              filingTag="DPZ FY2025 FORM 10-K · EX-AD GROSS MARGIN RECON"
              title="Royalties vs. Supply Chain"
              period="FY2025 AUDITED"
              unitNote="(USD in millions · ex-$559.5M pass-thru ads)"
              valueColLabel="GROSS PROFIT"
              pctColLabel="% EX-AD GM"
              rows={[
                { label: "U.S. Franchise Royalties ($0 COS)", value: "$677.1M", pct: "47.9%", indent: true },
                { label: "Intl Franchise Royalties ($0 COS)", value: "$338.7M", pct: "24.0%", indent: true },
                { label: "Combined Franchise Royalties", value: "$1,015.8M", pct: "71.8%", isSubtotal: true, highlightRed: true },
                { label: "Supply Chain Gross Profit (11.5% GM)", value: "$344.7M", pct: "24.4%" },
                { label: "U.S. Co-Owned Stores (14.3% GM)", value: "$53.5M", pct: "3.8%" },
                { label: "Total Ex-Ad Gross Profit", value: "$1,414.1M", pct: "100.0%", isTotal: true },
              ]}
              circleRowIndex={2}
              circleStartFrame={-8}
              startFrame={-40}
              framesPerRow={4}
              x={88}
              y={184}
              width={1160}
              rotationDeg={0.3}
              footnote="Source: DPZ FY2025 Form 10-K Item 8. Consolidated GAAP gross margin is $1,973.6M incl. $559.5M zero-profit DNAF ads."
            />
            <div style={{ position: "absolute", left: 1322, top: 204 }}>
              <HeroMetricCard tag="ROYALTY EX-AD GROSS" sub="$1,015.8M with $0 COS!" accent="red" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={-8}>
                  71.8%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep32/dough_ball_cutout.png"
              tag="THE MARGIN INVERSION IN ONE TABLE"
              caption="Supply chain brings 60.5% of total revenue ($2.99B) yet generates only 24.4% ($344.7M) of Domino's ex-ad gross profit."
              left={88}
              bottom={84}
              width={1160}
            />
            <div
              style={{
                position: "absolute",
                left: 1322,
                top: 564,
                width: 510,
                backgroundColor: NBE_COLORS.ink,
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: "18px 24px",
                boxSizing: "border-box",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                SUPPLY CHAIN GROSS PROFIT: 24.4%
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "#FAFAF7", marginTop: 6, lineHeight: 1.25 }}>
                $2,989.5M revenue minus $2,644.8M cost of sales leaves $344.7M — nearly 3× smaller than royalties.
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="ASSET-LIGHT FEE ENGINE"
              caption="Royalties make up 20.6% of sales yet deliver 71.8% of Domino's ex-ad gross profit."
              right={88}
              bottom={84}
              width={510}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3237}>
            <SafeKicker label="DPZ NOTE 11 SEGMENT MARGINS · AN 8× MARGIN GAP INSIDE ONE COMPANY" tone="red" />
            <MarkerChart
              title="SEGMENT MARGIN GAP: *85.2% INTL* vs. 10.7% SUPPLY"
              subtitle="Audited DPZ FY2025 Form 10-K Note 11 — segment operating income as % of external revenue"
              data={[
                { label: "Intl Franchise", value: 85.2, displayValue: "85.2%", isRed: true },
                { label: "U.S. Ex-Ad", value: 54.7, displayValue: "54.7%" },
                { label: "U.S. Total", value: 35.7, displayValue: "35.7%" },
                { label: "Supply Chain", value: 10.7, displayValue: "10.7%" },
              ]}
              maxValue={98}
              surface="ink"
              x={88}
              y={176}
              width={1744}
              height={620}
              startFrame={-28}
              seed={3237}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "INTL FRANCHISE", value: "85.2% ($288.5M)", accent: true },
                { label: "U.S. STORES EX-AD", value: "54.7% ($575.3M)" },
                { label: "SUPPLY CHAIN", value: "10.7% ($320.1M)" },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3238}>
            <SafeKicker label="PURE ROYALTY SCALE · $288.5M INTERNATIONAL PROFIT ON $0.1M CAPEX" tone="red" />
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
              <HeroMetricCard tag="COMBINED ROYALTIES" sub="$677.1M U.S. + $338.7M Intl!" accent="light" width={510}>
                $1.02B
              </HeroMetricCard>
              <HeroMetricCard tag="EX-AD GROSS SHARE" sub="$0 cost of sales line!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  71.8%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="INTL SEG MARGIN" sub="$288.5M on $0.1M CapEx!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  85.2%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="INTERNATIONAL CAPITAL EFFICIENCY"
              caption="Domino's International franchising collected $338.7M in royalties and converted $288.5M into segment profit."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="CONTRAST WITH SUPPLY CAPEX"
              caption="Meanwhile, Supply Chain absorbed $57.4M (85.1%) of segment CapEx just to run a 10.7% segment margin."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_why_keep_the_trucks (1391..1746) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep32/broll/broll_14_cash_margin.mp4"
            playbackRate={0.9}
            mode="fullbleed"
            kicker="THE WALL STREET PARADOX · WHY NOT SPIN OFF THE TRUCKS?"
            badgeText="REFUSES TO SPIN OFF"
            badgeSub="Dumping low-margin trucks would spike headline % margins overnight — yet Domino's keeps the dough."
            brightness={1.02}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/warehouse_cutout.png"
              label="WHY KEEP THE TRUCKS?"
              sublabel="Thin margin, iron lock!"
              position="top-right"
              stickerSize={188}
              startFrame={-6}
              durationFrames={S4[0].durationFrames + 24}
              seed={3239}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3240}>
            <SafeKicker label="THE INVERSION AT A GLANCE · 60.5% OF REVENUE, ONLY 27.0% OF INCOME" tone="red" />
            <MarkerSplitBar
              title="60.5% OF REVENUE → *ONLY 27.0% OF SEGMENT INCOME*"
              subtitle="DPZ FY2025 Note 11 Segment Earnings ($1,184.0M total): Supply Chain $320.1M (27.0%) vs. U.S. & Intl Franchising $863.8M (73.0%)"
              segments={[
                { label: "Supply Chain Seg Inc (27.0% · $320.1M)", value: 27.0, displayValue: "27.0% SEG INC", isRed: true },
                { label: "U.S. Stores & Intl Franchise (73.0% · $863.8M)", value: 73.0, displayValue: "73.0% FRANCHISE" },
              ]}
              surface="cream"
              x={88}
              y={188}
              width={1744}
              height={350}
              startFrame={-12}
              seed={3240}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 584,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderLeft: `10px solid ${NBE_COLORS.ink}`,
                  padding: "18px 24px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: NBE_COLORS.muted }}>
                  THE WALL STREET SPINOFF PLAYBOOK
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.ink, marginTop: 6 }}>
                  Spin off 30 dough hubs and headline operating margin jumps overnight from 19.3% toward franchise levels.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderLeft: `10px solid ${NBE_COLORS.red}`,
                  padding: "18px 24px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  WHY DOMINO&apos;S REFUSES TO LET GO
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "#FAFAF7", marginTop: 6 }}>
                  Owning the supply grid lets corporate share half the profit back — locking in 99.5% voluntary franchisee buy-in.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep32/dough_ball_cutout.png"
              items={[
                { label: "SUPPLY CHAIN REV", value: "60.5% ($2.99B)" },
                { label: "SUPPLY SEG INC", value: "27.0% ($320M)", accent: true },
                { label: "STRATEGIC CHOICE", value: "KEEP THE DOUGH", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3241}>
            <SafeKicker label="THE VERDICT · THIN-MARGIN FREIGHT IS THE MOAT, NOT DEAD WEIGHT" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 200,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard tag="TOP-LINE SHARE" sub="Wholesale dough & goods!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  60.5%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="SEG INCOME SHARE" sub="Low-margin freight work!" accent="light" width={510}>
                27.0%
              </HeroMetricCard>
              <HeroMetricCard tag="WHY KEEP IT?" sub="The 50/50 rebate lock!" accent="ink" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  MOAT
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep32/dough_ball_cutout.png"
              tag="DELIBERATE MARGIN TRADE-OFF"
              caption="Domino's willingly carries a 10.7% wholesale margin so franchise stores stay lean, loyal, and expanding."
              left={88}
              bottom={228}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/warehouse_cutout.png"
              tag="NEXT: THE 50/50 REBATE TRAP"
              caption="How does headquarters get >99.5% of independent stores to buy corporate dough without a legal mandate?"
              right={88}
              bottom={228}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "SUPPLY CHAIN REV", value: "60.5% REV" },
                { label: "SUPPLY SEG INCOME", value: "27.0% SEG INC" },
                { label: "NEXT CHAPTER", value: "50/50 REBATE HOOK", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
