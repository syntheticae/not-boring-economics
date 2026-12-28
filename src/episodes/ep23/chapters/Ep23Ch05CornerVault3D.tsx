import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { CornerLandlordDiorama } from "../../../components/nbe/CornerLandlordDiorama";
import {
  CutoutSpecimenStrip,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep23Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp23Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp23Chapter("ch05");
const B1 = getBeat(CH05, "reit_wall_street_push"); // 0..647 (647f)
const B2 = getBeat(CH05, "corner_landlord_diorama_3d"); // 647..1480 (833f)
const B3 = getBeat(CH05, "great_refranchising"); // 1480..2011 (531f)
const B4 = getBeat(CH05, "revenue_shrank_profit_jumped"); // 2011..2703 (692f)

const S1 = sliceSubShots(B1, 132); // [130, 130, 129, 129, 129]
const DIORAMA_3D_FRAMES = 698; // Single unbroken kinetic Bright Studio 3D hold (23.27s) with 4-stage DioramaEditorialLayer
const DIORAMA_TAIL_BROLL_FRAMES = Math.max(60, B2.durationFrames - DIORAMA_3D_FRAMES); // 135f
const S3 = sliceSubShots(B3, 132); // [107, 106, 106, 106, 106]
const S4 = sliceSubShots(B4, 132); // [116, 116, 115, 115, 115, 115]

/**
 * 10 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](130, broll_15_financial_towers) + S1[2](129, broll_10_lease_signing) + S1[4](129, broll_06_suburban_corner)
 * + B2 tail(135, broll_09_keys_handoff)
 * + S3[0](107, broll_04_patty_grill) + S3[2](106, broll_13_crane_site) + S3[4](106, broll_08_intersection)
 * + S4[1](116, broll_12_cash_payout) + S4[3](115, broll_11_dollar_macro) + S4[5](115, broll_07_highway_aerial)
 * = 1188f (44.0% of 2703f).
 */
export const brollDurationFrames = 1188;

const LANDLORD_VAULT_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  notes: [
    {
      badge: "NOV 10, 2015 VERDICT",
      text: "No REIT spin-off!\nRisk > tax break.",
      x: 72,
      y: 280,
      arrowStartX: 356,
      arrowStartY: 344,
      targetX: 670,
      targetY: 500,
      curveOffset: -28,
      startFrame: 22,
      endFrame: 196,
      fontSize: 38,
      rotationDeg: -2.0,
      maxWidth: 285,
      seed: 521,
    },
    {
      badge: "IRON BRAND DISCIPLINE",
      text: "Break brand standards?\nYou violate the lease!",
      x: 72,
      y: 470,
      arrowStartX: 374,
      arrowStartY: 526,
      targetX: 890,
      targetY: 525,
      curveOffset: 34,
      startFrame: 186,
      endFrame: 372,
      fontSize: 38,
      rotationDeg: -1.6,
      maxWidth: 295,
      seed: 522,
    },
    {
      badge: "20-YEAR LEASE LOCK",
      text: "Court battles take yrs;\nlandlord holds the key!",
      x: 72,
      y: 256,
      arrowStartX: 388,
      arrowStartY: 304,
      targetX: 1145,
      targetY: 430,
      curveOffset: -125,
      startFrame: 362,
      endFrame: 538,
      fontSize: 38,
      rotationDeg: -1.8,
      maxWidth: 308,
      seed: 523,
    },
    {
      badge: "CORNER CONTROL KEPT",
      text: "Term ends? Chicago\nstill owns the corner!",
      x: 72,
      y: 480,
      arrowStartX: 378,
      arrowStartY: 535,
      targetX: 1020,
      targetY: 550,
      curveOffset: 42,
      startFrame: 528,
      endFrame: 690,
      fontSize: 38,
      rotationDeg: -1.5,
      maxWidth: 300,
      seed: 524,
    },
  ],
  markers: [
    {
      kind: "circle",
      x: 825,
      y: 375,
      width: 240,
      height: 195,
      startFrame: 140,
      endFrame: 365,
      strokeWidth: 5.5,
      seed: 525,
    },
  ],
  stickers: [
    {
      src: "media/nbe/property_deed_cutout.png",
      label: "NO REIT SPLIT",
      sublabel: "Form 8-K · Nov 2015",
      position: "top-right",
      startFrame: 110,
      durationFrames: 210,
      stickerSize: 164,
      accent: "red",
      seed: 526,
    },
  ],
  miniChart: {
    title: "WHY KEEP THE LEASE",
    unitLabel: "MCD CONTROL LEVERS",
    bars: [
      { label: "Lease Enforcement", value: 96, displayValue: "INSTANT", isRed: true },
      { label: "20-Yr Renewal Power", value: 88, displayValue: "HQ KEYS" },
      { label: "Franchise Court Suit", value: 26, displayValue: "YEARS" },
    ],
    position: "mid-right",
    tone: "ink",
    startFrame: 120,
    durationFrames: 568,
    width: 404,
  },
  stamp: {
    topLabel: "INVESTOR DAY · NOV 2015",
    text: "SPIN-OFF REJECTED",
    subLabel: "LEASE = BRAND CONTROL",
    x: 1448,
    y: 64,
    width: 396,
    rotationDeg: -3.2,
    startFrame: 485,
  },
};

export const Ep23Ch05CornerVault3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 22, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 110, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 120, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 485, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        bgmMode="master"
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH05.beats)}
        silenceDips={[{ startFrame: B2.startFrame - 16, endFrame: B2.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: reit_wall_street_push (0..647) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_15_financial_towers.mp4"
          mode="fullbleed"
          kicker="CHAPTER 05 · THE 2015 WALL STREET REIT FIGHT"
          badgeText="SPIN OFF THE LAND?"
          badgeSub="Activist investors demanded McDonald's split its real estate into a tax-advantaged REIT."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gavel_cutout.png"
            label="2015 REIT PUSH"
            sublabel="Wall Street breakup call"
            position="top-right"
            startFrame={10}
            durationFrames={108}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={512}>
            <SafeKicker label="OFFICIAL SEC DISCLOSURE · NOVEMBER 10, 2015 FORM 8-K" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="MCDONALD'S CORPORATION · FORM 8-K INVESTOR MEETING"
              filingMeta="SEC EDGAR · FILED NOVEMBER 10, 2015 · REIT REVIEW DECISION"
              excerptLines={[
                {
                  text: "After a comprehensive review with advisors, McDonald's announced it will NOT pursue a REIT spin-off.",
                  highlightPhrase: "NOT pursue a REIT spin-off",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Management cited significant financial and operational risks to the franchise business model.",
                  highlightPhrase: "financial and operational risks",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
                {
                  text: "Instead, Chicago committed to aggressive refranchising — selling 4,000+ company kitchens while keeping the dirt.",
                },
              ]}
              marginNote="Tax savings weren't worth losing lease control!"
              x={150}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="FORM 8-K" text="McDonald's Investor Meeting Release (Nov 10, 2015)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_10_lease_signing.mp4"
          mode="fullbleed"
          kicker="ACTIVIST PITCH · LOWER TAXES, HIGHER MULTIPLE?"
          badgeText="HEDGE FUND BREAKUP"
          badgeSub="Activists argued splitting the real estate trust from the burger brand would unlock instant stock upside."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={514}>
            <SafeKicker label="THE 2015 BOARDROOM CHOICE · TAX TRICK vs MOAT" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="ACTIVIST BREAKUP PITCH (REIT)"
              leftValue={2015}
              leftSub="One-time tax break — but permanently separates brand standards from the site landlord"
              unitCount={10}
              unitShape="card"
              rightEyebrow="MCDONALD'S BOARD VERDICT"
              rightStat="NO SPLIT"
              rightSub="Keep the real estate welded directly to the franchise contract for iron operational discipline"
              rightCutoutSrc="media/nbe/house_key_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="NOV 10, 2015" text="Why Chicago refused to surrender the landlord keys" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_06_suburban_corner.mp4"
          mode="fullbleed"
          kicker="STEP ONTO THE CORNER LOT · SEE WHY THEY SAID NO"
          badgeText="THE GAVEL FALLS"
          badgeSub="Step inside the 3D corner lot to see how holding the lease enforces global brand discipline."
          brightness={1.06}
        />
      </Sequence>

      {/* ==================== BEAT 2: corner_landlord_diorama_3d (647..1480) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={DIORAMA_3D_FRAMES}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <CornerLandlordDiorama
            width={1920}
            height={1080}
            mode="lease_enforcer"
            title="THE CORNER LANDLORD VAULT"
            subtitle="Why Chicago Refused the 2015 REIT Breakup — Holding the Lease Enforces Brand Discipline"
            startFrame={0}
            sweepDurationFrames={DIORAMA_3D_FRAMES}
            zoomScale={1.10}
            showCallouts={false}
            showLedgerGrid
            editorialLayer={LANDLORD_VAULT_EDITORIAL}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + DIORAMA_3D_FRAMES} durationInFrames={DIORAMA_TAIL_BROLL_FRAMES}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_09_keys_handoff.mp4"
          mode="fullbleed"
          kicker="WHEN A 20-YEAR LEASE EXPIRES · WHO HOLDS THE CORNER?"
          badgeText="CHICAGO HOLDS THE KEYS"
          badgeSub="Instead of splitting the dirt, McDonald's engineered a far sharper financial pivot."
          brightness={1.06}
        />
      </Sequence>

      {/* ==================== BEAT 3: great_refranchising (1480..2011) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep23/broll/broll_04_patty_grill.mp4"
            mode="fullbleed"
            kicker="THE GREAT REFRANCHISING · 2015 TO 2025"
            badgeText="SOLD 4,400+ KITCHENS"
            badgeSub="In 2015, McDonald's still ran 6,444 kitchens itself — then sold off over 4,000 while keeping the land!"
            brightness={1.08}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/burger_cutout.png"
              label="KITCHENS SOLD"
              sublabel="Land KEPT underneath!"
              position="top-right"
              startFrame={8}
              durationFrames={90}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={532}>
            <SafeKicker label="THE 10-YEAR PIVOT · SHED KITCHENS, KEEP THE DIRT" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 204, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                Sell the Grills. Keep the Real Estate.
              </div>
              <div style={{ marginTop: 32 }}>
                <SplitFlapCounterNBE
                  label="COMPANY-OWNED RESTAURANTS (FY2015 → FY2025)"
                  fromValue="6,444 STORES"
                  toValue="2,039 STORES"
                  flipFrame={12}
                  flipDuration={14}
                  tone="ink"
                  width={780}
                  fontSize={64}
                />
              </div>
            </div>
            {/* Right-half high-contrast forensic before-vs-after ledger card balancing crimson canvas */}
            <div
              style={{
                position: "absolute",
                right: 88,
                top: 204,
                width: 660,
                backgroundColor: "#FDFDFB",
                border: `4px solid ${NBE_COLORS.ink}`,
                borderTop: `12px solid ${NBE_COLORS.ink}`,
                padding: "28px 32px",
                boxShadow: "0 24px 48px rgba(17,17,17,0.34)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingBottom: 12, marginBottom: 20 }}>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                  DECADE REFRANCHISING LEDGER
                </span>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 700, color: NBE_COLORS.muted }}>
                  FY15 → FY25
                </span>
              </div>
              {[
                { label: "FY2015 Company Kitchens", val: "6,444 (17.5%)", pct: 86, isRed: false },
                { label: "FY2025 Company Kitchens", val: "2,039 (4.5%)", pct: 27, isRed: true },
              ].map((bar) => (
                <div key={bar.label} style={{ marginBottom: 18 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 800, color: bar.isRed ? NBE_COLORS.red : NBE_COLORS.ink, marginBottom: 8 }}>
                    <span>{bar.label}</span>
                    <span>{bar.val}</span>
                  </div>
                  <div style={{ width: "100%", height: 26, backgroundColor: "#ECECE6", border: `2px solid ${NBE_COLORS.ink}` }}>
                    <div style={{ width: `${bar.pct}%`, height: "100%", backgroundColor: bar.isRed ? NBE_COLORS.red : NBE_COLORS.ink }} />
                  </div>
                </div>
              ))}
              <div style={{ marginTop: 22, backgroundColor: NBE_COLORS.ink, padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, letterSpacing: 1.6, color: "rgba(255,255,255,0.72)" }}>
                    ANNUAL RENT COLLECTED
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: "#FFFFFF", marginTop: 4 }}>
                    $5.86B (2015) → $10.44B (2025)
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 1 }}>
                  +78%
                </div>
              </div>
            </div>
            <ForensicStamp
              topLabel="REAL ESTATE RETAINED"
              text="LAND KEPT!"
              subLabel="4,405 KITCHENS SOLD · DIRT LOCKED"
              x={1184}
              y={668}
              width={560}
              rotationDeg={-3.2}
              startFrame={8}
            />
            <CutoutSpecimenStrip
              src="media/nbe/house_key_cutout.png"
              tag="4,405 KITCHENS OFFLOADED"
              caption="Franchisees bought the restaurant operations while Chicago locked in 20-year corner leases."
              left={88}
              bottom={124}
              width={780}
            />
            <SourceBadge tag="10-K ARCHIVE" text="FY2015 10-K (6,444) → FY2025 10-K (2,039)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_13_crane_site.mp4"
          mode="fullbleed"
          kicker="HOLDING TIGHTLY ONTO THE UNDERLYING DIRT"
          badgeText="28.1% → 46.1% MARGIN"
          badgeSub="Every kitchen sold to an operator converted low-margin burger revenue into high-margin rent."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={534}>
            <SafeKicker label="THE DECADE SHIFT · FRANCHISED MIX 2015 → 2025" tone="red" />
            <MarkerSplitBar
              title="COMPANY KITCHENS CUT FROM *17.5%* DOWN TO *4.5%*"
              subtitle="FY2025 global store ownership mix after a decade of refranchising (FY2015 vs FY2025 10-K)"
              segments={[
                { label: "Franchised Restaurants (95.5% in 2025, up from 82.5%)", value: 95.5, displayValue: "95.5%", isRed: true },
                { label: "Company-Owned (4.5%)", value: 4.5, displayValue: "4.5%" },
              ]}
              x={88}
              y={196}
              width={1744}
              height={330}
              startFrame={2}
            />
            <ForensicStamp
              topLabel="DECADE TRANSFORMATION"
              text="-4,405 KITCHENS"
              subLabel="+$4.58B ANNUAL RENT GAINED"
              x={88}
              y={668}
              width={600}
              rotationDeg={-2.5}
              startFrame={10}
            />
            <SourceBadge tag="AUDITED ARC" text="Rent jumped from $5.86B (2015) to $10.44B (2025)" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_08_intersection.mp4"
          mode="fullbleed"
          kicker="WATCH THE UPSIDE-DOWN ACCOUNTING THAT FOLLOWED"
          badgeText="REVENUE DROPPED -$4.4B!"
          badgeSub="Headline readers thought McDonald's was shrinking — while operating profit was exploding!"
          brightness={1.08}
        />
      </Sequence>

      {/* ==================== BEAT 4: revenue_shrank_profit_jumped (2011..2703) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={541}>
              <SafeKicker label="THE UPSIDE-DOWN ACCOUNTING PARADOX · AUDITED 10-KS" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 186 }}>
                <StagedMarkerLineChart
                  title="REVENUE *DROPPED*, OPERATING MARGIN *EXPLODED*"
                  subtitle="MCD audited GAAP Operating Margin % vs Reported Revenue ($B) across refranchising (FY15–FY25)"
                  maxValue={52}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={720}
                  calloutText="REV -$4.4B → MARGIN 28%→46%!"
                  calloutFrame={38}
                  series={[
                    {
                      name: "GAAP Operating Margin (%)",
                      isRed: true,
                      revealStartFrame: 4,
                      revealDurationFrames: 34,
                      points: [
                        { label: "2015", value: 28.1, displayValue: "28.1%" },
                        { label: "2018", value: 42.0, displayValue: "42.0%" },
                        { label: "2021", value: 44.6, displayValue: "44.6%" },
                        { label: "2025", value: 46.1, displayValue: "46.1%" },
                      ],
                    },
                    {
                      name: "Reported Revenue ($B)",
                      revealStartFrame: 16,
                      revealDurationFrames: 34,
                      points: [
                        { label: "2015", value: 25.4, displayValue: "$25.4B" },
                        { label: "2018", value: 21.0, displayValue: "$21.0B" },
                        { label: "2021", value: 23.2, displayValue: "$23.2B" },
                        { label: "2025", value: 26.9, displayValue: "$26.9B" },
                      ],
                    },
                  ]}
                />
              </div>
              <SourceBadge tag="10-K ARC" text="MCD FY2015, FY2018, FY2021 & FY2025 Audited Filings" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_12_cash_payout.mp4"
          mode="fullbleed"
          kicker="TRADING BURGER DOLLARS FOR RENT CHECKS"
          badgeText="OP PROFIT SURGED +73%"
          badgeSub="Operating profit climbed from $7.15B (2015) to $8.82B (2018) to $12.39B (2025)!"
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="MCD OPERATING PROFIT"
            unitLabel="AUDITED 10-K (USD BILLIONS)"
            bars={[
              { label: "FY2015 (6,444 HQ)", value: 7.15, displayValue: "$7.15B (28.1%)" },
              { label: "FY2018 (2,770 HQ)", value: 8.82, displayValue: "$8.82B (42.0%)" },
              { label: "FY2025 (2,039 HQ)", value: 12.39, displayValue: "$12.39B (46.1%)", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={8}
            durationFrames={98}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={543}>
            <SafeKicker label="THE 10-YEAR REFRANCHISING LEDGER · 2015 → 2018 → 2025" tone="red" />
            <PnLStatement
              filingTag="SEC EDGAR · MULTI-YEAR MCD 10-K AUDIT"
              title="SMALLER REVENUE, MASSIVELY RICHER PROFIT"
              period="FY2015 vs FY2018 vs FY2025"
              valueColLabel="OP INCOME"
              pctColLabel="OP MARGIN"
              rows={[
                { label: "FY2015 ($25.41B rev · $5.86B rent · 6,444 HQ)", value: "$7,146M", pct: "28.1%" },
                { label: "FY2018 ($21.03B rev · $7.15B rent · 2,770 HQ)", value: "$8,823M", pct: "42.0%" },
                { label: "FY2021 ($23.22B rev · $8.44B rent · 2,102 HQ)", value: "$10,356M", pct: "44.6%" },
                { label: "FY2025 ($26.89B rev · $10.44B rent · 2,039 HQ)", value: "$12,393M", pct: "46.1%", isTotal: true, highlightRed: true },
              ]}
              circleRowIndex={3}
              circleStartFrame={12}
              startFrame={-8}
              x={160}
              y={192}
              width={1580}
            />
            <SourceBadge tag="MULTI-YEAR" text="Audited FY15–FY25 Form 10-K Filings" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_11_dollar_macro.mp4"
          mode="fullbleed"
          kicker="WHY HEADLINE REVENUE FOOLED CASUAL READERS"
          badgeText="LOWER REV · HIGHER PROFIT"
          badgeSub="Dropping $1 of 15%-margin food for $0.16 of 84%-margin rent makes the business far more profitable."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={545}>
            <SafeKicker label="THE MARGIN BREAKOUT · 28% → 42% → 46%" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                From 28% Straight Past 46% Operating Margin.
              </div>
              <div style={{ marginTop: 34 }}>
                <SplitFlapCounterNBE
                  label="GAAP OPERATING MARGIN TRANSFORMATION"
                  fromValue="28.1% (2015)"
                  toValue="46.1% (2025)"
                  flipFrame={12}
                  flipDuration={14}
                  tone="ink"
                  width={760}
                  fontSize={64}
                />
              </div>
            </div>
            <ForensicStamp
              topLabel="WAIT — CHECK THE FLIP SIDE"
              text="+18 PTS MARGIN"
              subLabel="BUT CONCRETE HAS A CATCH..."
              x={1245}
              y={346}
              width={560}
              rotationDeg={-3.5}
              startFrame={10}
            />
            <SourceBadge tag="CHAPTER 06 NEXT" text="The Catch Behind the Concrete Moat" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[5].startFrame} durationInFrames={S4[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_07_highway_aerial.mp4"
          mode="fullbleed"
          kicker="NO MOAT IS FREE · CHAPTER 06 AUDIT"
          badgeText="CHECK THE CATCH"
          badgeSub="Next: rival models, $40B in debt, COVID rent shocks, and friction with local operators."
          brightness={1.06}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
