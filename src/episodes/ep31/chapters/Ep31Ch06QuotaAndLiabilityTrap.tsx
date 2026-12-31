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
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp31Chapter,
} from "./chapterHelpers";

const CH06 = getEp31Chapter("ch06");
const B1 = getBeat(CH06, "b01_boston_cambridge_gap"); // 0..596 (596f)
const B2 = getBeat(CH06, "b02_nj_quota_wall"); // 596..1228 (632f)
const B3 = getBeat(CH06, "b03_sc_dram_shop_spike"); // 1228..1879 (651f)
const B4 = getBeat(CH06, "b04_reform_too_late"); // 1879..2337 (458f)

/** Beat 1 (596f): cream ForensicMapCanvas Charles River 2-pin map (304f) + cream EvidenceHighlightCard MA Auditor (292f). */
const S1_A = 304;
const S1_B = Math.max(60, B1.durationFrames - S1_A); // 292f

/** Beat 2 (632f): broll_13_lease_keys (180f) + ink EditorialBarChart License Ladder (276f) + broll_09_counting_bills (176f). */
const S2_A = 180;
const S2_B = 276;
const S2_C = Math.max(60, B2.durationFrames - S2_A - S2_B); // 176f

/** Beat 3 (651f): broll_14_lease_meeting (186f) + cream StagedMarkerLineChart SC Dram Shop (285f) + broll_15_ledger_review (180f). */
const S3_A = 186;
const S3_B = 285;
const S3_C = Math.max(60, B3.durationFrames - S3_A - S3_B); // 180f

/** Beat 4 (458f): crimson CutoutStage gavel callout-pin + LowerLedgerAnchor (458f). */
const S4_A = B4.durationFrames; // 458f

/**
 * 4 unique allocated Ch06 daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch05 or Ch07:
 * S2_A(180, broll_13_lease_keys) + S2_C(176, broll_09_counting_bills)
 * + S3_A(186, broll_14_lease_meeting) + S3_C(180, broll_15_ledger_review)
 * = 722f (30.9% of 2337f).
 */
export const brollDurationFrames = 722;

export const Ep31Ch06QuotaAndLiabilityTrap: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 14, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_boston_cambridge_gap (0..596) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <ForensicMapCanvas
          surface="cream"
          center={[-71.25, 42.22]}
          scale={7400}
          eyebrow="CHAPTER 06 · 1933 QUOTA CAP ACROSS THE CHARLES RIVER"
          title="CAMBRIDGE $2,500 VS. BOSTON $600,000 — 240× GAP"
          pins={[
            {
              name: "CAMBRIDGE, MA",
              lon: -71.56,
              lat: 42.48,
              tag: "$2,500 LOCAL PERMIT",
              isRed: false,
              revealFrame: 0,
              labelSide: "left",
            },
            {
              name: "BOSTON, MA",
              lon: -70.82,
              lat: 42.26,
              tag: "$600,000 RESALE",
              isRed: true,
              revealFrame: 0,
              labelSide: "right",
            },
          ]}
          arcs={[
            {
              from: [-71.56, 42.48],
              to: [-70.82, 42.26],
              label: "CHARLES RIVER · 240× PERMIT GAP",
              labelDx: 0,
              labelDy: -22,
              startFrame: -8,
              durationFrames: 22,
            },
          ]}
        >
          <div
            style={{
              position: "absolute",
              left: 88,
              right: 88,
              bottom: 184,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 28,
              zIndex: 25,
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(255,255,255,0.96)",
                border: `2px solid ${NBE_COLORS.ink}`,
                borderLeft: `7px solid ${NBE_COLORS.ink}`,
                padding: "16px 22px",
                boxShadow: "0 10px 24px rgba(17,17,17,0.10)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: "0.08em" }}>
                CAMBRIDGE · LOCAL MUNICIPAL CONTROL
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6 }}>
                Issues liquor permits directly for ~$2,500 — zero secondary-market bidding war before opening night.
              </div>
            </div>
            <div
              style={{
                backgroundColor: "rgba(255,255,255,0.96)",
                border: `2px solid ${NBE_COLORS.ink}`,
                borderLeft: `7px solid ${NBE_COLORS.red}`,
                padding: "16px 22px",
                boxShadow: "0 10px 24px rgba(17,17,17,0.10)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: "0.08em" }}>
                BOSTON · 1933 STATE QUOTA SCARCITY (302 TOWNS)
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6 }}>
                Frozen supply inflates private resales to $600,000 — locking bars into massive fixed loan payments.
              </div>
            </div>
          </div>
          <LowerLedgerAnchor
            cutoutSrc="media/nbe/property_deed_cutout.png"
            items={[
              { label: "LOCAL-CONTROL CAMBRIDGE", value: "$2,500 PERMIT" },
              { label: "QUOTA-CAPPED BOSTON", value: "$600,000 RESALE", accent: true },
              { label: "ONE BRIDGE APART", value: "240× PERMIT GAP", accent: true },
            ]}
            bottom={56}
          />
        </ForensicMapCanvas>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3161}>
              <SafeKicker label="MA STATE AUDITOR DIANA DIZOGLIO · OCT 13, 2026 AUDIT" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="OFFICE OF THE MASSACHUSETTS STATE AUDITOR · LICENSE TO POUR"
                filingMeta="PUBLISHED OCT 13, 2026 · 1933 LIQUOR QUOTA AUDIT ACROSS 302 MUNICIPALITIES"
                excerptLines={[
                  {
                    text: "A 1933 quota cap in 302 towns turned public liquor permits into scarce private assets — inflating Boston resales to $600,000 and costing Massachusetts ~490 lost restaurants and 9,500 jobs.",
                    highlightPhrase: "1933 quota cap in 302 towns",
                    highlightColor: "red",
                    highlightFrame: 0,
                  },
                  {
                    text: "Lawmakers finally enacted Chapter 202 (2024) creating 225 new Boston permits — mostly non-transferable — to chip away at decades of artificial scarcity.",
                    highlightPhrase: "225 new Boston permits",
                    highlightColor: "red",
                    highlightFrame: 12,
                  },
                ]}
                marginNote="~490 lost restaurants & 9,500 jobs from 1933 caps!"
                x={140}
                y={192}
                width={1640}
                startFrame={-10}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/rubber_stamp_cutout.png"
                items={[
                  { label: "1933 QUOTA SCOPE", value: "302 MA TOWNS" },
                  { label: "ESTIMATED TOLL", value: "~490 LOST · 9.5K JOBS", accent: true },
                  { label: "2024 CH. 202 RELIEF", value: "225 BOSTON PERMITS" },
                ]}
                bottom={68}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_nj_quota_wall (596..1228) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={S2_A}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_13_lease_keys.mp4"
          mode="fullbleed"
          kicker="NEW JERSEY N.J.S.A. 33:1-12.14 (1947) · POSTWAR POPULATION CAP"
          badgeText="1 PER 3,000"
          badgeSub="New Jersey's postwar quota turns liquor licenses into seven-figure debt before opening."
          playbackRate={0.9}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/house_key_cutout.png"
            label="NJ CAP: 1 PER 3,000 RESIDENTS"
            sublabel="Class C average ~$350K!"
            position="top-right"
            stickerSize={182}
            startFrame={-6}
            durationFrames={S2_A + 24}
            seed={3162}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A} durationInFrames={S2_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3163}>
              <SafeKicker label="THE LICENSE COST LADDER · QUOTA SCARCITY VS. LOCAL CONTROL" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 184 }}>
                <EditorialBarChart
                  title="LIQUOR LICENSE RESALES: *$2.5K* → *$1.6M*"
                  subtitle="MA State Auditor License to Pour (Oct 2026) & NJ N.J.S.A. 33:1-12.14 (WHYY) — scarcity debt lands before glass one"
                  rows={[
                    {
                      label: "Cherry Hill, NJ",
                      value: 1600,
                      displayValue: "$1.6M",
                      isRed: true,
                      note: "Peak suburb resale under 1947 NJ cap",
                    },
                    {
                      label: "Boston, MA",
                      value: 600,
                      displayValue: "$600K",
                      isRed: true,
                      note: "240× municipal Cambridge fee",
                    },
                    {
                      label: "NJ State Avg",
                      value: 350,
                      displayValue: "$350K",
                      note: "1 Class C license per 3,000 residents",
                    },
                    {
                      label: "Somerville, MA",
                      value: 175,
                      displayValue: "$175K",
                      note: "Quota-capped Boston neighbor",
                    },
                    {
                      label: "Cambridge, MA",
                      value: 2.5,
                      displayValue: "$2.5K",
                      note: "Local municipal control (no state cap)",
                    },
                  ]}
                  surface="ink"
                  framed={false}
                  width={1744}
                  height={610}
                  startFrame={-10}
                  rowStaggerFrames={6}
                  barDurationFrames={14}
                  seed={3163}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/property_deed_cutout.png"
                items={[
                  { label: "NJ STATUTE (1947)", value: "1 PER 3,000 CAP" },
                  { label: "NJ AVG RESALE", value: "~$350,000 PERMIT" },
                  { label: "CHERRY HILL PEAK", value: "$1.6M SUBURB PEAK", accent: true },
                ]}
                bottom={64}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A + S2_B} durationInFrames={S2_C}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_09_counting_bills.mp4"
          mode="fullbleed"
          kicker="FIXED LICENSE DEBT · PAID EVERY MONTH BEFORE POURING A DROP"
          playbackRate={0.9}
          brightness={1.08}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1010}
            y={212}
            width={710}
            height={292}
            label="CHERRY HILL PEAK: $1.6M PERMIT"
            startFrame={-6}
            durationFrames={S2_C + 24}
            seed={3164}
          />
          <ContrastPenTag
            text="Financing a $600K–$1.6M permit locks in crushing fixed debt on day one!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={8}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_sc_dram_shop_spike (1228..1879) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_14_lease_meeting.mp4"
          mode="fullbleed"
          kicker="SOUTH CAROLINA S.C. CODE § 61-2-145 · $1M MANDATE & CARRIER FLIGHT"
          playbackRate={0.88}
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="CRAFT & DRAFT: $7K → $70K+"
            unitLabel="SC · 0 CLAIMS"
            bars={[
              { label: "Pre-Crisis Annual Policy", value: 7, displayValue: "$7K" },
              { label: "Craft & Draft Renewal", value: 70, displayValue: "$70K+", isRed: true },
              { label: "WECO Taproom Renewal", value: 70, displayValue: "$70K", isRed: true },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S3_A + 24}
          />
          <ContrastPenTag
            text="Strict joint-and-several rules drove insurers out of South Carolina!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={8}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3165}>
              <SafeKicker label="SOUTH CAROLINA DRAM SHOP SHOCK · ZERO CLAIMS ON RECORD" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 180 }}>
                <StagedMarkerLineChart
                  title="ANNUAL LIQUOR LIABILITY: *$7K* → *$70K+*"
                  subtitle="S.C. Code § 61-2-145 ($1M post-5 PM mandate + strict liability) — Columbia & West Columbia venues with zero claims"
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={610}
                  maxValue={82}
                  calloutText="ZERO CLAIMS ON RECORD · 5× TO 10× RENEWAL SHOCK"
                  calloutFrame={18}
                  series={[
                    {
                      name: "WECO Taproom (0 Claims)",
                      isRed: false,
                      revealStartFrame: 16,
                      revealDurationFrames: 26,
                      points: [
                        { label: "Pre-Crisis Policy", value: 13, displayValue: "$13K" },
                        { label: "Insurer Exit Spike", value: 70, displayValue: "$70K" },
                      ],
                    },
                    {
                      name: "Craft & Draft (0 Claims)",
                      isRed: true,
                      revealStartFrame: 0,
                      revealDurationFrames: 26,
                      points: [
                        { label: "Pre-Crisis Policy", value: 7, displayValue: "$7K" },
                        { label: "Insurer Exit Spike", value: 70, displayValue: "$70K+" },
                      ],
                    },
                  ]}
                  seed={3165}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "CRAFT & DRAFT (0 CLM)", value: "$7K → $70K+ (10×)", accent: true },
                  { label: "WECO TAPROOM (0 CLM)", value: "$13K → $70K (5×+)" },
                  { label: "THE DAPPER DOG (SC)", value: "CLOSED PERMANENTLY", accent: true },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B} durationInFrames={S3_C}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_15_ledger_review.mp4"
          mode="fullbleed"
          kicker="THIN 6% CUSHION SHATTERED · FORCED CLOSURES ACROSS THE STATE"
          badgeText="ZERO CLAIMS"
          badgeSub="When insurance jumps 10× overnight, no 400% cocktail markup can outrun the bill."
          playbackRate={0.9}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/red_storefront_cutout.png"
            label="THE DAPPER DOG CLOSED"
            sublabel="Mauldin, SC casualty!"
            position="top-right"
            stickerSize={182}
            startFrame={-6}
            durationFrames={S3_C + 24}
            seed={3166}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_reform_too_late (1879..2337) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3167}>
              <SafeKicker label="S.C. ACT 42 (H.3430 · EFF. JAN 1, 2026) · RELIEF AFTER CLOSURES" tone="ink" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/nbe/gavel_cutout.png"
                cutoutWidth={470}
                rotationDeg={-5}
                x={340}
                y={252}
                startFrame={-10}
                callouts={[
                  {
                    fromX: 1218,
                    fromY: 286,
                    toX: 825,
                    toY: 340,
                    label: "SC ACT 42 (2026)",
                    noteX: 1240,
                    noteY: 256,
                    curveOffset: -24,
                    startFrame: -6,
                  },
                  {
                    fromX: 1218,
                    fromY: 486,
                    toX: 830,
                    toY: 495,
                    label: "$1M → $300K MIN",
                    noteX: 1240,
                    noteY: 456,
                    curveOffset: -12,
                    startFrame: 2,
                  },
                  {
                    fromX: 1218,
                    fromY: 686,
                    toX: 825,
                    toY: 635,
                    label: "50% FAULT RULE",
                    noteX: 1240,
                    noteY: 656,
                    curveOffset: 24,
                    startFrame: 10,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/rubber_stamp_cutout.png"
                items={[
                  { label: "ACT 42 RELIEF (2026)", value: "$300K MIDNIGHT FLOOR" },
                  { label: "COMPLIANCE MANDATE", value: "TRAINING + ID SCANS" },
                  { label: "STRUCTURAL LESSON", value: "6% NET BREAKS FAST", accent: true },
                ]}
                bottom={68}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
