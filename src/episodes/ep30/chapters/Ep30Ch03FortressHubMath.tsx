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
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { HubFareArbitrageBoard } from "../../../components/nbe/HubFareArbitrageBoard";
import {
  type BeatSpec,
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp30Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH03 = getEp30Chapter("ch03");
const B1 = getBeat(CH03, "b01_fortress_share_data"); // 0..515 (515f)
const B2 = getBeat(CH03, "b02_hub_premium_proof"); // 515..1087 (572f)
const B3 = getBeat(CH03, "b03_pigou_price_split"); // 1087..1592 (505f)
const B4 = getBeat(CH03, "b04_arbitrage_board_split"); // 1592..2168 (576f)

function sliceWithBroll(beat: BeatSpec, brollFrames: number, brollFirst = true, maxGraphicLen = 136) {
  const graphics = sliceSubShots(
    { ...beat, durationFrames: beat.durationFrames - brollFrames },
    maxGraphicLen,
  );
  if (brollFirst) {
    return [
      { id: `${beat.id}_broll`, startFrame: 0, durationFrames: brollFrames },
      ...graphics.map((s) => ({ ...s, startFrame: s.startFrame + brollFrames })),
    ];
  }
  const offset = beat.durationFrames - brollFrames;
  return [
    ...graphics,
    { id: `${beat.id}_broll`, startFrame: offset, durationFrames: brollFrames },
  ];
}

function sliceBookendBroll(beat: BeatSpec, leadBroll: number, tailBroll: number, maxGraphicLen = 136) {
  const midDur = beat.durationFrames - leadBroll - tailBroll;
  const graphics = sliceSubShots({ ...beat, durationFrames: midDur }, maxGraphicLen);
  return [
    { id: `${beat.id}_broll_lead`, startFrame: 0, durationFrames: leadBroll },
    ...graphics.map((s) => ({ ...s, startFrame: s.startFrame + leadBroll })),
    { id: `${beat.id}_broll_tail`, startFrame: beat.durationFrames - tailBroll, durationFrames: tailBroll },
  ];
}

const S1 = sliceSubShots(B1, 130); // [129, 129, 129, 128]
const S2 = sliceWithBroll(B2, 166, true, 136); // [166 (broll_14), 136, 135, 135]
const S3 = sliceWithBroll(B3, 166, false, 115); // [113, 113, 113, 166 (broll_15)]
const S4 = sliceBookendBroll(B4, 164, 156, 130); // [164 (broll_07), 128, 128, 156 (broll_09)]

/**
 * 4 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch02 or Ch04:
 * S2[0](166, broll_14_business_skyline) + S3[3](166, broll_15_spoke_city_river)
 * + S4[0](164, broll_07_cockpit_approach) + S4[3](156, broll_09_jet_climb)
 * = 652f (30.1% of 2168f).
 */
export const brollDurationFrames = 652;

export const Ep30Ch03FortressHubMath: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_fortress_share_data (0..515) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3040}>
            <SafeKicker label="U.S. DOT BTS T-100 DATA (2024–25) · AMERICA'S FORTRESS HUBS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 178 }}>
              <EditorialBarChart
                title="SINGLE CARRIERS DOMINATE *62% TO 89%* OF HUB TRAFFIC"
                subtitle="System passenger share incl. regional affiliates (U.S. DOT BTS T-100 & airport reports, 2024–25)"
                rows={[
                  {
                    label: "Charlotte (AA)",
                    value: 89,
                    displayValue: "~89%",
                    isRed: true,
                    note: "Mainline + Eagle",
                  },
                  {
                    label: "Atlanta (Delta)",
                    value: 81,
                    displayValue: ">80%",
                    note: "w/ Endeavor reg.",
                  },
                  {
                    label: "Dallas DFW (AA)",
                    value: 71,
                    displayValue: "~71%",
                    note: "System share",
                  },
                  {
                    label: "Houston (United)",
                    value: 68,
                    displayValue: ">67%",
                    note: "w/ regional feed",
                  },
                  {
                    label: "Newark (United)",
                    value: 62,
                    displayValue: "~62%",
                    note: "Mainline share",
                  },
                ]}
                maxValue={100}
                surface="cream"
                framed={false}
                width={1744}
                height={620}
                startFrame={-10}
                rowStaggerFrames={4}
                barDurationFrames={14}
                seed={3040}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/airplane_card_cutout.png"
              items={[
                { label: "CHARLOTTE (CLT)", value: "~89% AMERICAN", accent: true },
                { label: "ATLANTA (ATL)", value: ">80% DELTA", accent: true },
                { label: "NEWARK / HOUSTON", value: "~62% / >67% UNITED" },
              ]}
              bottom={62}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3041}>
            <SafeKicker label="GEOGRAPHY REWIRES TICKETS · ONE AIRLINE CONTROLS THE GATES" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/airplane_card_cutout.png"
              x={648}
              y={204}
              cutoutWidth={560}
              rotationDeg={-3}
              callouts={[
                {
                  fromX: 430,
                  fromY: 710,
                  toX: 706,
                  toY: 470,
                  label: "~89% CLT (AA)",
                  noteX: 112,
                  noteY: 718,
                  curveOffset: -42,
                  startFrame: 4,
                },
                {
                  fromX: 1388,
                  fromY: 710,
                  toX: 1164,
                  toY: 474,
                  label: ">80% ATL (DL)",
                  noteX: 1378,
                  noteY: 718,
                  curveOffset: 42,
                  startFrame: 12,
                },
              ]}
              startFrame={-10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep30/cutouts/boarding_pass_cutout.png"
              items={[
                { label: "SOURCE", value: "U.S. DOT BTS T-100" },
                { label: "HUB MODEL", value: "MAINLINE + REGIONAL" },
                { label: "LOCAL EFFECT", value: "THIN NONSTOP RIVALRY", accent: true },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3042}>
            <SafeKicker label="LEGACY HUB CONCENTRATION · THREE COAST-TO-COAST FORTRESSES" tone="ink" />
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
                tag="CHARLOTTE · AMERICAN"
                sub="Mainline + regional partners!"
                accent="light"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} startFrame={6}>
                  ~89%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="ATLANTA · DELTA"
                sub="Commands world's busiest hub!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={10}>
                  &gt;80%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="HOUSTON / EWR · UNITED"
                sub="Same hub-lock dominance!"
                accent="light"
                width={510}
              >
                &gt;67%
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep30/cutouts/boarding_pass_cutout.png"
              tag="CHARLOTTE LOCAL REALITY"
              caption="Under 25% of Charlotte's 58.8M travelers start or end locally — over 75% funnel straight through American's gates."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="DOMINANCE = PRICING POWER"
              caption="When one airline controls 70% to 89% of departures, local nonstop travelers face steep fortress markups."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3043}>
            <SafeKicker label="CHARLOTTE TRAFFIC ANATOMY · LOCAL DEMAND vs. CONNECTING FUNNEL" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="CONNECTING FUNNEL · PASS-THROUGH"
              leftValue={75}
              leftSuffix="%+"
              leftDecimals={0}
              leftSub="Three out of four Charlotte flyers connect onward to contested destination markets"
              unitCount={40}
              unitShape="dot"
              rightEyebrow="LOCAL CHARLOTTE O&D"
              rightStat="<25%"
              rightSub="Local nonstop buyers face ~89% AA hub concentration — paying the fortress toll!"
              rightCutoutSrc="media/ep30/cutouts/luggage_tag_cutout.png"
              startFrame={-8}
              slamFrame={12}
              x={88}
              y={184}
              width={1744}
              height={620}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "CLT ANNUAL VOLUME", value: "58.8M PASSENGERS" },
                { label: "AA SYSTEM SHARE", value: "~88%–89% TRAFFIC", accent: true },
                { label: "PRICE RESULT", value: "FORTRESS HUB MARKUP", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_hub_premium_proof (515..1087) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep30/broll/broll_14_business_skyline.mp4"
            playbackRate={0.9}
            mode="fullbleed"
            kicker="HUB MARKUP PROOF · DOMINANCE SHOWS UP STRAIGHT ON YOUR RECEIPT"
            badgeText="+41% HUB PREMIUM"
            badgeSub="From Borenstein's 1989 study to federal DOT audits, fortress hubs systematically charge higher fares."
            brightness={1.12}
          >
            <BrollFloatingStatChartNBE
              title="VERIFIED HUB FARE PREMIUMS"
              unitLabel="MARKUP %"
              bars={[
                { label: "Borenstein (1989)", value: 12.0, displayValue: "+12%" },
                { label: "U.S. DOT (1990)", value: 18.7, displayValue: "+18.7%" },
                { label: "DOT 2001 (No LCC)", value: 41.0, displayValue: "+41%", isRed: true },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-8}
              durationFrames={154}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3044}>
            <SafeKicker label="THREE DECADES OF EVIDENCE · HUB PREMIUM ESCALATION" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 180 }}>
              <StagedMarkerLineChart
                title="HOW *HUB DOMINANCE* INFLATES NONSTOP AIRFARES"
                subtitle="Empirical & federal hub fare markups (%): Borenstein (1989) → U.S. DOT (1990) → DOT Dominated Hubs (2001)"
                surface="ink"
                framed={false}
                width={1744}
                height={540}
                maxValue={58}
                series={[
                  {
                    name: "Verified Hub Fare Premium (%)",
                    isRed: true,
                    revealStartFrame: -14,
                    revealDurationFrames: 24,
                    points: [
                      { label: "Borenstein 1989", value: 12.0, displayValue: "+12.0%" },
                      { label: "U.S. DOT 1990", value: 18.7, displayValue: "+18.7%" },
                      { label: "DOT 2001 (No LCC)", value: 41.0, displayValue: "+41.0%" },
                    ],
                  },
                ]}
                calloutText="24.7M DOMINATED HUB PAX PAID +41% MORE (GAO-01-518T)"
                calloutFrame={12}
                seed={3044}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "BORENSTEIN (1989)", value: "+12% AT 50% SHARE" },
                { label: "U.S. DOT (1990)", value: "+18.7% SINGLE HUB" },
                { label: "DOT / GAO (2001)", value: "+41% (24.7M PAX)", accent: true },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3045}>
            <SafeKicker label="PRIMARY RECORD · BORENSTEIN (1989) & U.S. GAO-01-518T (2001)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="U.S. DOT DOMINATED HUB FARES (JAN 2001) · GAO-01-518T"
              filingMeta="FEDERAL AUDIT ACROSS 10 DOMINATED HUBS + BORENSTEIN (1989, RAND J. ECON.)"
              excerptLines={[
                {
                  text: "Severin Borenstein (1989) showed an airline holding 50% of an endpoint airport charges roughly 12% more than a 10%-share rival.",
                  highlightPhrase: "roughly 12% more",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Across 10 dominated hubs lacking a low-fare competitor, 24.7 million passengers paid an average hub premium of 41%.",
                  highlightPhrase: "24.7 million passengers paid an average hub premium of 41%",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Pure market power — not extra operating cost!"
              x={140}
              y={192}
              width={1540}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/rubber_stamp_cutout.png"
              items={[
                { label: "1989 BASELINE", value: "+12% MARKET POWER" },
                { label: "2001 FEDERAL AUDIT", value: "10 DOMINATED HUBS" },
                { label: "PASSENGER IMPACT", value: "+41% ON 24.7M FLYERS", accent: true },
              ]}
              bottom={68}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3046}>
            <SafeKicker label="THE HUB PREMIUM JUMP · WHEN NO BUDGET RIVAL EXISTS" tone="red" />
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
                label="FEDERAL HUB MARKUP WITHOUT LOW-COST COMPETITION"
                fromValue="+12% BASELINE"
                toValue="+41% HUB TOLL"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={860}
                fontSize={72}
              />
              <HeroMetricCard
                tag="2001 DOT AUDIT"
                sub="Paid +41% dominated hub fares!"
                accent="red"
                width={500}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={14}>
                  24.7M
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep30/cutouts/boarding_pass_cutout.png"
              items={[
                { label: "DRIVER", value: "ABSENCE OF LCC RIVAL" },
                { label: "ECONOMIC LABEL", value: "PRICE DISCRIMINATION", accent: true },
                { label: "NEXT CONCEPT", value: "ARTHUR PIGOU (1920)", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_pigou_price_split (1087..1592) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3047}>
              <SafeKicker label="ARTHUR C. PIGOU (1920) · THIRD-DEGREE PRICE DISCRIMINATION" tone="red" />
              <MarkerSplitBar
                title="SAME PLANE · *TWO COMPLETELY DIFFERENT* BUYER SEGMENTS"
                subtitle="Pigou (1920), The Economics of Welfare: splitting inelastic nonstop business demand from elastic connecting travelers"
                segments={[
                  {
                    label: "Inelastic Nonstop (GNV → CLT · $400+)",
                    value: 73,
                    displayValue: "$400+ (73%)",
                    isRed: true,
                  },
                  {
                    label: "Elastic Connecting (GNV → NYC · $150)",
                    value: 27,
                    displayValue: "$150 (27%)",
                  },
                ]}
                surface="cream"
                x={88}
                y={220}
                width={1744}
                height={380}
                startFrame={-10}
                seed={3047}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "FORMAL THEORY", value: "PIGOU (1920) 3RD-DEGREE" },
                  { label: "INELASTIC NONSTOP", value: "TIGHT SCHEDULE = $400+", accent: true },
                  { label: "ELASTIC CONNECTING", value: "PRICE-SENSITIVE = $150" },
                ]}
                bottom={68}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3048}>
            <SafeKicker label="ORIGIN & DESTINATION (O&D) PRICING · NOT MILES OR FUEL" tone="red" />
            <MarkerFlowDiagram
              title="WHY *CITY-PAIR RIVALRY* SETS YOUR TICKET PRICE"
              subtitle="Airlines ignore jet-fuel mileage and price the competitive leverage on each Origin-Destination (O&D) market"
              layout="horizontal"
              surface="ink"
              nodes={[
                { id: "p1", label: "CLIENT MEETING", sub: "Tight schedule" },
                { id: "p2", label: "NONSTOP TO CLT", sub: "~89% AA hub", isRed: true },
                { id: "p3", label: "THIN CHOICES", sub: "Zero rival direct" },
                { id: "p4", label: "FORTRESS TOLL", sub: "$400+ fare", isRed: true },
              ]}
              edges={[
                { from: "p1", to: "p2", label: "Inelastic" },
                { from: "p2", to: "p3", label: "Monopoly", isRed: true },
                { from: "p3", to: "p4", label: "Markup", isRed: true },
              ]}
              x={88}
              y={180}
              width={1744}
              height={470}
              startFrame={-24}
              seed={3048}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 668,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "1.5px solid rgba(250,250,247,0.22)",
                  borderLeft: `5px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "18px 24px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  FORTRESS HUB LEVERAGE (GNV → CLT)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "#FAFAF7", marginTop: 6 }}>
                  Time-sensitive flyers face ~89% single-carrier hub share and pay $400+ direct.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "1.5px solid rgba(250,250,247,0.22)",
                  borderLeft: "5px solid #FAFAF7",
                  padding: "18px 24px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: "#D5D2CA" }}>
                  CONTESTED O&amp;D ALTERNATIVES (GNV → NYC)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "#FAFAF7", marginTop: 6 }}>
                  Rival connections via Atlanta &amp; regional Florida airports force a $150 fare.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep30/cutouts/boarding_pass_cutout.png"
              items={[
                { label: "NOT PRICED BY", value: "MILES OR FUEL BURNED" },
                { label: "PRICED BY", value: "CITY-PAIR COMPETITION", accent: true },
                { label: "CHARLOTTE NONSTOP", value: "YOU PAY THE HUB TOLL", accent: true },
              ]}
              bottom={68}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3049}>
            <SafeKicker label="THE BUSINESS TRAVELER LEDGER · ZERO SUBSTITUTE LEVERAGE" tone="ink" />
            <ThermalReceipt
              header="O&D FARE CALCULATION"
              subHeader="GAINESVILLE (GNV) → CHARLOTTE (CLT)"
              items={[
                { label: "Pricing Formula", price: "O&D RIVALRY", sublabel: "Ignores air miles flown" },
                { label: "Buyer Elasticity", price: "INELASTIC", sublabel: "Client meeting deadline" },
                { label: "Nonstop Rivals", price: "THIN / ZERO", sublabel: "~89% AA hub dominance" },
                { label: "Cleared Fare", price: "$400+", sublabel: "Full fortress hub toll" },
              ]}
              footer="TIGHT SCHEDULE + THIN CHOICES = FORTRESS TOLL"
              circleIndex={3}
              circleStartFrame={12}
              x={104}
              y={180}
              width={660}
              printStartFrame={-18}
              framesPerLine={4}
            />
            <div style={{ position: "absolute", left: 836, top: 204 }}>
              <HeroMetricCard
                tag="PIGOU (1920) PRINCIPLE"
                sub="Different elasticities → different prices!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color="#FFFFFF" startFrame={8}>
                  HUB TOLL
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="WHY AIRLINES DON'T DISCOUNT NONSTOP HUBS"
              caption="When a traveler must land straight in Charlotte on a tight clock, cutting the nonstop price leaves pure profit on the table."
              right={88}
              bottom={156}
              width={996}
            />
            <SourceBadge
              tag="PIGOU (1920)"
              text="The Economics of Welfare · Third-Degree Price Discrimination"
              right={88}
              bottom={76}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_15_spoke_city_river.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="SPOKE TO FORTRESS · PRICING LEVERAGE ACROSS CITY PAIRS"
          badgeText="PRICE BY RIVALRY"
          badgeSub="Airlines don't price seats by jet fuel burned — they price how many rivals fight for your city pair."
          brightness={1.12}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={480}
            y={220}
            width={960}
            height={320}
            label="PIGOU (1920): INELASTIC HUB vs. CONTESTED SPOKE"
            startFrame={10}
            durationFrames={144}
            seed={3049}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_arbitrage_board_split (1592..2168) — HERO INNOVATION BET ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep30/broll/broll_07_cockpit_approach.mp4"
            playbackRate={0.9}
            mode="fullbleed"
            kicker="SAME MORNING PLANE · WATCH WHAT HAPPENS PAST CHARLOTTE"
            badgeText="CONTESTED TO NYC"
            badgeSub="On Gainesville to New York, American has to fight Delta via Atlanta plus rival Florida airlines."
            brightness={1.08}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep30/cutouts/boarding_pass_cutout.png"
              label="SAME PLANE #1"
              sublabel="Delta fights on NYC!"
              position="top-right"
              stickerSize={188}
              startFrame={10}
              durationFrames={142}
              seed={3050}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3051}>
            <SafeKicker label="FORENSIC ARBITRAGE BOARD · SAME SEAT, TWO MARKET STRUCTURES" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 184 }}>
              <HubFareArbitrageBoard
                width={1744}
                startFrame={-12}
                stampFrame={12}
                sourceTag="U.S. DOT BTS (2024–25) · CBS NEWS JUL 2023 · GAGGERO & LUTTMANN (2023)"
                modelBadge="THIRD-DEGREE PRICE DISCRIMINATION"
                headline="Same Plane. Same Seat. *$250+ Price Inversion.*"
                conduitTop="-$250+ GAP"
                conduitBottom="SAME FLIGHT #1"
                stampLabel="O&D POWER"
                stampSub="NOT MILEAGE"
                footerLeft="On GNV → CLT, AA owns ~89% hub share ($400+); on GNV → NYC, Delta via ATL & rivals force $150"
                footerRight="TRACK 3 MODEL"
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3052}>
            <SafeKicker label="COMPETITION WINS THE FULL ROUTE · MONOPOLY HOLDS THE HUB" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 184 }}>
              <HubFareArbitrageBoard
                width={1744}
                startFrame={-18}
                stampFrame={6}
                sourceTag="GAO-01-831 · AMERICAN vs. DELTA (ATL) & RIVAL FLORIDA CARRIERS"
                modelBadge="CITY-PAIR COMPETITION SPLIT"
                headline="Nonstop Pays *$250 More* for a Shorter Ride."
                leftLeg={{
                  badge: "1. FORTRESS HUB NONSTOP",
                  routeCode: "GNV → CLT",
                  routeCities: "Captive to AA Charlotte hub",
                  fareLabel: "$400+",
                  fareSub: "Zero rival nonstop option",
                  marketShareTag: "~89% AA SYSTEM SHARE",
                  elasticityLabel: "TIGHT BUSINESS SCHEDULE",
                  elasticityPct: 92,
                  isFortress: true,
                  stops: ["GNV", "CLT"],
                }}
                rightLeg={{
                  badge: "2. CONTESTED CONNECTING",
                  routeCode: "GNV → CLT → NYC",
                  routeCities: "Delta via ATL + FL rivals compete",
                  fareLabel: "$150",
                  fareSub: "Slashed to match competitors",
                  marketShareTag: "MULTI-HUB RIVALRY",
                  elasticityLabel: "BUYERS HAVE OPTIONS",
                  elasticityPct: 34,
                  isFortress: false,
                  stops: ["GNV", "CLT", "NYC"],
                }}
                conduitTop="-$250+ GAP"
                conduitBottom="SAME MORNING JET"
                stampLabel="RIVALRY CAP"
                stampSub="HUB MONOPOLY"
                footerLeft="Suddenly travelers have options on GNV → NYC — forcing American to match rival hub fares"
                footerRight="EP30 HERO BOARD"
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_09_jet_climb.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="SHORTER RIDE, BIGGER BILL · WHY CAN AIRLINES EVEN AFFORD $150?"
          badgeText="+$250 SHORTER RIDE"
          badgeSub="Nonstop travelers pay $250 more for a shorter hop — next, inside the yield algorithms pricing $150 seats."
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="SAME MORNING FLIGHT · GNV"
            unitLabel="CBS NEWS 2023"
            bars={[
              { label: "GNV → CLT (1 Leg)", value: 400, displayValue: "$400+", isRed: true },
              { label: "GNV → CLT → NYC", value: 150, displayValue: "$150" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-8}
            durationFrames={144}
          />
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
