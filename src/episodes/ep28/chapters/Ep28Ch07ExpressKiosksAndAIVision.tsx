import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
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
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp28Chapter,
} from "./chapterHelpers";

const CH07 = getEp28Chapter("ch07");
const B1 = getBeat(CH07, "b01_not_100_percent_dead"); // 0..531 (531f)
const B2 = getBeat(CH07, "b02_ai_camera_arms_race"); // 531..1079 (548f)
const B3 = getBeat(CH07, "b03_exit_gate_cost"); // 1079..1480 (401f)
const B4 = getBeat(CH07, "b04_permanent_split_takeaway"); // 1480..1984 (504f)

/** Beat 1 (531f): broll_16 (150) + Cream MarkerSplitBar (196) + Ink SplitFlap Verdict (185). */
const S1_A = 150;
const S1_B = 196;
const S1_C = Math.max(60, B1.durationFrames - S1_A - S1_B); // 185f

/** Beat 2 (548f): broll_15 (148) + Ink MarkerChart ECR 2026 (205) + Cream EvidenceHighlightCard (195). */
const S2_A = 148;
const S2_B = 205;
const S2_C = Math.max(60, B2.durationFrames - S2_A - S2_B); // 195f

/** Beat 3 (401f): broll_13 (146) + Cream 4-Kiosk Pod PnLStatement (255). */
const S3_A = 146;
const S3_B = Math.max(60, B3.durationFrames - S3_A); // 255f

/** Beat 4 (504f): broll_14 (146) + Cream ComparisonScaleBoard (224) + Crimson Final Stamp (134). */
const S4_A = 146;
const S4_B = 224;
const S4_C = Math.max(60, B4.durationFrames - S4_A - S4_B); // 134f

/**
 * 4 unique allocated Ch07 daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch06:
 * S1_A(150, broll_16_retail_atrium) + S2_A(148, broll_15_mall_escalators)
 * + S3_A(146, broll_13_warehouse_forklift) + S4_A(146, broll_14_lumber_warehouse)
 * = 590f (29.7% of 1984f).
 */
export const brollDurationFrames = 590;

export const Ep28Ch07ExpressKiosksAndAIVision: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + S2_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4_A + S4_B + 6, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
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
        bgmOutroVol={0.36}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 14, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_not_100_percent_dead (0..531) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_16_retail_atrium.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · NOT DEAD: THE NEW BASKET-SIZE DIVIDE"
          playbackRate={0.92}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="54% STILL SCO (2026)"
            unitLabel="ECR JUNE 2026"
            bars={[
              { label: "Self-Checkout Share", value: 54, displayValue: "54% SCO", isRed: true },
              { label: "Staffed Cashier Lanes", value: 46, displayValue: "46% STAFF" },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={8}
            durationFrames={130}
          />
          <ContrastPenTag
            text="Not dead: kiosks still process 54% of store checkouts!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={10}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={701}>
              <SafeKicker label="ECR RETAIL LOSS (JUNE 2026) · FRONT-END TRANSACTION SPLIT" tone="red" />
              <MarkerSplitBar
                title="JUNE 2026: *54% SELF-CHECKOUT* vs *46% STAFFED*"
                subtitle="Even after high-profile removals, self-checkout hardware survived — the zero-cashier myth did not"
                segments={[
                  { label: "54% Self-Checkout", value: 54, displayValue: "54% SCO", isRed: true },
                  { label: "46% Staffed", value: 46, displayValue: "46% STAFFED" },
                ]}
                surface="cream"
                x={88}
                y={214}
                width={1744}
                height={410}
                startFrame={-16}
                seed={701}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
                items={[
                  { label: "ECR JUNE 2026", value: "54% SELF-CHECKOUT", accent: true },
                  { label: "STAFFED LANES", value: "46% CASHIER-LED" },
                  { label: "WHAT ACTUALLY DIED", value: "ZERO-CASHIER FANTASY", accent: true },
                ]}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A + S1_B} durationInFrames={S1_C}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={702}>
            <SafeKicker label="THE HARDWARE SURVIVED · THE ZERO-STAFF FANTASY DIED" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 232,
                width: 1744,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 40,
              }}
            >
              <SplitFlapCounterNBE
                label="FRONT-END OPERATING MODEL · 2015 PITCH → 2026 REALITY"
                fromValue="0 CASHIERS"
                toValue="HYBRID FLOOR"
                flipFrame={10}
                flipDuration={12}
                tone="ink"
                width={840}
                fontSize={84}
              />
              <HeroMetricCard tag="JUNE 2026 VOLUME" sub="Kiosks survive on small baskets!" accent="light" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={14}>
                  54% SHARE
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_storefront_cutout.png"
              items={[
                { label: "BOARDROOM FANTASY", value: "UNMANNED FRONT END" },
                { label: "2026 REALITY", value: "54% KIOSK · 46% STAFF", accent: true },
                { label: "NEXT COST LAYER", value: "AI CAMERAS + GATES", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_ai_camera_arms_race (531..1079) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={S2_A}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_15_mall_escalators.mp4"
          mode="fullbleed"
          kicker="OVERHEAD COMPUTER VISION · EVERSEEN & DIEBOLD NIXDORF"
          badgeText="ROBOT EYES OVERHEAD"
          badgeSub="Bolted above scanners, AI vision replays a short hand clip whenever an item slips past unscanned."
          playbackRate={0.92}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
            label=">80% SELF-CORRECT"
            sublabel="Gentle screen nudge works!"
            position="top-right"
            stickerSize={184}
            startFrame={8}
            durationFrames={128}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A} durationInFrames={S2_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={721}>
              <SafeKicker label="ECR RETAIL LOSS (JUNE 2026) · TECH COUNTERMEASURES AUDIT" tone="red" />
              <MarkerChart
                title="ECR 2026 FIXES: *AI NUDGES* vs *EXIT GATES*"
                subtitle="Measured shopper self-correction and walkaway/loss reductions across 2026 retail loss field audits"
                data={[
                  { label: "AI Screen Nudge", value: 80, displayValue: ">80% Nudge", isRed: true },
                  { label: "Receipt Exit Gates", value: 28, displayValue: "-28% Gates" },
                  { label: "Live Monitor Feed", value: 12, displayValue: "-12% Monitor" },
                  { label: "AI Shrink Drop", value: 9, displayValue: "-9% AI" },
                ]}
                maxValue={96}
                surface="ink"
                x={110}
                y={192}
                width={1700}
                height={625}
                startFrame={-12}
                seed={721}
              />
              <SourceBadge
                tag="ECR RETAIL LOSS (2026)"
                text=">80% shopper self-scan on AI video nudge · -28% walkaways on receipt gates · -12% monitor · -9% AI"
                right={88}
                bottom={84}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A + S2_B} durationInFrames={S2_C}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={722}>
            <SafeKicker label="EVERSEEN & DIEBOLD NIXDORF · INSTANT HAND-REPLAY NUDGE" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="ECR RETAIL LOSS · COMPUTER-VISION INTERVENTION AUDIT"
              filingMeta="JUNE 2026 REPORT · OVERHEAD KIOSK CAMERAS"
              excerptLines={[
                {
                  text: "Slide an unscanned item toward your bag, and overhead cameras from Everseen or Diebold Nixdorf instantly replay a short clip of your hands.",
                  highlightPhrase: "instantly replay a short clip",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "Independent ECR audits found those gentle on-screen nudges push over 80% of shoppers to scan the missed item themselves.",
                  highlightPhrase: "over 80% of shoppers",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="No guard needed — instant replay fixes honest errors!"
              x={140}
              y={196}
              width={1640}
              startFrame={-10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep28/cutouts/banana_bunch_cutout.png"
              items={[
                { label: "VISION STACK", value: "EVERSEEN · DIEBOLD" },
                { label: "SCREEN NUDGE FIX", value: ">80% SELF-CORRECT", accent: true },
                { label: "CATCH", value: "ADDS HARDWARE + SAAS", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_exit_gate_cost (1079..1480) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_13_warehouse_forklift.mp4"
          mode="fullbleed"
          kicker="RECEIPT EXIT GATES & CLOUD VISION · THE NEW POLICING COST"
          playbackRate={0.92}
          brightness={1.04}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1010}
            y={224}
            width={710}
            height={304}
            label="-28% WALKAWAYS (GATES)"
            startFrame={8}
            durationFrames={126}
            seed={731}
          />
          <ContrastPenTag
            text="Cheap automation stops looking cheap when you buy robot eyes!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={10}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={732}>
              <SafeKicker label="4-KIOSK POD LEDGER · PAYROLL SAVED vs SHRINK & ROBOT EYES" tone="red" />
              <PnLStatement
                filingTag="FOREFRONT POD AUDIT · ANNUALIZED"
                title="4-Kiosk Pod Net Economics"
                period="POST-AI RETROFIT"
                unitNote="4-KIOSK POD"
                valueColLabel="ANNUAL EST."
                pctColLabel="IMPACT"
                rows={[
                  {
                    label: "Base Cashier Wages Replaced (3 FTE)",
                    value: "+$98,640",
                    pct: "PAYROLL WIN",
                  },
                  {
                    label: "Less: Residual Kiosk Shrink Leakage",
                    value: "-$60,000+",
                    indent: true,
                    pct: "SHRINK DRAG",
                    highlightRed: true,
                  },
                  {
                    label: "Less: Overhead AI Cameras & Cloud SaaS",
                    value: "-$18,000+",
                    indent: true,
                    pct: "VISION SUB",
                    highlightRed: true,
                  },
                  {
                    label: "Less: Receipt Exit Gates & Tech Repairs",
                    value: "-$14,000+",
                    indent: true,
                    pct: "CAPEX / MAINT",
                    highlightRed: true,
                  },
                  {
                    label: "Net Pod Advantage After Policing Costs",
                    value: "SQUEEZED",
                    isTotal: true,
                    pct: "PAPER THIN",
                    highlightRed: true,
                  },
                ]}
                startFrame={-24}
                framesPerRow={6}
                circleRowIndex={4}
                circleStartFrame={16}
                animateValues={false}
                x={88}
                y={184}
                width={1160}
                rotationDeg={0.3}
                footnote="Illustrative 4-kiosk pod bridge: BLS median cashier $32,880/yr vs shrink, AI vision SaaS & gate upkeep."
              />
              <div style={{ position: "absolute", right: 88, top: 214 }}>
                <HeroMetricCard tag="RECEIPT EXIT GATES" sub="Trims walkaways, adds capex!" accent="ink" width={510}>
                  <RedPenWrap mode="circle" padY={12} startFrame={14} color="#FF625B">
                    -28% LOSS
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/card_cutout.png"
                tag="THE POLICING TAX · CAMERAS + GATES + REPAIRS"
                caption="Every overhead camera, cloud vision subscription, and repair visit eats into the wage savings that originally justified the pod."
                right={88}
                bottom={84}
                width={510}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 4: b04_permanent_split_takeaway (1480..1984) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_14_lumber_warehouse.mp4"
          mode="fullbleed"
          kicker="THE PERMANENT BASKET-SIZE DIVIDE · TWO-SPEED FRONT END"
          badgeText="BASKET-SIZE DIVIDE"
          badgeSub="Supermarkets aren't killing kiosks or cashiers — they are splitting traffic cleanly by cart size."
          playbackRate={0.92}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/card_cutout.png"
            label="5 LUNCH ITEMS"
            sublabel="Camera-watched express wins!"
            position="top-right"
            stickerSize={184}
            startFrame={8}
            durationFrames={126}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={741}>
              <SafeKicker label="THE PERMANENT DIVIDE · ≤10 ITEMS vs 40+ ITEM WEEKLY HAUL" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="≤10 ITEMS · EXPRESS KIOSK"
                leftValue={10}
                leftPrefix="≤"
                leftSuffix=" ITEMS"
                leftSub="5 lunch items + AI camera nudge → beats waiting behind a stuffed weekly cart"
                unitCount={20}
                unitShape="box"
                rightEyebrow="40+ ITEMS · HUMAN CASHIER"
                rightStat="HUMAN"
                rightSub="Fastest, cheapest loss filter a supermarket can hire!"
                rightCutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
                startFrame={-6}
                slamFrame={12}
                x={88}
                y={184}
                width={1744}
                height={630}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep28/cutouts/banana_bunch_cutout.png"
                items={[
                  { label: "≤10 ITEMS", value: "AI-WATCHED EXPRESS KIOSK" },
                  { label: "40+ ITEMS", value: "PAID HUMAN CASHIER", accent: true },
                  { label: "EP28 TAKEAWAY", value: "PERMANENT BASKET DIVIDE", accent: true },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A + S4_B} durationInFrames={S4_C}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={742}>
              <SafeKicker label="FINAL ECONOMICS VERDICT · HUMAN CASHIERS GUARD THE MARGIN" tone="ink" />
              <ForensicStamp
                topLabel="NOT BORING ECONOMICS · EP28 VERDICT"
                text="HUMAN LOSS FILTER"
                subLabel="≤10 ITEMS: EXPRESS KIOSK · 40+ ITEMS: PAID CASHIER"
                startFrame={6}
                x={480}
                y={248}
                width={960}
                rotationDeg={-2.2}
              />
              <CutoutSpecimenStrip
                src="media/ep28/cutouts/barcode_scanner_cutout.png"
                tag="THE NEW BASKET-SIZE DIVIDE · EP28 TAKEAWAY"
                caption="Grab five lunch items and a camera-watched express kiosk still wins. Wheel a loaded weekly haul up front, and a paid human cashier remains the fastest, cheapest loss filter a supermarket can hire."
                left={88}
                bottom={84}
                width={1744}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
