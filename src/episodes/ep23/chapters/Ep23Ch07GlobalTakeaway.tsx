import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerDonutChart, MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep23Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp23Chapter, sliceSubShots } from "./chapterHelpers";

const CH07 = getEp23Chapter("ch07");
const B1 = getBeat(CH07, "global_footprint_map"); // 0..758 (758f)
const B2 = getBeat(CH07, "three_pillar_engine"); // 758..1482 (724f)
const B3 = getBeat(CH07, "viewer_takeaway"); // 1482..2345 (863f)
const B4 = getBeat(CH07, "ep24_tease"); // 2345..2752 (407f)

const S1 = sliceSubShots(B1, 132); // [127, 127, 126, 126, 126, 126]
const S2 = sliceSubShots(B2, 132); // [121, 121, 121, 121, 120, 120]
const S3 = sliceSubShots(B3, 132); // [124, 124, 123, 123, 123, 123, 123]
const S4 = sliceSubShots(B4, 132); // [102, 102, 102, 101]

/**
 * 11 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[1](127, broll_06_suburban_corner) + S1[3](126, broll_07_highway_aerial) + S1[5](126, broll_15_financial_towers)
 * + S2[0](121, broll_03_burger_fries) + S2[2](121, broll_09_keys_handoff) + S2[4](120, broll_08_intersection)
 * + S3[1](124, broll_14_commercial_lot) + S3[3](123, broll_12_cash_payout) + S3[5](123, broll_01_fries_scoop)
 * + S4[0](102, broll_11_dollar_macro) + S4[3](101, broll_10_lease_signing)
 * = 1314f (47.7% of 2752f).
 */
export const brollDurationFrames = 1314;

export const Ep23Ch07GlobalTakeaway: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        bgmMode="master"
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.36}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 16, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: global_footprint_map (0..758) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <ForensicMapCanvas
          surface="cream"
          eyebrow="CHAPTER 07 · 100+ COUNTRIES · PROPERTY LAW ADAPTATION"
          title="LANDLORD CORE vs ASSET-LIGHT ROYALTIES"
          center={[12, 22]}
          scale={330}
          pins={[
            { name: "CHICAGO HQ", lon: -87.6, lat: 41.9, tag: "22,570 Rent Core", isRed: true, revealFrame: 0, labelSide: "left" },
            { name: "LONDON · UK", lon: -0.1, lat: 51.5, tag: "Landlord Core", isRed: true, revealFrame: 3, labelSide: "top" },
            { name: "PARIS · FRANCE", lon: 2.3, lat: 48.9, tag: "Landlord Core", isRed: true, revealFrame: 6, labelSide: "bottom" },
            { name: "BERLIN · GERMANY", lon: 13.4, lat: 52.5, tag: "Landlord Core", isRed: true, revealFrame: 9, labelSide: "right" },
            { name: "SHANGHAI · CHINA", lon: 121.5, lat: 31.2, tag: "Affiliate Royalty", revealFrame: 12, labelSide: "left" },
            { name: "TOKYO · JAPAN", lon: 139.7, lat: 35.7, tag: "Affiliate Royalty", revealFrame: 14, labelSide: "top" },
            { name: "SÃO PAULO · BRAZIL", lon: -46.6, lat: -23.5, tag: "Dev. Licensed", revealFrame: 16, labelSide: "right" },
            { name: "SYDNEY · AUSTRALIA", lon: 151.2, lat: -33.9, tag: "Landlord Core", isRed: true, revealFrame: 18, labelSide: "left" },
          ]}
          arcs={[
            { from: [121.5, 31.2], to: [-87.6, 41.9], label: "ROYALTIES", labelDx: 325, labelDy: 64, startFrame: 6, durationFrames: 16 },
            { from: [-46.6, -23.5], to: [-87.6, 41.9], label: "DEV FEES", labelDx: -84, labelDy: 24, startFrame: 8, durationFrames: 16 },
            { from: [2.3, 48.9], to: [-87.6, 41.9], label: "RENT CORE", labelDx: -24, labelDy: -22, startFrame: 4, durationFrames: 16 },
          ]}
        >
          <SourceBadge tag="100+ MARKETS" text="MCD FY2025 10-K Global Segment Architecture" left={88} bottom={84} />
        </ForensicMapCanvas>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_06_suburban_corner.mp4"
          mode="fullbleed"
          kicker="CORE CONSOLIDATED MARKETS · STRONG PROPERTY LAW"
          badgeText="22,570 LANDLORD LOTS"
          badgeSub="Across the U.S., U.K., France, Germany, Canada, and Australia, Chicago anchors its rent core."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={713}>
            <SafeKicker label="GLOBAL CAPITAL RISK FILTER · TWO PLAYBOOKS" tone="red" />
            <MarkerDonutChart
              title="ADAPTING BY *PROPERTY LAW* &amp; *CAPITAL RISK*"
              subtitle="Landlord-and-royalty core (49.8%) vs partner-funded international markets (45.7%)"
              slices={[
                { label: "Core Landlord + Royalty (22,570)", value: 22570, displayValue: "49.8%", isRed: true },
                { label: "Partner-Funded Royalties (20,747)", value: 20747, displayValue: "45.7%" },
                { label: "Company-Owned (2,039)", value: 2039, displayValue: "4.5%" },
              ]}
              centerLabel="100+"
              centerSub="COUNTRIES"
              x={88}
              y={186}
              width={1744}
              height={720}
              startFrame={2}
            />
            <SourceBadge tag="CAPITAL FILTER" text="Own/lease in stable markets; royalty-only in high-growth regions" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_07_highway_aerial.mp4"
          mode="fullbleed"
          kicker="CHINA, JAPAN & BRAZIL · LOCAL PARTNER CAPITAL"
          badgeText="ZERO FOREIGN DIRT RISK"
          badgeSub="Local partners shoulder construction and land bills while wiring steady royalties to Chicago."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={715}>
            <SafeKicker label="GLOBAL DUAL-ENGINE ARCHITECTURE" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="LANDLORD CORE (US · UK · FR · DE · CA · AU)"
              leftValue={22570}
              leftSub="Strong property enforcement → own/master-lease dirt & collect $10.44B sales-linked rent"
              unitCount={15}
              unitShape="box"
              rightEyebrow="GROWTH ROYALTY CORE (CHINA · JAPAN · LATAM)"
              rightStat="20,747"
              rightSub="Local partners fund real estate & buildouts → Chicago collects capital-light royalties"
              rightCutoutSrc="media/nbe/cash_brick_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="MCD 10-K" text="Segment Strategy · Consolidated vs IDL Markets" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_15_financial_towers.mp4"
          mode="fullbleed"
          kicker="PUTTING ALL THE SEC FILINGS TOGETHER"
          badgeText="THE REAL LESSON"
          badgeSub="Burgers aren't an afterthought — and they aren't where Chicago captures the surplus either."
          brightness={1.06}
        />
      </Sequence>

      {/* ==================== BEAT 2: three_pillar_engine (758..1482) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_03_burger_fries.mp4"
          mode="fullbleed"
          kicker="LAYER 1 · THE TRAFFIC MAGNET"
          badgeText="$139.4B FOOT TRAFFIC"
          badgeSub="Without hot fries and fast drive-thru lanes pulling diners in, corner lots are empty asphalt."
          brightness={1.08}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={722}>
              <SafeKicker label="THE THREE-PILLAR ECONOMIC ENGINE · COMPLETE SYNTHESIS" tone="red" />
              <MarkerFlowDiagram
                title="HOW *TRAFFIC* CONVERTS INTO AN *84%* MARGIN STREAM"
                subtitle="The menu builds the crowd; franchisees run the kitchen; the lease captures the surplus"
                nodes={[
                  { id: "menu", label: "HOT FRIES & MENU", sub: "$139.4B Crowd Magnet" },
                  { id: "ops", label: "FRANCHISEE OPS", sub: "95.5% Kitchen Risk" },
                  { id: "dirt", label: "CORNER LEASE", sub: "20-Yr Gross Ratchet", isRed: true },
                  { id: "margin", label: "84.2% MARGIN", sub: "90.7% of Profit Pool", isRed: true },
                ]}
                edges={[
                  { from: "menu", to: "ops", label: "Pulls Traffic" },
                  { from: "ops", to: "dirt", label: "Absorbs Wages" },
                  { from: "dirt", to: "margin", label: "Captures Surplus", isRed: true },
                ]}
                layout="horizontal"
                x={88}
                y={212}
                width={1744}
                height={620}
                startFrame={2}
              />
              <SourceBadge tag="SYNTHESIS" text="Menu builds crowd · Franchisee absorbs risk · Dirt collects check" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_09_keys_handoff.mp4"
          mode="fullbleed"
          kicker="LAYER 3 · LONG-TERM CONTROL OVER THE DIRT"
          badgeText="84.2% MARGIN ENGINE"
          badgeSub="Controlling the underlying corner turns fast-food foot traffic into an 84% margin stream."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/property_deed_cutout.png"
            label="BOTTLENECK OWNED"
            sublabel="84.2% franchised margin"
            position="top-right"
            startFrame={10}
            durationFrames={100}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={724}>
            <SafeKicker label="PEEL BACK THE BURGER · SEE THE DEED UNDERNEATH" tone="red" />
            <CutoutStage
              mode="peel-reveal"
              cutoutSrc="media/nbe/burger_cutout.png"
              hiddenCutoutSrc="media/nbe/property_deed_cutout.png"
              revealFrame={28}
              x={88}
              y={192}
              width={680}
              height={720}
              cutoutWidth={440}
              startFrame={0}
            />
            <div style={{ position: "absolute", left: 790, top: 244, width: 1030 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.04 }}>
                The Menu Builds the Crowd.{" "}
                <RedPenWrap mode="underline" startFrame={16} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>The Deed</span>
                </RedPenWrap>{" "}
                Keeps the Surplus.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 22, lineHeight: 1.08 }}>
                Strip away the burger wrapper and a 70-year real estate lease engine sits right underneath!
              </div>
            </div>
            <SourceBadge tag="ECONOMIC CORE" text="Traffic Magnet + Offloaded Kitchen + Controlled Bottleneck" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_08_intersection.mp4"
          mode="fullbleed"
          kicker="WITHOUT THE CROWD, IT'S JUST ASPHALT"
          badgeText="TRAFFIC + LEASE"
          badgeSub="Neither layer works alone — iconic brand demand makes the highway corner valuable."
          brightness={1.08}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={726}>
            <SafeKicker label="THE MARGIN LADDER · FROM KITCHEN TO LANDLORD" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 196 }}>
              <EditorialBarChart
                title="HOW *CONTROL* LIFTS PROFIT MARGINS"
                subtitle="Audited FY2025 margin progression inside McDonald's Corp (SEC Form 10-K)"
                rows={[
                  { label: "Franchised Landlord Layer", value: 84.2, displayValue: "84.2%", isRed: true, note: "$13.93B margin" },
                  { label: "Consolidated MCD Operating Margin", value: 46.1, displayValue: "46.1%", note: "$12.39B op income" },
                  { label: "Company-Owned Burger Kitchens", value: 14.7, displayValue: "14.7%", note: "$1.42B margin" },
                ]}
                maxValue={95}
                surface="cream"
                framed={false}
                width={1744}
                height={660}
                startFrame={2}
                rowStaggerFrames={14}
                barDurationFrames={20}
                seed={726}
              />
            </div>
            <SourceBadge tag="FY2025 10-K" text="Every tier verified directly from McDonald's Form 10-K" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: viewer_takeaway (1482..2345) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={731}>
              <SafeKicker label="BALANCED ECONOMIC AUDIT · NOT FINANCIAL ADVICE" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 214, width: 1090 }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                  No Balance Sheet Runs Without Trade-Offs.
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 22, lineHeight: 1.08 }}>
                  Educational accounting forensics only — never a stock pitch or investing advice!
                </div>
              </div>
              <div style={{ position: "absolute", right: 88, top: 226 }}>
                <HeroMetricCard tag="REAL TRADE-OFFS" sub="Debt + $3.37B/yr CapEx + operator friction" accent="red" width={510}>
                  <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                    <span>$40B DEBT</span>
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/marble_bank_cutout.png"
                tag="CONCRETE DEMANDS CAPITAL"
                caption="Even an 84% landlord model carries $40B debt, $3.37B annual remodeling bills & value-menu tension."
                left={88}
                bottom={124}
                width={820}
              />
              <SourceBadge tag="EDUCATIONAL ONLY" text="Not financial or investment advice · Audited SEC Data" right={88} bottom={84} dark />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_14_commercial_lot.mp4"
          mode="fullbleed"
          kicker="CONCRETE DEMANDS FRESH CAPITAL TO STAY SHARP"
          badgeText="MOAT vs TRADE-OFFS"
          badgeSub="Remodeling drive-thrus, servicing $40B of debt, and keeping franchisees profitable are real constraints."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={733}>
            <SafeKicker label="THE COMPLETE BALANCE-SHEET SCORECARD · FY2025" tone="ink" />
            <PnLStatement
              filingTag="MCD FY2025 FORM 10-K · FINAL SCORECARD"
              title="STRENGTHS vs REAL ECONOMIC CONSTRAINTS"
              period="AUDITED EDUCATIONAL SUMMARY"
              valueColLabel="FY2025 FIGURE"
              pctColLabel="SIDE"
              rows={[
                { label: "Franchise Rent & Margin Engine", value: "$10.44B / 84.2%", pct: "MOAT", highlightRed: true },
                { label: "Consolidated GAAP Operating Margin", value: "46.1% ($12.39B)", pct: "MOAT" },
                { label: "Long-Term Debt + Negative Book Equity", value: "$39.97B / -$1.79B", pct: "WEIGHT", indent: true },
                { label: "Annual Site & Remodel CapEx Required", value: "$3.37B / YEAR", pct: "WEIGHT", indent: true },
                { label: "2020 Lockdown Rent Shock + Operator Friction", value: "-8.7% / 4%→5%", pct: "RISK", indent: true },
              ]}
              circleRowIndex={0}
              circleStartFrame={12}
              startFrame={-8}
              x={160}
              y={192}
              width={1580}
            />
            <SourceBadge tag="FULL LEDGER" text="Educational business-model analysis · Not investment advice" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_12_cash_payout.mp4"
          mode="fullbleed"
          kicker="LOOK PAST THE GLOWING MENU BOARD"
          badgeText="WHO HOLDS THE DEED?"
          badgeSub="Next time you pull into any busy drive-thru, ask who pays for the beef and who owns the lot."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <DeskCameraCanvas
          worldWidth={2100}
          worldHeight={1160}
          keyframes={[
            { frame: 0, fx: 620, fy: 540, zoom: 1.07 },
            { frame: 55, fx: 1050, fy: 540, zoom: 1.05 },
            { frame: 108, fx: 1480, fy: 540, zoom: 1.08 },
          ]}
        >
          <SafeKicker label="THE UNIVERSAL ECONOMIC RULE · LOOK FOR THE BOTTLENECK" tone="red" />
          {[
            { x: 140, tag: "01 · WHAT YOU SEE", title: "THE HEADLINE PRODUCT", desc: "Hot fries, $12 combos, and glowing drive-thru menus bring millions through the door." },
            { x: 780, tag: "02 · WHO ABSORBS RISK", title: "DAILY OPERATIONS", desc: "Local franchisees shoulder beef inflation, crew scheduling, taxes, and kitchen repairs." },
            { x: 1420, tag: "03 · WHO KEEPS MARGIN", title: "OWN THE BOTTLENECK", desc: "Controlling the scarce corner deed converts foot traffic into an 84% cash stream." },
          ].map((item, i) => (
            <div
              key={item.tag}
              style={{
                position: "absolute",
                left: item.x,
                top: 266,
                width: 560,
                backgroundColor: i === 2 ? NBE_COLORS.red : "#FDFDFB",
                border: `4px solid ${NBE_COLORS.ink}`,
                borderTop: `14px solid ${i === 2 ? NBE_COLORS.ink : NBE_COLORS.red}`,
                padding: "30px 30px",
                boxShadow: "0 20px 36px rgba(17,17,17,0.16)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: i === 2 ? "#FFFFFF" : NBE_COLORS.red, letterSpacing: 2 }}>
                {item.tag}
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 700, color: i === 2 ? "#FFFFFF" : NBE_COLORS.ink, marginTop: 10, lineHeight: 0.98 }}>
                {item.title}
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, fontWeight: 600, color: i === 2 ? "rgba(255,255,255,0.94)" : NBE_COLORS.ink, marginTop: 16, lineHeight: 1.35 }}>
                {item.desc}
              </div>
            </div>
          ))}
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_01_fries_scoop.mp4"
          mode="fullbleed"
          kicker="LOOK PAST THE DRIVE-THRU MENU BOARD"
          brightness={1.06}
        >
          <ContrastPenTag
            text="The product brings you in — owning the bottleneck collects the check!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={8}
            tone="ink"
          />
          <SourceBadge tag="KEY LESSON" text="Not Boring Economics · EP23" right={88} bottom={84} dark />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={737}>
            <SafeKicker label="THE ECONOMIC TAKEAWAY" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                The Product Pulls the Crowd. The Bottleneck Collects the Check.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.95)", marginTop: 24 }}>
                And sometimes owning a bottleneck gets so wild that Congress steps in!
              </div>
            </div>
            <ForensicStamp
              topLabel="EPISODE 23 CLOSED"
              text="OWN THE DIRT"
              subLabel="$10.44B RENT · 84.2% MARGIN"
              x={1245}
              y={346}
              width={560}
              rotationDeg={-3.5}
              startFrame={10}
            />
            <SourceBadge tag="UP NEXT" text="EP24 Preview · The 1955 Onion Corner" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: ep24_tease (2345..2752) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_11_dollar_macro.mp4"
          mode="fullbleed"
          kicker="NEXT TIME ON NOT BORING ECONOMICS · EP24"
          badgeText="CHICAGO · 1955"
          badgeSub="Speaking of owning a bottleneck until Congress steps in..."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={742}>
              <SafeKicker label="NEXT EPISODE PREVIEW · MARKET HISTORY" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 214, width: 1120 }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                  Two Men Cornered{" "}
                  <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color={NBE_COLORS.red}>
                    <span>98%</span>
                  </RedPenWrap>{" "}
                  of America&apos;s Onions.
                </div>
                <div style={{ marginTop: 34 }}>
                  <SplitFlapCounterNBE
                    label="THE 1955 CHICAGO MERCANTILE EXCHANGE CORNER"
                    fromValue="98% CORNERED"
                    toValue="BANNED BY LAW"
                    flipFrame={12}
                    flipDuration={14}
                    tone="red"
                    width={760}
                    fontSize={64}
                  />
                </div>
              </div>
              <ForensicStamp
                topLabel="PUBLIC LAW 85-839 (1958)"
                text="ONIONS BANNED"
                subLabel="STILL ILLEGAL TO TRADE TODAY"
                x={1245}
                y={346}
                width={560}
                rotationDeg={-3.5}
                startFrame={10}
              />
              <SourceBadge tag="EP24 NEXT" text="The Onion Futures Act of 1958 · Coming Next" right={88} bottom={84} dark />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={743}>
            <SafeKicker label="EPISODE 24 · THE WILD 1955 COMMODITY CORNER" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 214, width: 1160 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
                How Two Traders Got Onion Futures{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Banned Forever</span>
                </RedPenWrap>
                .
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 26 }}>
                1955 Chicago warehouses · 30 million pounds · one permanent federal law!
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/gavel_cutout.png"
              tag="CONGRESS STEPPED IN · 1958"
              caption="The Onion Futures Act remains federal law nearly 70 years later."
              left={88}
              bottom={124}
              width={740}
            />
            <SourceBadge tag="NEXT AUDIT" text="Not Boring Economics · EP24" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_10_lease_signing.mp4"
          mode="fullbleed"
          kicker="NOT BORING ECONOMICS · PRIMARY-SOURCE FORENSICS"
          badgeText="AUDIT COMPLETE"
          badgeSub="All SEC Form 10-K, 10-Q, and Form 8-K citations linked in the description below."
          brightness={1.06}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
