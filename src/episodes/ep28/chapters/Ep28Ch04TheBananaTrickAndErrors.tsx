import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import {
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
import {
  MarkerDonutChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp28Chapter, sliceSubShots } from "./chapterHelpers";

const CH04 = getEp28Chapter("ch04");
const B1 = getBeat(CH04, "b01_not_just_shoplifters"); // 0..573 (573f)
const B2 = getBeat(CH04, "b02_honest_mistake_friction"); // 573..965 (392f)
const B3 = getBeat(CH04, "b03_banana_code_trick"); // 965..1535 (570f)
const B4 = getBeat(CH04, "b04_friction_tax"); // 1535..2027 (492f)

const S1 = sliceSubShots(B1, 145); // [144, 143, 143, 143]
const S2 = sliceSubShots(B2, 136); // [131, 131, 130]
const S3 = sliceSubShots(B3, 145); // [143, 143, 142, 142]
const S4 = sliceSubShots(B4, 136); // [123, 123, 123, 123]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch03 or Ch05:
 * S1[0](144, broll_16_retail_atrium) + S2[0](131, broll_01_cart_aisle)
 * + S3[0](143, broll_02_cart_row) + S3[3](142, broll_03_mall_dome)
 * + S4[0](123, broll_04_cashier_count)
 * = 683f (33.7% of 2027f).
 */
export const brollDurationFrames = 683;

interface FrictionDossierCard {
  step: string;
  tag: string;
  title: string;
  metric: string;
  detail: string;
  isRed?: boolean;
}

const FRICTION_DOSSIERS: FrictionDossierCard[] = [
  {
    step: "DOSSIER 01",
    tag: "BARCODE FRICTION",
    title: "Multipack Miss",
    metric: "1 CAN vs. 12-PACK",
    detail: "Exhausted shoppers swipe a single soda barcode on a 12-pack or miss a faint beep while juggling bags.",
  },
  {
    step: "DOSSIER 02",
    tag: "LOWER-RACK BLINDSPOT",
    title: "Under-Cart Water",
    metric: "FORGOTTEN CASE",
    detail: "Heavy cases of bottled water sit below eye level on the bottom rack — rolled straight past the tiny kiosk deck.",
  },
  {
    step: "DOSSIER 03",
    tag: "SUPERVISION FAILURE",
    title: "1 Clerk / 6 Lanes",
    metric: "6 FLASHING SCREENS",
    detail: "One frazzled attendant sprinting across six red lockouts cannot audit loaded weekly carts before shoppers walk out.",
    isRed: true,
  },
];

export const Ep28Ch04TheBananaTrickAndErrors: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B4.startFrame + S4[0].startFrame + 6, src: "audio/sfx/sfx_barcode_beep.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + S4[3].startFrame + 10, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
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
        silenceDips={[{ startFrame: B2.startFrame - 12, endFrame: B2.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_not_just_shoplifters (0..573) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_16_retail_atrium.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="CHAPTER 04 · CODE 4011 AND THE HONEST MISTAKE PROBLEM"
          badgeText="NOT JUST SHOPLIFTERS"
          badgeSub="Executives blamed bold shoplifters — yet a 25-country retail survey exposed a far thornier truth."
          brightness={1.1}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={470}
            y={220}
            width={980}
            height={340}
            label="UNIV. OF LEICESTER SURVEY · 93 CHAINS · 25 COUNTRIES"
            startFrame={10}
            durationFrames={122}
            seed={2850}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2851}>
            <SafeKicker label="GLOBAL RETAIL SURVEY · 93 CHAINS ACROSS 25 COUNTRIES" tone="red" />
            <MarkerDonutChart
              title="LESS THAN HALF IS *DELIBERATE THEFT*"
              subtitle="University of Leicester global survey: retailer attribution of self-checkout shrink causes"
              slices={[
                { label: "Honest Error & Friction", value: 52, displayValue: "52% Error", isRed: false },
                { label: "Deliberate Theft", value: 48, displayValue: "48% Theft", isRed: true },
              ]}
              centerLabel="48%"
              centerSub="DELIBERATE THEFT"
              surface="cream"
              x={120}
              y={170}
              width={1660}
              height={620}
              startFrame={-8}
              seed={2851}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
              items={[
                { label: "GLOBAL SAMPLE", value: "93 CHAINS · 25 COUNTRIES" },
                { label: "DELIBERATE THEFT", value: "~48% OF SHRINK", accent: true },
                { label: "HONEST ERROR & FRICTION", value: "~52% (OVER HALF!)", accent: true },
              ]}
              bottom={68}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2852}>
            <SafeKicker label="THE THORNIER TRUTH · BEYOND THE SHOPLIFTING NARRATIVE" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="UNIVERSITY OF LEICESTER · GLOBAL SELF-CHECKOUT SURVEY"
              filingMeta="93 RETAIL CHAINS IN 25 COUNTRIES · SHRINK CAUSE BREAKDOWN"
              excerptLines={[
                {
                  text: "Store executives leaned hard on bold shoplifter headlines, yet retailers blamed less than half of self-checkout shrink — roughly 48% — on deliberate theft.",
                  highlightPhrase: "roughly 48% — on deliberate theft",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "More than half of missing inventory stems from ordinary, honest shoppers hitting checkout friction, missed scans, and produce lookup mistakes.",
                  highlightPhrase: "ordinary, honest shoppers",
                  highlightColor: "red",
                  highlightFrame: 18,
                },
              ]}
              marginNote="Over half of loss comes from honest errors!"
              x={140}
              y={192}
              width={1540}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep28/cutouts/banana_bunch_cutout.png"
              items={[
                { label: "HEADLINE NARRATIVE", value: "BOLD SHOPLIFTERS" },
                { label: "RETAILERS' OWN DATA", value: "48% THEFT · 52% ERROR", accent: true },
                { label: "REAL PROBLEM", value: "UNTRAINED SHOPPERS", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2853}>
            <SafeKicker label="WAIT A SECOND · WHERE DOES THE OTHER HALF VANISH?" tone="ink" />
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
                label="WHO DRIVES THE OTHER 52% OF SCO SHRINK?"
                fromValue="BOLD SHOPLIFTERS"
                toValue="HONEST MISTAKES"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={850}
                fontSize={72}
              />
              <HeroMetricCard
                tag="OVER HALF OF LOSS"
                sub="Ordinary shoppers after a long shift!"
                accent="light"
                width={500}
              >
                <RedPenWrap mode="circle" padY={10} startFrame={14}>
                  52% ERROR
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
              items={[
                { label: "DELIBERATE THEFT", value: "~48% OF SHRINK" },
                { label: "HONEST ERROR & FRICTION", value: "~52% OF SHRINK", accent: true },
                { label: "PRIMARY CAUSE", value: "CROWDED CART + TINY KIOSK", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_honest_mistake_friction (573..965) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_01_cart_aisle.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="ORDINARY HONEST SHOPPERS · AFTER A LONG SHIFT"
          badgeText="CROWDED CART · TINY KIOSK"
          badgeSub="Wheel a loaded cart up to a cramped kiosk and it's easy to miss a soda pack or water under the cart."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
            label="MISSED BEEP"
            sublabel="Tired shoppers miss!"
            position="top-right"
            stickerSize={196}
            startFrame={8}
            durationFrames={114}
            seed={2854}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <DeskCameraCanvas
            worldWidth={2780}
            worldHeight={1320}
            keyframes={[
              { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
              { frame: 44, fx: 1320, fy: 540, zoom: 1.03 },
              { frame: 94, fx: 1740, fy: 540, zoom: 1.04 },
              { frame: 126, fx: 1820, fy: 540, zoom: 1.05 },
            ]}
          >
            {/* Archival Desk Banner anchored safely at x=96 */}
            <div
              style={{
                position: "absolute",
                left: 96,
                top: 84,
                display: "flex",
                alignItems: "center",
                gap: 18,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.red,
                  color: "#FFFFFF",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: 2.0,
                  padding: "8px 18px",
                }}
              >
                HONEST MISTAKE FIELD DOSSIERS · KIOSK FRICTION AUDIT
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 40, fontWeight: 800, color: NBE_COLORS.ink }}>
                Three Everyday Failure Modes on a Crowded Kiosk Floor
              </div>
            </div>

            {/* Left Anchor: ThermalReceipt at x=96 */}
            <ThermalReceipt
              header="HONEST ERROR LOG"
              subHeader="SELF-CHECKOUT FRICTION PATTERNS"
              items={[
                { label: "Soda Multipack", price: "MISSED", sublabel: "Wrong barcode swiped" },
                { label: "Under-Cart Water", price: "UNSCANNED", sublabel: "Forgotten on lower rack" },
                { label: "Produce Lookup", price: "WRONG PLU", sublabel: "Finicky touchscreen tap" },
                { label: "Attendant Ratio", price: "1 : 6 LANES", sublabel: "Overwhelmed supervision" },
              ]}
              footer="52% OF SCO LOSS IS HONEST ERROR & FRICTION"
              circleIndex={3}
              circleStartFrame={16}
              x={96}
              y={180}
              width={580}
              printStartFrame={-18}
              framesPerLine={4}
              rotationDeg={-1.1}
            />

            {/* Pan Across 3 Field Dossiers: Multipack Miss -> Under-Cart Water -> 1 Clerk / 6 Lanes */}
            {FRICTION_DOSSIERS.map((d, idx) => (
              <div
                key={d.step}
                style={{
                  position: "absolute",
                  left: 744 + idx * 620,
                  top: 204,
                  width: 564,
                  minHeight: 590,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3.5px solid ${d.isRed ? NBE_COLORS.red : NBE_COLORS.ink}`,
                  borderTop: `12px solid ${d.isRed ? NBE_COLORS.red : NBE_COLORS.ink}`,
                  padding: "28px 32px",
                  boxSizing: "border-box",
                  boxShadow: "0 20px 42px rgba(17,17,17,0.16)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 16,
                        fontWeight: 800,
                        letterSpacing: 1.6,
                        color: d.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
                      }}
                    >
                      {d.step}
                    </span>
                    <span
                      style={{
                        backgroundColor: d.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
                        color: "#FFFFFF",
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 13,
                        fontWeight: 800,
                        padding: "5px 12px",
                        letterSpacing: 1.2,
                      }}
                    >
                      {d.tag}
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.serif,
                      fontSize: 44,
                      fontWeight: 800,
                      color: NBE_COLORS.ink,
                      lineHeight: 1.05,
                      marginBottom: 18,
                    }}
                  >
                    {d.title}
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 54,
                      fontWeight: 700,
                      color: d.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
                      lineHeight: 1.0,
                      paddingBottom: 16,
                      marginBottom: 18,
                      borderBottom: "2px dashed rgba(17,17,17,0.22)",
                    }}
                  >
                    {d.metric}
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 23,
                      fontWeight: 500,
                      color: NBE_COLORS.inkSoft,
                      lineHeight: 1.38,
                    }}
                  >
                    {d.detail}
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.hand,
                    fontSize: 32,
                    fontWeight: 700,
                    color: NBE_COLORS.red,
                    marginTop: 18,
                  }}
                >
                  {d.isRed ? "Zero margin left to catch mistakes!" : "Happens to honest shoppers daily!"}
                </div>
              </div>
            ))}

            {/* Continuous Bottom Evidence Strip across pan width */}
            <div
              style={{
                position: "absolute",
                left: 744,
                top: 854,
                width: 1804,
                backgroundColor: NBE_COLORS.ink,
                borderTop: `6px solid ${NBE_COLORS.red}`,
                padding: "18px 28px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 18px 36px rgba(17,17,17,0.26)",
              }}
            >
              <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 1.6, color: "#FAFAF7" }}>
                UNIV. OF LEICESTER · 93 CHAINS · 25 COUNTRIES
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 700, color: NBE_SURFACES.ink.accentText }}>
                EVERYDAY SHOPPER FRICTION = OVER HALF OF SELF-CHECKOUT SHRINK
              </span>
            </div>
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2855}>
            <SafeKicker label="THE 48 / 52 SPLIT · FRICTION OUTWEIGHS DELIBERATE THEFT" tone="red" />
            <MarkerSplitBar
              title="WHERE *SELF-CHECKOUT SHRINK* ACTUALLY COMES FROM"
              subtitle="Even retailers' own survey numbers show honest mistakes and friction outpace deliberate shoplifting"
              segments={[
                { label: "Honest Error & Friction (~52%)", value: 52, displayValue: "~52% ERROR", isRed: false },
                { label: "Deliberate Theft (~48%)", value: 48, displayValue: "~48% THEFT", isRed: true },
              ]}
              surface="ink"
              x={88}
              y={204}
              width={1744}
              height={420}
              startFrame={4}
              seed={2855}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
              items={[
                { label: "MULTIPACK MISS", value: "SODA PACKS SKIPPED" },
                { label: "UNDER-CART BLINDSPOT", value: "WATER LEFT BELOW" },
                { label: "NEXT FRICTION POINT", value: "PRODUCE CODE 4011", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_banana_code_trick (965..1535) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_02_cart_row.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="ECR JUNE 2026 STUDY · PRODUCE LOOKUP FRICTION"
          badgeText="UP TO 4.8% MISSED SCANS"
          badgeSub="A June 2026 ECR study measured missed scans in up to 4.8% of transactions alongside produce code errors."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep28/cutouts/banana_bunch_cutout.png"
            label="4.8% MISSED SCANS"
            sublabel="ECR June 2026 audit!"
            position="top-right"
            stickerSize={200}
            startFrame={8}
            durationFrames={124}
            seed={2856}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2857}>
              <SafeKicker label="THE BANANA TRICK · PRODUCE CODE 4011 & SCALE ERRORS" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep28/cutouts/banana_bunch_cutout.png"
                x={740}
                y={192}
                cutoutWidth={440}
                callouts={[
                  {
                    fromX: 430,
                    fromY: 718,
                    toX: 748,
                    toY: 488,
                    label: "PLU 4011: BANANAS",
                    noteX: 112,
                    noteY: 725,
                    curveOffset: -42,
                    startFrame: 4,
                  },
                  {
                    fromX: 1375,
                    fromY: 718,
                    toX: 1162,
                    toY: 488,
                    label: "STEAK RUNG CHEAP",
                    noteX: 1260,
                    noteY: 725,
                    curveOffset: 42,
                    startFrame: 12,
                  },
                ]}
                startFrame={0}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
                items={[
                  { label: "CHEAPEST PRODUCE CODE", value: "PLU #4011 BANANAS" },
                  { label: "ECR JUNE 2026 AUDIT", value: "UP TO 4.8% MISSED", accent: true },
                  { label: "DUAL REALITY", value: "TRICK + HONEST WRONG TAP", accent: true },
                ]}
                bottom={68}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2858}>
            <SafeKicker label="PRODUCE SCALE RECEIPT · TRICKS vs. FINICKY SCREENS" tone="red" />
            <ThermalReceipt
              header="KIOSK PRODUCE SCALE LOG"
              subHeader="PLU LOOKUP AUDIT · ECR JUNE 2026"
              items={[
                { label: "Prime Ribeye Steak", price: "$19.99/LB", sublabel: "High-margin meat item" },
                { label: "Hass Avocados", price: "$5.99", sublabel: "Pricey produce item" },
                { label: "Keyed As: PLU 4011", price: "$0.69/LB", sublabel: "Banana code substitution" },
                { label: "Apple Variety Tap", price: "WRONG PLU", sublabel: "Honest rushed mistake" },
                { label: "ECR Missed Scans", price: "UP TO 4.8%", sublabel: "June 2026 basket audit" },
              ]}
              footer="CODE 4011: PART INTENTIONAL, PART TOUCHSCREEN FRICTION"
              circleIndex={2}
              circleStartFrame={14}
              x={104}
              y={178}
              width={660}
              printStartFrame={-18}
              framesPerLine={4}
            />
            <div style={{ position: "absolute", left: 836, top: 204, width: 996 }}>
              <HeroMetricCard
                tag="ECR JUNE 2026 STUDY"
                sub="Up to 4.8% of baskets have missed scans!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={10}>
                  4.8% MISS
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep28/cutouts/banana_bunch_cutout.png"
              tag="NOT ALWAYS MALICIOUS"
              caption="Everyone jokes about code 4011 — yet just as often, rushed shoppers tap the wrong apple variety on a finicky screen."
              right={88}
              bottom={156}
              width={996}
            />
            <SourceBadge
              tag="ECR JUNE 2026"
              text="Up to 4.8% Transactions With Missed Scans + Produce PLU Errors"
              right={88}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_03_mall_dome.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="TOUCHSCREEN PRODUCE FRICTION · INTENTIONAL vs. ACCIDENTAL"
          badgeText="WRONG APPLE ON A FINICKY SCREEN"
          badgeSub="Sometimes code 4011 is intentional — just as often, rushed shoppers tap the wrong variety on screen."
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="SELF-CHECKOUT SHRINK MIX"
            unitLabel="LEICESTER"
            bars={[
              { label: "Deliberate Theft", value: 48, displayValue: "48%" },
              { label: "Honest Error & Friction", value: 52, displayValue: "52%", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-8}
            durationFrames={130}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_friction_tax (1535..2027) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_04_cashier_count.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="TRAINED EAR vs. EXHAUSTED CUSTOMER"
          badgeText="HEARS EVERY MISSED BEEP"
          badgeSub="Trained cashiers memorize produce codes and hear instantly when a barcode fails to scan."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={600}
            y={230}
            width={720}
            height={320}
            label="INSTANT HUMAN AUDIO & PLU VERIFICATION"
            startFrame={10}
            durationFrames={104}
            seed={2859}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2860}>
            <SafeKicker label="THE SUPERVISION BOTTLENECK · 1 TRAINED CLERK vs. 6 FLASHING LANES" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="TRAINED HUMAN CASHIER"
              leftValue={1}
              leftSuffix=" LANE"
              leftSub="Memorizes produce PLU codes and hears instantly when a barcode fails to beep"
              unitCount={20}
              unitShape="box"
              rightEyebrow="FRAZZLED KIOSK ATTENDANT"
              rightStat="1 : 6"
              rightSub="Every red screen lock pulls one lone attendant sprinting across six lanes at once!"
              rightCutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
              startFrame={0}
              slamFrame={12}
              x={88}
              y={184}
              width={1744}
              height={632}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/pos_tip_screen_cutout.png"
              items={[
                { label: "TRAINED CASHIER", value: "PLU MEMORY + BEEP EAR" },
                { label: "EXHAUSTED SHOPPER", value: "SCREEN LOCKS & FLASHES", accent: true },
                { label: "SHOPPER REACTION", value: "ABANDON OR WALK OUT", accent: true },
              ]}
              bottom={68}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2861}>
            <SafeKicker label="THE FRICTION TAX · HOW ONE LOCKOUT SPILLS ACROSS SIX LANES" tone="red" />
            <MarkerFlowDiagram
              title="THE *FRICTION TAX* CHAIN REACTION"
              subtitle="One flashing scale alert pulls the lone attendant away — triggering cart abandonment and walkouts"
              layout="horizontal"
              surface="ink"
              nodes={[
                { id: "f1", label: "SCREEN LOCKS", sub: "Flashes red alert" },
                { id: "f2", label: "1 ATTENDANT", sub: "Sprints across 6" },
                { id: "f3", label: "QUEUE STALLS", sub: "Shoppers irritated" },
                { id: "f4", label: "DOUBLE LOSS", sub: "Abandon or walkout", isRed: true },
              ]}
              edges={[
                { from: "f1", to: "f2", label: "Alert" },
                { from: "f2", to: "f3", label: "5 Unwatched" },
                { from: "f3", to: "f4", label: "Friction Tax", isRed: true },
              ]}
              x={88}
              y={174}
              width={1744}
              height={370}
              startFrame={-24}
              seed={2861}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 572,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  backgroundColor: "rgba(24,27,34,0.96)",
                  border: "2px solid rgba(250,250,247,0.22)",
                  borderTop: "5px solid #FAFAF7",
                  padding: "22px 28px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.6, color: "rgba(250,250,247,0.82)" }}>
                  WHY SCREENS FREEZE · EVERYDAY ERRORS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 8 }}>
                  UP TO 4.8% MISSED SCANS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, color: "rgba(250,250,247,0.84)", marginTop: 8, lineHeight: 1.35 }}>
                  Untrained shoppers miss barcode beeps or tap wrong produce codes — locking one scale and halting five neighboring lanes.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "rgba(24,27,34,0.96)",
                  border: "2px solid rgba(255,122,115,0.45)",
                  borderTop: "5px solid #FF7A73",
                  padding: "22px 28px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.6, color: "#FF7A73" }}>
                  THE DOUBLE FLOOR BLEED · 1 ATTENDANT / 6 LANES
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 700, color: "#FF7A73", marginTop: 8 }}>
                  ABANDONED CARTS + WALKOUTS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, color: "rgba(250,250,247,0.84)", marginTop: 8, lineHeight: 1.35 }}>
                  While one frazzled clerk sprints to unlock lane one, irritated shoppers walk out unpaid or leave loaded carts behind.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep28/cutouts/banana_bunch_cutout.png"
              items={[
                { label: "LOST SALE #1", value: "ABANDONED FULL CARTS" },
                { label: "LOST INVENTORY #2", value: "UNPAID WALKOUT ITEMS", accent: true },
                { label: "UP NEXT (CH05)", value: "LIVE 3D KIOSK FLOOR", accent: true },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2862}>
            <SafeKicker label="THE FLOOR BREAKDOWN · ONE ATTENDANT CANNOT SEAL SIX LANES" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 248 }}>
              <SplitFlapCounterNBE
                label="WHEN RED ALERT LIGHTS FLASH ACROSS THE POD"
                fromValue="6 SELF LANES"
                toValue="1 CLERK OVERRUN"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={840}
                fontSize={70}
              />
            </div>
            <ForensicStamp
              topLabel="FRICTION TAX · CHECKOUT AUDIT"
              text="BOTTLENECK"
              subLabel="ABANDONED CARTS & UNPAID ITEMS"
              startFrame={10}
              x={1020}
              y={248}
              width={810}
              rotationDeg={-3}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
              items={[
                { label: "DELIBERATE THEFT", value: "~48% OF LOSS" },
                { label: "HONEST MISTAKES", value: "~52% OF LOSS", accent: true },
                { label: "CHAPTER 05 NEXT", value: "3D KIOSK BOTTLENECK", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
