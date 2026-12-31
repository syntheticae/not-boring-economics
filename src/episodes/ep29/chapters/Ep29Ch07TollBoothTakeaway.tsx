import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../../../components/nbe/EpisodeEditorialKit";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp29Chapter,
} from "./chapterHelpers";

const CH07 = getEp29Chapter("ch07");
const B1 = getBeat(CH07, "b01_vas_moat_expansion"); // 0..603 (603f)
const B2 = getBeat(CH07, "b02_cash_return_machine"); // 603..1221 (618f)
const B3 = getBeat(CH07, "b03_two_sided_lockin"); // 1221..1643 (422f)
const B4 = getBeat(CH07, "b04_final_wallet_takeaway"); // 1643..2238 (595f)

/** Beat 1 (603f): broll_13 (168f) + cream StagedMarkerLineChart (250f) + ink VAS Mix Cards (185f). */
const S1_A = 168;
const S1_B = 250;
const S1_C = Math.max(60, B1.durationFrames - S1_A - S1_B); // 185f

/** Beat 2 (618f): broll_14 (168f) + ink EditorialBarChart (250f) + cream SplitFlap Cash Return (200f). */
const S2_A = 168;
const S2_B = 250;
const S2_C = Math.max(60, B2.durationFrames - S2_A - S2_B); // 200f

/** Beat 3 (422f): broll_15 startFrom={45} (144f) + cream MarkerFlowDiagram + LowerLedgerAnchor (278f). */
const S3_A = 144;
const S3_B = Math.max(60, B3.durationFrames - S3_A); // 278f

/** Beat 4 (595f): broll_16 (168f) + cream HeroMetricCard + 3x CutoutSpecimenStrip (228f) + crimson Final Stamp (199f). */
const S4_A = 168;
const S4_B = 228;
const S4_C = Math.max(60, B4.durationFrames - S4_A - S4_B); // 199f

/**
 * 4 unique allocated Ch07 daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch06:
 * S1_A(168, broll_13_keys_contract_desk) + S2_A(168, broll_14_skyscrapers_day)
 * + S3_A(144, broll_15_office_atrium_walk startFrom=45) + S4_A(168, broll_16_overhead_shoppers)
 * = 648f (29.0% of 2238f).
 */
export const brollDurationFrames = 648;

export const Ep29Ch07TollBoothTakeaway: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B1.startFrame + S1_A + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + S4_B + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4_A + S4_B + 8, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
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
        silenceDips={[{ startFrame: B4.startFrame - 14, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_vas_moat_expansion (0..603) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_13_keys_contract_desk.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · VISA'S SECOND PROFIT ENGINE: VALUE-ADDED SERVICES"
          badgeText="$14.2B VAS ENGINE"
          badgeSub="Fraud scoring, security tokens, and data consulting now power a huge slice of Visa's growth."
          playbackRate={0.88}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/server_rack_cutout.png"
            label="+$5.4B IN 2 YRS"
            sublabel="Fraud AI + security tokens!"
            position="top-right"
            stickerSize={182}
            startFrame={6}
            durationFrames={150}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2971}>
              <SafeKicker label="VISA FY24–FY26 REVENUE MIX · VALUE-ADDED SERVICES SURGE" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 184 }}>
                <StagedMarkerLineChart
                  title="TOTAL NET REV ($45.9B) vs *VALUE-ADDED SERVICES* ($14.2B)"
                  subtitle="Audited Visa Form 10-K ($ Billions, FY24–FY26) — VAS surged +61% in two years to 31% of net revenue"
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={660}
                  maxValue={54}
                  calloutText="VAS SURGED $8.8B → $14.2B (+61% IN 2 YRS)"
                  calloutFrame={44}
                  series={[
                    {
                      name: "Total Net Revenue",
                      isRed: false,
                      revealStartFrame: 4,
                      revealDurationFrames: 34,
                      points: [
                        { label: "FY2024", value: 35.9, displayValue: "$35.9B" },
                        { label: "FY2025", value: 40.0, displayValue: "$40.0B" },
                        { label: "FY2026", value: 45.9, displayValue: "$45.9B" },
                      ],
                    },
                    {
                      name: "Value-Added Services",
                      isRed: true,
                      revealStartFrame: 22,
                      revealDurationFrames: 34,
                      points: [
                        { label: "FY2024", value: 8.8, displayValue: "$8.8B" },
                        { label: "FY2025", value: 10.9, displayValue: "$10.9B" },
                        { label: "FY2026", value: 14.2, displayValue: "$14.2B" },
                      ],
                    },
                  ]}
                  seed={2971}
                />
              </div>
              <SourceBadge
                tag="VISA FY26 10-K"
                text="Total Net Rev: $35.9B → $40.0B → $45.9B · Value-Added Services: $8.8B → $10.9B → $14.2B"
                right={88}
                bottom={76}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A + S1_B} durationInFrames={S1_C}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2972}>
            <SafeKicker label="BEYOND BASIC SWIPE TOLLS · FRAUD SCORING, TOKENS & ADVISORY" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 230,
                width: 1744,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 40,
              }}
            >
              <HeroMetricCard tag="FY26 VALUE-ADDED SERVICES" sub="Now 31% of total net revenue!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={12} color="#FFFFFF">
                  $14.2B
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="TWO-YEAR VAS GROWTH" sub="Jumped from $8.8B in FY2024!" accent="light" width={510}>
                +61%
              </HeroMetricCard>
              <HeroMetricCard tag="INTERNATIONAL NET REV" sub="62% earned outside the U.S.!" accent="light" width={510}>
                $28.5B
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/server_rack_cutout.png"
              tag="VALUE-ADDED SERVICES · VISA'S SECOND PROFIT ENGINE"
              caption="Fraud scoring, security tokens, and data consulting jumped 61% in two years to $14.2B — insulating Visa's growth well beyond basic swipe assessments."
              left={88}
              bottom={84}
              width={1744}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_cash_return_machine (603..1221) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={S2_A}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_14_skyscrapers_day.mp4"
          mode="fullbleed"
          kicker="CAPEX-LIGHT CASH ENGINE · $22.1B FREE CASH FLOW"
          playbackRate={0.88}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="CAPEX vs CASH RETURNED"
            unitLabel="VISA FY26 10-K"
            bars={[
              { label: "Capital Expenditures", value: 1.7, displayValue: "$1.7B" },
              { label: "Free Cash Flow (48.1% Rev)", value: 22.1, displayValue: "$22.1B", isRed: true },
              { label: "Buybacks + Dividends", value: 25.6, displayValue: "$25.6B", isRed: true },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={6}
            durationFrames={152}
          />
          <ContrastPenTag
            text="$1.7B in CapEx → $22.1B Free Cash Flow → $25.6B returned!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={8}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A} durationInFrames={S2_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={2973}>
              <SafeKicker label="VISA FY26 CASH RETURN MACHINE · PURE CASH, ZERO BLOAT" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 196 }}>
                <EditorialBarChart
                  title="VISA FY26: *$25.6B RETURNED* ON *$1.7B CAPEX*"
                  subtitle="Audited Visa FY26 Form 10-K ($ Billions) — minimal physical plant turns net profit straight into spendable cash"
                  rows={[
                    {
                      label: "Buybacks + Dividends Returned",
                      value: 25.56,
                      displayValue: "$25.6B",
                      isRed: true,
                      note: "109% of Net Income",
                    },
                    {
                      label: "GAAP Net Income (51.2% Margin)",
                      value: 23.5,
                      displayValue: "$23.5B",
                      note: "Post-tax audited profit",
                    },
                    {
                      label: "Free Cash Flow (48.1% Margin)",
                      value: 22.06,
                      displayValue: "$22.1B",
                      note: "OCF $23.7B less CapEx",
                    },
                    {
                      label: "Capital Expenditures (Tech & Servers)",
                      value: 1.67,
                      displayValue: "$1.7B",
                      note: "Just 3.6% of net rev",
                    },
                  ]}
                  surface="ink"
                  framed={false}
                  width={1744}
                  height={620}
                  startFrame={-8}
                  rowStaggerFrames={6}
                  barDurationFrames={14}
                  seed={2973}
                />
              </div>
              <SourceBadge
                tag="VISA FY26 10-K"
                text="Buybacks+Div $25.56B · Net Income $23.50B · Free Cash Flow $22.06B · CapEx $1.67B"
                right={88}
                bottom={84}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A + S2_B} durationInFrames={S2_C}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2974}>
            <SafeKicker label="ASSET-LIGHT CONVERSION · SPENDABLE CASH WITHOUT BRANCHES" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 230,
                width: 1744,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 40,
              }}
            >
              <SplitFlapCounterNBE
                label="FY26 CAPITAL SPENDING → SHAREHOLDER CASH RETURNED"
                fromValue="$1.7B CAPEX"
                toValue="$25.6B BACK"
                flipFrame={10}
                flipDuration={12}
                tone="ink"
                width={840}
                fontSize={84}
              />
              <HeroMetricCard tag="FREE CASH MARGIN" sub="$22.1B FCF on $45.9B net rev!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={14} color="#FFFFFF">
                  48.1% FCF
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/deposit_stack_cutout.png"
              items={[
                { label: "OPERATING CASH FLOW", value: "$23.7B (FY26)" },
                { label: "CAPEX SPENT", value: "$1.7B (3.6% REV)" },
                { label: "BUYBACKS + DIVIDENDS", value: "$25.6B RETURNED", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_two_sided_lockin (1221..1643) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_15_office_atrium_walk.mp4"
          startFrom={45}
          mode="fullbleed"
          kicker="THE TWO-SIDED NETWORK LOCK · BOTH SIDES STAY ON THE BRIDGE"
          badgeText="TWO-SIDED LOCK"
          badgeSub="Local shops can't reject 5B+ cards — and banks can't abandon 400M+ merchant locations worldwide."
          playbackRate={0.78}
          brightness={1.08}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={990}
            y={220}
            width={720}
            height={304}
            label="5B+ CARDS × 400M+ MERCHANTS"
            startFrame={8}
            durationFrames={124}
            seed={2975}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2976}>
              <SafeKicker label="THE TWO-SIDED FLYWHEEL · WHY NEITHER SIDE CAN WALK AWAY" tone="red" />
              <MarkerFlowDiagram
                title="WHY *5B+ CARDS* AND *400M+ MERCHANTS* STAY LOCKED"
                subtitle="Classic two-sided network lock — rejecting Visa hands immediate checkout sales to the shop next door"
                layout="horizontal"
                nodes={[
                  { id: "cards", label: "5B+ CARDS", sub: "Global shoppers" },
                  { id: "merchants", label: "400M+ MERCHANTS", sub: ">200 countries", isRed: true },
                  { id: "banks", label: "ISSUING BANKS", sub: "Hold card loans" },
                  { id: "visanet", label: "VISANET LOCK", sub: "$15.3T volume", isRed: true },
                ]}
                edges={[
                  { from: "cards", to: "merchants", label: "Tap Everywhere" },
                  { from: "merchants", to: "banks", label: "Sales & Fees", isRed: true },
                  { from: "banks", to: "visanet", label: "Stay On Rail", isRed: true },
                  { from: "visanet", to: "cards", label: "Universal Trust" },
                ]}
                surface="cream"
                x={88}
                y={182}
                width={1744}
                height={470}
                startFrame={-20}
                seed={2976}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/tollgate_booth_cutout.png"
                items={[
                  { label: "ACTIVE CREDENTIALS", value: "5B+ VISA CARDS" },
                  { label: "GLOBAL ACCEPTANCE", value: "400M+ LOCATIONS", accent: true },
                  { label: "ANNUAL PAYMENTS", value: "$15.3T ON BRIDGE", accent: true },
                ]}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 4: b04_final_wallet_takeaway (1643..2238) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_16_overhead_shoppers.mp4"
          mode="fullbleed"
          kicker="NEXT TIME YOU TAP FOR COFFEE · SKIP THE LENDER MYTH"
          badgeText="DIGITAL TURNSTILE"
          badgeSub="Your bank carries the debt and funds your points — Visa just owns the turnstile in the middle."
          playbackRate={0.88}
          brightness={1.02}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep29/contactless_terminal_cutout.png"
            label="PENNIES PER TAP"
            sublabel="$0 consumer card loans!"
            position="top-right"
            stickerSize={184}
            startFrame={6}
            durationFrames={152}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2977}>
              <SafeKicker label="THE FINAL WALLET TAKEAWAY · NOT A BANK, A DIGITAL TURNSTILE" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  top: 224,
                  width: 1744,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 40,
                }}
              >
                <HeroMetricCard tag="FY26 GAAP OP MARGIN" sub="Over 60¢ profit per net dollar!" accent="red" width={510}>
                  <RedPenWrap mode="circle" padY={12} startFrame={12} color="#FFFFFF">
                    61.2%
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="CONSUMER CARD LOANS" sub="Your issuing bank eats defaults!" accent="ink" width={510}>
                  <RedPenWrap mode="underline" padY={10} startFrame={16} color={NBE_SURFACES.ink.accentText}>
                    $0 LOANS
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="PROCESSED PAYMENTS" sub="Pennies per tap × global flood!" accent="light" width={510}>
                  $15.3T
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/card_cutout.png"
                tag="1 · YOUR ISSUING BANK"
                caption="Carries the credit line, funds travel points, and eats unpaid card defaults."
                left={88}
                bottom={84}
                width={556}
              />
              <CutoutSpecimenStrip
                src="media/nbe/tollgate_booth_cutout.png"
                tag="2 · VISA'S DIGITAL TURNSTILE"
                caption="Owns the clearing rail in the middle — $0 consumer card loans on its balance sheet."
                left={682}
                bottom={84}
                width={556}
              />
              <CutoutSpecimenStrip
                src="media/ep29/contactless_terminal_cutout.png"
                tag="3 · PENNIES × 281.3B SWIPES"
                caption="Tiny per-tap assessments compound into $45.9B net revenue and 61.2% GAAP margin."
                right={88}
                bottom={84}
                width={556}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A + S4_B} durationInFrames={S4_C}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={2978}>
              <SafeKicker label="NOT BORING ECONOMICS · EP29 FORENSIC VERDICT" tone="ink" />
              <ForensicStamp
                topLabel="VISA INC. FY26 AUDITED VERDICT"
                text="61.2% · $0 LOANS"
                subLabel="PENNIES PER TAP · $28.1B OPERATING INCOME · ZERO CONSUMER DEBT"
                startFrame={6}
                x={460}
                y={248}
                width={1000}
                rotationDeg={-2.0}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep29/thermal_receipt_cutout.png"
                items={[
                  { label: "GAAP OP MARGIN", value: "61.2% ($28.1B)", accent: true },
                  { label: "CONSUMER LOANS", value: "$0 ON BALANCE SHEET" },
                  { label: "ANNUAL SCALE", value: "281.3B SWIPES / YR", accent: true },
                ]}
                bottom={84}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
