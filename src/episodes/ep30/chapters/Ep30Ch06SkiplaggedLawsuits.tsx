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
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp30Chapter,
} from "./chapterHelpers";

const CH06 = getEp30Chapter("ch06");
const B1 = getBeat(CH06, "b01_contract_not_crime"); // 0..446 (446f)
const B2 = getBeat(CH06, "b02_united_zaman_dismissal"); // 446..1039 (593f)
const B3 = getBeat(CH06, "b03_lufthansa_berlin_loss"); // 1039..1495 (456f)
const B4 = getBeat(CH06, "b04_american_skiplagged_verdict"); // 1495..2178 (683f)

/** Beat 1 (446f): broll_13_courtroom_gavel (166f) + cream EvidenceHighlightCard + LowerLedgerAnchor (280f). */
const S1_A = 166;
const S1_B = Math.max(60, B1.durationFrames - S1_A); // 280f

/** Beat 2 (593f): broll_06_tarmac_hub_lineup (172f) + ink EvidenceHighlightCard (266f) + cream court recap cards (155f). */
const S2_A = 172;
const S2_B = 266;
const S2_C = Math.max(60, B2.durationFrames - S2_A - S2_B); // 155f

/** Beat 3 (456f): broll_03_terminal_walk (166f) + cream ForensicMapCanvas OSL -> FRA -> SEA (290f). */
const S3_A = 166;
const S3_B = Math.max(60, B3.durationFrames - S3_A); // 290f

/** Beat 4 (683f): broll_14_business_skyline (172f) + ink EditorialBarChart (276f) + cream CutoutStage gavel (235f). */
const S4_A = 172;
const S4_B = 276;
const S4_C = Math.max(60, B4.durationFrames - S4_A - S4_B); // 235f

/**
 * 4 unique allocated Ch06 daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch05 or Ch07:
 * S1_A(166, broll_13_courtroom_gavel) + S2_A(172, broll_06_tarmac_hub_lineup)
 * + S3_A(166, broll_03_terminal_walk) + S4_A(172, broll_14_business_skyline)
 * = 676f (31.0% of 2178f >= 30%).
 */
export const brollDurationFrames = 676;

export const Ep30Ch06SkiplaggedLawsuits: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + S2_B + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3_A + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + S4_B + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + S4_B + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 14, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_contract_not_crime (0..446) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_13_courtroom_gavel.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · PRIVATE CONTRACT FINE PRINT VS. FEDERAL LAW"
          playbackRate={0.88}
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="CONTRACT PENALTIES"
            unitLabel="PRIVATE RULES"
            bars={[
              { label: "Federal Criminal Penalty", value: 4, displayValue: "NONE ($0)" },
              { label: "Remaining Itinerary", value: 100, displayValue: "CANCELED", isRed: true },
              { label: "Miles & Account Status", value: 100, displayValue: "WIPED / BAN", isRed: true },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={6}
            durationFrames={150}
          />
          <ContrastPenTag
            text="Skipping a layover isn't a federal crime — it's private contract fine print!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={8}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3061}>
              <SafeKicker label="CONTRACT OF CARRIAGE · PRIVATE AIRLINE TERMS VS. FEDERAL LAW" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="AIRLINE CONTRACT OF CARRIAGE · HIDDEN-CITY PROHIBITION"
                filingMeta="PRIVATE TICKET AGREEMENT · ENFORCED BY CARRIER POLICY (NOT CRIMINAL LAW)"
                excerptLines={[
                  {
                    text: "Getting off a plane during a layover is NOT a crime under U.S. federal law — instead, airlines prohibit hidden-city ticketing inside their private Contract of Carriage.",
                    highlightPhrase: "NOT a crime under U.S. federal law",
                    highlightColor: "red",
                    highlightFrame: 0,
                  },
                  {
                    text: "Breaking that fine print lets carriers cancel remaining flight legs, wipe out frequent-flyer miles, or issue multi-year flying bans.",
                    highlightPhrase: "cancel remaining flight legs",
                    highlightColor: "red",
                    highlightFrame: 14,
                  },
                ]}
                marginNote="Private contract breach — NOT a federal crime!"
                x={140}
                y={192}
                width={1640}
                startFrame={-10}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/rubber_stamp_cutout.png"
                items={[
                  { label: "FEDERAL LAW STATUS", value: "NOT A CRIME" },
                  { label: "ENFORCEMENT TOOL", value: "CONTRACT OF CARRIAGE", accent: true },
                  { label: "CARRIER REMEDIES", value: "VOID LEGS · 3-YR BAN", accent: true },
                ]}
                bottom={72}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_united_zaman_dismissal (446..1039) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={S2_A}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_06_tarmac_hub_lineup.mp4"
          mode="fullbleed"
          kicker="NOVEMBER 2014 · AIRLINES TARGET THE SEARCH ENGINE"
          badgeText="$75,000 SUIT"
          badgeSub="United Airlines & Orbitz sued Skiplagged founder Aktarer Zaman in Chicago federal court."
          playbackRate={0.86}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gavel_cutout.png"
            label="N.D. ILL. 2014"
            sublabel="Dismissed May 2015!"
            position="top-right"
            stickerSize={184}
            startFrame={6}
            durationFrames={154}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A} durationInFrames={S2_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3062}>
              <SafeKicker label="UNITED AIRLINES & ORBITZ v. ZAMAN · N.D. ILL. (1:14-CV-09214)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="U.S. DISTRICT COURT, N.D. ILLINOIS · CASE NO. 1:14-CV-09214"
                filingMeta="FILED NOV 2014 · ORBITZ SETTLED FEB 2015 · DISMISSED MAY 1, 2015"
                excerptLines={[
                  {
                    text: "United Airlines and Orbitz sued Skiplagged founder Aktarer Zaman in Chicago claiming $75,000 in alleged lost revenue from hidden-city fare listings.",
                    highlightPhrase: "$75,000 in alleged lost revenue",
                    highlightColor: "red",
                    highlightFrame: 0,
                  },
                  {
                    text: "After Orbitz settled in February 2015, Judge John Robert Blakey dismissed United's suit for lack of personal jurisdiction because Zaman operated in New York, not Illinois.",
                    highlightPhrase: "lack of personal jurisdiction",
                    highlightColor: "red",
                    highlightFrame: 14,
                  },
                ]}
                marginNote="Dismissed on jurisdiction — Skiplagged stayed online!"
                x={140}
                y={192}
                width={1640}
                startFrame={-10}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/gavel_cutout.png"
                items={[
                  { label: "ALLEGED DAMAGES", value: "$75,000 CLAIMED" },
                  { label: "ORBITZ OUTCOME", value: "SETTLED FEB 2015" },
                  { label: "JUDGE BLAKEY ORDER", value: "DISMISSED MAY 2015", accent: true },
                ]}
                bottom={72}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A + S2_B} durationInFrames={S2_C}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3063}>
              <SafeKicker label="ROUND ONE IN COURT · WHY UNITED'S FIRST LAWSUIT FELL APART" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  top: 228,
                  width: 1744,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 40,
                }}
              >
                <HeroMetricCard tag="NOV 2014 FILING" sub="Claimed in Chicago federal court!" accent="light" width={510}>
                  $75K
                </HeroMetricCard>
                <HeroMetricCard tag="FEB 2015 CO-PLAINTIFF" sub="Orbitz reached an early deal!" accent="ink" width={510}>
                  SETTLED
                </HeroMetricCard>
                <HeroMetricCard tag="MAY 2015 RULING" sub="New York founder, wrong state!" accent="red" width={510}>
                  <RedPenWrap mode="circle" padY={12} startFrame={10} color="#FFFFFF">
                    DISMISSED
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/rubber_stamp_cutout.png"
                tag="N.D. ILL. 1:14-CV-09214 · HON. JOHN ROBERT BLAKEY"
                caption="After Orbitz settled in February 2015, Judge Blakey dismissed United's $75,000 Chicago lawsuit for lack of personal jurisdiction because Zaman operated in New York, not Illinois."
                left={88}
                bottom={84}
                width={1744}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_lufthansa_berlin_loss (1039..1495) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_03_terminal_walk.mp4"
          mode="fullbleed"
          kicker="2019 · EUROPEAN COURTS REJECT HIDDEN-CITY BACK-BILLING"
          badgeText="€2,112 TOSSED"
          badgeSub="A Berlin court threw out Lufthansa's fare recalculation over opaque pricing rules."
          playbackRate={0.88}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/rubber_stamp_cutout.png"
            label="APPEAL DROPPED"
            sublabel="Oct 2019 · Berlin court!"
            position="top-right"
            stickerSize={182}
            startFrame={6}
            durationFrames={150}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <ForensicMapCanvas
            surface="cream"
            center={[-48, 52]}
            scale={520}
            eyebrow="AMTSGERICHT BERLIN-MITTE (2019) · LUFTHANSA v. PASSENGER"
            title="OSLO → FRANKFURT → SEATTLE: €2,112 SUIT DISMISSED"
            pins={[
              {
                name: "OSLO (OSL)",
                lon: 10.75,
                lat: 59.91,
                tag: "€657 ROUND-TRIP",
                isRed: false,
                revealFrame: 0,
                labelSide: "right",
              },
              {
                name: "FRANKFURT (FRA)",
                lon: 8.68,
                lat: 50.11,
                tag: "EXITED · €2,769 BILLED",
                isRed: true,
                revealFrame: 6,
                labelSide: "bottom",
              },
              {
                name: "SEATTLE (SEA)",
                lon: -122.33,
                lat: 47.61,
                tag: "BUSINESS TURNAROUND",
                isRed: false,
                revealFrame: 12,
                labelSide: "bottom",
              },
            ]}
            arcs={[
              {
                from: [10.75, 59.91],
                to: [8.68, 50.11],
                label: "OSL → FRA · €657 RT",
                labelDx: 158,
                labelDy: 14,
                startFrame: 4,
                durationFrames: 20,
              },
              {
                from: [8.68, 50.11],
                to: [-122.33, 47.61],
                label: "FRA → SEA · €2,112 CLAIM TOSSED",
                labelDx: -16,
                labelDy: -26,
                startFrame: 12,
                durationFrames: 26,
              },
            ]}
          >
            <LowerLedgerAnchor
              cutoutSrc="media/ep30/cutouts/boarding_pass_cutout.png"
              items={[
                { label: "BOOKED OSL–SEA RT", value: "€657 PAID" },
                { label: "RECALCULATED FRA", value: "€2,769 DEMANDED", accent: true },
                { label: "BERLIN COURT (2019)", value: "€2,112 DISMISSED · DROPPED", accent: true },
              ]}
              bottom={56}
            />
          </ForensicMapCanvas>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 4: b04_american_skiplagged_verdict (1495..2178) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_14_business_skyline.mp4"
          mode="fullbleed"
          kicker="TEXAS FEDERAL COURT · AMERICAN AIRLINES v. SKIPLAGGED"
          playbackRate={0.86}
          brightness={1.1}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={1040}
            y={212}
            width={630}
            height={292}
            label="$9.4M COPYRIGHT VERDICT"
            startFrame={8}
            durationFrames={152}
            seed={3064}
          />
          <ContrastPenTag
            text="Contract claims fell — copyright over AA's website landed $9.4M!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={10}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3065}>
              <SafeKicker label="AA v. SKIPLAGGED (N.D. TEX. 4:23-CV-00860-P) · JURY VERDICT" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 192 }}>
                <EditorialBarChart
                  title="AA v. SKIPLAGGED: *$9.4M NET VERDICT*"
                  subtitle="N.D. Tex. 4:23-cv-00860-P (Oct 2024 Jury · May 2025 Order) — copyright liability won after contract & trademark claims fell"
                  rows={[
                    {
                      label: "Total Net Verdict",
                      value: 9.4,
                      displayValue: "$9.4M",
                      isRed: true,
                      note: "Upheld May 2025 + injunction",
                    },
                    {
                      label: "Copyright Damages",
                      value: 4.7,
                      displayValue: "$4.7M",
                      note: "$19.0M less $14.3M mitigation",
                    },
                    {
                      label: "Profit Disgorgement",
                      value: 4.7,
                      displayValue: "$4.7M",
                      note: "Forfeited Skiplagged profits",
                    },
                    {
                      label: "Trademark Award",
                      value: 0.25,
                      displayValue: "$0",
                      note: "Nominative fair use",
                    },
                  ]}
                  surface="ink"
                  framed={false}
                  width={1744}
                  height={600}
                  startFrame={-10}
                  rowStaggerFrames={6}
                  barDurationFrames={14}
                  seed={3065}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/gavel_cutout.png"
                items={[
                  { label: "JUL 2024 SUMMARY J.", value: "COPYRIGHT LIABILITY" },
                  { label: "MAY 2025 INJUNCTION", value: "$9.4M UPHELD", accent: true },
                  { label: "5TH CIR. APPEAL", value: "NO. 25-10703 PENDING", accent: true },
                ]}
                bottom={68}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A + S4_B} durationInFrames={S4_C}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3066}>
              <SafeKicker label="THE WEAPON THAT WORKED · WEBSITE COPYRIGHT, NOT CONTRACTS" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/nbe/gavel_cutout.png"
                cutoutWidth={430}
                rotationDeg={-4}
                x={745}
                y={224}
                startFrame={-10}
                callouts={[
                  {
                    fromX: 460,
                    fromY: 736,
                    toX: 740,
                    toY: 506,
                    label: "CONTRACT DISMISSED",
                    noteX: 112,
                    noteY: 716,
                    curveOffset: -26,
                    startFrame: 0,
                  },
                  {
                    fromX: 1408,
                    fromY: 736,
                    toX: 1170,
                    toY: 506,
                    label: "$9.4M COPYRIGHT",
                    noteX: 1420,
                    noteY: 716,
                    curveOffset: 26,
                    startFrame: 8,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/rubber_stamp_cutout.png"
                items={[
                  { label: "JUDGE MARK PITTMAN", value: "INJUNCTION MAY 2025", accent: true },
                  { label: "TRADEMARK CLAIM", value: "$0 (FAIR USE)" },
                  { label: "BOTH SIDES APPEAL", value: "5TH CIR. NO. 25-10703", accent: true },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
