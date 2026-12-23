import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenNote, RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { ContrastPenTag, HeroMetricCard, SafeKicker, SourceBadge } from "../components/ep05Ui";
import { buildBeatSfx, getBeat, getEp05Chapter, sliceSubShots } from "./chapterHelpers";

const CH06 = getEp05Chapter("ch06");
const B1 = getBeat(CH06, "flywheel_loop");
const B2 = getBeat(CH06, "note6_2026");
const B3 = getBeat(CH06, "peers_and_ftc");

const S1 = sliceSubShots(B1, 145);
const S2 = sliceSubShots(B2, 145);
const S3 = sliceSubShots(B3, 145);

/** Exact sum of fullbleed & split B-roll <Sequence> durations in ch06 (B1: 130+129+129+129+129=646, B2: 136+75+101+75+97=484, B3: 102+113+107+107+133+115=677). */
export const brollDurationFrames = 1807;

const PEER_REVENUE_DATA = [
  { label: "LYV", value: 25.2, displayValue: "$25.2B", isRed: true },
  { label: "STUB", value: 1.75, displayValue: "$1.75B" },
  { label: "SPHR", value: 1.22, displayValue: "$1.22B" },
  { label: "MSGE", value: 1.06, displayValue: "$1.06B" },
  { label: "SEAT", value: 0.57, displayValue: "$0.57B" },
];

const PEER_OI_LEDGER = [
  { ticker: "LYV", period: "FY25 10-K", oi: "+$1.25B", margin: "5.0%", note: "Integrated model", accent: true },
  { ticker: "STUB", period: "FY25 10-K", oi: "-$1.34B*", margin: "+$57M ex-SBC", note: "$1.40B IPO SBC", accent: false },
  { ticker: "SPHR", period: "FY25 10-K", oi: "-$230M", margin: "-18.8%", note: "Venue fixed costs", accent: false },
  { ticker: "MSGE", period: "FY26 10-K", oi: "+$142M", margin: "13.3%", note: "Iconic arenas", accent: false },
  { ticker: "SEAT", period: "FY25 10-K", oi: "-$780M*", margin: "$723M impair.", note: "FY24 OI: +$42M", accent: false },
];

/** Compact GAAP OI side ledger paired beside MarkerChart to eliminate overlapping negative bars/labels. */
const PeerOiSideLedger: React.FC<{ highlightTicker?: string }> = ({ highlightTicker }) => (
  <div
    style={{
      position: "absolute",
      left: 1168,
      top: 196,
      width: 664,
      backgroundColor: NBE_COLORS.receipt,
      border: `3px solid ${NBE_COLORS.ink}`,
      borderTop: `10px solid ${NBE_COLORS.red}`,
      padding: "22px 26px",
      boxShadow: "0 22px 44px rgba(17,17,17,0.14)",
    }}
  >
    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 2, color: NBE_COLORS.red, marginBottom: 14 }}>
      AUDITED GAAP OPERATING INCOME
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {PEER_OI_LEDGER.map((row) => {
        const isHi = row.accent || highlightTicker === row.ticker;
        return (
          <div
            key={row.ticker}
            style={{
              display: "grid",
              gridTemplateColumns: "92px 1fr auto",
              alignItems: "center",
              gap: 12,
              padding: "10px 12px",
              backgroundColor: isHi ? "rgba(215,38,30,0.09)" : "transparent",
              borderBottom: `1.5px dashed rgba(17,17,17,0.2)`,
            }}
          >
            <div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 28, fontWeight: 700, color: isHi ? NBE_COLORS.red : NBE_COLORS.ink, lineHeight: 1 }}>
                {row.ticker}
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 11, color: NBE_COLORS.muted, marginTop: 2 }}>{row.period}</div>
            </div>
            <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: NBE_COLORS.inkSoft }}>
              {row.note}
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: isHi ? NBE_COLORS.red : NBE_COLORS.ink }}>
                {row.oi}
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, color: NBE_COLORS.muted }}>{row.margin}</div>
            </div>
          </div>
        );
      })}
    </div>
    <div style={{ marginTop: 14, fontFamily: NBE_FONTS.mono, fontSize: 12, color: NBE_COLORS.muted }}>
      *STUB excl. $1.40B IPO SBC ≈ +$57M (~3.3%). SEAT incl. $723M impairment.
    </div>
  </div>
);

/**
 * EP05 Chapter 6 — 2026 Antitrust Trials, Note 6 Verdict & Peer Comparison (3786f / 126.2s).
 * Beats: flywheel_loop, note6_2026, peers_and_ftc.
 */
export const Ep05Ch06Antitrust2026: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: 10, src: "audio/sfx/sub_drop.wav", volume: 0.36, durationFrames: 24 },
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.36, durationFrames: 18 },
    { frame: B1.startFrame + S1[4].startFrame + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[7].startFrame + 10, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.36, durationFrames: 22 },
    { frame: B2.startFrame + S2[0].startFrame + 10, src: "audio/sfx/metal_clank.wav", volume: 0.3, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 20 },
    { frame: B2.startFrame + S2[2].startFrame + 18, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[6].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.4, durationFrames: 18 },
    { frame: B2.startFrame + S2[6].startFrame + 6, src: "audio/sfx/seismic_impact.wav", volume: 0.42, durationFrames: 28 },
    { frame: B2.startFrame + S2[7].startFrame + 14, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 12, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[4].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[4].startFrame + 14, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[7].startFrame + 10, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.34, durationFrames: 22 },
    { frame: B3.startFrame + S3[13].startFrame + 8, src: "audio/sfx/seismic_impact.wav", volume: 0.38, durationFrames: 26 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: B2.startFrame + 249, endFrame: B2.startFrame + 267, fadeFrames: 5 }, // Before "$280M settlement"
          { startFrame: B2.startFrame + 757, endFrame: B2.startFrame + 775, fadeFrames: 5 }, // Before "liable"
          { startFrame: B3.startFrame + 19, endFrame: B3.startFrame + 37, fadeFrames: 5 }, // Before "$450M provision"
          { startFrame: B3.startFrame + 597, endFrame: B3.startFrame + 615, fadeFrames: 5 }, // Before "StubHub $1.75B"
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: flywheel_loop (1162f, 9 slices <= 130f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_11_capitol_doj.mp4"
          mode="fullbleed"
          startFrom={10}
        >
          <SafeKicker label="CHAPTER 06 · 2026 ANTITRUST TRIAL" tone="red" />
          <ContrastPenTag text="May 2024: DOJ + states sued LYV." left={88} bottom={96} fontSize={54} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_03_arena_aerial.mp4"
          mode="fullbleed"
          startFrom={10}
          brightness={1.22}
          contrast={1.08}
        >
          <SafeKicker label="DOJ ALLEGATIONS · NOT GAAP 10-K" tone="ink" />
          <ContrastPenTag text="The alleged monopoly flywheel." left={88} bottom={96} fontSize={54} tone="red" />
          <SourceBadge dark tag="DOJ COMPLAINT" text="Government allegations — disputed by Live Nation" right={88} bottom={48} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={8}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S1[2].durationFrames} entry="desk-settle">
              <SafeKicker label="DOJ ALLEGATIONS · NOT GAAP 10-K" tone="red" />
              <MarkerFlowDiagram
                title="The Alleged 4-Step Flywheel"
                subtitle="U.S. v. Live Nation complaint theory (NOT GAAP filing lines)"
                layout="loop"
                nodes={[
                  { id: "n1", label: "1. PROMOTE TOURS", sub: "$15B+ artist spend" },
                  { id: "n2", label: "2. 460 VENUES", sub: "amphitheaters" },
                  { id: "n3", label: "3. TICKETMASTER", sub: "10,500 clients", isRed: true },
                  { id: "n4", label: "4. REBATES + ADS", sub: "lockout loop" },
                ]}
                edges={[
                  { from: "n1", to: "n2", label: "tours fill venues" },
                  { from: "n2", to: "n3", label: "exclusive lock", isRed: true },
                  { from: "n3", to: "n4", label: "rebates + 58.2% Spons. OI", isRed: true },
                  { from: "n4", to: "n1", label: "funds more tours" },
                ]}
                startFrame={2}
                x={140}
                y={170}
                width={1640}
                height={680}
                seed={601}
              />
              <SourceBadge tag="DOJ ALLEGATIONS" text="Alleged vertical loop · 10-K confirms scale ($15B+ spend, 460 venues, 10,500 clients)" left={140} bottom={48} />
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_03_arena_aerial.mp4"
          mode="split"
          side="left"
          startFrom={75}
          brightness={1.22}
          kicker="STEPS 1 & 2"
          markerNote="460 venues globally."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <SafeKicker label="DOJ ALLEGATION · NOT GAAP" tone="red" left={68} top={96} />
            <div style={{ position: "absolute", left: 68, top: 225, display: "flex", flexDirection: "column", gap: 26 }}>
              <HeroMetricCard tag="ARTIST & SHOW SPEND (FY25 10-K)" sub="Promotes ~55,000 live events/year" accent="light" width={780}>
                ~$15B+
              </HeroMetricCard>
              <HeroMetricCard tag="MAJOR U.S. PROMOTION SHARE*" sub="*DOJ allegation — NOT GAAP 10-K" accent="ink" width={780} startFrame={8}>
                ~60%
              </HeroMetricCard>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[4].durationFrames} entry="punch-zoom">
            <SafeKicker label="STEP 3 · TICKETMASTER CLIENT NETWORK" tone="red" />
            <CutoutStage
              mode="stack-multiply"
              cutoutSrc="media/ep05/concert_ticket_cutout.png"
              stackCount={4}
              multiplierBadge="10,500"
              cutoutWidth={440}
              x={88}
              y={180}
              width={1744}
              height={680}
              startFrame={0}
            />
            <SourceBadge tag="FY25 10-K" text="10,500 Ticketmaster client venues worldwide · exclusive multi-year contracts" left={88} bottom={52} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[5].durationFrames} entry="whip-left">
            <SafeKicker label="DOJ ALLEGATIONS · NOT GAAP" tone="red" />
            <MarkerFlowDiagram
              title="Why Rivals Struggle to Bid"
              subtitle="Alleged exclusionary rebate loop (government theory)"
              layout="loop"
              nodes={[
                { id: "n1", label: "1. PROMOTE TOURS", sub: "$15B+ artist spend" },
                { id: "n2", label: "2. 460 VENUES", sub: "amphitheaters" },
                { id: "n3", label: "3. TICKETMASTER", sub: "10,500 clients", isRed: true },
                { id: "n4", label: "4. REBATES + ADS", sub: "lockout loop", isRed: true },
              ]}
              edges={[
                { from: "n1", to: "n2", label: "$15B+" },
                { from: "n2", to: "n3", label: "tied access", isRed: true },
                { from: "n3", to: "n4", label: "rebate check", isRed: true },
                { from: "n4", to: "n1", label: "sponsorship OI", isRed: true },
              ]}
              startFrame={-20}
              x={140}
              y={170}
              width={1640}
              height={680}
              seed={611}
            />
            <RedPenNote text="Rivals can't match the check!" x={1220} y={240} startFrame={14} fontSize={44} rotationDeg={-3} maxWidth={440} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_07_stadium_arch.mp4"
          mode="split"
          side="right"
          startFrom={95}
          kicker="STEPS 4 & 5"
          markerNote="Rebates + 58% ads."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <SafeKicker label="TWO EXTRA MOATS" tone="red" left={68} top={96} />
            <ThermalReceipt
              header="LOCKOUT ECONOMICS"
              subHeader="DOJ ALLEGATIONS VS 10-K"
              items={[
                { label: "4. FEE REBATES", price: "VENUES", sublabel: "Shares checkout fees back" },
                { label: "5. SPONSORSHIPS", price: "58.2% OI", sublabel: "FY25 10-K high-margin layer" },
                { label: "RESULT (ALLEGED)", price: "MOAT", sublabel: "DOJ claim — disputed by LYV" },
              ]}
              footer="NOT FINANCIAL ADVICE"
              highlightIndex={1}
              highlightStartFrame={12}
              framesPerLine={6}
              x={88}
              y={215}
              width={740}
              rotationDeg={-1.1}
            />
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S1[7].durationFrames} entry="drop-up">
            <SafeKicker label="DOJ ALLEGATIONS / PRESS — NOT GAAP 10-K" tone="red" />
            <div style={{ position: "absolute", left: 108, top: 240, display: "flex", gap: 64 }}>
              <HeroMetricCard tag="MAJOR U.S. CONCERT PROMOTION*" sub="*DOJ 2024 allegation — NOT GAAP 10-K" accent="light" width={780}>
                <RedPenWrap mode="underline" startFrame={12} durationFrames={12}>
                  ~60%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="MAJOR PRIMARY TICKETING*" sub="*DOJ allegation (86% cited at 2026 trial)" accent="red" width={780} startFrame={6}>
                <RedPenWrap mode="circle" color="#FFFFFF" startFrame={18} durationFrames={12} padX={18} padY={8}>
                  80%+
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <ForensicStamp
              topLabel="DISTINCTION MATTERS"
              text="ALLEGED ≠ GAAP"
              subLabel="DOJ ALLEGATIONS & TRIAL EVIDENCE"
              startFrame={20}
              x={570}
              y={650}
              width={780}
              rotationDeg={-2.5}
            />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[8].startFrame} durationInFrames={S1[8].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_09_accounting_desk.mp4"
          mode="fullbleed"
          startFrom={25}
        >
          <SafeKicker label="SEPARATE ALLEGATIONS FROM FILINGS" tone="ink" />
          <ContrastPenTag text="Allegations ≠ audited GAAP lines." left={88} bottom={96} fontSize={54} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: note6_2026 (1015f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_12_court_gavel.mp4"
          mode="fullbleed"
          startFrom={10}
        >
          <SafeKicker label="Q3 2026 FORM 10-Q · NOTE 6" tone="red" />
          <ContrastPenTag text="Then came 2026." left={88} bottom={96} fontSize={62} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[1].durationFrames} entry="desk-settle">
            <SafeKicker label="2026 ANTITRUST TIMELINE" tone="ink" />
            <ThermalReceipt
              header="COURT DOCKET 2026"
              subHeader="DOJ VS. LITIGATING STATES"
              items={[
                { label: "MAR 9, 2026", price: "TERM SHEET", sublabel: "DOJ mid-trial settlement" },
                { label: "APR 15, 2026", price: "JURY VERDICT", sublabel: "33 states + D.C. trial" },
                { label: "JUN 12, 2026", price: "PFJ FILED", sublabel: "Subject to Tunney Act" },
              ]}
              footer="SOURCE: Q3 2026 10-Q NOTE 6"
              highlightIndex={1}
              highlightStartFrame={12}
              framesPerLine={5}
              x={480}
              y={195}
              width={960}
              rotationDeg={-0.8}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S2[2].durationFrames} entry="drop-up">
              <SafeKicker label="VERBATIM · Q3 2026 10-Q NOTE 6" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="LYV Q3 2026 FORM 10-Q · NOTE 6 (FILED NOV 5, 2026)"
                filingMeta="DOJ Settlement Term Sheet — March 9, 2026"
                excerptLines={[
                  {
                    text: '“...initially provided for a $280 million settlement fund to address damages and civil penalty claims...”',
                    highlightPhrase: "$280 million settlement fund",
                    highlightColor: "red",
                    highlightFrame: 12,
                  },
                  {
                    text: "Six additional states settled for ~$18.6M share; awaits district court Tunney Act approval.",
                    highlightPhrase: "Tunney Act approval",
                    highlightColor: "red",
                    highlightFrame: 26,
                  },
                ]}
                marginNote="Keeps Ticketmaster intact!"
                x={190}
                y={205}
                width={1540}
                seed={621}
              />
              <SourceBadge tag="NOTE 6" text="SEC Accession 0001335258-26-000053" right={88} bottom={48} />
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_11_capitol_doj.mp4"
          mode="split"
          side="left"
          startFrom={105}
          kicker="TUNNEY ACT"
          markerNote="Not final yet."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <SafeKicker label="JUDICIAL REVIEW" left={68} top={96} />
            <div style={{ position: "absolute", left: 68, top: 250 }}>
              <HeroMetricCard tag="SETTLEMENT FUND (TERM SHEET)" sub="DOJ + 6 Settling States (~$18.6M share)" accent="light" width={780}>
                $280M
              </HeroMetricCard>
              <SourceBadge tag="Q3-26 NOTE 6" text="Subject to district court Tunney Act approval" left={0} top={340} />
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[4].durationFrames} entry="desk-settle">
            <SafeKicker label="PRESS / LEGAL SUMMARIES · NOT IN 10-Q NOTE 6" tone="ink" />
            <div style={{ position: "absolute", left: 120, top: 245, display: "flex", gap: 56 }}>
              <HeroMetricCard tag="PROPOSED FEE CAP (PRESS)*" sub="*DOJ term sheet summary — awaits approval" accent="red" width={790}>
                <RedPenWrap mode="circle" color="#FFFFFF" startFrame={12} durationFrames={14} padX={20} padY={10}>
                  15% CAP
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="CONTRACT LIMITS (PRESS)*" sub="*13 amphitheaters divested · 8-yr decree" accent="light" width={790} startFrame={6}>
                4-YR MAX
              </HeroMetricCard>
            </div>
            <SourceBadge
              tag="PRESS / LEGAL ALERTS"
              text="NOT GAAP 10-K / NOT printed in Note 6 — Crowell & Moring / Paul Weiss summaries await court approval"
              left={120}
              bottom={54}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_12_court_gavel.mp4"
          mode="fullbleed"
          startFrom={60}
        >
          <SafeKicker label="33 STATES + D.C. HELD OUT" tone="red" />
          <ContrastPenTag text="33 states + D.C. refused to settle." left={88} bottom={96} fontSize={54} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={8}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <MultiAngleShotDirector durationFrames={S2[6].durationFrames} entry="punch-zoom">
              <SafeKicker label="APRIL 15, 2026 · FEDERAL JURY VERDICT" tone="red" />
              <CutoutStage
                mode="z-depth-sandwich"
                cutoutSrc="media/ep05/gavel_cutout.png"
                backgroundWord="LIABLE"
                backgroundWordColor={NBE_COLORS.red}
                cutoutWidth={540}
                rotationDeg={-6}
                startFrame={0}
              />
              <SourceBadge dark tag="NOTE 6" text="Jury verdict for Litigating States on all remaining claims" right={88} bottom={48} />
            </MultiAngleShotDirector>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[7].durationFrames} entry="drop-up">
            <SafeKicker label="VERBATIM · Q3 2026 10-Q NOTE 6" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="LYV Q3 2026 FORM 10-Q · NOTE 6"
              filingMeta="Litigating States Jury Verdict (April 15, 2026)"
              excerptLines={[
                {
                  text: '“...the jury returned a verdict for the Litigating States on all claims that remained...”',
                  highlightPhrase: "verdict for the Litigating States on all claims that remained",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: '“...we have recognized $450 million for the nine months ended September 30, 2026...”',
                  highlightPhrase: "recognized $450 million",
                  highlightColor: "red",
                  highlightFrame: 26,
                },
              ]}
              marginNote="Per-ticket damages await court count!"
              x={160}
              y={195}
              width={1600}
              seed={631}
            />
            <SourceBadge
              tag="PRESS / NOT GAAP"
              text="Press-reported $1.72/ticket ($5.16 trebled) NOT printed in 10-Q · DOJ 15% cap awaits court approval"
              left={160}
              bottom={44}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_12_court_gavel.mp4"
          mode="fullbleed"
          startFrom={120}
        >
          <SafeKicker label="DOJ ALLEGATIONS / PRESS — NOT GAAP 10-K" tone="ink" />
          <ContrastPenTag text="Press reports: $1.72/ticket before trebling." left={88} bottom={96} fontSize={48} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[9].startFrame} durationInFrames={S2[9].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_09_accounting_desk.mp4"
          mode="split"
          side="right"
          startFrom={30}
          kicker="PRESS ESTIMATE"
          markerNote="3× Clayton trebling."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <SafeKicker label="PRESS COVERAGE · NOT GAAP 10-K" tone="red" left={68} top={96} />
            <div style={{ position: "absolute", left: 68, top: 215, display: "flex", flexDirection: "column", gap: 22 }}>
              <HeroMetricCard tag="BASE AWARD (PRESS)*" sub="Per-ticket figure NOT printed in 10-Q" accent="light" width={780}>
                $1.72
              </HeroMetricCard>
              <HeroMetricCard tag="IF TREBLED 3× (CLAYTON ACT)*" sub="*Press commentary — final count pending" accent="red" width={780} startFrame={8}>
                $5.16
              </HeroMetricCard>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: peers_and_ftc (1609f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[0].durationFrames} entry="drop-up">
            <SafeKicker label="9M 2026 CORPORATE EXPENSE HIT" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="LYV Q3 2026 FORM 10-Q · NOTE 6"
              filingMeta="Best Estimate Litigation Provision · 9M 2026"
              excerptLines={[
                {
                  text: "Live Nation recognized $450 million inside Corporate expenses for 9M 2026.",
                  highlightPhrase: "recognized $450 million",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "Corporate expenses jumped to $780.0M (vs. $344.2M in 9M 2025).",
                  highlightPhrase: "$780.0M",
                  highlightColor: "red",
                  highlightFrame: 26,
                },
              ]}
              marginNote="9M26 OI fell to $1.04B (vs $1.39B)"
              x={190}
              y={210}
              width={1540}
              seed={641}
            />
            <SourceBadge tag="Q3 2026 10-Q" text="Accrual covers Settling States + jury damages estimate" right={88} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_09_accounting_desk.mp4"
          mode="fullbleed"
          startFrom={110}
        >
          <SafeKicker label="9M 2026 FORM 10-Q" />
          <ContrastPenTag text="$450M provision booked inside Corporate." left={88} bottom={96} fontSize={50} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_12_court_gavel.mp4"
          mode="split"
          side="left"
          startFrom={80}
          kicker="FTC LAWSUIT"
          markerNote="Separate battle."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <SafeKicker label="FTC + 7 STATES · SEP 2025" tone="red" left={68} top={96} />
            <div style={{ position: "absolute", left: 68, top: 245 }}>
              <HeroMetricCard tag="MOTION TO DISMISS" sub="Deceptive checkout pricing & BOTS Act claims" accent="red" width={780}>
                DENIED
              </HeroMetricCard>
              <SourceBadge tag="SEP 2026" text="Court let FTC pricing suit proceed" left={0} top={340} />
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_08_office_charts.mp4"
          mode="fullbleed"
          startFrom={50}
        >
          <SafeKicker label="AUDITED PEER COMPARISON" tone="ink" />
          <ContrastPenTag text="Now stack LYV against public rivals." left={88} bottom={96} fontSize={52} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S3[4].durationFrames} entry="desk-settle">
              <SafeKicker label="AUDITED FY25 / FY26 FORM 10-K BENCHMARKS" tone="red" />
              <MarkerChart
                title="Public Rival Revenue ($B)"
                subtitle="Audited FY25/FY26 Form 10-K Revenue ($B)"
                data={PEER_REVENUE_DATA}
                x={88}
                y={170}
                width={1040}
                height={670}
                seed={651}
              />
              <PeerOiSideLedger />
              <SourceBadge tag="SEC EDGAR" text="LYV FY25 · STUB FY25 · SPHR FY25 · MSGE FY26 · SEAT FY25" left={88} bottom={48} />
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[5].durationFrames} entry="punch-zoom">
            <SafeKicker label="STUBHUB (STUB) · FY25 10-K" tone="red" />
            <div style={{ position: "absolute", left: 480, top: 260 }}>
              <HeroMetricCard tag="RESALE MARKETPLACE REVENUE" sub="14.4× smaller than Live Nation ($25.20B)" accent="light" width={960}>
                $1.75B
              </HeroMetricCard>
            </div>
            <SourceBadge dark tag="STUB FY25 10-K" text="Filed Mar 5, 2026 · Resale only (no venue flywheel)" left={480} bottom={56} />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_09_accounting_desk.mp4"
          mode="split"
          side="right"
          startFrom={10}
          kicker="STUBHUB SBC"
          markerNote="Read the footnote."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <SafeKicker label="STUBHUB GAAP VS EX-SBC" tone="red" left={68} top={96} />
            <ThermalReceipt
              header="STUBHUB FY2025"
              subHeader="AUDITED FORM 10-K"
              items={[
                { label: "REVENUE", price: "$1.75B" },
                { label: "GAAP OPERATING LOSS", price: "-$1.34B" },
                { label: "IPO STOCK-BASED COMP", price: "$1.40B", sublabel: "One-time listing charge" },
                { label: "EX-SBC UNDERLYING OI", price: "~+$57M", sublabel: "~3.3% operating margin" },
              ]}
              footer="SOURCE: STUB FY25 10-K"
              highlightIndex={3}
              highlightStartFrame={16}
              framesPerLine={6}
              x={88}
              y={200}
              width={740}
              rotationDeg={-1.0}
            />
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[7].durationFrames} entry="drop-up">
            <SafeKicker label="UNDERLYING STUBHUB MARGIN" tone="ink" />
            <div style={{ position: "absolute", left: 108, top: 245, display: "flex", gap: 56 }}>
              <HeroMetricCard tag="IPO SBC CHARGE (FY25)" sub="Inside -$1.34B GAAP operating loss" accent="ink" width={790}>
                $1.40B
              </HeroMetricCard>
              <HeroMetricCard tag="EX-SBC UNDERLYING OI" sub="~3.3% margin vs LYV 5.0% consolidated" accent="red" width={790} startFrame={6}>
                <RedPenWrap mode="circle" color="#FFFFFF" startFrame={16} durationFrames={14} padX={18} padY={8}>
                  +$57M
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="STUB FY25 10-K" text="Accession 0001628280-26-014844 · Filed Mar 5, 2026" left={108} bottom={56} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[8].durationFrames} entry="punch-zoom">
            <SafeKicker label="VIVID SEATS (SEAT) · FY25 10-K" tone="red" />
            <div style={{ position: "absolute", left: 120, top: 245 }}>
              <HeroMetricCard tag="FY25 IMPAIRMENT CHARGE" sub="$571M rev · -$780M GAAP OI (normal FY24: +$42M OI)" accent="red" width={880}>
                $723M
              </HeroMetricCard>
            </div>
            <ForensicStamp
              topLabel="SEAT FY25 10-K"
              text="ASSET WRITEDOWN"
              subLabel="VS FY24 +$42.2M OI (5.4%)"
              startFrame={14}
              x={1080}
              y={320}
              width={700}
              rotationDeg={4}
            />
            <SourceBadge tag="SEAT FY25 10-K" text="Accession 0001193125-26-103023" left={120} bottom={56} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[9].startFrame} durationInFrames={S3[9].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[9].durationFrames} entry="desk-settle">
            <SafeKicker label="STANDALONE PEER SNAPSHOT" tone="ink" />
            <ThermalReceipt
              header="PURE-PLAY PEERS"
              subHeader="AUDITED FY25 / FY26 10-K"
              items={[
                { label: "SEAT (FY25)", price: "$571M", sublabel: "OI -$780M (incl. $723M impair.)" },
                { label: "MSGE (FY26)", price: "$1.06B", sublabel: "OI +$142M (13.3% margin)" },
                { label: "SPHR (FY25)", price: "$1.22B", sublabel: "OI -$230M (-18.8% margin)" },
              ]}
              footer="NO TICKETMASTER SCALE"
              highlightIndex={1}
              highlightStartFrame={12}
              framesPerLine={6}
              x={460}
              y={195}
              width={1000}
              rotationDeg={-0.6}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[10].startFrame} durationInFrames={S3[10].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_07_stadium_arch.mp4"
          mode="split"
          side="left"
          startFrom={40}
          kicker="VENUE OPERATORS"
          markerNote="Arenas vs Sphere."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <SafeKicker label="HIGH FIXED-COST REALITY" left={68} top={96} />
            <div style={{ position: "absolute", left: 68, top: 215, display: "flex", flexDirection: "column", gap: 22 }}>
              <HeroMetricCard tag="MSGE · FY26 10-K ($1.06B REV)" sub="13.3% GAAP margin · iconic arenas" accent="light" width={780}>
                +$142M
              </HeroMetricCard>
              <HeroMetricCard tag="SPHR · FY25 10-K ($1.22B REV)" sub="-18.8% GAAP margin · heavy fixed costs" accent="ink" width={780} startFrame={8}>
                -$230M
              </HeroMetricCard>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[11].startFrame} durationInFrames={S3[11].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[11].durationFrames} entry="drop-up">
            <SafeKicker label="TWO ARENA MODELS" tone="red" />
            <div style={{ position: "absolute", left: 108, top: 255, display: "flex", gap: 64 }}>
              <HeroMetricCard tag="MSGE (MSG ARENAS)" sub="FY26: +$141.5M OI on $1.061B rev" accent="light" width={780}>
                13.3%
              </HeroMetricCard>
              <HeroMetricCard tag="SPHR (SPHERE)" sub="FY25: -$229.6M OI on $1.220B rev" accent="red" width={780} startFrame={6}>
                -18.8%
              </HeroMetricCard>
            </div>
            <SourceBadge dark tag="10-K FILINGS" text="Neither holds Ticketmaster's 10,500-venue network" left={108} bottom={56} />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[12].startFrame} durationInFrames={S3[12].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[12].durationFrames} entry="desk-settle">
            <SafeKicker label="SCALE COMPARISON RECAP" tone="red" />
            <MarkerChart
              title="Audited Revenue Scale ($B)"
              subtitle="Audited FY25/FY26 Form 10-K Revenue ($B)"
              data={PEER_REVENUE_DATA}
              x={88}
              y={170}
              width={1040}
              height={670}
              seed={671}
            />
            <PeerOiSideLedger highlightTicker="LYV" />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[13].startFrame} durationInFrames={S3[13].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[13].durationFrames} entry="punch-zoom">
            <SafeKicker label="LYV VS. LARGEST PUBLIC RIVAL" tone="red" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep05/concert_ticket_cutout.png"
              backgroundWord="14.4×"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={520}
              rotationDeg={-4}
              startFrame={0}
            />
            <SourceBadge dark tag="FY25 10-K" text="$25.20B LYV vs $1.75B STUB revenue" right={88} bottom={48} />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[14].startFrame} durationInFrames={S3[14].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_01_concert_crowd.mp4"
          mode="fullbleed"
          startFrom={95}
          brightness={1.14}
        >
          <SafeKicker label="NO RIVAL MATCHES THE FLYWHEEL" tone="red" />
          <ContrastPenTag text="None match the integrated flywheel." left={88} bottom={96} fontSize={54} tone="red" />
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
