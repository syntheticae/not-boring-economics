import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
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
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { WaitlistAllocationLedger } from "../../../components/nbe/WaitlistAllocationLedger";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp38Chapter,
} from "./chapterHelpers";

const CH04 = getEp38Chapter("ch04");
const B1 = getBeat(CH04, "b01_cash_barrier_opener"); // 0..596 (596f)
const B2 = getBeat(CH04, "b02_repeat_owner_ladder"); // 596..1114 (518f)
const B3 = getBeat(CH04, "b03_waitlist_incentive_loop"); // 1114..1849 (735f)
const B4 = getBeat(CH04, "b04_purosangue_cap_rule"); // 1849..2572 (723f)

const makeSlices = (total: number, parts: readonly number[]) => {
  const out: Array<{ startFrame: number; durationFrames: number }> = [];
  let cursor = 0;
  parts.forEach((d, idx) => {
    const dur = idx === parts.length - 1 ? total - cursor : d;
    out.push({ startFrame: cursor, durationFrames: dur });
    cursor += dur;
  });
  return out;
};

const S1 = makeSlices(B1.durationFrames, [245, 180, 171]); // sum = 596f
const S2 = makeSlices(B2.durationFrames, [200, 160, 158]); // sum = 518f
const S3 = makeSlices(B3.durationFrames, [245, 180, 160, 150]); // sum = 735f
const S4 = makeSlices(B4.durationFrames, [245, 170, 156, 152]); // sum = 723f

/**
 * Strictly disjoint B-roll clips for Ch04 (1 mount each, 3 clips):
 * S1[0](245, broll_02_showroom_coupe) + S3[0](245, broll_01_sports_cars_lineup)
 * + S4[0](245, broll_03_coastal_coupe) = 735f (28.58% of 2572f).
 */
export const brollDurationFrames = 735;

/** Two-phase right-side panel for Collector Loyalty Behavior split shot (S3[0], 245f). */
const LoyaltyIncentiveSplitPanel: React.FC = () => {
  const frame = useCurrentFrame();
  const phaseTwo = frame >= 118;

  return (
    <div
      style={{
        position: "absolute",
        left: 52,
        right: 52,
        top: 112,
        bottom: 98,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          backgroundColor: NBE_COLORS.ink,
          color: "#FFFFFF",
          borderLeft: `8px solid ${NBE_COLORS.red}`,
          padding: "16px 22px",
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
          BUYER INCENTIVE MECHANICS · HOW THE LADDER REWIRES BEHAVIOR
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
          {phaseTwo ? "FILING REALITY VS. BLACKLIST LORE" : "EVERY ORDER IS A LOYALTY TEST"}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: `3px solid ${NBE_COLORS.ink}`,
            padding: "18px 24px",
            boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
            {phaseTwo ? "STEP 1 · EARNING THE FLAGSHIP INVITE" : "HOW COLLECTORS CLIMB THE QUEUE"}
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
            {phaseTwo ? "BUY RANGE CARS + BESPOKE OPTIONS" : "RANGE MODEL → OPTIONS → HOLD"}
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
            Buyers aiming for rare Icona or F80 slots order standard range cars, add high-margin options, and hold in good standing.
          </div>
        </div>

        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: `3px solid ${NBE_COLORS.red}`,
            borderTop: `8px solid ${NBE_COLORS.red}`,
            padding: "18px 24px",
            boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
            {phaseTwo ? "WHAT SEC FORM 20-F ACTUALLY SAYS" : "WHY RUMORS MISS THE REAL ENGINE"}
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
            {phaseTwo ? "PROTECT COLLECTIBLE RESALE VALUES" : "PRACTICAL RISK MANAGEMENT"}
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
            {phaseTwo
              ? "Risk disclosures warn oversupply or quirky specs erode resale — backed by Classiche & 24-mo CPO."
              : "Trade-press gossip loves secret celebrity blacklists; Maranello's SEC filings focus on secondary prices."}
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          backgroundColor: NBE_COLORS.receipt,
          border: `2.5px solid ${NBE_COLORS.ink}`,
          padding: "14px 20px",
        }}
      >
        <Img
          src={staticFile("media/nbe/cpo_wax_seal_cutout.png")}
          style={{ width: 92, height: 70, objectFit: "contain", flexShrink: 0 }}
        />
        <div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
            FERRARI CLASSICHE · 24-MO CPO · 7-YR SERVICE
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
            Defending secondary values makes buyers glad to pay full sticker.
          </div>
        </div>
      </div>
    </div>
  );
};

export const Ep38Ch04: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 16, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B2.startFrame - 12, endFrame: B2.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_cash_barrier_opener (0..596) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep38/broll/broll_02_showroom_coupe.mp4"
          playbackRate={0.65}
          startFrom={0}
          mode="fullbleed"
          kicker="SHOWROOM ACCESS · CASH ALONE BUYS THE BACK OF THE QUEUE"
          badgeText="2028 ORDER BOOK"
          badgeSub="Walk in with a clean bank wire — build slots are already spoken for years in advance."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/car_key_fob_cutout.png"
            label="CASH ALONE ISN'T ENOUGH"
            sublabel="Back of the queue!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={136}
            seed={3841}
          />
          <BrollFloatingStatChartNBE
            title="LOCKED FACTORY VISIBILITY"
            unitLabel="NOV 2026 6-K"
            bars={[
              { label: "2026 Build Slots", value: 100, displayValue: "SOLD OUT" },
              { label: "2027 Build Slots", value: 100, displayValue: "SOLD OUT" },
              { label: "2028 Order Book", value: 92, displayValue: "2+ YRS DEEP", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={120}
            durationFrames={135}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3842}>
              <SafeKicker label="ZERO DEALER DISCOUNTS · WHEN BUYERS OUTNUMBER BUILD SLOTS EVERY SEASON" tone="red" />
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
                <HeroMetricCard tag="ORDER BOOK" sub="Deep visibility (Nov 2026)!" accent="light" width={510} startFrame={-12}>
                  2028
                </HeroMetricCard>
                <HeroMetricCard tag="LOCKED DEMAND" sub="Factory backlog ahead!" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                    2+ YRS
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="DEALER DISCOUNTS" sub="Sorted by loyalty instead!" accent="red" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={14}>
                    0%
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/queue_dispenser_cutout.png"
                tag="MULTI-YEAR FACTORY BACKLOG"
                caption="Audited Nov 2026 Form 6-K confirms Ferrari's order book stretches deep into 2028 across core and bespoke models."
                left={88}
                bottom={248}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/car_key_fob_cutout.png"
                tag="LOYALTY REPLACES REBATES"
                caption="When demand perpetually outruns build slots, dealers never mark down sticker prices — they rank clients by history."
                right={88}
                bottom={248}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep38/red_supercar_cutout.png"
                items={[
                  { label: "ORDER HORIZON", value: "DEEP INTO 2028", accent: true },
                  { label: "STICKER POLICY", value: "0% DEALER REBATES" },
                  { label: "ACCESS RULE", value: "SORT CLIENTS BY LOYALTY", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3843}>
            <SafeKicker label="THE SORTING MECHANISM · WHY MONEY ALONE DOESN'T SKIP THE LINE" tone="ink" />
            <MarkerFlowDiagram
              title="HOW *2+ YR DEMAND* TURNS DEALERS INTO *LOYALTY GATEKEEPERS*"
              subtitle="Instead of begging buyers onto crowded lots with cash rebates, Maranello screens who gets a build slot"
              layout="horizontal"
              surface="cream"
              x={88}
              y={176}
              width={1744}
              height={560}
              startFrame={-12}
              seed={3843}
              nodes={[
                { id: "wire", label: "CLEAN BANK WIRE", sub: "Walk-in buyer cash" },
                { id: "slots", label: "13,640 SLOTS", sub: "Order book to 2028" },
                { id: "filter", label: "LOYALTY FILTER", sub: "84% existing owners", isRed: true },
              ]}
              edges={[
                { from: "wire", to: "slots", label: "Outnumbered by Queue" },
                { from: "slots", to: "filter", label: "Zero Sticker Rebates", isRed: true },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/priority_voucher_cutout.png"
              items={[
                { label: "ACTIVE CLIENTS", value: "90,000 (+20% VS. 2022)" },
                { label: "ANNUAL CAP", value: "13,640 NEW BUILDS" },
                { label: "NEXT · 20-F AUDIT", value: "84% REPEAT OWNERS", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_repeat_owner_ladder (596..1114) — REUSED PROMOTED VAULT BOARD ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3844}>
              <SafeKicker label="PROMOTED VAULT EXHIBIT · FERRARI COLLECTOR ALLOCATION LADDER" tone="red" />
              <SourceBadge
                tag="FERRARI FORM 20-F"
                text="Existing Owners: 74% (FY23) → 81% (FY24) → 84% (FY25)"
                right={88}
                top={112}
              />
              <div style={{ position: "absolute", left: 88, top: 186 }}>
                <WaitlistAllocationLedger
                  sourceTag="FERRARI N.V. FY23–FY25 FORM 20-F"
                  modelBadge="ALLOCATION LADDER"
                  headline="84% of New Ferraris Go Straight to Existing Owners"
                  leftStageTitle="STAGE 1 · WALK-IN CASH BARRIER"
                  rightStageTitle="STAGE 2 · COLLECTOR ALLOCATION TIERS"
                  barrierBadge="ORDER BOOK LOCKED DEEP INTO 2028"
                  barrierCaption="With 90,000 active clients chasing ~13,640 annual slots, Maranello allocates scarce builds to proven collectors."
                  conduitTop="LOYALTY"
                  conduitBottom="FILTER"
                  cutoutSrc="media/ep38/red_supercar_cutout.png"
                  barrierRows={[
                    { label: "WALK-IN CASH BUYER", value: "BACK OF QUEUE", status: "WAITLISTED", isRed: true },
                    { label: "EXISTING OWNERS (23→25)", value: "74% → 81% → 84%", status: "FORM 20-F" },
                    { label: "MULTI-FERRARI GARAGES", value: "56% OF CARS", status: "COLLECTORS" },
                  ]}
                  tiers={[
                    {
                      tier: "01",
                      buyerAction: "RANGE MODEL ENTRY",
                      dealerMargin: "ESTABLISHES OWNER HISTORY & GOOD STANDING",
                      outcome: "STEP 01",
                    },
                    {
                      tier: "02",
                      buyerAction: "BESPOKE OPTIONS & TAILOR MADE",
                      dealerMargin: "~20% HIGH-MARGIN PERSONALIZATION LIFT",
                      outcome: "VIP SIGNAL",
                    },
                    {
                      tier: "03",
                      buyerAction: "SPECIAL SERIES ALLOCATION",
                      dealerMargin: "~10% LIFECYCLE VOLUME CAP · REPEAT PRIORITY",
                      outcome: "COLLECTOR",
                    },
                    {
                      tier: "04",
                      buyerAction: "F80 799-UNIT FLAGSHIP INVITE",
                      dealerMargin: "ICONA & SUPERCAR <5% SUMMIT TIER",
                      outcome: "INVITED",
                      isAllocated: true,
                    },
                  ]}
                  outcomeLabel="MULTI-FERRARI COLLECTORS CLAIM OVER HALF OF DELIVERIES"
                  outcomeSub="Audited 20-F filings show repeat-owner share climbing every year from 74% to ~84%"
                  outcomeHero="84% REPEAT"
                  stampLabel="84% REPEAT OWNERS"
                  footerLeft="SOURCES: FERRARI N.V. FY23–FY25 FORM 20-F · CMD 2030 FORM 6-K"
                  footerRight="56% MULTI-FERRARI COLLECTORS · 90K ACTIVE CLIENTS"
                  startFrame={-24}
                  stampFrame={14}
                  width={1744}
                />
              </div>
              <ContrastPenTag
                text="56% went to multi-Ferrari collectors!"
                left={88}
                bottom={72}
                fontSize={34}
                rotateDeg={-0.7}
                startFrame={34}
                tone="ink"
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3845}>
            <SafeKicker label="AUDITED IN BLACK AND WHITE · FORM 20-F REPEAT BUYER CLIMB" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <EditorialBarChart
                title="REPEAT OWNERS CLIMBED *74%* → *84%* OF SALES"
                subtitle="Share of new Ferrari deliveries allocated to existing owners & multi-Ferrari collectors (FY23–FY25 Form 20-F)"
                rows={[
                  { label: "FY2023 Existing Owners", value: 74, displayValue: "74%", note: "40% multi-Ferrari collectors" },
                  { label: "FY2024 Existing Owners", value: 81, displayValue: "81%", note: "48% multi-Ferrari collectors" },
                  { label: "FY2025 Existing Owners", value: 84, displayValue: "~84%", isRed: true, note: "More than 4 in 5 new Ferraris" },
                  { label: "FY2025 Multi-Ferrari Garages", value: 56, displayValue: "~56%", isRed: true, note: "Over half to repeat multi-car collectors" },
                ]}
                maxValue={96}
                surface="ink"
                framed={false}
                width={1744}
                height={580}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3845}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/car_key_fob_cutout.png"
              items={[
                { label: "EXISTING OWNERS", value: "74% → 81% → 84%", accent: true },
                { label: "MULTI-CAR COLLECTORS", value: "40% → 48% → 56%", accent: true },
                { label: "NEW CLIENTS (3-YR)", value: "32.3K ADDED CAREFULLY" },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3846}>
            <SafeKicker label="THE MARANELLO PYRAMID · 400M+ FANS FUNNELING INTO 13,640 SLOTS" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep38/red_supercar_cutout.png"
              backgroundWord="84%"
              backgroundWordColor={NBE_COLORS.red}
              x={88}
              y={168}
              width={1744}
              height={630}
              cutoutWidth={560}
              rotationDeg={-2}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/priority_voucher_cutout.png"
              items={[
                { label: "GLOBAL TIFOSI", value: ">400M FANS" },
                { label: "FERRARISTI BASE", value: "180K OWNERS" },
                { label: "ACTIVE CLIENTS", value: "90K CHASING 13.6K CARS", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_waitlist_incentive_loop (1114..1849) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep38/broll/broll_01_sports_cars_lineup.mp4"
          playbackRate={0.65}
          startFrom={0}
          mode="split"
          side="left"
          kicker="THE BUYER INCENTIVE LOOP · LOYALTY TESTS & COLLECTIBLE RESALE"
          markerNote="Every order earns your next invite!"
          brightness={1.06}
        >
          <LoyaltyIncentiveSplitPanel />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3847}>
              <SafeKicker label="SEC FORM 20-F RISK FACTORS · PRACTICAL RESALE PROTECTION OVER GOSSIP" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="FERRARI N.V. FY25 FORM 20-F · ITEM 3.D RISK FACTORS (RESALE & EXCLUSIVITY)"
                filingMeta="FILED FEB 19, 2026 · CONTRASTING AUDITED RISK DISCLOSURES VS. TRADE-PRESS BLACKLIST LORE"
                excerptLines={[
                  {
                    text: "Internet rumors obsess over secret celebrity blacklists, yet Ferrari's audited SEC filings are far more practical: oversupply or quirky specs can erode collectible resale values.",
                    highlightPhrase: "oversupply or quirky specs can erode collectible resale values",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "To defend long-term value across garages, Maranello backs vehicles with Ferrari Classiche certification, Ferrari Approved 24-month CPO warranty, and 7-year maintenance.",
                    highlightPhrase: "Ferrari Classiche certification, Ferrari Approved 24-month CPO warranty",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Resale discipline — not celebrity gossip!"
                x={140}
                y={170}
                width={1640}
                startFrame={-12}
              />
              <CutoutSpecimenStrip
                src="media/nbe/cpo_wax_seal_cutout.png"
                tag="FERRARI APPROVED & CLASSICHE"
                caption="Factory certification plus 24-month CPO coverage and 7-year maintenance defend collectible resale prices."
                left={88}
                bottom={232}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/car_key_fob_cutout.png"
                tag="SPEC & SUPPLY GUARDRAILS"
                caption="Audited 20-F disclosures emphasize supply restraint and tasteful customization over internet blacklist myths."
                right={88}
                bottom={232}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/office_stamp_cutout.png"
                items={[
                  { label: "FILING REALITY", value: "PROTECT RESALE VALUES", accent: true },
                  { label: "INTERNET LORE", value: "BLACKLISTS NOT IN 20-F" },
                  { label: "FACTORY BACKING", value: "CLASSICHE + 24-MO CPO" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3848}>
            <SafeKicker label="FORENSIC SEPARATION · TRADE-PRESS RUMORS VS. AUDITED SEC REALITY" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "3px solid rgba(250,250,247,0.34)",
                  borderTop: "10px solid rgba(250,250,247,0.7)",
                  padding: "28px 32px",
                  minHeight: 370,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.6 }}>
                    INTERNET LORE · UNVERIFIED GOSSIP
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    &ldquo;SECRET BLACKLISTS&rdquo;
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.84)", marginTop: 14, lineHeight: 1.32 }}>
                    Viral videos fixate on celebrity feuds and dealer buyback clauses — none of which appear inside Ferrari&apos;s audited Form 20-F.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(250,250,247,0.2)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, color: "rgba(250,250,247,0.7)" }}>
                  STATUS: TRADE-PRESS ANECDOTE · NOT SEC FILING
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 32px",
                  minHeight: 370,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                    AUDITED SEC FORM 20-F · ECONOMIC REALITY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    RESALE PROTECTION
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.92)", marginTop: 14, lineHeight: 1.32 }}>
                    Hard production caps, 84% repeat-owner allocation, and official certification programs keep secondary market values firm.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, color: NBE_SURFACES.ink.accentText }}>
                  STATUS: AUDITED FORM 20-F RISK &amp; STRATEGY
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cpo_wax_seal_cutout.png"
              tag="CERTIFIED HERITAGE VALUE"
              caption="Ferrari Classiche & Approved CPO keep older models trading as guarded assets instead of depreciating metal."
              left={88}
              bottom={236}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/car_key_fob_cutout.png"
              tag="WHY BUYERS PLAY ALONG"
              caption="Hold your cars in good standing, add bespoke specs, and unlock priority invitations to future special series."
              right={88}
              bottom={236}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep38/red_supercar_cutout.png"
              items={[
                { label: "GOSSIP", value: "CELEBRITY BLACKLISTS" },
                { label: "REAL MECHANISM", value: "RESALE VALUE PROTECTION", accent: true },
                { label: "BUYER REWARD", value: "FLAGSHIP INVITE ACCESS", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3849}>
            <SafeKicker label="THE SELF-REINFORCING LOOP · HOW THE LADDER MONETIZES EVERY STEP" tone="ink" />
            <MarkerFlowDiagram
              title="THE COLLECTOR *LOYALTY LOOP* BEHIND 30% MARGINS"
              subtitle="Each rung funds high-margin revenue while protecting scarcity at the top of the catalog"
              layout="loop"
              surface="cream"
              x={88}
              y={170}
              width={1744}
              height={590}
              startFrame={-12}
              seed={3849}
              nodes={[
                { id: "range", label: "RANGE CAR", sub: "Buy standard line" },
                { id: "opts", label: "BESPOKE SPEC", sub: "~20% option lift" },
                { id: "hold", label: "GOOD STANDING", sub: "Defends resale" },
                { id: "invite", label: "F80 / ICONA", sub: "799-unit invite", isRed: true },
              ]}
              edges={[
                { from: "range", to: "opts", label: "High-Margin Trim" },
                { from: "opts", to: "hold", label: "Firm Resale" },
                { from: "hold", to: "invite", label: "Earns Priority", isRed: true },
                { from: "invite", to: "range", label: "84% Repeat Cycle" },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cpo_wax_seal_cutout.png"
              items={[
                { label: "STEP 1", value: "BUY RANGE + OPTIONS" },
                { label: "STEP 2", value: "PROTECT RESALE FLOOR" },
                { label: "STEP 3", value: "UNLOCK FLAGSHIP INVITE", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_purosangue_cap_rule (1849..2572) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep38/broll/broll_03_coastal_coupe.mp4"
          playbackRate={0.65}
          startFrom={0}
          mode="fullbleed"
          kicker="THE PUROSANGUE RULE · THROTTLING FERRARI'S HOTTEST FOUR-DOOR LAUNCH"
          badgeText="PUROSANGUE CAP < 20%"
          badgeSub="Executives refuse to label it an SUV and locked lifecycle volume strictly below 20% of shipments."
          brightness={1.08}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1160}
            y={170}
            width={650}
            height={230}
            label="NEVER CALLED AN SUV · HARD <20% CAP"
            color={NBE_COLORS.red}
            startFrame={-4}
            durationFrames={136}
            seed={3850}
          />
          <BrollStickerPopupNBE
            stickerSrc="media/ep38/red_supercar_cutout.png"
            label="REFUSED EASY VOLUME"
            sublabel="Protected the waitlist spell!"
            position="top-right"
            stickerSize={188}
            startFrame={116}
            durationFrames={136}
            seed={3851}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3852}>
              <SafeKicker label="CMD FORM 6-K LIFECYCLE CAP · PUROSANGUE STRICTLY BELOW 20%" tone="red" />
              <MarkerSplitBar
                title="PUROSANGUE CAP: *< 20%* VS. *80%+* CORE, SPECIAL &amp; ICONA"
                subtitle="Ferrari Capital Markets Day Form 6-K hard allocation boundary across the model's entire lifecycle"
                segments={[
                  { label: "Purosangue Hard Cap (<20% Lifecycle)", value: 20, displayValue: "< 20%", isRed: true },
                  { label: "Core Sports Cars, Special Series & Icona (80%+)", value: 80, displayValue: "80%+" },
                ]}
                surface="ink"
                x={88}
                y={176}
                width={1744}
                height={340}
                startFrame={-12}
                seed={3852}
              />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 552,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 28,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: "2.5px solid rgba(250,250,247,0.3)",
                    padding: "20px 26px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.3 }}>
                    WHAT AN UNCAPPED CROSSOVER WOULD DO
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: "#FFFFFF", marginTop: 6 }}>
                    DOUBLE SALES — BREAK THE SPELL
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.84)", marginTop: 6, lineHeight: 1.3 }}>
                    Flooding suburbs with four-door crossovers would spike short-term revenue while destroying waitlist prestige.
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "20px 26px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.3 }}>
                    WHY FERRARI LOCKED IT UNDER 20%
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: "#FFFFFF", marginTop: 6 }}>
                    NEVER EVEN LABELED AN &ldquo;SUV&rdquo;
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.86)", marginTop: 6, lineHeight: 1.3 }}>
                    Keeping Purosangue below 20% keeps two-seat sports cars and icons at 80%+ of Maranello&apos;s identity.
                  </div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/vault_clamp_cutout.png"
                items={[
                  { label: "PUROSANGUE CAP", value: "<20% OF SHIPMENTS", accent: true },
                  { label: "OFFICIAL LABEL", value: "FOUR-DOOR (NEVER SUV)" },
                  { label: "CORE SPORTS MIX", value: "80%+ PROTECTED", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3853}>
            <SafeKicker label="MARANELLO PORTFOLIO GUARDRAILS · CAPITAL MARKETS DAY FORM 6-K" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <EditorialBarChart
                title="HARD CAPS ACROSS EVERY *FERRARI CATALOG TIER*"
                subtitle="Official lifecycle shipment ceilings disclosed in Ferrari CMD Form 6-K filings (zero accidental dilution)"
                rows={[
                  { label: "Core Sports & GT Range", value: 68, displayValue: "~65%–70%", note: "Introduces clients to the badge" },
                  { label: "Purosangue Four-Door Cap", value: 20, displayValue: "< 20%", isRed: true, note: "Throttled by design (never called an SUV)" },
                  { label: "Special Series Editions", value: 10, displayValue: "~10%", note: "Allocated to repeat collectors" },
                  { label: "Icona & Supercar Summit", value: 5, displayValue: "< 5%", isRed: true, note: "Flagship batches like 799-unit F80" },
                ]}
                maxValue={82}
                surface="cream"
                framed={false}
                width={1744}
                height={580}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3853}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep38/red_supercar_cutout.png"
              items={[
                { label: "PUROSANGUE", value: "<20% LIFECYCLE CAP", accent: true },
                { label: "SPECIAL SERIES", value: "~10% TIGHT RUNS" },
                { label: "ICONA / F80", value: "<5% (799 UNITS)", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3854}>
              <SafeKicker label="CHAPTER 05 MYSTERY · HOW DOES A TINY FACTORY PAY FOR €1B R&D & F1?" tone="ink" />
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
                <HeroMetricCard tag="ANNUAL R&D SPEND" sub="€1,014M incurred in FY25!" accent="light" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={10}>
                    €1.0B
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="FORMULA ONE" sub="Global stage — zero debt trap!" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                    F1 MOAT
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="NEXT CHAPTER" sub="Inside Maranello's cash engine!" accent="light" width={510} startFrame={-12}>
                  CH 05
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/cash_brick_cutout.png"
                tag="THE €1 BILLION ENGINEERING PUZZLE"
                caption="How does a boutique workshop shipping just 13,640 cars finance €1B/year in R&D and Formula One without heavy debt?"
                left={88}
                bottom={248}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/brass_gauge_cutout.png"
                tag="STEP INSIDE MARANELLO'S MARGIN MACHINE"
                caption="Next in Chapter 05: 51.7% gross margin, €820M sponsorship inflow, and a nearly debt-free industrial balance sheet."
                right={88}
                bottom={248}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/office_stamp_cutout.png"
                items={[
                  { label: "THE MYSTERY", value: "€1B R&D + F1 ON 13.6K CARS" },
                  { label: "GROSS CUSHION", value: "51.7% GROSS MARGIN", accent: true },
                  { label: "CHAPTER 05 NEXT", value: "MARANELLO MARGIN MACHINE", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
