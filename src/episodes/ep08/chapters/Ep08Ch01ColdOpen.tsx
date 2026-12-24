import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  antiFreezeMotion,
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  SafeKicker,
  SourceBadge,
} from "../components/ep08Ui";
import { buildBeatSfx, getBeat, getEp08Chapter, sliceSubShots } from "./chapterHelpers";

const CH01 = getEp08Chapter("ch01");
const B1 = getBeat(CH01, "paradox_split"); // 0..487
const B2 = getBeat(CH01, "capital_surge"); // 487..1140
const B3 = getBeat(CH01, "roadmap_thesis"); // 1140..2074

const S1 = sliceSubShots(B1, 145); // [122, 122, 122, 121]
const S2 = sliceSubShots(B2, 145); // [131, 131, 131, 130, 130]
const S3 = sliceSubShots(B3, 145); // [134, 134, 134, 133, 133, 133, 133]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](122) + S1[2](122) = 244
 * B2: S2[0](131) + S2[3](130) = 261
 * B3: S3[0](134) + S3[3](133) + S3[5](133) = 400
 * Total = 905f (43.6% of 2074f).
 */
export const brollDurationFrames = 905;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

/** Opening Archetype: PriceTagParadoxSplit — twin physical price-tag slabs over sunlit moving B-roll. */
const PriceTagParadoxOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leftP = spring({ frame, fps, config: { damping: 14, stiffness: 210, mass: 0.78 } });
  const rightP = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 13, stiffness: 220, mass: 0.75 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 270,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 40,
        zIndex: 32,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(253,253,251,0.97)",
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `12px solid ${NBE_COLORS.ink}`,
          padding: "28px 36px 32px 36px",
          boxShadow: "0 26px 52px rgba(17,17,17,0.38)",
          transform: `translateY(${((1 - leftP) * 32).toFixed(1)}px) rotate(-1.2deg)`,
          opacity: Math.min(1, leftP * 1.6),
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: NBE_COLORS.muted }}>
          HEADLINE GAAP NET INCOME · 9M 2026
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 34 }}>
          +$201.2B
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 18 }}>
          +106% YoY on Page 1
        </div>
      </div>

      <div
        style={{
          backgroundColor: "rgba(17,17,17,0.95)",
          border: `4px solid ${NBE_COLORS.red}`,
          borderTop: `12px solid ${NBE_COLORS.red}`,
          padding: "28px 36px 32px 36px",
          boxShadow: "0 26px 52px rgba(17,17,17,0.46)",
          transform: `translateY(${((1 - rightP) * 36).toFixed(1)}px) rotate(1.1deg)`,
          opacity: Math.min(1, rightP * 1.6),
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: "rgba(255,255,255,0.82)" }}>
          4 PAGES LATER · REAL FREE CASH FLOW
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 34 }}>
          <RedPenWrap mode="circle" startFrame={16} padX={16} padY={8} color={NBE_COLORS.red}>
            <span style={{ color: NBE_COLORS.red }}>-$4.8B</span>
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: "#FFFFFF", marginTop: 18 }}>
          Then borrowed $85.2B
        </div>
      </div>
    </div>
  );
};

export const Ep08Ch01ColdOpen: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.24, durationFrames: 36 },
    { frame: 18, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 28 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 20 },
    { frame: B3.startFrame + S3[4].startFrame + 14, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc={CH01.bgmSrc}
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 455, endFrame: 472, fadeFrames: 5 },
          { startFrame: 1108, endFrame: 1126, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: paradox_split (0..487) ==================== */}
      {/* 0..4s: PriceTagParadoxSplit on bright daylight moving $100 bills */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep08/broll/broll_06_counting_dollars.mp4"
            mode="fullbleed"
            kicker="ALPHABET INC. · Q3 2026 FORM 10-Q"
            markerNote="Record profit. Negative cash."
          />
          <PriceTagParadoxOverlay />
          <SourceBadge tag="SEC EDGAR" text="GOOGL Q3 2026 10-Q (Oct 29, 2026)" right={88} bottom={44} dark />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={11}>
            <SafeKicker label="CHAPTER 01 · THE $201B CASH PARADOX" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="ALPHABET 9M 2026 LEDGER"
              subHeader="FORM 10-Q · ENDED SEP 30, 2026"
              items={[
                { label: "Total Revenue", price: "$357.3B" },
                { label: "Operating Income", price: "$121.0B" },
                { label: "Equity Paper Gains", price: "+$127.3B" },
                { label: "GAAP Net Income", price: "$201.2B" },
                { label: "FREE CASH FLOW", price: "-$4.8B" },
              ]}
              circleIndex={4}
              circleStartFrame={18}
              footer="Largest paper profit, negative cash"
              framesPerLine={1}
              x={140}
              y={215}
              width={640}
              rotationDeg={-1.6}
            />
            <div style={{ position: "absolute", left: 920, top: 270 }}>
              <HeroMetricCard tag="HEADLINE NET INCOME" sub="More than 2× 9M 2025 ($97.7B)" accent="ink" width={500}>
                $201.2B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="TRACK 1 · 10-Q" text="Alphabet Q3 2026 Form 10-Q, pp. 4–8" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_10_glass_skyline.mp4"
          mode="fullbleed"
          kicker="MOUNTAIN VIEW · 2026"
          markerNote="You'd assume vaults were overflowing."
          badgeText="+105.9%"
          badgeSub="9M 2026 Net Income YoY"
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={14}>
            <SafeKicker label="THE PAPER VS. CASH SPLIT" tone="red" left={88} top={112} />
            <MarkerSplitBar
              title="Where Alphabet's $201.2B Profit Came From"
              subtitle="9M 2026 GAAP Net Income: non-cash securities markups vs. core cash"
              segments={[
                { label: "Non-Cash Equity Gains", value: 63, displayValue: "63%", isRed: true },
                { label: "Core Earnings", value: 37, displayValue: "37%" },
              ]}
              x={88}
              y={235}
              width={1160}
              height={460}
            />
            <div style={{ position: "absolute", left: 1320, top: 270 }}>
              <HeroMetricCard tag="NON-CASH STRIP" sub="Never hit Google's bank" accent="red" width={480}>
                -$126.8B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="CASH FLOW STMT" text="Gain on debt & equity securities, net" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: capital_surge (487..1140) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_07_dollar_calculator.mp4"
          mode="split"
          side="left"
          kicker="FOUR PAGES FORWARD"
          markerNote="Flip to the cash flow sheet."
        >
          <SafeKicker label="THE CASH REALITY" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 255 }}>
            <HeroMetricCard tag="9M 2026 FREE CASH FLOW" sub="Down -$53.5B YoY" accent="red" width={480}>
              -$4.8B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Buybacks dropped to $0!" left={88} bottom={125} fontSize={42} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={22}>
            <SafeKicker label="THE BUYBACK FREEZE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 96, top: 255, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.08 }}>
                Stock buybacks slashed from{" "}
                <RedPenWrap mode="strike" startFrame={2} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>$62.2 billion</span>
                </RedPenWrap>
                <div style={{ marginTop: 22 }}>
                  straight down to{" "}
                  <RedPenWrap mode="circle" startFrame={4} padX={12} padY={10} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>$0</span>
                  </RedPenWrap>
                  .
                </div>
              </div>
            </div>
            <ThermalReceipt
              header="BUYBACK REVERSAL"
              subHeader="ALPHABET 10-K & 10-Q"
              footer="CASH MACHINE IN REVERSE"
              printStartFrame={-20}
              framesPerLine={1}
              items={[
                { label: "FY 2023 Buybacks", price: "$61.5B" },
                { label: "FY 2024 Buybacks", price: "$62.2B" },
                { label: "FY 2025 Buybacks", price: "$45.7B" },
                { label: "9M 2026 Buybacks", price: "$0" },
              ]}
              circleIndex={3}
              circleStartFrame={2}
              x={1160}
              y={220}
              width={640}
              rotationDeg={1.4}
            />
            <SourceBadge tag="SEC EDGAR" text="Repurchases of stock · 9M 2026 = $0" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={23}>
              <SafeKicker label="SEVEN-CURRENCY BOND BLITZ" tone="ink" left={88} top={112} />
              <CutoutStage
                mode="z-depth-sandwich"
                cutoutSrc="media/ep08/century_bond_cutout.png"
                backgroundWord="2126"
                backgroundWordColor={NBE_COLORS.red}
                cutoutWidth={560}
                x={88}
                y={175}
                width={920}
                height={740}
                rotationDeg={-3}
              />
              <div style={{ position: "absolute", left: 1080, top: 265 }}>
                <HeroMetricCard tag="NET DEBT RAISED (9M 2026)" sub="Across 7 currencies + 100-yr GBP" accent="ink" width={500}>
                  $85.2B
                </HeroMetricCard>
              </div>
              <SourceBadge tag="NOTE 6 · DEBT" text="USD, EUR, GBP (2126), CAD, AUD, CHF, JPY" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_01_server_rack.mp4"
          mode="fullbleed"
          kicker="100-YEAR DEBT FOR 5-YEAR SILICON"
          markerNote="Bonds due 2126 funding AI racks."
          badgeText="7 CURRENCIES"
          badgeSub="$85.2B fresh net debt"
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={25}>
            <SafeKicker label="THE MATURITY GAP" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="NEW 2026 BOND TRANCHES"
              subHeader="Q3 2026 10-Q · NOTE 6"
              footer="TOTAL LT DEBT JUMPED 11.5×"
              framesPerLine={1}
              items={[
                { label: "U.S. Dollar Notes", price: "$45.0B" },
                { label: "Euro Notes", price: "$10.2B" },
                { label: "British Pound (to 2126)", price: "$7.3B" },
                { label: "CAD / AUD / CHF / JPY", price: "$17.3B" },
              ]}
              circleIndex={2}
              circleStartFrame={16}
              x={160}
              y={220}
              width={680}
              rotationDeg={-1.4}
            />
            <ForensicStamp
              topLabel="GBP CENTURY BOND"
              text="DUE 2126"
              subLabel="100-year maturity vs 5–6 yr servers"
              x={1010}
              y={340}
              width={660}
              startFrame={18}
              rotationDeg={-3}
            />
            <SourceBadge tag="NOTE 6 · 10-Q" text="Alphabet long-term debt: $10.9B → $125.1B" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: roadmap_thesis (1140..2074) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_05_cash_fan.mp4"
          mode="fullbleed"
          kicker="NOT JUST BONDS"
          markerNote="$61.9B in brand-new stock too."
          badgeText="$147.2B"
          badgeSub="Outside capital raised in 9M 2026"
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={32}>
              <SafeKicker label="THE $147.2B OUTSIDE CAPITAL RAISE" tone="ink" left={88} top={112} />
              <ThermalReceipt
                header="9M 2026 FINANCING INFLOWS"
                subHeader="CASH FLOW FROM FINANCING"
                footer="FIRST EQUITY DILUTION IN YEARS"
                framesPerLine={1}
                items={[
                  { label: "Net Debt Issuance", price: "$85.2B" },
                  { label: "Common Stock Issued", price: "$42.9B" },
                  { label: "6.25% Conv. Preferred", price: "$19.1B" },
                  { label: "TOTAL OUTSIDE CAPITAL", price: "$147.2B" },
                ]}
                circleIndex={3}
                circleStartFrame={16}
                x={140}
                y={220}
                width={680}
                rotationDeg={-1.2}
              />
              <div style={{ position: "absolute", left: 960, top: 270 }}>
                <HeroMetricCard tag="NEW STOCK + PREFERRED" sub="Includes $10B Berkshire deal" accent="red" width={500}>
                  $61.9B
                </HeroMetricCard>
              </div>
              <SourceBadge tag="NOTE 11 · EQUITY" text="Common ($42.9B) + 6.25% Pref ($19.1B)" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={33}>
            <SafeKicker label="MEANWHILE AT WAYMO" tone="red" left={88} top={112} />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep08/waymo_robotaxi_cutout.png"
              backgroundWord="CUT OFF"
              backgroundWordColor={NBE_COLORS.ink}
              cutoutWidth={640}
              x={88}
              y={170}
              width={980}
              height={740}
              rotationDeg={2}
            />
            <ForensicStamp
              topLabel="WAYMO $5B LOAN"
              text="NO GUARANTEE"
              subLabel="Alphabet refused parent backing (Oct 2026)"
              x={1120}
              y={330}
              width={650}
              startFrame={16}
              rotationDeg={-3}
            />
            <SourceBadge tag="Q3 2026 10-Q" text="Waymo $5.0B loan · SOFR + 5.25%" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_04_silicon_cpu.mp4"
          mode="fullbleed"
          kicker="THE CENTRAL QUESTION"
          markerNote="How can profit boom while cash bleeds?"
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={35}>
            <SafeKicker label="THREE AUDITED LINES" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 235, right: 88 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.08 }}>
                How did the richest ad monopoly print $201B—
                <div style={{ marginTop: 22 }}>
                  <RedPenWrap mode="underline" startFrame={16} padX={8} padY={12} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>and run cash-negative at once?</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <ThermalReceipt
              header="EP08 AUDIT ROADMAP"
              subHeader="THREE LINES IN FORM 10-Q"
              footer="TRACK 1 SEC EDGAR VERIFIED"
              framesPerLine={1}
              items={[
                { label: "01. Paper Mirage (SpaceX)", price: "-$126.8B" },
                { label: "02. AI Hardware Furnace", price: "-$132.0B" },
                { label: "03. 7-Currency Debt Blitz", price: "+$147.2B" },
              ]}
              circleIndex={1}
              circleStartFrame={20}
              x={120}
              y={530}
              width={720}
            />
            <SourceBadge tag="FORENSIC AUDIT" text="Alphabet Q3 2026 10-Q + 4 Big Tech peers" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_11_crane_buildout.mp4"
          mode="fullbleed"
          kicker="SILICON VALLEY INVERTED"
          markerNote="25 years of asset-light code — broken."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={37}>
            <SafeKicker label="OPEN THE FILING" tone="red" left={88} top={112} />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep02/gpu_chip_cutout.png"
              backgroundWord="CAPEX"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={480}
              x={88}
              y={175}
              width={920}
              height={740}
              rotationDeg={-4}
            />
            <ForensicStamp
              topLabel="CHAPTER 02 NEXT"
              text="PAPER MIRAGE"
              subLabel="Let's audit the $127B accounting illusion"
              x={1090}
              y={340}
              width={680}
              startFrame={12}
              rotationDeg={-2.5}
            />
            <SourceBadge tag="CH01 → CH02" text="Alphabet Q3 2026 Form 10-Q · Note 3" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
