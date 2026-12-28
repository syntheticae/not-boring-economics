import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep21Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp21Chapter, sliceSubShots } from "./chapterHelpers";

const CH07 = getEp21Chapter("ch07");
const B1 = getBeat(CH07, "nobel_2012_verdict"); // 0..594 (594f)
const B2 = getBeat(CH07, "feeding_america_shares"); // 594..1690 (1096f)
const B3 = getBeat(CH07, "school_residency_spillover"); // 1690..2588 (898f)

const S1 = sliceSubShots(B1, 122); // 5 shots: [119, 119, 119, 119, 118]
const S2 = sliceSubShots(B2, 140); // 8 shots: [137, 137, 137, 137, 137, 137, 137, 137]
const S3 = sliceSubShots(B3, 132); // 7 shots: [129, 129, 128, 128, 128, 128, 128]

/**
 * 8 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](119, broll_14_library_books) + S1[3](119, broll_01_crosswalk)
 * + S2[0](137, broll_16_produce_aisle) + S2[3](137, broll_09_courier_van)
 * + S2[6](137, broll_03_dollars) + S3[0](129, broll_12_glass_tower)
 * + S3[3](128, broll_18_global_skyline) + S3[5](128, broll_11_wing_clouds) = 1034f (40.0% of 2588f).
 */
export const brollDurationFrames = 1034;

const GLOBAL_KPD_PINS = [
  { name: "Canada", lon: -96.8, lat: 56.1, tag: "NATIONAL KPD", isRed: false, revealFrame: 4, labelSide: "top" as const },
  { name: "New York & Boston", lon: -74.0, lat: 40.7, tag: "SCHOOLS · NRMP · NKR", isRed: true, revealFrame: 10, labelSide: "bottom" as const },
  { name: "United Kingdom", lon: -1.5, lat: 53.0, tag: "UK LIVING SHARING", isRed: false, revealFrame: 16, labelSide: "bottom" as const },
  { name: "Netherlands", lon: 5.3, lat: 52.1, tag: "NATIONAL KPD PIONEER", isRed: true, revealFrame: 22, labelSide: "right" as const },
  { name: "Australia", lon: 138.6, lat: -30.5, tag: "ANZKX EXCHANGE", isRed: true, revealFrame: 28, labelSide: "left" as const },
];

const GLOBAL_KPD_ARCS = [
  { from: [-74.0, 40.7] as [number, number], to: [-96.8, 56.1] as [number, number], label: "NORTH AMERICA", startFrame: 8, durationFrames: 22 },
  { from: [-74.0, 40.7] as [number, number], to: [5.3, 52.1] as [number, number], label: "ATLANTIC KPD", startFrame: 16, durationFrames: 24 },
  { from: [5.3, 52.1] as [number, number], to: [138.6, -30.5] as [number, number], label: "GLOBAL PLAYBOOK", startFrame: 24, durationFrames: 26 },
];

export const Ep21Ch07PriceFreeMarkets: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[6].startFrame + 4, src: "audio/sfx/sub_drop.wav", volume: 0.22, durationFrames: 22 },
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
        bgmOutroVol={0.38}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        silenceDips={[{ startFrame: B3.startFrame + S3[6].startFrame - 16, endFrame: B3.startFrame + S3[6].startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: nobel_2012_verdict (0..594) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_14_library_books.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · 2012 NOBEL PRIZE IN ECONOMICS"
          badgeText="ROTH & SHAPLEY"
          badgeSub="Awarded for the theory of stable allocations and the practice of market design."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep21/office_stamp_cutout.png"
            label="NOBEL PRIZE 2012"
            sublabel="Market Design!"
            position="top-right"
            startFrame={10}
            durationFrames={98}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={702}>
            <SafeKicker label="THE ROYAL SWEDISH ACADEMY OF SCIENCES · OCT 15, 2012" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="THE SVERIGES RIKSBANK PRIZE IN ECONOMIC SCIENCES"
              filingMeta="ALVIN E. ROTH & LLOYD S. SHAPLEY — 2012 NOBEL LAUREATES"
              excerptLines={[
                {
                  text: "Awarded for the theory of stable allocations and the practice of market design —",
                  highlightPhrase: "practice of market design",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "showing how institutions can match doctors, students, and organ donors",
                  highlightPhrase: "match doctors, students, and organ donors",
                  highlightColor: "red",
                  highlightFrame: 14,
                },
                {
                  text: "efficiently even where prices and money are barred from clearing the market.",
                },
              ]}
              marginNote="Prices aren't the only tool!"
              x={140}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="NOBEL 2012" text="NobelPrize.org · Economic Sciences Citation (2012)" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={703}>
            <SafeKicker label="THE CORE ECONOMIC REVELATION" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Cash Prices Aren&apos;t the Only Way to{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Coordinate</span>
                </RedPenWrap>{" "}
                Scarcity.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                When money is banned, unfair, or broken — engineer a thick, safe clearinghouse!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="MARKET DESIGN THESIS" sub="Thick · Safe · Uncongested" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>$0 FIX</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep21/swap_chain_links_cutout.png"
              tag="3 PILLARS OF DESIGN"
              caption="Make the pool thick, make participation safe, and remove bottlenecks."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_01_crosswalk.mp4"
          mode="fullbleed"
          kicker="FAR BEYOND HOSPITALS · REAL-WORLD SPILLOVER"
          badgeText="SAME PLAYBOOK EVERYWHERE"
          badgeSub="Wherever cash is barred or broken, matching math unlocks stalled human goodwill."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={705}>
            <SafeKicker label="THE MARKET-DESIGN CHECKLIST" tone="ink" />
            <ThermalReceipt
              header="ROTH & SHAPLEY DESIGN SPEC"
              subHeader="BUILDING A ZERO-CASH MARKET"
              items={[
                { label: "1. THICKNESS", price: "POOL EVERYONE" },
                { label: "2. SAFETY", price: "STOP HOARDING" },
                { label: "3. UNCONGESTED", price: "FAST MATCHING" },
                { label: "4. LEGAL COMPLIANCE", price: "$0 CASH USED" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-45}
              x={88}
              y={214}
              width={800}
              rotationDeg={-1.0}
              footer="NEXT: WATCH THIS ENGINE TRANSFORM AMERICA'S FOOD BANKS"
            />
            <div style={{ position: "absolute", right: 88, top: 244 }}>
              <HeroMetricCard tag="OUTSIDE HOSPITALS" sub="Feeding America Choice System" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>SHARES</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: feeding_america_shares (594..1690) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep21/broll/broll_16_produce_aisle.mp4"
            mode="fullbleed"
            kicker="FEEDING AMERICA · 200+ REGIONAL FOOD BANKS"
            badgeText="THE CHOICE SYSTEM (2005)"
            badgeSub="How fake currency called 'shares' solved America's biggest food-bank bottleneck."
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep21/priority_voucher_cutout.png"
              label="FAKE CURRENCY"
              sublabel="Real groceries matched!"
              position="top-right"
              startFrame={10}
              durationFrames={112}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={712}>
            <SafeKicker label="THE OLD WAITLIST TRAP · PRE-2005" tone="red" />
            <PnLStatement
              filingTag="FEEDING AMERICA · OLD QUEUE ALLOCATION"
              title="Why Blind Waitlists Wasted Food"
              period="BEFORE CHOICE SYSTEM (PRE-2005)"
              rows={[
                { label: "Old Rule: Rigid Waitlist Rotation", value: "BLIND TRUCK", pct: "RANDOM" },
                { label: "Food Bank Needs: Fresh Protein / Produce", value: "UNMATCHED", pct: "SHORTAGE" },
                { label: "Surplus Truck Delivered Instead", value: "SODA PALLETS", pct: "MISMATCH", highlightRed: true },
                { label: "Penalty for Refusing Wrong Truck", value: "LOST SPOT", pct: "PENALTY", highlightRed: true, isTotal: true },
              ]}
              circleRowIndex={3}
              circleStartFrame={14}
              startFrame={-24}
              x={88}
              y={215}
              width={1080}
              footnote="Central headquarters couldn't see which local neighborhood needed pasta, produce, or cereal."
            />
            <div style={{ position: "absolute", right: 88, top: 235 }}>
              <HeroMetricCard tag="PRE-2005 BOTTLENECK" sub="Take wrong pallets or lose line spot" accent="red" width={490}>
                <RedPenWrap mode="circle" startFrame={12} padX={14} padY={10} color="#FFFFFF">
                  <span>BLIND</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="PRENDERGAST (2017)" text="Journal of Economic Perspectives · Feeding America" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={713}>
            <SafeKicker label="THE CHOICE SYSTEM · DAILY FAKE-MONEY AUCTIONS" tone="red" />
            <MarkerFlowDiagram
              title="How Fake 'Shares' Replaced Rigid Food-Bank Queues"
              subtitle="LOCAL FOOD BANKS BID FAKE CURRENCY FOR EXACT GROCERIES THEIR COMMUNITIES NEED"
              layout="horizontal"
              nodes={[
                { id: "f1", label: "Fake Shares", sub: "Daily points issued", isRed: true },
                { id: "f2", label: "Online Auction", sub: "Bid on real loads" },
                { id: "f3", label: "Exact Match", sub: "Protein & produce!", isRed: true },
              ]}
              edges={[
                { from: "f1", to: "f2", label: "$0 Real Cash", isRed: true },
                { from: "f2", to: "f3", label: "Local Signals", isRed: true },
              ]}
              x={88}
              y={195}
              width={1744}
              height={660}
              startFrame={-12}
            />
            <SourceBadge tag="CHOICE SYSTEM" text="University of Chicago Booth · Feeding America (2005)" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_09_courier_van.mp4"
          mode="fullbleed"
          kicker="CANICE PRENDERGAST (JEP 2017) · MEASURED SURGE"
          badgeText="+50M → +100M LBS"
          badgeSub="Extra groceries reached hungry families without charging a single real cent."
        >
          <BrollFloatingStatChartNBE
            title="EXTRA FOOD UNLOCKED (LBS)"
            unitLabel="JEP 2017"
            bars={[
              { label: "Year 1 Jump", value: 50, displayValue: "+50M LBS" },
              { label: "Long-Run Extra Supply", value: 100, displayValue: "+100M+ LBS", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={715}>
            <SafeKicker label="THE ZERO-CENT SUPPLY EXPLOSION" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Over{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>100 Million</span>
                </RedPenWrap>{" "}
                Extra Pounds — Zero Cents Charged.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Year 1 jumped +50M lbs, then climbed past +100M extra pounds!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="FEEDING AMERICA EXTRA SUPPLY"
                fromValue="YR 1: +50M LBS"
                toValue="+100M+ LBS"
                flipFrame={16}
                flipDuration={14}
                tone="paper"
                width={510}
                fontSize={58}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep21/priority_voucher_cutout.png"
              tag="PRENDERGAST (2017 JEP)"
              caption="Fake auction shares revealed local scarcity and drew massive new donor supply."
              right={88}
              bottom={132}
              width={620}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={716}>
            <SafeKicker label="PRICE-FREE ABUNDANCE" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="REAL CASH CHARGED FAMILIES"
              leftValue={0}
              leftPrefix="$"
              leftSuffix=".00"
              leftDecimals={0}
              leftSub="Zero dollars out of pocket"
              unitCount={50}
              unitShape="card"
              rightEyebrow="EXTRA FOOD DELIVERED"
              rightStat="+100M LBS"
              rightSub="Out of ~300M lbs/yr Choice System flow!"
              rightCutoutSrc="media/ep21/priority_voucher_cutout.png"
              startFrame={-18}
              slamFrame={10}
              x={88}
              y={184}
              width={1744}
              height={760}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_03_dollars.mp4"
          mode="fullbleed"
          kicker="VIRTUAL CURRENCY · REAL ALLOCATION"
          badgeText="$0 REAL CASH"
          badgeSub="When real money violates a mission, virtual tokens preserve price signals without exclusion."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={718}>
            <SafeKicker label="PRIMARY RESEARCH · CANICE PRENDERGAST (2017)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="JOURNAL OF ECONOMIC PERSPECTIVES · VOL. 31, NO. 4"
              filingMeta="CANICE PRENDERGAST — 'HOW FOOD BANKS USE MARKETS TO FEED THE POOR'"
              excerptLines={[
                {
                  text: "After switching from centralized waitlists to daily share auctions,",
                  highlightPhrase: "daily share auctions",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Feeding America unlocked over 50 million extra pounds of food in Year 1",
                  highlightPhrase: "50 million extra pounds of food in Year 1",
                  highlightColor: "red",
                  highlightFrame: 14,
                },
                {
                  text: "and surpassed 100 million extra pounds per year without real-dollar prices.",
                },
              ]}
              marginNote="Same math, different market!"
              x={140}
              y={188}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="JEP (2017)" text="Prendergast (2017), J. Econ. Perspectives 31(4):145–162" left={88} bottom={62} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: school_residency_spillover (1690..2588) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep21/broll/broll_12_glass_tower.mp4"
            mode="fullbleed"
            kicker="NYC & BOSTON SCHOOLS · NRMP MEDICAL RESIDENCY"
            badgeText="MATCHING EVERYWHERE"
            badgeSub="The same Nobel algorithms assign high school seats and match new doctors to hospitals."
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <ForensicMapCanvas
          surface="ink"
          eyebrow="GLOBAL ZERO-CASH MARKET DESIGN FOOTPRINT"
          title="Schools, Doctors & National Organ Registries Worldwide"
          center={[12, 22]}
          scale={335}
          pins={GLOBAL_KPD_PINS}
          arcs={GLOBAL_KPD_ARCS}
        >
          <SourceBadge tag="GLOBAL KPD" text="USA · Canada · UK · Netherlands · Australia (ANZKX)" left={88} bottom={84} dark />
        </ForensicMapCanvas>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <ForensicMapCanvas
          surface="ink"
          eyebrow="COORDINATED GOODWILL WITHOUT CASH"
          title="From Netherlands to Canada & Australia — Smart Rules Scale"
          center={[12, 22]}
          scale={335}
          pins={GLOBAL_KPD_PINS.map((p) => ({ ...p, revealFrame: -24 }))}
          arcs={GLOBAL_KPD_ARCS.map((a) => ({ ...a, startFrame: -24, durationFrames: 12 }))}
        >
          <ContrastPenTag
            text="Smart rules turn deadlocked goodwill into real abundance!"
            left={88}
            bottom={84}
            fontSize={38}
            tone="red"
            startFrame={-12}
          />
          <SourceBadge tag="MARKET DESIGN" text="National KPD · School Choice · Residency Match" right={88} bottom={84} dark />
        </ForensicMapCanvas>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_18_global_skyline.mp4"
          mode="fullbleed"
          kicker="INTERNATIONAL ORGAN EXCHANGES · NETHERLANDS → AUSTRALIA"
          badgeText="WEEK AFTER WEEK"
          badgeSub="National clearinghouses around the globe run this matching software continuously."
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={88}
            y={772}
            width={540}
            height={54}
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={725}>
            <SafeKicker label="THE ZERO-DOLLAR PLAYBOOK · FINAL AUDIT" tone="red" />
            <PnLStatement
              filingTag="REAL-WORLD PRICE-FREE MARKETS"
              title="What Smart Market Rules Unlocked Without Cash"
              period="VERIFIED TRACK 2 RECEIPTS"
              rows={[
                { label: "National Kidney Registry (Since 2007)", value: "10,000+", pct: "TRANSPLANTS" },
                { label: "Medicare Annual Transplant Savings Gap", value: "~$70K / YR", pct: "PER PATIENT" },
                { label: "Feeding America Choice System (Shares)", value: "+100M LBS", pct: "EXTRA FOOD" },
                { label: "NYC/Boston Schools & NRMP Residency", value: "SCALED", pct: "MATCHED", highlightRed: true, isTotal: true },
              ]}
              circleRowIndex={3}
              circleStartFrame={14}
              startFrame={-24}
              x={88}
              y={215}
              width={1080}
              footnote="Economics isn't just Wall Street tickers — it's the rules connecting human needs."
            />
            <div style={{ position: "absolute", right: 88, top: 235 }}>
              <HeroMetricCard tag="CASH PRICE TAG" sub="Across every single exchange" accent="ink" width={490}>
                <RedPenWrap mode="circle" startFrame={12} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>$0.00</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="PRIMARY AUDIT" text="All figures verified from public Track 2 archives" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_11_wing_clouds.mp4"
          mode="fullbleed"
          kicker="ECONOMICS BEYOND WALL STREET TICKERS"
          badgeText="WHITE COURIER COOLERS"
          badgeSub="Linking Type A and Type B families across state lines — all at a strict zero-dollar price."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={727}>
            <SafeKicker label="THE NOT BORING ECONOMICS VERDICT" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Sometimes the Most Powerful Market Carries a Price Tag of{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Zero Dollars.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Not Wall Street tickers — just brilliant rules turning goodwill into life!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="LEGAL EXCHANGE PRICE" sub="10,000+ lives · $0 cash" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>$0</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep21/swap_chain_links_cutout.png"
              tag="NOT BORING ECONOMICS · EP21"
              caption="Educational market-design forensics · Primary sources cited in description."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
