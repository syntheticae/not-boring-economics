import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { DoctrineAuditDossier } from "../../../components/nbe/DoctrineAuditDossier";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp33Chapter,
} from "./chapterHelpers";

const CH02 = getEp33Chapter("ch02");
const B1 = getBeat(CH02, "b01_three_rejections"); // 0..607 (607f)
const B2 = getBeat(CH02, "b02_fourth_journal_nobel"); // 607..1294 (687f)
const B3 = getBeat(CH02, "b03_core_insight"); // 1294..1868 (574f)

const S1 = [
  { id: "b01_broll_lemon_macro", startFrame: 0, durationFrames: 146 },
  { id: "b01_doctrine_dossier", startFrame: 146, durationFrames: 175 },
  { id: "b01_broll_slice_lemon", startFrame: 321, durationFrames: 144 },
  { id: "b01_three_strikes_cards", startFrame: 465, durationFrames: B1.durationFrames - 465 }, // 142f
];

const S2 = [
  { id: "b02_desk_cam_journey", startFrame: 0, durationFrames: 185 },
  { id: "b02_broll_open_hood", startFrame: 185, durationFrames: 144 },
  { id: "b02_nobel_evidence", startFrame: 329, durationFrames: 186 },
  { id: "b02_nobel_trio_cards", startFrame: 515, durationFrames: B2.durationFrames - 515 }, // 172f
];

const S3 = [
  { id: "b03_broll_mechanic", startFrame: 0, durationFrames: 140 },
  { id: "b03_lemon_callout_pin", startFrame: 140, durationFrames: 220 },
  { id: "b03_asymmetry_flow", startFrame: 360, durationFrames: B3.durationFrames - 360 }, // 214f
];

/**
 * 4 unique daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch01 or Ch03:
 * S1[0](146, broll_06) + S1[2](144, broll_07) + S2[1](144, broll_08) + S3[0](140, broll_09)
 * = 574f (30.7% of 1868f).
 */
export const brollDurationFrames = 574;

export const Ep33Ch02RejectedNobelPaper: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 12, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_three_rejections (0..607) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_06.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="LATE 1960s · A 13-PAGE USED-CAR PAPER FROM UC BERKELEY"
          badgeText="3× REJECTED"
          badgeSub="George Akerlof's manuscript on bad used cars was laughed out of three top economics journals."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep33/fresh_lemon_cutout.png"
            label="GEORGE AKERLOF · 13 PAGES"
            sublabel="Top journal editors hated it!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
            seed={3320}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3321}>
              <SafeKicker label="THE REJECTION DOSSIER · QJE 1970 VS. THREE ELITE TURNDOWNS" tone="red" />
              <SourceBadge
                tag="NOBELPRIZE.ORG"
                text="Akerlof (1970, QJE 84(3), pp. 488-500) · 2001 Nobel Essay"
                right={88}
                top={112}
              />
              <div style={{ position: "absolute", left: 148, top: 184 }}>
                <DoctrineAuditDossier
                  dossierTag="MANUSCRIPT AUDIT · AKERLOF (1970) QJE × EDITORIAL REJECTION LOG"
                  treatiseRef="QUARTERLY JOURNAL OF ECONOMICS · AUG 1970"
                  treatiseBadge="QJE 84(3)"
                  treatiseTitle="THE MARKET FOR 'LEMONS'"
                  quoteLead="Quality uncertainty and the "
                  quoteEmphasis="market mechanism"
                  quoteTail=" — when sellers know hidden defects and buyers cannot tell peaches from lemons, bad cars drive out good."
                  treatiseNote="13 pages (pp. 488-500) that broke textbook perfect-information assumptions."
                  bridgeLabel="4 SUBMISSIONS"
                  filingRef="EDITORIAL LOG · 1967–1970"
                  filingBadge="3× NO"
                  filingTitle="ELITE JOURNAL VERDICTS"
                  filingRows={[
                    { label: "1. American Economic Review", value: "TRIVIAL", tone: "strike" },
                    { label: "2. Journal of Political Economy", value: "WRONG", tone: "red", highlight: true },
                    { label: "3. Review of Economic Studies", value: "TRIVIAL", tone: "strike" },
                    { label: "4. Quarterly Journal of Econ.", value: "AUG 1970", tone: "ink", highlight: true },
                  ]}
                  bottomMetricLabel="NOBEL PRIZE"
                  bottomMetricValue="2001"
                  verdictLabel="3× REJECTED"
                  verdictTone="red"
                  footerCaption="Dismissed as trivial or flat-out wrong three times — then accepted on attempt #4 and awarded the 2001 Nobel Prize."
                  startFrame={-12}
                  stampFrame={8}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_07.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="JPE REJECTION · 'IF THIS WERE RIGHT, EGGS COULDN'T TRADE'"
          badgeText="FLAT-OUT WRONG?"
          badgeSub="JPE editors argued quality-varying goods like eggs would vanish if Akerlof's logic held."
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/rubber_stamp_cutout.png"
            label="JPE EDITOR REBUTTAL"
            sublabel="'Economics would be different!'"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S1[2].durationFrames + 24}
            seed={3322}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3323}>
            <SafeKicker label="THREE STRIKES · HOW TOP REFEREES DISMISSED THE LEMON MODEL" tone="red" />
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
              <HeroMetricCard tag="1. AMERICAN ECON REVIEW" sub="Rejected as trivial!" accent="light" width={510} startFrame={-10}>
                TRIVIAL
              </HeroMetricCard>
              <HeroMetricCard tag="2. J. POLITICAL ECONOMY" sub="Claimed eggs couldn't trade!" accent="red" width={510} startFrame={-10}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  WRONG
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="3. REV. ECON STUDIES" sub="Turned down for triviality!" accent="ink" width={510} startFrame={-10}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  TRIVIAL
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/rubber_stamp_cutout.png"
              tag="NOBELPRIZE.ORG ARCHIVE"
              caption="JPE's referee famously remarked that if Akerlof's paper were correct, economics itself would be different."
              left={88}
              bottom={252}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep33/fresh_lemon_cutout.png"
              tag="STILL DIDN'T QUIT"
              caption="Instead of shelving his 13-page used-car manuscript, Akerlof sent it to a fourth elite journal."
              right={88}
              bottom={252}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "REJECTION #1 & #3", value: "AER & RESTUD (TRIVIAL)" },
                { label: "REJECTION #2", value: "JPE (CALLED IT WRONG)", accent: true },
                { label: "ATTEMPT #4", value: "QJE ACCEPTED (1970)", accent: true },
              ]}
              bottom={108}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_fourth_journal_nobel (607..1294) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <DeskCameraCanvas
            worldWidth={2040}
            worldHeight={1160}
            keyframes={[
              { frame: 0, fx: 1012, fy: 576, zoom: 1.0 },
              { frame: 92, fx: 1020, fy: 580, zoom: 1.025 },
              { frame: 185, fx: 1028, fy: 584, zoom: 1.015 },
            ]}
          >
            <GraphPaperDesk surface="cream">
              <div style={{ position: "absolute", left: 60, top: 40, width: 1920, height: 1080 }}>
                <SafeKicker label="THE ARCHIVAL TURNAROUND · FROM REJECTION PILE TO AUGUST 1970 QJE" tone="ink" />

                <div
                  style={{
                    position: "absolute",
                    left: 96,
                    top: 196,
                    width: 830,
                    height: 556,
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderTop: `8px solid ${NBE_COLORS.ink}`,
                    padding: "26px 32px",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 22px 44px rgba(17,17,17,0.14)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.6, color: NBE_COLORS.red }}>
                        1. 1967–1969 · THREE TURNDOWNS
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 8 }}>
                        3× NO
                      </div>
                    </div>
                    <Img
                      src={staticFile("media/nbe/rubber_stamp_cutout.png")}
                      style={{ width: 200, height: 155, objectFit: "contain", filter: "drop-shadow(0 12px 20px rgba(17,17,17,0.22))" }}
                    />
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 800, color: NBE_COLORS.red }}>
                    AER → JPE → REVIEW OF ECON STUDIES
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 500, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                    Laughed out of three flagship editorial offices over a playful 13-page proof centered on bad used sedans.
                  </div>
                </div>

                <div
                  style={{
                    position: "absolute",
                    left: 970,
                    top: 196,
                    width: 846,
                    height: 556,
                    backgroundColor: NBE_COLORS.ink,
                    border: `3px solid ${NBE_COLORS.red}`,
                    borderTop: `8px solid ${NBE_COLORS.red}`,
                    padding: "26px 32px",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 24px 48px rgba(17,17,17,0.26)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.6, color: NBE_SURFACES.ink.accentText }}>
                        2. AUG 1970 · QUARTERLY JOURNAL OF ECON.
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: "#FAFAF7", lineHeight: 0.96, marginTop: 8 }}>
                        1970
                      </div>
                    </div>
                    <Img
                      src={staticFile("media/ep33/fresh_lemon_cutout.png")}
                      style={{ width: 200, height: 155, objectFit: "contain", filter: "drop-shadow(0 14px 24px rgba(0,0,0,0.45))" }}
                    />
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    QJE VOL. 84(3) · PP. 488–500 → 2001 NOBEL
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 500, color: "#E5E2DA", lineHeight: 1.32 }}>
                    Published under its cheeky title &ldquo;The Market for &lsquo;Lemons&rsquo;&rdquo; — launching modern information economics.
                  </div>
                </div>

                <LowerLedgerAnchor
                  cutoutSrc="media/ep33/red_sedan_cutout.png"
                  items={[
                    { label: "JOURNAL #4", value: "QJE (AUGUST 1970)" },
                    { label: "PAPER LENGTH", value: "13 PAGES (PP. 488-500)" },
                    { label: "NOBEL AWARD", value: "2001 LAUREATE", accent: true },
                  ]}
                  bottom={108}
                />
              </div>
            </GraphPaperDesk>
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_08.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="UNDER THE HOOD · FROM USED SEDANS TO STOCKHOLM"
          badgeText="AUGUST 1970 QJE"
          badgeSub="Thirty-one years after QJE printed Akerlof's 13-page proof, Stockholm awarded it the Nobel."
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="THE LEMON PAPER BY NUMBERS"
            unitLabel="QJE -> NOBEL"
            bars={[
              { label: "Journal Rejections", value: 3, displayValue: "3× NO" },
              { label: "Published Length", value: 13, displayValue: "13 PAGES" },
              { label: "Years to Nobel", value: 31, displayValue: "31 YRS (2001)", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={-6}
            durationFrames={S2[1].durationFrames + 24}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3324}>
              <SafeKicker label="THE 2001 NOBEL CITATION · ASYMMETRIC INFORMATION ECONOMICS" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="2001 NOBEL MEMORIAL PRIZE IN ECONOMIC SCIENCES"
                filingMeta="THE ROYAL SWEDISH ACADEMY OF SCIENCES · STOCKHOLM · NOBELPRIZE.ORG"
                excerptLines={[
                  {
                    text: "Awarded jointly to George A. Akerlof, A. Michael Spence, and Joseph E. Stiglitz for their analyses of markets with asymmetric information.",
                    highlightPhrase: "George A. Akerlof, A. Michael Spence, and Joseph E. Stiglitz",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Akerlof's August 1970 QJE paper (pp. 488–500) proved how unverified hidden quality can unravel trade across cars, credit, and insurance.",
                    highlightPhrase: "unverified hidden quality can unravel trade",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Three rejections → 2001 Nobel Prize!"
                x={140}
                y={176}
                width={1540}
                startFrame={-10}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep33/fresh_lemon_cutout.png"
                items={[
                  { label: "AKERLOF (1970)", value: "ADVERSE SELECTION", accent: true },
                  { label: "SPENCE (1973)", value: "MARKET SIGNALING" },
                  { label: "STIGLITZ (1976/81)", value: "SCREENING & CREDIT" },
                ]}
                bottom={108}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3325}>
            <SafeKicker label="THE 2001 LAUREATES · THREE PILLARS OF ASYMMETRIC INFORMATION" tone="red" />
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
              <HeroMetricCard tag="GEORGE A. AKERLOF" sub="Adverse selection & lemons!" accent="red" width={510} startFrame={-10}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  LEMONS
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="A. MICHAEL SPENCE" sub="Credible seller signaling!" accent="light" width={510} startFrame={-10}>
                SIGNALS
              </HeroMetricCard>
              <HeroMetricCard tag="JOSEPH E. STIGLITZ" sub="Screening & credit rationing!" accent="ink" width={510} startFrame={-10}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  SCREENS
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep33/red_sedan_cutout.png"
              tag="FROM USED CARS TO MACRO"
              caption="What editors brushed off as a quirky auto example became a foundational pillar of modern microeconomics."
              left={88}
              bottom={252}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/rubber_stamp_cutout.png"
              tag="DOI: 10.2307/1879431"
              caption="Quarterly Journal of Economics, Vol. 84, Issue 3 (August 1970) — one of the most cited papers in history."
              right={88}
              bottom={252}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep33/fresh_lemon_cutout.png"
              items={[
                { label: "PUBLISHED", value: "AUGUST 1970 (QJE)" },
                { label: "LAUREATES", value: "AKERLOF · SPENCE · STIGLITZ" },
                { label: "CORE BREAKTHROUGH", value: "ASYMMETRIC INFO", accent: true },
              ]}
              bottom={108}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_core_insight (1294..1868) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_09.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="THE TEXTBOOK BLIND SPOT · EQUAL INFORMATION WAS A MYTH"
          badgeText="INFO TILT"
          badgeSub="Old textbooks assumed buyer and seller stared at identical facts before shaking hands."
          brightness={1.15}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep33/car_key_fob_cutout.png"
            label="TEXTBOOK ASSUMPTION"
            sublabel="Both sides see every flaw!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S3[0].durationFrames + 24}
            seed={3326}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3327}>
              <SafeKicker label="THE VITAL SWITCH · SELLER KNOWS THE CAR, BUYER SEES ONLY PAINT" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep33/fresh_lemon_cutout.png"
                x={700}
                y={220}
                cutoutWidth={460}
                rotationDeg={-4}
                startFrame={-10}
                callouts={[
                  {
                    fromX: 520,
                    fromY: 348,
                    toX: 730,
                    toY: 386,
                    label: "SELLER KNOWS q",
                    noteX: 112,
                    noteY: 256,
                    curveOffset: -26,
                    startFrame: -6,
                  },
                  {
                    fromX: 1300,
                    fromY: 312,
                    toX: 1130,
                    toY: 374,
                    label: "SHINY PAINT ONLY",
                    noteX: 1320,
                    noteY: 236,
                    curveOffset: 26,
                    startFrame: -2,
                  },
                  {
                    fromX: 1300,
                    fromY: 548,
                    toX: 1124,
                    toY: 510,
                    label: "MARKET SNAPS SHUT",
                    noteX: 1320,
                    noteY: 502,
                    curveOffset: -24,
                    startFrame: 2,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep33/red_sedan_cutout.png"
                items={[
                  { label: "SELLER SIDE", value: "KNOWS PEACH VS LEMON" },
                  { label: "BUYER SIDE", value: "GUESSING FROM PAINT", accent: true },
                  { label: "MARKET EFFECT", value: "HEALTHY TRADE SHUTS", accent: true },
                ]}
                bottom={108}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3328}>
            <SafeKicker label="THE CORE INSIGHT · ONE TILTED FACT CAN SNAP A MARKET SHUT" tone="red" />
            <MarkerFlowDiagram
              title="AKERLOF'S SWITCH: *WHEN INFORMATION TILTS*"
              subtitle="Flip textbook symmetry to private seller knowledge, and willing buyers & sellers stop trading"
              layout="horizontal"
              surface="ink"
              nodes={[
                { id: "c1", label: "OLD TEXTBOOK", sub: "Equal facts for all" },
                { id: "c2", label: "INFO TILTS", sub: "Seller knows true q", isRed: true },
                { id: "c3", label: "BUYER GUESSES", sub: "Sees shiny paint only" },
                { id: "c4", label: "MARKET SHUTS", sub: "Good deals vanish", isRed: true },
              ]}
              edges={[
                { from: "c1", to: "c2", label: "Akerlof Switch", isRed: true },
                { from: "c2", to: "c3", label: "Hidden Flaws" },
                { from: "c3", to: "c4", label: "Trade Halts", isRed: true },
              ]}
              x={88}
              y={176}
              width={1744}
              height={460}
              startFrame={-12}
              seed={3328}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 664,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2px solid rgba(250,250,247,0.28)",
                  borderLeft: "6px solid #FAFAF7",
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: "#D5D2CA", letterSpacing: 1.2 }}>
                  CLASSICAL TEXTBOOK ASSUMPTION
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "#FAFAF7", marginTop: 6, lineHeight: 1.3 }}>
                  Both sides inspect the same quality facts before agreeing on a clearing price.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2px solid ${NBE_SURFACES.ink.accentText}`,
                  borderLeft: `6px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.2 }}>
                  AKERLOF&apos;S ASYMMETRIC SWITCH
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "#FAFAF7", marginTop: 6, lineHeight: 1.3 }}>
                  One-sided quality knowledge turns cautious buyers into a market-shutting force.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep33/fresh_lemon_cutout.png"
              items={[
                { label: "BEFORE AKERLOF", value: "SYMMETRIC INFO" },
                { label: "AFTER AKERLOF", value: "PRIVATE SELLER EDGE", accent: true },
                { label: "NEXT CHAPTER", value: "THE EXACT 0.75p PROOF" },
              ]}
              bottom={108}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
