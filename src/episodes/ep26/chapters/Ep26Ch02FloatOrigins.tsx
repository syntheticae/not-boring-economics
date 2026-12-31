import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerDonutChart,
  MarkerFlowDiagram,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp26Chapter, sliceSubShots } from "./chapterHelpers";

const CH02 = getEp26Chapter("ch02");
const B1 = getBeat(CH02, "card_origin_2001"); // 0..725 (725f)
const B2 = getBeat(CH02, "mobile_lock_in"); // 725..1351 (626f)
const B3 = getBeat(CH02, "stars_reload_nudge"); // 1351..1988 (637f)
const B4 = getBeat(CH02, "annual_inflow_scale"); // 1988..2759 (771f)

const S1 = sliceSubShots(B1, 182); // [182, 181, 181, 181]
const S2 = sliceSubShots(B2, 160); // [157, 157, 156, 156]
const S3 = sliceSubShots(B3, 162); // [160, 159, 159, 159]
const S4 = sliceSubShots(B4, 158); // [155, 154, 154, 154, 154]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch01 or Ch03:
 * S1[0](182, broll_09_portafilter_lock) + S1[3](181, broll_06_phone_hands)
 * + S2[1](157, broll_07_woman_phone_daylight) + S3[0](160, broll_08_cafe_phone_red)
 * + S4[0](155, broll_10_financial_towers)
 * = 835f (30.3% of 2759f).
 */
export const brollDurationFrames = 835;

const TIMELINE_ERAS = [
  {
    year: "NOV 2001",
    title: "PLASTIC STARBUCKS CARD",
    metric: "~200,000 WK 1",
    body: "Reloadable from Day 1 — designed as a daily habit ledger, never a disposable holiday gift.",
    isRed: false,
  },
  {
    year: "2008",
    title: "STARBUCKS REWARDS",
    metric: "LOYALTY TIE-IN",
    body: "Bound the reloadable card straight to free drinks, turning card reloads into a points game.",
    isRed: false,
  },
  {
    year: "JAN 2011",
    title: "NATIONAL MOBILE APP",
    metric: "PRE-APPLE PAY",
    body: "Nationwide smartphone barcode pay launched 3 years before Apple Pay — locking digital tabs early.",
    isRed: true,
  },
  {
    year: "MAR 2026",
    title: "SPEND TIERS + BONUSES",
    metric: "+10 / +25 STARS",
    body: "Green (1.0), Gold (1.2), Reserve (1.7) tiers plus instant digital reload bonuses on $30+ and $50+.",
    isRed: true,
  },
];

export const Ep26Ch02FloatOrigins: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[4].startFrame + 8, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 14, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: card_origin_2001 (0..725) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_09_portafilter_lock.mp4"
          playbackRate={0.88}
          mode="fullbleed"
          kicker="CHAPTER 02 · A 25-YEAR DEPOSIT MACHINE"
          badgeText="ENGINEERED, NOT LUCKY"
          badgeSub="Starbucks didn't stumble into $1.68B of 0% float — it built the funnel step by step since 2001."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/card_cutout.png"
            label="NOV 2001 DEBUT"
            sublabel="~200K cards Week 1!"
            position="top-right"
            stickerSize={204}
            startFrame={8}
            durationFrames={156}
            seed={2621}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <DeskCameraCanvas
          worldWidth={2600}
          worldHeight={1350}
          keyframes={[
            { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
            { frame: 62, fx: 1220, fy: 540, zoom: 1.03 },
            { frame: 132, fx: 1620, fy: 540, zoom: 1.04 },
            { frame: 180, fx: 1640, fy: 540, zoom: 1.05 },
          ]}
        >
          {/* Top Archival Desk Banner */}
          <div
            style={{
              position: "absolute",
              left: 110,
              top: 88,
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <div
              style={{
                backgroundColor: NBE_COLORS.red,
                color: "#FFFFFF",
                fontFamily: NBE_FONTS.mono,
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: 2.0,
                padding: "8px 18px",
              }}
            >
              25-YEAR DEPOSIT MACHINE TIMELINE · 2001 → 2026
            </div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink }}>
              Four Leaps From Plastic Card to $15.13B Annual Cash Funnel
            </div>
          </div>

          {/* Horizontal Connector Rail */}
          <div
            style={{
              position: "absolute",
              left: 220,
              top: 432,
              width: 2120,
              height: 6,
              backgroundColor: NBE_COLORS.red,
            }}
          />

          {/* Four Era Cards spanning x = 110 .. 2470 */}
          {TIMELINE_ERAS.map((era, idx) => {
            const cardLeft = 110 + idx * 600;
            return (
              <div
                key={era.year}
                style={{
                  position: "absolute",
                  left: cardLeft,
                  top: 214,
                  width: 540,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3.5px solid ${era.isRed ? NBE_COLORS.red : NBE_COLORS.ink}`,
                  borderTop: `12px solid ${era.isRed ? NBE_COLORS.red : NBE_COLORS.ink}`,
                  padding: "24px 28px",
                  boxShadow: "0 20px 42px rgba(17,17,17,0.16)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <span
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 16,
                      fontWeight: 800,
                      letterSpacing: 1.6,
                      color: era.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
                    }}
                  >
                    {era.year}
                  </span>
                  <span
                    style={{
                      backgroundColor: era.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
                      color: "#FFFFFF",
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 13,
                      fontWeight: 800,
                      padding: "4px 10px",
                      letterSpacing: 1.2,
                    }}
                  >
                    {era.metric}
                  </span>
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.0, marginBottom: 14 }}>
                  {era.title}
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 500, color: NBE_COLORS.inkSoft, lineHeight: 1.38 }}>
                  {era.body}
                </div>
              </div>
            );
          })}

          {/* Continuous Lower-Half Archival Ledger Bar + Cutouts across entire desk pan */}
          <div
            style={{
              position: "absolute",
              left: 110,
              top: 760,
              width: 2340,
              backgroundColor: NBE_COLORS.ink,
              border: `3px solid ${NBE_COLORS.red}`,
              padding: "24px 36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 36,
              boxShadow: "0 22px 46px rgba(17,17,17,0.28)",
            }}
          >
            <Img
              src={staticFile("media/nbe/card_cutout.png")}
              style={{ width: 148, height: 100, objectFit: "contain", flexShrink: 0 }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.8, color: NBE_SURFACES.ink.accentText }}>
                STARBUCKS CARD 25-YEAR ARCHIVE · DEC 2026 STORY &amp; FY26 10-K
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 46, fontWeight: 700, color: "#FFFFFF", marginTop: 4 }}>
                2001 PLASTIC CARD → 2008 REWARDS → 2011 APP → 2026 RELOAD BONUSES = $15.13B / YR INFLOW
              </div>
            </div>
            <Img
              src={staticFile("media/ep26/green_coffee_cup_cutout.png")}
              style={{ width: 96, height: 132, objectFit: "contain", flexShrink: 0 }}
            />
          </div>
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2622}>
            <SafeKicker label="NOVEMBER 2001 · HABIT ENGINE vs. HOLIDAY ENVELOPE" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="RIVAL HOLIDAY GIFT CARDS"
              leftValue={1}
              leftSuffix="× DECEMBER USE"
              leftSub="Awkward holiday envelopes stuffed in greeting cards — redeemed once and tossed in a drawer"
              unitCount={16}
              unitShape="card"
              rightEyebrow="NOV 2001 STARBUCKS CARD"
              rightStat="200K WK 1"
              rightSub="Reloadable from Day 1 — engineered to keep commuters topping up one running coffee tab!"
              rightCutoutSrc="media/nbe/card_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="SBUX ARCHIVE" text="Starbucks Card 25-Year History (Dec 23, 2026) · Nov 2001 Debut" right={88} bottom={76} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_06_phone_hands.mp4"
          playbackRate={0.88}
          mode="fullbleed"
          kicker="DAY-ONE DESIGN · RELOADABLE HABIT LOOP"
          badgeText="RELOADABLE FROM DAY ONE"
          badgeSub="Making the plastic card reloadable turned a seasonal gift item into a permanent personal balance."
          brightness={1.08}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={640}
            y={230}
            width={640}
            height={360}
            label="HABIT ENGINE · RELOADED EVERY WEEK"
            startFrame={10}
            durationFrames={154}
            seed={2623}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: mobile_lock_in (725..1351) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={2624}>
              <SafeKicker label="2008 REWARDS → JAN 2011 NATIONAL MOBILE PAYMENTS" tone="red" />
              <MarkerFlowDiagram
                title="FROM *PLASTIC CARD* TO *DIGITAL WALLET*"
                subtitle="Starbucks built nationwide smartphone payments years before Apple Pay even reached the market"
                layout="horizontal"
                surface="ink"
                nodes={[
                  { id: "m1", label: "2001 CARD", sub: "Reloadable plastic" },
                  { id: "m2", label: "2008 REWARDS", sub: "Loyalty points" },
                  { id: "m3", label: "JAN 2011 APP", sub: "Pre-Apple Pay", isRed: true },
                  { id: "m4", label: "2026 TIERS", sub: "+10/+25 bonus", isRed: true },
                ]}
                edges={[
                  { from: "m1", to: "m2", label: "Tied Habit" },
                  { from: "m2", to: "m3", label: "Mobile Scan", isRed: true },
                  { from: "m3", to: "m4", label: "Reload Lock", isRed: true },
                ]}
                x={88}
                y={184}
                width={1744}
                height={460}
                startFrame={-24}
                seed={2624}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/card_cutout.png"
                items={[
                  { label: "PLASTIC DEBUT", value: "NOV 2001 (200K WK 1)" },
                  { label: "MOBILE APP LAUNCH", value: "JAN 2011 (PRE-APPLE PAY)", accent: true },
                  { label: "GLOBAL FOOTPRINT", value: "41,607 STORES" },
                ]}
                bottom={76}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_07_woman_phone_daylight.mp4"
          mode="fullbleed"
          kicker="JANUARY 2011 · MASS MOBILE PAYMENTS BEFORE APPLE PAY"
          badgeText="PHONE = DIGITAL WALLET"
          badgeSub="Your smartphone stopped being a punch card — it pulled cash out of checking weeks before you felt thirsty."
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep26/green_coffee_cup_cutout.png"
            label="JAN 2011 APP"
            sublabel="3 yrs before Apple Pay!"
            position="top-right"
            stickerSize={204}
            startFrame={8}
            durationFrames={136}
            seed={2625}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2626}>
            <SafeKicker label="THE FRICTIONLESS PULL · WEEKS BEFORE YOU FEEL THIRSTY" tone="ink" />
            <ThermalReceipt
              header="WALLET VELOCITY LEDGER"
              subHeader="CHECKING ACCOUNT → STARBUCKS TREASURY"
              items={[
                { label: "Preload Auto-Pull", price: "$30–$50", sublabel: "Leaves checking upfront" },
                { label: "Avg Cash Residency", price: "~41.8 DAYS", sublabel: "8.74× annual pool turnover" },
                { label: "Counter Checkout", price: "1 SCAN", sublabel: "Faster than cash or chip" },
                { label: "Interest Paid to You", price: "0.00%", sublabel: "Pure convenience trade" },
              ]}
              footer="SPEED AT THE COUNTER LOCKED IN PREPAID DEPOSITS"
              circleIndex={1}
              circleStartFrame={18}
              x={108}
              y={188}
              width={650}
              printStartFrame={-18}
              framesPerLine={4}
            />
            <div style={{ position: "absolute", left: 836, top: 204, width: 996 }}>
              <HeroMetricCard tag="AVERAGE CASH RESIDENCY" sub="Held nearly 6 weeks before the pour!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>41.8 DAYS</RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep26/green_coffee_cup_cutout.png"
              tag="CONVENIENCE WINS DEPOSITS"
              caption="Scanning an app beat digging for cash or cards — persuading millions to keep a running tab loaded ahead of time."
              right={88}
              bottom={156}
              width={996}
            />
            <SourceBadge tag="SBUX FY26 10-K" text="Annual Inflows ($15.13B) ÷ Ending Float ($1.68B) ≈ 41.8d" right={88} bottom={76} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2627}>
            <SafeKicker label="THE RUNNING TAB · HOW U.S. REGULARS PAY" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 236, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <SplitFlapCounterNBE
                label="U.S. TRANSACTIONS PAID VIA STARBUCKS CARD"
                fromValue="CASH / DEBIT"
                toValue="~42% U.S. TXNS"
                flipFrame={12}
                flipDuration={14}
                tone="ink"
                width={840}
                fontSize={80}
              />
              <HeroMetricCard tag="REWARDS SALES SHARE" sub="Of U.S. company-op store revenue!" accent="light" width={500}>
                <RedPenWrap mode="circle" padY={10} startFrame={16}>~60%</RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/card_cutout.png"
              items={[
                { label: "U.S. REWARDS REVENUE", value: "~60% SHARE" },
                { label: "STARBUCKS CARD TENDER", value: "~42% U.S. TXNS", accent: true },
                { label: "PREPAID INTEREST COST", value: "0.00% TO SBUX", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: stars_reload_nudge (1351..1988) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_08_cafe_phone_red.mp4"
          mode="fullbleed"
          kicker="BEHAVIORAL ECONOMICS · THE DOUBLE-STARS NUDGE"
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="LEGACY EARN-RATE NUDGE"
            unitLabel="PRE-MAR 2026"
            bars={[
              { label: "Bank Credit / Debit Swipe", value: 1, displayValue: "1 Star / $1" },
              { label: "Preloaded SBUX Card", value: 2, displayValue: "2 Stars / $1", isRed: true },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={8}
            durationFrames={138}
          />
          <ContrastPenTag
            text="2× Stars trained millions to preload cash upfront!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={12}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2628}>
              <SafeKicker label="MARCH 10, 2026 RELAUNCH · SPEND TIERS + RELOAD BONUSES" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 196 }}>
                <EditorialBarChart
                  title="2026 REWARDS: *SPEND TIERS* + *RELOAD BONUSES*"
                  subtitle="Even after switching to Green / Gold / Reserve tiers, Starbucks added direct reload bonuses"
                  rows={[
                    { label: "Green Tier Earn Rate (Effective Mar 10, 2026)", value: 1.0, displayValue: "1.0 Star/$1", note: "Entry tier" },
                    { label: "Gold Tier Earn Rate (Effective Mar 10, 2026)", value: 1.2, displayValue: "1.2 Stars/$1", note: "Mid tier" },
                    { label: "Reserve Tier Earn Rate (Effective Mar 10, 2026)", value: 1.7, displayValue: "1.7 Stars/$1", note: "Top tier" },
                    { label: "Digital Reload Bonus ($50+ Top-Up)", value: 2.5, displayValue: "+25 Stars", isRed: true, note: "+10 Stars on $30+" },
                  ]}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={630}
                  startFrame={2}
                  rowStaggerFrames={8}
                  barDurationFrames={15}
                  seed={2628}
                />
              </div>
              <SourceBadge tag="SBUX PRESS" text="Jan 29 / Mar 10, 2026 Rewards Relaunch · Official Terms" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2629}>
            <SafeKicker label="PROTECTING THE FUNNEL · JAN 29 / MAR 10, 2026" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="STARBUCKS PRESS RELEASE · REIMAGINED STARBUCKS REWARDS"
              filingMeta="ANNOUNCED JAN 29, 2026 · EFFECTIVE MARCH 10, 2026"
              excerptLines={[
                {
                  text: "Starbucks redesigned Rewards around Green (1.0), Gold (1.2), and Reserve (1.7) Stars per dollar spend tiers.",
                  highlightPhrase: "Green (1.0), Gold (1.2), and Reserve (1.7)",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "To keep deposits flowing, members receive +10 bonus Stars on $30+ digital reloads and +25 bonus Stars on $50+ digital reloads.",
                  highlightPhrase: "+10 bonus Stars on $30+ digital reloads and +25 bonus Stars on $50+",
                  highlightColor: "red",
                  highlightFrame: 18,
                },
              ]}
              marginNote="Refused to weaken the deposit funnel!"
              x={140}
              y={200}
              width={1460}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep26/green_coffee_cup_cutout.png"
              items={[
                { label: "PRE-2026 RULE", value: "2 STARS/$1 PRELOADED" },
                { label: "$30+ RELOAD BONUS", value: "+10 BONUS STARS", accent: true },
                { label: "$50+ RELOAD BONUS", value: "+25 BONUS STARS", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2630}>
            <SafeKicker label="THE $30 & $50 TOP-UP TRADE · STARS COST PENNIES" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 214, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 36 }}>
              <HeroMetricCard tag="$30+ DIGITAL RELOAD" sub="Nudges bigger cash loads!" accent="light" width={500}>
                +10 STARS
              </HeroMetricCard>
              <HeroMetricCard tag="$50+ DIGITAL RELOAD" sub="Locks half a Benjamin upfront!" accent="red" width={500}>
                <RedPenWrap mode="underline" padY={10} color="#FFFFFF" startFrame={12}>+25 STARS</RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="CASH INTEREST PAID" sub="Digital points beat 4% bond coupons!" accent="ink" width={500}>
                0.00%
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/card_cutout.png"
              tag="CHEAP POINTS FOR REAL CASH"
              caption="Loyalty Stars cost pennies in incremental coffee beans — while pulling $30 and $50 chunks of real cash into Seattle."
              left={88}
              bottom={84}
              width={1140}
            />
            <SourceBadge tag="MAR 10, 2026" text="Starbucks Digital Reload Bonus Program" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: annual_inflow_scale (1988..2759) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_10_financial_towers.mp4"
          mode="fullbleed"
          kicker="COMPOUNDING SCALE · BANK-SIZE ANNUAL FLOWS"
          badgeText="36 MILLION ACTIVE MEMBERS"
          badgeSub="Record 90-day active U.S. Rewards regulars (Q4 FY26 call) driving ~60% of U.S. company-op sales."
          brightness={1.05}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep26/vault_wheel_cutout.png"
            label="$15.13B / YR"
            sublabel="FY26 prepaid inflows!"
            position="top-right"
            stickerSize={204}
            startFrame={8}
            durationFrames={134}
            seed={2631}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2632}>
            <SafeKicker label="Q4 FY26 EARNINGS CALL · RECORD 36M U.S. REGULARS" tone="red" />
            <MarkerDonutChart
              title="REWARDS DRIVES *~60%* OF U.S. STORE SALES"
              subtitle="90-day active U.S. Rewards rose from 35.5M (Q1 FY26) to a record 36M (Q4 FY26 call, Oct 29, 2026)"
              surface="ink"
              slices={[
                { label: "Active U.S. Rewards Members (36M)", value: 60, displayValue: "~60%", isRed: true },
                { label: "Non-Rewards Casual Guests", value: 40, displayValue: "~40%" },
              ]}
              centerLabel="36M"
              centerSub="ACTIVE U.S."
              x={88}
              y={184}
              width={1660}
              height={660}
              startFrame={2}
              seed={2632}
            />
            <SourceBadge tag="Q4 FY26 CALL" text="Oct 29, 2026 · Record 36M 90-Day Active U.S. Rewards" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2633}>
              <SafeKicker label="AUDITED NOTE 11 · OVER $15 BILLION IN ANNUAL LOADS" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 184 }}>
                <StagedMarkerLineChart
                  title="*$15+ BILLION* FLOWING THROUGH CARDS EVERY YEAR"
                  subtitle="Audited annual deferred revenue — card activations, reloads & Stars earned ($B, SBUX FY24–FY26 10-K)"
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={560}
                  maxValue={18.5}
                  series={[
                    {
                      name: "Annual Card & Stars Inflows ($B)",
                      isRed: true,
                      revealStartFrame: -18,
                      revealDurationFrames: 24,
                      points: [
                        { label: "FY2024", value: 15.81, displayValue: "$15.81B" },
                        { label: "FY2025", value: 15.25, displayValue: "$15.25B" },
                        { label: "FY2026", value: 15.13, displayValue: "$15.13B" },
                      ],
                    },
                  ]}
                  calloutText="$15B+ reloaded every single year!"
                  calloutFrame={6}
                  seed={2633}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep26/green_coffee_cup_cutout.png"
                items={[
                  { label: "FY2024 INFLOWS", value: "$15,807.1M" },
                  { label: "FY2025 INFLOWS", value: "$15,245.8M" },
                  { label: "FY2026 INFLOWS (NOTE 11)", value: "$15,130.7M", accent: true },
                ]}
                bottom={76}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2634}>
            <SafeKicker label="FY2026 NOTE 11 ROLLFORWARD · HOW THE POOL STAYS FULL" tone="red" />
            <MarkerWaterfallChart
              title="INSIDE FY2026'S *$15.13B* REVOLVING POOL"
              subtitle="SBUX FY2026 Form 10-K Note 11 stored value & loyalty rollforward ($ billions)"
              surface="ink"
              steps={[
                { label: "FY25 End", delta: 1.75, displayValue: "$1.75B", kind: "start" },
                { label: "Card Loads", delta: 15.13, displayValue: "+$15.13B", kind: "positive" },
                { label: "Redeemed", delta: -15.0, displayValue: "-$15.00B", kind: "negative" },
                { label: "China JV/FX", delta: -0.21, displayValue: "-$0.21B", kind: "negative" },
                { label: "FY26 End", delta: 1.68, displayValue: "$1.68B", kind: "total", isRed: true },
              ]}
              x={88}
              y={184}
              width={1180}
              height={650}
              startFrame={4}
              seed={2634}
            />
            <div style={{ position: "absolute", right: 88, top: 220, width: 510 }}>
              <HeroMetricCard tag="EX-CHINA JV CARVE-OUT" sub="Organic float grew +7.2% YoY (+$126.7M)!" accent="red" width={500}>
                $1.88B
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep26/vault_wheel_cutout.png"
              tag="SELF-REFILLING RESERVOIR"
              caption="Even after carving out $199.7M in China JV balances, organic inflows pushed ex-China float up +7.2%."
              right={88}
              bottom={156}
              width={560}
            />
            <SourceBadge tag="NOTE 11" text="SBUX FY26 10-K · +$15,130.7M Deferred / -$14,995.1M Recognized" right={88} bottom={76} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2635}>
            <SafeKicker label="THE VERDICT ON BIRTHDAY DRINKS" tone="ink" />
            <ForensicStamp
              topLabel="RETAIL'S GREATEST CASH FUNNEL"
              text="$15.13B / YR"
              subLabel="36M ACTIVE MEMBERS · 0.00% INTEREST PAID"
              x={500}
              y={268}
              width={920}
              rotationDeg={-2.8}
              startFrame={8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep26/green_coffee_cup_cutout.png"
              items={[
                { label: "ACTIVE U.S. REWARDS", value: "36 MILLION" },
                { label: "FY26 ANNUAL LOADS", value: "$15.13 BILLION", accent: true },
                { label: "NEXT CHAPTER", value: "THE 0% MATH vs. BANKS", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
