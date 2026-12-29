import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import {
  ContrastPenTag,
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
  MarkerDonutChart,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp29Chapter,
} from "./chapterHelpers";

const CH06 = getEp29Chapter("ch06");
const B1 = getBeat(CH06, "b01_durbin_debit_cap"); // 0..553 (553f)
const B2 = getBeat(CH06, "b02_doj_debit_lawsuit"); // 553..1201 (648f)
const B3 = getBeat(CH06, "b03_courtroom_fight"); // 1201..1788 (587f)
const B4 = getBeat(CH06, "b04_uncapped_credit_gap"); // 1788..2272 (484f)

/** Beat 1 (553f): broll_09 (164f) + cream CutoutStage callout-pin (214f) + ink SplitFlap Reg II (175f). */
const S1_A = 164;
const S1_B = 214;
const S1_C = Math.max(60, B1.durationFrames - S1_A - S1_B); // 175f

/** Beat 2 (648f): broll_12 (164f) + ink EvidenceHighlightCard DOJ (248f) + cream MarkerDonutChart >60% (236f). */
const S2_A = 164;
const S2_B = 248;
const S2_C = Math.max(60, B2.durationFrames - S2_A - S2_B); // 236f

/** Beat 3 (587f): broll_10 (146f) + cream DeskCameraCanvas Timeline (290f) + ink Dual Court Verdict (151f). */
const S3_A = 146;
const S3_B = 290;
const S3_C = Math.max(60, B3.durationFrames - S3_A - S3_B); // 151f

/** Beat 4 (484f): broll_11 (166f) + cream MarkerSplitBar (164f) + crimson HeroMetricCard + CutoutSpecimenStrip (154f). */
const S4_A = 166;
const S4_B = 164;
const S4_C = Math.max(60, B4.durationFrames - S4_A - S4_B); // 154f

/**
 * 4 unique allocated Ch06 daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch05 or Ch07:
 * S1_A(164, broll_09_suspension_bridge) + S2_A(164, broll_12_mall_atrium_day)
 * + S3_A(146, broll_10_hundred_bills_pile) + S4_A(166, broll_11_laptop_phone_desk)
 * = 640f (28.2% of 2272f).
 */
export const brollDurationFrames = 640;

export const Ep29Ch06RegulationThreat: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + 12, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + S2_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + S4_B + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 14, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_durbin_debit_cap (0..553) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_09_suspension_bridge.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · WHY REGULATORS KEEP TARGETING THE TOLL BOOTH"
          badgeText="2010 DURBIN CAP"
          badgeSub="Congress fired the first shot via Regulation II — capping large-bank debit interchange."
          playbackRate={0.9}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gavel_cutout.png"
            label="21¢ + 0.05% CAP"
            sublabel="Large-bank debit ceiling!"
            position="top-right"
            stickerSize={184}
            startFrame={6}
            durationFrames={148}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2961}>
              <SafeKicker label="FEDERAL RESERVE REGULATION II (2010) · DEBIT INTERCHANGE CAP" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/nbe/gavel_cutout.png"
                cutoutWidth={440}
                rotationDeg={-4}
                x={740}
                y={246}
                callouts={[
                  {
                    fromX: 460,
                    fromY: 742,
                    toX: 735,
                    toY: 515,
                    label: "2+ RIVAL RAILS",
                    noteX: 112,
                    noteY: 724,
                    curveOffset: -26,
                    startFrame: 6,
                  },
                  {
                    fromX: 1400,
                    fromY: 742,
                    toX: 1175,
                    toY: 510,
                    label: "21¢+0.05% CAP",
                    noteX: 1412,
                    noteY: 724,
                    curveOffset: 26,
                    startFrame: 16,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/card_cutout.png"
                items={[
                  { label: "REG II DEBIT CAP", value: "21¢ + 0.05% (+1¢ FRAUD)", accent: true },
                  { label: "COVERED ISSUERS", value: "BANKS ≥$10B ASSETS" },
                  { label: "ROUTING MANDATE", value: "≥2 UNAFFILIATED RAILS", accent: true },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A + S1_B} durationInFrames={S1_C}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2962}>
            <SafeKicker label="DURBIN AMENDMENT · DUAL-NETWORK DEBIT ROUTING RULE" tone="red" />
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
                label="LARGE-BANK DEBIT INTERCHANGE · PRE-2010 → REG II CAP"
                fromValue="UNCAPPED"
                toValue="21¢ + 0.05%"
                flipFrame={10}
                flipDuration={12}
                tone="ink"
                width={840}
                fontSize={82}
              />
              <HeroMetricCard tag="MANDATORY ROUTING" sub="Every debit card needs 2+ rails!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={14} color="#FFFFFF">
                  2+ RAILS
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/card_cutout.png"
              items={[
                { label: "STATUTE YEAR", value: "2010 DURBIN AMENDMENT" },
                { label: "DEBIT CAP FORMULA", value: "$0.21 + 0.05% + 1¢", accent: true },
                { label: "MERCHANT CHOICE", value: "COMPETING DEBIT NETWORK", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_doj_debit_lawsuit (553..1201) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={S2_A}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_12_mall_atrium_day.mp4"
          mode="fullbleed"
          kicker="SEPTEMBER 2024 · U.S. JUSTICE DEPARTMENT SUES VISA"
          playbackRate={0.9}
          brightness={1.08}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={1060}
            y={214}
            width={600}
            height={300}
            label=">60% U.S. DEBIT SHARE"
            startFrame={8}
            durationFrames={144}
            seed={2963}
          />
          <ContrastPenTag
            text="DOJ alleges >60% U.S. debit share & >$7B in annual debit fees!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={10}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A} durationInFrames={S2_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={2964}>
              <SafeKicker label="U.S. DOJ v. VISA (S.D.N.Y. · SEP 24, 2024) · DEBIT ANTITRUST SUIT" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="U.S. DEPARTMENT OF JUSTICE · ANTITRUST COMPLAINT (S.D.N.Y.)"
                filingMeta="FILED SEP 24, 2024 · MOTION TO DISMISS DENIED JUN 23, 2025"
                excerptLines={[
                  {
                    text: "Federal prosecutors allege Visa handles over 60% of U.S. debit transactions and collects more than $7 billion in annual U.S. debit fees.",
                    highlightPhrase: "over 60% of U.S. debit",
                    highlightColor: "red",
                    highlightFrame: 4,
                  },
                  {
                    text: "The complaint alleges Visa threatened steep volume penalties whenever banks or tech partners routed payments onto cheaper rival rails — and a federal judge denied Visa's motion to dismiss in June 2025.",
                    highlightPhrase: "denied Visa's motion to dismiss",
                    highlightColor: "red",
                    highlightFrame: 18,
                  },
                ]}
                marginNote="DOJ targets debit exclusivity — Visa denies wrongdoing!"
                x={140}
                y={192}
                width={1640}
                startFrame={-10}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/gavel_cutout.png"
                items={[
                  { label: "ALLEGED DEBIT SHARE", value: ">60% U.S. DEBIT", accent: true },
                  { label: "ANNUAL DEBIT FEES", value: ">$7 BILLION / YR", accent: true },
                  { label: "FEDERAL COURT RULING", value: "MTD DENIED JUN 2025" },
                ]}
                bottom={84}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A + S2_B} durationInFrames={S2_C}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2965}>
            <SafeKicker label="DOJ COMPLAINT BENCHMARK · ALLEGED U.S. DEBIT CONCENTRATION" tone="red" />
            <MarkerDonutChart
              title="ALLEGED U.S. DEBIT SHARE: *>60% VISA* vs RIVALS"
              subtitle="U.S. Department of Justice Sep 2024 antitrust complaint — Visa disputes the government's market definition"
              slices={[
                { label: "Visa Debit Volume (>60% alleged)", value: 62, displayValue: ">60% VISA", isRed: true },
                { label: "Rival Debit Rails (<40% combined)", value: 38, displayValue: "<40% RIVALS" },
              ]}
              centerLabel=">60%"
              centerSub="U.S. DEBIT"
              surface="cream"
              x={88}
              y={182}
              width={1660}
              height={670}
              startFrame={-8}
              seed={2965}
            />
            <SourceBadge
              tag="U.S. DOJ / V FY26 NOTE 20"
              text="Sep 24, 2024 S.D.N.Y. Complaint (>60% U.S. debit, >$7B fees) · MTD Denied Jun 23, 2025"
              right={88}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_courtroom_fight (1201..1788) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_10_hundred_bills_pile.mp4"
          mode="fullbleed"
          kicker="FEDERAL COURTROOM FIGHT · DOJ DEBIT SUIT & MDL 1720"
          badgeText="DUAL LEGAL FRONTS"
          badgeSub="Visa denies wrongdoing — yet federal judges kept both debit and credit merchant cases alive."
          playbackRate={0.92}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/office_stamp_cutout.png"
            label="JUNE 2025 RULING"
            sublabel="Motion to dismiss denied!"
            position="top-right"
            stickerSize={182}
            startFrame={6}
            durationFrames={132}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <DeskCameraCanvas
            worldWidth={2600}
            worldHeight={1480}
            keyframes={[
              { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
              { frame: 105, fx: 1320, fy: 590, zoom: 1.06 },
              { frame: 210, fx: 1560, fy: 640, zoom: 1.04 },
              { frame: 290, fx: 1580, fy: 640, zoom: 1.03 },
            ]}
          >
            <SafeKicker label="SIXTEEN YEARS OF FEDERAL COURTROOM PRESSURE (2010–2026)" tone="red" left={110} top={120} />
            <ThermalReceipt
              header="REGULATORY CASE FILE"
              subHeader="2010 DURBIN → 2026 MDL 1720"
              items={[
                { label: "2010 · DURBIN REG II", price: "21¢ DEBIT CAP" },
                { label: "JUN 2024 · MDL 1720 DEAL", price: "REJECTED" },
                { label: "SEP 2024 · U.S. DOJ SUIT", price: ">60% DEBIT" },
                { label: "JUN 2025 · S.D.N.Y. COURT", price: "MTD DENIED" },
                { label: "JUN 2026 · REVISED MDL", price: "PRELIM OK" },
              ]}
              circleIndex={3}
              circleStartFrame={10}
              printStartFrame={-40}
              x={110}
              y={224}
              width={700}
              rotationDeg={-1.0}
              footer="FED REG II · DOJ S.D.N.Y. · VISA FY26 NOTE 20"
            />
            <PnLStatement
              filingTag="VISA FY26 FORM 10-K · NOTE 20 LEGAL LEDGER"
              title="Courtroom Pressure Timeline (2010 → 2026)"
              period="AUDITED FILINGS"
              unitNote="U.S. LITIGATION"
              valueColLabel="MILESTONE"
              pctColLabel="STATUS"
              rows={[
                {
                  label: "2010 Durbin Reg II (Large-Bank Debit)",
                  value: "21¢ + 0.05%",
                  pct: "ENACTED",
                },
                {
                  label: "Sep 2024 DOJ Debit Monopolization Suit",
                  value: ">$7B Fees",
                  pct: "ACTIVE",
                  highlightRed: true,
                },
                {
                  label: "Jun 2025 Federal Judge Ruling (S.D.N.Y.)",
                  value: "MTD Denied",
                  pct: "PROCEEDS",
                  highlightRed: true,
                },
                {
                  label: "Jun 2026 Revised MDL 1720 Merchant Pact",
                  value: "Prelim OK",
                  pct: "PENDING",
                  highlightRed: true,
                  isTotal: true,
                },
              ]}
              circleRowIndex={3}
              circleStartFrame={22}
              startFrame={-24}
              animateValues={false}
              x={900}
              y={220}
              width={920}
              rotationDeg={0.7}
              footnote="Earlier Mar 2024 MDL 1720 deal rejected Jun 25, 2024; revised pact won preliminary approval Jun 9, 2026."
            />
            <div style={{ position: "absolute", left: 1900, top: 248 }}>
              <HeroMetricCard tag="FY26 LEGAL ACCRUAL" sub="Primarily U.S. MDL 1720 escrow!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={16} color="#FFFFFF">
                  $1.76B
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/gavel_cutout.png"
              tag="NOTE 20 · REVISED MERCHANT SETTLEMENT"
              caption="After a federal judge tossed the March 2024 settlement as too weak, Visa and Mastercard returned with a revised pact winning preliminary approval in June 2026."
              left={900}
              bottom={250}
              width={920}
            />
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B} durationInFrames={S3_C}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2966}>
            <SafeKicker label="TWO COURTS, ONE TARGET · DEBIT MONOPOLY & CREDIT RULES" tone="red" />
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
              <HeroMetricCard tag="DOJ DEBIT CASE" sub="Motion to dismiss denied Jun 2025!" accent="red" width={510}>
                ACTIVE
              </HeroMetricCard>
              <HeroMetricCard tag="MDL 1720 CREDIT" sub="Prior 2024 pact tossed as too weak!" accent="light" width={510}>
                REVISED
              </HeroMetricCard>
              <HeroMetricCard tag="JUNE 2026 STATUS" sub="Preliminary approval granted!" accent="light" width={510}>
                PRELIM OK
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/rubber_stamp_cutout.png"
              tag="DUAL FEDERAL COURTS · DOJ DEBIT SUIT & MDL 1720"
              caption="Visa denies wrongdoing and insists merchants enjoy fierce competition — yet federal judges kept both the DOJ debit suit and revised MDL 1720 settlement moving forward."
              left={88}
              bottom={84}
              width={1744}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_uncapped_credit_gap (1788..2272) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_11_laptop_phone_desk.mp4"
          mode="fullbleed"
          kicker="WHY COURTROOM FIGHTS NEVER STOP · THE UNCAPPED CREDIT GAP"
          playbackRate={0.88}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="U.S. INTERCHANGE RULES"
            unitLabel="GAO-25-107298"
            bars={[
              { label: "Regulated Debit ($100 Sale)", value: 26, displayValue: "21¢ + 0.05%" },
              { label: "Uncapped Credit ($100 Sale)", value: 190, displayValue: "~1.8–2.0%", isRed: true },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={6}
            durationFrames={150}
          />
          <ContrastPenTag
            text="Debit faces a federal cap — U.S. credit interchange stays uncapped!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={8}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2967}>
              <SafeKicker label="THE FEDERAL FEE GAP · CAPPED DEBIT vs UNCAPPED CREDIT" tone="red" />
              <MarkerSplitBar
                title="ON A $100 SWIPE: *21¢ DEBIT CAP* vs *~1.8–2.0% CREDIT*"
                subtitle="Federal Reserve Regulation II caps large-bank debit — U.S. credit card interchange remains completely uncapped (GAO-25-107298)"
                segments={[
                  { label: "Debit Capped (21¢ + 0.05%)", value: 12, displayValue: "21¢ CAP" },
                  { label: "Credit Uncapped (~1.8–2.0%)", value: 88, displayValue: "~1.8–2.0%", isRed: true },
                ]}
                surface="cream"
                x={88}
                y={192}
                width={1744}
                height={430}
                startFrame={-16}
                seed={2967}
              />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 668,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 28,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `2px solid ${NBE_COLORS.ink}`,
                    borderLeft: `8px solid ${NBE_COLORS.ink}`,
                    padding: "16px 24px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: "0.08em" }}>
                    REGULATED DEBIT · DURBIN AMENDMENT (2010)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6 }}>
                    Large-bank debit interchange capped at 21¢ + 0.05% plus 2 required unaffiliated rails.
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `2px solid ${NBE_COLORS.red}`,
                    borderLeft: `8px solid ${NBE_COLORS.red}`,
                    padding: "16px 24px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: "0.08em" }}>
                    UNCAPPED U.S. CREDIT · ZERO FEDERAL CEILING
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6 }}>
                    Premium travel points push ~1.8%–2.0% interchange onto retailers every swipe.
                  </div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/exec_card_cutout.png"
                items={[
                  { label: "U.S. DEBIT RULE", value: "21¢ + 0.05% CEILING" },
                  { label: "U.S. CREDIT RULE", value: "UNCAPPED (~1.8–2.0%)", accent: true },
                  { label: "WHO FUNDS POINTS", value: "MERCHANTS FOOT THE BILL", accent: true },
                ]}
                bottom={72}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A + S4_B} durationInFrames={S4_C}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={2968}>
              <SafeKicker label="THE REWARDS PARADOX · RETAILERS KEEP PRESSING CONGRESS" tone="ink" />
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
                <HeroMetricCard tag="U.S. DEBIT CEILING" sub="Capped by Fed Reg II since 2010!" accent="light" width={510}>
                  21¢ CAP
                </HeroMetricCard>
                <HeroMetricCard tag="U.S. CREDIT INTERCHANGE" sub="Completely uncapped under federal law!" accent="ink" width={510}>
                  <RedPenWrap mode="circle" padY={12} startFrame={12} color="#FF625B">
                    NO CAP
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="TRAVEL REWARDS BILL" sub="Retailers pay when shoppers swipe!" accent="light" width={510}>
                  ~1.8–2.0%
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/exec_card_cutout.png"
                tag="GAO-25-107298 · WHY THE TOLL LANE STAYS IN COURT"
                caption="Every swipe of a premium travel rewards card pushes uncapped interchange onto retailers — keeping Congress and federal courts pressing to pry open the toll lane."
                left={88}
                bottom={84}
                width={1744}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
