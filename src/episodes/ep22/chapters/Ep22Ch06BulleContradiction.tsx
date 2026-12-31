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
import { RiskAuditCard } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep22Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp22Chapter, sliceSubShots } from "./chapterHelpers";

const CH06 = getEp22Chapter("ch06");
const B1 = getBeat(CH06, "artificial_scarcity_myth"); // 0..755 (755f)
const B2 = getBeat(CH06, "bulle_factory_audit"); // 755..1414 (659f)
const B3 = getBeat(CH06, "bubble_crash_warning"); // 1414..2047 (633f)
const B4 = getBeat(CH06, "msrp_ratchet"); // 2047..2644 (597f)

const S1 = sliceSubShots(B1, 130); // 6 shots: [126, 126, 126, 126, 126, 125]
const S2 = sliceSubShots(B2, 135); // 5 shots: [132, 132, 132, 132, 131]
const S3 = sliceSubShots(B3, 130); // 5 shots: [127, 127, 127, 126, 126]
const S4 = sliceSubShots(B4, 125); // 5 shots: [120, 120, 119, 119, 119]

/**
 * 8 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](126, broll_16_swiss_valley) + S1[3](126, broll_03_gold_movement)
 * + S2[0](132, broll_15_swiss_alps_train) + S2[3](132, broll_02_watch_gears)
 * + S3[0](127, broll_07_bright_desk) + S3[3](126, broll_04_cash_fan)
 * + S4[1](120, broll_09_gold_rings) + S4[4](119, broll_14_pocket_watches) = 1008f (38.1% of 2644f).
 */
export const brollDurationFrames = 1008;

export const Ep22Ch06BulleContradiction: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        bgmMode="master"
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 16, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: artificial_scarcity_myth (0..755) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_16_swiss_valley.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · THE STEELMAN COUNTER-EVIDENCE"
          badgeText="HOLD ON · WESTERN SWITZERLAND"
          badgeSub="Before calling every waitlist pure theater — look at the concrete pouring in Bulle."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep22/steel_watch_cutout.png"
            label="CHF 1B+ CAMPUS"
            sublabel="Opening 2029!"
            position="top-right"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={602}>
            <SafeKicker label="OFFICIAL ROLEX PUBLIC STATEMENT · SEPT 2021" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="ROLEX SA · RARE OFFICIAL PUBLIC STATEMENT"
              filingMeta="RELEASED SEPTEMBER 2021 · RESPONDING TO GLOBAL SHORTAGE CRITICS"
              excerptLines={[
                {
                  text: "“The scarcity of our products is not a strategy on our part. Our current",
                  highlightPhrase: "not a strategy on our part",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "production cannot meet existing demand in an exhaustive way — at least not",
                  highlightPhrase: "cannot meet existing demand",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
                {
                  text: "without reducing the quality, durability, and finishing standards of our watches.”",
                },
              ]}
              marginNote="Skeptics laughed — until permits dropped!"
              x={140}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="SEPT 2021" text="Rolex Official Statement via Yahoo Finance / Hodinkee" left={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={603}>
            <SafeKicker label="THE REAL MANUFACTURING BOTTLENECK" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1030 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                You Can&apos;t Double{" "}
                <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>In-House</span>
                </RedPenWrap>{" "}
                Swiss Watchmaking Overnight.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                Every movement, case, and bracelet demands certified specialists trained for years!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="INTEGRATED FACTORY" sub="Movements · cases · gold foundry" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color="#FFFFFF">
                  <span>IN-HOUSE</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep22/steel_watch_cutout.png"
              tag="CERTIFICATION LAG"
              caption="Training master horologists and custom CNC precision lines takes multi-year lead times."
              left={88}
              bottom={132}
              width={680}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_03_gold_movement.mp4"
          mode="fullbleed"
          kicker="MECHANICAL PRECISION · ZERO OUTSOURCING"
          badgeText="YEARS TO CERTIFY"
          badgeSub="Every escapement, hairspring, and bracelet link faces microscopic tolerance checks."
        >
          <BrollRedMarkerSpotNBE
            x={940}
            y={310}
            width={450}
            height={165}
            label="Trained specialists take years!"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={605}>
            <SafeKicker label="THE PHYSICAL EVIDENCE · CANTON OF FRIBOURG" tone="ink" />
            <RiskAuditCard
              index="01"
              tag="CAPITAL COMMITMENT"
              title="CHF 1+ Billion Campus"
              metric="CHF 1B+"
              explanation="Estimated factory buildout in Bulle, Switzerland — real concrete, not PR fluff."
              x={88}
              y={236}
              width={548}
              accent
              startFrame={4}
            />
            <RiskAuditCard
              index="02"
              tag="FACTORY FOOTPRINT"
              title="Massive Horology Hub"
              metric="288,000 m²"
              explanation="Sprawling new manufacturing complex backed by 3 interim production workshops."
              x={686}
              y={236}
              width={548}
              startFrame={14}
            />
            <RiskAuditCard
              index="03"
              tag="WORKFORCE & TIMELINE"
              title="2,000+ Specialists"
              metric="2029 OPEN"
              explanation="Long-horizon hiring and apprentice watchmaker expansion already underway."
              x={1284}
              y={236}
              width={548}
              startFrame={24}
            />
            <SourceBadge tag="ROLEX OFFICIAL" text="rolex.com/watchmaking/a-unique-approach/bulle" left={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={606}>
            <SafeKicker label="THE CAPITAL REALITY CHECK" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Skeptics Laughed — Until Real{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Construction</span>
                </RedPenWrap>{" "}
                Permits Hit Fribourg.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Nobody drops CHF 1 billion on factory land just to starve their own floor forever!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="BULLE CAMPUS" sub="2,000+ workers · opening 2029" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>CHF 1B+</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="MULTI-YEAR EXPANSION"
              caption="Plus three interim production sites (including Romont) bridging capacity before 2029."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: bulle_factory_audit (755..1414) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep22/broll/broll_15_swiss_alps_train.mp4"
            mode="fullbleed"
            kicker="BULLE, SWITZERLAND · CHF 1 BILLION BUILDOUT"
            badgeText="2,000+ NEW JOBS"
            badgeSub="Real estate, precision tooling, and apprentice watchmakers scaling into 2029."
          >
            <BrollFloatingStatChartNBE
              title="BULLE FACTORY SPEC"
              unitLabel="OFFICIAL PLAN"
              bars={[
                { label: "Investment", value: 100, displayValue: "CHF 1B+", isRed: true },
                { label: "Staff Target", value: 82, displayValue: "2,000+" },
                { label: "Floor Area", value: 92, displayValue: "288K m²" },
              ]}
              position="top-right"
              tone="ink"
              startFrame={8}
              durationFrames={110}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={612}>
            <SafeKicker label="THE INVESTMENT SCALE · REAL CAPACITY" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="BULLE MANUFACTURE INVESTMENT"
              leftValue={1.0}
              leftPrefix="CHF "
              leftSuffix="B+"
              leftDecimals={1}
              leftSub="288,000 m² floor space · 2,000+ workers · 2029 target"
              unitCount={64}
              unitShape="box"
              rightEyebrow="WHY SO SLOW?"
              rightStat="8 YRS"
              rightSub="From 2021 shortage statement to 2029 ribbon-cutting"
              rightCutoutSrc="media/ep22/watch_box_cutout.png"
              startFrame={-10}
              slamFrame={16}
              y={178}
              height={740}
            />
            <SourceBadge tag="BULLE 2029" text="Rolex Official Manufacture Announcement (Canton of Fribourg)" left={88} bottom={62} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={613}>
            <SafeKicker label="THE CRITICAL ECONOMIC QUESTION" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1030 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                If Demand Exploded, Why Expand So{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Slowly?</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                Look at what happened to the 2022 watch bubble one year after the peak!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="2022–2023 COOLDOWN" sub="Peak steel hype slid 30–50%!" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>−40%</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep22/steel_watch_cutout.png"
              tag="WHIPLASH RISK"
              caption="Pandemic stimulus and crypto windfalls created a temporary spike — not permanent demand."
              left={88}
              bottom={132}
              width={680}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_02_watch_gears.mp4"
          mode="fullbleed"
          kicker="DISCIPLINED CAPACITY · ZERO PANIC"
          badgeText="NEVER OVERBUILD"
          badgeSub="Building permanent Swiss factories for temporary crypto hype is a fatal trap."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={615}>
            <SafeKicker label="THE 2022 WATCH BUBBLE STRESS TEST" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 210 }}>
              <StagedMarkerLineChart
                title="Steel Daytona Secondary Bubble vs. Official Retail Sticker (2020–2026)"
                subtitle="GRAY MARKET ROCKETED PAST $50,000 IN MARCH 2022 — THEN SLID SHARPLY AS HYPE COOLED"
                surface="cream"
                width={1720}
                height={660}
                maxValue={58}
                calloutText="Peak >$50K (Mar 2022) → cooled sharply!"
                calloutFrame={48}
                series={[
                  {
                    name: "Official US MSRP ($K)",
                    isRed: false,
                    revealStartFrame: 4,
                    revealDurationFrames: 24,
                    points: [
                      { label: "2020", value: 13.15, displayValue: "$13.2K" },
                      { label: "Mar '22", value: 14.55, displayValue: "$14.6K" },
                      { label: "2023", value: 14.8, displayValue: "$14.8K" },
                      { label: "2025", value: 16.0, displayValue: "$16.0K" },
                      { label: "Jan '26", value: 16.9, displayValue: "$16.9K" },
                    ],
                  },
                  {
                    name: "Gray Market Daytona ($K)",
                    isRed: true,
                    revealStartFrame: 18,
                    revealDurationFrames: 36,
                    points: [
                      { label: "2020", value: 24.0, displayValue: "$24K" },
                      { label: "Mar '22", value: 51.0, displayValue: "$50K+" },
                      { label: "2023", value: 33.0, displayValue: "$33K" },
                      { label: "2025", value: 31.5, displayValue: "$31.5K" },
                      { label: "Jan '26", value: 31.0, displayValue: "$31K" },
                    ],
                  },
                ]}
              />
            </div>
            <SourceBadge tag="TRACKER" text="Grailr / WatchCharts / Chrono24 Historical Daytona Spread (2020–2026)" left={88} bottom={62} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: bubble_crash_warning (1414..2047) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep22/broll/broll_07_bright_desk.mp4"
            mode="fullbleed"
            kicker="MARCH 2022 PEAK · SPECULATIVE MANIA"
            badgeText="PAST $50,000"
            badgeSub="Stimulus cash and crypto windfalls pushed steel Daytonas past 3× official retail."
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/cash_brick_cutout.png"
              label="2022 BUBBLE PEAK"
              sublabel="3× retail — then slid!"
              position="top-right"
              startFrame={10}
              durationFrames={104}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={622}>
            <SafeKicker label="THE OVER-EXPANSION TRAP ROLEX DODGED" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1030 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.04 }}>
                Flood Boutiques Near the{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>2022 Peak</span>
                </RedPenWrap>{" "}
                — Get Buried in Unsold Stock.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                The moment speculative hype cooled off, panicked brands ate brutal inventory gluts!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="DAYTONA PEAK (2022)" sub="Before core steel slid sharply" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>$50K+</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep22/watch_box_cutout.png"
              tag="INVENTORY DISCIPLINE"
              caption="Slow expansion kept every boutique clean when the 2023–2024 watch pullback hit."
              left={88}
              bottom={132}
              width={680}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={623}>
            <SafeKicker label="THE STEADY PRICE RATCHET · JAN 1, 2026" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 880 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 70, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.05 }}>
                Instead of Floods, Rolex Runs a{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>One-Way</span>
                </RedPenWrap>{" "}
                Price Ratchet.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: NBE_COLORS.red, marginTop: 24 }}>
                Jan 2026 nudged steel stickers ~5% higher — crossing $10,000 for the first time!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 236 }}>
              <SplitFlapCounterNBE
                label="SUBMARINER NO-DATE (DEC '25 → JAN '26)"
                fromValue="$9,500"
                toValue="$10,050"
                flipFrame={18}
                flipDuration={14}
                tone="red"
                width={580}
                fontSize={86}
              />
            </div>
            <SourceBadge tag="JAN 2026" text="Rolex Official US Retail Increase (+5.8% on ref. 124060)" left={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_04_cash_fan.mp4"
          mode="fullbleed"
          kicker="CAPTURING THE SPREAD STEADILY"
          badgeText="OVER $10,000 MSRP"
          badgeSub="Gradual list-price hikes capture resale spread without snapping demand."
        >
          <BrollFloatingStatChartNBE
            title="JAN 2026 US MSRP BUMPS"
            unitLabel="OFFICIAL USD"
            bars={[
              { label: "Sub No-Date", value: 10.05, displayValue: "$10,050", isRed: true },
              { label: "GMT Pepsi", value: 12.0, displayValue: "$12,000" },
              { label: "Steel Daytona", value: 16.9, displayValue: "$16,900", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={8}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={625}>
            <SafeKicker label="THE GOLD VS STEEL REALITY" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.04 }}>
                Steel Trades{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Above</span>
                </RedPenWrap>{" "}
                Retail — Plenty of Solid Gold Drops Below!
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Never confuse steel sports hype with every watch inside the catalog!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="JAN 2026 STEEL HIKE" sub="Core steel list prices nudged up" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>~+5%</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep22/steel_watch_cutout.png"
              tag="CATALOG REALITY"
              caption="Many solid gold references lose value the moment you carry them out of the store."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: msrp_ratchet (2047..2644) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={631}>
              <SafeKicker label="JANUARY 2026 US RETAIL RECEIPT" tone="ink" />
              <ThermalReceipt
                header="JAN 2026 ROLEX PRICE RATCHET"
                subHeader="STEEL HYPE VS SOLID GOLD REALITY"
                items={[
                  { label: "SUBMARINER NO-DATE", price: "$9.5K → $10,050" },
                  { label: "STEEL DAYTONA MSRP", price: "$16.0K → $16,900" },
                  { label: "SOLID GOLD DAY-DATE 40", price: "BELOW RETAIL USED" },
                  { label: "OFFICIAL CLEARANCE SALES", price: "0.0% EVER" },
                ]}
                circleIndex={3}
                circleStartFrame={10}
                printStartFrame={-45}
                x={88}
                y={214}
                width={840}
                rotationDeg={-0.9}
                footer="NEVER CHEAPEN THE CROWN ON YOUR WRIST"
              />
              <div style={{ position: "absolute", right: 88, top: 238 }}>
                <HeroMetricCard tag="CLEARANCE RACK" sub="Zero crowns discounted — ever" accent="red" width={480}>
                  <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                    <span>ZERO</span>
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_09_gold_rings.mp4"
          mode="fullbleed"
          kicker="SOLID GOLD REALITY · BELOW RETAIL PRE-OWNED"
          badgeText="NOT EVERY ROLEX SPIKES"
          badgeSub="Gold and dress references frequently trade below official MSRP pre-owned."
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={633}>
            <SafeKicker label="THE ONE-WAY PRICE RATCHET · ZERO CLEARANCE" tone="ink" />
            <MarkerWaterfallChart
              title="How Rolex Captures Spread Steadily Without Ever Discounting"
              subtitle="SUBMARINER NO-DATE (124060) OFFICIAL US MSRP BRIDGE (2024 → JAN 2026)"
              steps={[
                { label: "2024 MSRP", delta: 9.1, displayValue: "$9,100", kind: "start" },
                { label: "Jan '25 Bump", delta: 0.4, displayValue: "+$400", kind: "positive" },
                { label: "Jan '26 (+5.8%)", delta: 0.55, displayValue: "+$550", kind: "positive", isRed: true },
                { label: "Clearance Cuts", delta: 0.0, displayValue: "$0 EVER", kind: "negative" },
                { label: "2026 Sticker", delta: 10.05, displayValue: "$10,050", kind: "total", isRed: true },
              ]}
              x={88}
              y={212}
              width={1720}
              height={640}
              startFrame={-14}
            />
            <SourceBadge tag="ONE-WAY RATCHET" text="Rolex Official US Retail History · Zero Clearance Markdowns" left={88} bottom={62} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={634}>
            <SafeKicker label="THE TWO TRUTHS COMBINED" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 1744 }}>
              <div style={{ display: "flex", gap: 36 }}>
                <div style={{ flex: 1, backgroundColor: "#FFFFFF", border: `3.5px solid ${NBE_COLORS.ink}`, borderTop: `10px solid ${NBE_COLORS.ink}`, padding: "28px 32px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>TRUTH 01 · REAL CONSTRAINTS</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 10 }}>CHF 1B+ BULLE FACTORY</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 14, lineHeight: 1.35 }}>
                    Hand-finished Swiss movements truly take years of specialist training and tooling to scale safely.
                  </div>
                </div>
                <div style={{ flex: 1, backgroundColor: NBE_COLORS.ink, border: `3.5px solid ${NBE_COLORS.red}`, borderTop: `10px solid ${NBE_COLORS.red}`, padding: "28px 32px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>TRUTH 02 · DELIBERATE DISCIPLINE</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 700, color: "#FFFFFF", marginTop: 10 }}>NEVER FLOOD THE PEAK</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(255,255,255,0.88)", marginTop: 14, lineHeight: 1.35 }}>
                    Refusing to chase speculative bubbles lets Rolex ratchet retail stickers upward without ever discounting.
                  </div>
                </div>
              </div>
            </div>
            <SourceBadge tag="SYNTHESIS" text="Real Craft Bottleneck + Patient Capital Discipline" left={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep22/broll/broll_14_pocket_watches.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 NEXT · ZOOMING OUT GLOBALLY"
          badgeText="TRACE EVERY LINK"
          badgeSub="From Geneva and Bienne to Paris, London, New York, Dubai, Hong Kong, and Tokyo."
        />
      </Sequence>
    </AbsoluteFill>
  );
};
