import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerDonutChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep25Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp25Chapter, sliceSubShots } from "./chapterHelpers";

const CH01 = getEp25Chapter("ch01");
const B1 = getBeat(CH01, "checkout_receipt_hook"); // 0..630 (630f)
const B2 = getBeat(CH01, "island_budget_shock"); // 630..1502 (872f)
const B3 = getBeat(CH01, "twenty_seven_surge"); // 1502..2035 (533f)
const B4 = getBeat(CH01, "audit_promise"); // 2035..2572 (537f)

const S1 = sliceSubShots(B1, 106); // [105, 105, 105, 105, 105, 105] -> 9 visual shifts in 0-30s!
const S2 = sliceSubShots(B2, 126); // [125, 125, 125, 125, 124, 124, 124]
const S3 = sliceSubShots(B3, 134); // [134, 133, 133, 133]
const S4 = sliceSubShots(B4, 135); // [135, 134, 134, 134]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch02:
 * S1[0](105, broll_06_laptop_coffee) + S1[3](105, broll_01_caribbean_coast)
 * + S2[0](125, broll_02_palm_beach) + S2[3](125, broll_13_cash_fan)
 * + S3[2](133, broll_16_highway_aerial) + S4[0](135, broll_04_sandbar_aerial)
 * = 728f (28.3% of 2572f).
 */
export const brollDurationFrames = 728;

/** Opening Archetype: LiveWarehouseReceiptHook — live startup domain checkout receipt tearing open over sunlit laptop footage. */
const LiveCheckoutReceiptHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leftP = spring({ frame, fps, config: { damping: 14, stiffness: 215, mass: 0.76 } });
  const rightP = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 220, mass: 0.74 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 174,
        display: "flex",
        alignItems: "stretch",
        justifyContent: "space-between",
        gap: 32,
        zIndex: 32,
      }}
    >
      <div
        style={{
          flex: 1.12,
          backgroundColor: "rgba(253,253,251,0.97)",
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `14px solid ${NBE_COLORS.red}`,
          padding: "24px 30px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.42)",
          transform: `translateY(${((1 - leftP) * 28).toFixed(1)}px) rotate(-0.45deg)`,
          opacity: Math.min(1, leftP * 1.6),
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <Img
          src={staticFile("media/nbe/ai_keycap_cutout.png")}
          style={{
            width: 178,
            height: 178,
            objectFit: "contain",
            flexShrink: 0,
            filter: "drop-shadow(0 16px 24px rgba(17,17,17,0.34))",
          }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.7, color: NBE_COLORS.red, marginBottom: 10 }}>
            REGISTRAR WHOLESALE RECEIPT · 2-YEAR LOCK
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginBottom: 12 }}>
            YOUR .AI CHECKOUT: $160
          </div>
          <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 36, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.05 }}>
            Not Silicon Valley — almost every dollar wires to a 35 sq mi coral island!
          </div>
        </div>
      </div>

      <div
        style={{
          width: 506,
          backgroundColor: "rgba(17,17,17,0.96)",
          border: `4px solid ${NBE_COLORS.red}`,
          padding: "24px 28px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.46)",
          transform: `translateY(${((1 - rightP) * 26).toFixed(1)}px) rotate(0.45deg)`,
          opacity: Math.min(1, rightP * 1.6),
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            backgroundColor: NBE_COLORS.red,
            border: "2.5px solid #FFFFFF",
            padding: "8px 16px",
            textAlign: "center",
            fontFamily: NBE_FONTS.mono,
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: 2.0,
            color: "#FFFFFF",
          }}
        >
          WIRE DESTINATION AUDIT
        </div>
        <SplitFlapCounterNBE
          label="WHO RECEIVES THE WHOLESALE TOLL?"
          fromValue="SILICON VALLEY"
          toValue="ANGUILLA · 15K"
          flipFrame={14}
          flipDuration={14}
          tone="ink"
          width={442}
          fontSize={52}
        />
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 32, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.05 }}>
          British Overseas Territory · ISO Code .ai since 1995.
        </div>
      </div>
    </div>
  );
};

export const Ep25Ch01ColdOpen: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 30 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[3].startFrame + 10, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc={CH01.bgmSrc}
        bgmMode="master"
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 14, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: checkout_receipt_hook (0..630) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_06_laptop_coffee.mp4"
          mode="fullbleed"
          kicker="WILD MONEY & HISTORY · SOVEREIGN REGISTRY AUDIT"
          brightness={1.06}
        >
          <LiveCheckoutReceiptHook />
          <ContrastPenTag
            text="Follow the ledger — not the Silicon Valley headline!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={10}
            tone="ink"
          />
          <SourceBadge tag="REGISTRY LEDGER" text="March 5, 2026 Wholesale Hike · $160 / 2 Years" right={88} bottom={84} dark />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={251}>
            <SafeKicker label="FOLLOW THE $160 WHOLESALE CHECKOUT LEDGER" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 196 }}>
              <EditorialBarChart
                title="WHERE YOUR *.ai* WHOLESALE TOLL LANDS"
                subtitle="Estimated split of Anguilla's mandatory 2-year wholesale fee ($160 from March 2026)"
                rows={[
                  { label: "Silicon Valley AI Labs & Tech Giants", value: 1, displayValue: "$0" },
                  { label: "ICANN / Global Internet Council", value: 1, displayValue: "$0" },
                  { label: "Identity Digital (Back-End DNS Operator, est.)", value: 10, displayValue: "~$16 (~10%)" },
                  { label: "Anguilla Public Treasury (~90% trade est.)", value: 90, displayValue: "~$144 (~90%)", isRed: true, note: "Pop. ~15,000" },
                ]}
                surface="ink"
                framed={false}
                width={1744}
                height={680}
                startFrame={2}
                rowStaggerFrames={9}
                barDurationFrames={18}
                seed={251}
              />
            </div>
            <SourceBadge tag="TRADE EST." text="Oct 2024 Identity Digital 5-Yr Agreement · Mar 2026 Tariff" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={252}>
            <SafeKicker label="THE TINY CARIBBEAN SOVEREIGN BEHIND TWO LETTERS" tone="ink" />
            <ThermalReceipt
              header="ANGUILLA TERRITORY PROFILE"
              subHeader="ISO 3166-1 ALPHA-2 CODE: AI · DELEGATED 1995"
              items={[
                { label: "Territory Status", price: "BRITISH O.T.", sublabel: "Eastern Caribbean" },
                { label: "Total Land Area", price: "35 SQ MI", sublabel: "Flat coral & limestone island" },
                { label: "Resident Population", price: "~15,000", sublabel: "Smaller than one tech campus" },
                { label: "2-Yr Wholesale .ai Toll", price: "$160.00", sublabel: "Mandatory upfront minimum" },
              ]}
              footer="ALMOST EVERY WHOLESALE DOLLAR LANDS ON THIS LEDGER"
              circleIndex={3}
              circleStartFrame={24}
              x={110}
              y={196}
              width={640}
              printStartFrame={0}
              framesPerLine={6}
            />
            <div style={{ position: "absolute", left: 820, top: 214, width: 980 }}>
              <HeroMetricCard tag="PHYSICAL FOOTPRINT" sub="No chip fabs. No cloud campuses. Two letters!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} startFrame={12}>35 SQ MI</RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/coral_island_cutout.png"
              tag="GEOGRAPHIC REALITY"
              caption="Barely 16 miles long and 3 miles wide — yet collecting a global toll on every .ai startup!"
              right={88}
              bottom={166}
              width={920}
            />
            <SourceBadge tag="IANA / IMF" text="IMF Country Focus May 15, 2024 · IANA .ai Root Record" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_01_caribbean_coast.mp4"
          mode="fullbleed"
          kicker="EASTERN CARIBBEAN · POPULATION ~15,000"
          badgeText="CORAL ISLAND TREASURY"
          badgeSub="No frontier GPU clusters, no semiconductor foundries, and no venture firms along its sandy main road."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/coral_island_cutout.png"
            label="35 SQ MILES"
            sublabel="Pop. ~15,000!"
            position="top-right"
            stickerSize={204}
            startFrame={8}
            durationFrames={88}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={254}>
            <SafeKicker label="THE BALANCE-SHEET PARADOX · ZERO TECH INFRASTRUCTURE" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="SILICON VALLEY AI HUB"
              leftValue={0}
              leftSuffix=" FABS IN ANGUILLA"
              leftSub="Zero GPU fabs, zero hyperscale data centers, and zero venture capital offices on the island"
              unitCount={8}
              unitShape="box"
              rightEyebrow="ANGUILLA 2025 ACTUALS"
              rightStat="$85.4M"
              rightSub="Official Ministry of Finance actuals: EC$230.5M collected from .ai domain registrations in 2025 alone!"
              rightCutoutSrc="media/nbe/tollgate_booth_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="MINISTRY OF FINANCE" text="2025 Monthly Actuals · EC$230.5M ($85.4M @ EC$2.70/USD)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={255}>
            <SafeKicker label="OFFICIAL GOVERNMENT RECEIPTS · LINE ITEM 13515" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="ANGUILLA MINISTRY OF FINANCE · 2025 ACTUAL RECEIPTS"
              filingMeta="EASTERN CARIBBEAN CENTRAL BANK PEG: EC$2.70 = US$1.00"
              excerptLines={[
                {
                  text: "Actual 2025 .ai domain registration fees totaled EC$230.5 million ($85.4 million USD) across the calendar year.",
                  highlightPhrase: "$85.4 million USD",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "By 2025, two ASCII letters accounted for 40.0% of Anguilla's EC$577.3 million in total current government revenue.",
                  highlightPhrase: "40.0% of Anguilla's",
                  highlightColor: "red",
                  highlightFrame: 18,
                },
              ]}
              marginNote="More than tripled since 2023!"
              x={140}
              y={202}
              width={1460}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ai_keycap_cutout.png"
              items={[
                { label: "2023 ACTUAL", value: "$32.2M (21.1%)" },
                { label: "2024 ACTUAL", value: "$38.6M (22.4%)" },
                { label: "2025 ACTUAL", value: "$85.4M (40.0%)", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: island_budget_shock (630..1502) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_02_palm_beach.mp4"
          mode="fullbleed"
          kicker="2025–2026 SURGE · BEYOND TOURISM"
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title=".AI TREASURY RECEIPTS (USD)"
            unitLabel="ECCB / MOF DATA"
            bars={[
              { label: "2023 Full Year", value: 32.2, displayValue: "$32.2M" },
              { label: "2024 Full Year", value: 38.6, displayValue: "$38.6M" },
              { label: "2025 Full Year", value: 85.4, displayValue: "$85.4M", isRed: true },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={8}
            durationFrames={106}
          />
          <ContrastPenTag
            text="That surge sped up EVEN FASTER in 2026!"
            left={88}
            bottom={84}
            fontSize={40}
            startFrame={14}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={256}>
              <SafeKicker label="FOUR-YEAR REVENUE TRAJECTORY · 2023 TO 2027 BUDGET" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 184 }}>
                <StagedMarkerLineChart
                  title="FROM $32M TO *$134M* IN FOUR YEARS"
                  subtitle="Anguilla .ai domain revenue in USD millions (2023–2025 actuals, 7M 2026 actual, 2027 passed budget)"
                  surface="ink"
                  framed={false}
                  width={1744}
                  height={590}
                  maxValue={150}
                  series={[
                    {
                      name: "Anguilla .ai Revenue ($M)",
                      isRed: true,
                      revealStartFrame: -18,
                      revealDurationFrames: 26,
                      points: [
                        { label: "2023", value: 32.2, displayValue: "$32.2M" },
                        { label: "2024", value: 38.6, displayValue: "$38.6M" },
                        { label: "2025", value: 85.4, displayValue: "$85.4M" },
                        { label: "7M 2026", value: 80.4, displayValue: "$80.4M" },
                        { label: "2027 Budg.", value: 134.0, displayValue: "$134.0M" },
                      ],
                    },
                  ]}
                  calloutText="7M 2026 nearly beat ALL of 2025!"
                  calloutFrame={6}
                  seed={256}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/ai_keycap_cutout.png"
                items={[
                  { label: "2023 ACTUAL", value: "$32.2M (21.1%)" },
                  { label: "2025 ACTUAL", value: "$85.4M (40.0%)" },
                  { label: "2027 PASSED BUDGET", value: "$134.0M (51.5%)", accent: true },
                ]}
                bottom={84}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={257}>
            <SafeKicker label="JAN–JUL 2026 ACTUALS · PREMIER'S DISCLOSURE" tone="ink" />
            <MarkerDonutChart
              title="TWO LETTERS = *47.5%* OF REVENUE"
              subtitle="Anguilla Jan–Jul 2026 actual government receipts (EC$217M .ai vs EC$203M all local taxes)"
              slices={[
                { label: ".ai Domain Registration Fees", value: 47.5, displayValue: "47.5% ($80.4M)", isRed: true },
                { label: "All Local Island Taxes Combined", value: 44.4, displayValue: "44.4% ($75.2M)" },
                { label: "Other Non-Tax Receipts", value: 8.1, displayValue: "8.1% ($13.7M)" },
              ]}
              centerLabel="47.5%"
              centerSub="7M 2026 SHARE"
              x={88}
              y={182}
              width={1660}
              height={680}
              startFrame={2}
              seed={257}
            />
            <SourceBadge tag="PREMIER REPORT" text="Jan–Jul 2026 Actuals: EC$217M (.ai) vs EC$203M (Local Taxes)" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_13_cash_fan.mp4"
          mode="fullbleed"
          kicker="JAN–JUL 2026 · REAL TAX INVERSION"
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={520}
            y={250}
            width={880}
            height={360}
            label="$80.4M IN JUST 7 MONTHS!"
            startFrame={10}
            durationFrames={104}
            seed={258}
          />
          <ContrastPenTag
            text="Beat EVERY hotel, sales & import tax on the island combined!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={14}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={259}>
            <SafeKicker label="THE ISLAND SOVEREIGN TOLLBOOTH" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              backgroundWord="47.5%"
              backgroundWordColor="#FFFFFF"
              x={88}
              y={130}
              width={1744}
              height={680}
              cutoutWidth={560}
              startFrame={0}
            />
            <LowerLedgerAnchor
              items={[
                { label: "JAN–JUL 2026 .AI FEES", value: "$80.4M (EC$217M)", accent: true },
                { label: "ALL LOCAL ISLAND TAXES", value: "$75.2M (EC$203M)" },
                { label: "LOCAL TAX BEAT", value: "+$5.2M AHEAD", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={260}>
            <SafeKicker label="HEAD-TO-HEAD RECEIPTS · JAN–JUL 2026" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 196 }}>
              <EditorialBarChart
                title="WEB ADDRESSES BEAT *EVERY LOCAL TAX*"
                subtitle="First 7 months of 2026 actual receipts reported by Anguilla's Premier (USD millions)"
                rows={[
                  { label: ".ai Domain Registration Fees (EC$217M)", value: 80.4, displayValue: "$80.4M (47.5%)", isRed: true, note: "#1 state source" },
                  { label: "All Local Productive-Sector Taxes (EC$203M)", value: 75.2, displayValue: "$75.2M (44.4%)", note: "Hotels, GST, customs" },
                  { label: "All Other Misc. Government Revenue", value: 13.7, displayValue: "$13.7M (8.1%)" },
                ]}
                surface="cream"
                framed={false}
                width={1744}
                height={620}
                startFrame={2}
                rowStaggerFrames={10}
                barDurationFrames={18}
                seed={260}
              />
            </div>
            <SourceBadge tag="ACTUALS 7M 2026" text="Premier Cora Richardson-Hodge · Oct 2026 Disclosure" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={261}>
            <SafeKicker label="WAIT — IT GETS EVEN WILDER IN 2027" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 210, display: "flex", gap: 36, alignItems: "center" }}>
              <HeroMetricCard tag="2025 FULL-YEAR ACTUAL" sub="40.0% of all current receipts" accent="light" width={480}>
                $85.4M
              </HeroMetricCard>
              <HeroMetricCard tag="7M 2026 ACTUALS" sub="47.5% — beat every local tax" accent="red" width={510}>
                <RedPenWrap mode="underline" padY={10} color="#FFFFFF" startFrame={14}>$80.4M</RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="2027 PASSED BUDGET" sub="Crossing HALF of all state funds!" accent="ink" width={510}>
                $134.0M
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/ai_keycap_cutout.png"
              tag="NEXT: INSIDE THE 2027 ECCB BUDGET"
              caption="Two letters budgeted at EC$361.9 million out of EC$702.5 million total government revenue."
              left={88}
              bottom={84}
              width={1060}
            />
            <SourceBadge tag="ECCB NOV 2026" text="Anguilla 2027 Budget Summary · EC$2.70 = US$1.00" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: twenty_seven_surge (1502..2035) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={262}>
              <SafeKicker label="PASSED NOVEMBER 2026 · ECCB BUDGET RECORD" tone="ink" />
              <EvidenceHighlightCard
                sourceHeader="EASTERN CARIBBEAN CENTRAL BANK · ANGUILLA 2027 BUDGET SUMMARY"
                filingMeta="HOUSE OF ASSEMBLY · PASSED NOVEMBER 2026"
                excerptLines={[
                  {
                    text: "Total budgeted government revenue reaches EC$702.5 million ($260.2 million USD) for fiscal year 2027.",
                    highlightPhrase: "EC$702.5 million",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Domain .ai revenue is budgeted at EC$361.9 million ($134.0 million USD) — crossing 51.5% of total public receipts.",
                    highlightPhrase: "51.5% of total public receipts",
                    highlightColor: "red",
                    highlightFrame: 18,
                  },
                ]}
                marginNote="Over HALF of an entire government!"
                x={140}
                y={202}
                width={1460}
                startFrame={-8}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/tollgate_booth_cutout.png"
                items={[
                  { label: "TOTAL 2027 BUDGET REV", value: "$260.2M" },
                  { label: ".AI BUDGETED SHARE", value: "$134.0M (51.5%)", accent: true },
                  { label: "PER RESIDENT (~15K)", value: "$8,000+ / YR", accent: true },
                ]}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={263}>
            <SafeKicker label="2027 BUDGET REVENUE SPLIT · MAJORITY DIGITAL" tone="red" />
            <MarkerSplitBar
              title="OVER *HALF* OF GOVERNMENT REVENUE"
              subtitle="Anguilla 2027 Passed Budget (ECCB Summary, USD equivalent @ EC$2.70)"
              segments={[
                { label: ".ai Domain Registration Fees", value: 51.5, displayValue: "51.5% ($134.0M)", isRed: true },
                { label: "All Other Taxes, Tourism & Customs", value: 48.5, displayValue: "48.5% ($126.2M)" },
              ]}
              x={88}
              y={220}
              width={1744}
              height={420}
              startFrame={4}
              seed={263}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/coral_island_cutout.png"
              items={[
                { label: "POPULATION BASE", value: "~15,000 RESIDENTS" },
                { label: "2027 .AI BUDGET / PERSON", value: "$8,000+ / YEAR", accent: true },
                { label: "SOURCE ASSET", value: "2 ASCII LETTERS" },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_16_highway_aerial.mp4"
          mode="fullbleed"
          kicker="PER-CAPITA IMPACT · $134M ÷ ~15,000 RESIDENTS"
          badgeText="$8,000+ PER RESIDENT"
          badgeSub="Annual public revenue per person on the island — collected purely from two letters at the end of a URL."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/tollgate_booth_cutout.png"
            label="GLOBAL TOLLBOOTH"
            sublabel="$8,000+ / person!"
            position="top-right"
            stickerSize={210}
            startFrame={8}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={264}>
            <SafeKicker label="THE TWO-LETTER DIVIDEND" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 240, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 42 }}>
              <SplitFlapCounterNBE
                label="PUBLIC REVENUE PER RESIDENT (2027 BUDGET)"
                fromValue="$2,000 / YR"
                toValue="$8,000+ / YR"
                flipFrame={12}
                flipDuration={16}
                tone="ink"
                width={820}
                fontSize={88}
              />
              <HeroMetricCard tag="NOT A FREE LOTTERY TICKET" sub="Contract design beat pure luck!" accent="light" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={22}>.AI</RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ai_keycap_cutout.png"
              items={[
                { label: "EXTENSION LENGTH", value: "2 LETTERS (.AI)" },
                { label: "2027 BUDGET TARGET", value: "$134.0 MILLION", accent: true },
                { label: "BUDGET SHARE", value: "51.5% OF STATE", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: audit_promise (2035..2572) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_04_sandbar_aerial.mp4"
          mode="fullbleed"
          kicker="VIRAL MYTH vs PRIMARY CENTRAL BANK LEDGERS"
          badgeText="NOT PURE BLIND LUCK"
          badgeSub="Open the IMF briefings, registry contracts, and ECCB tables — a far sharper economic story jumps off the page."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="FOUR-ACT FORENSIC FILE"
            unitLabel="TRACK 2 ARCHIVES"
            bars={[
              { label: "1. $160 2-Yr Toll Lock", value: 90, displayValue: "~90% KEEP", isRed: true },
              { label: "2. 1995 Volunteer Email", value: 60, displayValue: "$470 RENT" },
              { label: "3. Renewal Cliff Alert", value: 65, displayValue: "64.7% RATE", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={8}
            durationFrames={116}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={265}>
            <SafeKicker label="THE FORENSIC ROADMAP · FOUR CHAPTERS OF PROOF" tone="ink" />
            <MarkerFlowDiagram
              title="HOW TWO LETTERS BUILT A *SOVEREIGN TREASURY*"
              subtitle="Verified from IMF briefings, IANA records, ECCB tables, and Anguilla budget filings"
              layout="horizontal"
              nodes={[
                { id: "n1", label: "1995 EMAIL", sub: "Volunteer registry" },
                { id: "n2", label: "$160 TOLL", sub: "2-yr upfront lock", isRed: true },
                { id: "n3", label: "BEAT RIVALS", sub: ".tv & .io traps" },
                { id: "n4", label: "65% CLIFF", sub: "Renewal warning", isRed: true },
              ]}
              edges={[
                { from: "n1", to: "n2", label: "Kept Control" },
                { from: "n2", to: "n3", label: "90% Share", isRed: true },
                { from: "n3", to: "n4", label: "ECCB Risk" },
              ]}
              x={88}
              y={184}
              width={1744}
              height={460}
              startFrame={-24}
              seed={265}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "PRIMARY SOURCES", value: "IMF · ECCB · IANA" },
                { label: "SOVEREIGN EDGE", value: "$160 / 2-YR REV-SHARE", accent: true },
                { label: "CENTRAL BANK ALERT", value: "64.7% RENEWAL RATE", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={266}>
            <SafeKicker label="ANATOMY OF A DIGITAL TOLLBOOTH" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/ai_keycap_cutout.png"
              noteColor="#FFFFFF"
              arrowColor={NBE_COLORS.red}
              callouts={[
                {
                  fromX: 620,
                  fromY: 420,
                  toX: 790,
                  toY: 430,
                  label: "1995 volunteer email",
                  noteX: 160,
                  noteY: 724,
                  startFrame: 6,
                },
                {
                  fromX: 1290,
                  fromY: 410,
                  toX: 1110,
                  toY: 430,
                  label: "Crushed .tv & .io deals",
                  noteX: 1260,
                  noteY: 724,
                  startFrame: 16,
                },
              ]}
              x={0}
              y={60}
              width={1920}
              height={840}
              cutoutWidth={440}
              startFrame={0}
            />
            <SourceBadge tag="AUDIT THESIS" text="Sovereign Control + Upfront Pricing vs Renewal Risk" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={267}>
            <SafeKicker label="THE SHARP WARNING INSIDE THE NUMBERS" tone="red" />
            <ForensicStamp
              topLabel="CENTRAL BANK AUDIT · NOV 2026"
              text="THE RENEWAL CLIFF"
              subLabel="ECCB NOV 2026 · 90% -> 64.7% RENEWALS"
              x={510}
              y={300}
              width={900}
              rotationDeg={-3.5}
              startFrame={12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "UP NEXT · CH 02", value: "INSIDE THE $160 TOLL" },
                { label: "MANDATORY TERM", value: "2 YEARS UPFRONT", accent: true },
                { label: "ACTIVE .AI SITES", value: "1,000,000+", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
