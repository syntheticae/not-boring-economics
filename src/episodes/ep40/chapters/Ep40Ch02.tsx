import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DoctrineAuditDossier } from "../../../components/nbe/DoctrineAuditDossier";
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
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp40Chapter,
} from "./chapterHelpers";

const CH02 = getEp40Chapter("ch02"); // 2223f (74.1s)
const B1 = getBeat(CH02, "b01_regularity_law"); // 0..460 (460f)
const B2 = getBeat(CH02, "b02_vote_splitting_logic"); // 460..956 (496f)
const B3 = getBeat(CH02, "b03_huber_beer_shock"); // 956..1538 (582f)
const B4 = getBeat(CH02, "b04_open_loop_one"); // 1538..2223 (685f)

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

const S1 = makeSlices(B1.durationFrames, [165, 150, 145]); // 165+150+145 = 460f
const S2 = makeSlices(B2.durationFrames, [165, 166, 165]); // 165+166+165 = 496f
const S3 = makeSlices(B3.durationFrames, [165, 145, 138, 134]); // 165+145+138+134 = 582f
const S4 = makeSlices(B4.durationFrames, [175, 172, 170, 168]); // 175+172+170+168 = 685f

/**
 * Disjoint single-mount B-roll clips for Ep40Ch02 (4 clips × 165f = 660f, 29.69% of 2223f):
 * S1[0](165f) + S2[0](165f) + S2[2](165f) + S3[0](165f) = 660f.
 */
export const brollDurationFrames = 660;

export const Ep40Ch02: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 16, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].startFrame + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_regularity_law (0..460) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep40/broll/broll_06.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="CLASSICAL CHOICE THEORY · LUCE (1959) & TVERSKY (1972)"
          badgeText="THE REGULARITY LAW"
          badgeSub="Adding a new item to a menu can never raise the odds of an old item."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="REGULARITY CEILING RULE"
            unitLabel="LUCE 1959"
            bars={[
              { label: "2-Item Baseline P(A | {A,B})", value: 57, displayValue: "CEILING" },
              { label: "Add 3rd Option D {A,B,D}", value: 57, displayValue: "<= P(A)", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={158}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4021}>
              <SafeKicker label="DOCTRINE VS. EMPIRICAL LAB AUDIT · LUCE (1959) × HUBER, PAYNE & PUTO (1982)" tone="red" />
              <div style={{ position: "absolute", left: 148, top: 172 }}>
                <DoctrineAuditDossier
                  dossierTag="CLASSICAL AXIOM VS. LAB TEST · LUCE (1959) / TVERSKY (1972) × HUBER ET AL. (JCR 1982)"
                  treatiseRef="INDIVIDUAL CHOICE BEHAVIOR · 1959"
                  treatiseBadge="1959"
                  treatiseTitle="REGULARITY AXIOM"
                  quoteLead="Adding a new alternative to a choice set "
                  quoteEmphasis="cannot increase the probability"
                  quoteTail=" of choosing any alternative already in that set: P(A | {A,B,D}) <= P(A | {A,B})."
                  treatiseNote="Duncan Luce (1959, 1977 p. 229) & Amos Tversky (1972): bedrock ceiling of rational choice probability."
                  bridgeLabel="1982 TEST"
                  filingRef="JOURNAL OF CONSUMER RESEARCH · 1982"
                  filingBadge="N = 153"
                  filingTitle="HUBER, PAYNE & PUTO"
                  filingRows={[
                    { label: "Regularity Broken (p<=0.05)", value: "18 / 24 TESTS", tone: "red", highlight: true },
                    { label: "Overall Avg Target Lift", value: "+9.2 PP", tone: "red" },
                    { label: "Range Decoy Lift (R / R*)", value: "+13.0 PP", tone: "ink", highlight: true },
                    { label: "Decoy Direct Share", value: "2% PICKED", tone: "muted" },
                  ]}
                  bottomMetricLabel="BROKEN AXIOM"
                  bottomMetricValue="18 / 24"
                  verdictLabel="AXIOM BROKEN"
                  verdictTone="red"
                  footerCaption="Dominated decoys drew just 2% of picks yet raised target share across 5 of 6 categories."
                  startFrame={-16}
                  stampFrame={8}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/gavel_cutout.png"
                items={[
                  { label: "LUCE 1959 CEILING", value: "P(A|{A,B,D}) <= P(A|{A,B})" },
                  { label: "HUBER 1982 SAMPLE", value: "N = 153 · 6 PRODUCT CLASSES" },
                  { label: "EMPIRICAL OUTCOME", value: "BROKEN IN 18 OF 24 TESTS", accent: true },
                ]}
                bottom={80}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4022}>
            <SafeKicker label="PRIMARY ACADEMIC RECORD · LUCE (1959, 1977) & TVERSKY (1972)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="PSYCHOLOGICAL REVIEW 79(4), 281–299 (1972) · TVERSKY & LUCE REGULARITY BOUNDARY"
              filingMeta="CLASSICAL PROBABILITY THEORY · INDEPENDENCE OF IRRELEVANT ALTERNATIVES & SIMILARITY"
              excerptLines={[
                {
                  text: "Under both Duncan Luce's 1959 choice axiom and Amos Tversky's 1972 Elimination by Aspects model, expanding a menu from {A, B} to {A, B, D} can never raise the choice share of A or B.",
                  highlightPhrase: "expanding a menu from {A, B} to {A, B, D} can never raise the choice share",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "As Luce wrote in 1977 (p. 229), regularity remained 'the only property of general choice probabilities... not empirically disconfirmed' across decades of behavioral testing.",
                  highlightPhrase: "not empirically disconfirmed",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
              ]}
              marginNote="Ironclad law of rational menus — until 1982!"
              x={140}
              y={174}
              width={1640}
              startFrame={-12}
            />
            <CutoutSpecimenStrip
              src="media/nbe/mint_scale_cutout.png"
              tag="LUCE (1959) FIXED-ODDS RATIO"
              caption="Classical choice models assumed a new entrant only steals share from existing options or sits at zero."
              left={88}
              bottom={236}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/gavel_cutout.png"
              tag="TVERSKY (1972) SIMILARITY RULE"
              caption="Even when similar items cannibalize each other, a newcomer should hurt its closest neighbor — never boost it."
              right={88}
              bottom={236}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/office_stamp_cutout.png"
              items={[
                { label: "FORMALIZED BY", value: "DUNCAN LUCE (1959)" },
                { label: "EXPANDED BY", value: "AMOS TVERSKY (1972)" },
                { label: "BEDROCK RULE", value: "NEW ITEM CANNOT RAISE P(A)", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_vote_splitting_logic (460..956) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep40/broll/broll_08.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="split"
            side="left"
            kicker="THE ELECTION INTUITION · WHY REGULARITY FELT UNBREAKABLE"
            markerNote="3rd candidate splits votes — never adds them!"
            brightness={1.03}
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
                  VOTE-SPLITTING PROBABILITY INTUITION
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 50, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                  WHY ECONOMISTS TRUSTED REGULARITY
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
                    OUTCOME A · THIRD CANDIDATE SPLITS VOTES
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                    OLDER CANDIDATES LOSE SHARE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                    Every ballot cast for a newcomer comes out of the existing 100% voter pool.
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
                    OUTCOME B · THIRD CANDIDATE SITS AT 0%
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                    OLDER ODDS STAY UNCHANGED
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                    An ignored entrant shouldn&apos;t suddenly make an older candidate more popular than before.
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
                  src={staticFile("media/nbe/mint_scale_cutout.png")}
                  style={{ width: 88, height: 70, objectFit: "contain", flexShrink: 0 }}
                />
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                    PRE-1982 CONSENSUS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                    Zero controlled market tests had ever broken regularity.
                  </div>
                </div>
              </div>
            </div>
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4023}>
            <SafeKicker label="THE VOTE-SPLITTING BOUNDARY · CLASSICAL CONSUMER PROBABILITY" tone="ink" />
            <MarkerFlowDiagram
              title="UNDER *RATIONAL REGULARITY*, A NEW ENTRANT *CANNOT BOOST* AN OLD PICK"
              subtitle="Why economists treated regularity as an unbreakable 100%-pie probability ceiling before 1982"
              layout="horizontal"
              surface="cream"
              x={88}
              y={174}
              width={1744}
              height={552}
              startFrame={-12}
              seed={4023}
              nodes={[
                { id: "base", label: "01 · 2-ITEM RACE", sub: "Option A vs. Option B" },
                { id: "add", label: "02 · ADD OPTION D", sub: "Fresh candidate enters" },
                { id: "split", label: "03 · SPLITS OR 0%", sub: "Takes share or ignored" },
                { id: "cap", label: "04 · P(A) CAPPED", sub: "Never exceeds baseline!", isRed: true },
              ]}
              edges={[
                { from: "base", to: "add", label: "Expand Menu Set" },
                { from: "add", to: "split", label: "Fixed 100% Pool" },
                { from: "split", to: "cap", label: "Luce 1959 Ceiling", isRed: true },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/office_stamp_cutout.png"
              items={[
                { label: "FIXED PROBABILITY PIE", value: "SUM OF SHARES = 100%" },
                { label: "SIMILAR ENTRANT EFFECT", value: "EXPECTED TO STEAL SHARE" },
                { label: "PRE-1982 RECORD", value: "0 CONTROLLED VIOLATIONS", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep40/broll/broll_09.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="BEDROCK OF RATIONAL ECONOMICS · UNBROKEN UNTIL 1982"
          badgeText="0 BROKEN TESTS PRE-1982"
          badgeSub="Economists treated regularity as the iron law of consumer choice."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1100}
            y={170}
            width={710}
            height={226}
            label="LUCE (1977, P. 229): NEVER EMPIRICALLY DISCONFIRMED"
            color={NBE_COLORS.red}
            startFrame={8}
            durationFrames={148}
            seed={4024}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_huber_beer_shock (956..1538) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep40/broll/broll_07.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="HUBER, PAYNE & PUTO (1982) · JOURNAL OF CONSUMER RESEARCH"
            badgeText="6 EVERYDAY CATEGORIES"
            badgeSub="Cars, restaurants, TVs, film, lotteries & six-pack beer tested head-to-head."
            brightness={1.06}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep40/menu_stamp_cutout.png"
              label="JCR 1982 LAB SHOCK"
              sublabel="N = 153 tested across 6 categories!"
              position="top-right"
              stickerSize={192}
              startFrame={8}
              durationFrames={148}
              seed={4025}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4026}>
            <SafeKicker label="HUBER, PAYNE & PUTO (1982) · TARGET SHARE WITH DOMINATED DECOYS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <EditorialBarChart
                title="DECOYS BROKE *REGULARITY* ACROSS *EVERYDAY GOODS* (JCR 1982)"
                subtitle="Target option share after adding an asymmetrically dominated decoy (Huber, Payne & Puto 1982, N = 153)"
                rows={[
                  {
                    label: "5-Star Restaurant (70% Baseline → 91%)",
                    value: 91,
                    displayValue: "91% (+10.5p)",
                    note: "Category avg +10.5 pp regularity gain",
                  },
                  {
                    label: "Six-Pack Beer ($2.60 Target: 57% → 75%)",
                    value: 75,
                    displayValue: "75% (+18 pp)",
                    isRed: true,
                    note: "+$3.00 range decoy jumped $2.60 brew +18 pp",
                  },
                  {
                    label: "Automobiles (44% Baseline → 66%)",
                    value: 66,
                    displayValue: "66% (+13 pp)",
                    note: "Category avg +13.0 pp target share surge",
                  },
                  {
                    label: "Television Sets (25% Baseline → 62%)",
                    value: 62,
                    displayValue: "62% (+16 pp)",
                    note: "Category avg +16.0 pp target share surge",
                  },
                ]}
                maxValue={100}
                surface="cream"
                framed={false}
                width={1744}
                height={580}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={4026}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/desk_calculator_cutout.png"
              items={[
                { label: "CATEGORIES BROKEN", value: "5 OF 6 PRODUCT CLASSES" },
                { label: "SIGNIFICANT VIOLATIONS", value: "18 OF 24 TESTS (P<=0.05)", accent: true },
                { label: "RANGE DECOY LIFT", value: "+13.0 PP AVG GAIN", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4027}>
            <SafeKicker label="STAGE 1 BASELINE · THE CLEAN 2-OPTION SIX-PACK BEER TEST" tone="red" />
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
                  border: "3.5px solid rgba(250,250,247,0.32)",
                  borderTop: "10px solid rgba(250,250,247,0.72)",
                  padding: "28px 32px",
                  color: "#FAFAF7",
                  minHeight: 368,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.76)", letterSpacing: 1.5 }}>
                    OPTION A · BARGAIN SIX-PACK ($1.80)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 84, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.94, marginTop: 12 }}>
                    43% SHARE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32, marginTop: 14 }}>
                    Priced at $1.80 with an average quality rating of 50. Frugal buyers pocketed $0.80 in clean cash savings.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(250,250,247,0.22)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.78)" }}>
                  PRICE: $1.80 · QUALITY RATING: 50 / 100
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 32px",
                  color: "#FAFAF7",
                  minHeight: 368,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    OPTION B · HIGHER-RATED BREW ($2.60)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 84, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.94, marginTop: 12 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      57% SHARE
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.32, marginTop: 14 }}>
                    Priced at $2.60 with a 70 quality rating. Slightly more than half paid extra for better taste — both picks made rational sense.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(255,122,115,0.36)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  PRICE: $2.60 · QUALITY RATING: 70 / 100
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/mint_scale_cutout.png"
              tag="HONEST PRICE-VS-QUALITY SPLIT"
              caption="Without a decoy on the table, shoppers split 43% vs. 57% along genuine taste and budget preferences."
              left={88}
              bottom={240}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/desk_calculator_cutout.png"
              tag="REGULARITY PREDICTION FOR STAGE 2"
              caption="Under Luce (1959), adding any third beer to {A, B} could never push the $2.60 brew above 57%."
              right={88}
              bottom={240}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep40/menu_stamp_cutout.png"
              items={[
                { label: "$1.80 BARGAIN (50 QUAL)", value: "43% BASELINE SHARE" },
                { label: "$2.60 TARGET (70 QUAL)", value: "57% BASELINE SHARE", accent: true },
                { label: "CLASSICAL CEILING", value: "CANNOT EXCEED 57%" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4028}>
            <SafeKicker label="THE RATIONAL STANDOFF · TWO HONEST CHOICES BEFORE THE TRAP" tone="ink" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep40/menu_stamp_cutout.png"
              x={725}
              y={204}
              cutoutWidth={430}
              rotationDeg={-3}
              startFrame={-10}
              callouts={[
                {
                  fromX: 550,
                  fromY: 360,
                  toX: 740,
                  toY: 382,
                  label: "FRUGAL PICK: $1.80 / 50 QUAL (43%)",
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
                  label: "BETTER BREW: $2.60 / 70 QUAL (57%)",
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
                  label: "NEXT: ENTER $3.00 / 70 QUAL DECOY",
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
                backgroundColor: NBE_COLORS.ink,
                borderLeft: `9px solid ${NBE_COLORS.red}`,
                padding: "16px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 20,
                boxShadow: "0 14px 30px rgba(17,17,17,0.22)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 27, fontStyle: "italic", fontWeight: 700, color: "#FAFAF7" }}>
                Then researchers slipped a strictly worse $3.00 beer onto the table — with zero extra quality.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                HUBER ET AL. · JCR 1982
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/rubber_stamp_cutout.png"
              items={[
                { label: "2-OPTION SPLIT", value: "43% ($1.80) VS. 57% ($2.60)" },
                { label: "ADDED RANGE DECOY", value: "$3.00 · SAME 70 QUALITY", accent: true },
                { label: "DOMINANCE RELATION", value: "$2.60 BEATS $3.00 OUTRIGHT" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_open_loop_one (1538..2223) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4029}>
              <SafeKicker label="THE 1982 BEER SHOCK · ADDING A $3 DECOY SURGED TARGET SHARE +18 PP" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 174 }}>
                <StagedMarkerLineChart
                  title="TARGET *$2.60 BREW* SURGED *57% → 75%* WHEN *$3 DECOY* ARRIVED"
                  subtitle="Huber, Payne & Puto (1982, JCR 9(1):90–98) six-pack beer choice share before vs. after adding $3.00/70-quality decoy"
                  surface="ink"
                  width={1744}
                  height={580}
                  maxValue={90}
                  calloutText="$3.00 DECOY DREW ONLY 2% · TARGET JUMPED 57% → 75% (+18 PP)"
                  calloutFrame={-4}
                  seed={4029}
                  series={[
                    {
                      name: "$2.60 Target Brew (70 Qual)",
                      isRed: true,
                      revealStartFrame: -18,
                      revealDurationFrames: 18,
                      points: [
                        { label: "2-Option Baseline", value: 57, displayValue: "57% ($2.60)" },
                        { label: "3-Option (+ $3 Decoy)", value: 75, displayValue: "75% (+18 pp)" },
                      ],
                    },
                    {
                      name: "$1.80 Bargain Pack (50 Qual)",
                      isRed: false,
                      revealStartFrame: -18,
                      revealDurationFrames: 18,
                      points: [
                        { label: "2-Option Baseline", value: 43, displayValue: "43% ($1.80)" },
                        { label: "3-Option (+ $3 Decoy)", value: 23, displayValue: "23% (-20 pp)" },
                      ],
                    },
                  ]}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep40/menu_stamp_cutout.png"
                items={[
                  { label: "$2.60 TARGET BREW", value: "57% → 75% (+18 PP)", accent: true },
                  { label: "$1.80 BARGAIN BREW", value: "43% → 23% (-20 PP)" },
                  { label: "$3.00 RANGE DECOY", value: "JUST 2% STUDY SHARE" },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4030}>
            <SafeKicker label="THREE-OPTION OUTCOME SPLIT · 98% REJECTED THE $3 TRAP" tone="red" />
            <MarkerSplitBar
              title="3-OPTION BEER SHARE: *75%* TARGET · *23%* BARGAIN · *2%* DECOY"
              subtitle="Almost nobody bought the inferior $3.00 pack — yet its presence pulled 18 percentage points away from the $1.80 bargain"
              x={88}
              y={170}
              width={1744}
              height={320}
              surface="cream"
              startFrame={-12}
              seed={4030}
              segments={[
                { label: "$2.60 Target Brew (75%)", value: 75, displayValue: "75% TARGET ($2.60)", isRed: true },
                { label: "$1.80 Bargain Pack (23%)", value: 23, displayValue: "23% ($1.80)" },
                { label: "$3 Decoy (2%)", value: 2, displayValue: "2%" },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 244,
                backgroundColor: NBE_COLORS.ink,
                border: `3.5px solid ${NBE_COLORS.red}`,
                borderTop: `8px solid ${NBE_COLORS.red}`,
                padding: "20px 28px",
                color: "#FAFAF7",
                boxShadow: "0 16px 34px rgba(17,17,17,0.22)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                  HUBER, PAYNE &amp; PUTO (1982) · FULL STUDY SUMMARY (552 RETEST CHOICES)
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>
                  DECOY PICKED: 11 / 552 = 2.0%
                </div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.92)", lineHeight: 1.32 }}>
                Buyers weren&apos;t tricked into buying the bad $3.00 beer. Ninety-eight percent rejected the decoy — yet rejecting it flipped them from the $1.80 bargain into the $2.60 target.
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gavel_cutout.png"
              items={[
                { label: "DECOY DIRECT PICKS", value: "2% (98% REJECTED)" },
                { label: "TARGET BREW SHARE", value: "75% (+18 PP SURGE)", accent: true },
                { label: "STUDY-WIDE VERDICT", value: "18 / 24 BROKE REGULARITY", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4031}>
            <SafeKicker label="REGULARITY SHATTERED · USELESS OPTIONS RESHAPE RATIONAL MENUS" tone="ink" />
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
              <HeroMetricCard tag="DECOY CHOSEN" sub="98% spotted the bad deal!" accent="light" width={510} startFrame={-12}>
                2%
              </HeroMetricCard>
              <HeroMetricCard tag="BEER TARGET SURGE" sub="57% → 75% on $2.60 brew!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  +18 PP
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="REGULARITY BROKEN" sub="Across 6 product classes!" accent="light" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                  18 / 24
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep40/menu_stamp_cutout.png"
              tag="ATTRACTION EFFECT ESTABLISHED"
              caption="Huber, Payne, and Puto proved an asymmetrically dominated loser actively pulls votes to its dominator."
              left={88}
              bottom={244}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/mint_scale_cutout.png"
              tag="THE PSYCHOLOGICAL PUZZLE"
              caption="If shoppers clearly see the $3 decoy is a rip-off and ignore it, why doesn't the menu snap back to 57%?"
              right={88}
              bottom={244}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/desk_calculator_cutout.png"
              items={[
                { label: "OVERALL AVG GAIN", value: "+9.2 PP TARGET SHARE" },
                { label: "RANGE DECOY GAIN", value: "+13.0 PP (R / R*)", accent: true },
                { label: "OPEN QUESTION", value: "WHY DOES REJECTION REWIRE?" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4032}>
              <SafeKicker label="OPEN LOOP · WHY REJECTING A TRAP STILL REWIRES YOUR CHOICE" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 214,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 36,
                }}
              >
                <SplitFlapCounterNBE
                  label="DECOY REJECTION RATE"
                  fromValue="0%"
                  toValue="98%"
                  flipFrame={6}
                  flipDuration={10}
                  tone="ink"
                  width={548}
                  fontSize={86}
                />
                <SplitFlapCounterNBE
                  label="$2.60 TARGET SHARE"
                  fromValue="57%"
                  toValue="75%"
                  flipFrame={14}
                  flipDuration={10}
                  tone="red"
                  width={548}
                  fontSize={86}
                />
                <SplitFlapCounterNBE
                  label="CLASSICAL REGULARITY"
                  fromValue="INTACT"
                  toValue="BROKEN"
                  flipFrame={22}
                  flipDuration={10}
                  tone="paper"
                  width={548}
                  fontSize={86}
                />
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/gavel_cutout.png"
                tag="YOU AREN'T FOOLED INTO THE DECOY"
                caption="Ninety-eight percent of shoppers spot the overpriced decoy immediately and refuse to touch it."
                left={88}
                bottom={244}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep40/print_bundle_cutout.png"
                tag="CHAPTER 03 · THE ZERO-SALE MACHINE"
                caption="Next: the mental shortcut inside your brain — and how MIT Sloan students paid +42.8% more from a 0-sale tier."
                right={88}
                bottom={244}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep40/menu_stamp_cutout.png"
                items={[
                  { label: "TRAP SPOTTED", value: "98% REJECT DECOY" },
                  { label: "CHOICE REWIRED", value: "57% → 75% TARGET", accent: true },
                  { label: "CHAPTER 03 NEXT", value: "REASON-BASED SHORTCUT", accent: true },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
