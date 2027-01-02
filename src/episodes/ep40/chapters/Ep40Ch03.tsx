import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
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
  MarkerFlowDiagram,
  MarkerSplitBar,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { AsymmetricDecoyMenuBoard } from "../../../components/nbe/AsymmetricDecoyMenuBoard";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp40Chapter,
} from "./chapterHelpers";

const CH03 = getEp40Chapter("ch03"); // 2187f (72.9s)
const B1 = getBeat(CH03, "b01_tradeoff_friction"); // 0..514 (514f)
const B2 = getBeat(CH03, "b02_reason_based_shortcut"); // 514..1053 (539f)
const B3 = getBeat(CH03, "b03_ariely_economist_test"); // 1053..1629 (576f)
const B4 = getBeat(CH03, "b04_zero_sale_lift"); // 1629..2187 (558f)

const makeSlices = (total: number, parts: readonly number[]) => {
  const out: Array<{ startFrame: number; durationFrames: number }> = [];
  let cursor = 0;
  parts.forEach((d, idx) => {
    const dur = idx === parts.length - 1 ? total - cursor : d;
    out.push({ startFrame: cursor, durationFrames: dur });
    cursor += dur;
  });
  return out;
};

const S1 = makeSlices(B1.durationFrames, [165, 175, 174]); // 165+175+174 = 514f
const S2 = makeSlices(B2.durationFrames, [165, 190, 184]); // 165+190+184 = 539f
const S3 = makeSlices(B3.durationFrames, [165, 131, 115, 165]); // 165+131+115+165 = 576f
const S4 = makeSlices(B4.durationFrames, [184, 190, 184]); // 184+190+184 = 558f

/**
 * Disjoint single-mount B-roll clips for Ep40Ch03 (4 clips × 165f = 660f, 30.18% of 2187f):
 * S1[0](165f) + S2[0](165f) + S3[0](165f) + S3[3](165f) = 660f.
 */
export const brollDurationFrames = 660;

export const Ep40Ch03: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 14, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[2].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B4.startFrame + S4[1].startFrame - 10, endFrame: B4.startFrame + S4[1].startFrame, fadeFrames: 4 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_tradeoff_friction (0..514) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep40/broll/broll_15.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="COGNITIVE FRICTION UNDER QUEUE PRESSURE · APPLES VS. ORANGES"
          badgeText="NO FAIR-VALUE METER"
          badgeSub="Comparing exact cash against fuzzy quality in a vacuum stalls your hand."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1100}
            y={170}
            width={710}
            height={226}
            label="RAW DOLLARS VS. FUZZY QUALITY: HARD TRADE-OFFS FEEL RISKY"
            color={NBE_COLORS.red}
            startFrame={8}
            durationFrames={148}
            seed={4041}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4042}>
              <SafeKicker label="THE VALUATION VACUUM · WHY TWO-OPTION MENUS STALL SHOPPERS" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 192,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 28,
                }}
              >
                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3.5px solid ${NBE_COLORS.ink}`,
                    borderTop: `10px solid ${NBE_COLORS.ink}`,
                    padding: "28px 32px",
                    boxShadow: "10px 10px 0px rgba(17,17,17,0.12)",
                    minHeight: 420,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                      DIMENSION A · EXACT &amp; PAINFUL
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 76, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 12 }}>
                      RAW CASH OUT
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.34, marginTop: 14 }}>
                      Dollars leaving your card are crystal clear. Paying $66 extra for a bundle or $4.50 extra for popcorn hits your wallet immediately.
                    </div>
                  </div>
                  <div style={{ borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 14, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.ink }}>
                    CERTAIN COST: IMMEDIATE DOLLAR LOSS
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.ink,
                    border: `3.5px solid ${NBE_COLORS.red}`,
                    borderTop: `10px solid ${NBE_COLORS.red}`,
                    padding: "28px 32px",
                    color: "#FAFAF7",
                    boxShadow: "10px 10px 0px rgba(17,17,17,0.16)",
                    minHeight: 420,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                      DIMENSION B · VAGUE &amp; UNCERTAIN
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 76, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                      <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                        FUZZY QUALITY
                      </RedPenWrap>
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.34, marginTop: 14 }}>
                      Nobody carries an internal meter telling you exact fair dollar value for extra popcorn ounces or weekend print archives.
                    </div>
                  </div>
                  <div style={{ borderTop: "2px dashed rgba(250,250,247,0.24)", paddingTop: 14, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    AMBIGUOUS GAIN: STALLS BUYER TOWARD CHEAP DEFAULT
                  </div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/brass_gauge_cutout.png"
                items={[
                  { label: "INTERNAL METER", value: "NONE FOR FUZZY SPECS" },
                  { label: "2-OPTION REACTION", value: "TRADE-OFF FEELS RISKY" },
                  { label: "DEFAULT FALLBACK", value: "STAY ON CHEAP TIER", accent: true },
                ]}
                bottom={88}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4043}>
            <SafeKicker label="DECISION PARALYSIS AT CHECKOUT · WHY HARD TRADE-OFFS STALL" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep40/print_bundle_cutout.png"
              x={720}
              y={204}
              cutoutWidth={436}
              rotationDeg={-3}
              startFrame={-10}
              callouts={[
                {
                  fromX: 550,
                  fromY: 360,
                  toX: 740,
                  toY: 382,
                  label: "APPLES VS. ORANGES IN A VACUUM",
                  noteX: 96,
                  noteY: 226,
                  curveOffset: -26,
                  startFrame: -16,
                },
                {
                  fromX: 1270,
                  fromY: 310,
                  toX: 1125,
                  toY: 360,
                  label: "QUEUE FORMING BEHIND YOU",
                  noteX: 1292,
                  noteY: 224,
                  curveOffset: 24,
                  startFrame: -12,
                },
                {
                  fromX: 1260,
                  fromY: 530,
                  toX: 1110,
                  toY: 492,
                  label: "BRAIN HUNTS FOR A CLEAN ALIBI",
                  noteX: 1292,
                  noteY: 496,
                  curveOffset: -24,
                  startFrame: -8,
                },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 240,
                backgroundColor: "#181B22",
                border: "2px solid rgba(250,250,247,0.24)",
                borderLeft: `9px solid ${NBE_COLORS.red}`,
                padding: "16px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 27, fontStyle: "italic", fontWeight: 700, color: "#FAFAF7" }}>
                When fair value feels blurry, buyers look for one local comparison they can win outright.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                COGNITIVE SHORTCUT
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/queue_dispenser_cutout.png"
              items={[
                { label: "VACUUM COMPARISON", value: "HIGH MENTAL EFFORT" },
                { label: "BUYER INSTINCT", value: "AVOID REGRET & RISK" },
                { label: "WHAT UNLOCKS SPEND", value: "A DEFENSIBLE REASON", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_reason_based_shortcut (514..1053) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep40/broll/broll_11.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="split"
            side="left"
            kicker="ITAMAR SIMONSON (1989) · CHOICE BASED ON REASONS"
            markerNote="Uncertain buyers hunt a clean alibi!"
            brightness={1.06}
          >
            <div
              style={{
                position: "absolute",
                left: 52,
                right: 52,
                top: 112,
                bottom: 98,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  color: "#FFFFFF",
                  borderLeft: `8px solid ${NBE_COLORS.red}`,
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                  JOURNAL OF CONSUMER RESEARCH · 1989
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 50, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                  THE REASON-BASED ALIBI
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.ink}`,
                    padding: "18px 24px",
                    boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                    WITHOUT A DECOY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                    AMBIGUOUS 2-WAY TRADE-OFF
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                    Cheap tier saves cash; top tier offers quality — neither wins outright.
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.red}`,
                    borderTop: `8px solid ${NBE_COLORS.red}`,
                    padding: "18px 24px",
                    boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                    WITH AN ASYMMETRIC DECOY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                    TARGET CRUSHES DECOY 1-ON-1
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                    Beating the decoy hands your brain a clean, rational justification to upgrade.
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  padding: "14px 20px",
                }}
              >
                <Img
                  src={staticFile("media/nbe/office_stamp_cutout.png")}
                  style={{ width: 88, height: 70, objectFit: "contain", flexShrink: 0 }}
                />
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                    SIMONSON (1989 · P &lt; 0.05)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                    Even sold-out decoys still lifted the dominating target.
                  </div>
                </div>
              </div>
            </div>
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4044}>
            <SafeKicker label="SIMONSON (1989) MECHANISM · THE REASON-BASED CHOICE SHORTCUT" tone="red" />
            <MarkerFlowDiagram
              title="HOW AN *ASYMMETRIC DECOY* HANDS YOUR BRAIN A *CLEAN ALIBI*"
              subtitle="Itamar Simonson (1989, JCR 16(2):158–174): shoppers substitute an easy local dominance win for a hard trade-off"
              layout="triangle"
              surface="cream"
              x={88}
              y={170}
              width={1744}
              height={556}
              startFrame={-12}
              seed={4044}
              nodes={[
                { id: "fuzzy", label: "01 · FUZZY TRADE-OFF", sub: "Cash vs. quality stalls" },
                { id: "foil", label: "02 · DOMINATED DECOY", sub: "Target beats decoy 1-on-1" },
                { id: "alibi", label: "03 · RATIONAL ALIBI", sub: "Upgrade feels sharp!", isRed: true },
              ]}
              edges={[
                { from: "fuzzy", to: "foil", label: "Hunt Easy Comparison" },
                { from: "foil", to: "alibi", label: "Outright Dominance", isRed: true },
                { from: "alibi", to: "fuzzy", label: "Skips Price Agony", isRed: true },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/office_stamp_cutout.png"
              items={[
                { label: "HARD QUESTION", value: "IS BUNDLE WORTH +$66?" },
                { label: "EASY REPLACEMENT", value: "BUNDLE BEATS PRINT ALONE!" },
                { label: "EMPIRICAL PROOF", value: "SIMONSON (1989 · P<0.05)", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4045}>
            <SafeKicker label="PRIMARY DECISION-SCIENCE RECORD · SIMONSON (JCR 1989)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="JOURNAL OF CONSUMER RESEARCH 16(2), 158–174 (1989) · ITAMAR SIMONSON"
              filingMeta="CHOICE BASED ON REASONS · ASYMMETRIC DOMINANCE & JUSTIFICATION UNDER UNCERTAINTY"
              excerptLines={[
                {
                  text: "When buyers lack crisp preferences between price and quality, they search for selections backed by clear, defensible reasons — especially when expecting others to evaluate their decision.",
                  highlightPhrase: "selections backed by clear, defensible reasons",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "An asymmetrically dominated alternative supplies an unambiguous dominance victory (p < 0.05), making the dominating target feel unmistakably smarter even if the cheap tier still trades off.",
                  highlightPhrase: "unambiguous dominance victory (p < 0.05)",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
              ]}
              marginNote="Beating the decoy feels sharp & rational!"
              x={140}
              y={174}
              width={1640}
              startFrame={-12}
            />
            <CutoutSpecimenStrip
              src="media/ep40/menu_stamp_cutout.png"
              tag="SUBSTITUTION OF QUESTIONS"
              caption="Instead of asking 'Do I really need the top tier?', your brain answers 'This crushes the middle tier!'"
              left={88}
              bottom={236}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/gavel_cutout.png"
              tag="STRONGER WHEN ACCOUNTABLE"
              caption="Simonson found the attraction effect grew even stronger when buyers had to justify their choice aloud."
              right={88}
              bottom={236}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/mint_scale_cutout.png"
              items={[
                { label: "DECISION SCIENTIST", value: "ITAMAR SIMONSON (1989)" },
                { label: "CORE MECHANISM", value: "REASON-BASED ALIBI", accent: true },
                { label: "NEXT TEST", value: "ARIELY MIT SLOAN COHORT" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_ariely_economist_test (1053..1629) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep40/broll/broll_12.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="DAN ARIELY MIT SLOAN CLASSROOM TEST · THE ECONOMIST PLANS"
            badgeText="2-OPTION COHORT: 68% WEB"
            badgeSub="Without a middle anchor, 68 of 100 MIT Sloan MBAs stayed on $59 web access."
            brightness={1.03}
          >
            <BrollFloatingStatChartNBE
              title="2-OPTION MIT MBA COHORT"
              unitLabel="N = 100 MBAs"
              bars={[
                { label: "$59 Web-Only Plan", value: 68, displayValue: "68% (68)" },
                { label: "$125 Print + Web Bundle", value: 32, displayValue: "32% (32)", isRed: true },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={158}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4046}>
            <SafeKicker label="GROUP A BASELINE (NO DECOY) · 100 MIT SLOAN MBA STUDENTS" tone="red" />
            <MarkerSplitBar
              title="WITHOUT A DECOY: *68%* STAYED FRUGAL ON *$59 WEB ACCESS*"
              subtitle="Dan Ariely MIT Sloan classroom test (n = 100 MBAs offered only $59 Web vs. $125 Print + Web bundle)"
              x={88}
              y={170}
              width={1744}
              height={320}
              surface="cream"
              startFrame={-12}
              seed={4046}
              segments={[
                { label: "$59 Web Access (68 Students · $4,012)", value: 68, displayValue: "68% WEB ($59)" },
                { label: "$125 Print + Web (32 Students · $4,000)", value: 32, displayValue: "32% BUNDLE", isRed: true },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 244,
                backgroundColor: NBE_COLORS.ink,
                border: `3.5px solid ${NBE_COLORS.ink}`,
                borderTop: `8px solid ${NBE_COLORS.red}`,
                padding: "20px 28px",
                color: "#FAFAF7",
                boxShadow: "0 16px 34px rgba(17,17,17,0.22)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                  2-OPTION COHORT ARITHMETIC · (68 × $59) + (32 × $125)
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 900, color: "#FFFFFF" }}>
                  TOTAL COHORT REVENUE: $8,012
                </div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.92)", lineHeight: 1.32 }}>
                Facing a raw $66 price jump with zero middle benchmark on the page, more than two-thirds of MBA students judged paper issues too expensive.
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep40/print_bundle_cutout.png"
              items={[
                { label: "$59 WEB COHORT", value: "68 STUDENTS ($4,012)" },
                { label: "$125 BUNDLE COHORT", value: "32 STUDENTS ($4,000)" },
                { label: "2-OPTION REVENUE", value: "$8,012 / 100 MBAS", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4047}>
            <SafeKicker label="WHY PAPER LOST ALONE · THE +$66 UPGRADE WALL" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 194,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "3.5px solid rgba(250,250,247,0.34)",
                  borderTop: "10px solid rgba(250,250,247,0.72)",
                  padding: "28px 32px",
                  color: "#FAFAF7",
                  minHeight: 416,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.76)", letterSpacing: 1.5 }}>
                    PLAN 01 · DIGITAL WEB ACCESS ($59)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 84, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.94, marginTop: 12 }}>
                    68% PICKED
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32, marginTop: 14 }}>
                    Clean $59 entry fee covered every article online without paying more than double for weekly paper copies.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(250,250,247,0.22)", paddingTop: 14, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.78)" }}>
                  68 × $59 = $4,012 SUBSCRIPTION CASH
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 32px",
                  color: "#FAFAF7",
                  minHeight: 416,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    PLAN 02 · PRINT + WEB BUNDLE ($125)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 84, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.94, marginTop: 12 }}>
                    ONLY 32%
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.32, marginTop: 14 }}>
                    Without an anchor at $125, paying +$66 (+112%) for print magazines that might stack unread on a desk looked wasteful.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(255,122,115,0.36)", paddingTop: 14, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  32 × $125 = $4,000 SUBSCRIPTION CASH
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/desk_calculator_cutout.png"
              items={[
                { label: "TEST SETTING", value: "MIT SLOAN MBA CLASSROOM" },
                { label: "WITHOUT DECOY", value: "68% STAYED AT $59" },
                { label: "BASELINE COHORT REV", value: "$8,012 / 100 STUDENTS", accent: true },
              ]}
              bottom={88}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep40/broll/broll_13.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="ENTER THE $125 PRINT-ONLY DECOY · IDENTICAL TOP PRICE"
          badgeText="$125 PRINT ALONE: 0 SOLD"
          badgeSub="Adding a 0-sale print-only tier at $125 flipped the entire cohort."
          brightness={1.05}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep40/print_bundle_cutout.png"
            label="FREE WEB ILLUSION"
            sublabel="$125 Bundle crushes $125 Print alone!"
            position="top-right"
            stickerSize={192}
            startFrame={8}
            durationFrames={148}
            seed={4048}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_zero_sale_lift (1629..2187) — HERO INNOVATION BET ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4049}>
              <SafeKicker label="THE ZERO-SALE REVENUE MACHINE · ARIELY MIT SLOAN FULL AD COHORT" tone="ink" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 202,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "stretch",
                  gap: 38,
                }}
              >
                <HeroMetricCard tag="PRINT-ONLY DECOY" sub="Not 1 student picked it!" accent="light" width={510} startFrame={-12}>
                  0% SOLD
                </HeroMetricCard>
                <HeroMetricCard tag="$125 BUNDLE SURGE" sub="Jumped +52 pp from 32%!" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    84% PICK
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="COHORT REV LIFT" sub="+$3,432 per 100 MBAs!" accent="light" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                    +42.8%
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep40/print_bundle_cutout.png"
                tag="WEB ACCESS SUDDENLY LOOKED 'FREE'"
                caption="Seeing Print Only at $125 next to Print + Web at $125 turned the bundle into an irresistible two-for-one."
                left={88}
                bottom={244}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/cash_brick_cutout.png"
                tag="REVENUE JUMPED WITHOUT 1 DECOY SALE"
                caption="Cohort revenue climbed from $8,012 to $11,444 (+$3,432) purely because 52 students upgraded from $59 to $125."
                right={88}
                bottom={244}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep40/menu_stamp_cutout.png"
                items={[
                  { label: "$59 WEB SHARE", value: "68% → 16% (-52 PP)" },
                  { label: "$125 PRINT DECOY", value: "0% (0 OF 100 MBAS)" },
                  { label: "$125 BUNDLE SHARE", value: "32% → 84% (+42.8% REV)", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4050}>
              <SafeKicker label="FORENSIC CHOICE BOARD · ARIELY MIT SLOAN MBA EXPERIMENT (N = 100 / GROUP)" tone="red" />
              <div style={{ position: "absolute", left: 130, top: 174 }}>
                <AsymmetricDecoyMenuBoard
                  cutoutSrc="media/ep40/print_bundle_cutout.png"
                  startFrame={-24}
                  stampFrame={10}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep40/print_bundle_cutout.png"
                items={[
                  { label: "2-OPTION COHORT", value: "$8,012 (68% WEB)" },
                  { label: "DECOY COPIES SOLD", value: "0 OF 100 STUDENTS" },
                  { label: "3-OPTION COHORT", value: "$11,444 (+$3,432 LIFT)", accent: true },
                ]}
                bottom={80}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4051}>
              <SafeKicker label="THE ZERO-SALE REVENUE BRIDGE · +$3,432 UNLOCKED PER 100 STUDENTS" tone="red" />
              <MarkerWaterfallChart
                title="A *ZERO-SALE DECOY* LIFTED COHORT REVENUE *+$3,432* (+42.8%)"
                subtitle="Revenue per 100 MIT Sloan MBA students before vs. after adding the $125 Print-Only decoy (Ariely 2008)"
                surface="ink"
                x={88}
                y={172}
                width={1744}
                height={578}
                startFrame={-14}
                seed={4051}
                steps={[
                  {
                    label: "2-Option Base (68 Web / 32 Bundle)",
                    delta: 8012,
                    displayValue: "$8,012",
                    kind: "start",
                  },
                  {
                    label: "$125 Print Decoy Direct Sales",
                    delta: 0,
                    displayValue: "$0 (0 SOLD)",
                    kind: "positive",
                  },
                  {
                    label: "52 Switchers ($59 → $125)",
                    delta: 3432,
                    displayValue: "+$3,432",
                    kind: "positive",
                    isRed: true,
                  },
                  {
                    label: "3-Option Total (16 Web / 84 Bundle)",
                    delta: 11444,
                    displayValue: "$11,444",
                    kind: "total",
                    isRed: true,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "SWITCHER MATH", value: "52 × +$66 = +$3,432", accent: true },
                  { label: "KIVETZ ET AL. (JMR '04)", value: "REPLICATED 43% → 72%" },
                  { label: "CHAPTER 04 NEXT", value: "MULTIPLEX SEC 10-K AUDIT", accent: true },
                ]}
                bottom={90}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
