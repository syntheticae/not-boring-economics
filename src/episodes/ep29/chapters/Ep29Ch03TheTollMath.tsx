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
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_SURFACES } from "../../../design/tokens";
import { PaymentRailFeeSplitBoard } from "../../../components/nbe/PaymentRailFeeSplitBoard";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp29Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp29Chapter("ch03");
const B1 = getBeat(CH03, "b01_hundred_dollar_tap"); // 0..466 (466f)
const B2 = getBeat(CH03, "b02_four_party_split"); // 466..1018 (552f)
const B3 = getBeat(CH03, "b03_visa_tiny_sliver"); // 1018..1329 (311f)
const B4 = getBeat(CH03, "b04_scale_explosion"); // 1329..2009 (680f)

const S1 = sliceSubShots(B1, 136); // [117, 117, 116, 116]
const S2 = sliceSubShots(B2, 136); // [111, 111, 110, 110, 110]
const S3 = sliceSubShots(B3, 136); // [104, 104, 103]
const S4 = sliceSubShots(B4, 136); // [136, 136, 136, 136, 136]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch02 or Ch04:
 * S1[0](117, broll_11_laptop_phone_desk) + S1[3](116, broll_12_mall_atrium_day)
 * + S2[4](110, broll_13_keys_contract_desk) + S3[1](104, broll_15_office_atrium_walk, startFrom=45)
 * + S4[0](136, broll_14_skyscrapers_day)
 * = 583f (29.0% of 2009f).
 */
export const brollDurationFrames = 583;

export const Ep29Ch03TheTollMath: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 18, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[3].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[4].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 12, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_hundred_dollar_tap (0..466) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_11_laptop_phone_desk.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="CHAPTER 03 · INSIDE A $100 SWIPE: WHERE THE $2.30 GOES"
          badgeText="$100.00 NEIGHBORHOOD TAP"
          badgeSub="Follow every cent deducted when you tap your credit card for $100 at a neighborhood shop."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep29/contactless_terminal_cutout.png"
            label="$100.00 CREDIT TAP"
            sublabel="Store loses ~$2.30!"
            position="top-right"
            stickerSize={192}
            startFrame={8}
            durationFrames={100}
            seed={2935}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2936}>
            <SafeKicker label="CHECKOUT RECEIPT AUDIT · TYPICAL U.S. CREDIT CARD FEE" tone="red" />
            <ThermalReceipt
              header="NEIGHBORHOOD SHOP RECEIPT"
              subHeader="$100.00 CREDIT SALE · FED / NILSON BENCHMARK"
              items={[
                { label: "Customer Card Tap", price: "$100.00", sublabel: "U.S. credit card purchase" },
                { label: "Merchant Discount (MDR)", price: "-$2.30", sublabel: "~2.0%–2.3% typical fee" },
                { label: "Net Merchant Deposit", price: "$97.70", sublabel: "Deposited to shop bank" },
                { label: "Logo Blamed By Owner", price: "VISA", sublabel: "Staring at the wrong slice" },
              ]}
              footer="$100.00 CREDIT SALE → -$2.30 MERCHANT FEE"
              circleIndex={1}
              circleStartFrame={12}
              x={104}
              y={180}
              width={660}
              printStartFrame={-18}
              framesPerLine={4}
            />
            <div style={{ position: "absolute", left: 836, top: 204, width: 996 }}>
              <HeroMetricCard
                tag="TYPICAL MERCHANT FEE"
                sub="~2.3% deducted on a $100 credit tap!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={10}>
                  -$2.30
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/red_storefront_cutout.png"
              tag="WHY STORE OWNERS HATE CARD FEES"
              caption="Merchants lose roughly $2.30 per $100 credit sale and blame the Visa logo — missing who actually takes ~80%."
              right={88}
              bottom={156}
              width={996}
            />
            <SourceBadge
              tag="KC FED · GAO · NILSON"
              text="U.S. Credit MDR ~2.0%–2.3% (~$2.30 per $100 Sale)"
              right={88}
              bottom={76}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2937}>
            <SafeKicker label="FEDERAL RESERVE & U.S. GAO BENCHMARKS · WRONG TARGET" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="KANSAS CITY FED & U.S. GAO (GAO-25-107298 · APRIL 2025)"
              filingMeta="INDEPENDENT U.S. PAYMENT CARD INTERCHANGE AUDIT"
              excerptLines={[
                {
                  text: "U.S. merchants pay an average of roughly 2.0% to 2.3% ($2.00 to $2.30) on a typical $100 credit card transaction.",
                  highlightPhrase: "$2.00 to $2.30",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Around 80% to 90% of total card processing costs flow straight to the shopper's issuing bank as interchange — not Visa.",
                  highlightPhrase: "80% to 90% of total card processing costs",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Merchants curse Visa — staring at the wrong slice!"
              x={140}
              y={192}
              width={1540}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep29/thermal_receipt_cutout.png"
              items={[
                { label: "TOTAL MERCHANT FEE", value: "~$2.30 PER $100" },
                { label: "ISSUER BANK INTERCHANGE", value: "~80%–90% OF FEE", accent: true },
                { label: "VISA NETWORK SLICE", value: "JUST PENNIES (~14¢)", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_12_mall_atrium_day.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="MERCHANT ANGER · STARING AT THE WRONG SLICE"
          badgeText="WRONG LOGO ON THE PLASTIC"
          badgeSub="Store owners curse the Visa badge at checkout — yet Visa collects only a sliver of that $2.30 charge."
          brightness={1.1}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={480}
            y={220}
            width={960}
            height={340}
            label="TRACE THE FOUR-PARTY RAIL TO SEE WHERE $2.30 LANDS"
            startFrame={10}
            durationFrames={98}
            seed={2938}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_four_party_split (466..1018) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2939}>
              <SafeKicker label="THE FOUR-PARTY PAYMENT RAIL · FOLLOW THE $2.30 FEE" tone="red" />
              <MarkerFlowDiagram
                title="INSIDE THE *FOUR-PARTY* CARD RAIL"
                subtitle="How a $100 credit tap routes across shopper, store acquirer, VisaNet switch, and issuing bank"
                layout="horizontal"
                surface="cream"
                nodes={[
                  { id: "r1", label: "SHOPPER", sub: "$100 credit tap" },
                  { id: "r2", label: "ACQUIRER", sub: "~$0.36 processor" },
                  { id: "r3", label: "VISANET", sub: "~$0.14 rail toll", isRed: true },
                  { id: "r4", label: "ISSUER BANK", sub: "~$1.80 + all risk" },
                ]}
                edges={[
                  { from: "r1", to: "r2", label: "$100 Sale" },
                  { from: "r2", to: "r3", label: "Route", isRed: true },
                  { from: "r3", to: "r4", label: "Auth + Risk" },
                ]}
                x={88}
                y={178}
                width={1744}
                height={460}
                startFrame={-24}
                seed={2939}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/card_cutout.png"
                items={[
                  { label: "ISSUING BANK CUT", value: "~$1.80 (INTERCHANGE)" },
                  { label: "STORE ACQUIRER CUT", value: "~$0.36 (SETTLEMENT)" },
                  { label: "VISA NETWORK TOLL", value: "~$0.14 ($0 LOANS)", accent: true },
                ]}
                bottom={72}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2940}>
            <SafeKicker label="THE BIGGEST SLICE · YOUR ISSUING BANK TAKES ~$1.80" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="YOUR ISSUING BANK · INTERCHANGE"
              leftValue={1.8}
              leftPrefix="$"
              leftDecimals={2}
              leftSub="Grabs ~80% of the $2.30 fee — to fund cash-back points & absorb defaults"
              unitCount={30}
              unitShape="coin"
              rightEyebrow="VISA · BASELINE ASSESSMENT"
              rightStat="~$0.14"
              rightSub="Baseline network toll (~13–14 bps) — carrying $0 cardholder debt!"
              rightCutoutSrc="media/nbe/tollgate_booth_cutout.png"
              startFrame={0}
              slamFrame={12}
              x={88}
              y={184}
              width={1744}
              height={630}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "BANK INTERCHANGE", value: "~$1.80 (~78%–80%)" },
                { label: "BANK OBLIGATIONS", value: "REWARDS + BAD DEBT" },
                { label: "VISA NETWORK TOLL", value: "~$0.14 · ZERO RISK", accent: true },
              ]}
              bottom={68}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* INNOVATION BET: PaymentRailFeeSplitBoard wrapped in <MotionHold> on surface="cream" */}
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2941}>
              <SafeKicker label="FOUR-PARTY RAIL LEDGER · $100 SWIPE SPLIT → 61.2% MARGIN" tone="red" />
              <div style={{ position: "absolute", left: 180, top: 182 }}>
                <PaymentRailFeeSplitBoard
                  width={1560}
                  startFrame={-12}
                  stampFrame={18}
                />
              </div>
              <SourceBadge
                tag="VISA FY26 10-K · GAO · KC FED"
                text="Four-Party $100 Credit Split: ~$1.80 Bank · ~$0.36 Acquirer · ~$0.14 Visa Assessment"
                right={180}
                bottom={54}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2942}>
            <SafeKicker label="GAO & FEDERAL RESERVE CONFIRMATION · ~80% IS INTERCHANGE" tone="ink" />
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
                label="WHERE MOST CARD PROCESSING COSTS GO"
                fromValue="$2.30 TOTAL FEE"
                toValue="~80% TO BANKS"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={850}
                fontSize={72}
              />
              <HeroMetricCard
                tag="INTERCHANGE SHARE"
                sub="Funds rewards & absorbs defaults!"
                accent="light"
                width={500}
              >
                <RedPenWrap mode="circle" padY={10} startFrame={14}>
                  ~$1.80
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/deposit_stack_cutout.png"
              items={[
                { label: "U.S. GAO REPORT", value: "GAO-25-107298 (2025)" },
                { label: "KANSAS CITY FED", value: "~80%–90% TO ISSUERS", accent: true },
                { label: "WHAT IT PAYS FOR", value: "POINTS & UNPAID DEBT", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_13_keys_contract_desk.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="CASH-BACK POINTS & BAD DEBT · WHY BANKS TAKE ~80%"
          badgeText="REWARDS + CREDIT LOSSES"
          badgeSub="Your issuing bank's ~$1.80 interchange slice funds your 2% cash-back points and absorbs borrower defaults."
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="$2.30 SWIPE FEE SPLIT"
            unitLabel="PER $100 CREDIT"
            bars={[
              { label: "Issuing Bank (Interchange)", value: 1.8, displayValue: "~$1.80 (78%)" },
              { label: "Merchant Acquirer", value: 0.36, displayValue: "~$0.36 (16%)" },
              { label: "Visa Network Toll", value: 0.14, displayValue: "~$0.14 (6%)", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-8}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_visa_tiny_sliver (1018..1329) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2943}>
            <SafeKicker label="THE STORE PROCESSOR & NETWORK SHARE · TINY REMAINING SLIVER" tone="red" />
            <MarkerSplitBar
              title="ISSUING BANK TAKES *~80%* · PROCESSOR + VISA SPLIT *~20%*"
              subtitle="Typical $2.30 U.S. credit card fee split: Issuing Bank (~$1.80) vs. Merchant Acquirer (~$0.36) + Visa (~$0.14)"
              segments={[
                { label: "Issuing Bank Interchange (~$1.80)", value: 78, displayValue: "78% ISSUER BANK" },
                { label: "Acquirer (~$0.36) + Visa (~$0.14)", value: 22, displayValue: "22% PROC + VISA", isRed: true },
              ]}
              surface="ink"
              x={88}
              y={204}
              width={1744}
              height={420}
              startFrame={4}
              seed={2943}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep29/contactless_terminal_cutout.png"
              items={[
                { label: "MERCHANT ACQUIRER", value: "~$0.25–$0.36 (POS)" },
                { label: "VISA BASELINE TOLL", value: "~$0.13–$0.14 (13 BPS)", accent: true },
                { label: "VISA CREDIT RISK", value: "$0.00 ON EVERY TAP", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_15_office_atrium_walk.mp4"
          startFrom={45}
          playbackRate={0.96}
          mode="fullbleed"
          kicker="AFTER BANK & PROCESSOR · HOW MUCH DOES VISA POCKET?"
          badgeText="BASELINE NETWORK TOLL"
          badgeSub="Once your bank and the store's processor take their slices, Visa's baseline assessment is just pennies."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/tollgate_booth_cutout.png"
            label="13.0 BPS SERVICE YIELD"
            sublabel="Just ~14¢ per $100!"
            position="top-right"
            stickerSize={192}
            startFrame={8}
            durationFrames={88}
            seed={2944}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2945}>
            <SafeKicker label="JUST PENNIES PER TAP · THAT'S IT" tone="red" />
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
                tag="MERCHANT $100 FEE"
                sub="Total discount rate lost by shop!"
                accent="light"
                width={510}
              >
                $2.30
              </HeroMetricCard>
              <HeroMetricCard
                tag="VISA BASELINE ASSESSMENT"
                sub="13.0 bps audited service yield!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  ~14¢
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="ALL-IN NET REV / TXN"
                sub="Incl. FX, data proc & $14.2B VAS!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  16.3¢
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/card_cutout.png"
              tag="AUDITED UNIT ECONOMICS (FY2026 10-K)"
              caption="Service revenue divided by $15.34T payments volume equals 13.0 bps (13¢ per $100); Data Processing adds 8.3¢/txn."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/server_rack_cutout.png"
              tag="TINY UNIT TOLL · MASSIVE MARGIN"
              caption="VisaNet operating cost averages just 0.38¢ per transaction ($1.07B / 281.33B taps) — pure digital leverage."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_scale_explosion (1329..2009) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_14_skyscrapers_day.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="THE SCALE EXPLOSION · OPEN VISA'S OPERATING LEDGER"
          badgeText="PENNIES × PLANETARY VOLUME"
          badgeSub="Fourteen cents sounds tiny on a coffee run — until you see how many trillions flow across VisaNet every year."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={600}
            y={220}
            width={720}
            height={320}
            label="$15.3 TRILLION IN GLOBAL PAYMENTS VOLUME"
            startFrame={10}
            durationFrames={118}
            seed={2946}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={2947}>
              <SafeKicker label="VISA FY2026 OPERATING LEDGER · $15.3T ACROSS 281.3B TAPS" tone="red" />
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
                  label="PAYMENTS VOLUME (12M ENDED 6/30/26)"
                  fromValue="~14¢ ASSESSMENT"
                  toValue="$15.3T VOLUME"
                  flipFrame={10}
                  flipDuration={14}
                  tone="ink"
                  width={880}
                  fontSize={72}
                />
                <HeroMetricCard
                  tag="PROCESSED TRANSACTIONS"
                  sub="~8,921 taps/sec (+9% YoY)!"
                  accent="red"
                  width={500}
                >
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={14}>
                    281.3B
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/server_rack_cutout.png"
                items={[
                  { label: "PAYMENTS VOLUME", value: "$15.34 TRILLION", accent: true },
                  { label: "TOTAL (+$2.58T CASH)", value: "$17.92 TRILLION" },
                  { label: "PROCESSED THROUGHPUT", value: "~8,921 TXNS / SEC", accent: true },
                ]}
                bottom={72}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2948}>
            <SafeKicker label="THOUSANDS OF SWIPES EVERY SECOND · VISANET THROUGHPUT" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/server_rack_cutout.png"
              x={730}
              y={196}
              cutoutWidth={450}
              rotationDeg={-2}
              callouts={[
                {
                  fromX: 430,
                  fromY: 718,
                  toX: 748,
                  toY: 472,
                  label: "~8,921 / SECOND",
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
                  label: ">400M SELLERS",
                  noteX: 1368,
                  noteY: 726,
                  curveOffset: 42,
                  startFrame: 12,
                },
              ]}
              startFrame={0}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "ACTIVE CREDENTIALS", value: ">5 BILLION CARDS" },
                { label: "MERCHANT LOCATIONS", value: ">400M WORLDWIDE" },
                { label: "SERVER COST / TXN", value: "0.38¢ PER TAP", accent: true },
              ]}
              bottom={68}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2949}>
            <SafeKicker label="MULTIPLY PENNIES ACROSS 281.3B TAPS · $45.9B NET REVENUE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 182 }}>
              <StagedMarkerLineChart
                title="TINY TOLLS × GLOBAL FLOOD = *$45.9B* NET REVENUE"
                subtitle="Audited Visa 3-year scale trajectory ($ Billions, FY26 10-K): Net Revenue ($35.9B → $45.9B) vs. Client Incentives ($13.8B → $18.3B)"
                surface="ink"
                framed={false}
                width={1744}
                height={540}
                maxValue={54}
                series={[
                  {
                    name: "Client Incentives ($B)",
                    isRed: false,
                    revealStartFrame: -14,
                    revealDurationFrames: 22,
                    points: [
                      { label: "FY2024", value: 13.76, displayValue: "$13.8B" },
                      { label: "FY2025", value: 15.75, displayValue: "$15.8B" },
                      { label: "FY2026", value: 18.32, displayValue: "$18.3B" },
                    ],
                  },
                  {
                    name: "Audited Net Revenue ($B)",
                    isRed: true,
                    revealStartFrame: 4,
                    revealDurationFrames: 24,
                    points: [
                      { label: "FY2024", value: 35.93, displayValue: "$35.9B" },
                      { label: "FY2025", value: 40.0, displayValue: "$40.0B" },
                      { label: "FY2026", value: 45.9, displayValue: "$45.9B" },
                    ],
                  },
                ]}
                calloutText="+$10.0B NET REVENUE ADDED IN TWO YEARS ON PENNIES PER TAP"
                calloutFrame={16}
                seed={2949}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "FY2024 NET REVENUE", value: "$35.93 BILLION" },
                { label: "FY2025 NET REVENUE", value: "$40.00 BILLION" },
                { label: "FY2026 NET REVENUE", value: "$45.90 BILLION", accent: true },
              ]}
              bottom={68}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2950}>
            <SafeKicker label="THE TOLL MATH VERDICT · PURE PLANETARY SCALE" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 248 }}>
              <SplitFlapCounterNBE
                label="PENNIES × 281.3 BILLION TRANSACTIONS"
                fromValue="~14¢ TOLL"
                toValue="$45.9B REV"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={840}
                fontSize={74}
              />
            </div>
            <ForensicStamp
              topLabel="VISA FY2026 FORM 10-K"
              text="PURE SCALE"
              subLabel="$15.3T VOLUME · 16.3¢ NET / TXN"
              startFrame={10}
              x={1020}
              y={248}
              width={810}
              rotationDeg={-3}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/card_cutout.png"
              items={[
                { label: "BANK INTERCHANGE", value: "~$1.80 + 100% RISK" },
                { label: "VISA NETWORK TOLL", value: "PENNIES × 281.3B TAPS", accent: true },
                { label: "UP NEXT (CH04)", value: "WHY LENDERS CAN'T MATCH", accent: true },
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
