import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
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
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp33Chapter,
} from "./chapterHelpers";

const CH04 = getEp33Chapter("ch04");
const B1 = getBeat(CH04, "b01_curb_to_year_one"); // 0..541 (541f)
const B2 = getBeat(CH04, "b02_five_year_iseecars"); // 541..1052 (511f)
const B3 = getBeat(CH04, "b03_ev_luxury_cliff"); // 1052..1691 (639f)

const S1 = [
  { id: "b01_broll_contract", startFrame: 0, durationFrames: 132 },
  { id: "b01_thermal_receipt", startFrame: 132, durationFrames: 138 },
  { id: "b01_lifecycle_curve", startFrame: 270, durationFrames: 143 },
  { id: "b01_broll_lot", startFrame: 413, durationFrames: B1.durationFrames - 413 }, // 128f
];

const S2 = [
  { id: "b02_broll_steering", startFrame: 0, durationFrames: 128 },
  { id: "b02_segment_bars", startFrame: 128, durationFrames: 212 },
  { id: "b02_iseecars_evidence", startFrame: 340, durationFrames: B2.durationFrames - 340 }, // 171f
];

const S3 = [
  { id: "b03_broll_highway", startFrame: 0, durationFrames: 128 },
  { id: "b03_retained_split", startFrame: 128, durationFrames: 180 },
  { id: "b03_ev_cliff_cards", startFrame: 308, durationFrames: 166 },
  { id: "b03_uncertainty_flow", startFrame: 474, durationFrames: B3.durationFrames - 474 }, // 165f
];

/**
 * 4 unique daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch03 or Ch05:
 * S1[0](132, broll_16) + S1[3](128, broll_01) + S2[0](128, broll_03) + S3[0](128, broll_04)
 * = 516f (30.5% of 1691f).
 */
export const brollDurationFrames = 516;

export const Ep33Ch04EmpiricalDepreciationCurve: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B1.startFrame + S1[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        bgmMode="master"
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 12, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_curb_to_year_one (0..541) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_03.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="EMPIRICAL U.S. CURVES · WHERE THEORY MEETS REAL DEALERSHIPS"
          badgeText="$51,091 → -20% YR 1"
          badgeSub="Instant ~10% drop at the curb, approaching 20% across Year 1."
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/thermal_receipt_cutout.png"
            label="KBB / EDMUNDS CURVE"
            sublabel="Day-1 ~10% → Yr-1 ~20%!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
            seed={3340}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3341}>
              <SafeKicker label="THE DEALERSHIP RECEIPT · $51,091 ATP VS. DAY-1 TRADE-IN HAIRCUT" tone="red" />
              <ThermalReceipt
                header="DEALERSHIP BILL OF SALE"
                subHeader="KBB NOV 2026 AVG · DAY-1 RESALE AUDIT"
                items={[
                  { label: "Record Avg MSRP", price: "$53,167" },
                  { label: "Avg Incentives (6.8%)", price: "-$2,076", muted: true },
                  { label: "Avg Transaction Price", price: "$51,091" },
                  { label: "Day-1 Curb Haircut (~10%)", price: "-$5,109", sublabel: "Instant title-transfer hit" },
                  { label: "Day-1 Resale Value", price: "$45,982" },
                ]}
                footer="BEFORE NON-REFUNDABLE SALES TAX & FEES"
                highlightIndex={3}
                highlightStartFrame={4}
                circleIndex={3}
                circleStartFrame={6}
                printStartFrame={-18}
                framesPerLine={3}
                x={108}
                y={174}
                width={620}
                rotationDeg={-1.6}
              />
              <div
                style={{
                  position: "absolute",
                  left: 788,
                  top: 186,
                  width: 1044,
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 32,
                }}
              >
                <HeroMetricCard tag="10-FOOT TITLE DROP" sub="~10% off immediately!" accent="red" width={506} startFrame={-10}>
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                    -$5,109
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="END OF YEAR 1" sub="KBB / Edmunds ~20%!" accent="ink" width={506} startFrame={-10}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                    -$10,218
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep33/car_key_fob_cutout.png"
                tag="BEFORE MAJOR WEAR BEGINS"
                caption="Roughly a fifth of a new car's price vanishes in Year 1 — long before brakes, transmissions, or engines fail."
                right={88}
                bottom={246}
                width={1044}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep33/red_sedan_cutout.png"
                items={[
                  { label: "KBB NOV 2026 ATP", value: "$51,091 (MSRP $53,167)" },
                  { label: "DAY-1 DROP (~10%)", value: "-$5,109 INSTANT", accent: true },
                  { label: "YEAR-1 DROP (~20%)", value: "-$10,218 (KBB/EDMUNDS)" },
                ]}
                bottom={108}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3342}>
            <SafeKicker label="THE LIFECYCLE CURVE · DAY 1 TO YEAR 5 ACTUAL VS. CLASSIC RULE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <StagedMarkerLineChart
                title="CUMULATIVE LOSS: *DAY 1 (~10%)* TO YEAR 5 (41.8% vs. 55%)"
                subtitle="Tracked U.S. depreciation milestones (Edmunds, CARFAX, iSeeCars 2026 >950K cars, KBB 5-yr rule)"
                surface="ink"
                width={1744}
                height={620}
                maxValue={66}
                calloutText="YEAR 5: 41.8% ACTUAL (iSEECARS 2026) VS. ~55% KBB RULE"
                calloutFrame={12}
                seed={3342}
                series={[
                  {
                    name: "Cumulative Depreciation Loss (%)",
                    isRed: true,
                    revealStartFrame: -12,
                    revealDurationFrames: 22,
                    points: [
                      { label: "Day 1 / Mo 1", value: 10, displayValue: "~10% (-$5.1K)" },
                      { label: "End Year 1", value: 20, displayValue: "~20% (-$10.2K)" },
                      { label: "Yr 5 (2026 Actual)", value: 41.8, displayValue: "41.8% (-$21.4K)" },
                      { label: "Yr 5 (KBB Rule)", value: 55, displayValue: "~55% (-$28.1K)" },
                    ],
                  },
                ]}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "DAY-1 / MO-1", value: "~10% (EDMUNDS/CARFAX)" },
                { label: "YR-5 ACTUAL (2026)", value: "41.8% (iSEECARS)", accent: true },
                { label: "YR-5 CLASSIC RULE", value: "~55% KBB / $4,422/YR AAA" },
              ]}
              bottom={108}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_01.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="EARLY DEPRECIATION · STEEPEST LOSSES HIT BEFORE WEAR"
          badgeText="~20% IN YEAR 1"
          badgeSub="KBB and Edmunds track roughly 20% value loss in Year 1 while factory warranties still cover the car."
          brightness={1.1}
        >
          <BrollFloatingStatChartNBE
            title="YEAR-1 VS. YEAR-5 LOSS"
            unitLabel="ON $51,091"
            bars={[
              { label: "Day-1 Curb", value: 10, displayValue: "~10% (-$5.1K)" },
              { label: "End Year 1", value: 20, displayValue: "~20% (-$10.2K)", isRed: true },
              { label: "Year 5 Actual", value: 41.8, displayValue: "41.8% (-$21.4K)" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S1[3].durationFrames + 24}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_five_year_iseecars (541..1052) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep33/broll/broll_16.mp4"
            playbackRate={0.9}
            mode="fullbleed"
            kicker="5-YEAR SEGMENT GAP · >950,000 USED CARS TRACKED INTO 2026"
            badgeText="41.8% 5-YR AVG"
            badgeSub="Pickup trucks and hybrids hold ground far better than EVs."
            brightness={1.08}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep33/red_sedan_cutout.png"
              label="iSEECARS 2026 AUDIT"
              sublabel=">950,000 vehicles tracked!"
              position="top-right"
              stickerSize={188}
              startFrame={-6}
              durationFrames={S2[0].durationFrames + 24}
              seed={3343}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3344}>
            <SafeKicker label="5-YEAR SEGMENT SCOREBOARD · SIMPLE TRUCKS VS. HIGH-TECH EVs" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 168 }}>
              <EditorialBarChart
                title="5-YEAR LOSS: *TRUCKS -34.2%* VS. EVs -57.2%"
                subtitle="iSeeCars 2026 Study (>950,000 vehicles, Mar 2025–Feb 2026) — massive divergence by class"
                rows={[
                  { label: "Trucks", value: 34.2, displayValue: "-34.2%", note: "Best class (Tacoma -19.9%)" },
                  { label: "Hybrids", value: 35.4, displayValue: "-35.4%", note: "High MPG, no range anxiety" },
                  { label: "All Cars", value: 41.8, displayValue: "-41.8%", note: ">950K avg (-3.8 pts vs 2025)" },
                  { label: "Large SUVs", value: 52.1, displayValue: "-52.1%", note: "High MSRP + upkeep" },
                  { label: "EVs", value: 57.2, displayValue: "-57.2%", isRed: true, note: "Worst class overall" },
                  { label: "Nissan LEAF", value: 63.1, displayValue: "-63.1%", isRed: true, note: "#1 steepest 5-yr drop" },
                ]}
                maxValue={70}
                surface="cream"
                framed={false}
                width={1744}
                height={635}
                startFrame={-10}
                rowStaggerFrames={4}
                barDurationFrames={14}
                seed={3344}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep33/red_sedan_cutout.png"
              items={[
                { label: "BEST SEGMENT", value: "TRUCKS (-34.2%)" },
                { label: "ALL VEHICLES AVG", value: "-41.8% (~$16,571)" },
                { label: "WORST SEGMENT", value: "EVs (-57.2% / LEAF -63.1%)", accent: true },
              ]}
              bottom={108}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3345}>
            <SafeKicker label="THE EMPIRICAL SPLIT · RESILIENCE FOLLOWS VERIFIABLE MECHANICS" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="iSEECARS 2026 CARS THAT HOLD THEIR VALUE STUDY"
              filingMeta=">950,000 FIVE-YEAR-OLD USED VEHICLES SOLD (MAR 2025 – FEB 2026)"
              excerptLines={[
                {
                  text: "Across >950,000 vehicles, 5-year depreciation averaged 41.8% (~$16,571), with pickup trucks (-34.2%) and hybrids (-35.4%) holding best.",
                  highlightPhrase: "pickup trucks (-34.2%) and hybrids (-35.4%) holding best",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "At the bottom, EVs plunged 57.2% and luxury SUVs sank 52.1% — with EVs and luxury models filling 24 of the 25 worst slots.",
                  highlightPhrase: "EVs and luxury models filling 24 of the 25 worst slots",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="24 of the 25 worst cars are EVs or luxury!"
              x={140}
              y={176}
              width={1540}
              startFrame={-10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "BEST INDIVIDUAL", value: "718 CAYMAN (-9.6%)" },
                { label: "BEST TRUCK", value: "TACOMA (-19.9%)" },
                { label: "WORST INDIVIDUAL", value: "NISSAN LEAF (-63.1%)", accent: true },
              ]}
              bottom={108}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_ev_luxury_cliff (1052..1691) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep33/broll/broll_04.mp4"
            playbackRate={0.9}
            mode="fullbleed"
            kicker="THE OPPOSITE END OF THE LOT · EVs & LUXURY SUVs PLUNGE HARD"
            badgeText="-57.2% EVs · -63.1% LEAF"
            badgeSub="Hidden battery degradation and complex electronics widen buyer uncertainty — demanding steep upfront discounts."
            brightness={1.06}
          >
            <BrollFloatingStatChartNBE
              title="STEEPEST 5-YR DROPS (2026)"
              unitLabel="iSEECARS"
              bars={[
                { label: "Nissan LEAF", value: 63.1, displayValue: "-63.1%", isRed: true },
                { label: "INFINITI QX80", value: 62.8, displayValue: "-62.8%" },
                { label: "VW ID.4", value: 62.1, displayValue: "-62.1%" },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={S3[0].durationFrames + 24}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3346}>
            <SafeKicker label="VALUE RETAINED AFTER 5 YEARS · PICKUP TRUCKS VS. ELECTRIC CARS" tone="red" />
            <MarkerSplitBar
              title="5-YEAR VALUE RETAINED: *TRUCKS 65.8%* VS. EVs 42.8%"
              subtitle="iSeeCars 2026 (>950K cars) — relative 5-year residual strength of simple trucks vs. high-uncertainty EVs"
              segments={[
                { label: "Pickup Trucks Retained (65.8% of original)", value: 65.8, displayValue: "65.8% TRUCKS" },
                { label: "Electric Vehicles Retained (42.8% of original)", value: 42.8, displayValue: "42.8% EVs", isRed: true },
              ]}
              surface="cream"
              x={88}
              y={212}
              width={1744}
              height={390}
              startFrame={-12}
              seed={3346}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep33/red_sedan_cutout.png"
              items={[
                { label: "TRUCKS RETAINED", value: "65.8% (-34.2% LOSS)" },
                { label: "EVs RETAINED", value: "42.8% (-57.2% LOSS)", accent: true },
                { label: "5-YEAR GAP", value: "+23.0 PTS IN TRUCKS", accent: true },
              ]}
              bottom={108}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3347}>
            <SafeKicker label="WHY THE CLIFF? · HIDDEN BATTERY & ELECTRONICS REPAIR RISK" tone="red" />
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
              <HeroMetricCard tag="EV 5-YEAR LOSS" sub="Worst segment in 2026!" accent="red" width={510} startFrame={-10}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  -57.2%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="NISSAN LEAF" sub="Steepest 5-yr drop!" accent="ink" width={510} startFrame={-10}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  -63.1%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="WORST 25 MODELS" sub="EVs & luxury dominate!" accent="light" width={510} startFrame={-10}>
                24 / 25
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep33/car_key_fob_cutout.png"
              tag="HIDDEN BATTERY WEAR"
              caption="A 10-minute test drive cannot verify cell degradation inside an expensive high-voltage EV battery pack."
              left={88}
              bottom={252}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep33/fresh_lemon_cutout.png"
              tag="LUXURY TECH COMPLEXITY"
              caption="Range Rover (-61.7%, -$69,856) and QX80 (-62.8%) trigger steep out-of-warranty repair fear."
              right={88}
              bottom={252}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "SIMPLE TRUCKS", value: "-34.2% (EASY TO INSPECT)" },
                { label: "COMPLEX LUXURY/EVs", value: "-52.1% TO -63.1%", accent: true },
                { label: "THE RULE", value: "WIDER DOUBT = DEEPER CUT", accent: true },
              ]}
              bottom={108}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3348}>
              <SafeKicker label="THE UNCERTAINTY RULE · WHEREVER RISK WIDENS, DISCOUNTS DEEPEN" tone="ink" />
              <MarkerFlowDiagram
                title="HOW *HIDDEN RISK* DRIVES DEEPER DISCOUNTS"
                subtitle="Buyers price unverified battery and electronics wear straight out of resale value upfront"
                layout="horizontal"
                surface="crimson"
                nodes={[
                  { id: "u1", label: "COMPLEX TECH", sub: "Battery & sensors" },
                  { id: "u2", label: "CAN'T VERIFY", sub: "Short test drive" },
                  { id: "u3", label: "LEMON RISK ↑", sub: "Steep repair fear", isRed: true },
                  { id: "u4", label: "STEEP DISCOUNT", sub: "-57.2% to -63.1%", isRed: true },
                ]}
                edges={[
                  { from: "u1", to: "u2", label: "Hidden Health" },
                  { from: "u2", to: "u3", label: "Uncertainty", isRed: true },
                  { from: "u3", to: "u4", label: "Price Cut", isRed: true },
                ]}
                x={88}
                y={176}
                width={1744}
                height={470}
                startFrame={-12}
                seed={3348}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep33/fresh_lemon_cutout.png"
                items={[
                  { label: "DAY-1 CURB TAX", value: "~10% (-$5,109)" },
                  { label: "EV 5-YR CLIFF", value: "-57.2% (LEAF -63.1%)", accent: true },
                  { label: "CORE MECHANISM", value: "AKERLOF UNCERTAINTY", accent: true },
                ]}
                bottom={108}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
