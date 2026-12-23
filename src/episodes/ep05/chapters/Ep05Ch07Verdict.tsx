import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp, RiskAuditCard } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { ContrastPenTag, HeroMetricCard, SafeKicker, SourceBadge } from "../components/ep05Ui";
import { PerforatedStubTeardown, type StubTeardownRow } from "../../../components/nbe/PerforatedStubTeardown";
import { buildBeatSfx, getBeat, getEp05Chapter, sliceSubShots } from "./chapterHelpers";

const CH07 = getEp05Chapter("ch07");
const B1 = getBeat(CH07, "breakup_question");
const B2 = getBeat(CH07, "three_risks");
const B3 = getBeat(CH07, "ep06_tease");

const S1 = sliceSubShots(B1, 145);
const S2 = sliceSubShots(B2, 145);
const S3 = sliceSubShots(B3, 145);

/** Exact sum of fullbleed & split B-roll <Sequence> durations in ch07 (B1: 104+130+75+108+79=496, B2: 126+126+126=378, B3: 96+75=171). */
export const brollDurationFrames = 1045;

const VERDICT_STUB_ROWS: StubTeardownRow[] = [
  { label: "TM Realized Cut (FY25)", amount: "$8.91", note: "$3.08B ÷ 346.0M fee-bearing tix", accent: true },
  { label: "Venue / Rebate Share*", amount: "~$36", note: "Illustrative remainder of +$45" },
  { label: "Sponsorship Q3-26 OI", amount: "64.4%", note: "Untouched by ticket fee caps" },
];

/**
 * EP05 Chapter 7 — The Verdict, 3 Structural Risks & EP06 Bar-Margins Tease (2290f / 76.33s).
 * Beats: breakup_question, three_risks, ep06_tease.
 */
export const Ep05Ch07Verdict: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.36, durationFrames: 20 },
    { frame: B1.startFrame + S1[3].startFrame + 10, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.36, durationFrames: 22 },
    { frame: B1.startFrame + S1[7].startFrame + 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.32, durationFrames: 18 },
    { frame: B1.startFrame + S1[9].startFrame + 10, src: "audio/sfx/seismic_impact.wav", volume: 0.36, durationFrames: 26 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.36, durationFrames: 24 },
    { frame: B2.startFrame + S2[2].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.36, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[5].startFrame + 12, src: "audio/sfx/seismic_impact.wav", volume: 0.38, durationFrames: 26 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.36, durationFrames: 20 },
    { frame: B3.startFrame + S3[1].startFrame + 28, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.36, durationFrames: 20 },
    { frame: B3.startFrame + S3[2].startFrame + 10, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.38, durationFrames: 22 },
    { frame: B3.startFrame + S3[4].startFrame + 14, src: "audio/sfx/chapter_sting.wav", volume: 0.34, durationFrames: 46 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.24}
        silenceDips={[
          { startFrame: 446, endFrame: 464, fadeFrames: 5 }, // Before "$8.91"
          { startFrame: B2.startFrame + 479, endFrame: B2.startFrame + 497, fadeFrames: 5 }, // Before "$9.75B debt"
          { startFrame: B3.startFrame + 184, endFrame: B3.startFrame + 202, fadeFrames: 5 }, // Before "90% gross margins"
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: breakup_question (1043f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_01_concert_crowd.mp4"
          mode="fullbleed"
          startFrom={30}
          brightness={1.14}
        >
          <SafeKicker label="CHAPTER 07 · THE VERDICT" tone="red" />
          <ContrastPenTag text="Headed into the 2027 remedies trial..." left={88} bottom={96} fontSize={52} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_04_stadium_day.mp4"
          mode="fullbleed"
          startFrom={55}
        >
          <SafeKicker label="THE MILLION-DOLLAR QUESTION" />
          <ContrastPenTag text="Does a breakup bring back $90 tickets?" left={88} bottom={96} fontSize={52} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S1[2].durationFrames} entry="desk-settle">
              <SafeKicker label="PERFORATED STUB RECAP · $90 → $135*" tone="red" />
              <div style={{ position: "absolute", left: 310, top: 245 }}>
                <PerforatedStubTeardown
                  faceLabel="ILLUSTRATIVE CHECKOUT"
                  faceValue="$90"
                  stubTag="FEB 2027?"
                  revealTitle="WHAT HAPPENS AFTER A BREAKUP?"
                  rows={VERDICT_STUB_ROWS}
                  footerNote="Breakup ≠ $90 ticket!"
                  tearStartFrame={18}
                  width={1300}
                />
              </div>
              <SourceBadge tag="DISCLOSURE" text="*$90→$135 illustrative upper-range example vs audited $8.91 TM cut" left={88} bottom={48} />
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S1[3].durationFrames} entry="punch-zoom">
            <SafeKicker label="TICKETMASTER'S AUDITED CUT" tone="red" />
            <div style={{ position: "absolute", left: 480, top: 255 }}>
              <HeroMetricCard tag="REALIZED REV PER FEE-BEARING TICKET" sub="FY2025 Form 10-K · $3.08B ÷ 345.99M tix" accent="red" width={960}>
                <RedPenWrap mode="circle" color="#FFFFFF" startFrame={14} durationFrames={14} padX={24} padY={10}>
                  $8.91
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge dark tag="FY25 10-K" text="Venues set the fee and typically retain the majority" left={480} bottom={56} />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[4].durationFrames} entry="drop-up">
            <SafeKicker label="THE $45 ADD-ON REALITY" tone="ink" />
            <div style={{ position: "absolute", left: 310, top: 245 }}>
              <PerforatedStubTeardown
                faceLabel="ILLUSTRATIVE CHECKOUT"
                faceValue="$90"
                stubTag="NO MAGIC FIX"
                revealTitle="WHERE THE +$45 REALLY GOES"
                rows={VERDICT_STUB_ROWS}
                footerNote="TM cut is just $8.91"
                tearStartFrame={10}
                playSfx={false}
                width={1300}
              />
            </div>
            <SourceBadge tag="FY25 10-K + ILLUS." text="Audited $8.91 TM rev/tix vs illustrative ~$36 venue/rebate bucket" left={88} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_01_concert_crowd.mp4"
          mode="fullbleed"
          startFrom={125}
          brightness={1.14}
        >
          <SafeKicker label="STRESS TEST" />
          <ContrastPenTag text="Even slashing TM's cut in half..." left={88} bottom={96} fontSize={52} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_03_arena_aerial.mp4"
          mode="split"
          side="left"
          startFrom={20}
          brightness={1.22}
          kicker="WHO DEMANDS REBATES?"
          markerNote="Venues & stadium debt."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <SafeKicker label="FY2025 FORM 10-K QUOTE" tone="red" left={68} top={96} />
            <EvidenceHighlightCard
              sourceHeader="LYV FY2025 FORM 10-K"
              filingMeta="Ticketing Fee Structure"
              excerptLines={[
                {
                  text: "“Venues set the ticketing service fee to be charged on tickets and typically retain the majority of these fees.”",
                  highlightPhrase: "typically retain the majority",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
              ]}
              marginNote="Lower face values hide real costs!"
              x={68}
              y={220}
              width={810}
              rotationDeg={-0.8}
              seed={701}
            />
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[7].durationFrames} entry="desk-settle">
            <SafeKicker label="ILLUSTRATIVE +$45 CHECKOUT JUMP" tone="red" />
            <MarkerSplitBar
              title="Ticketmaster Cut vs. Venue Rebates & Other"
              subtitle="Audited $8.91 FY25 TM realized rev/tix vs illustrative $45 add-on"
              segments={[
                { label: "TM Realized Cut · $8.91", value: 8.91, displayValue: "$8.91", isRed: true },
                { label: "Venues / Rebates / Other · ~$36.09*", value: 36.09, displayValue: "~$36*", isRed: false },
              ]}
              startFrame={4}
              x={120}
              y={260}
              width={1680}
              height={390}
              seed={711}
            />
            <SourceBadge tag="DISCLOSURE" text="*Illustrative checkout add-on grounded in GAO (27% avg) & NITO (~35%) ranges" left={120} bottom={52} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[8].startFrame} durationInFrames={S1[8].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_07_stadium_arch.mp4"
          mode="fullbleed"
          startFrom={135}
        >
          <SafeKicker label="SEPARATE PROFIT ENGINE" tone="red" />
          <ContrastPenTag text="Sponsorship still prints 64.4% margins." left={88} bottom={96} fontSize={52} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[9].startFrame} durationInFrames={S1[9].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[9].durationFrames} entry="punch-zoom">
            <SafeKicker label="Q3 2026 SPONSORSHIP GAAP OI" tone="red" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep05/pa_speaker_cutout.png"
              backgroundWord="64.4%"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={440}
              rotationDeg={-4}
              startFrame={0}
            />
            <SourceBadge tag="Q3 2026 10-Q" text="$325.8M OI on $505.7M Sponsorship rev · brand space inside crowds" right={88} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: three_risks (756f, 6 equal 126f slices) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <SplitFootageDesk
            src="media/ep05/broll/broll_11_capitol_doj.mp4"
            mode="split"
            side="left"
            startFrom={45}
            kicker="STRUCTURAL RISK 01"
            markerNote="Breakup or open tickets."
          >
            <GraphPaperDesk drift={false} vignette={false}>
              <SafeKicker label="3 REAL RISKS > HEADLINES" tone="red" left={68} top={96} />
              <RiskAuditCard
                index="01"
                tag="REMEDIES & REGULATION"
                title="Divestiture / Open Ticketing"
                metric="29.2% OI"
                explanation="Forced divestiture or open-ticketing mandates could weaken Ticketmaster's rebate flywheel."
                startFrame={6}
                x={68}
                y={220}
                width={800}
                accent
              />
            </GraphPaperDesk>
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S2[1].durationFrames} entry="punch-zoom">
            <SafeKicker label="FEB 2027 REMEDIES BENCH TRIAL" tone="red" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep05/gavel_cutout.png"
              backgroundWord="2027"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={460}
              rotationDeg={-5}
              startFrame={0}
            />
            <SourceBadge dark tag="PRESS / LEGAL ALERTS" text="DOJ term sheet proposes 4-yr contracts & 50% open primary tickets — NOT GAAP" right={88} bottom={48} />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_12_court_gavel.mp4"
          mode="split"
          side="right"
          startFrom={20}
          kicker="STRUCTURAL RISK 02"
          markerNote="Cash past $450M accrual."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <SafeKicker label="MULTI-FRONT LITIGATION" tone="red" left={68} top={96} />
            <RiskAuditCard
              index="02"
              tag="VERDICT + FTC SUIT"
              title="Trebled Damages / FTC Suit"
              metric="$450M+"
              explanation="33 states trebled damages, Tunney Act rejection, or FTC penalties could exceed the 9M26 accrual."
              startFrame={6}
              x={68}
              y={220}
              width={800}
              accent
            />
            <SourceBadge tag="PRESS · NOT GAAP" text="Press cites $1.72/tix ($5.16 trebled) — pending count" left={68} bottom={56} />
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[3].durationFrames} entry="drop-up">
            <SafeKicker label="LEGAL EXPOSURE SUMMARY" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="Q3 2026 10-Q NOTE 6 + FTC SEP 2025 COMPLAINT"
              filingMeta="Active Litigation Risks"
              excerptLines={[
                {
                  text: "9M 2026 recognized $450M best-estimate antitrust provision inside Corporate expenses.",
                  highlightPhrase: "$450M",
                  highlightColor: "red",
                  highlightFrame: 10,
                },
                {
                  text: "FTC deceptive pricing lawsuit survived motion to dismiss in September 2026.",
                  highlightPhrase: "FTC deceptive pricing lawsuit",
                  highlightColor: "red",
                  highlightFrame: 22,
                },
              ]}
              marginNote="Final cash bill is still open."
              x={190}
              y={210}
              width={1540}
              seed={731}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_07_stadium_arch.mp4"
          mode="split"
          side="left"
          startFrom={60}
          kicker="STRUCTURAL RISK 03"
          markerNote="Leverage + CapEx."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <SafeKicker label="CAPITAL INTENSITY" tone="ink" left={68} top={96} />
            <RiskAuditCard
              index="03"
              tag="DEBT & VENUE BUILD"
              title="$9.75B Debt + $1.1B CapEx"
              metric="$9.75B"
              explanation="Long-term debt up from $6.44B (FY24) while building venues with ~$1.1B annual CapEx."
              startFrame={6}
              x={68}
              y={220}
              width={800}
              accent={false}
            />
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[5].durationFrames} entry="desk-settle">
            <SafeKicker label="FORENSIC AUDIT CONCLUSION" tone="ink" />
            <Img
              src={staticFile("media/ep05/concert_ticket_cutout.png")}
              style={{
                position: "absolute",
                left: 1120,
                top: 220,
                width: 620,
                height: "auto",
                transform: "rotate(7deg)",
                filter: "drop-shadow(8px 0 0 #FDFDFB) drop-shadow(-8px 0 0 #FDFDFB) drop-shadow(0 24px 36px rgba(17,17,17,0.26))",
              }}
            />
            <ForensicStamp
              topLabel="NOT FINANCIAL ADVICE"
              text="RISKS > HEADLINES"
              subLabel="EDUCATIONAL ANALYSIS ONLY"
              startFrame={8}
              x={140}
              y={290}
              width={860}
              rotationDeg={-3.5}
            />
            <SourceBadge
              tag="DISCLAIMER"
              text="Educational analysis only — not financial advice · Primary SEC 10-K/10-Q filings"
              left={140}
              bottom={52}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: ep06_tease (491f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_05_live_band.mp4"
          mode="fullbleed"
          startFrom={65}
          brightness={1.18}
        >
          <SafeKicker label="COMING NEXT · EPISODE 06" tone="red" />
          <ContrastPenTag text="Next time you stare at a receipt..." left={88} bottom={96} fontSize={54} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <SafeKicker label="PEELING BACK EPISODE 06" tone="red" />
            <CutoutStage
              mode="peel-reveal"
              cutoutSrc="media/ep05/concert_ticket_cutout.png"
              hiddenCutoutSrc="media/ep05/pa_speaker_cutout.png"
              revealFrame={28}
              cutoutWidth={490}
              rotationDeg={-4}
              x={88}
              y={140}
              width={1744}
              height={800}
            />
            <SourceBadge tag="NEXT EPISODE" text="Another high-margin illusion waiting on the receipt" right={88} bottom={48} />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[2].durationFrames} entry="punch-zoom">
            <SafeKicker label="UP NEXT · EPISODE 06" tone="red" top={96} />
            <div style={{ position: "absolute", left: 108, right: 108, top: 185, textAlign: "left" }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 64,
                  fontWeight: 700,
                  color: NBE_COLORS.ink,
                  lineHeight: 0.98,
                  letterSpacing: 0.8,
                }}
              >
                NEXT:
                <span style={{ display: "inline-block", margin: "0 14px" }}>
                  <RedPenWrap mode="circle" startFrame={14} durationFrames={14} padX={14} padY={6}>
                    90%
                  </RedPenWrap>
                </span>
                DRINK MARGINS —{" "}
                <span style={{ color: NBE_COLORS.red }}>WHY BARS STILL GO BROKE</span>
              </div>
            </div>
            <MarkerSplitBar
              title="Typical $12 Cocktail Breakdown"
              subtitle="Illustrative preview for Episode 06 · High gross margin, brutal fixed-cost rent & labor"
              segments={[
                { label: "Liquor ($1.20)", value: 10, displayValue: "10%", isRed: false },
                { label: "Gross Margin ($10.80)", value: 90, displayValue: "90%", isRed: true },
              ]}
              startFrame={4}
              x={108}
              y={355}
              width={1180}
              height={360}
              seed={219}
            />
            <div style={{ position: "absolute", right: 108, top: 410 }}>
              <HeroMetricCard tag="NEIGHBORHOOD BAR MYSTERY" sub="$12 cocktails · high failure rates" accent="ink" width={460}>
                $12 / 90%
              </HeroMetricCard>
            </div>
            <SourceBadge tag="DISCLAIMER" text="Educational analysis only — not financial advice" right={88} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_05_live_band.mp4"
          mode="fullbleed"
          startFrom={120}
          brightness={1.18}
        >
          <SafeKicker label="NOT BORING ECONOMICS" tone="ink" />
          <ContrastPenTag text="Subscribe for the next forensic receipt!" left={88} bottom={96} fontSize={54} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S3[4].durationFrames} entry="desk-settle">
              <SafeKicker label="NOT BORING ECONOMICS · EP05 COMPLETE" tone="red" />
              <div style={{ position: "absolute", left: 108, top: 270, maxWidth: 1040 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2.6, color: NBE_COLORS.red }}>
                  UP NEXT · EPISODE 06
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.02, marginTop: 18 }}>
                  90% Drink Margins —
                  <br />
                  <RedPenWrap mode="underline" startFrame={12} durationFrames={14}>
                    Why Bars Still Go Broke
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 52, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28 }}>
                  See you on the next receipt.
                </div>
              </div>
              <Img
                src={staticFile("media/ep05/concert_ticket_cutout.png")}
                style={{
                  position: "absolute",
                  right: 110,
                  top: 260,
                  width: 520,
                  height: "auto",
                  transform: "rotate(-6deg)",
                  filter: "drop-shadow(8px 0 0 #FDFDFB) drop-shadow(-8px 0 0 #FDFDFB) drop-shadow(0 24px 36px rgba(17,17,17,0.22))",
                }}
              />
              <SourceBadge
                tag="DISCLAIMER"
                text="Educational analysis only — not financial advice · Primary SEC 10-K/10-Q sources in description"
                left={108}
                bottom={52}
              />
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
