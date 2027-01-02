import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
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
import { EditorialBarChart, MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  type BeatSpec,
  type SubBeatSpec,
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp42Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH02 = getEp42Chapter("ch02"); // 2252f (75.1s)
const B1 = getBeat(CH02, "b01_capitol_mandate"); // 0..464 (464f)
const B2 = getBeat(CH02, "b02_bill_vs_coin_life"); // 464..800 (336f)
const B3 = getBeat(CH02, "b03_seigniorage_pitch"); // 800..1349 (549f)
const B4 = getBeat(CH02, "b04_fatal_compromise"); // 1349..1781 (432f)
const B5 = getBeat(CH02, "b05_open_loop_desperation"); // 1781..2252 (471f)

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

const S1 = sliceWithLead(B1, 135); // [135, 110, 110, 109] = 464f
const S2 = sliceWithLead(B2, 135); // [135, 101, 100] = 336f
const S3 = sliceWithLead(B3, 135); // [135, 104, 104, 103, 103] = 549f
const S4 = sliceWithLead(B4, 135); // [135, 99, 99, 99] = 432f
const S5 = sliceWithLead(B5, 135); // [135, 112, 112, 112] = 471f

/**
 * Disjoint single-mount fullbleed daylight B-roll clips for Ep42Ch02 (5 clips x 135f = 675f, 29.97% of 2252f):
 * S1[0](135f, 10) + S2[0](135f, 09) + S3[0](135f, 07) + S4[0](135f, 06) + S5[0](135f, 08) = 675f.
 */
export const brollDurationFrames = 675;

export const Ep42Ch02: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 6, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + S5[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + S5[3].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + S5[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B5.startFrame - 12, endFrame: B5.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_capitol_mandate (0..464) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_10_us_capitol.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="CAPITOL HILL · PRESIDENTIAL $1 COIN ACT OF 2005 (P.L. 109-145)"
          badgeText="P.L. 109-145"
          badgeSub="The loophole started inside Congress with a reasonable durability spreadsheet."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gavel_cutout.png"
            label="SIGNED DEC 2005"
            sublabel="4 rotating portraits / year!"
            position="top-right"
            stickerSize={192}
            startFrame={6}
            durationFrames={120}
            seed={4220}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4221}>
              <SafeKicker label="STATUTE VS. FISCAL AUDIT · P.L. 109-145 (DEC 2005) × GAO-11-281 (MAR 2011)" tone="red" />
              <div style={{ position: "absolute", left: 148, top: 186 }}>
                <DoctrineAuditDossier
                  dossierTag="STATUTE VS. AUDIT · P.L. 109-145 (DEC 2005) × GAO-11-281 (MAR 2011)"
                  treatiseRef="PUBLIC LAW 109-145 · DEC 22, 2005"
                  treatiseBadge="2005 ACT"
                  treatiseTitle="PRESIDENTIAL $1 COIN ACT"
                  quoteLead="Congress ordered the U.S. Mint to strike four rotating Presidential $1 coins per year starting in 2007 — pitched on "
                  quoteEmphasis="pure long-run durability math"
                  quoteTail=" across American cash registers."
                  treatiseNote="119 Stat. 2664 mandated federal, USPS & transit acceptance by Jan 2008 — but refused to retire the $1 bill."
                  bridgeLabel="GAO AUDIT"
                  filingRef="U.S. GAO-11-281 · MAR 2011"
                  filingBadge="GAO"
                  filingTitle="30-YEAR SAVINGS MODEL"
                  filingRows={[
                    { label: "$1 Paper Note Print Cost", value: "2.7¢", tone: "ink" },
                    { label: "$1 Paper Note Median Life", value: "3.3 yrs", tone: "muted" },
                    { label: "$1 Brass Coin Variable Cost", value: "~15¢", tone: "ink" },
                    { label: "30-Yr Savings (IF Note Ends)", value: "~$5.5B", tone: "red", highlight: true },
                  ]}
                  bottomMetricLabel="ANNUALIZED SAVINGS"
                  bottomMetricValue="~$184M/YR"
                  verdictLabel="BILL NOT RETIRED"
                  verdictTone="red"
                  footerCaption="The $5.5B pitch worked ONLY if the paper dollar note disappeared — Congress kept both."
                  startFrame={-8}
                  stampFrame={24}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4222}>
            <SafeKicker label="THE SPREADSHEET PITCH · NOT NOSTALGIA, PURE DURABILITY MATH" tone="red" />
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
              <HeroMetricCard tag="01 · STATUTE SIGNED" sub="119 Stat. 2664 · Dec 22, 2005" accent="light" width={510} startFrame={-12}>
                P.L. 109-145
              </HeroMetricCard>
              <HeroMetricCard tag="02 · COIN CADENCE" sub="Rotating portraits from 2007" accent="red" width={510} startFrame={-12}>
                4 / YEAR
              </HeroMetricCard>
              <HeroMetricCard tag="03 · THE PITCH" sub="Replace fast-wearing paper" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  DURABILITY
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/gavel_cutout.png"
              tag="CONGRESSIONAL MANDATE"
              caption="Lawmakers legally required four fresh Presidential $1 coin designs every calendar year."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep42/dollar_coin_cutout.png"
              tag="MANGANESE-BRASS DESIGN"
              caption="Built to outlast cotton-linen bills across vending machines, tolls, and retail registers."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/mint_scale_cutout.png"
              items={[
                { label: "LAW ENACTED", value: "DEC 22, 2005" },
                { label: "ROLLOUT START", value: "2007 (4 PRESIDENTS/YR)", accent: true },
                { label: "CORE RATIONALE", value: "PRINTING SAVINGS MATH" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4223}>
            <SafeKicker label="PRIMARY STATUTE EXHIBIT · 119 STAT. 2664 (PRESIDENTIAL $1 COIN ACT)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="PUBLIC LAW 109-145 · PRESIDENTIAL $1 COIN ACT OF 2005"
              filingMeta="109TH CONGRESS · ENACTED DECEMBER 22, 2005 · 31 U.S.C. § 5112"
              excerptLines={[
                {
                  text: "Mandates the Secretary of the Treasury to mint and issue rotating Presidential $1 coins honoring past presidents at four designs per year beginning in 2007.",
                  highlightPhrase: "four designs per year beginning in 2007",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "Required federal agencies, the Postal Service, and federally funded transit systems to accept and dispense $1 coins by January 2008 — while leaving the $1 note untouched.",
                  highlightPhrase: "leaving the $1 note untouched",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
              ]}
              marginNote="Mandatory supply, optional use!"
              x={116}
              y={184}
              width={1688}
              rotationDeg={-0.5}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gavel_cutout.png"
              items={[
                { label: "STATUTORY SUPPLY", value: "MANDATORY 4 DESIGNS/YR" },
                { label: "PAPER $1 BILL", value: "STILL IN CIRCULATION", accent: true },
                { label: "NEXT AUDIT", value: "3.3 YRS VS 30+ YRS" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_bill_vs_coin_life (464..800) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep42/broll/broll_09_daylight_sky.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="DURABILITY MATH · COTTON PAPER VS. MANGANESE-BRASS"
            badgeText="3.3 VS 30+ YRS"
            badgeSub="Paper dollar bills shred in ~3.3 years; a 15¢ brass coin circulates thirty years or more."
            brightness={1.06}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4224}>
              <SafeKicker label="CIRCULATION LIFESPAN · GAO-11-281 BASELINE COMPARISON (MARCH 2011)" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 174 }}>
                <EditorialBarChart
                  title="BRASS *$1 COINS* OUTLASTED *$1 PAPER NOTES* NEARLY TEN TO ONE"
                  subtitle="U.S. GAO Report GAO-11-281 (Mar 2011): $1 note ~2.7¢ print vs. $1 coin ~15¢ variable stamping cost"
                  rows={[
                    {
                      label: "$1 Paper Note (Cotton-Linen Bill)",
                      value: 3.3,
                      displayValue: "3.3 yrs",
                      note: "Costs ~2.7¢ to print (+0.3¢ Fed processing), wears out in ~40 months",
                    },
                    {
                      label: "$1 Brass Coin (Manganese-Brass)",
                      value: 30,
                      displayValue: "30+ yrs",
                      isRed: true,
                      note: "Costs ~15¢ variable to stamp, modeled to circulate 30 to 34 years",
                    },
                  ]}
                  maxValue={34}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={535}
                  startFrame={-12}
                  rowStaggerFrames={5}
                  barDurationFrames={14}
                  seed={4224}
                />
              </div>

              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 552,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 28,
                }}
              >
                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderLeft: `10px solid ${NBE_COLORS.ink}`,
                    padding: "24px 30px",
                    minHeight: 238,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "8px 8px 0px rgba(17,17,17,0.10)",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                      REPLACEMENT CHURN · COTTON-LINEN PAPER
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 8 }}>
                      ~9× REPRINTS EVERY 30 YRS
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 10 }}>
                      At a 3.3-year median life, Treasury had to print, ship, and shred cotton $1 bills nearly nine times over one coin&apos;s span.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.ink }}>
                    2.7¢ PRINT + 0.3¢ FED PROCESSING PER NOTE
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.ink,
                    border: `3px solid ${NBE_COLORS.red}`,
                    borderLeft: `10px solid ${NBE_COLORS.red}`,
                    padding: "24px 30px",
                    minHeight: 238,
                    color: "#FAFAF7",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "8px 8px 0px rgba(215,38,30,0.16)",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                      2011 GAO-11-281 SEIGNIORAGE PROJECTION
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98, marginTop: 8 }}>
                      ~$5.5B 30-YR SAVINGS*
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.32, marginTop: 10 }}>
                      Brass coins cost ~15¢ upfront yet circulate 30+ years — projected to save ~$184M/yr *only if Treasury retired the $1 bill*.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    CONDITIONAL ON RETIRING THE $1 PAPER NOTE
                  </div>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/ep42/dollar_coin_cutout.png"
                items={[
                  { label: "$1 PAPER NOTE", value: "2.7¢ · 3.3 YRS LIFE" },
                  { label: "$1 BRASS COIN", value: "~15¢ · 30+ YRS LIFE", accent: true },
                  { label: "2011 DURABILITY EDGE", value: "~10× LONGER LIFE" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4225}>
            <SafeKicker label="UNIT STAMP COST VS. REPLACEMENT CYCLE · WHY THE SPREADSHEET LOOKED GREAT" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="$1 PAPER NOTE · COTTON-LINEN"
              leftValue={3.3}
              leftSuffix=" YRS"
              leftDecimals={1}
              leftSub="~2.7¢ to print — shredded & replaced ~9× every thirty years"
              unitCount={30}
              unitShape="ticket"
              rightEyebrow="$1 BRASS COIN · MANGANESE-BRASS"
              rightStat="30+ YRS"
              rightSub="~15¢ variable stamp cost — stamped once for three decades"
              rightCutoutSrc="media/ep42/dollar_coin_cutout.png"
              startFrame={-10}
              slamFrame={16}
              x={88}
              y={178}
              width={1744}
              height={620}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/mint_scale_cutout.png"
              items={[
                { label: "PAPER REPLACEMENT", value: "EVERY ~40 MONTHS" },
                { label: "COIN REPLACEMENT", value: "30+ YEAR HORIZON", accent: true },
                { label: "SOURCE", value: "GAO-11-281 (MAR 2011)" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_seigniorage_pitch (800..1349) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_07_plane_wing_clouds.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="THE FISCAL PITCH · LONG-RUN PRINTING SAVINGS ACROSS AMERICA"
          badgeText="~$5.5B SAVINGS"
          badgeSub="A 2011 GAO audit projected $5.5 billion in 30-year savings — if the paper bill disappeared."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4226}>
              <SafeKicker label="PRIMARY AUDIT EXHIBIT · U.S. GAO REPORT GAO-11-281 (MARCH 2011)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="U.S. GOVERNMENT ACCOUNTABILITY OFFICE · GAO-11-281"
                filingMeta="REPORT TO CONGRESS · MARCH 2011 · U.S. COINS: REPLACING THE $1 NOTE"
                excerptLines={[
                  {
                    text: "Replacing the $1 note with the $1 coin would provide a net benefit to the government of approximately $5.5 billion over 30 years — averaging roughly $184 million per year.",
                    highlightPhrase: "approximately $5.5 billion over 30 years",
                    highlightColor: "red",
                    highlightFrame: 4,
                  },
                  {
                    text: "GAO stressed that these 30-year fiscal savings materialize ONLY IF Treasury eliminates the $1 paper note altogether (at a 1.5-to-1 coin-to-note replacement ratio).",
                    highlightPhrase: "ONLY IF Treasury eliminates the $1 paper note altogether",
                    highlightColor: "red",
                    highlightFrame: 12,
                  },
                ]}
                marginNote="Crucial IF clause!"
                x={116}
                y={184}
                width={1688}
                rotationDeg={-0.6}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/mint_scale_cutout.png"
                items={[
                  { label: "30-YR PROJECTED GAIN", value: "~$5.5 BILLION", accent: true },
                  { label: "ANNUALIZED RATE", value: "~$184 MILLION / YR" },
                  { label: "MANDATORY CONDITION", value: "END THE $1 PAPER NOTE" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4227}>
            <SafeKicker label="CUMULATIVE SEIGNIORAGE MATH · WHY LAWMAKERS SOLD IT AS A WIN" tone="red" />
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
                label="GAO-11-281 · 30-YR NET BENEFIT"
                fromValue="$184M/Y"
                toValue="~$5.5B"
                flipFrame={6}
                flipDuration={10}
                tone="red"
                width={520}
                fontSize={86}
              />
              <div
                style={{
                  flex: 1,
                  backgroundColor: "#181B22",
                  border: "3px solid rgba(250,250,247,0.28)",
                  borderLeft: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  color: "#FAFAF7",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  THE FULL-SWITCH ASSUMPTION
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
                  METAL WINS ON PAPER — IF BILLS RETIRE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32 }}>
                  Higher upfront minting cost pays back over decades ONLY when the government stops printing billions of fresh cotton dollar notes every year.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/mint_scale_cutout.png"
              tag="1.5 : 1 REPLACEMENT RATIO"
              caption="GAO-11-281 modeled 1.5 coins per retired paper note, still clearing ~$184M/yr in net savings."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="THE UNSTATED POLITICAL COST"
              caption="Eliminating the iconic green $1 bill meant fighting paper suppliers, cashiers, and voter habit."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep42/dollar_coin_cutout.png"
              items={[
                { label: "30-YR GAO FORECAST (2011)", value: "~$5.5B SAVINGS", accent: true },
                { label: "REQUIRED TRIGGER", value: "ELIMINATE $1 NOTE" },
                { label: "WHAT CONGRESS DID", value: "KEPT $1 NOTE ALIVE" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4228}>
            <SafeKicker label="THE 30-YEAR HORIZON · HOW $184M/YR COMPOUNDED TO $5.5B ON PAPER" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <EditorialBarChart
                title="GAO-11-281 PROJECTED *SAVINGS* REQUIRED *KILLING THE PAPER BILL*"
                subtitle="Cumulative net fiscal benefit modeled over 30 years at ~$184M/yr average (Mar 2011 baseline)"
                rows={[
                  {
                    label: "Year 1 Avg Annual Savings",
                    value: 0.184,
                    displayValue: "~$184M",
                    note: "Annualized printing & processing savings across U.S. cash registers",
                  },
                  {
                    label: "10-Year Projected Savings",
                    value: 1.84,
                    displayValue: "~$1.84B",
                    note: "Assumes full transition away from cotton $1 notes",
                  },
                  {
                    label: "30-Year Cumulative Savings",
                    value: 5.5,
                    displayValue: "~$5.5B",
                    isRed: true,
                    note: "Headline fiscal win pitched on Capitol Hill — conditioned on $1 bill retirement",
                  },
                ]}
                maxValue={6.2}
                surface="cream"
                framed={false}
                width={1744}
                height={535}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={4228}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gavel_cutout.png"
              items={[
                { label: "ANNUALIZED SAVINGS", value: "~$184M / YR" },
                { label: "30-YR CUMULATIVE", value: "~$5.5B (IF NOTE ENDS)", accent: true },
                { label: "ACTUAL SAVINGS WITH BILL", value: "$0 (COST SURGE)" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4229}>
            <SafeKicker label="THE MISSING CLAUSE · HALF A POLICY IS WORSE THAN NO POLICY" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 200,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard tag="01 · WHAT THEY PASSED" sub="4 new brass coins every year" accent="light" width={510} startFrame={-12}>
                MINT MORE
              </HeroMetricCard>
              <HeroMetricCard tag="02 · WHAT THEY SKIPPED" sub="The clause GAO required" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  KEEP BILL
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="03 · THE CONSEQUENCE" sub="Two competing $1 formats" accent="light" width={510} startFrame={-12}>
                NO SWITCH
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="WALLETS STAYED FULL OF PAPER"
              caption="Leaving crisp green $1 notes in every register guaranteed shoppers had zero reason to switch to heavy brass."
              left={88}
              bottom={242}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep42/dollar_coin_cutout.png"
              items={[
                { label: "GAO CONDITION", value: "RETIRE $1 PAPER NOTE" },
                { label: "CONGRESS ACTION", value: "REFUSED TO RETIRE IT", accent: true },
                { label: "PUBLIC RESPONSE", value: "IGNORED THE COIN" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_fatal_compromise (1349..1781) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep42/broll/broll_06_freight_truck.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="THE FATAL COMPROMISE · CRISP GREEN NOTES STAYED IN EVERY WALLET"
            badgeText="NOBODY USED THEM"
            badgeSub="Vending machines wouldn't retool, cashiers lacked a drawer slot, shoppers hated heavy change."
            brightness={1.06}
          >
            <BrollRedMarkerSpotNBE
              kind="circle"
              x={1140}
              y={176}
              width={650}
              height={224}
              label="CONGRESS KEPT THE $1 PAPER BILL"
              color={NBE_COLORS.red}
              startFrame={8}
              durationFrames={120}
              seed={4230}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4231}>
            <SafeKicker label="THREE-SIDED REJECTION · WHY THE $1 COIN STALLED AT CHECKOUT" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep42/dollar_coin_cutout.png"
              x={740}
              y={202}
              cutoutWidth={430}
              rotationDeg={-3}
              startFrame={-10}
              noteColor="#FAFAF7"
              arrowColor={NBE_SURFACES.ink.accentText}
              callouts={[
                {
                  fromX: 556,
                  fromY: 344,
                  toX: 750,
                  toY: 376,
                  label: "VENDING MACHINES WOULDN'T RETOOL",
                  noteX: 92,
                  noteY: 222,
                  curveOffset: -24,
                  startFrame: -16,
                },
                {
                  fromX: 1272,
                  fromY: 312,
                  toX: 1138,
                  toY: 360,
                  label: "REGISTERS HAD NO EXTRA SLOT",
                  noteX: 1292,
                  noteY: 218,
                  curveOffset: 24,
                  startFrame: -12,
                },
                {
                  fromX: 1254,
                  fromY: 520,
                  toX: 1132,
                  toY: 486,
                  label: "SHOPPERS HATED HEAVY CHANGE",
                  noteX: 1292,
                  noteY: 484,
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
                bottom: 236,
                backgroundColor: "#181B22",
                border: "2px solid rgba(250,250,247,0.26)",
                borderLeft: `9px solid ${NBE_SURFACES.ink.accentText}`,
                padding: "16px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 27, fontStyle: "italic", fontWeight: 700, color: "#FAFAF7" }}>
                As long as wallets stayed stocked with paper dollar notes, nobody spent heavy brass coins.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                ZERO ADOPTION
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "VENDING OPERATORS", value: "NO RETOOL INCENTIVE" },
                { label: "RETAIL TILLS", value: "4 COIN SLOTS ONLY", accent: true },
                { label: "EVERYDAY WALLET", value: "CRISP $1 NOTES KEPT" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4232}>
            <SafeKicker label="THE RETAIL FRICTION TRIANGLE · EVERY LAYER REJECTED COINS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 198,
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 28,
              }}
            >
              <div style={{ backgroundColor: "#FFFFFF", border: `3px solid ${NBE_COLORS.ink}`, borderTop: `9px solid ${NBE_COLORS.ink}`, padding: "26px 28px", minHeight: 370, display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "8px 8px 0px rgba(17,17,17,0.12)" }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted }}>01 · VENDING</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 8, lineHeight: 0.98 }}>SKIPPED UPGRADES</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 12, lineHeight: 1.32 }}>
                    Bill acceptors already worked nationwide — operators saw zero payback in retooling machines.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red }}>PAPER BILL STILL VALID</div>
              </div>

              <div style={{ backgroundColor: "#FFFFFF", border: `3px solid ${NBE_COLORS.ink}`, borderTop: `9px solid ${NBE_COLORS.red}`, padding: "26px 28px", minHeight: 370, display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "8px 8px 0px rgba(17,17,17,0.12)" }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted }}>02 · CASHIERS</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, color: NBE_COLORS.red, marginTop: 8, lineHeight: 0.98 }}>NO TILL SLOT</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 12, lineHeight: 1.32 }}>
                    Standard cash drawers hold pennies, nickels, dimes, and quarters — leaving $1 coins orphaned.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.ink }}>STRAIGHT BACK TO BANK</div>
              </div>

              <div style={{ backgroundColor: NBE_COLORS.ink, border: `3px solid ${NBE_COLORS.ink}`, borderTop: `9px solid ${NBE_COLORS.red}`, padding: "26px 28px", minHeight: 370, display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "8px 8px 0px rgba(17,17,17,0.18)" }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>03 · CONSUMERS</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, color: "#FFFFFF", marginTop: 8, lineHeight: 0.98 }}>HEAVY POCKETS</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", marginTop: 12, lineHeight: 1.32 }}>
                    At 8.1 grams each, five dollar coins weighed over 40 grams — shoppers preferred paper notes every time.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>8.100 G VS. 1.0 G BILL</div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep42/dollar_coin_cutout.png"
              items={[
                { label: "PAPER BILL WEIGHT", value: "~1.0 GRAM" },
                { label: "BRASS COIN WEIGHT", value: "8.100 GRAMS (8×)", accent: true },
                { label: "MARKET OUTCOME", value: "COINS SAT UNWANTED" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4233}>
            <SafeKicker label="THE ADOPTION COLLAPSE · WHY DEMAND FROZE BEFORE LAUNCH EVEN PEAKED" tone="red" />
            <MarkerFlowDiagram
              title="KEEPING THE *$1 PAPER BILL* KILLED *COIN DEMAND* ON ARRIVAL"
              subtitle="Without retiring paper notes, voluntary currency substitution stalls at every layer of retail commerce"
              layout="horizontal"
              surface="ink"
              x={88}
              y={176}
              width={1744}
              height={535}
              startFrame={-12}
              seed={4233}
              nodes={[
                { id: "congress", label: "01 · CONGRESS", sub: "Kept $1 Paper Bill" },
                { id: "wallets", label: "02 · SHOPPERS", sub: "Chose Crisp Notes" },
                { id: "retail", label: "03 · CASHIERS", sub: "Skipped Retooling" },
                { id: "banks", label: "04 · BANKS", sub: "Stopped Ordering", isRed: true },
              ]}
              edges={[
                { from: "congress", to: "wallets", label: "No Mandate" },
                { from: "wallets", to: "retail", label: "Weak Demand" },
                { from: "retail", to: "banks", label: "Zero Orders", isRed: true },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "COMMERCIAL BANKS", value: "CUT FED COIN ORDERS", accent: true },
                { label: "U.S. MINT LAW", value: "STILL HAD TO STRIKE 4/YR" },
                { label: "RESULTING TRAP", value: "SURPLUS COLLISION" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_open_loop_desperation (1781..2252) ==================== */}
      <Sequence from={B5.startFrame + S5[0].startFrame} durationInFrames={S5[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_08_aerial_flight.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="POLITICAL DEADLOCK · FORCED PRODUCTION MEETS ZERO BANK ORDERS"
          badgeText="DESPERATE WORKAROUND"
          badgeSub="Banks stopped ordering boxes, yet law forced the Mint to keep stamping — birthing a gold mine."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B5.startFrame + S5[1].startFrame} durationInFrames={S5[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4234}>
              <SafeKicker label="THE STATUTORY TRAP · TWO OPPOSING FORCES TRAPPED THE U.S. MINT" tone="red" />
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
                    backgroundColor: "#FFFFFF",
                    border: `3.5px solid ${NBE_COLORS.ink}`,
                    borderTop: `10px solid ${NBE_COLORS.ink}`,
                    padding: "28px 34px",
                    minHeight: 400,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "10px 10px 0px rgba(17,17,17,0.12)",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                      DEMAND SIDE · COMMERCIAL BANKS
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>
                      STOPPED ORDERING
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 14 }}>
                      Commercial banks saw weak retail demand at teller windows — so they cut off fresh coin orders from Federal Reserve vaults.
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 14 }}>
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>BANK PIPE CLOGGED</span>
                    <Img src={staticFile("media/nbe/marble_bank_cutout.png")} style={{ width: 82, height: 66, objectFit: "contain" }} />
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.ink,
                    border: `3.5px solid ${NBE_COLORS.red}`,
                    borderTop: `10px solid ${NBE_COLORS.red}`,
                    padding: "28px 34px",
                    color: "#FAFAF7",
                    minHeight: 400,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "10px 10px 0px rgba(215,38,30,0.18)",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                      SUPPLY SIDE · P.L. 109-145 MANDATE
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                      <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                        FORCED TO STRIKE
                      </RedPenWrap>
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.32, marginTop: 14 }}>
                      Federal statute forced the U.S. Mint to keep stamping four brand-new presidential portrait series right on schedule regardless of demand.
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 14 }}>
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>STATUTORY DEADLOCK</span>
                    <Img src={staticFile("media/nbe/gavel_cutout.png")} style={{ width: 82, height: 66, objectFit: "contain" }} />
                  </div>
                </div>
              </div>
              <CutoutSpecimenStrip
                src="media/ep42/dollar_coin_cutout.png"
                tag="THE DEADLOCK WORKAROUND · JUNE 11, 2008"
                caption="When commercial banks refused to order unwanted coins, the U.S. Mint bypassed banks by shipping boxes straight to credit-card buyers online."
                left={88}
                bottom={238}
                width={1744}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep42/coin_box_cutout.png"
                items={[
                  { label: "BANK DEMAND", value: "COLLAPSED" },
                  { label: "MINT SUPPLY LAW", value: "4 NEW DESIGNS/YR", accent: true },
                  { label: "MINT WORKAROUND", value: "DIRECT SHIP ONLINE" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B5.startFrame + S5[2].startFrame} durationInFrames={S5[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4235}>
            <SafeKicker label="THE DESPERATE PIVOT · BYPASSING COMMERCIAL BANKS COMPLETELY" tone="red" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              backgroundWord="DEADLOCK"
              x={88}
              y={136}
              width={1744}
              height={590}
              cutoutWidth={430}
              rotationDeg={-3}
              startFrame={-10}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 236,
                backgroundColor: "#181B22",
                border: "2px solid rgba(250,250,247,0.26)",
                borderLeft: `9px solid ${NBE_SURFACES.ink.accentText}`,
                padding: "16px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 27, fontStyle: "italic", fontWeight: 700, color: "#FAFAF7" }}>
                That political deadlock pushed Mint officials into a direct-to-doorstep workaround — handing rewards hunters a gold mine.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                JUNE 2008 PIVOT
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/card_cutout.png"
              items={[
                { label: "STEP 1", value: "PAPER BILL KEPT" },
                { label: "STEP 2", value: "BANKS STOPPED ORDERING" },
                { label: "STEP 3", value: "USMINT.GOV DIRECT SHIP", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[3].startFrame} durationInFrames={S5[3].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4236}>
              <SafeKicker label="THE CHAIN REACTION · PAPER BILL KEPT → ZERO DEMAND → MINT DEADLOCK" tone="ink" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 200,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "stretch",
                  gap: 36,
                }}
              >
                <HeroMetricCard tag="01 · CONGRESS" sub="Refused to retire $1 notes" accent="light" width={510} startFrame={-12}>
                  BILL KEPT
                </HeroMetricCard>
                <HeroMetricCard tag="02 · COMMERCE" sub="Banks halted Fed coin orders" accent="light" width={510} startFrame={-12}>
                  ZERO DEMAND
                </HeroMetricCard>
                <HeroMetricCard tag="03 · U.S. MINT" sub="Forced to bypass banks online" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    DEADLOCK
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep42/coin_box_cutout.png"
                tag="NEXT: THE FOUR-STEP MILEAGE MACHINE"
                caption="To move idle coins without banks, the Mint opened Direct Ship with $0 postage and credit cards — sparking $284M in orders."
                left={88}
                bottom={242}
                width={1744}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/card_cutout.png"
                items={[
                  { label: "CAUSE", value: "HALF-BUILT 2005 STATUTE" },
                  { label: "WORKAROUND", value: "DIRECT SHIP + CREDIT CARDS", accent: true },
                  { label: "UP NEXT", value: "CH03 · THE MILEAGE MACHINE" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
