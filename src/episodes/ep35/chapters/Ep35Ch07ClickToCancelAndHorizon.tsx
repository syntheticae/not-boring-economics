import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  CutoutSpecimenStrip,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp35Chapter,
} from "./chapterHelpers";

const CH07 = getEp35Chapter("ch07");
const B1 = getBeat(CH07, "b01_click_to_cancel_twist"); // 0..530 (530f)
const B2 = getBeat(CH07, "b02_vacated_rule_turn"); // 530..1000 (470f)
const B3 = getBeat(CH07, "b03_online_cancel_resilience"); // 1000..1443 (443f)
const B4 = getBeat(CH07, "b04_forward_curiosity_bridge"); // 1443..2285 (842f)

/** Beat 1 (530f): broll_13 boardroom (168f) + crimson CutoutStage callout-pin padlock (362f). */
const S1_A = 168;
const S1_B = Math.max(60, B1.durationFrames - S1_A); // 362f

/** Beat 2 (470f): broll_14 warehouse forklift (140f) + cream EvidenceHighlightCard 8th Cir. vacatur (330f). */
const S2_A = 140;
const S2_B = Math.max(60, B2.durationFrames - S2_A); // 330f

/** Beat 3 (443f): broll_16 smartphone online cancel (180f) + ink StagedMarkerLineChart 19.7M → 20.8M → 21.5M (263f). */
const S3_A = 180;
const S3_B = Math.max(60, B3.durationFrames - S3_A); // 263f

/** Beat 4 (842f): broll_15 finance screen (172f) + cream EditorialBarChart SSS cooling (260f) + ink End-Screen Curiosity Bridge (410f). */
const S4_A = 172;
const S4_B = 260;
const S4_C = Math.max(60, B4.durationFrames - S4_A - S4_B); // 410f

/**
 * 4 unique allocated Ch07 daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch06:
 * S1_A(168, broll_13) + S2_A(140, broll_14) + S3_A(180, broll_16) + S4_A(172, broll_15) = 660f (28.9% of 2285f).
 */
export const brollDurationFrames = 660;

export const Ep35Ch07ClickToCancelAndHorizon: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + S2_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + S4_B + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4_A + S4_B + 12, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.36}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        silenceDips={[
          {
            startFrame: B4.startFrame + S4_A + S4_B - 12,
            endFrame: B4.startFrame + S4_A + S4_B,
            fadeFrames: 5,
          },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_click_to_cancel_twist (0..530) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_13.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · THE CLICK-TO-CANCEL STRESS TEST"
          badgeText="OCT 2024 RULE"
          badgeSub="Critics predicted effortless online exits would break the model."
          playbackRate={0.88}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep35/gym_padlock_cutout.png"
            label="CLICK-TO-CANCEL"
            sublabel="Mass exit ahead?"
            position="top-right"
            stickerSize={174}
            startFrame={-8}
            durationFrames={S1_A + 20}
            seed={3571}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3572}>
              <SafeKicker label="THE REGULATORY THREAT · FTC NEGATIVE OPTION RULE (OCT 2024)" tone="ink" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep35/gym_padlock_cutout.png"
                cutoutWidth={540}
                rotationDeg={-3}
                x={204}
                y={224}
                arrowColor="#FFFFFF"
                noteColor="#FFFFFF"
                startFrame={-10}
                callouts={[
                  {
                    fromX: 1170,
                    fromY: 266,
                    toX: 740,
                    toY: 356,
                    label: "OCT 2024 FTC RULE",
                    noteX: 1200,
                    noteY: 236,
                    curveOffset: -22,
                    startFrame: -8,
                  },
                  {
                    fromX: 1170,
                    fromY: 462,
                    toX: 750,
                    toY: 478,
                    label: "1-CLICK EXIT FEAR",
                    noteX: 1200,
                    noteY: 432,
                    curveOffset: -8,
                    startFrame: -2,
                  },
                  {
                    fromX: 1170,
                    fromY: 654,
                    toX: 730,
                    toY: 590,
                    label: "TWO SURPRISE TWISTS",
                    noteX: 1200,
                    noteY: 624,
                    curveOffset: 22,
                    startFrame: 4,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/gavel_cutout.png"
                items={[
                  { label: "FEDERAL RULE", value: "FTC OCT 2024 FINAL" },
                  { label: "ANALYST FEAR", value: "SLEEPING-MEMBER EXIT", accent: true },
                  { label: "WHAT ACTUALLY HIT", value: "TWO BACK-TO-BACK TWISTS", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_vacated_rule_turn (530..1000) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={S2_A}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_14.mp4"
          mode="fullbleed"
          kicker="TWIST 1 · FEDERAL APPEALS COURT STRIKES DOWN RULE"
          badgeText="RULE VACATED"
          badgeSub="Eighth Circuit vacated the federal rule on procedural grounds."
          playbackRate={0.92}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gavel_cutout.png"
            label="JULY 8, 2025"
            sublabel="Vacated in full!"
            position="top-right"
            stickerSize={174}
            startFrame={-8}
            durationFrames={S2_A + 20}
            seed={3573}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A} durationInFrames={S2_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3574}>
              <SafeKicker label="EIGHTH CIRCUIT RULING · 142 F.4TH 1060 & PLNT 10-K ITEM 1A" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="Custom Comm. v. FTC (8th Cir., Jul 8, 2025): Rule Vacated"
                filingMeta="142 F.4TH 1060 · PRE-2024 TEXT RESTORED FEB 12, 2026 (91 FR 6507) · ANPRM MAR 13, 2026"
                excerptLines={[
                  {
                    text: "On July 8, 2025, the U.S. Court of Appeals for the Eighth Circuit vacated the FTC's Click-to-Cancel rule in full on procedural grounds — leaving no federal rule active as of December 2026.",
                    highlightPhrase: "vacated the FTC's Click-to-Cancel rule in full",
                    highlightColor: "red",
                    highlightFrame: -6,
                  },
                  {
                    text: "Strict state and local laws (California AB 2863, NYC's Oct 2026 rule, and federal ROSCA) still apply, yet the real test came when Planet Fitness rolled out online cancellation itself.",
                    highlightPhrase: "Planet Fitness rolled out online cancellation itself",
                    highlightColor: "red",
                    highlightFrame: 4,
                  },
                ]}
                marginNote="No federal mandate — yet PLNT turned on 1-click exit anyway!"
                x={140}
                y={172}
                width={1640}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/gavel_cutout.png"
                items={[
                  { label: "8TH CIR. VERDICT", value: "VACATED JUL 8, 2025", accent: true },
                  { label: "FEDERAL STATUS", value: "NO RULE ACTIVE (ANPRM)" },
                  { label: "ACTIVE STATE RULES", value: "CA AB 2863 · NYC OCT '26" },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_online_cancel_resilience (1000..1443) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_16.mp4"
          mode="fullbleed"
          kicker="TWIST 2 · NATIONWIDE ONLINE CANCELLATION (MAY 2025)"
          badgeText="1-CLICK LIVE"
          badgeSub="Planet Fitness launched online cancel in May 2025 — members grew."
          playbackRate={0.86}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep35/gym_padlock_cutout.png"
            label="MAY 2025 LAUNCH"
            sublabel="Still grew to 21.5M!"
            position="top-right"
            stickerSize={174}
            startFrame={-8}
            durationFrames={S3_A + 20}
            seed={3575}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3576}>
              <SafeKicker label="POST-ONLINE-CANCEL RESILIENCE · PLNT FY25 10-K & Q3 2026 10-Q" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 174 }}>
                <StagedMarkerLineChart
                  title="TOTAL MEMBERS *CLIMBED* EVEN AFTER ONLINE CANCEL"
                  subtitle="PLNT FY25 10-K & Q3 26 10-Q · Nationwide online cancel launched May 2025 — paying roster still expanded"
                  surface="ink"
                  framed={false}
                  width={1744}
                  height={610}
                  maxValue={28}
                  calloutText="MAY 2025 ONLINE CANCEL → ZERO COLLAPSE"
                  calloutFrame={-6}
                  seed={3576}
                  series={[
                    {
                      name: "Total Paying Members (Millions)",
                      isRed: true,
                      revealStartFrame: -12,
                      revealDurationFrames: 26,
                      points: [
                        { label: "FY2024 YEAR-END", value: 19.7, displayValue: "19.7M" },
                        { label: "FY2025 (POST-CANCEL)", value: 20.8, displayValue: "20.8M (+1.1M)" },
                        { label: "Q3 2026 (SEP 30)", value: 21.5, displayValue: "21.5M" },
                      ],
                    },
                  ]}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep35/gym_treadmill_cutout.png"
                items={[
                  { label: "ONLINE CANCEL ROLLOUT", value: "MAY 2025 NATIONWIDE" },
                  { label: "FY25 NET GAIN", value: "+1.1M → 20.8M TOTAL", accent: true },
                  { label: "Q3 2026 ROSTER", value: "21.5M (2,962 CLUBS)", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 4: b04_forward_curiosity_bridge (1443..2285) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_15.mp4"
          mode="fullbleed"
          kicker="BEHAVIORAL INERTIA · SAME-CLUB COOLING VS ROSTER SCALE"
          badgeText="+2.3% SSS"
          badgeSub="Same-club growth cooled after hikes, yet total members still grew."
          playbackRate={0.88}
          brightness={1.18}
        >
          <BrollFloatingStatChartNBE
            title="COOLING SSS VS REVENUE"
            unitLabel="10-K / 10-Q"
            bars={[
              { label: "9M 2026 Revenue Growth", value: 12.1, displayValue: "+12.1% REV", isRed: true },
              { label: "FY25 Same-Club Sales", value: 6.7, displayValue: "+6.7% FY25" },
              { label: "9M 26 Same-Club Sales", value: 2.3, displayValue: "+2.3% 9M26" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S4_A + 20}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3577}>
              <SafeKicker label="THE GROWTH COOL-DOWN VS ROSTER RESILIENCE · PLNT 10-K & Q3 26 10-Q" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 170 }}>
                <EditorialBarChart
                  title="SAME-CLUB SALES *COOLED* — YET REVENUE STILL JUMPED +12.1%"
                  subtitle="PLNT FY25 10-K Item 7: management states it does not rely on membership attrition as an operating metric"
                  rows={[
                    {
                      label: "9M 2026 Revenue Growth",
                      value: 12.1,
                      displayValue: "+12.1% YoY",
                      isRed: true,
                      note: "$1,062.4M revenue · 30.5% operating margin",
                    },
                    {
                      label: "FY2025 Same-Club Sales",
                      value: 6.7,
                      displayValue: "+6.7% FY25",
                      note: "Lifted by June 2024 Classic price shift ($10 → $15)",
                    },
                    {
                      label: "9M 2026 Same-Club Sales",
                      value: 2.3,
                      displayValue: "+2.3% 9M26",
                      note: "Lapping price hike + May 2025 online cancellation",
                    },
                    {
                      label: "Q3 2026 Same-Club Sales",
                      value: 1.5,
                      displayValue: "+1.5% Q326",
                      note: "Yet total paying members still reached 21.5M",
                    },
                  ]}
                  maxValue={14}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={610}
                  startFrame={-12}
                  rowStaggerFrames={5}
                  barDurationFrames={14}
                  seed={3577}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "10-K ITEM 7 DISCLOSURE", value: "NO ATTRITION METRIC", accent: true },
                  { label: "9M 2026 REVENUE", value: "$1,062.4M (+12.1%)" },
                  { label: "9M 2026 OP MARGIN", value: "30.5% ($324.0M OP)", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== END-SCREEN CURIOSITY BRIDGE (1875..2285) ==================== */}
      <Sequence from={B4.startFrame + S4_A + S4_B} durationInFrames={S4_C}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3578}>
              <SafeKicker label="THE SUBURBAN FLAT-FEE DIVIDE · SAME STRIP MALL, OPPOSITE SELECTION" tone="red" />

              {/* Dual selection contrast board (ZERO closed essay banner or promo text) */}
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 168,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 36,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: "2.5px solid rgba(250,250,247,0.28)",
                    borderTop: "8px solid #FAFAF7",
                    padding: "22px 30px",
                    minHeight: 332,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 20px 44px rgba(0,0,0,0.34)",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 15,
                        fontWeight: 800,
                        letterSpacing: 1.8,
                        color: "rgba(250,250,247,0.74)",
                      }}
                    >
                      STOREFRONT 1 · FLAT-FEE GYM MODEL
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginTop: 10,
                        gap: 16,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: NBE_FONTS.condensed,
                          fontSize: 60,
                          fontWeight: 700,
                          color: "#FAFAF7",
                          lineHeight: 0.96,
                        }}
                      >
                        GYM POSITIVE
                        <br />
                        SELECTION
                      </div>
                      <Img
                        src={staticFile("media/ep35/gym_dumbbell_cutout.png")}
                        style={{
                          width: 158,
                          height: 126,
                          objectFit: "contain",
                          flexShrink: 0,
                          filter: "drop-shadow(0 12px 20px rgba(0,0,0,0.44))",
                        }}
                      />
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 19,
                        fontWeight: 800,
                        color: "#FAFAF7",
                        marginTop: 10,
                      }}
                    >
                      29.8% OP MARGIN · +$254.8M FCF · 21.5M MEMBERS
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 21,
                      fontWeight: 600,
                      color: "rgba(250,250,247,0.84)",
                      lineHeight: 1.3,
                      borderTop: "1.5px dashed rgba(250,250,247,0.22)",
                      paddingTop: 12,
                    }}
                  >
                    Casual non-users stay enrolled on automatic ACH bank drafts — empty treadmills subsidize the entire club floor.
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                    borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "22px 30px",
                    minHeight: 332,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 20px 44px rgba(0,0,0,0.34)",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 15,
                        fontWeight: 800,
                        letterSpacing: 1.8,
                        color: NBE_SURFACES.ink.accentText,
                      }}
                    >
                      STOREFRONT 2 · ONE DOOR DOWN IN THE SAME PLAZA
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginTop: 10,
                        gap: 16,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: NBE_FONTS.condensed,
                          fontSize: 60,
                          fontWeight: 700,
                          color: NBE_SURFACES.ink.accentText,
                          lineHeight: 0.96,
                        }}
                      >
                        BUFFET ADVERSE
                        <br />
                        SELECTION
                      </div>
                      <Img
                        src={staticFile("media/nbe/buffet_plate_cutout.png")}
                        style={{
                          width: 158,
                          height: 126,
                          objectFit: "contain",
                          flexShrink: 0,
                          filter: "drop-shadow(0 12px 20px rgba(0,0,0,0.44))",
                        }}
                      />
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 19,
                        fontWeight: 800,
                        color: NBE_SURFACES.ink.accentText,
                        marginTop: 10,
                      }}
                    >
                      UNLIMITED ACCESS · OPPOSITE INCENTIVE · CHAIN BANKRUPTCIES
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 21,
                      fontWeight: 600,
                      color: "rgba(250,250,247,0.88)",
                      lineHeight: 1.3,
                      borderTop: "1.5px dashed rgba(255,122,115,0.32)",
                      paddingTop: 12,
                    }}
                  >
                    Unlimited dining draws the heaviest eaters through the door — turning one low flat fee into a bankruptcy spiral.
                  </div>
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/ep35/gym_dumbbell_cutout.png"
                tag="GYM POSITIVE SELECTION"
                caption="2.78 sq ft/member holds because sleeping ACH payers subsidize every active visit."
                left={88}
                bottom={266}
                width={854}
              />
              <CutoutSpecimenStrip
                src="media/nbe/buffet_plate_cutout.png"
                tag="BUFFET ADVERSE SELECTION"
                caption="One storefront down: why the exact flip side of flat-fee math broke America's unlimited buffets."
                right={88}
                bottom={266}
                width={854}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/gavel_cutout.png"
                items={[
                  { label: "PLANET FITNESS ENGINE", value: "LOW USE = HIGH MARGIN" },
                  { label: "STRIP-MALL FLIP SIDE", value: "UNLIMITED BUFFET TRAP", accent: true },
                  { label: "NEXT PARADOX", value: "$12 BUFFET COLLAPSE", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
