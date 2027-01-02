import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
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
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PaymentRailFeeSplitBoard } from "../../../components/nbe/PaymentRailFeeSplitBoard";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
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

const CH04 = getEp42Chapter("ch04"); // 2300f (76.7s)
const B1 = getBeat(CH04, "b01_blind_spot_question"); // 0..432 (432f)
const B2 = getBeat(CH04, "b02_senate_smoking_gun"); // 432..823 (391f)
const B3 = getBeat(CH04, "b03_split_budget_leak"); // 823..1267 (444f)
const B4 = getBeat(CH04, "b04_unit_cost_stack"); // 1267..1739 (472f)
const B5 = getBeat(CH04, "b05_hidden_transfer"); // 1739..2300 (561f)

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

const S1 = sliceWithLead(B1, 150); // [150, 94, 94, 94] = 432f
const S2 = sliceWithLead(B2, 150); // [150, 121, 120] = 391f
const S3 = sliceSubShots(B3, 135); // [111, 111, 111, 111] = 444f
const S4 = sliceWithLead(B4, 150); // [150, 108, 107, 107] = 472f
const S5 = sliceWithLead(B5, 150); // [150, 103, 103, 103, 102] = 561f

/**
 * Disjoint single-mount fullbleed daylight B-roll clips for Ep42Ch04 (4 clips x 150f = 600f, 26.09% of 2300f):
 * S1[0](150f, 03) + S2[0](150f, 15) + S4[0](150f, 01) + S5[0](150f, 02) = 600f.
 */
export const brollDurationFrames = 600;

export const Ep42Ch04: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 8, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + S5[1].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B5.startFrame + S5[4].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B5.startFrame + S5[4].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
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
        bgmOutroVol={0.32}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B5.startFrame - 12, endFrame: B5.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_blind_spot_question (0..432) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_03_card_payment.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="THE MERCHANT PARADOX · EVERY TAP CARRIES A VISA OR MASTERCARD TOLL"
          badgeText="BROKE BY FRIDAY"
          badgeSub="If a corner grocery store sold cash at par with free shipping, swipe fees would sink it fast."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={1040}
            y={214}
            width={760}
            height={110}
            label="MERCHANTS PAY ~1.9%–3% EVERY SWIPE"
            color={NBE_COLORS.red}
            startFrame={8}
            durationFrames={132}
            seed={4260}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4261}>
              <SafeKicker label="PRIVATE MERCHANT VS. FEDERAL AGENCY · WHY THE MINT DIDN'T BLOW UP" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="CORNER GROCER · PAYS SWIPE FEE"
                leftValue={98.1}
                leftPrefix="$"
                leftDecimals={2}
                leftSub="Sells $100 cash at par → nets $98.10 after ~1.9% card fee — broke by Friday"
                unitCount={30}
                unitShape="card"
                rightEyebrow="U.S. MINT · RECEIVES FULL PAR"
                rightStat="$100.00"
                rightSub="Agency ledger gets credited 100% face value — swipe fee billed elsewhere"
                rightCutoutSrc="media/nbe/card_cutout.png"
                startFrame={-10}
                slamFrame={14}
                x={88}
                y={178}
                width={1744}
                height={620}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/mint_scale_cutout.png"
                items={[
                  { label: "CORNER GROCER ($100)", value: "NETS ~$98.10 (BLEEDS)" },
                  { label: "U.S. MINT ($100)", value: "CREDITED $100.00 PAR", accent: true },
                  { label: "MISSING FEE BILL", value: "SENT TO ANOTHER BUCKET" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4262}>
            <SafeKicker label="BASIC RETAIL ARITHMETIC · SELLING CASH ON PLASTIC CANNOT SURVIVE" tone="red" />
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
              <HeroMetricCard tag="01 · VISA / MC FEE" sub="Paid by private merchants" accent="light" width={510} startFrame={-12}>
                1%–3% FEE
              </HeroMetricCard>
              <HeroMetricCard tag="02 · FREE DELIVERY" sub="Heavy 4.5-lb metal parcels" accent="light" width={510} startFrame={-12}>
                $0 CHARGE
              </HeroMetricCard>
              <HeroMetricCard tag="03 · PRIVATE SHOP" sub="Selling cash at par on cards" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  INSOLVENT
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/card_cutout.png"
              tag="CARD NETWORKS NEVER WORK FOR FREE"
              caption="Every tap pays interchange to the issuing bank and network fees to Visa or Mastercard."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="SO HOW DID THE MINT LAST 3 YEARS?"
              caption="The answer surfaced under oath in a June 16, 2010 U.S. Senate hearing."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gavel_cutout.png"
              items={[
                { label: "NORMAL STORE MARGIN", value: "WIPED OUT BY SWIPE FEE" },
                { label: "MINT CHECKOUT", value: "RAN 2008 – JULY 2011", accent: true },
                { label: "THE SMOKING GUN", value: "S. HRG. 111-845 (2010)" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4263}>
            <SafeKicker label="THE HIDDEN TOLL · SOMEONE ALWAYS PAYS THE SWIPE FEE" tone="red" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/nbe/card_cutout.png"
              backgroundWord="SWIPE FEE"
              x={88}
              y={136}
              width={1744}
              height={590}
              cutoutWidth={440}
              rotationDeg={-3}
              startFrame={-10}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 236,
                backgroundColor: NBE_COLORS.ink,
                borderLeft: `9px solid ${NBE_COLORS.red}`,
                padding: "16px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 27, fontStyle: "italic", fontWeight: 700, color: "#FAFAF7" }}>
                Visa and Mastercard did not waive fees for the U.S. Mint — Washington just routed the bill elsewhere.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                FOLLOW THE SENATE RECORD
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gavel_cutout.png"
              items={[
                { label: "MERCHANT REALITY", value: "FEE DEDUCTED AT SETTLEMENT" },
                { label: "FEDERAL QUIRK", value: "AGENCY CREDITED AT PAR", accent: true },
                { label: "WHO GOT BILLED", value: "TREASURY GENERAL FUND" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_senate_smoking_gun (432..823) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep42/broll/broll_15_accounting_calc.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="SWORN SENATE TESTIMONY · JUNE 16, 2010 (S. HRG. 111-845)"
            badgeText="S. HRG. 111-845"
            badgeSub="Treasury officials named U.S. Mint coin sales while explaining a bizarre accounting quirk."
            brightness={1.06}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4264}>
            <SafeKicker label="PRIMARY CONGRESSIONAL RECORD · SENATE HEARING S. HRG. 111-845" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="U.S. SENATE HEARING · S. HRG. 111-845 · JUNE 16, 2010"
              filingMeta="TREASURY FINANCIAL MANAGEMENT SERVICE · SWORN TESTIMONY ON FEDERAL CARD FEES"
              excerptLines={[
                {
                  text: "Treasury officials explicitly cited \"the U.S. Mint for coin sales\" when detailing how federal agencies accept credit cards online.",
                  highlightPhrase: "\"the U.S. Mint for coin sales\"",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "Under federal accounting rules, for every $100 swiped on an agency website, the collecting agency is credited $100 at full face value — while Treasury's General Fund is billed the card fee separately.",
                  highlightPhrase: "credited $100 at full face value",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
              ]}
              marginNote="The smoking gun!"
              x={116}
              y={184}
              width={1688}
              rotationDeg={-0.6}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gavel_cutout.png"
              items={[
                { label: "HEARING RECORD", value: "S. HRG. 111-845 (JUN 16, 2010)" },
                { label: "AGENCY NAMED", value: "U.S. MINT FOR COIN SALES", accent: true },
                { label: "AGENCY CREDIT / $100", value: "$100.00 FULL PAR" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4265}>
            <SafeKicker label="THE AGENCY SCREEN ILLUSION · FULL FACE VALUE ON EVERY SWIPE" tone="red" />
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
                label="MINT LEDGER CREDIT PER $100"
                fromValue="$98.10?"
                toValue="$100.00"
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
                  HOW FEDERAL SETTLEMENT HID THE BLEED
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
                  THE MINT SAW $100 IN — ZERO FEE DEDUCTED
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32 }}>
                  Because the agency was credited full par on every credit card order, the Mint&apos;s own coin dashboard never flashed a swipe-fee deficit.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/gavel_cutout.png"
              tag="ON THE RECORD (JUNE 16, 2010)"
              caption="Treasury testified that federal card fees cost $116M across $8.6B in FY09 collections."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/office_stamp_cutout.png"
              tag="SEPARATE TREASURY BUCKET"
              caption="Card processing charges hit a permanent General Fund appropriation instead of the Mint."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_wheel_cutout.png"
              items={[
                { label: "MINT CREDIT / $100", value: "+$100.00 PAR" },
                { label: "FY09 FED CARD FEE AVG", value: "1.9% (GEN. FUND)", accent: true },
                { label: "FY09 TOTAL FED CARD BILL", value: "$116M ON $8.6B" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_split_budget_leak (823..1267) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4266}>
              <SafeKicker label="THE SPLIT-BUDGET LEAK · ONE $100 SWIPE, TWO SEPARATE FEDERAL BUCKETS" tone="red" />
              <MarkerFlowDiagram
                title="HOW *$100 SWIPED* SPLIT BETWEEN *THE MINT* AND *TREASURY'S GENERAL FUND*"
                subtitle="Senate Hearing S. Hrg. 111-845 (Jun 16, 2010): Agency receives $100 par while Treasury General Fund pays avg 1.9% fee"
                layout="triangle"
                surface="ink"
                x={88}
                y={170}
                width={1744}
                height={545}
                startFrame={-10}
                seed={4266}
                nodes={[
                  { id: "swipe", label: "$100 CARD SWIPE", sub: "usmint.gov Direct Ship" },
                  { id: "mint", label: "U.S. MINT: +$100 PAR", sub: "Full face value credited" },
                  { id: "treasury", label: "TREASURY GEN. FUND: -1.9%", sub: "Billed card fee separately", isRed: true },
                ]}
                edges={[
                  { from: "swipe", to: "mint", label: "100% Face Value" },
                  { from: "swipe", to: "treasury", label: "Avg 1.9% Fee", isRed: true },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/vault_wheel_cutout.png"
                items={[
                  { label: "BUCKET A (U.S. MINT)", value: "+$100.00 FULL PAR" },
                  { label: "BUCKET B (GEN. FUND)", value: "-$1.90 AVG FEE (1.9%)", accent: true },
                  { label: "MINT VISIBILITY", value: "ZERO SWIPE PENALTY" },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4267}>
            <SafeKicker label="TWO LEDGERS · WHY THE MINT NEVER SAW THE CARD PENALTY" tone="red" />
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
                    LEDGER 01 · U.S. MINT COIN ACCOUNT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>
                    +$100.00 PAR
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 14 }}>
                    Every online $100 swipe showed up as $100.00 collected — making Direct Ship look like clean face-value distribution on the Mint&apos;s own screen.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>ZERO INTERCHANGE DEDUCTION</span>
                  <Img src={staticFile("media/ep42/dollar_coin_cutout.png")} style={{ width: 80, height: 66, objectFit: "contain" }} />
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
                    LEDGER 02 · TREASURY GENERAL FUND
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      -1.9% AVG FEE
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.32, marginTop: 14 }}>
                    Treasury&apos;s General Fund paid the card networks separately — absorbing Visa and Mastercard fees across $8.6B in FY09 federal card volume.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>20% OF COLLECTION COSTS</span>
                  <Img src={staticFile("media/nbe/marble_bank_cutout.png")} style={{ width: 80, height: 66, objectFit: "contain" }} />
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/card_cutout.png"
              items={[
                { label: "REVENUE COLLECTOR", value: "U.S. MINT (+$100 PAR)" },
                { label: "FEE PAYER", value: "TREASURY GENERAL FUND", accent: true },
                { label: "INCENTIVE FLAW", value: "SPLIT-BUDGET BLIND SPOT" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4268}>
            <SafeKicker label="FY09 FEDERAL INTERCHANGE BENCHMARK · TREASURY SENATE TESTIMONY" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <EditorialBarChart
                title="FEDERAL CREDIT-CARD FEES AVERAGED *1.9%* — AND HIGHER ON *ONLINE REWARDS*"
                subtitle="S. Hrg. 111-845 (Jun 16, 2010): $116M paid on $8.6B FY09 federal card volume (20% of federal collection costs)"
                rows={[
                  {
                    label: "Visa / Mastercard Federal Floor",
                    value: 1.0,
                    displayValue: "1.0%",
                    note: "Lower bound for standard non-rewards cards",
                  },
                  {
                    label: "FY09 Federal Credit-Card Average",
                    value: 1.9,
                    displayValue: "1.9% AVG",
                    isRed: true,
                    note: "Sworn Treasury FY09 average across federal collections",
                  },
                  {
                    label: "Online Rewards Card Upper Range",
                    value: 3.0,
                    displayValue: "Up to 3%",
                    note: "Card-not-present rewards cards cost more per swipe",
                  },
                ]}
                maxValue={3.5}
                surface="ink"
                framed={false}
                width={1744}
                height={535}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={4268}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gavel_cutout.png"
              items={[
                { label: "FY09 FEDERAL AVG", value: "1.9% CREDIT-CARD FEE", accent: true },
                { label: "VISA / MC RANGE", value: "1.0% TO 3.0%" },
                { label: "SHARE OF COLLECT. COST", value: "20% ($116M / FY09)" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4269}>
            <SafeKicker label="THE STRUCTURAL SEAM · SPLIT WHO COLLECTS FROM WHO PAYS" tone="ink" />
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
              <HeroMetricCard tag="01 · MINT SCREEN" sub="Credited 100% face value" accent="light" width={510} startFrame={-12}>
                $100 PAR
              </HeroMetricCard>
              <HeroMetricCard tag="02 · GEN. FUND BILL" sub="FY09 avg federal card fee" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  -1.9%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="03 · RESULT" sub="No red flag on Mint ledger" accent="light" width={510} startFrame={-12}>
                BLIND SPOT
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/office_stamp_cutout.png"
              tag="NOW STACK THE FULL PUBLIC TAB PER $1,000 LOOP"
              caption="Card swipe fees were only layer one — add parcel postage and variable brass minting to see the real bleed."
              left={88}
              bottom={242}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep42/coin_box_cutout.png"
              items={[
                { label: "LAYER 1", value: "TREASURY CARD FEE (-$19)" },
                { label: "LAYER 2", value: "4-BOX POSTAGE (-$50*)" },
                { label: "LAYER 3", value: "MINTING 1,000 COINS (-$150)", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_unit_cost_stack (1267..1739) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_01_hands_cash.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="UNIT ECONOMICS OF ONE $1,000 LOOP · FOUR HEAVY BOXES TO YOUR PORCH"
          badgeText="IT BLED CASH"
          badgeSub="Your card earned $20 while Treasury paid ~$19 in swipe fees plus free shipping and stamping."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4270}>
              <SafeKicker label="THE $1,000 UNIT COST STACK · PRIVATE GAIN VS. PUBLIC BLEED" tone="red" />
              <MarkerWaterfallChart
                title="ONE *$1,000 LOOP*: *+$20* FOR YOU VS. *-$19 FEE*, *-$50* SHIP*, *-$150* MINTING"
                subtitle="Per 4 boxes (17.86 lbs): 2% cardholder reward vs. 1.9% Treasury fee, Nov '11 postage benchmark ($12.50/box*), and 15¢/coin stamping"
                steps={[
                  { label: "Cardholder (2%)", delta: 20, displayValue: "+$20", kind: "start" },
                  { label: "Treasury Fee", delta: -19, displayValue: "-$19", kind: "negative", isRed: true },
                  { label: "4-Box Ship*", delta: -50, displayValue: "-$50*", kind: "negative", isRed: true },
                  { label: "Minting (15¢)", delta: -150, displayValue: "-$150", kind: "negative", isRed: true },
                  { label: "Public Tab*", delta: -219, displayValue: "-$219*", kind: "total", isRed: true },
                ]}
                surface="cream"
                x={88}
                y={172}
                width={1744}
                height={572}
                startFrame={-10}
                seed={4270}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep42/coin_box_cutout.png"
                items={[
                  { label: "CARDHOLDER GAIN", value: "+$20 (2% MILES)" },
                  { label: "TREASURY CARD FEE", value: "-$19 (1.9% AVG)", accent: true },
                  { label: "SHIP* + MINTING", value: "-$50* + -$150 (ZERO CIRC.)" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4271}>
            <SafeKicker label="THE PUBLIC TAB RECEIPT · EVERY $1,000 CYCLE DELIVERED TO YOUR PORCH" tone="red" />
            <ThermalReceipt
              header="TAXPAYER TAB PER $1,000"
              subHeader="4 BOXES · 1,000 COINS · 17.86 LBS BRASS"
              x={108}
              y={176}
              width={628}
              rotationDeg={-1.6}
              scale={0.95}
              printStartFrame={-18}
              framesPerLine={4}
              circleIndex={3}
              circleStartFrame={8}
              items={[
                { label: "TREASURY SWIPE FEE (1.9%)", price: "-$19.00", sublabel: "FY09 federal avg · General Fund" },
                { label: "4-BOX POSTAGE BENCHMARK*", price: "-$50.00*", sublabel: "Nov '11 fee set $12.50/box (5%)" },
                { label: "VARIABLE MINTING (15¢/EA)", price: "-$150.00", sublabel: "GAO-11-281 · zero circulation payoff" },
                { label: "PRIVATE CARDHOLDER MILES", price: "+$20.00", sublabel: "Subsidized by public & bank costs" },
              ]}
              footer="*NOV 15, 2011 MINT POSTAGE FEE BENCHMARK"
            />
            <div
              style={{
                position: "absolute",
                left: 794,
                right: 88,
                top: 184,
                backgroundColor: "#181B22",
                border: "3px solid rgba(250,250,247,0.26)",
                borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                padding: "30px 36px",
                color: "#FAFAF7",
                minHeight: 454,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  NEGATIVE PUBLIC RETURN ON EVERY BOX
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 72, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 14 }}>
                  +$20 MILES →{" "}
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                    IT BLED CASH
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.34, marginTop: 18 }}>
                  Because those coins bounced straight to bank vaults instead of replacing paper bills, taxpayers absorbed card fees, heavy parcel shipping, and stamping costs with zero seigniorage payoff.
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(250,250,247,0.24)", paddingTop: 16 }}>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>ZERO CIRCULATION PAYOFF</span>
                <Img src={staticFile("media/nbe/mint_scale_cutout.png")} style={{ width: 92, height: 76, objectFit: "contain" }} />
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep42/dollar_coin_cutout.png"
              items={[
                { label: "TREASURY CARD FEE", value: "-$19 / $1,000" },
                { label: "SHIPPING BENCHMARK*", value: "-$50* / $1,000" },
                { label: "VARIABLE MINTING", value: "-$150 / $1,000", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4272}>
            <SafeKicker label="THE ASYMMETRY RATIO · TINY PRIVATE REBATE, MASSIVE PUBLIC OVERHEAD" tone="red" />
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
              <HeroMetricCard tag="01 · CARDHOLDER (2%)" sub="Cash back or airline miles" accent="light" width={510} startFrame={-12}>
                +$20
              </HeroMetricCard>
              <HeroMetricCard tag="02 · TREASURY FEE" sub="FY09 1.9% federal avg" accent="ink" width={510} startFrame={-12}>
                -$19
              </HeroMetricCard>
              <HeroMetricCard tag="03 · SHIP* + MINTING" sub="$50* parcel + $150 stamping" accent="red" width={510} startFrame={-12}>
                -$200*
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep42/coin_box_cutout.png"
              tag="POSTAGE BENCHMARK FOOTNOTE*"
              caption="When the Mint finally ended free shipping on Nov 15, 2011, it priced parcel delivery at $12.50/box ($50 per $1,000)."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/mint_scale_cutout.png"
              tag="VARIABLE STAMPING COST (GAO-11-281)"
              caption="Minting 1,000 brass coins cost ~$150 — justified only if coins replaced paper bills for 30 years."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/card_cutout.png"
              items={[
                { label: "PRIVATE GAIN", value: "+$20 PER $1,000" },
                { label: "SWIPE FEE ALONE", value: "-$19 (1.9% AVG)", accent: true },
                { label: "SCALE ACROSS $284M", value: "~$5.4M IMPLIED FEES" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_hidden_transfer (1739..2300) ==================== */}
      <Sequence from={B5.startFrame + S5[0].startFrame} durationInFrames={S5[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_02_one_dollar_bills.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="SCALING THE SWIPE FEE · 1.9% APPLIED ACROSS $284 MILLION SHIPPED"
          badgeText="~$5.4M IMPLIED"
          badgeSub="Free flights weren't conjured from thin air — every mile was an invisible public transfer."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="IMPLIED INTERCHANGE TAB"
            unitLabel="1.9% AVG"
            bars={[
              { label: "Direct Ship Volume", value: 284, displayValue: "$284M" },
              { label: "Implied Card Fees Only", value: 64, displayValue: "~$5.4M", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={135}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[1].startFrame} durationInFrames={S5[1].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4273}>
              <SafeKicker label="FEDERAL RAIL FEE SPLIT · 1.9% INTERCHANGE × $284M DIRECT SHIP" tone="red" />
              <div style={{ position: "absolute", left: 180, top: 178 }}>
                <PaymentRailFeeSplitBoard
                  sourceTag="SENATE HEARING S. HRG. 111-845 · U.S. MINT DIRECT SHIP ($284M)"
                  modelBadge="SPLIT-BUDGET RAIL"
                  headline="Federal 1.9% Swipe Fee: *~$5.4M* Implied on *$284M*"
                  swipeTicketLabel="$1,000 COIN ORDER"
                  swipeTotalFee="-$19.00 GEN. FUND (1.9%)"
                  leftStageTitle="1. WHO PAID ON EVERY $1,000 SWIPE"
                  rightStageTitle="2. 1.9% × $284M = IMPLIED TAB"
                  conduitTop="$284M VOLUME"
                  conduitBottom="260,794 ORDERS"
                  slices={[
                    {
                      party: "ISSUING BANK (REWARDS)",
                      role: "Funded 2% miles & points",
                      amountLabel: "~$15.00",
                      sharePct: 79,
                      riskTag: "PRIVATE REWARDS",
                    },
                    {
                      party: "ACQUIRER / PROCESSOR",
                      role: "Federal gateway settlement",
                      amountLabel: "~$2.70",
                      sharePct: 14,
                      riskTag: "PROCESSING CUT",
                    },
                    {
                      party: "CARD NETWORK TOLL",
                      role: "Visa / Mastercard routing",
                      amountLabel: "~$1.30",
                      sharePct: 7,
                      riskTag: "ZERO LOANS",
                      isNetwork: true,
                    },
                  ]}
                  scaleRows={[
                    {
                      label: "DIRECT SHIP VOLUME (TO JUL 2011)",
                      value: "$284M",
                      sub: "260,794 orders · 32,150 buyers ($8,834 avg)",
                    },
                    {
                      label: "FY09 FEDERAL CREDIT-CARD AVG",
                      value: "1.9%",
                      sub: "S. Hrg. 111-845 · $116M paid across $8.6B",
                    },
                    {
                      label: "IMPLIED INTERCHANGE FEES ALONE",
                      value: "~$5.4M",
                      sub: "Before free parcel postage or 15¢/coin minting",
                      accent: true,
                    },
                  ]}
                  summaryMetrics={[
                    { label: "MINT CREDIT / $100", value: "$100.00", sub: "Full par credited to Mint" },
                    { label: "TREASURY BILL", value: "1.9% AVG", sub: "General Fund paid card fee" },
                    { label: "IMPLIED CARD TAB", value: "~$5.4M", sub: "No standalone OIG audit", isRed: true },
                  ]}
                  stampLabel="INVISIBLE TRANSFER"
                  stampSub="BEFORE SHIP & MINT"
                  footerLeft="Implied estimate applying Treasury's 1.9% FY09 avg across $284M (no standalone OIG Direct Ship cost audit)"
                  footerRight="S. HRG. 111-845 · NUMISMATIC NEWS"
                  leftCutoutSrc="media/nbe/contactless_terminal_cutout.png"
                  rightCutoutSrc="media/nbe/card_cutout.png"
                  width={1560}
                  startFrame={-12}
                  stampFrame={18}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B5.startFrame + S5[2].startFrame} durationInFrames={S5[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4274}>
            <SafeKicker label="THE IMPLIED INTERCHANGE TAB · BEFORE POSTAGE OR MINTING" tone="red" />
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
              <HeroMetricCard tag="01 · DIRECT SHIP VOL" sub="Thru Jul 22, 2011 card ban" accent="light" width={510} startFrame={-12}>
                $284M
              </HeroMetricCard>
              <HeroMetricCard tag="02 · FED CARD AVG" sub="FY09 Treasury testimony" accent="light" width={510} startFrame={-12}>
                1.9% AVG
              </HeroMetricCard>
              <HeroMetricCard tag="03 · IMPLIED FEES" sub="Swipe fees alone (pre-ship)" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  ~$5.4M
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/card_cutout.png"
              tag="CONSERVATIVE BASELINE ESTIMATE"
              caption="No standalone OIG Direct Ship cost audit was published; 1.9% × $284M implies ~$5.4M in swipe fees alone."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/vault_wheel_cutout.png"
              tag="EXCLUDES POSTAGE, MINTING & STORAGE"
              caption="That ~$5.4M covers only card interchange — before free parcel delivery, brass stamping, or vault storage."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/boarding_pass_cutout.png"
              items={[
                { label: "DIRECT SHIP BASE", value: "$284 MILLION" },
                { label: "IMPLIED CARD FEES", value: "~$5.4M (AT 1.9%)", accent: true },
                { label: "POSTAGE & MINTING", value: "ON TOP OF $5.4M" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[3].startFrame} durationInFrames={S5[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4275}>
            <SafeKicker label="NO FREE LUNCH · WHERE EVERY 'FREE' AIRLINE MILE ACTUALLY CAME FROM" tone="red" />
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
                    THE MYTH
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>
                    &quot;FREE&quot; FLIGHTS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 14 }}>
                    Miles looked like magic points conjured out of thin air because buyers saw $0 net cash leave checking.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>ZERO ECONOMIC VALUE CREATED</span>
                  <Img src={staticFile("media/nbe/boarding_pass_cutout.png")} style={{ width: 84, height: 66, objectFit: "contain" }} />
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
                    THE REALITY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      PUBLIC TRANSFER
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.32, marginTop: 14 }}>
                    Every airline mile was an invisible wealth transfer straight from federal taxpayers and commercial banks into private rewards accounts.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>TAXPAYERS &amp; BANKS PAID</span>
                  <Img src={staticFile("media/nbe/marble_bank_cutout.png")} style={{ width: 82, height: 66, objectFit: "contain" }} />
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep42/coin_box_cutout.png"
              items={[
                { label: "WINNERS", value: "32,150 REWARD CARDHOLDERS" },
                { label: "FUNDERS", value: "TAXPAYERS & BANKS", accent: true },
                { label: "NEXT PROBLEM", value: "WHERE DID THE COINS GO?" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[4].startFrame} durationInFrames={S5[4].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4276}>
              <SafeKicker label="WORSE STILL · THOSE SHIPPED COINS NEVER STAYED IN CIRCULATION" tone="ink" />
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
                <HeroMetricCard tag="01 · IMPLIED FEES" sub="Treasury Gen. Fund (1.9%)" accent="light" width={510} startFrame={-12}>
                  ~$5.4M
                </HeroMetricCard>
                <HeroMetricCard tag="02 · CIRCULATION" sub="Returned straight to banks" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    BOOMERANG
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="03 · NEXT CHAPTER" sub="1.4B idle coins in Fed vaults" accent="light" width={510} startFrame={-12}>
                  VAULT GLUT
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/vault_wheel_cutout.png"
                tag="UP NEXT · CH05: THE BOOMERANG VAULT GLUT"
                caption="Follow the physical coins from Mint loading docks onto porches, across bank tellers, and straight into fortified Federal Reserve vaults."
                left={88}
                bottom={242}
                width={1744}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep42/dollar_coin_cutout.png"
                items={[
                  { label: "SPLIT-BUDGET LEAK", value: "MINT PAR / TREASURY FEE" },
                  { label: "IMPLIED CARD TAB", value: "~$5.4M ON $284M", accent: true },
                  { label: "UP NEXT", value: "CH05 · BOOMERANG VAULT GLUT" },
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
