import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EditorialHeadlineReveal } from "../../../components/nbe/EditorialTextReveal";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerSplitBar, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PriceTagFlipCompare } from "../../../components/nbe/PriceTagFlipCompare";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  type BeatSpec,
  type SubBeatSpec,
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp44Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH02 = getEp44Chapter("ch02"); // 2547f (84.9s)
const B1 = getBeat(CH02, "b01_database_tollbooth"); // 0..595 (595f)
const B2 = getBeat(CH02, "b02_buyback_era"); // 595..1161 (566f)
const B3 = getBeat(CH02, "b03_cerner_debt_load"); // 1161..1617 (456f)
const B4 = getBeat(CH02, "b04_ai_crossroads"); // 1617..2019 (402f)
const B5 = getBeat(CH02, "b05_backlog_teaser_loop"); // 2019..2547 (528f)

/** Reserves a lead B-roll sub-shot and partitions the remainder via sliceSubShots (<= 136f). */
function sliceWithLead(beat: BeatSpec, leadFrames: number, maxLen = 135): SubBeatSpec[] {
  const rest = sliceSubShots(
    { ...beat, durationFrames: Math.max(1, beat.durationFrames - leadFrames) },
    maxLen,
  );
  return [
    { id: `${beat.id}_s01`, startFrame: 0, durationFrames: leadFrames },
    ...rest.map((s, idx) => ({
      id: `${beat.id}_s${String(idx + 2).padStart(2, "0")}`,
      startFrame: s.startFrame + leadFrames,
      durationFrames: s.durationFrames,
    })),
  ];
}

const S1 = sliceWithLead(B1, 175); // [175, 105, 105, 105, 105] = 595f
const S2 = sliceWithLead(B2, 155); // [155, 103, 103, 103, 102] = 566f
const S3 = sliceWithLead(B3, 185, 136); // [185, 136, 135] = 456f
const S4 = sliceWithLead(B4, 185); // [185, 109, 108] = 402f
const S5 = sliceSubShots(B5, 135); // [132, 132, 132, 132] = 528f

/**
 * Disjoint single-mount fullbleed daylight B-roll clips for Ep44Ch02 (700f, 27.48% of 2547f):
 * S1[0](175f, broll_12) + S2[0](155f, broll_11) + S3[0](185f, broll_15) + S4[0](185f, broll_10) = 700f.
 */
export const brollDurationFrames = 700;

export const Ep44Ch02: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: 4, src: "audio/sfx/sfx_whoosh_tight.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[3].startFrame + 6, src: "audio/sfx/paper_snap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 6, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + S3[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + S5[1].startFrame + 6, src: "audio/sfx/metal_clank.wav", volume: 0.19, durationFrames: 18 },
    { frame: B5.startFrame + S5[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B5.startFrame - 12, endFrame: B5.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_database_tollbooth (0..595) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep44/broll/broll_12.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="THE ORIGINAL MOAT · ENTERPRISE RELATIONAL DATABASE TOLL BOOTH"
          badgeText="$19.6B · 78.8% GM"
          badgeSub="Sticky core transaction ledgers delivered near-79% gross margins."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep44/ep44_database_cylinder_cutout.png"
            label="FY24 SW SUPPORT: $19.6B"
            sublabel="78.8% GAAP C&S Margin!"
            position="top-right"
            stickerSize={204}
            startFrame={-6}
            durationFrames={180}
            seed={4421}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4422}>
            <SafeKicker label="THE LEGACY DATABASE TOLL BOOTH · WHY RIPPING OUT ORACLE FEELS IMPOSSIBLE" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep44/ep44_database_cylinder_cutout.png"
              x={720}
              y={216}
              cutoutWidth={440}
              rotationDeg={-1.5}
              startFrame={-12}
              callouts={[
                {
                  fromX: 550,
                  fromY: 320,
                  toX: 730,
                  toY: 360,
                  label: "FY24 SW SUPPORT: $19.6B",
                  noteX: 88,
                  noteY: 208,
                  curveOffset: -22,
                  startFrame: -18,
                },
                {
                  fromX: 1290,
                  fromY: 300,
                  toX: 1140,
                  toY: 356,
                  label: "78.8% GAAP C&S GM",
                  noteX: 1280,
                  noteY: 208,
                  curveOffset: 24,
                  startFrame: -14,
                },
                {
                  fromX: 1288,
                  fromY: 500,
                  toX: 1138,
                  toY: 468,
                  label: "BANKS · RETAIL · HOSPITALS",
                  noteX: 1280,
                  noteY: 472,
                  curveOffset: -22,
                  startFrame: -10,
                },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 238,
                backgroundColor: NBE_COLORS.ink,
                borderLeft: `9px solid ${NBE_COLORS.red}`,
                padding: "16px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 27, fontStyle: "italic", fontWeight: 700, color: "#FAFAF7" }}>
                Once an institution wires its core transaction ledger into Oracle, switching costs lock in recurring software fees.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                ORCL FY24 10-K
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_database_cylinder_cutout.png"
              items={[
                { label: "FY24 SW SUPPORT", value: "$19.61B RECURRING" },
                { label: "GAAP C&S GROSS MARGIN", value: "78.8% (FY24)", accent: true },
                { label: "SEGMENT MARGIN", value: "64.1% (FY24)" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4423}>
            <SafeKicker label="THE SOFTWARE CASH MACHINE · HIGH MARGINS WITH TINY FACTORY OVERHEAD" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard tag="01 · SW SUPPORT" sub="FY24 recurring renewals" accent="light" width={510} startFrame={-14}>
                $19.6B
              </HeroMetricCard>
              <HeroMetricCard tag="02 · C&S GROSS MARGIN" sub="FY24 GAAP margin" accent="red" width={510} startFrame={-14}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={-4}>
                  78.8%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="03 · FY24 CAPEX" sub="Just 13.0% of sales" accent="ink" width={510} startFrame={-14}>
                $6.87B
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep44/ep44_database_cylinder_cutout.png"
              tag="PURE CODE ECONOMICS"
              caption="Copying database software costs pennies — letting Oracle bank +$11.81B in FY24 free cash flow."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/desk_calculator_cutout.png"
              tag="STICKY ENTERPRISE BASE"
              caption="Cloud apps ($12.93B) and software licenses ($5.08B) stacked cleanly atop the $19.61B support core."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_database_cylinder_cutout.png"
              items={[
                { label: "FY24 TOTAL REV", value: "$52.96B" },
                { label: "FY24 FREE CASH FLOW", value: "+$11.81B", accent: true },
                { label: "FY24 DEPRECIATION", value: "$3.13B ONLY" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4424}>
            <SafeKicker label="SEC FILING RECEIPT · FY24 SEGMENT MIX BEFORE THE AI HARDWARE PIVOT" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="ORACLE CORPORATION · FY26 FORM 10-K COMPARATIVE SEGMENT TABLE (FY24 BASELINE)"
              filingMeta="SEC EDGAR ACCESSION 0001193125-26-277521 · CLOUD & SOFTWARE MARGIN PROFILE"
              excerptLines={[
                {
                  text: "In fiscal 2024, recurring software support generated $19.61 billion while cloud applications added $12.93 billion and OCI infrastructure was just $6.84 billion.",
                  highlightPhrase: "software support generated $19.61 billion",
                  highlightColor: "red",
                  highlightFrame: -12,
                },
                {
                  text: "That asset-light mix delivered 78.8% GAAP cloud and software gross margin and 64.1% segment operating margin across $52.96 billion in revenue.",
                  highlightPhrase: "78.8% GAAP cloud and software gross margin",
                  highlightColor: "red",
                  highlightFrame: -6,
                },
              ]}
              marginNote="Pure software toll booth!"
              x={116}
              y={184}
              width={1688}
              rotationDeg={-0.5}
              startFrame={-18}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_database_cylinder_cutout.png"
              items={[
                { label: "FY24 OCI SHARE", value: "12.9% ($6.84B)" },
                { label: "FY24 SW SUPPORT", value: "$19.61B (37.0%)" },
                { label: "FY24 GAAP C&S GM", value: "78.8%", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4425}>
            <SafeKicker label="THE UNASKED QUESTION · WHERE DID DECADES OF SOFTWARE WINDFALLS GO?" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "3px solid rgba(250,250,247,0.26)",
                  borderTop: "10px solid #FAFAF7",
                  padding: "28px 34px",
                  minHeight: 400,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.5 }}>
                    EXPECTED OUTCOME · PURE SOFTWARE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    A GIANT CASH VAULT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    Asset-light code without sprawling industrial plants naturally builds fortress balance sheets — just like Microsoft.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>
                  LOW DEBT · THICK EQUITY CUSHION
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  minHeight: 400,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    WHAT ORACLE ACTUALLY DID (FY18–22)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={-6}>
                      EMPTIED THE BUFFER
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    Instead of hoarding a rainy-day vault, Oracle poured $103.9 billion into buying back its own stock — flipping equity negative.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  MAY 2022 EQUITY: -$6.2 BILLION
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_wheel_cutout.png"
              items={[
                { label: "FY18–22 BUYBACKS", value: "$103.91B SPENT", accent: true },
                { label: "MAY 2022 EQUITY", value: "-$6.22B (NEGATIVE)" },
                { label: "NEXT AUDIT", value: "THE BUYBACK DRAIN" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_buyback_era (595..1161) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep44/broll/broll_11.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="FY18–FY22 CAPITAL ALLOCATION · THE $103.9B BUYBACK ERA"
            badgeText="-$6.2B EQUITY"
            badgeSub="Heavy share buybacks shrank share count — and erased the equity buffer."
            brightness={1.06}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4426}>
            <SafeKicker label="THE EQUITY DRAIN · DEBT ROSE WHILE BUYBACKS WIPED OUT STOCKHOLDERS' EQUITY" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <StagedMarkerLineChart
                title="HOW *$103.9B* IN BUYBACKS DROVE *EQUITY* TO *-$6.2B* (MAY 2022)"
                subtitle="Oracle SEC Form 10-K & Q2 FY27 10-Q · Total Debt vs. Stockholders' Equity ($B; May 22 equity floored at -$6.2B)"
                surface="ink"
                framed={false}
                width={1744}
                height={560}
                maxValue={180}
                calloutText="FY18–22 BUYBACKS $103.9B → MAY 2022 EQUITY -$6.2B"
                calloutFrame={-10}
                seed={4426}
                animateHeader={false}
                series={[
                  {
                    name: "Total Debt ($B)",
                    isRed: true,
                    revealStartFrame: -28,
                    revealDurationFrames: 18,
                    points: [
                      { label: "May 22 (Pre-Cerner)", value: 75.86, displayValue: "$75.9B" },
                      { label: "May 25 (FY25)", value: 92.57, displayValue: "$92.6B" },
                      { label: "May 26 (FY26)", value: 129.54, displayValue: "$129.5B" },
                      { label: "Nov 26 (Q2 FY27)", value: 134.85, displayValue: "$134.9B" },
                    ],
                  },
                  {
                    name: "Stockholders' Equity ($B)",
                    isRed: false,
                    revealStartFrame: -24,
                    revealDurationFrames: 18,
                    points: [
                      { label: "May 22 (Pre-Cerner)", value: 0, displayValue: "-$6.2B" },
                      { label: "May 25 (FY25)", value: 20.45, displayValue: "$20.5B" },
                      { label: "May 26 (FY26)", value: 42.51, displayValue: "$42.5B" },
                      { label: "Nov 26 (Q2 FY27)", value: 81.24, displayValue: "$81.2B" },
                    ],
                  },
                ]}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/share_cert_cutout.png"
              items={[
                { label: "FY18–22 BUYBACKS", value: "$103.91B ($36.1B FY19)" },
                { label: "MAY 2022 EQUITY", value: "-$6.22B (DEFICIT -$31.3B)", accent: true },
                { label: "MAY 2022 SHARES", value: "2,665M (MULTI-YR LOW)" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4427}>
            <SafeKicker label="THE BUYBACK RECEIPT · $103.9B SPENT REPURCHASING STOCK (FY18–FY22)" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard tag="01 · FY18–22 TOTAL" sub="5-year stock buybacks" accent="light" width={510} startFrame={-14}>
                $103.9B
              </HeroMetricCard>
              <HeroMetricCard tag="02 · FY19 PEAK YEAR" sub="Single-year buybacks" accent="ink" width={510} startFrame={-14}>
                $36.1B
              </HeroMetricCard>
              <HeroMetricCard tag="03 · MAY 2022 EQUITY" sub="Flipped negative" accent="red" width={510} startFrame={-14}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={-4}>
                  -$6.2B
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/share_cert_cutout.png"
              tag="SHARE COUNT SHRANK TO 2,665M"
              caption="Aggressive repurchases boosted per-share optics while draining retained earnings to -$31.34B."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/vault_wheel_cutout.png"
              tag="NO RAINY-DAY VAULT LEFT"
              caption="Unlike debt-free rivals, Oracle entered the 2022 rate hike cycle with negative book equity."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/share_cert_cutout.png"
              items={[
                { label: "5-YR BUYBACK OUTFLOW", value: "$103.91B (FY18–22)" },
                { label: "RETAINED DEFICIT", value: "-$31.34B (MAY 2022)", accent: true },
                { label: "SOURCE", value: "ORCL FY20 & FY23 10-K" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4428}>
            <SafeKicker label="THE CONSEQUENCE · ZERO EQUITY CUSHION BEFORE HARDWARE COSTS HIT" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "3px solid rgba(250,250,247,0.26)",
                  borderTop: "10px solid #FAFAF7",
                  padding: "28px 34px",
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.5 }}>
                    WHAT WORKED IN SOFTWARE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    2,665M SHARES
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    When capital spending is tiny, returning every dollar via debt-backed buybacks looks painless in low-rate credit markets.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(250,250,247,0.24)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>LOW-CAPEX FINANCIAL ENGINEERING</span>
                  <Img src={staticFile("media/nbe/share_cert_cutout.png")} style={{ width: 84, height: 64, objectFit: "contain" }} />
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    WHAT BROKE THE MODEL
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={-6}>
                      BUFFER GONE
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    Stockholders&apos; equity dropped below zero (-$6.22B) right before a $28.2B acquisition and a $94.5B AI hardware race.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>NO EQUITY SHOCK ABSORBER</span>
                  <Img src={staticFile("media/nbe/vault_wheel_cutout.png")} style={{ width: 84, height: 64, objectFit: "contain" }} />
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_wheel_cutout.png"
              items={[
                { label: "BUYBACK ERA", value: "$103.9B (FY18–22)" },
                { label: "EQUITY FLOOR", value: "-$6.22B (MAY 2022)", accent: true },
                { label: "NEXT HIT (JUN 2022)", value: "$28.2B CERNER DEAL" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4429}>
            <SafeKicker label="THE EQUITY BUFFER FLIP · FROM SURPLUS TO NEGATIVE BOOK VALUE" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <SplitFlapCounterNBE
                label="MAY 2022 BOOK EQUITY"
                fromValue="$103.9B"
                toValue="-$6.2B"
                flipFrame={6}
                flipDuration={10}
                tone="red"
                width={560}
                fontSize={92}
              />
              <div
                style={{
                  flex: 1,
                  backgroundColor: NBE_COLORS.ink,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderLeft: `10px solid ${NBE_COLORS.red}`,
                  padding: "28px 34px",
                  color: "#FAFAF7",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  ONE MONTH LATER · JUNE 8, 2022
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
                  THEN CAME A $28.2B ALL-CASH DEAL
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32 }}>
                  With book equity already negative, Oracle wrote a $28.2 billion check for healthcare software firm Cerner using a $15.7B bridge loan.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep44/ep44_bond_certificate_cutout.png"
              tag="BORROWING CAPACITY ABSORBED EARLY"
              caption="Cerner lifted total debt to $90.5B before the generative AI GPU race had even kicked off."
              left={88}
              bottom={242}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/share_cert_cutout.png"
              items={[
                { label: "MAY 2022 EQUITY", value: "-$6.22B" },
                { label: "JUNE 2022 DEAL", value: "$28.2B CERNER CASH", accent: true },
                { label: "POST-DEAL DEBT", value: "$90.48B" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_cerner_debt_load (1161..1617) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep44/broll/broll_15.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="JUNE 8, 2022 · HEALTHCARE MEGA-ACQUISITION (ORCL FY23 10-K)"
            badgeText="$28.2B CERNER"
            badgeSub="Lifted Oracle total debt to $90.5B right as benchmark interest rates jumped."
            brightness={1.06}
          >
            <BrollRedMarkerSpotNBE
              kind="circle"
              x={1100}
              y={210}
              width={680}
              height={300}
              label="$28.2B CERNER DEAL · $15.7B BRIDGE"
              color={NBE_COLORS.red}
              startFrame={2}
              durationFrames={180}
              seed={4430}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4431}>
            <SafeKicker label="THE PRE-AI DEBT STEP-UP · CERNER ATE BORROWING ROOM AS RATES SPIKED" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 192,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <PriceTagFlipCompare
                leftTagLabel="PRE-CERNER LEDGER · MAY 2022"
                leftItemTitle="LEGACY SOFTWARE DEBT"
                leftBaseYear="BOOK EQUITY"
                leftEndYear="TOTAL DEBT"
                leftDelta="$75.9B"
                leftEquivLine="Equity -$6.2B · 2,665M Shares"
                leftNote="Prior to June 8, 2022 close"
                gapRatio="+$14.6B"
                gapLabel="NET DEBT JUMP"
                rightTagLabel="POST-CERNER · ORCL FY23 10-K"
                rightItemTitle="$28.2B ALL-CASH DEAL"
                rightBaseYear="BRIDGE LOAN"
                rightEndYear="TOTAL DEBT"
                rightDelta="$90.5B"
                rightEquivLine="$15.7B Bridge Facility · Rising Rates"
                rightNote="Before AI GPU build began"
                rightFooterNote="Precious credit capacity gone."
                sourceLabel="ORACLE CORP FY23 FORM 10-K · CERNER ACQUISITION RECORD"
                startFrame={-12}
                width={1360}
                playSfx={false}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "DEAL PRICE (6/8/22)", value: "$28.2B CASH (CERNER)" },
                { label: "BRIDGE FACILITY", value: "$15.7B DEBT BRIDGE", accent: true },
                { label: "POST-DEAL TOTAL DEBT", value: "$90.48B" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4432}>
            <SafeKicker label="THE CERNER DEBT BRIDGE · FROM $75.9B TO $90.5B BEFORE AI EVEN STARTED" tone="red" />
            <MarkerWaterfallChart
              title="HOW THE *$28.2B CERNER DEAL* PUSHED ORACLE DEBT TO *$90.5B*"
              subtitle="Oracle Corp Form 10-K (FY23) · Total Debt Bridge ($B; $15.7B Cerner acquisition bridge loan, net of maturities)"
              steps={[
                { label: "Pre-Cerner Debt", delta: 75.86, displayValue: "$75.9B", kind: "start" },
                { label: "Cerner Bridge Loan", delta: 15.7, displayValue: "+$15.7B", kind: "positive", isRed: true },
                { label: "Maturities / Net", delta: -1.08, displayValue: "-$1.1B", kind: "negative" },
                { label: "Post-Deal Debt", delta: 90.48, displayValue: "$90.5B", kind: "total", isRed: true },
              ]}
              surface="cream"
              x={88}
              y={172}
              width={1744}
              height={555}
              startFrame={-28}
              seed={4432}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "PRE-DEAL DEBT", value: "$75.86B" },
                { label: "CERNER BRIDGE LOAN", value: "+$15.70B (6/8/22)", accent: true },
                { label: "POST-DEAL TOTAL", value: "$90.48B DEBT LOAD" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_ai_crossroads (1617..2019) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep44/broll/broll_10.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="THE AI CROSSROADS · FY24 STILL LOOKED CLASSIC SOFTWARE ON PAPER"
          badgeText="13% CAPEX / REV"
          badgeSub="Oracle spent just $6.87B on CapEx — while larger rivals held cash reserves."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4433}>
              <SafeKicker label="FY24 CAPITAL INTENSITY · JUST 13% OF $53.0B SALES WENT TO CAPEX" tone="red" />
              <MarkerSplitBar
                title="FY24 REVENUE SPLIT: *13%* CAPEX VS. *87%* NON-CAPEX"
                subtitle="Oracle Corp FY24 Form 10-K ($52.96B revenue; $6.87B cash CapEx) — before hyperscale server campuses"
                segments={[
                  { label: "FY24 Cash CapEx ($6.87B)", value: 13.0, displayValue: "13%", isRed: true },
                  { label: "Remaining Revenue ($46.09B)", value: 87.0, displayValue: "87%" },
                ]}
                surface="ink"
                x={88}
                y={172}
                width={1744}
                height={315}
                startFrame={-28}
                seed={4433}
              />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  bottom: 226,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 28,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                    borderLeft: `9px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "18px 24px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                    ORACLE STARTING LINE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: "#FAFAF7", lineHeight: 1.28, marginTop: 6 }}>
                    Heavy post-Cerner debt ($90.5B), thin equity cushion, and no global hyperscale campus footprint yet.
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: "2.5px solid rgba(250,250,247,0.28)",
                    borderLeft: "9px solid #FAFAF7",
                    padding: "18px 24px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: "rgba(250,250,247,0.78)", letterSpacing: 1.4 }}>
                    HYPERSCALE RIVALS (MSFT / AMZN)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: "#FAFAF7", lineHeight: 1.28, marginTop: 6 }}>
                    Already held massive unencumbered cash vaults ($76.8B MSFT, $123.0B AMZN FY25) ready to deploy.
                  </div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/server_rack_cutout.png"
                items={[
                  { label: "FY24 ORCL CAPEX", value: "13.0% OF SALES ($6.87B)", accent: true },
                  { label: "FY24 ORCL REVENUE", value: "$52.96B" },
                  { label: "COMPETITOR EDGE", value: "UNENCUMBERED CASH VAULTS" },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4434}>
            <SafeKicker label="ENTERING THE GPU RACE · LATECOMER HARDWARE SCALE ON A LEVERAGED LEDGER" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_COLORS.ink}`,
                  padding: "28px 34px",
                  minHeight: 400,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                    ON PAPER (FY24)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 12 }}>
                    CLASSIC SOFTWARE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.34, marginTop: 16 }}>
                    CapEx consumed just 13% of revenue and OCI represented only 12.9% of Oracle&apos;s top line.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>+$11.8B FREE CASH FLOW</span>
                  <Img src={staticFile("media/ep44/ep44_database_cylinder_cutout.png")} style={{ width: 82, height: 64, objectFit: "contain" }} />
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "28px 34px",
                  minHeight: 400,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    UNDER THE HOOD (AI SCRAMBLE)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={-6}>
                      HEAVY DEBT START
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    To chase mega AI cluster deals without giant cash reserves, every new server hall had to lean on borrowed money.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>NO HYPERSCALE CAMPUS HEAD START</span>
                  <Img src={staticFile("media/nbe/server_rack_cutout.png")} style={{ width: 82, height: 64, objectFit: "contain" }} />
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gpu_chip_cutout.png"
              items={[
                { label: "FY24 CAPEX RATIO", value: "13.0% OF SALES" },
                { label: "6M FY27 CAPEX RATIO", value: "143.2% OF SALES", accent: true },
                { label: "JUMP IN INTENSITY", value: "11× HIGHER SHARE" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_backlog_teaser_loop (2019..2547) ==================== */}
      <Sequence from={B5.startFrame + S5[0].startFrame} durationInFrames={S5[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4435}>
              <SafeKicker label="THE WALL STREET SHOCK · A LATECOMER UNVEILS A COLOSSAL ORDER BOOK" tone="ink" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 196,
                  backgroundColor: NBE_COLORS.paper,
                  border: `4px solid ${NBE_COLORS.ink}`,
                  padding: "32px 40px",
                  boxShadow: "12px 12px 0 rgba(17,17,17,0.28)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 10 }}>
                  HEAVY LEGACY DEBT · THIN EQUITY · MASSIVE AI DEMAND
                </div>
                <EditorialHeadlineReveal
                  text="WITHIN ONE YEAR, ORACLE STUNNED WALL STREET WITH A *$638 BILLION* ORDER BOOK"
                  fontSize={52}
                  color={NBE_COLORS.ink}
                  italicColor={NBE_COLORS.red}
                  startFrame={-12}
                />
              </div>
              <CutoutSpecimenStrip
                src="media/ep44/ep44_bond_certificate_cutout.png"
                tag="STARTING LINE · HEAVY DEBT"
                caption="Buybacks and Cerner left Oracle entering the AI scramble with $90.5B debt and thin equity."
                left={88}
                bottom={238}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/server_rack_cutout.png"
                tag="THE SURPRISE · $638B BACKLOG"
                caption="Major AI labs scrambled for GPU clusters — pushing Oracle's RPO up 4.6× in twelve months."
                right={88}
                bottom={238}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/gpu_chip_cutout.png"
                items={[
                  { label: "MAY 2025 RPO", value: "$138B" },
                  { label: "MAY 2026 RPO", value: "$638B (4.6× JUMP)", accent: true },
                  { label: "THE PARADOX", value: "WHY IT DRAINED CASH" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B5.startFrame + S5[1].startFrame} durationInFrames={S5[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4436}>
            <SafeKicker label="THE $638 BILLION ORDER BOOK · RPO BACKLOG EXPLODED 4.6× IN 12 MONTHS" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <SplitFlapCounterNBE
                label="ORCL RPO BACKLOG (FY25 → FY26)"
                fromValue="$138B"
                toValue="$638B"
                flipFrame={6}
                flipDuration={10}
                tone="paper"
                width={620}
                fontSize={104}
              />
              <div
                style={{
                  flex: 1,
                  backgroundColor: NBE_COLORS.ink,
                  border: "4px solid #FFFFFF",
                  padding: "28px 34px",
                  color: "#FAFAF7",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "10px 10px 0 rgba(17,17,17,0.32)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  TWO QUESTIONS FOR CHAPTER 3
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
                  HOW DID WINNING $638B DRAIN THE TREASURY?
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32 }}>
                  Signed future contracts sit in a footnote — while physical GPUs, switches, and concrete demand $59.3B cash up front.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/server_rack_cutout.png"
              tag="BACKLOG IS A PROMISE TO PAY LATER"
              caption="Only 15% of Oracle's $638B backlog converts into revenue inside the next 12 months."
              left={88}
              bottom={242}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "MAY 25 RPO", value: "$138B" },
                { label: "MAY 26 & NOV 26 RPO", value: "$638B", accent: true },
                { label: "NEXT CHAPTER", value: "CH03 · THE CASH CHASM" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[2].startFrame} durationInFrames={S5[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4437}>
            <SafeKicker label="THE LATECOMER'S TRADE-OFF · MEGA BACKLOG VS. UPFRONT TREASURY DRAIN" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard tag="01 · STARTING DEBT" sub="After buybacks & Cerner" accent="light" width={510} startFrame={-14}>
                $90.5B
              </HeroMetricCard>
              <HeroMetricCard tag="02 · RPO BACKLOG" sub="Jumped from $138B" accent="red" width={510} startFrame={-14}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={-4}>
                  $638B
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="03 · 6M FY27 CAPEX" sub="143.2% of revenue" accent="ink" width={510} startFrame={-14}>
                $59.3B
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep44/ep44_datacenter_chiller_cutout.png"
              tag="WHY WINNING CONTRACTS DRAINS CASH"
              caption="Before a single dollar of multi-year rent clears, Oracle has to pay for chips, power, and cooling."
              left={88}
              bottom={242}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gpu_chip_cutout.png"
              items={[
                { label: "DEBT HEADSTART", value: "$90.48B PRE-AI" },
                { label: "CONTRACTED BACKLOG", value: "$638B RPO", accent: true },
                { label: "IMMEDIATE BILL", value: "CAPEX > 143% OF SALES" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[3].startFrame} durationInFrames={S5[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4438}>
            <SafeKicker label="UP NEXT · CHAPTER 3: THE $638 BILLION BACKLOG AND THE CASH CHASM" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                backgroundColor: NBE_COLORS.ink,
                border: "4px solid #FFFFFF",
                padding: "36px 44px",
                boxShadow: "12px 12px 0 rgba(17,17,17,0.34)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.8, marginBottom: 12 }}>
                INSIDE THE RPO FOOTNOTE &amp; OPERATING CASH AUDIT
              </div>
              <EditorialHeadlineReveal
                text="PROMISED BILLINGS HIT *$638B* — WHILE UPFRONT CAPEX HIT *143%* OF REVENUE"
                fontSize={52}
                color="#FAFAF7"
                italicColor={NBE_SURFACES.ink.accentText}
                startFrame={-12}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep44/ep44_datacenter_chiller_cutout.png"
              tag="NEXT: THE CAPEX-TO-BACKLOG BRIDGE BOARD"
              caption="Watch how $59.3B in half-year CapEx and a $13.3B refund rule opened a massive cash chasm."
              left={88}
              bottom={242}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/server_rack_cutout.png"
              items={[
                { label: "RPO SURGE", value: "$138B → $638B" },
                { label: "6M FY27 CAPEX", value: "$59.3B (143% REV)", accent: true },
                { label: "NEXT CHAPTER", value: "CH03 · CASH CHASM" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
