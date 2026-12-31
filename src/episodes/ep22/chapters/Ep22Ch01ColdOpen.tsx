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
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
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
} from "../components/ep22Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp22Chapter, sliceSubShots } from "./chapterHelpers";

const CH01 = getEp22Chapter("ch01");
const B1 = getBeat(CH01, "exhibition_only_hook"); // 0..838 (838f)
const B2 = getBeat(CH01, "gray_market_flip"); // 838..1357 (519f)
const B3 = getBeat(CH01, "scale_contradiction"); // 1357..2264 (907f)

const S1 = sliceSubShots(B1, 112); // 8 shots: [105, 105, 105, 105, 105, 105, 104, 104] -> 8 shifts in 0-28s!
const S2 = sliceSubShots(B2, 132); // 4 shots: [130, 130, 130, 129]
const S3 = sliceSubShots(B3, 132); // 7 shots: [130, 130, 130, 130, 129, 129, 129]

/**
 * 9 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](105, broll_01_watch_green) + S1[2](105, broll_04_cash_fan)
 * + S1[4](105, broll_08_diamond_rings) + S1[7](104, broll_05_cash_count)
 * + S2[0](130, broll_06_phone_browse) + S2[3](129, broll_02_watch_gears)
 * + S3[1](130, broll_11_geneva_bridge) + S3[3](130, broll_12_lake_geneva)
 * + S3[6](129, broll_03_gold_movement) = 1067f (47.1% of 2264f).
 */
export const brollDurationFrames = 1067;

/** Opening Archetype: PriceTagParadoxSplit — Official boutique sticker vs Exhibition-Only lock slam over sunlit watch B-roll. */
const PriceTagParadoxSplit: React.FC = () => {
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
        top: 186,
        display: "flex",
        alignItems: "stretch",
        justifyContent: "space-between",
        gap: 34,
        zIndex: 32,
      }}
    >
      <div
        style={{
          flex: 1.15,
          backgroundColor: "rgba(253,253,251,0.97)",
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `14px solid ${NBE_COLORS.red}`,
          padding: "24px 30px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.44)",
          transform: `translateY(${((1 - leftP) * 28).toFixed(1)}px) rotate(-0.5deg)`,
          opacity: Math.min(1, leftP * 1.6),
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <Img
          src={staticFile("media/ep22/steel_watch_cutout.png")}
          style={{
            width: 156,
            height: 216,
            objectFit: "contain",
            flexShrink: 0,
            filter: "drop-shadow(0 16px 24px rgba(17,17,17,0.34))",
          }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.7, color: NBE_COLORS.red, marginBottom: 10 }}>
            ROLEX SUBMARINER REF. 124060 · JAN 2026 MSRP
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginBottom: 12 }}>
            CASH REFUSED: $10,050
          </div>
          <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 36, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
            Sitting inches from your fingers — yet stamped &ldquo;Exhibition Only&rdquo;!
          </div>
        </div>
      </div>

      <div
        style={{
          width: 492,
          backgroundColor: "rgba(17,17,17,0.95)",
          border: `4px solid ${NBE_COLORS.red}`,
          padding: "24px 28px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.46)",
          transform: `translateY(${((1 - rightP) * 26).toFixed(1)}px) rotate(0.5deg)`,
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
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 2.2,
            color: "#FFFFFF",
          }}
        >
          EXHIBITION ONLY
        </div>
        <SplitFlapCounterNBE
          label="OFFICIAL TAG → OPEN GRAY MARKET"
          fromValue="$10,050"
          toValue="$30,000+"
          flipFrame={12}
          flipDuration={14}
          tone="ink"
          width={428}
          fontSize={62}
        />
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 32, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.04 }}>
          Why turning away your cash makes the brand richer.
        </div>
      </div>
    </div>
  );
};

export const Ep22Ch01ColdOpen: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 32 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[6].startFrame + 10, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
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
        silenceDips={[{ startFrame: B3.startFrame - 16, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: exhibition_only_hook (0..838) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_01_watch_green.mp4"
          mode="fullbleed"
          kicker="EVERYDAY PARADOX · TRACK 2 PRIMARY AUDIT"
          brightness={1.06}
        >
          <PriceTagParadoxSplit />
          <ContrastPenTag
            text="Walk in ready to pay $10,050 — they still say no!"
            left={88}
            bottom={84}
            fontSize={40}
            startFrame={12}
            tone="ink"
          />
          <SourceBadge tag="2026 MSRP" text="Rolex US Retail List (Jan 2026)" right={88} bottom={84} dark />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={11}>
            <SafeKicker label="THE BOUTIQUE PARADOX · WALK-IN AUDIT" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1050 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                Dressed Sharp. Cash Ready.{" "}
                <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Still</span>
                </RedPenWrap>{" "}
                Refused.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26, lineHeight: 1.06 }}>
                Point straight at the glowing steel diver — and watch the velvet curtain drop!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="SUBMARINER NO-DATE" sub="Official Jan 2026 US tag" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color="#FFFFFF">
                  <span>$10,050</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep22/steel_watch_cutout.png"
              tag="DISPLAY STATUS: LOCKED"
              caption="Boutique showcases glow with steel sports models reserved strictly for display."
              left={88}
              bottom={132}
              width={650}
            />
            <SourceBadge tag="REF. 124060" text="Rolex Submariner No-Date · US Retail Sheet" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_04_cash_fan.mp4"
          mode="fullbleed"
          kicker="RETAIL COUNTER · CASH ON THE MARBLE"
          badgeText="NOT FOR SALE TODAY"
          badgeSub="Polite smile, sparkling water — and a tiny green-velvet placard."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep22/watch_box_cutout.png"
            label="EXHIBITION ONLY"
            sublabel="Touch it — can't buy it!"
            position="top-right"
            startFrame={8}
            durationFrames={88}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={14}>
            <SafeKicker label="THE TWO-WORD PLACARD BEHIND THE GLASS" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep22/watch_box_cutout.png"
              backgroundWord="LOCKED"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={540}
              rotationDeg={-3}
              startFrame={4}
            />
            <ContrastPenTag
              text="The watch sits inches away — still strictly off limits!"
              left={88}
              bottom={84}
              fontSize={38}
              tone="ink"
              startFrame={10}
            />
            <SourceBadge tag="BOUTIQUE POLICY" text="Display-Only Steel Sports Policy (2021–2026)" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_08_diamond_rings.mp4"
          mode="fullbleed"
          kicker="LUXURY SHOWROOM · POLITE REJECTION"
          badgeText="INTEREST CARD FILED"
          badgeSub="Name logged on a tablet, handshake at the door, straight back to the sidewalk."
        >
          <BrollRedMarkerSpotNBE
            x={980}
            y={300}
            width={420}
            height={170}
            label="Zero guaranteed call!"
            startFrame={12}
            durationFrames={84}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={16}>
            <SafeKicker label="THE RETAIL REJECTION LOOP" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Real Money in Your Pocket.{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Zero</span>
                </RedPenWrap>{" "}
                Watch on Your Wrist.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                They shake your hand, file an &ldquo;interest card,&rdquo; and send you back outside!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="WALK-IN ALLOCATION" sub="Name filed — no delivery date" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>0 SOLD</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/queue_dispenser_cutout.png"
              tag="NO NUMBERED TICKET"
              caption="An interest card is a sales lead — never a first-come guaranteed order."
              left={88}
              bottom={132}
              width={650}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={17}>
            <SafeKicker label="FORENSIC WALK-IN RECEIPT" tone="ink" />
            <ThermalReceipt
              header="AUTHORIZED BOUTIQUE VISIT"
              subHeader="STEEL SUBMARINER WALK-IN"
              items={[
                { label: "SPARKLING WATER", price: "$0.00" },
                { label: "TRY-ON DISPLAY PIECE", price: "EXHIBITION" },
                { label: "INTEREST CARD FILED", price: "NO ETA" },
                { label: "CASH ACCEPTED TODAY", price: "$0.00" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-45}
              x={88}
              y={214}
              width={810}
              rotationDeg={-1.0}
              footer="STEP OUTSIDE THE DOOR — AND CHECK YOUR PHONE"
            />
            <div style={{ position: "absolute", right: 88, top: 246 }}>
              <HeroMetricCard tag="STEP OUTSIDE" sub="Hundreds unworn online right now!" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>ONLINE</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_05_cash_count.mp4"
          mode="fullbleed"
          kicker="CASH READY · ZERO INVENTORY SOLD"
          badgeText="BACK ON THE SIDEWALK"
          badgeSub="Meanwhile, independent resellers ship the exact same watch overnight."
        >
          <BrollFloatingStatChartNBE
            title="BOUTIQUE VS RESALE ACCESS"
            unitLabel="STEEL MODELS"
            bars={[
              { label: "Boutique Walk-In", value: 8, displayValue: "WAITLIST" },
              { label: "Online Gray Market", value: 92, displayValue: "OVERNIGHT", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={10}
            durationFrames={84}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: gray_market_flip (838..1357) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep22/broll/broll_06_phone_browse.mp4"
            mode="fullbleed"
            kicker="SECONDARY MARKET · CHRONO24 AUDIT"
            badgeText="HUNDREDS READY TONIGHT"
            badgeSub="Unworn steel Submariners and Daytonas ship overnight — at steep markups."
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep22/steel_watch_cutout.png"
              label="UNWORN STOCK"
              sublabel="Thousands above MSRP!"
              position="top-right"
              startFrame={10}
              durationFrames={104}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={22}>
            <SafeKicker label="RETAIL STICKER VS OPEN MARKET (2026)" tone="red" />
            <PnLStatement
              filingTag="2026 US MSRP VS CHRONO24 / WATCHCHARTS BENCHMARKS"
              title="The Instant Steel Resale Gap"
              period="JANUARY–JUNE 2026 MARKET AUDIT"
              unitNote="(USD per watch)"
              valueColLabel="PRICE"
              pctColLabel="SPREAD"
              rows={[
                { label: "Submariner No-Date (124060) Retail", value: "$10,050", pct: "BOUTIQUE" },
                { label: "Submariner No-Date Gray Market", value: "$12,700+", pct: "+26% GAP", highlightRed: true },
                { label: "Cosmograph Daytona Steel Retail", value: "$16,900", pct: "BOUTIQUE" },
                { label: "Cosmograph Daytona Gray Market", value: "$30,000+", pct: "+78% GAP", highlightRed: true, isTotal: true },
              ]}
              circleRowIndex={3}
              circleStartFrame={12}
              startFrame={-24}
              x={88}
              y={212}
              width={1120}
              footnote="Independent market-tracker ranges (Chrono24 / WatchCharts 2026) vs official Jan 2026 US retail prices."
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="RESELLER SPREAD"
              caption="Steel Daytonas trade nearly double official retail the moment they leave the safe."
              right={88}
              bottom={116}
              width={540}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={23}>
            <SafeKicker label="THE DAYTONA PRICE SPLIT" tone="ink" />
            <MarkerSplitBar
              title="Cosmograph Daytona Steel (126500LN): Retail vs. Gray Spread"
              subtitle="OFFICIAL JAN 2026 US MSRP ($16,900) VS OPEN MARKET ($30,000+)"
              segments={[
                { label: "Official Rolex MSRP ($16,900)", value: 56, displayValue: "$16,900" },
                { label: "Secondary Market Spread (+$13,100+)", value: 44, displayValue: "+$13.1K+", isRed: true },
              ]}
              x={88}
              y={236}
              width={1744}
              height={380}
              startFrame={-28}
            />
            <SourceBadge tag="WATCHCHARTS" text="Jan 2026 US MSRP vs Secondary Benchmarks" left={88} bottom={84} />
            <ContrastPenTag text="Nearly 2× retail — straight to third-party flippers!" right={88} bottom={84} fontSize={36} tone="red" startFrame={8} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_02_watch_gears.mp4"
          mode="fullbleed"
          kicker="THE MYTH OF TINY HANDCRAFTED VOLUME"
          badgeText="WAIT A SECOND..."
          badgeSub="Most shoppers assume Rolex builds only a tiny handful of watches a year."
        >
          <ContrastPenTag
            text="Hold on — Rolex isn't a tiny cottage workshop!"
            left={88}
            bottom={84}
            fontSize={42}
            tone="red"
            startFrame={10}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: scale_contradiction (1357..2264) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={31}>
              <SafeKicker label="INDUSTRIAL SCALE · ANALYST ESTIMATE (2025)" tone="ink" />
              <ComparisonScaleBoard
                leftEyebrow="ESTIMATED ROLEX 2025 OUTPUT"
                leftValue={1.15}
                leftSuffix="M"
                leftDecimals={2}
                leftSub="Watches built in 2025 (~3,150 every single day)"
                unitCount={72}
                unitShape="coin"
                rightEyebrow="BOUTIQUE REALITY"
                rightStat="LOCKED"
                rightSub="Cases stay 'Exhibition Only' worldwide"
                rightCutoutSrc="media/ep22/steel_watch_cutout.png"
                startFrame={-12}
                slamFrame={16}
                y={178}
                height={740}
              />
              <SourceBadge tag="MORGAN STANLEY" text="Morgan Stanley & LuxeConsult Swiss Watch Report (Feb 2026)" left={88} bottom={62} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_11_geneva_bridge.mp4"
          mode="fullbleed"
          kicker="GENEVA, SWITZERLAND · HOROLOGY TITAN"
          badgeText="CHF 11.0 BILLION"
          badgeSub="Estimated 2025 wholesale revenue — largest luxury watchmaker on earth."
        >
          <BrollFloatingStatChartNBE
            title="2025 WHOLESALE REVENUE (EST.)"
            unitLabel="CHF BILLIONS"
            bars={[
              { label: "Rolex", value: 11.0, displayValue: "11.0B", isRed: true },
              { label: "Cartier", value: 3.49, displayValue: "3.5B" },
              { label: "Omega", value: 2.2, displayValue: "2.2B" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={8}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={33}>
            <SafeKicker label="THE SCALE CONTRADICTION · 2025 LEDGER" tone="red" />
            <ThermalReceipt
              header="ROLEX SCALE ESTIMATE (2025)"
              subHeader="MORGAN STANLEY / LUXECONSULT"
              items={[
                { label: "ANNUAL PRODUCTION", price: "~1.15M UNITS" },
                { label: "WHOLESALE REVENUE", price: "CHF 11.0B" },
                { label: "SWISS VALUE SHARE", price: "~33% TOTAL" },
                { label: "WALK-IN CASH ACCEPTED", price: "REFUSED" },
              ]}
              circleIndex={3}
              circleStartFrame={10}
              printStartFrame={-45}
              x={88}
              y={214}
              width={810}
              rotationDeg={-0.8}
              footer="THIRD-PARTY ANALYST ESTIMATES · ROLEX IS PRIVATELY HELD"
            />
            <div style={{ position: "absolute", right: 88, top: 238 }}>
              <HeroMetricCard tag="EST. WHOLESALE (2025)" sub="Larger than next 3 rivals combined" accent="red" width={490}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>11B CHF</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="TRACK 2" text="Morgan Stanley & LuxeConsult (Feb 2026)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_12_lake_geneva.mp4"
          mode="fullbleed"
          kicker="THE CENTRAL ECONOMIC MYSTERY"
          badgeText="WHY REFUSE MONEY?"
          badgeSub="Why let resellers pocket massive spreads and keep official cases locked?"
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep22/cpo_wax_seal_cutout.png"
            label="TRUST VAULT"
            sublabel="Even resale gets captured!"
            position="top-right"
            startFrame={10}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={35}>
            <SafeKicker label="THE ROADMAP OF TODAY'S AUDIT" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.04 }}>
                Auditing Luxury&apos;s Most Famous{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Waitlist</span>
                </RedPenWrap>{" "}
                Machine.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Nobel pricing math, a Swiss charity owner, and a booming certified used vault!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="FORENSIC BREAKDOWN" sub="Pricing · Ownership · Resale" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>3 GEARS</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep22/cpo_wax_seal_cutout.png"
              tag="CERTIFIED PRE-OWNED"
              caption="How Geneva turned scarcity, dealers, and used-watch authentication into one engine."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={36}>
            <SafeKicker label="EPISODE ARCHITECTURE · 3 REINFORCING PILLARS" tone="ink" />
            <MarkerFlowDiagram
              title="The Three Engines of the Rolex Scarcity Machine"
              subtitle="EVERY GEAR PROTECTS LONG-RUN PRESTIGE WITHOUT EVER DISCOUNTING"
              layout="horizontal"
              nodes={[
                { id: "n1", label: "1. Nobel Pricing", sub: "Underprice to keep queues", isRed: false },
                { id: "n2", label: "2. Swiss Charity", sub: "Zero Wall St. pressure", isRed: true },
                { id: "n3", label: "3. RCPO Vault", sub: "+23–30% trust markup", isRed: true },
              ]}
              edges={[
                { from: "n1", to: "n2", label: "DISCIPLINE" },
                { from: "n2", to: "n3", label: "RESALE", isRed: true },
              ]}
              x={88}
              y={212}
              width={1744}
              height={620}
              startFrame={-12}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_03_gold_movement.mp4"
          mode="fullbleed"
          kicker="CHAPTER 01 COMPLETE · OPENING THE LEDGER"
          badgeText="AUDIT IN PROGRESS"
          badgeSub="First stop: why Economics 101 fails completely at the boutique door."
        >
          <ForensicStamp
            topLabel="TRACK 2 · PRIMARY ARCHIVES"
            text="WAITLIST AUDIT"
            subLabel="BECKER · WOSG · FONDATION · RCPO"
            x={1040}
            y={230}
            width={740}
            rotationDeg={-4}
            startFrame={10}
          />
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
