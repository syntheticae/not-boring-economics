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
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp29Chapter, sliceSubShots } from "./chapterHelpers";

const CH02 = getEp29Chapter("ch02");
const B1 = getBeat(CH02, "b01_fresno_drop_chaos"); // 0..632 (632f)
const B2 = getBeat(CH02, "b02_coop_rebellion"); // 632..1108 (476f)
const B3 = getBeat(CH02, "b03_dee_hock_rails"); // 1108..1540 (432f)
const B4 = getBeat(CH02, "b04_wall_street_ipo"); // 1540..2075 (535f)

const S1 = sliceSubShots(B1, 136); // [127, 127, 126, 126, 126]
const S2 = sliceSubShots(B2, 136); // [119, 119, 119, 119]
const S3 = sliceSubShots(B3, 136); // [108, 108, 108, 108]
const S4 = sliceSubShots(B4, 136); // [134, 134, 134, 133]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch01 or Ch03:
 * S1[0](127, broll_06_coffee_cup_table) + S1[4](126, broll_07_highway_aerial)
 * + S2[3](119, broll_08_bridge_crossing) + S3[3](108, broll_09_suspension_bridge)
 * + S4[2](134, broll_10_hundred_bills_pile)
 * = 614f (29.6% of 2075f).
 */
export const brollDurationFrames = 614;

interface CoOpDossierCard {
  step: string;
  tag: string;
  title: string;
  metric: string;
  detail: string;
  isRed?: boolean;
}

const COOP_DOSSIERS: CoOpDossierCard[] = [
  {
    step: "MILESTONE 01",
    tag: "1970 CO-OP SPINOFF",
    title: "Dee Hock & NBI",
    metric: "SHARED CLEARING",
    detail: "Regional banker Dee Hock persuaded rival lenders to spin clearing rules into National BankAmericard Inc.",
  },
  {
    step: "MILESTONE 02",
    tag: "1976 GLOBAL RENAME",
    title: "Reborn As Visa",
    metric: "ONE GLOBAL WORD",
    detail: "Six years later, the member co-op adopted a crisp four-letter name pronounced identically in every country.",
  },
  {
    step: "MILESTONE 03",
    tag: "MARCH 19, 2008 IPO",
    title: "Wall Street Debut",
    metric: "$17.9B RECORD IPO",
    detail: "Investors bought a pure message-routing highway at $44/share — while banks kept 100% of cardholder debt.",
    isRed: true,
  },
];

export const Ep29Ch02FresnoChaosOrigin: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[3].startFrame + 10, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_fresno_drop_chaos (0..632) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_06_coffee_cup_table.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="CHAPTER 02 · HOW THE 1958 FRESNO DROP BUILT A BANK CO-OP"
          badgeText="SEPTEMBER 1958 · FRESNO"
          badgeSub="To understand why Visa lends nothing today, rewind to Bank of America's chaotic California experiment."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/card_cutout.png"
            label="FRESNO DROP · 1958"
            sublabel="65,000 live cards!"
            position="top-right"
            stickerSize={192}
            startFrame={8}
            durationFrames={110}
            seed={2920}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2921}>
            <SafeKicker label="THE FRESNO DROP · 65,000 LIVE UNSOLICITED BANKAMERICARDS" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/exec_card_cutout.png"
              x={710}
              y={204}
              cutoutWidth={470}
              rotationDeg={-3}
              callouts={[
                {
                  fromX: 430,
                  fromY: 718,
                  toX: 742,
                  toY: 472,
                  label: "65K LIVE CARDS",
                  noteX: 112,
                  noteY: 726,
                  curveOffset: -42,
                  startFrame: 4,
                },
                {
                  fromX: 1378,
                  fromY: 718,
                  toX: 1168,
                  toY: 472,
                  label: "UNSOLICITED!",
                  noteX: 1370,
                  noteY: 726,
                  curveOffset: 42,
                  startFrame: 12,
                },
              ]}
              startFrame={0}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "SEPTEMBER 1958", value: "FRESNO, CALIFORNIA" },
                { label: "BANK OF AMERICA", value: "65,000 LIVE CARDS", accent: true },
                { label: "1970 CONGRESS BAN", value: "UNSOLICITED MAIL OUTLAWED", accent: true },
              ]}
              bottom={68}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2922}>
            <SafeKicker label="HISTORICAL RECORD · CHAOS ERUPTED ACROSS FRESNO" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="FEDERAL RESERVE HISTORY · ELECTRONIC POINT-OF-SALE PAYMENTS"
              filingMeta="HISTORICAL ARCHIVE (1958–1976) · BANKAMERICARD LAUNCH EXPERIMENT"
              excerptLines={[
                {
                  text: "In September 1958, Bank of America mailed 65,000 live, unsolicited BankAmericard credit cards straight to Fresno households.",
                  highlightPhrase: "65,000 live, unsolicited BankAmericard",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Shoppers went on wild spending sprees, thieves raided unguarded mailboxes, and unpaid card balances exploded overnight.",
                  highlightPhrase: "unpaid card balances exploded overnight",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Lending directly meant eating massive early fraud!"
              x={140}
              y={192}
              width={1540}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gavel_cutout.png"
              items={[
                { label: "MAILBOX RAIDING", value: "HEAVY EARLY FRAUD", accent: true },
                { label: "DELINQUENCY SPIKE", value: "MILLIONS IN LOSSES", accent: true },
                { label: "KEY LESSON", value: "LENDING IS BRUTAL" },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2923}>
            <SafeKicker label="FRESNO AFTERMATH · UNPAID BALANCES EXPLODED OVERNIGHT" tone="ink" />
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
                label="BANK OF AMERICA'S 1958 FRESNO EXPERIMENT"
                fromValue="65,000 LIVE CARDS"
                toValue="MILLIONS BLED"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={850}
                fontSize={70}
              />
              <HeroMetricCard
                tag="THE 1958 REALITY"
                sub="Every bad swipe hit the bank's books!"
                accent="light"
                width={500}
              >
                <RedPenWrap mode="circle" padY={10} startFrame={14}>
                  CHAOS
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "SOLVING COLD START", value: "DROP 65K CARDS AT ONCE" },
                { label: "IMMEDIATE RESULT", value: "FRAUD & WILD SPREES", accent: true },
                { label: "SURVIVAL PIVOT", value: "TIGHTEN CONTROLS & LICENSE" },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_07_highway_aerial.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="STABILIZING THE EXPERIMENT · READY FOR NATIONAL SCALE"
          badgeText="BLED MILLIONS FIRST"
          badgeSub="Bank of America swallowed steep early credit losses before stabilizing the model — and opening the door to rivals."
          brightness={1.1}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={480}
            y={220}
            width={960}
            height={340}
            label="1958 PROOF: ONE BANK ALONE COULDN'T OWN AMERICA'S RAIL"
            startFrame={10}
            durationFrames={108}
            seed={2924}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_coop_rebellion (632..1108) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2925}>
              <SafeKicker label="THE RIVAL BANK DILEMMA · NOBODY WANTED TO FEED A COMPETITOR" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="1958–1965 · SINGLE-BANK CARD"
                leftValue={1}
                leftSuffix=" BANK"
                leftSub="Bank of America owned the brand — so rival bankers refused to promote its logo"
                unitCount={20}
                unitShape="card"
                rightEyebrow="1966 · NATIONWIDE LICENSING"
                rightStat="U.S. SCALE"
                rightSub="BofA licensed BankAmericard to partner banks nationwide — sparking instant friction!"
                rightCutoutSrc="media/nbe/marble_bank_cutout.png"
                startFrame={0}
                slamFrame={12}
                x={88}
                y={184}
                width={1744}
                height={630}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/card_cutout.png"
                items={[
                  { label: "RIVAL BANKS' NEED", value: "NATIONAL CARD NETWORK" },
                  { label: "BRAND FRICTION", value: "REFUSED TO FEED BOFA", accent: true },
                  { label: "1966 LAUNCH", value: "NATIONWIDE LICENSING", accent: true },
                ]}
                bottom={68}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <ForensicMapCanvas
          surface="ink"
          eyebrow="U.S. EXPANSION · 1958 FRESNO DROP TO 1966 NATIONWIDE LICENSING"
          title="BankAmericard Spreads Coast to Coast — Then Hits Clearing Chaos"
          center={[-96, 38]}
          scale={920}
          pins={[
            { name: "Fresno, CA", lon: -119.78, lat: 36.74, tag: "1958 DROP · 65K", isRed: true, revealFrame: 4, labelSide: "left" },
            { name: "San Francisco", lon: -122.42, lat: 37.77, tag: "BOFA HQ", isRed: false, revealFrame: 12, labelSide: "top" },
            { name: "Dallas, TX", lon: -96.8, lat: 32.78, tag: "1966 LICENSEES", isRed: false, revealFrame: 20, labelSide: "bottom" },
            { name: "Chicago, IL", lon: -87.63, lat: 41.88, tag: "MIDWEST BANKS", isRed: false, revealFrame: 28, labelSide: "top" },
            { name: "New York, NY", lon: -74.01, lat: 40.71, tag: "EAST COAST RAIL", isRed: true, revealFrame: 36, labelSide: "right" },
          ]}
          arcs={[
            { from: [-119.78, 36.74], to: [-96.8, 32.78], label: "1966 LICENSE", startFrame: 14, durationFrames: 26 },
            { from: [-119.78, 36.74], to: [-87.63, 41.88], label: "CROSS-STATE", startFrame: 22, durationFrames: 26 },
            { from: [-87.63, 41.88], to: [-74.01, 40.71], label: "NATIONAL RAIL", startFrame: 30, durationFrames: 26 },
          ]}
        >
          <LowerLedgerAnchor
            cutoutSrc="media/nbe/tollgate_booth_cutout.png"
            items={[
              { label: "1958 EPICENTER", value: "FRESNO, CALIFORNIA" },
              { label: "1966 PIVOT", value: "NATIONWIDE LICENSING", accent: true },
              { label: "RESULTING CRISIS", value: "CROSS-STATE CLEARING JAM", accent: true },
            ]}
            bottom={64}
            dark
          />
        </ForensicMapCanvas>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2927}>
            <SafeKicker label="1966–1969 BREAKDOWN · PAPER SLIPS CLOGGED PHONE LINES" tone="ink" />
            <ThermalReceipt
              header="1966 PAPER CLEARING LOG"
              subHeader="PRE-ELECTRONIC INTERCHANGE FRICTION"
              items={[
                { label: "Paper Auth Slips", price: "CLOGGED", sublabel: "Mailed between rival banks" },
                { label: "Voice Phone Lines", price: "JAMMED", sublabel: "Manual clerk approvals" },
                { label: "Interstate Fraud", price: "SPIKED", sublabel: "Slow cross-state alerts" },
                { label: "Default Disputes", price: "BITTER FEUD", sublabel: "Who absorbs bad debt?" },
              ]}
              footer="PAPER CLEARING COULD NOT SCALE ACROSS RIVAL BANKS"
              circleIndex={3}
              circleStartFrame={14}
              x={104}
              y={182}
              width={660}
              printStartFrame={-18}
              framesPerLine={4}
            />
            <div style={{ position: "absolute", left: 836, top: 204, width: 996 }}>
              <HeroMetricCard
                tag="1966–1969 BOTTLENECK"
                sub="Paper slips & phone calls collapsed!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color="#FFFFFF" startFrame={10}>
                  CLOGGED
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep29/thermal_receipt_cutout.png"
              tag="WHO ABSORBS CROSS-STATE DEFAULTS?"
              caption="Local banks fought bitterly over bad interstate charges while paper carbon slips piled up in clearing rooms."
              right={88}
              bottom={156}
              width={996}
            />
            <SourceBadge
              tag="FED HISTORY"
              text="Electronic Point-of-Sale Payments (1958–1976)"
              right={88}
              bottom={76}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_08_bridge_crossing.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="LICENSING FRICTION · WARRING LENDERS NEEDED NEUTRAL RULES"
          badgeText="WHO EATS BAD DEBT?"
          badgeSub="Local lenders fought bitterly over cross-state defaults — setting the stage for an independent bank co-op."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gavel_cutout.png"
            label="CROSS-STATE FEUD"
            sublabel="Neutral rail needed!"
            position="top-right"
            stickerSize={192}
            startFrame={8}
            durationFrames={102}
            seed={2928}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_dee_hock_rails (1108..1540) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2929}>
            <SafeKicker label="1970 TURNING POINT · REGIONAL BANKER DEE HOCK STEPS UP" tone="red" />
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
              <HeroMetricCard
                tag="THE ARCHITECT (1970)"
                sub="United warring licensee banks!"
                accent="light"
                width={510}
              >
                DEE HOCK
              </HeroMetricCard>
              <HeroMetricCard
                tag="INDEPENDENT CO-OP"
                sub="National BankAmericard Inc.!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  NBI · 1970
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="1976 GLOBAL REBRAND"
                sub="One crisp word in every country!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  VISA
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/office_stamp_cutout.png"
              tag="SEPARATING RAILS FROM LENDING"
              caption="Dee Hock convinced rival banks to compete fiercely on customers while sharing one neutral clearing house."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/tollgate_booth_cutout.png"
              tag="THE CO-OP BLUEPRINT"
              caption="Member banks owned their borrowers' balances — the cooperative strictly routed encrypted authorization packets."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <DeskCameraCanvas
            worldWidth={1920}
            worldHeight={1080}
            keyframes={[
              { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
              { frame: 54, fx: 960, fy: 536, zoom: 1.018 },
              { frame: 102, fx: 960, fy: 532, zoom: 1.028 },
            ]}
          >
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 76,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 20,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.red,
                  color: "#FFFFFF",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: 1.6,
                  padding: "8px 16px",
                  flexShrink: 0,
                }}
              >
                ● ARCHIVAL TIMELINE · HOW A BANK CO-OP BECAME A TOLL RAIL
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink }}>
                1970 NBI Co-Op → 1976 Visa Rename → 2008 $17.9B IPO
              </div>
            </div>

            {COOP_DOSSIERS.map((d, idx) => (
              <div
                key={d.step}
                style={{
                  position: "absolute",
                  left: 88 + idx * 594,
                  top: 176,
                  width: 556,
                  height: 620,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3.5px solid ${d.isRed ? NBE_COLORS.red : NBE_COLORS.ink}`,
                  borderTop: `12px solid ${d.isRed ? NBE_COLORS.red : NBE_COLORS.ink}`,
                  padding: "26px 28px",
                  boxSizing: "border-box",
                  boxShadow: "0 18px 36px rgba(17,17,17,0.14)",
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
                        letterSpacing: 1.5,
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
                      fontSize: 40,
                      fontWeight: 800,
                      color: NBE_COLORS.ink,
                      lineHeight: 1.06,
                      marginBottom: 16,
                    }}
                  >
                    {d.title}
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 50,
                      fontWeight: 700,
                      color: d.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
                      lineHeight: 1.0,
                      paddingBottom: 14,
                      marginBottom: 16,
                      borderBottom: "2px dashed rgba(17,17,17,0.22)",
                    }}
                  >
                    {d.metric}
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 22,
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
                    fontSize: 30,
                    fontWeight: 700,
                    color: NBE_COLORS.red,
                    marginTop: 14,
                  }}
                >
                  {idx === 0
                    ? "Shared clearing without lending risk!"
                    : idx === 1
                    ? "One crisp global name across 200+ countries!"
                    : "Investors bought the highway — $0 loans!"}
                </div>
              </div>
            ))}

            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 78,
                backgroundColor: NBE_COLORS.ink,
                borderTop: `6px solid ${NBE_COLORS.red}`,
                padding: "16px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 16px 32px rgba(17,17,17,0.22)",
              }}
            >
              <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 1.4, color: "#FAFAF7" }}>
                FED HISTORY ARCHIVE · 1958–1976 & MARCH 19, 2008 NYSE IPO
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 28, fontWeight: 700, color: NBE_SURFACES.ink.accentText }}>
                CO-OP DESIGN SPLIT CREDIT RISK FROM NETWORK ROUTING
              </span>
            </div>
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2930}>
            <SafeKicker label="THE INSTITUTIONAL EVOLUTION · FROM FRESNO CHAOS TO GLOBAL RAIL" tone="red" />
            <MarkerFlowDiagram
              title="HOW A *CHAOTIC MAIL DROP* BECAME VISA"
              subtitle="Four structural pivots that locked consumer credit risk inside banks while isolating Visa's toll rail"
              layout="horizontal"
              surface="cream"
              nodes={[
                { id: "h1", label: "1958 FRESNO", sub: "65K cards · chaos" },
                { id: "h2", label: "1966 LICENSE", sub: "Rival bank feuds" },
                { id: "h3", label: "1970 NBI CO-OP", sub: "Dee Hock rules" },
                { id: "h4", label: "1976 VISA", sub: "Global pure rail", isRed: true },
              ]}
              edges={[
                { from: "h1", to: "h2", label: "Expand" },
                { from: "h2", to: "h3", label: "Spin Off" },
                { from: "h3", to: "h4", label: "Rebrand", isRed: true },
              ]}
              x={88}
              y={178}
              width={1744}
              height={460}
              startFrame={-24}
              seed={2930}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/card_cutout.png"
              items={[
                { label: "1970 STRUCTURE", value: "MEMBER BANK CO-OP" },
                { label: "1976 IDENTITY", value: "BORDERLESS VISA NAME", accent: true },
                { label: "CORE SEPARATION", value: "BANKS LEND · VISA ROUTES", accent: true },
              ]}
              bottom={72}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_09_suspension_bridge.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="1976 GLOBAL REBRAND · ONE NAME ACROSS EVERY BORDER"
          badgeText="THEY CALLED IT VISA"
          badgeSub="A crisp global name that sounded the same in every language — without tying the rail to any single bank."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={600}
            y={220}
            width={720}
            height={320}
            label="1976: NEUTRAL GLOBAL HIGHWAY REBORN AS VISA"
            startFrame={10}
            durationFrames={90}
            seed={2931}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_wall_street_ipo (1540..2075) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2932}>
              <SafeKicker label="THE CO-OP PAYOFF TODAY · AUDITED FY2026 OPERATING WATERFALL" tone="red" />
              <MarkerWaterfallChart
                title="CO-OP DESIGN TODAY: *$64.2B* GROSS → *$28.1B* OP PROFIT"
                subtitle="Audited Visa FY2026 Form 10-K ($ Billions): Gross Revenue less bank incentives & lean ops (zero loan losses)"
                steps={[
                  { label: "Gross Rev", delta: 64.2, displayValue: "$64.2B", kind: "start" },
                  { label: "Incentives", delta: -18.3, displayValue: "-$18.3B", kind: "negative" },
                  { label: "Net Rev", delta: 45.9, displayValue: "$45.9B", kind: "total" },
                  { label: "OpEx + Lit", delta: -17.8, displayValue: "-$17.8B", kind: "negative" },
                  { label: "GAAP OpInc", delta: 28.1, displayValue: "$28.1B", kind: "total", isRed: true },
                ]}
                surface="cream"
                x={88}
                y={174}
                width={1744}
                height={620}
                startFrame={-8}
                seed={2932}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/tollgate_booth_cutout.png"
                items={[
                  { label: "MEMBER BANKS KEEP", value: "LENDING RISK & ACCOUNTS" },
                  { label: "VISA KEEPS", value: "MESSAGE RAIL + 61.2% MARGIN", accent: true },
                  { label: "CREDIT LOSS LINE", value: "$0 CONSUMER RESERVES", accent: true },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2933}>
            <SafeKicker label="MARCH 2008 IPO vs. TODAY · ONE YEAR OF PROFIT BEATS THE ENTIRE IPO" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 186 }}>
              <EditorialBarChart
                title="2008 RECORD *$17.9B* IPO vs. FY2026 ANNUAL ENGINE"
                subtitle="Historic March 19, 2008 U.S. IPO proceeds ($ Billions) compared against a single year of Visa FY2026 audited output"
                rows={[
                  {
                    label: "2008 Visa Base IPO Proceeds (Mar 19)",
                    value: 17.9,
                    displayValue: "$17.9B",
                    note: "Largest U.S. IPO then",
                  },
                  {
                    label: "FY2026 Free Cash Flow (Single Year)",
                    value: 22.1,
                    displayValue: "$22.1B",
                    note: "48.1% of net rev",
                  },
                  {
                    label: "FY2026 GAAP Operating Income (1 Yr)",
                    value: 28.1,
                    displayValue: "$28.1B",
                    isRed: true,
                    note: "1.57× 2008 IPO!",
                  },
                  {
                    label: "FY2026 Audited Net Revenue (1 Yr)",
                    value: 45.9,
                    displayValue: "$45.9B",
                    note: "FY26 Form 10-K",
                  },
                ]}
                surface="ink"
                framed={false}
                width={1744}
                height={530}
                startFrame={2}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={2933}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "MARCH 19, 2008 IPO", value: "$17.9B ($44/SHARE)" },
                { label: "FY2026 OPERATING PROFIT", value: "$28.1B IN ONE YEAR", accent: true },
                { label: "WHAT INVESTORS BOUGHT", value: "PURE TOLL HIGHWAY", accent: true },
              ]}
              bottom={68}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_10_hundred_bills_pile.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="MARCH 19, 2008 · DAYS AFTER BEAR STEARNS COLLAPSED"
          badgeText="$17.9B RECORD U.S. IPO"
          badgeSub="In the middle of the 2008 banking panic, Wall Street lined up to buy a payments highway holding zero loans."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="MARCH 2008 VISA IPO"
            unitLabel="USD BILLIONS"
            bars={[
              { label: "Base IPO Proceeds", value: 17.9, displayValue: "$17.9B", isRed: true },
              { label: "With Greenshoe", value: 19.7, displayValue: "~$19.7B" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-8}
            durationFrames={124}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2934}>
            <SafeKicker label="THE 2008 VERDICT · THEY DIDN'T BUY A BANK" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 248 }}>
              <SplitFlapCounterNBE
                label="WHAT INVESTORS PAID $17.9B TO OWN"
                fromValue="NOT A BANK"
                toValue="THE HIGHWAY"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={840}
                fontSize={74}
              />
            </div>
            <ForensicStamp
              topLabel="CO-OP DESIGN · MARCH 2008 IPO"
              text="ZERO LOANS"
              subLabel="BANKS KEEP DEBT · VISA OWNS RAILS"
              startFrame={10}
              x={1020}
              y={248}
              width={810}
              rotationDeg={-3}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "1958 FRESNO LESSON", value: "LENDING CARRIES FRAUD" },
                { label: "1970–2008 DESIGN", value: "PURE MESSAGE ROUTING", accent: true },
                { label: "UP NEXT (CH03)", value: "INSIDE A $100 SWIPE", accent: true },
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
