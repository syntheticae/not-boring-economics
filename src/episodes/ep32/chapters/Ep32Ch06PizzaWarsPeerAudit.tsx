import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import {
  ContrastPenTag,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import {
  EditorialBarChart,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { CaptiveSupplyChainBoard } from "../../../components/nbe/CaptiveSupplyChainBoard";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp32Chapter,
} from "./chapterHelpers";

const CH06 = getEp32Chapter("ch06");
const B1 = getBeat(CH06, "b01_three_way_setup"); // 0..300 (300f)
const B2 = getBeat(CH06, "b02_papa_johns_mandate"); // 300..868 (568f)
const B3 = getBeat(CH06, "b03_pizza_hut_outsource"); // 868..1451 (583f)
const B4 = getBeat(CH06, "b04_dominos_sweet_spot"); // 1451..1963 (512f)

/** Beat 1 (300f): broll_09_highway_truck (135f) + DeskCameraCanvas 3-way setup (165f). */
const S1_A = 135;
const S1_B = Math.max(60, B1.durationFrames - S1_A); // 165f

/** Beat 2 (568f): broll_10_interstate_freight (155f) + EvidenceHighlightCard (210f) + ink MarkerChart (203f). */
const S2_A = 155;
const S2_B = 210;
const S2_C = Math.max(60, B2.durationFrames - S2_A - S2_B); // 203f

/** Beat 3 (583f): broll_11_cardboard_machine (155f) + ComparisonScaleBoard (228f) + ink MarkerSplitBar (200f). */
const S3_A = 155;
const S3_B = 228;
const S3_C = Math.max(60, B3.durationFrames - S3_A - S3_B); // 200f

/** Beat 4 (512f): broll_12_box_rollers (150f) + EditorialBarChart (178f) + ink CaptiveSupplyChainBoard verdict (184f). */
const S4_A = 150;
const S4_B = 178;
const S4_C = Math.max(60, B4.durationFrames - S4_A - S4_B); // 184f

/**
 * 4 unique allocated Ch06 daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch05 or Ch07:
 * S1_A(135, broll_09_highway_truck) + S2_A(155, broll_10_interstate_freight)
 * + S3_A(155, broll_11_cardboard_machine) + S4_A(150, broll_12_box_rollers)
 * = 595f (30.3% of 1963f).
 */
export const brollDurationFrames = 595;

export const Ep32Ch06PizzaWarsPeerAudit: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + S2_B + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + S3_B + 6, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + S4_B + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4_A + S4_B + 10, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_three_way_setup (0..300) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep32/broll/broll_09_highway_truck.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · SEC 10-K PEER AUDIT: DPZ VS. PZZA VS. YUM"
          badgeText="3 SUPPLY BETS"
          badgeSub="Put America's three biggest pizza chains on one desk — the filings split sharply."
          playbackRate={0.92}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/warehouse_cutout.png"
            label="FY25 FORM 10-K PEERS"
            sublabel="DPZ · PZZA · YUM"
            position="top-right"
            stickerSize={178}
            startFrame={-6}
            durationFrames={S1_A + 24}
            seed={3262}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <DeskCameraCanvas
            worldWidth={2040}
            worldHeight={1160}
            keyframes={[
              { frame: 0, fx: 1012, fy: 576, zoom: 1.0 },
              { frame: 82, fx: 1020, fy: 580, zoom: 1.025 },
              { frame: S1_B, fx: 1028, fy: 582, zoom: 1.01 },
            ]}
          >
            <GraphPaperDesk surface="cream">
              <div style={{ position: "absolute", left: 60, top: 40, width: 1920, height: 1080 }}>
                <SafeKicker label="THREE SUPPLY BETS · DPZ VS. PZZA VS. YUM / PIZZA HUT (FY25 10-K)" tone="red" />
                <div
                  style={{
                    position: "absolute",
                    left: 88,
                    top: 204,
                    width: 1744,
                    height: 590,
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: 28,
                  }}
                >
                  <div
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `2.5px solid ${NBE_COLORS.ink}`,
                      borderTop: `9px solid ${NBE_COLORS.red}`,
                      padding: "24px 28px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "0 20px 40px rgba(17,17,17,0.12)",
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.4 }}>
                        1. DOMINO&apos;S (DPZ) · VOLUNTARY
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.96 }}>
                          60.5%
                        </div>
                        <Img
                          src={staticFile("media/ep32/dough_ball_cutout.png")}
                          style={{ width: 136, height: 112, objectFit: "contain", filter: "drop-shadow(0 10px 18px rgba(17,17,17,0.2))" }}
                        />
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red, marginTop: 8 }}>
                        30 HUBS · 50% PROFIT-SHARING
                      </div>
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.28 }}>
                      $2.99B supply rev, 19.3% op margin, $954M op income, and +776 net stores in FY25.
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `2.5px solid ${NBE_COLORS.ink}`,
                      borderTop: `9px solid ${NBE_COLORS.ink}`,
                      padding: "24px 28px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "0 20px 40px rgba(17,17,17,0.12)",
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.4 }}>
                        2. PAPA JOHN&apos;S (PZZA) · MANDATED
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.96 }}>
                          45.3%
                        </div>
                        <Img
                          src={staticFile("media/nbe/warehouse_cutout.png")}
                          style={{ width: 136, height: 112, objectFit: "contain", filter: "drop-shadow(0 10px 18px rgba(17,17,17,0.2))" }}
                        />
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 8 }}>
                        13 QC CENTERS · REQUIRED BUY
                      </div>
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.28 }}>
                      $929.9M commissary rev, yet 4.3% consolidated op margin and $89.1M op income.
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `2.5px solid ${NBE_COLORS.ink}`,
                      borderTop: `9px solid ${NBE_COLORS.muted}`,
                      padding: "24px 28px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "0 20px 40px rgba(17,17,17,0.12)",
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.4 }}>
                        3. PIZZA HUT (YUM) · OUTSOURCED
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.96 }}>
                          0.0%
                        </div>
                        <Img
                          src={staticFile("media/nbe/red_storefront_cutout.png")}
                          style={{ width: 136, height: 112, objectFit: "contain", filter: "drop-shadow(0 10px 18px rgba(17,17,17,0.2))" }}
                        />
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 8 }}>
                        0 CENTERS · RSCS + McLANE
                      </div>
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.28 }}>
                      33.6% division paper margin ($340M), yet profit fell -9% with -251 net stores.
                    </div>
                  </div>
                </div>

                <LowerLedgerAnchor
                  cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                  items={[
                    { label: "DPZ (VOLUNTARY + 50%)", value: "$954M OP · +776", accent: true },
                    { label: "PZZA (MANDATED)", value: "$89.1M OP · 4.3%" },
                    { label: "PIZZA HUT (OUTSOURCED)", value: "$340M OP · -251", accent: true },
                  ]}
                  bottom={64}
                />
              </div>
            </GraphPaperDesk>
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_papa_johns_mandate (300..868) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={S2_A}>
        <SplitFootageDesk
          src="media/ep32/broll/broll_10_interstate_freight.mp4"
          mode="fullbleed"
          kicker="PEER #1: PAPA JOHN'S (PZZA FY25 10-K) · MANDATED DOUGH CENTERS"
          playbackRate={0.92}
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="PZZA COMMISSARY VS. MARGIN"
            unitLabel="FY25 10-K"
            bars={[
              { label: "PZZA Commissary Share", value: 45.3, displayValue: "45.3%" },
              { label: "DPZ Operating Margin", value: 19.3, displayValue: "19.3%" },
              { label: "PZZA Operating Margin", value: 4.3, displayValue: "4.3%", isRed: true },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S2_A + 24}
          />
          <ContrastPenTag
            text="Owning dough factories alone fails without Domino's store density!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={6}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A} durationInFrames={S2_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3263}>
              <SafeKicker label="PAPA JOHN'S INTERNATIONAL · FY2025 FORM 10-K (NOTE 22)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="PAPA JOHN'S INTERNATIONAL, INC. (PZZA) · FORM 10-K"
                filingMeta="FY ENDED DEC 28, 2025 · 13 QUALITY CONTROL CENTERS (11 U.S., 1 CANADA, 1 UK)"
                excerptLines={[
                  {
                    text: "Consolidated commissary sales reached $929.9 million — 45.3% of $2.05B total revenue — with domestic franchisees legally required to purchase corporate dough and sauce.",
                    highlightPhrase: "45.3% of $2.05B total revenue",
                    highlightColor: "red",
                    highlightFrame: -4,
                  },
                  {
                    text: "Weighed down by 462 North America company stores and overseas drag across 6,083 global units, Papa John's posted just a 4.3% consolidated operating margin ($89.1M).",
                    highlightPhrase: "4.3% consolidated operating margin",
                    highlightColor: "red",
                    highlightFrame: 10,
                  },
                ]}
                marginNote="Mandated dough without scale density = 4.3% op margin!"
                x={140}
                y={144}
                width={1640}
                startFrame={-10}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/warehouse_cutout.png"
                items={[
                  { label: "PZZA CENTERS", value: "13 MANDATED" },
                  { label: "COMMISSARY REV", value: "45.3% ($930M)" },
                  { label: "OP MARGIN", value: "4.3% ($89M)", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A + S2_B} durationInFrames={S2_C}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3264}>
            <SafeKicker label="OPERATING MARGIN AUDIT · VOLUNTARY SCALE VS. MANDATED SUB-SCALE" tone="red" />
            <MarkerChart
              title="CONSOLIDATED OPERATING MARGIN: *DPZ 19.3%* VS. *PZZA 4.3%*"
              subtitle="Audited FY25 SEC Form 10-K — Domino's 22,142-store density earns 4.5× Papa John's consolidated operating margin"
              data={[
                { label: "Domino's (DPZ · 30 Centers)", value: 19.3, displayValue: "19.3%", isRed: true },
                { label: "Papa John's (PZZA · 13 Centers)", value: 4.3, displayValue: "4.3%" },
              ]}
              maxValue={24}
              surface="ink"
              x={160}
              y={180}
              width={1600}
              height={600}
              startFrame={-28}
              seed={3264}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "DPZ OPERATING INCOME", value: "$954.0M (19.3%)", accent: true },
                { label: "PZZA OPERATING INCOME", value: "$89.1M (4.3%)" },
                { label: "UNIT DENSITY LEAD", value: "3.6× MORE STORES", accent: true },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_pizza_hut_outsource (868..1451) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep32/broll/broll_11_cardboard_machine.mp4"
          mode="fullbleed"
          kicker="PEER #2: PIZZA HUT (YUM FY25 10-K) · ASSET-LIGHT OUTSOURCING"
          badgeText="33.6% ON PAPER"
          badgeSub="Yum! owns zero dough commissaries — outsourcing U.S. buying to RSCS and McLane."
          playbackRate={0.92}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/red_storefront_cutout.png"
            label="-251 NET STORES IN FY25"
            sublabel="Profit -9% · Strategic review!"
            position="top-right"
            stickerSize={178}
            startFrame={-6}
            durationFrames={S3_A + 24}
            seed={3265}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3266}>
              <SafeKicker label="PIZZA HUT DIVISION (YUM FY25 10-K) · PAPER MARGIN VS. REALITY" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="PIZZA HUT PAPER MARGIN · ASSET-LIGHT"
                leftValue={33.6}
                leftSuffix="%"
                leftDecimals={1}
                leftSub="$340M division op income on $1.01B rev · 0 owned dough hubs"
                unitCount={36}
                unitShape="box"
                rightEyebrow="OPERATING REALITY · FY25 CONTRACTION"
                rightStat="-251"
                rightSub="Net stores · -9% profit · strategic review!"
                rightCutoutSrc="media/nbe/red_storefront_cutout.png"
                startFrame={-10}
                slamFrame={12}
                x={88}
                y={152}
                width={1744}
                height={555}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "PAPER MARGIN", value: "33.6% ($340M)" },
                  { label: "FY25 UNIT DELTA", value: "-251 STORES", accent: true },
                  { label: "YUM! ACTION", value: "2025 REVIEW", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B} durationInFrames={S3_C}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3267}>
            <SafeKicker label="YUM! BRANDS SUPPLY MODEL · 0% OWNED COMMISSARIES" tone="red" />
            <MarkerSplitBar
              title="PIZZA HUT SUPPLY CHAIN: *0% OWNED* COMMISSARIES"
              subtitle="Yum! FY25 Form 10-K — 100% outsourced U.S. purchasing via RSCS co-op & distributor McLane ($12.79B sales, -2%)"
              segments={[
                {
                  label: "100% Outsourced U.S. Purchasing (RSCS Co-op + McLane) · 0 Owned Centers",
                  value: 100,
                  displayValue: "0% OWNED · RSCS + McLANE",
                  isRed: true,
                },
              ]}
              surface="ink"
              x={88}
              y={192}
              width={1744}
              height={340}
              startFrame={-12}
              seed={3267}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 586,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2px solid rgba(250,250,247,0.22)",
                  borderLeft: `7px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: "0.08em" }}>
                  PIZZA HUT · RSCS CO-OP + McLANE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "#FAFAF7", marginTop: 8, lineHeight: 1.28 }}>
                  Clean 33.6% paper margin (99.3% franchised), yet system sales fell -2% and 251 net stores closed.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2px solid rgba(250,250,247,0.22)",
                  borderLeft: "7px solid #FAFAF7",
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: "#D5D2CA", letterSpacing: "0.08em" }}>
                  DOMINO&apos;S · 30 CAPTIVE DOUGH HUBS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "#FAFAF7", marginTop: 8, lineHeight: 1.28 }}>
                  Lower 19.3% consolidated margin, yet $193M profit-sharing keeps stores opening every quarter.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/warehouse_cutout.png"
              items={[
                { label: "OWNED COMMISSARIES", value: "0 CENTERS (0%)" },
                { label: "U.S. DISTRIBUTOR", value: "RSCS CO-OP + McLANE" },
                { label: "FY25 SYSTEM SALES", value: "$12.79B (-2% YOY)", accent: true },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_dominos_sweet_spot (1451..1963) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <SplitFootageDesk
          src="media/ep32/broll/broll_12_box_rollers.mp4"
          mode="fullbleed"
          kicker="THE SWEET SPOT · REAL DOLLAR GROWTH BEATS PAPER MARGIN"
          badgeText="+776 NET STORES"
          badgeSub="You can't eat a pretty paper margin if your franchise stores stop growing."
          playbackRate={0.92}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep32/pizza_box_cutout.png"
            label="$954M OPERATING INCOME"
            sublabel="2.8× Pizza Hut · 10.7× Papa John's!"
            position="top-right"
            stickerSize={178}
            startFrame={-6}
            durationFrames={S4_A + 24}
            seed={3268}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3269}>
              <SafeKicker label="FY25 GLOBAL FOOTPRINT AUDIT · DPZ VS. YUM PIZZA HUT 10-K" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 156 }}>
                <EditorialBarChart
                  title="FY25 OPERATING PROFIT: *$954M* VS. *$340M* VS. *$89M*"
                  subtitle="Audited FY25 Form 10-K — Domino's voluntary supply model beat asset-light Pizza Hut (+776 vs. -251 stores) and mandated Papa John's"
                  rows={[
                    {
                      label: "Domino's (DPZ)",
                      value: 954,
                      displayValue: "$954M",
                      isRed: true,
                      note: "19.3% op margin · +776 net stores · 30 voluntary hubs",
                    },
                    {
                      label: "Pizza Hut (YUM)",
                      value: 340,
                      displayValue: "$340M",
                      note: "33.6% paper margin · -251 net stores · 0 hubs (RSCS)",
                    },
                    {
                      label: "Papa John's (PZZA)",
                      value: 89.1,
                      displayValue: "$89M",
                      note: "4.3% consol. margin · 6,083 stores · 13 mandated hubs",
                    },
                  ]}
                  maxValue={1060}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={440}
                  startFrame={-10}
                  rowStaggerFrames={6}
                  barDurationFrames={14}
                  seed={3269}
                />
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 642,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 22,
                }}
              >
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `2px solid ${NBE_COLORS.ink}`, borderTop: `6px solid ${NBE_COLORS.red}`, padding: "14px 20px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.red }}>DPZ · SWEET SPOT</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4 }}>22,142 global stores · +776 net adds · $193M rebate moat.</div>
                </div>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `2px solid ${NBE_COLORS.ink}`, borderTop: `6px solid ${NBE_COLORS.ink}`, padding: "14px 20px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted }}>PIZZA HUT · ASSET-LIGHT</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4 }}>19,974 units · -251 net stores · -9% op profit in FY25.</div>
                </div>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `2px solid ${NBE_COLORS.ink}`, borderTop: `6px solid ${NBE_COLORS.muted}`, padding: "14px 20px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted }}>PZZA · MANDATED HUBS</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4 }}>6,083 units · 45.3% commissary rev · 4.3% consol. margin.</div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/red_storefront_cutout.png"
                items={[
                  { label: "DPZ NET ADDS", value: "+776 STORES", accent: true },
                  { label: "PIZZA HUT DELTA", value: "-251 STORES" },
                  { label: "OP INCOME LEAD", value: "$954M VS $340M", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A + S4_B} durationInFrames={S4_C}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3270}>
              <SafeKicker label="THE THREE-WAY PEER VERDICT · AUDITED FY25 SEC FORM 10-K" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 178,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <CaptiveSupplyChainBoard
                  sourceTag="DPZ · YUM (PIZZA HUT) · PZZA — AUDITED FY2025 FORM 10-K PEER VERDICT"
                  modelBadge="3-WAY SUPPLY AUDIT"
                  headline="The Sweet Spot: *$954M* OpInc & *+776* Stores."
                  leftHeader="1. DOMINO'S SWEET SPOT"
                  leftBadge="19.3% OP MARGIN"
                  leftHeroValue="$954M"
                  leftHeroSub="FY25 GAAP operating income"
                  leftMarginBadge="+776 NET STORES"
                  leftDetailLine="30 voluntary centers · 50% profit-sharing"
                  conduitTopLabel="VOLUNTARY SCALE"
                  conduitCenterBadge="2.8× PIZZA HUT"
                  conduitBottomLabel="10.7× PAPA JOHN'S"
                  rightHeader="2. 3-CHAIN OPERATING PROFIT SHARE"
                  rightBadge="FY25 10-K VERDICT"
                  cutoutSrc="media/ep32/pizza_box_cutout.png"
                  splitRows={[
                    {
                      label: "DOMINO'S (DPZ · 30 VOLUNTARY HUBS)",
                      revenuePct: 69.0,
                      revenueLabel: "69.0% SHARE ($954M)",
                      profitPct: 19.3,
                      profitLabel: "19.3% OP MARGIN",
                      sub: "Added +776 net global stores across 22,142 units (98.8% franchised)",
                      isHeroRed: true,
                    },
                    {
                      label: "PIZZA HUT ($340M) & PAPA JOHN'S ($89M)",
                      revenuePct: 31.0,
                      revenueLabel: "31.0% SHARE ($429M)",
                      profitPct: 33.6,
                      profitLabel: "33.6% HUT · 4.3% PZZA",
                      sub: "Pizza Hut lost -251 net stores (-9% profit); Papa John's lagged at 4.3% margin",
                    },
                  ]}
                  metrics={[
                    { label: "DOMINO'S (DPZ)", value: "$954.0M", sub: "19.3% margin · +776 net stores", isRed: true },
                    { label: "PIZZA HUT (YUM)", value: "$340.0M", sub: "33.6% paper margin · -251 stores" },
                    { label: "PAPA JOHN'S (PZZA)", value: "$89.1M", sub: "4.3% margin · 13 mandated hubs" },
                  ]}
                  stampLabel="SCALE WINS"
                  stampSub="69% OF 3-CHAIN PROFIT"
                  footerLeft="You can't eat a pretty paper margin if your franchised stores stop growing"
                  footerRight="FY25 10-K PEER AUDIT"
                  startFrame={-12}
                  stampFrame={8}
                  width={1560}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
