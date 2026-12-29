import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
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
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerDonutChart,
  MarkerFlowDiagram,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp28Chapter,
} from "./chapterHelpers";

const CH06 = getEp28Chapter("ch06");
const B1 = getBeat(CH06, "b01_retail_pullback_wave"); // 0..478 (478f)
const B2 = getBeat(CH06, "b02_target_ten_item_cap"); // 478..906 (428f)
const B3 = getBeat(CH06, "b03_dg_five_below_retreat"); // 906..1442 (536f)
const B4 = getBeat(CH06, "b04_booths_and_walmart"); // 1442..1976 (534f)

/** Beat 1 (478f): broll_09 (150) + EditorialBarChart ink (180) + MarkerFlowDiagram cream (148). */
const S1_A = 150;
const S1_B = 180;
const S1_C = Math.max(60, B1.durationFrames - S1_A - S1_B); // 148f

/** Beat 2 (428f): broll_10 (146) + Crimson SplitFlap (142) + EvidenceHighlightCard (140). */
const S2_A = 146;
const S2_B = 142;
const S2_C = Math.max(60, B2.durationFrames - S2_A - S2_B); // 140f

/** Beat 3 (536f): broll_11 (144) + Ink DG 12,000 Hero (196) + Cream Five Below Donut (196). */
const S3_A = 144;
const S3_B = 196;
const S3_C = Math.max(60, B3.durationFrames - S3_A - S3_B); // 196f

/** Beat 4 (534f): broll_12 (148) + ForensicMapCanvas Transatlantic (226) + Ink Costco Callout (160). */
const S4_A = 148;
const S4_B = 226;
const S4_C = Math.max(60, B4.durationFrames - S4_A - S4_B); // 160f

/**
 * 4 unique allocated Ch06 daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch05 or Ch07:
 * S1_A(150, broll_09_dollar_spread) + S2_A(146, broll_10_cash_hands)
 * + S3_A(144, broll_11_apples_produce) + S4_A(148, broll_12_produce_fresh)
 * = 588f (29.8% of 1976f).
 */
export const brollDurationFrames = 588;

export const Ep28Ch06TheGreatRetailRetreat: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.whipPan, volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + S2_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + 2, src: NBE_TRANSITION_SFX.whipPan, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4_A + S4_B + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.19, durationFrames: 16 },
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
        silenceDips={[{ startFrame: B3.startFrame - 14, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_retail_pullback_wave (0..478) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_09_dollar_spread.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · THE GREAT SELF-CHECKOUT RETREAT (2023–2024)"
          badgeText="LANE-LEVEL AUDITS"
          badgeSub="Once chains looked past headline crime stories and checked lane math, reversals hit fast."
          playbackRate={0.92}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/red_storefront_cutout.png"
            label="2023–2024 PULLBACKS"
            sublabel="Across every retail tier!"
            position="top-right"
            stickerSize={184}
            startFrame={8}
            durationFrames={130}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={601}>
              <SafeKicker label="FOUR MAJOR CHAINS · CONFIRMED CHECKOUT REVERSALS" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 196 }}>
                <EditorialBarChart
                  title="THE *RETAIL RETREAT* SCORECARD (2023–2024)"
                  subtitle="Confirmed self-checkout removals, store conversions, and strict basket caps across U.S. & U.K. chains"
                  rows={[
                    {
                      label: "Dollar General (Removed or Converted)",
                      value: 100,
                      displayValue: "12,000 STR",
                      isRed: true,
                      note: "Low-shrink only",
                    },
                    {
                      label: "Booths U.K. (Supermarket Pullback)",
                      value: 93,
                      displayValue: "26 / 28",
                      isRed: true,
                      note: "93% pulled out",
                    },
                    {
                      label: "Five Below (Associate-Assisted Target)",
                      value: 75,
                      displayValue: "75% STAFF",
                      note: "Higher in high-loss",
                    },
                    {
                      label: "Target (Express Cap Across ~2,000 Stores)",
                      value: 68,
                      displayValue: "≤10 / 2×",
                      note: "2× express speed",
                    },
                  ]}
                  surface="ink"
                  framed={false}
                  width={1744}
                  height={620}
                  startFrame={-8}
                  rowStaggerFrames={7}
                  barDurationFrames={14}
                  seed={601}
                />
              </div>
              <SourceBadge
                tag="EARNINGS & FILINGS"
                text="Dollar General 12,000 stores · Booths 26/28 · Five Below 75% Staff · Target ≤10 items (~2,000 stores)"
                right={88}
                bottom={84}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A + S1_B} durationInFrames={S1_C}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={602}>
            <SafeKicker label="DIFFERENT RETAIL TIERS · IDENTICAL LANE ECONOMICS" tone="red" />
            <MarkerFlowDiagram
              title="HOW *LANE AUDITS* FORCED *STORE PULLBACKS*"
              subtitle="Every reversal traced directly back to thin basket margins versus self-checkout inventory leakage"
              layout="horizontal"
              nodes={[
                { id: "r1", label: "LANE AUDIT", sub: "Past crime PR" },
                { id: "r2", label: "2× SHRINK", sub: "Errors + skip-scan", isRed: true },
                { id: "r3", label: "MARGIN HIT", sub: "Wipes wage win", isRed: true },
                { id: "r4", label: "PULLBACK", sub: "Caps or removal", isRed: true },
              ]}
              edges={[
                { from: "r1", to: "r2", label: "Measured" },
                { from: "r2", to: "r3", label: "2% Net", isRed: true },
                { from: "r3", to: "r4", label: "2023–2024", isRed: true },
              ]}
              surface="cream"
              x={88}
              y={184}
              width={1744}
              height={460}
              startFrame={-20}
              seed={602}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_storefront_cutout.png"
              items={[
                { label: "DISCOUNT TIER", value: "DG · FIVE BELOW" },
                { label: "BIG-BOX EXPRESS", value: "TARGET ≤10 ITEMS", accent: true },
                { label: "UPSCALE GROCER", value: "BOOTHS 26 OF 28", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_target_ten_item_cap (478..906) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={S2_A}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_10_cash_hands.mp4"
          mode="fullbleed"
          kicker="MARCH 2024 · TARGET'S 10-ITEM EXPRESS SELF-CHECKOUT CAP"
          playbackRate={0.92}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="TARGET EXPRESS CAP"
            unitLabel="MAR 2024 (~2,000)"
            bars={[
              { label: "Express Basket Limit", value: 50, displayValue: "≤10 ITEMS", isRed: true },
              { label: "Express Lane Speed", value: 100, displayValue: "2× FASTER", isRed: true },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={8}
            durationFrames={126}
          />
          <ContrastPenTag
            text="Target capped kiosks at 10 items or fewer across ~2,000 stores!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={10}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A} durationInFrames={S2_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={621}>
              <SafeKicker label="TARGET STORE PILOT · SEPARATING BASKETS DOUBLED SPEED" tone="ink" />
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
                  label="EXPRESS KIOSK THROUGHPUT · AFTER 10-ITEM CAP"
                  fromValue="CLOGGED POD"
                  toValue="2× FASTER"
                  flipFrame={10}
                  flipDuration={12}
                  tone="ink"
                  width={840}
                  fontSize={86}
                />
                <HeroMetricCard tag="TARGET EXPRESS RULE" sub="Across most of ~2,000 U.S. stores!" accent="light" width={510}>
                  <RedPenWrap mode="circle" padY={12} startFrame={14}>
                    ≤10 ITEMS
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
                items={[
                  { label: "ROLLOUT DATE", value: "MARCH 2024" },
                  { label: "STORE FOOTPRINT", value: "~2,000 TARGET STORES" },
                  { label: "FULL FAMILY CARTS", value: "ROUTED TO CASHIERS", accent: true },
                ]}
                bottom={84}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A + S2_B} durationInFrames={S2_C}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={622}>
            <SafeKicker label="TARGET PILOT PROOF · SMALL BASKETS FAST, FULL CARTS STAFFED" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="TARGET CORPORATE EXPRESS SELF-CHECKOUT ROLLOUT"
              filingMeta="MARCH 2024 ANNOUNCEMENT · ~2,000 U.S. STORES"
              excerptLines={[
                {
                  text: "Target restricted express self-checkout to 10 items or fewer across most of its roughly 2,000 stores after testing the limit in pilot locations.",
                  highlightPhrase: "10 items or fewer",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "Keeping stuffed family carts off kiosks made express lanes twice as fast while routing full weekly hauls back to staffed cashiers.",
                  highlightPhrase: "twice as fast",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="No more 40-item carts jamming express lanes!"
              x={140}
              y={196}
              width={1640}
              startFrame={-10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/blue_storefront_cutout.png"
              items={[
                { label: "EXPRESS KIOSK", value: "≤10 ITEMS (2× SPEED)" },
                { label: "STAFFED LANE", value: "FULL FAMILY CARTS", accent: true },
                { label: "ECONOMIC LESSON", value: "MATCH TOOL TO BASKET", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_dg_five_below_retreat (906..1442) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_11_apples_produce.mp4"
          mode="fullbleed"
          kicker="DISCOUNT CHAINS · THIN SMALL-BASKET MARGINS COULDN'T ABSORB LOSS"
          playbackRate={0.92}
          brightness={1.04}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={1090}
            y={222}
            width={580}
            height={292}
            label="12,000 DG STORES"
            startFrame={8}
            durationFrames={124}
            seed={631}
          />
          <ContrastPenTag
            text="Dollar General pulled or converted kiosks across 12,000 stores!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={10}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={632}>
              <SafeKicker label="DOLLAR GENERAL · 12,000-STORE FRONT-END CONVERSION" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  top: 230,
                  width: 1744,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 40,
                }}
              >
                <HeroMetricCard tag="DOLLAR GENERAL RESET" sub="Removed or converted across chain!" accent="red" width={510}>
                  <RedPenWrap mode="circle" padY={12} startFrame={12} color="#FFFFFF">
                    12,000
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="REMAINING KIOSKS" sub="Kept strictly in low-shrink sites!" accent="light" width={510}>
                  LOW-SHRINK
                </HeroMetricCard>
                <HeroMetricCard tag="FIVE BELOW PIVOT" sub="Even higher in high-loss zones!" accent="light" width={510}>
                  75% STAFF
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/cash_brick_cutout.png"
                tag="DISCOUNT RETAIL REALITY · DOLLAR GENERAL & FIVE BELOW"
                caption="Thin margins on low-dollar baskets couldn't absorb 2× kiosk shrink — Dollar General converted 12,000 stores and Five Below moved to 75% staffed checkout."
                left={88}
                bottom={84}
                width={1744}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B} durationInFrames={S3_C}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={633}>
            <SafeKicker label="FIVE BELOW CHECKOUT MIX · ASSOCIATE-ASSISTED PIVOT" tone="red" />
            <MarkerDonutChart
              title="FIVE BELOW TARGET: *75% STAFFED* CHECKOUT"
              subtitle="Chainwide shift to associate-assisted lanes — pushed even higher in high-shrink neighborhoods"
              slices={[
                { label: "Associate-Assisted Checkout (75%)", value: 75, displayValue: "75% STAFFED", isRed: true },
                { label: "Remaining Self-Checkout (25%)", value: 25, displayValue: "25% KIOSK" },
              ]}
              centerLabel="75%"
              centerSub="STAFFED"
              surface="cream"
              x={88}
              y={182}
              width={1660}
              height={670}
              startFrame={-8}
              seed={633}
            />
            <SourceBadge
              tag="FIVE BELOW EARNINGS"
              text="75% associate-assisted checkout chainwide (higher in high-loss stores) · Dollar General 12,000 stores"
              right={88}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_booths_and_walmart (1442..1976) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_12_produce_fresh.mp4"
          mode="fullbleed"
          kicker="ACROSS THE ATLANTIC · BOOTHS PULLED KIOSKS FROM 26 OF 28 STORES"
          badgeText="BOOTHS UK · 26 / 28"
          badgeSub="Upscale British grocer Booths yanked machines from 26 of 28 stores to restore human service."
          playbackRate={0.92}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/blue_storefront_cutout.png"
            label="26 OF 28 STORES"
            sublabel="Warm human service wins!"
            position="top-right"
            stickerSize={184}
            startFrame={8}
            durationFrames={128}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <ForensicMapCanvas
            surface="cream"
            eyebrow="TRANSATLANTIC PULLBACK MAP · WALMART & BOOTHS U.K."
            title="Selective U.S. Removals & Booths' 26-of-28 Exit"
            center={[-54, 43]}
            scale={760}
            pins={[
              {
                name: "Albuquerque, NM",
                lon: -106.65,
                lat: 35.08,
                tag: "WALMART SELECT PULL",
                isRed: true,
                revealFrame: 6,
                labelSide: "left",
              },
              {
                name: "Saint Louis, MO",
                lon: -90.2,
                lat: 38.63,
                tag: "WALMART SELECT PULL",
                isRed: true,
                revealFrame: 16,
                labelSide: "bottom",
              },
              {
                name: "Cleveland, OH",
                lon: -81.69,
                lat: 41.5,
                tag: "WALMART SELECT PULL",
                isRed: true,
                revealFrame: 26,
                labelSide: "top",
              },
              {
                name: "Booths (Northern U.K.)",
                lon: -2.7,
                lat: 53.76,
                tag: "26 OF 28 STORES PULLED",
                isRed: true,
                revealFrame: 36,
                labelSide: "left",
              },
            ]}
            arcs={[
              {
                from: [-81.69, 41.5],
                to: [-2.7, 53.76],
                label: "TRANSATLANTIC PULLBACK",
                labelDx: 0,
                labelDy: -18,
                startFrame: 38,
                durationFrames: 34,
              },
            ]}
          >
            <SourceBadge
              tag="WALMART & BOOTHS U.K."
              text="Walmart kept kiosks nationwide with city pulls (ABQ, CLE, STL) · Booths removed 26 of 28 stores"
              right={88}
              bottom={84}
            />
          </ForensicMapCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A + S4_B} durationInFrames={S4_C}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={643}>
            <SafeKicker label="COSTCO'S THIRD ROUTE · KEPT KIOSKS, STATIONED ID CHECKERS" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/card_cutout.png"
              cutoutWidth={470}
              rotationDeg={-4}
              noteColor="#FAFAF7"
              arrowColor={NBE_SURFACES.ink.accentText}
              x={725}
              y={260}
              callouts={[
                {
                  fromX: 525,
                  fromY: 365,
                  toX: 715,
                  toY: 405,
                  label: "Staff verify photo\nmembership cards!",
                  noteX: 108,
                  noteY: 300,
                  curveOffset: -24,
                  startFrame: 6,
                },
                {
                  fromX: 1365,
                  fromY: 365,
                  toX: 1205,
                  toY: 410,
                  label: "Kept kiosks open by\nadding human eyes!",
                  noteX: 1380,
                  noteY: 300,
                  curveOffset: 24,
                  startFrame: 16,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/card_cutout.png"
              items={[
                { label: "WALMART STRATEGY", value: "TARGETED CITY PULLS" },
                { label: "BOOTHS U.K.", value: "26 / 28 REMOVED", accent: true },
                { label: "COSTCO ROUTE", value: "STAFFED PHOTO ID CHECK", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
