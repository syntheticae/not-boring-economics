import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  DarkLedgerGrid,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep18Ui";
import { buildBeatSfx, getBeat, getEp18Chapter, sliceSubShots } from "./chapterHelpers";

const CH01 = getEp18Chapter("ch01");
const B1 = getBeat(CH01, "uhi_promise_hook"); // 0..649 (649f)
const B2 = getBeat(CH01, "factory_abundance_vs_sand"); // 649..1085 (436f)
const B3 = getBeat(CH01, "shoreline_bottleneck_roadmap"); // 1085..1898 (813f)

const S1 = sliceSubShots(B1, 130); // 5 shots: [130, 130, 130, 130, 129]
const S2 = sliceSubShots(B2, 115); // 4 shots: [109, 109, 109, 109]
const S3 = sliceSubShots(B3, 138); // 6 shots: [136, 136, 136, 135, 135, 135]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](130, broll_01_coast_aerial) + S1[3](130, broll_04_robot_arm)
 * + S2[1](109, broll_05_factory_line) + S3[0](136, broll_07_california_sand)
 * + S3[4](135, broll_12_coastal_hourglass) = 640f (33.7% of 1898f).
 */
export const brollDurationFrames = 640;

/** Opening Archetype: CounterintuitiveNumberReveal — $0.00 AI Factory Paycheck vs. 21.0-Year Waterfront Waitlist on 0–4.3s sunlit Malibu coast B-roll. */
const CounterintuitiveNumberOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leftP = spring({ frame, fps, config: { damping: 14, stiffness: 215, mass: 0.78 } });
  const rightP = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 225, mass: 0.74 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 188,
        display: "flex",
        alignItems: "stretch",
        justifyContent: "space-between",
        gap: 40,
        zIndex: 32,
      }}
    >
      {/* Left: $0.00 Post-AI Paycheck & Factory Goods Card */}
      <div
        style={{
          flex: 1.04,
          backgroundColor: "rgba(253,253,251,0.97)",
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `14px solid ${NBE_COLORS.ink}`,
          padding: "24px 30px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.44)",
          transform: `translateY(${((1 - leftP) * 30).toFixed(1)}px) rotate(-0.7deg)`,
          opacity: Math.min(1, leftP * 1.6),
          display: "flex",
          alignItems: "center",
          gap: 22,
        }}
      >
        <Img
          src={staticFile("media/ep18/beach_house_cutout.png")}
          style={{
            width: 190,
            height: 152,
            objectFit: "contain",
            flexShrink: 0,
            filter: "drop-shadow(0 16px 24px rgba(17,17,17,0.28))",
          }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.7, color: NBE_COLORS.muted, marginBottom: 18 }}>
            POST-AI FACTORY PAYCHECK
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 98, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginBottom: 14 }}>
            $0.00
          </div>
          <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 36, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
            Robots print goods near free — wages & savings disappear!
          </div>
        </div>
      </div>

      {/* Right: 21.0-Year Waterfront Queue Paradox Slab */}
      <div
        style={{
          flex: 1.12,
          backgroundColor: "rgba(17,17,17,0.95)",
          border: `4px solid ${NBE_COLORS.red}`,
          borderTop: `14px solid ${NBE_COLORS.red}`,
          padding: "24px 30px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.46)",
          transform: `translateY(${((1 - rightP) * 28).toFixed(1)}px) rotate(0.8deg)`,
          opacity: Math.min(1, rightP * 1.6),
          display: "flex",
          alignItems: "center",
          gap: 22,
        }}
      >
        <Img
          src={staticFile("media/ep18/queue_dispenser_cutout.png")}
          style={{
            width: 158,
            height: 196,
            objectFit: "contain",
            flexShrink: 0,
            filter: "drop-shadow(0 16px 26px rgba(0,0,0,0.45))",
          }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.7, color: "rgba(255,255,255,0.88)", marginBottom: 32 }}>
            PRIME WATERFRONT WAITLIST PRICE
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 94, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginBottom: 16 }}>
            <RedPenWrap mode="circle" startFrame={10} padX={15} padY={11} color={NBE_COLORS.red}>
              <span>21.0 YRS</span>
            </RedPenWrap>
          </div>
          <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 35, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.04 }}>
            Pay two decades of youth in line!
          </div>
        </div>
      </div>
    </div>
  );
};

export const Ep18Ch01ColdOpen: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 34 },
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc={CH01.bgmSrc}
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.1}
        bgmOutroVol={0.18}
        silenceDips={[
          { startFrame: 633, endFrame: 649, fadeFrames: 5 },
          { startFrame: 1069, endFrame: 1085, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: uhi_promise_hook (0..649) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_01_coast_aerial.mp4"
            mode="fullbleed"
            kicker="THOUGHT EXPERIMENT FORENSICS · POST-ABUNDANCE RATIONING AUDIT"
          />
          <CounterintuitiveNumberOpen />
          <ContrastPenTag
            text="If AI crashes factory costs to $0, who gets the Malibu beach house?"
            left={88}
            bottom={114}
            fontSize={44}
            tone="ink"
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={11}>
            <SafeKicker label="SILICON VALLEY'S UNIVERSAL ABUNDANCE FORECAST" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="VIVATECH PARIS (MAY 23, 2024) & WORLD ECONOMIC FORUM DAVOS (JAN 2026)"
              filingMeta="ELON MUSK · POST-LABOR & UNIVERSAL HIGH INCOME THESIS"
              excerptLines={[
                { text: "\"Not universal basic income — it will likely be universal high income.\"" },
                {
                  text: "\"There will be no shortage of goods or services... you won't even need to save money.\"",
                  highlightPhrase: "no shortage of goods or services",
                  highlightColor: "red",
                  highlightFrame: 8,
                },
                {
                  text: "At Davos 2026: humanoid robots projected to outnumber humans and saturate all physical needs.",
                  highlightPhrase: "saturate all physical needs",
                  highlightColor: "red",
                  highlightFrame: 18,
                },
              ]}
              marginNote="Grant the premise 100% — then run the coastline audit!"
              startFrame={0}
              x={88}
              y={192}
              width={1180}
            />
            <div style={{ position: "absolute", right: 88, top: 268 }}>
              <HeroMetricCard tag="MATERIAL MARGINAL COST" sub="Solar + robots push goods near free!" accent="red" width={460}>
                ~$0.00
              </HeroMetricCard>
            </div>
            <SourceBadge tag="PRIMARY RECORD" text="VIVATECH KEYNOTE TRANSCRIPT (2024) · WEF DAVOS PANEL (JAN 2026)" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <DarkLedgerGrid />
            <MotionHold seed={12}>
              <SafeKicker label="THE POST-MONEY ASSUMPTION" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 224, width: 1040 }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 68, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.06 }}>
                  {"\"Once robots build everything for free, "}
                  <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                    <span>money itself becomes obsolete.</span>
                  </RedPenWrap>
                  {"\""}
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 28 }}>
                  No human paychecks. No price tags. Just tap an app and take delivery!
                </div>
              </div>
              <ThermalReceipt
                header="ABUNDANCE APP CHECKOUT"
                subHeader="POST-WAGE CONSUMER CART"
                items={[
                  { label: "Solar Megawatt-Hours", price: "$0.00" },
                  { label: "Robot-Harvested Groceries", price: "$0.00" },
                  { label: "Microchips & Laptops", price: "$0.00" },
                  { label: "Malibu Oceanfront Villa?", price: "ERROR" },
                ]}
                circleIndex={3}
                circleStartFrame={10}
                printStartFrame={-45}
                x={1240}
                y={205}
                width={560}
                rotationDeg={1.4}
              />
              <SourceBadge dark tag="THOUGHT EXPERIMENT" text="GRANT ZERO-COST FACTORIES — TEST FIXED GEOGRAPHY" left={88} bottom={64} />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_04_robot_arm.mp4"
            mode="fullbleed"
            kicker="24/7 AUTOMATED PRODUCTION · SOLAR + HUMANOID ROBOTS"
          />
          <div style={{ position: "absolute", right: 88, top: 236, zIndex: 32 }}>
            <HeroMetricCard tag="FACTORY OUTPUT CEILING" sub="Chips, food & prefab rooms scale without limit!" accent="light" width={480}>
              <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color={NBE_COLORS.red}>
                <span>∞ UNITS</span>
              </RedPenWrap>
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Grant the full sci-fi dream — zero human drudgery!" left={88} bottom={118} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={13}>
            <SafeKicker label="THE FRIDAY AFTERNOON COLLISION" tone="red" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep18/beach_house_cutout.png"
              backgroundWord="MALIBU"
              backgroundWordColor={NBE_COLORS.red}
              x={88}
              y={178}
              width={1060}
              height={740}
              cutoutWidth={520}
            />
            <div style={{ position: "absolute", right: 88, top: 266 }}>
              <HeroMetricCard tag="PACIFIC CARBON BEACH" sub="Who wakes up on the sand Saturday morning?" accent="ink" width={480}>
                1 DECK
              </HeroMetricCard>
            </div>
            <SourceBadge tag="MALIBU SHORELINE" text="21 MILES TOTAL COAST · ~1,200 RESIDENTIAL BEACHFRONT PARCELS" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: factory_abundance_vs_sand (649..1085) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.78} />
          <MotionHold seed={14}>
            <SafeKicker label="WHAT ROBOTS CAN PRINT vs. WHAT EARTH LOCKED IN" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 226, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 104, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96 }}>
                10 BILLION ROOMS INLAND.
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 104, fontWeight: 700, color: NBE_COLORS.ink, backgroundColor: "#FFFFFF", display: "inline-block", padding: "4px 18px", marginTop: 18, lineHeight: 0.98 }}>
                0 EXTRA INCHES OF COAST.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Automation multiplies objects — it never multiplies coordinates!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 224 }}>
              <HeroMetricCard tag="NEW PACIFIC SHORELINE" sub="Zero elasticity since the Ice Age!" accent="ink" width={460}>
                +0.0%
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep18/beach_house_cutout.png"
              tag="NOAA SHORELINE LOCK"
              caption="4,993 Lower-48 miles — fixed planetary boundary"
              width={460}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_05_factory_line.mp4"
            mode="fullbleed"
            kicker="INFINITE ASSEMBLY LINES vs. FINITE PLANETARY GEOMETRY"
          />
          <div style={{ position: "absolute", right: 88, top: 242, zIndex: 32 }}>
            <HeroMetricCard tag="MANHATTAN PENTHOUSES" sub="One Central Park skyline, one Courtside Row A!" accent="red" width={470}>
              FIXED
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Ten million families tap the app for one Malibu address!" left={88} bottom={118} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <DeskCameraCanvas
            worldWidth={1920}
            worldHeight={1080}
            keyframes={[
              { frame: 0, fx: 945, fy: 540, zoom: 1.01 },
              { frame: S2[2].durationFrames - 8, fx: 975, fy: 540, zoom: 1.03 },
            ]}
          >
            <PnLStatement
              filingTag="TRACK 3  ·  EMPIRICAL LEDGER"
              title="PLANETARY SUPPLY AUDIT · POST-AI ERA"
              period="ELASTIC FACTORY GOODS vs. POSITIONAL COORDINATES"
              x={104}
              y={204}
              width={1060}
              rows={[
                { label: "Solar Electricity & Compute Tokens", value: "∞ ELASTIC" },
                { label: "Prefab Inland Mansion Modules", value: "10,000,000,000" },
                { label: "Malibu Sandy Beachfront Parcels", value: "~1,200 LOTS", highlightRed: true },
                { label: "Game 7 Courtside Row A Seats", value: "110 SEATS", isTotal: true },
              ]}
              circleRowIndex={2}
              circleStartFrame={8}
            />
            <div style={{ position: "absolute", left: 1236, top: 246 }}>
              <HeroMetricCard tag="EXCESS DEMAND RATIO" sub="Millions click 'Reserve' at once!" accent="light" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>3,000:1</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="GEOMETRY LOCK" text="NOAA COASTAL SURVEY · LOS ANGELES COUNTY PARCEL ROLL" left={104} bottom={66} />
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={15}>
            <SafeKicker label="THE UNCOMFORTABLE LAW OF SCARCITY" tone="ink" />
            <MarkerSplitBar
              title="U.S. Households vs. Prime Sandy Oceanfront Lots"
              subtitle="134,000,000 HOUSEHOLDS (U.S. CENSUS) vs. ~45,000 SANDY LOTS (NOAA)"
              segments={[
                { label: "2,999 Excluded Families", value: 94, displayValue: "99.966%" },
                { label: "1 Beach Lot", value: 6, displayValue: "0.034%", isRed: true },
              ]}
              x={88}
              y={210}
              width={1160}
              height={420}
              startFrame={-18}
            />
            <div style={{ position: "absolute", right: 88, top: 252 }}>
              <HeroMetricCard tag="COASTAL LOT SHARE" sub="0.034% of American families fit!" accent="red" width={470}>
                0.034%
              </HeroMetricCard>
            </div>
            <SourceBadge tag="U.S. CENSUS & NOAA" text="134M HOUSEHOLDS · ~900 RESIDENTIAL SANDY MILES NATIONWIDE" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: shoreline_bottleneck_roadmap (1085..1898) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_07_california_sand.mp4"
            mode="fullbleed"
            kicker="KILLING DOLLAR PRICES NEVER KILLS RATIONING"
          />
          <div style={{ position: "absolute", right: 88, top: 238, zIndex: 32 }}>
            <HeroMetricCard tag="WHEN CASH IS BANNED" sub="A harsher currency takes over!" accent="ink" width={480}>
              4 WAYS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Abolishing dollars never abolishes rationing — it swaps currencies!" left={88} bottom={118} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={16}>
            <SafeKicker label="CURRENCY #1 · PAYING IN DECADES OF YOUR LIFE" tone="red" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep18/queue_dispenser_cutout.png"
              backgroundWord="QUEUE"
              backgroundWordColor={NBE_COLORS.red}
              x={88}
              y={174}
              width={1040}
              height={748}
              cutoutWidth={380}
            />
            <div style={{ position: "absolute", right: 88, top: 256 }}>
              <HeroMetricCard tag="STOCKHOLM INNERSTADEN" sub="894,592 people queued in 2026!" accent="light" width={490}>
                <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>21.0 YRS</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="BOSTADSFÖRMEDLINGEN" text="JAN 19, 2026 OFFICIAL ANNUAL HOUSING QUEUE REPORT" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <DarkLedgerGrid />
            <MotionHold seed={17}>
              <SafeKicker label="CURRENCIES #2 & #3 · LOTTERIES vs. INSIDER STATUS" tone="red" />
              <ThermalReceipt
                header="NON-PRICE RATIONING TRIALS"
                subHeader="HISTORICAL ARCHIVE LEDGER"
                items={[
                  { label: "01 Waitlist Queue", price: "21.0 YRS" },
                  { label: "02 BLM Wave Lottery", price: "2.0% ODDS" },
                  { label: "03 POW Shadow Trade", price: "< 24 HRS" },
                  { label: "04 Soviet Dacha Board", price: "TOP 1%" },
                ]}
                circleIndex={3}
                circleStartFrame={8}
                printStartFrame={-45}
                x={108}
                y={202}
                width={560}
                rotationDeg={-1.4}
              />
              <div style={{ position: "absolute", right: 96, top: 248, width: 1040 }}>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 84, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.98 }}>
                  EVERY TIME HISTORY KILLED PRICES, ONE OF THREE TRAPS TOOK OVER.
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: NBE_COLORS.red, backgroundColor: "#FFFFFF", display: "inline-block", padding: "8px 22px", marginTop: 26 }}>
                  Time burned in line · Lottery mismatch · Connected committee insiders!
                </div>
              </div>
              <SourceBadge dark tag="EMPIRICAL RECORD" text="BARZEL (1974) · ROTH (2015) · RADFORD (1945) · KORNAI (1980)" left={108} bottom={64} />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={18}>
            <SafeKicker label="CURRENCY #4 · CAN AN EQUAL DIVIDEND SOLVE IT?" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep18/house_key_cutout.png"
              backgroundWord="DIVIDEND"
              backgroundWordColor={NBE_COLORS.ink}
              x={88}
              y={180}
              width={1060}
              height={730}
              cutoutWidth={480}
            />
            <div style={{ position: "absolute", right: 88, top: 260 }}>
              <HeroMetricCard tag="GEORGE + VICKREY FIX" sub="Auction scarce leases, pay everyone back!" accent="red" width={480}>
                100% BACK
              </HeroMetricCard>
            </div>
            <SourceBadge tag="MECHANISM DESIGN" text="HENRY GEORGE (1879) · WILLIAM VICKREY (1961) · ALASKA $91.9B FUND" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_12_coastal_hourglass.mp4"
            mode="fullbleed"
            kicker="TIME vs. LUCK vs. POLITICAL RANK vs. RECYCLED CREDITS"
          />
          <div style={{ position: "absolute", right: 88, top: 242, zIndex: 32 }}>
            <HeroMetricCard tag="FORENSIC AUDIT AHEAD" sub="Four currencies tested with real data!" accent="light" width={470}>
              4 WORLDS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Let's open the 1976 classic Silicon Valley forgot to read!" left={88} bottom={118} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={19}>
            <SafeKicker label="THE POSITIONAL SCARCITY AUDIT BEGINS" tone="red" />
            <PnLStatement
              filingTag="TRACK 3  ·  MECHANISM SCORECARD"
              title="EPISODE 18 · FOUR-MECHANISM SCORECARD"
              period="WHO GETS THE MALIBU BEACH HOUSE AT $0 WAGES?"
              x={88}
              y={202}
              width={1080}
              rows={[
                { label: "Mechanism 01 · Public Queue (Stockholm)", value: "TIME (21.0 YRS)" },
                { label: "Mechanism 02 · Permit Lottery (BLM / POW)", value: "LUCK / SHADOW $" },
                { label: "Mechanism 03 · Merit Board (Soviet Dacha)", value: "INSIDER RANK" },
                { label: "Mechanism 04 · Georgist Commons Auction", value: "100% RECYCLED", highlightRed: true },
              ]}
              circleRowIndex={3}
              circleStartFrame={8}
            />
            <ForensicStamp
              topLabel="TRACK 3 · FORMAL MECHANISM"
              text="AUDIT LOCKED"
              subLabel="4 POST-ABUNDANCE CURRENCIES"
              x={1320}
              y={330}
              width={500}
              startFrame={6}
              rotationDeg={-3.5}
            />
            <SourceBadge tag="CHAPTER 02 NEXT" text="KEYNES (1930) vs. FRED HIRSCH'S 1976 POSITIONAL GOODS WALL" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
