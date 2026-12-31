import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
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
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp35Chapter,
} from "./chapterHelpers";

const CH01 = getEp35Chapter("ch01");
const B1 = getBeat(CH01, "b01_bank_draft_hook"); // 0..575 (575f)
const B2 = getBeat(CH01, "b02_legacy_price_shift"); // 575..1049 (474f)
const B3 = getBeat(CH01, "b03_five_billion_scale"); // 1049..1653 (604f)
const B4 = getBeat(CH01, "b04_open_mystery"); // 1653..2338 (685f)

const S1 = [
  { id: "b01_broll_treadmill", startFrame: 0, durationFrames: 140 },
  { id: "b01_ach_receipt", startFrame: 140, durationFrames: 148 },
  { id: "b01_broll_bills", startFrame: 288, durationFrames: 142 },
  { id: "b01_treadmill_sandwich", startFrame: 430, durationFrames: B1.durationFrames - 430 }, // 145f
];

const S2 = [
  { id: "b02_tier_cards", startFrame: 0, durationFrames: 158 },
  { id: "b02_broll_floor", startFrame: 158, durationFrames: 138 },
  { id: "b02_10k_price_evidence", startFrame: 296, durationFrames: B2.durationFrames - 296 }, // 178f
];

const S3 = [
  { id: "b03_broll_treadmills", startFrame: 0, durationFrames: 136 },
  { id: "b03_rev_bar", startFrame: 136, durationFrames: 164 },
  { id: "b03_members_line", startFrame: 300, durationFrames: 164 },
  { id: "b03_scale_cards", startFrame: 464, durationFrames: B3.durationFrames - 464 }, // 140f
];

const S4 = [
  { id: "b04_broll_dumbbells", startFrame: 0, durationFrames: 136 },
  { id: "b04_model_split", startFrame: 136, durationFrames: 180 },
  { id: "b04_tollgate_pin", startFrame: 316, durationFrames: 184 },
  { id: "b04_crimson_bridge", startFrame: 500, durationFrames: B4.durationFrames - 500 }, // 185f
];

/**
 * 5 unique daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch02:
 * S1[0](140, broll_01) + S1[2](142, broll_02) + S2[1](138, broll_03)
 * + S3[0](136, broll_04) + S4[0](136, broll_05)
 * = 692f (29.6% of 2338f).
 */
export const brollDurationFrames = 692;

export const Ep35Ch01EmptyTreadmillHook: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 24 },
    { frame: B1.startFrame + S1[3].startFrame + 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 8, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_bank_draft_hook (0..575) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_01.mp4"
          playbackRate={0.85}
          mode="fullbleed"
          kicker="PLANET FITNESS (PLNT) · THE $15 AUTO-DRAFT MYSTERY"
          badgeText="$15/MO → $1.32B"
          badgeSub="Empty treadmills built a $1.32B machine off mid-month drafts."
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep35/gym_treadmill_cutout.png"
            label="FY25 GAAP REVENUE: $1.32B"
            sublabel="Clears even from the couch!"
            position="top-right"
            stickerSize={190}
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
            seed={3501}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3502}>
              <SafeKicker label="MID-MONTH STATEMENT AUDIT · AUTO-DRAFT CLEARS ON ZERO VISITS" tone="ink" />
              <ThermalReceipt
                header="BANK STATEMENT · ACH"
                subHeader="PLANET FITNESS MONTHLY AUTO-DRAFT · ~17TH"
                items={[
                  { label: "LEGACY CLASSIC", price: "$10.00", sublabel: "Grandfathered pre-Jun 28, 2024 signups" },
                  { label: "NEW U.S. CLASSIC", price: "$15.00", sublabel: "Base tier lifted Jun 2024 (+50%)" },
                  { label: "FY25 HQ REVENUE", price: "$1.32B", sublabel: "Audited PLNT FY25 SEC Form 10-K (+12.1%)" },
                  { label: "MONTHLY SWIPES", price: "0 REQ.", sublabel: "Draft clears whether you jog or stay home" },
                ]}
                footer="AUDITED FY2025 SEC FORM 10-K · PLNT"
                highlightIndex={2}
                highlightStartFrame={4}
                circleIndex={2}
                circleStartFrame={8}
                printStartFrame={-18}
                framesPerLine={3}
                x={108}
                y={176}
                width={640}
                rotationDeg={-1.5}
              />
              <div
                style={{
                  position: "absolute",
                  left: 816,
                  right: 88,
                  top: 192,
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderTop: `8px solid ${NBE_COLORS.red}`,
                    padding: "24px 30px",
                    boxShadow: "10px 10px 0px rgba(17,17,17,0.12)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.4 }}>
                    MID-MONTH CHECKING DRAFT (~17TH OF EVERY MONTH)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 8 }}>
                    $10 LEGACY → $15 NEW
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 10, lineHeight: 1.28 }}>
                    For roughly 26 years, Planet Fitness anchored its famous entry Classic card at $10 a month — building massive signup volume.
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: NBE_COLORS.ink,
                    border: `3px solid ${NBE_COLORS.red}`,
                    padding: "22px 30px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 20,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.3 }}>
                      NO WORKOUT REQUIRED TO SETTLE
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "#FAFAF7", marginTop: 6, lineHeight: 1.28 }}>
                      That small mid-month debit clears whether you sprint uphill daily or never lace up your shoes.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 800, color: NBE_SURFACES.ink.accentText, flexShrink: 0 }}>
                    $1.32B
                  </div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "CLASSIC ANCHOR", value: "$10/MO (~26 YRS)" },
                  { label: "NEW CLASSIC ('24)", value: "$15/MO BASE", accent: true },
                  { label: "BILLING CADENCE", value: "MID-MONTH ACH DRAFT" },
                ]}
                bottom={100}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_02.mp4"
          playbackRate={0.85}
          mode="fullbleed"
          kicker="26-YEAR ENTRY ANCHOR · HOW $10 BUILT A HOUSEHOLD HABIT"
          badgeText="$10 FOR 26 YEARS"
          badgeSub="Classic membership stayed $10/mo for decades before rising to $15."
          brightness={0.98}
        >
          <BrollFloatingStatChartNBE
            title="PLANET FITNESS TIER LADDER"
            unitLabel="MONTHLY DUES"
            bars={[
              { label: "Legacy Classic (Grandfathered)", value: 10, displayValue: "$10.00" },
              { label: "New U.S. Classic (Jun '24)", value: 15, displayValue: "$15.00" },
              { label: "PF Black Card (66.5% Mix)", value: 24.99, displayValue: "$24.99", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S1[2].durationFrames + 24}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3503}>
            <SafeKicker label="THE QUIET MACHINE · EMPTY TREADMILLS, RECORD CASH FLOW" tone="red" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep35/gym_treadmill_cutout.png"
              backgroundWord="$1.32B"
              backgroundWordColor={NBE_SURFACES.ink.accentText}
              x={88}
              y={166}
              width={1744}
              height={640}
              cutoutWidth={600}
              rotationDeg={-3}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "FY25 GAAP REVENUE", value: "$1,324.1M (+12.1%)", accent: true },
                { label: "OPERATING INCOME", value: "$394.7M (29.8%)" },
                { label: "FREE CASH FLOW", value: "$254.8M POSITIVE", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_legacy_price_shift (575..1049) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3504}>
              <SafeKicker label="JUNE 28, 2024 PRICE LIFT · STICKY SUBURBAN BARGAIN REPUTATION" tone="red" />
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
                <HeroMetricCard tag="LEGACY CLASSIC" sub="Grandfathered pre-Jun '24!" accent="light" width={510} startFrame={-12}>
                  $10/MO
                </HeroMetricCard>
                <HeroMetricCard tag="NEW U.S. CLASSIC" sub="Lifted Jun 28, 2024!" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    $15/MO
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="ANNUAL CLUB FEE" sub="Billed on top every year!" accent="red" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                    $49/YR
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/card_cutout.png"
                tag="GRANDFATHERED LOYALTY LOCK"
                caption="Pre-June 2024 members kept their $10 rate — making canceling feel like giving up an irreplaceable bargain."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep35/gym_dumbbell_cutout.png"
                tag="JANUARY SIGNUP MAGNET"
                caption="Against the $69 U.S. gym average (HFA 2024), $15 still pulls waves of suburban beginners every January."
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "HFA U.S. GYM AVG", value: "$69 / MONTH (2024)" },
                  { label: "PLNT NEW CLASSIC", value: "$15 / MONTH BASE", accent: true },
                  { label: "EFFECTIVE AVG DUES", value: "$19.51 + $49/YR FEE" },
                ]}
                bottom={100}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_03.mp4"
          playbackRate={0.85}
          mode="fullbleed"
          kicker="SUBURBAN STRIP-MALL MAGNET · LOWEST ENTRY BAR IN FITNESS"
          badgeText="GRANDFATHERED $10"
          badgeSub="Legacy members kept $10 while new January signups start at $15."
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/card_cutout.png"
            label="JUN 28, 2024 SHIFT"
            sublabel="Old rate stays locked!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S2[1].durationFrames + 24}
            seed={3505}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3506}>
            <SafeKicker label="AUDITED SEC FILING · PLNT FY2025 FORM 10-K PRICING DISCLOSURE" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="PLANET FITNESS INC. (NYSE: PLNT) · FY2025 SEC FORM 10-K"
              filingMeta="PERIOD ENDED DEC 31, 2025 · FILED FEB 25, 2026 · ACCESSION 0001637207-26-000011"
              excerptLines={[
                {
                  text: "After roughly 26 years at $10/month, Planet Fitness raised new U.S. Classic memberships to $15/month on June 28, 2024 while grandfathering existing Classic members.",
                  highlightPhrase: "raised new U.S. Classic memberships to $15/month on June 28, 2024",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Combined with 66.5% PF Black Card penetration ($24.99/mo), average monthly dues climbed to $19.51 before the $49 annual fee (~$23.59/mo effective).",
                  highlightPhrase: "average monthly dues climbed to $19.51 before the $49 annual fee",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="The $10 halo sells the door — $24.99 lifts the bill!"
              x={140}
              y={176}
              width={1640}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/card_cutout.png"
              items={[
                { label: "CLASSIC HIKE DATE", value: "JUNE 28, 2024 ($10 → $15)" },
                { label: "BLACK CARD MIX", value: "66.5% AT $24.99/MO", accent: true },
                { label: "EFFECTIVE AVG BILL", value: "~$23.59/MO W/ ANNUAL FEE" },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_five_billion_scale (1049..1653) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep35/broll/broll_04.mp4"
            playbackRate={0.85}
            mode="fullbleed"
            kicker="AUDITED FY2025 SEC 10-K · TINY DRAFTS AT MASSIVE SCALE"
            badgeText="$5.3B BILLINGS"
            badgeSub="20.8 million members paid $5.3B in system-wide FY25 billings."
            brightness={1.14}
          >
            <BrollFloatingStatChartNBE
              title="SYSTEM BILLINGS VS. HQ SALES"
              unitLabel="FY2025 10-K"
              bars={[
                { label: "Franchised Club Billings", value: 4.7, displayValue: "$4.70B" },
                { label: "Corporate Club Billings", value: 0.55, displayValue: "$552M" },
                { label: "PLNT GAAP Revenue", value: 1.32, displayValue: "$1.32B", isRed: true },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={S3[0].durationFrames + 24}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3507}>
            <SafeKicker label="AUDITED 3-YEAR GAAP REVENUE · PLNT FY2023–FY2025 FORM 10-K" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <EditorialBarChart
                title="HEADQUARTERS REVENUE CLIMBED TO *$1.32 BILLION*"
                subtitle="Audited Planet Fitness (PLNT) consolidated GAAP revenue — +12.1% YoY in FY2025 and +12.1% in 9M 2026"
                rows={[
                  { label: "FY2023 GAAP Rev", value: 1.071, displayValue: "$1.07B", note: "$272.9M op income (25.5% margin)" },
                  { label: "FY2024 GAAP Rev", value: 1.182, displayValue: "$1.18B", note: "+10.3% YoY · $324.2M op income (27.4%)" },
                  { label: "FY2025 GAAP Rev", value: 1.324, displayValue: "$1.32B", isRed: true, note: "+12.1% YoY · $394.7M op income (29.8%)" },
                ]}
                maxValue={1.55}
                surface="cream"
                framed={false}
                width={1744}
                height={580}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3507}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "FY25 SYSTEM BILLINGS", value: "$5.3 BILLION" },
                { label: "FY25 HQ GAAP REV", value: "$1,324.1M (+12.1%)", accent: true },
                { label: "9M 2026 PACE (10-Q)", value: "$1,062.4M (+12.1%)" },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3508}>
            <SafeKicker label="MEMBER ROSTER EXPANSION · FY2024 TO Q3 2026 SEC FILINGS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <StagedMarkerLineChart
                title="PAYING MEMBERS CLIMBED PAST *21.5 MILLION*"
                subtitle="Audited Planet Fitness system-wide roster (millions) — PLNT FY25 10-K (+1.1M net adds) & Q3 26 10-Q"
                surface="ink"
                width={1744}
                height={600}
                maxValue={28}
                calloutText="20.8M AT FY25 YEAR-END → 21.5M BY SEP 30, 2026"
                calloutFrame={-4}
                seed={3508}
                series={[
                  {
                    name: "Total System Members (M)",
                    isRed: true,
                    revealStartFrame: -18,
                    revealDurationFrames: 18,
                    points: [
                      { label: "FY2024 End", value: 19.7, displayValue: "19.7M" },
                      { label: "FY2025 End (10-K)", value: 20.8, displayValue: "20.8M (+1.1M)" },
                      { label: "Q3 2026 (10-Q)", value: 21.5, displayValue: "21.5M" },
                    ],
                  },
                ]}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep35/gym_treadmill_cutout.png"
              items={[
                { label: "FY25 CLUB COUNT", value: "2,896 CLUBS" },
                { label: "Q3 26 CLUB COUNT", value: "2,962 CLUBS" },
                { label: "ACTIVE PAYERS (Q3 26)", value: "21.5M MEMBERS", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3509}>
            <SafeKicker label="THE TOP-LINE SPLIT · LOCAL FRANCHISEES VS. CORPORATE HQ" tone="ink" />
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
              <HeroMetricCard tag="SYSTEM-WIDE BILLINGS" sub="$4.7B franchised + $552M corp!" accent="light" width={510} startFrame={-12}>
                $5.3B
              </HeroMetricCard>
              <HeroMetricCard tag="CORPORATE REVENUE" sub="Booked by HQ in FY25!" accent="red" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  $1.32B
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="OPERATING MARGIN" sub="$394.7M operating income!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  29.8%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="LOCAL CLUBS KEEP MOST GROSS DUES"
              caption="Franchisees keep the bulk of the $4.7B collected at local gyms — while paying rent, utilities, and front-desk staff."
              left={88}
              bottom={252}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/tollgate_booth_cutout.png"
              tag="HQ EXTRACTS HIGH-MARGIN TOLLS"
              caption="Headquarters captures royalties, mandatory equipment sales, and 292 corporate clubs at a 29.8% operating margin."
              right={88}
              bottom={252}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/rubber_stamp_cutout.png"
              items={[
                { label: "FY25 NET INCOME", value: "$219.1M GAAP" },
                { label: "FY25 ADJ. EBITDA", value: "$551.6M (41.7%)", accent: true },
                { label: "9M 26 OP MARGIN", value: "30.5% ($324.0M)" },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_open_mystery (1653..2338) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep35/broll/broll_05.mp4"
            playbackRate={0.85}
            mode="fullbleed"
            kicker="THE BUSINESS MODEL INVERSION · WHY THE INTERNET JOKE MISSES HALF"
            badgeText="RULE FLIPPED"
            badgeSub="Traditional gyms want daily visits — PLNT flipped that script."
            brightness={1.14}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep35/gym_dumbbell_cutout.png"
              label="HALF THE BALANCE SHEET"
              sublabel="More toll road than gym!"
              position="top-right"
              stickerSize={188}
              startFrame={-6}
              durationFrames={S4[0].durationFrames + 24}
              seed={3510}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3511}>
            <SafeKicker label="THE STRUCTURAL INVERSION · NEIGHBORHOOD GYM VS. HIGHWAY TOLL ROAD" tone="ink" />
            <MarkerSplitBar
              title="WHY *QUIET TREADMILLS* OUT-EARN BUSY LUXURY CLUBS"
              subtitle="Forgetful members are only layer one — corporate engineered a toll-road architecture underneath"
              segments={[
                { label: "Traditional Gym: Daily Foot Traffic & Ancillaries", value: 45, displayValue: "HIGH TRAFFIC" },
                { label: "Planet Fitness: Low-Use Dues + Franchise Tollbooth", value: 55, displayValue: "TOLL ROAD", isRed: true },
              ]}
              surface="cream"
              x={88}
              y={176}
              width={1744}
              height={340}
              startFrame={-12}
              seed={3511}
            />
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
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `6px solid ${NBE_COLORS.ink}`,
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.3 }}>
                  1. TRADITIONAL FITNESS MODEL
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6 }}>
                  BEGS YOU TO VISIT DAILY
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 6, lineHeight: 1.3 }}>
                  Relies on smoothies, boutique classes, and personal training — demanding sprawling real estate and heavy payroll.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `2.5px solid ${NBE_COLORS.red}`,
                  borderTop: `6px solid ${NBE_COLORS.red}`,
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.3 }}>
                  2. PLANET FITNESS TOLL-ROAD ENGINE
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: NBE_COLORS.red, marginTop: 6 }}>
                  MONETIZES SLEEPING DRAFTS &amp; FRANCHISEES
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 6, lineHeight: 1.3 }}>
                  Combines oversold suburban floors, 87% checking-account ACH, 7% POS royalties, and mandatory equipment refreshes.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "INTERNET JOKE", value: "JUST FORGETFUL PAYERS" },
                { label: "REAL BALANCE SHEET", value: "4-LAYER TOLL MACHINE", accent: true },
                { label: "NEXT AUDIT", value: "2.78 SQ FT FLOOR MATH" },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3512}>
            <SafeKicker label="UNDER THE HOOD · BUILT MORE LIKE A TOLL ROAD THAN A GYM" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              x={690}
              y={216}
              cutoutWidth={480}
              rotationDeg={-2}
              startFrame={-10}
              callouts={[
                {
                  fromX: 520,
                  fromY: 344,
                  toX: 730,
                  toY: 382,
                  label: "87% DIRECT ACH",
                  noteX: 98,
                  noteY: 256,
                  curveOffset: -26,
                  startFrame: -18,
                },
                {
                  fromX: 1280,
                  fromY: 312,
                  toX: 1120,
                  toY: 368,
                  label: "89.9% FRANCHISED",
                  noteX: 1296,
                  noteY: 236,
                  curveOffset: 26,
                  startFrame: -14,
                },
                {
                  fromX: 1280,
                  fromY: 548,
                  toX: 1120,
                  toY: 506,
                  label: "71.9% TOLL EBITDA",
                  noteX: 1296,
                  noteY: 498,
                  curveOffset: -24,
                  startFrame: -10,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep35/gym_treadmill_cutout.png"
              items={[
                { label: "BILLING RAIL", value: "87% BANK ACH (92% CORP)" },
                { label: "OWNERSHIP MODEL", value: "2,604 / 2,896 FRANCHISED" },
                { label: "FRANCHISE MARGIN", value: "71.9% (88.4% EX-NAF)", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3513}>
              <SafeKicker label="OPEN THE 10-K · HOW EMPTY TREADMILLS MINT $1.32 BILLION" tone="ink" />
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
                <HeroMetricCard tag="SYSTEM ROSTER" sub="FY25 audited 10-K!" accent="light" width={510} startFrame={-12}>
                  20.8M
                </HeroMetricCard>
                <HeroMetricCard tag="SYSTEM BILLINGS" sub="Across 2,896 clubs!" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    $5.3B
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="REAL STRUCTURE" sub="Let's measure the floor!" accent="light" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                    TOLL ROAD
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep35/gym_treadmill_cutout.png"
                tag="LAYER 1 · OVERSOLD FLOOR MATH"
                caption="Divide 20.8M members across 2,896 suburban strip-center boxes, and the physical room fits only a tiny fraction at once."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/tollgate_booth_cutout.png"
                tag="NEXT · 2.78 SQUARE FEET PER MEMBER"
                caption="Why every member gets less floor space than a standard bath mat — and why empty machines keep clubs profitable."
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "FY25 GAAP REV", value: "$1.32 BILLION (+12.1%)" },
                  { label: "OPERATING MARGIN", value: "29.8% ($394.7M)", accent: true },
                  { label: "NEXT CHAPTER", value: "2.78 SQ FT FLOOR MATH", accent: true },
                ]}
                bottom={100}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
