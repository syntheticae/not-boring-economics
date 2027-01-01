import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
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
import {
  EditorialBarChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { CreditPassThroughBoard } from "../../../components/nbe/CreditPassThroughBoard";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp39Chapter,
} from "./chapterHelpers";

const CH04 = getEp39Chapter("ch04");
const B1 = getBeat(CH04, "b01_credit_wall_contrast"); // 0..491 (491f)
const B2 = getBeat(CH04, "b02_ny_fed_passthrough"); // 491..1121 (630f)
const B3 = getBeat(CH04, "b03_nuance_and_limits"); // 1121..1817 (696f)
const B4 = getBeat(CH04, "b04_feedback_trap"); // 1817..2439 (622f)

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

const S1 = makeSlices(B1.durationFrames, [145, 110, 96, 140]); // sum = 491f
const S2 = makeSlices(B2.durationFrames, [150, 150, 115, 110, 105]); // sum = 630f
const S3 = makeSlices(B3.durationFrames, [145, 145, 130, 126, 150]); // sum = 696f
const S4 = makeSlices(B4.durationFrames, [145, 130, 125, 112, 110]); // sum = 622f

/**
 * Strictly disjoint B-roll clips for Ch04 (1 mount each, 5 clips):
 * S1[0](145, broll_16) + S1[3](140, broll_01) + S2[0](150, broll_02)
 * + S3[0](145, broll_03) + S3[4](150, broll_04) = 730f (29.93% of 2439f).
 */
export const brollDurationFrames = 730;

export const Ep39Ch04: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 18, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 8, src: "audio/sfx/metal_clank.wav", volume: 0.17, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 16, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + S3[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 6, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[4].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[4].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B2.startFrame + S2[1].startFrame - 10, endFrame: B2.startFrame + S2[1].startFrame, fadeFrames: 4 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_credit_wall_contrast (0..491) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_16.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="THE CREDIT CEILING · HOUSEHOLD PAYCHECKS VS. STUDENT LOANS"
          badgeText="PAYCHECK WALL BROKEN"
          badgeSub="Guaranteed federal credit removed the cash checkout wall."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="CASH CEILING BROKEN"
            sublabel="Guaranteed federal student credit!"
            position="top-right"
            stickerSize={188}
            startFrame={8}
            durationFrames={128}
            seed={3961}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3962}>
              <SafeKicker label="THE CEILING CONTRAST · PAYCHECK WALL VS. FEDERAL CREDIT LINE" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="GROCERIES & APARTMENTS · PAYCHECK WALL"
                leftValue={100}
                leftSuffix="%"
                leftSub="Sellers hit your monthly paycheck & bank balance"
                unitCount={40}
                unitShape="coin"
                rightEyebrow="HIGHER ED · GUARANTEED FEDERAL CREDIT"
                rightStat="> $1.7T"
                rightSub="42.8M recipients · U.S. FSA Sep 30, 2026"
                rightCutoutSrc="media/ep39/graduation_cap_cutout.png"
                startFrame={-12}
                slamFrame={16}
                x={88}
                y={174}
                width={1744}
                height={790}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3963}>
            <SafeKicker label="THE DECADES-LONG DEBATE · RESCUE FAMILIES OR RAISE STICKER?" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="HIGHER-ED CREDIT ECONOMICS · THE EMPIRICAL QUESTION"
              filingMeta="NEW YORK FED STAFF REPORT 733 · REVIEW OF FINANCIAL STUDIES (2019)"
              excerptLines={[
                {
                  text: "Ordinary retailers face a strict household budget wall: raise prices past monthly paychecks and shoppers walk away immediately.",
                  highlightPhrase: "strict household budget wall",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "Higher education broke that cash ceiling by plugging into guaranteed federal student loans — sparking decades of debate over whether expanded loan caps helped families or inflated sticker prices.",
                  highlightPhrase: "expanded loan caps helped families or inflated sticker prices",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
              ]}
              marginNote="Put it to an econometric test across 5,560 schools!"
              x={140}
              y={174}
              width={1640}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/desk_calculator_cutout.png"
              items={[
                { label: "ORDINARY MARKETS", value: "CAPPED BY PAYCHECK" },
                { label: "HIGHER EDUCATION", value: "FEDERAL CREDIT BACKSTOP", accent: true },
                { label: "EMPIRICAL SAMPLE", value: "5,560 TITLE IV COLLEGES", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_01.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="split"
          side="left"
          kicker="THE NATURAL EXPERIMENT · HERA 2007–08 & ECASLA 2008–09"
          markerNote="5,560 colleges tested head-to-head!"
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
                CONGRESS RAISED FEDERAL LOAN MAXIMUMS
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                FIRST SUB CAP HIKE SINCE 1992
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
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
                  HERA (2007–08) · SUBSIDIZED LOAN CAPS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                  $2,625 → $3,500 FR. · $3,500 → $4,500 SOPH.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                  Clean policy shock gave economists a direct tuition pass-through test.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "18px 24px",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  ECASLA (2008–09) · UNSUBSIDIZED LOAN CAPS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                  +$2,000 EXTRA BORROWING ROOM
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                  Tested right alongside subsidized hikes across 5,560 Title IV campuses.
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
                src={staticFile("media/ep39/graduation_cap_cutout.png")}
                style={{ width: 92, height: 70, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  LUCCA, NADAULD &amp; SHEN · RFS 2019
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Measured sticker changes school by school right after caps rose.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_ny_fed_passthrough (491..1121) — HERO INNOVATION BET ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep39/broll/broll_02.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="LUCCA, NADAULD & SHEN · NY FED SR 733 / RFS 2019"
            badgeText="5,560 COLLEGES TESTED"
            badgeSub="First subsidized loan cap hike since 1992 tested tuition."
            brightness={1.06}
          >
            <BrollFloatingStatChartNBE
              title="STICKER PASS-THROUGH / $1"
              unitLabel="RFS 2019"
              bars={[
                { label: "Subsidized Loans", value: 60, displayValue: "~60¢ / $1", isRed: true },
                { label: "Unsubsidized Loans", value: 20, displayValue: "~20¢ / $1" },
                { label: "Pell Grants (RFS)", value: 6, displayValue: "Insig." },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={150}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3964}>
              <SafeKicker label="FORENSIC AUDIT EXHIBIT · NY FED CREDIT PASS-THROUGH ENGINE" tone="red" left={130} />
              <SourceBadge
                tag="NY FED SR 733"
                text="Lucca, Nadauld & Shen · RFS 2019 (5,560 Schools)"
                right={130}
                top={112}
              />
              <div style={{ position: "absolute", left: 130, top: 170 }}>
                <CreditPassThroughBoard
                  sourceTag="NY FED SR 733 · RFS 2019 · NCES 330.10"
                  modelBadge="CREDIT PASS-THROUGH AUDIT"
                  headline="Every +$1 Subsidized Loan Cap Adds ~60¢ to Sticker Tuition"
                  leftHeader="SUPPLY-CONSTRAINED CREDIT FUNNEL"
                  leftBadge="5,560 TITLE IV COLLEGES"
                  injectionLabel="FEDERAL CREDIT EXPANSION"
                  injectionValue="+$1.00 CAP"
                  bottleneckLabel="FIXED SEATS · INELASTIC SUPPLY"
                  capturedPct={60}
                  capturedLabel="CAPTURED BY STICKER TUITION"
                  capturedValue="~60¢"
                  remainderLabel="NET BORROWER RELIEF"
                  remainderValue="~40¢"
                  nuanceNote="Published RFS 2019: Pell pass-through positive but statistically insignificant."
                  rightHeader="EMPIRICAL PASS-THROUGH LEDGER"
                  rightBadge="ZERO GRANT OFFSET"
                  stampLabel="LOAN LOOP"
                  stampSub="+60¢ PASS-THROUGH"
                  footerLeft="Source: Lucca, Nadauld & Shen (NY Fed SR 733 / RFS 2019) · KC Fed Q1 2019"
                  footerRight="EMPIRICAL CREDIT-SUPPLY MECHANISM"
                  cutoutSrc="media/ep39/graduation_cap_cutout.png"
                  startFrame={-24}
                  stampFrame={16}
                  width={1660}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3965}>
            <SafeKicker label="THE HERA POLICY SHOCK · WHEN SUBSIDIZED LOAN CAPS JUMPED" tone="red" />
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
                label="FRESHMAN SUB LOAN CAP (07–08)"
                fromValue="$2,625"
                toValue="$3,500"
                flipFrame={8}
                flipDuration={10}
                tone="ink"
                width={548}
                fontSize={88}
              />
              <SplitFlapCounterNBE
                label="SOPHOMORE SUB LOAN CAP"
                fromValue="$3,500"
                toValue="$4,500"
                flipFrame={16}
                flipDuration={10}
                tone="paper"
                width={548}
                fontSize={88}
              />
              <SplitFlapCounterNBE
                label="STICKER PASS-THROUGH / $1"
                fromValue="$0.00"
                toValue="~60¢"
                flipFrame={24}
                flipDuration={10}
                tone="red"
                width={548}
                fontSize={88}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep39/desk_calculator_cutout.png"
              tag="60% CAPTURED INTO STICKER PRICE"
              caption="For every $1.00 increase in subsidized federal loan maximums, universities raised published tuition by roughly 60 cents."
              left={88}
              bottom={246}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="ZERO OFFSETTING INSTITUTIONAL GRANTS"
              caption="Campuses did not offset higher sticker prices with larger institutional grant budgets — capturing the fresh credit."
              right={88}
              bottom={246}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              items={[
                { label: "HERA SUB CAP HIKE", value: "$2,625 → $3,500 (FR.)" },
                { label: "STICKER CAPTURE", value: "~60¢ PER $1 LOAN CAP", accent: true },
                { label: "INSTITUTIONAL GRANT", value: "NO OFFSETTING RISE", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3966}>
            <SafeKicker label="THE 60-CENT CAPTURE · HOW FIXED SEATS ABSORB FRESH CREDIT" tone="ink" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep39/desk_calculator_cutout.png"
              x={710}
              y={215}
              cutoutWidth={460}
              rotationDeg={-3}
              arrowColor="#FFFFFF"
              noteColor="#FFFFFF"
              startFrame={-10}
              callouts={[
                {
                  fromX: 550,
                  fromY: 365,
                  toX: 735,
                  toY: 385,
                  label: "+$1.00 SUB LOAN CAP",
                  noteX: 112,
                  noteY: 230,
                  curveOffset: -26,
                  startFrame: -18,
                },
                {
                  fromX: 1270,
                  fromY: 315,
                  toX: 1130,
                  toY: 365,
                  label: "~60¢ STICKER TUITION HIKE",
                  noteX: 1292,
                  noteY: 226,
                  curveOffset: 24,
                  startFrame: -14,
                },
                {
                  fromX: 1260,
                  fromY: 535,
                  toX: 1110,
                  toY: 495,
                  label: "ZERO GRANT OFFSET",
                  noteX: 1292,
                  noteY: 500,
                  curveOffset: -24,
                  startFrame: -10,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              items={[
                { label: "STUDY SAMPLE", value: "5,560 COLLEGES (RFS 2019)" },
                { label: "SUBSIDIZED PASS-THRU", value: "~60¢ PER $1 CAP HIKE", accent: true },
                { label: "NEXT AUDIT", value: "UNSUB ~20¢ · PELL INSIG." },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3967}>
            <SafeKicker label="PEER-REVIEWED FINDING · REVIEW OF FINANCIAL STUDIES (2019)" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="LUCCA, NADAULD & SHEN · NY FED SR 733 / REVIEW OF FINANCIAL STUDIES (2019)"
              filingMeta="ECONOMETRIC PANEL ACROSS 5,560 TITLE IV COLLEGES · HERA 2007–08 & ECASLA 2008–09"
              excerptLines={[
                {
                  text: "Universities more exposed to federal subsidized loan cap expansions raised sticker tuition by roughly 60 cents for every $1.00 increase in subsidized borrowing limits.",
                  highlightPhrase: "raised sticker tuition by roughly 60 cents for every $1.00 increase",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Schools did not offset those sticker hikes with larger institutional grants — and Apollo Group's Q2 2007 call noted pricing was 'done under the guise of what the student can afford to borrow.'",
                  highlightPhrase: "done under the guise of what the student can afford to borrow",
                  highlightColor: "red",
                  highlightFrame: 14,
                },
              ]}
              marginNote="Direct econometric proof of credit pass-through!"
              x={140}
              y={174}
              width={1640}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/office_stamp_cutout.png"
              items={[
                { label: "SUBSIDIZED LOANS", value: "~60¢ / $1 CAPTURE", accent: true },
                { label: "UNSUBSIDIZED LOANS", value: "~20¢ / $1 CAPTURE" },
                { label: "JOURNAL RECORD", value: "RFS 2019 · NY FED SR 733" },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_nuance_and_limits (1121..1817) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep39/broll/broll_03.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="split"
            side="right"
            kicker="BALANCED EVIDENCE · LOAN TYPE & SCHOOL TIER MATTER"
            markerNote="Unsub ~20¢ · Pell statistically insig.!"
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
                  KEEPING THE ECONOMETRICS BALANCED · RFS 2019
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                  NOT EVERY AID PROGRAM BEHAVED ALIKE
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
                    UNSUBSIDIZED FEDERAL LOANS (ECASLA +$2,000)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                    ~20¢ PASS-THROUGH PER $1
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                    Smaller than subsidized caps, still with zero offsetting grant rise.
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
                    PELL GRANTS (PUBLISHED RFS 2019 PAPER)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                    POSITIVE BUT STAT. INSIGNIFICANT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                    Sharpest pass-through hit expensive, private, for-profit &amp; 2-year schools.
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
                  src={staticFile("media/ep39/diploma_scroll_cutout.png")}
                  style={{ width: 92, height: 70, objectFit: "contain", flexShrink: 0 }}
                />
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                    GORDON &amp; HEDLUND (KC FED Q1 2019)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                    Macro model attributes ~40% of 1987–2010 tuition growth to loan limits.
                  </div>
                </div>
              </div>
            </div>
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3968}>
            <SafeKicker label="AUTO-DARK AUDIT EXHIBIT · NUANCE, SCHOOL TIERS & MACRO SHARE" tone="red" left={130} />
            <SourceBadge
              tag="KC FED Q1 2019"
              text="Gordon & Hedlund (2018) · Bundick & Pollard Regression"
              right={130}
              top={112}
              dark
            />
            <div style={{ position: "absolute", left: 130, top: 170 }}>
              <CreditPassThroughBoard
                sourceTag="ECASLA 2008–09 · RFS 2019 · KC FED Q1 2019"
                modelBadge="RFS 2019 NUANCE AUDIT"
                headline="Pass-Through Split: ~60¢ Sub, ~20¢ Unsub, Pell Insig."
                leftHeader="LONG-RUN MACRO ATTRIBUTION (1987–2010)"
                leftBadge="GORDON & HEDLUND"
                injectionLabel="TOTAL REAL TUITION GROWTH (1987–2010)"
                injectionValue="100% RISE"
                bottleneckLabel="CREDIT LIMITS VS. OTHER DRIVERS"
                capturedPct={40}
                capturedLabel="CREDIT SHARE"
                capturedValue="~40%"
                remainderLabel="WAGES, STATE CUTS & OTHER FORCES"
                remainderValue="~60%"
                nuanceNote="KC Fed Q1 2019: Wages & state cuts also lift tuition alongside credit caps."
                rightHeader="BALANCED EVIDENCE & SCHOOL EXPOSURE"
                rightBadge="PUBLISHED RFS 2019"
                auditRows={[
                  {
                    code: "UNSUB",
                    label: "1. UNSUBSIDIZED LOANS (ECASLA)",
                    detail: "+$2,000 cap hike · zero offsetting institutional grant rise",
                    barPct: 38,
                    valuePill: "~20¢ / $1",
                    tagPill: "PASS-THROUGH",
                  },
                  {
                    code: "PELL",
                    label: "2. PELL GRANTS (RFS 2019)",
                    detail: "Gradual $3,350 → $5,550 hikes · positive, statistically insig.",
                    barPct: 20,
                    valuePill: "INSIG.",
                    tagPill: "BALANCED",
                  },
                  {
                    code: "TIERS",
                    label: "3. HIGHEST CAPTURE SCHOOL TIERS",
                    detail: "Expensive, private, for-profit & 2-yr campuses led hikes",
                    barPct: 90,
                    valuePill: "SHARPEST",
                    tagPill: "TOP EXPOSURE",
                    isHeroRed: true,
                  },
                ]}
                loopSteps={[
                  { step: "01", title: "SUBSIDIZED CAPS", sub: "~60¢ / $1 sticker pass-through", isRed: true },
                  { step: "02", title: "UNSUBSIDIZED CAPS", sub: "~20¢ / $1 · Pell insig. (RFS)" },
                  { step: "03", title: "LONG-RUN MACRO", sub: "~40% share (Gordon & Hedlund)" },
                ]}
                metrics={[
                  { label: "UNSUBSIDIZED (RFS)", value: "~20¢ / $1", sub: "ECASLA +$2,000 cap shock" },
                  { label: "PELL GRANTS (RFS)", value: "INSIGNIFICANT", sub: "Positive point est., not sig." },
                  { label: "MACRO MODEL (87–10)", value: "~40% SHARE", sub: "Gordon & Hedlund · KC Fed", isRed: true },
                ]}
                stampLabel="BALANCED AUDIT"
                stampSub="~40% LONG-RUN"
                footerLeft="Source: Lucca, Nadauld & Shen (RFS 2019) · Gordon & Hedlund (2018) · KC Fed Q1 2019"
                footerRight="MULTI-FACTOR EMPIRICAL DECOMPOSITION"
                cutoutSrc="media/ep39/diploma_scroll_cutout.png"
                startFrame={-24}
                stampFrame={14}
                width={1660}
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3969}>
            <SafeKicker label="MACRO DECOMPOSITION · GORDON & HEDLUND (1987–2010, KC FED)" tone="red" />
            <MarkerSplitBar
              title="HIGHER LOAN LIMITS EXPLAIN *~40%* OF LONG-RUN TUITION GROWTH"
              subtitle="Separate macroeconomic equilibrium study cited by the Kansas City Fed (Q1 2019 Economic Review)"
              x={88}
              y={170}
              width={1744}
              height={320}
              surface="cream"
              startFrame={-12}
              seed={3969}
              segments={[
                { label: "Higher Borrowing Limits (~40%)", value: 40, displayValue: "~40% CREDIT", isRed: true },
                { label: "Wages, State Cuts & Other Forces (~60%)", value: 60, displayValue: "~60% OTHER" },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 244,
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 20,
              }}
            >
              <div style={{ backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.red}`, padding: "18px 22px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>SHARPEST PASS-THROUGH</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>EXPENSIVE &amp; PRIVATE</div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 17, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  For-profit and 2-year schools also captured the steepest hikes.
                </div>
              </div>
              <div style={{ backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.ink}`, padding: "18px 22px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>KC FED WAGE REGRESSION</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>+0.43 TO +0.81 PP</div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 17, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Skilled ed wages &amp; state cuts (-0.47 pub) remain major drivers.
                </div>
              </div>
              <div style={{ backgroundColor: NBE_COLORS.ink, border: `3px solid ${NBE_COLORS.ink}`, padding: "18px 22px", color: "#FAFAF7" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>PELL GRANT NUANCE</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: "#FFFFFF", marginTop: 4 }}>INSIG. IN RFS 2019</div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 17, fontWeight: 600, color: "rgba(250,250,247,0.88)", marginTop: 4 }}>
                  Published paper separates significant loan pass-through from Pell.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              items={[
                { label: "GORDON & HEDLUND", value: "~40% (1987–2010 RISE)", accent: true },
                { label: "KC FED REGRESSIONS", value: "WAGES + STATE CUTS" },
                { label: "KEY CONCLUSION", value: "CREDIT AMPLIFIES COST", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3970}>
            <SafeKicker label="PASS-THROUGH MAGNITUDE LEDGER · BY FEDERAL AID CHANNEL" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <EditorialBarChart
                title="EMPIRICAL PASS-THROUGH PER *$1.00* AID CAP INCREASE"
                subtitle="Lucca, Nadauld & Shen (Review of Financial Studies, 2019) across 5,560 Title IV institutions"
                rows={[
                  { label: "Subsidized Federal Loan Caps (HERA)", value: 60, displayValue: "~60¢ / $1", isRed: true, note: "Statistically significant · zero grant offset" },
                  { label: "Unsubsidized Federal Loan Caps (ECASLA)", value: 20, displayValue: "~20¢ / $1", note: "+$2,000 cap · sharpest at private & for-profit" },
                  { label: "Pell Grant Expansions (Published RFS)", value: 6, displayValue: "Insig.", note: "Positive point estimate, statistically insignificant" },
                ]}
                maxValue={70}
                surface="cream"
                framed={false}
                width={1744}
                height={580}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3970}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/desk_calculator_cutout.png"
              items={[
                { label: "SUBSIDIZED LOANS", value: "~60¢ / $1 (SIGNIFICANT)", accent: true },
                { label: "UNSUBSIDIZED LOANS", value: "~20¢ / $1 (ECASLA)" },
                { label: "PELL GRANTS (RFS 19)", value: "STAT. INSIGNIFICANT" },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_04.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="MACRO CONTEXT · KC FED Q1 2019 BALANCED REGRESSION"
          badgeText="~40% FROM LOAN CAPS"
          badgeSub="Borrowing limits explain ~40% of 1987–2010 tuition growth."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep39/diploma_scroll_cutout.png"
            label="SHARPEST PASS-THROUGH"
            sublabel="Expensive, private & for-profit!"
            position="top-right"
            stickerSize={188}
            startFrame={8}
            durationFrames={134}
            seed={3971}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_feedback_trap (1817..2439) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3972}>
              <SafeKicker label="THE SELF-REINFORCING FEEDBACK TRAP · HOW THE LOAN LOOP SPINS" tone="red" />
              <MarkerFlowDiagram
                title="THE *FEDERAL CREDIT* *FEEDBACK TRAP* IN FOUR STEPS"
                subtitle="When supply-constrained colleges absorb fresh credit into sticker prices, each cap hike sets up the next"
                layout="loop"
                surface="ink"
                x={88}
                y={170}
                width={1744}
                height={570}
                startFrame={-12}
                seed={3972}
                nodes={[
                  { id: "climb", label: "01 · TUITION CLIMBS", sub: "Sticker stretches budgets" },
                  { id: "expand", label: "02 · CAP HIKES", sub: "Lawmakers raise loan limits" },
                  { id: "capture", label: "03 · ~60¢ CAPTURE", sub: "Fixed seats absorb credit", isRed: true },
                  { id: "ceiling", label: "04 · HIGHER CEILING", sub: "Triggers next cap expansion" },
                ]}
                edges={[
                  { from: "climb", to: "expand", label: "Keep Enrollment Affordable" },
                  { from: "expand", to: "capture", label: "Fresh Guaranteed Credit", isRed: true },
                  { from: "capture", to: "ceiling", label: "Zero Grant Offset", isRed: true },
                  { from: "ceiling", to: "climb", label: "New Higher Sticker Floor" },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/vault_clamp_cutout.png"
                items={[
                  { label: "STEP 02 → 03", value: "~60¢ SUB / ~20¢ UNSUB", accent: true },
                  { label: "SUPPLY CONSTRAINT", value: "FIXED CAMPUS SEATS" },
                  { label: "RESULTING DEBT", value: "> $1.7T ACROSS 42.8M", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3973}>
            <SafeKicker label="THE LOAN LOOP LEDGER · CREDIT EXPLAINS HOW FAMILIES PAID MORE" tone="ink" />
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
              <HeroMetricCard tag="SUB PASS-THROUGH" sub="Per $1 loan cap (RFS)!" accent="light" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={10}>
                  ~60¢
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="GRANT OFFSET" sub="Institutions kept hikes!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  $0
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="FEDERAL DEBT" sub="42.8M recipients (Sep 26)!" accent="light" width={510} startFrame={-12}>
                &gt; $1.7T
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep39/graduation_cap_cutout.png"
              tag="BOTH PUBLIC & PRIVATE LIFTED TOGETHER"
              caption="Federal loan limits plugged directly into every Title IV campus — explaining why private tuition tripled alongside public."
              left={88}
              bottom={246}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="STILL ONE HALF OF THE PUZZLE MISSING"
              caption="Credit shows how students could borrow more — but not why universities spend so much per student once cash arrives."
              right={88}
              bottom={246}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/desk_calculator_cutout.png"
              items={[
                { label: "CREDIT EXPLAINS", value: "HOW FAMILIES PAID 3×" },
                { label: "NEXT QUESTION", value: "WHERE DOES CAMPUS CASH GO?", accent: true },
                { label: "CHAPTER 05 NEXT", value: "INSIDE CAMPUS PAYROLLS", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3974}>
            <SafeKicker label="THE SPENDING MYSTERY · WHAT HAPPENS AFTER THE TUITION CASH ARRIVES?" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 120px 1fr",
                gap: 20,
                alignItems: "stretch",
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_COLORS.ink}`,
                  padding: "26px 32px",
                  boxShadow: "10px 10px 0px rgba(17,17,17,0.12)",
                  minHeight: 368,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                    WHAT FEDERAL CREDIT EXPLAINS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 70, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>
                    ABILITY TO PAY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 12 }}>
                    Guaranteed loans broke the paycheck wall and let campuses capture ~60¢ of every extra subsidized dollar.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.ink }}>
                  SOLVES THE REVENUE SIDE
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div
                  style={{
                    backgroundColor: NBE_COLORS.red,
                    color: "#FFFFFF",
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 52,
                    fontWeight: 800,
                    padding: "12px 20px",
                    border: `3.5px solid ${NBE_COLORS.ink}`,
                  }}
                >
                  →
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3.5px solid ${NBE_COLORS.red}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "26px 32px",
                  color: "#FAFAF7",
                  boxShadow: "10px 10px 0px rgba(215,38,30,0.16)",
                  minHeight: 368,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    WHAT CREDIT DOESN&apos;T EXPLAIN
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 70, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                    CAMPUS SPENDING
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.9)", lineHeight: 1.32, marginTop: 12 }}>
                    Nonprofit universities don&apos;t pay stock dividends — so where does every extra tuition dollar actually get spent?
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(250,250,247,0.24)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  ANSWER HIDES INSIDE CAMPUS PAYROLLS
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep39/desk_calculator_cutout.png"
              tag="70–80% OF UNIVERSITY BUDGETS ARE LABOR"
              caption="Higher education cannot stamp out degrees on an automated assembly line — skilled human labor absorbs nearly 80%."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="NON-INSTRUCTIONAL STAFF SURGED 2.5–5% / YR"
              caption="While full-time faculty pay grew < 1% / yr in real terms, professional campus staff swelled to 20–25% of jobs."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/diploma_scroll_cutout.png"
              items={[
                { label: "REVENUE ENGINE", value: "STATE CUTS + LOAN LOOP" },
                { label: "COST ENGINE", value: "BAUMOL + STAFFING WAVE", accent: true },
                { label: "LABOR SHARE", value: "70–80% OF BUDGETS", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3975}>
            <SafeKicker label="PREVIEWING CHAPTER 05 · INSIDE UNIVERSITY OPERATING PAYROLLS" tone="red" />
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
              <HeroMetricCard tag="LABOR SHARE" sub="Nearly 80% of budgets!" accent="red" width={510} startFrame={-12}>
                70–80%
              </HeroMetricCard>
              <HeroMetricCard tag="STAFF / ADMIN RATIO" sub="Fell ~40% (1990–2012)!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={10}>
                  -40%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="FT FACULTY PAY" sub="Real growth 2002–10!" accent="light" width={510} startFrame={-12}>
                &lt; 1%/YR
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep39/diploma_scroll_cutout.png"
              tag="BAUMOL'S COST DISEASE (ARCHIBALD & FELDMAN)"
              caption="Across 69 BEA categories, higher education tracked doctors, dentists, and legal fees instead of factory goods."
              left={88}
              bottom={246}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/brass_gauge_cutout.png"
              tag="DELTA COST PROJECT / IPEDS PAYROLL AUDIT"
              caption="Executives stayed at 4–6% of public jobs while IT, advising, HR & compliance professionals grew 2.5–5% / yr."
              right={88}
              bottom={246}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              items={[
                { label: "BEA VALUE ADDED", value: "~80% LABOR SHARE" },
                { label: "PRO NON-INSTR. STAFF", value: "20–25% OF CAMPUS JOBS", accent: true },
                { label: "NEXT CHAPTER", value: "COST DISEASE & PAYROLLS →", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3976}>
              <SafeKicker label="CHAPTER 05 NEXT · THAT ANSWER HIDES INSIDE CAMPUS PAYROLLS" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 204,
                  backgroundColor: NBE_COLORS.ink,
                  border: `3.5px solid ${NBE_COLORS.red}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "36px 44px",
                  boxShadow: "12px 12px 0px rgba(17,17,17,0.16)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 36,
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.8 }}>
                    UP NEXT · CHAPTER 05 · ARCHIBALD-FELDMAN &amp; IPEDS AUDIT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    COST DISEASE &amp; CAMPUS PAYROLLS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, fontWeight: 600, color: "rgba(250,250,247,0.9)", lineHeight: 1.32, marginTop: 16 }}>
                    Why a college seminar can&apos;t automate like a car factory — and how a wave of non-instructional professionals outgrew full-time faculty.
                  </div>
                </div>
                <Img
                  src={staticFile("media/ep39/graduation_cap_cutout.png")}
                  style={{ width: 250, height: 210, objectFit: "contain", flexShrink: 0 }}
                />
              </div>
              <CutoutSpecimenStrip
                src="media/ep39/desk_calculator_cutout.png"
                tag="THE SEMINAR PRODUCTIVITY TRAP"
                caption="Professors teach roughly the same class size as in 1980 while skilled economy-wide pay keeps climbing."
                left={88}
                bottom={236}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep39/diploma_scroll_cutout.png"
                tag="STAFF PER ADMINISTRATOR FELL ~40%"
                caption="IPEDS records reveal where campus headcount actually surged between 1990 and 2012."
                right={88}
                bottom={236}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "CH04 VERDICT", value: "~60¢ SUB / ~40% MACRO" },
                  { label: "CAMPUS LABOR", value: "70–80% OF OPERATING COST", accent: true },
                  { label: "CHAPTER 05 NEXT", value: "OPEN CAMPUS PAYROLLS →", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
