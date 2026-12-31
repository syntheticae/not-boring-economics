import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerDonutChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep19Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp19Chapter, sliceSubShots } from "./chapterHelpers";

const CH04 = getEp19Chapter("ch04");
const B1 = getBeat(CH04, "bricks_of_cash_friction"); // 0..707 (707f)
const B2 = getBeat(CH04, "hawala_and_telecom_rails"); // 707..2012 (1305f)
const B3 = getBeat(CH04, "world_bank_mobile_ledger"); // 2012..3355 (1343f)

const S1 = sliceSubShots(B1, 122); // 6 shots: [118, 118, 118, 118, 118, 117]
const S2 = sliceSubShots(B2, 135); // 10 shots: [131, 131, 131, 131, 131, 130, 130, 130, 130, 130]
const S3 = sliceSubShots(B3, 138); // 10 shots: [135, 135, 135, 134, 134, 134, 134, 134, 134, 134]

/**
 * 8 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](118, 05_sunlit_cash) + S1[4](118, 03_counting_stack)
 * + S2[0](131, 18_london_hub) + S2[3](131, 15_telecom_tower) + S2[7](130, 12_phone_texting_a)
 * + S3[0](135, 13_phone_texting_b) + S3[3](134, 14_outdoor_mobile) + S3[7](134, 17_pouring_tea)
 * = 1031f (30.7% of 3355f).
 */
export const brollDurationFrames = 1031;

export const Ep19Ch04MobileDollarLeap: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B1.startFrame + S1[3].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[5].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 18, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: bricks_of_cash_friction (0..707) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/05_sunlit_cash.mp4"
          mode="fullbleed"
          kicker="CHAPTER 04 · THE DAILY CASH-BRICK HEADACHE"
          badgeText="3,000 NOTES = $100"
          badgeSub="Paying monthly rent meant hauling a twine-wrapped brick down the street."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep19/cash_brick_cutout.png"
            label="$100 RENT BRICK"
            sublabel="25–33 bills per $1!"
            position="bottom-right"
            startFrame={10}
            durationFrames={96}
            stickerSize={230}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={411}>
            <SafeKicker label="THE SINGLE-DENOMINATION TRAP" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Too Small for Rent. Too Clumsy for{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Tiny Change.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Luther&apos;s denomination study: one surviving bill couldn&apos;t scale up OR split down!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="BILLS NEEDED FOR $100 RENT"
                fromValue="1 NOTE"
                toValue="3,000 NOTES"
                flipFrame={18}
                flipDuration={14}
                tone="ink"
                width={500}
                fontSize={62}
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={412}>
            <SafeKicker label="PHYSICAL FRICTION COST · EVERYDAY TRADE" tone="ink" />
            <ThermalReceipt
              header="MOGADISHU RENT RECEIPT"
              subHeader="PAID IN 1,000-SHILLING CLONES"
              items={[
                { label: "RENT INVOICE (USD)", price: "$100.00" },
                { label: "RATE (~30,000 SOS/$)", price: "3,000,000 SOS" },
                { label: "1,000-SOS BILLS REQUIRED", price: "3,000 NOTES" },
                { label: "PACKAGING REQUIRED", price: "TWINE BRICK" },
              ]}
              circleIndex={2}
              circleStartFrame={10}
              printStartFrame={-45}
              x={88}
              y={204}
              width={740}
              rotationDeg={-1.3}
              footer="SOURCE: LUTHER (2015) · WORLD BANK (2018)"
            />
            <div style={{ position: "absolute", right: 88, top: 240 }}>
              <HeroMetricCard tag="VALUE PER PAPER BILL" sub="25 to 33 notes for one dollar" accent="red" width={500}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>3–4¢</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* S1[3]: BEAT 1 MIDPOINT — CutoutStage Callout-Pin on Cash Brick */}
      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={413}>
              <SafeKicker label="PHYSICAL SPECIMEN · THE $100 CASH BRICK" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep19/cash_brick_cutout.png"
                callouts={[
                  { fromX: 460, fromY: 410, toX: 670, toY: 460, label: "~3,000 crumpled notes", noteX: 100, noteY: 340, startFrame: 6 },
                  { fromX: 1430, fromY: 420, toX: 1230, toY: 470, label: "Zero small change", noteX: 1380, noteY: 340, startFrame: 12 },
                ]}
                x={640}
                y={260}
                cutoutWidth={640}
                startFrame={-10}
                stickerBorderPx={0}
              />
              <SourceBadge tag="FRICTION" text="Painful paper cash created massive demand for digital rails" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/03_counting_stack.mp4"
          mode="fullbleed"
          kicker="COUNTING THOUSANDS OF NOTES BY HAND"
          badgeText="HIGH FRICTION"
          badgeSub="Big trades needed a sack; tiny change meant tearing paper."
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={88}
            y={770}
            width={560}
            height={56}
            startFrame={10}
            durationFrames={96}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={415}>
            <SafeKicker label="ENTER TWO PRIVATE FINANCIAL NETWORKS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Diaspora Hawala +{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Keypad Telecoms</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                Two private rails stepped straight into Somalia&apos;s cash-brick headache!
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep19/keypad_phone_cutout.png"
              tag="DIGITAL DOLLAR VAULT"
              caption="$20 feature phone replaced both mint and bank branch."
              right={88}
              bottom={112}
              width={520}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: hawala_and_telecom_rails (707..2012) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/18_london_hub.mp4"
          mode="fullbleed"
          kicker="RAIL 1 · GLOBAL DIASPORA HAWALA CORRIDORS"
          badgeText="$1.7B / YEAR"
          badgeSub="Minneapolis, London, Nairobi & Dubai wired dollars directly home."
        >
          <BrollFloatingStatChartNBE
            title="ANNUAL REMITTANCES (USD)"
            unitLabel="BILLIONS"
            bars={[
              { label: "2015 (23% of GDP)", value: 1.4, displayValue: "$1.4B" },
              { label: "2023 Estimate", value: 1.7, displayValue: "~$1.7B", isRed: true },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={10}
            durationFrames={108}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={421}>
            <SafeKicker label="TRUST-BASED HAWALA · DAHABSHIIL & PEERS" tone="ink" />
            <PnLStatement
              filingTag="TRACK 2 · WORLD BANK & IMF REMITTANCE DATA"
              title="Diaspora Dollar Inflows vs. State Budget"
              period="2015 – 2023"
              rows={[
                { label: "2015 Diaspora Remittances", value: "$1.4B / YR", pct: "23% GDP" },
                { label: "2023 Annual Remittances", value: "~$1.7B / YR", pct: "HAWALA", highlightRed: true },
                { label: "Outspends Federal Budget", value: "YES", pct: "EXCEEDS" },
                { label: "Outspends Foreign Aid", value: "YES", pct: "USD SEEDED", isTotal: true, highlightRed: true },
              ]}
              startFrame={-28}
              framesPerRow={6}
              circleRowIndex={1}
              circleStartFrame={10}
              x={88}
              y={212}
              width={1180}
              footnote="Source: World Bank Somalia Economic Update (2018) · 2023 Remittance Estimates"
            />
            <CutoutSpecimenStrip
              src="media/ep19/keypad_phone_cutout.png"
              tag="USD LIQUIDITY"
              caption="Hawala operators seeded real U.S. dollars into towns nationwide."
              right={88}
              bottom={150}
              width={500}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* S2[2]: Sampled f1006 — v5.0 ForensicMapCanvas on Ink Ledger (Global Hawala USD -> Mogadishu) */}
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <ForensicMapCanvas
          surface="ink"
          eyebrow="GLOBAL HAWALA DOLLAR CORRIDORS -> SOMALIA"
          title="$1.7B/Year Diaspora USD Seeded Into Local Markets"
          center={[12, 22]}
          scale={310}
          pins={[
            { name: "MINNEAPOLIS", lon: -93.3, lat: 45.0, tag: "DIASPORA HUB", revealFrame: 4 },
            { name: "LONDON", lon: -0.1, lat: 51.5, tag: "REMITTANCES", revealFrame: 10 },
            { name: "DUBAI", lon: 55.3, lat: 25.2, tag: "CLEARING", revealFrame: 14 },
            { name: "NAIROBI", lon: 36.8, lat: -1.3, tag: "REGIONAL", revealFrame: 18 },
            { name: "MOGADISHU", lon: 45.3, lat: 2.0, tag: "$1.7B / YR USD", isRed: true, revealFrame: 20 },
          ]}
          arcs={[
            { from: [-93.3, 45.0], to: [45.3, 2.0], label: "MINNEAPOLIS", startFrame: 6, durationFrames: 26 },
            { from: [-0.1, 51.5], to: [45.3, 2.0], label: "LONDON", startFrame: 10, durationFrames: 24 },
            { from: [55.3, 25.2], to: [45.3, 2.0], label: "DUBAI", startFrame: 14, durationFrames: 22 },
            { from: [36.8, -1.3], to: [45.3, 2.0], label: "NAIROBI", startFrame: 18, durationFrames: 18 },
          ]}
        >
          <SourceBadge tag="HAWALA" text="World Bank (2018) · Dahabshiil & Diaspora Corridors" right={88} bottom={84} dark />
        </ForensicMapCanvas>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/15_telecom_tower.mp4"
          mode="fullbleed"
          kicker="RAIL 2 · PRIVATE TELECOM DOLLAR WALLETS"
          badgeText="$20 KEYPAD VAULTS"
          badgeSub="Zaad (2009), Sahal (Puntland) & EVC Plus (2011) ran on GSM."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep19/keypad_phone_cutout.png"
            label="NO SMARTPHONE NEEDED"
            sublabel="USSD text dollar vaults!"
            position="bottom-right"
            startFrame={10}
            durationFrames={108}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={422}>
              <SafeKicker label="DIASPORA REMITTANCES > FEDERAL BUDGET" tone="ink" />
              <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 80, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                  Trust Networks Beat Sovereign Borders.
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                  Operators like Dahabshiil moved $1.7B/year into towns with zero banks!
                </div>
              </div>
              <div style={{ position: "absolute", right: 88, top: 230 }}>
                <HeroMetricCard tag="2015 SHARE OF GDP" sub="World Bank remittance baseline" accent="ink" width={480}>
                  <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                    <span>23% GDP</span>
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep19/cash_brick_cutout.png"
                tag="TRUST-BASED HAWALA"
                caption="Diaspora transfers outspent Somalia's federal budget & foreign aid."
                right={88}
                bottom={112}
                width={480}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={425}>
            <SafeKicker label="DIASPORA DOLLARS SEEDED EVERY TOWN" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Hawala Brought the Dollars.{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Telecoms Built the Vault.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Zaad (2009), Sahal &amp; EVC Plus (2011) turned GSM text signals into dollar accounts!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <HeroMetricCard tag="ANNUAL HAWALA FLOW (2023)" sub="Outspends federal budget & aid" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>$1.7B</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep19/keypad_phone_cutout.png"
              tag="TELECOM DOLLAR VAULTS"
              caption="Zaad (2009), Sahal & EVC Plus (2011) ran on simple GSM signals."
              right={88}
              bottom={112}
              width={480}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={426}>
            <SafeKicker label="THE THREE REGIONAL TELECOM LAUNCHES" tone="ink" />
            <PnLStatement
              filingTag="TRACK 2 · MOBILE MONEY LAUNCH LEDGER"
              title="Private Carriers Replaced Bank Branches"
              period="2009 – 2013"
              rows={[
                { label: "Telesom · Zaad (Somaliland)", value: "2009", pct: "25 P2P / MO" },
                { label: "Golis Telecom · Sahal (Puntland)", value: "REGIONAL", pct: "USD WALLET" },
                { label: "Hormuud · EVC Plus (Mogadishu)", value: "2011", pct: "DOMINANT", highlightRed: true },
                { label: "Hargeisa Power Utility (Kaah)", value: "65% BILLS", pct: "VIA PHONE", isTotal: true, highlightRed: true },
              ]}
              startFrame={-28}
              framesPerRow={6}
              circleRowIndex={3}
              circleStartFrame={10}
              x={88}
              y={212}
              width={1180}
              footnote="Source: World Bank Somalia Economic Update Ed. 3 (2018) · IMF"
            />
            <CutoutSpecimenStrip
              src="media/ep19/keypad_phone_cutout.png"
              tag="2013 BENCHMARK"
              caption="Zaad users averaged 25 peer-to-peer transfers every month."
              right={88}
              bottom={150}
              width={500}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/12_phone_texting_a.mp4"
          mode="fullbleed"
          kicker="HARGEISA UTILITY COLLECTION · 2013"
          badgeText="65% ELECTRIC BILLS"
          badgeSub="Paid directly on basic keypad phones without touching cash."
          brightness={1.1}
        >
          <BrollFloatingStatChartNBE
            title="EARLY ADOPTION PROOF (2013)"
            unitLabel="METRIC"
            bars={[
              { label: "Zaad Avg Monthly P2P", value: 25, displayValue: "25 TX / MO" },
              { label: "Kaah Utility Mobile Bills", value: 65, displayValue: "65% SHARE", isRed: true },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={10}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={428}>
            <SafeKicker label="THE $20 FEATURE PHONE REVOLUTION" tone="red" />
            <CutoutStage
              mode="peel-reveal"
              cutoutSrc="media/ep19/cash_brick_cutout.png"
              hiddenCutoutSrc="media/ep19/keypad_phone_cutout.png"
              revealFrame={24}
              x={88}
              y={170}
              width={1744}
              height={740}
              cutoutWidth={560}
              startFrame={-8}
              stickerBorderPx={0}
            />
            <ContrastPenTag
              text="Three thousand crumpled bills replaced by three taps on a keypad!"
              left={88}
              bottom={84}
              fontSize={44}
              tone="ink"
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[9].startFrame} durationInFrames={S2[9].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={429}>
            <SafeKicker label="OPEN THE WORLD BANK LEDGER (2018)" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Banks Stopped at 15%. Phones Hit{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>73% of Adults.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                World Bank Somalia Economic Update Ed. 3 measured the leapfrog!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="BANK ACCOUNTS VS. MOBILE MONEY"
                fromValue="15% BANK"
                toValue="73% PHONE"
                flipFrame={18}
                flipDuration={14}
                tone="red"
                width={500}
                fontSize={64}
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: world_bank_mobile_ledger (2012..3355) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/13_phone_texting_b.mp4"
          mode="fullbleed"
          kicker="WORLD BANK (2018) · SOMALIA ECONOMIC UPDATE"
          badgeText="73% MOBILE MONEY"
          badgeSub="Up from 35% in 2014 — vs. just 15% owning a bank account!"
          brightness={1.12}
        >
          <BrollFloatingStatChartNBE
            title="ADULT FINANCIAL ACCESS (2018)"
            unitLabel="% ADULTS 16+"
            bars={[
              { label: "Rural Bank Account", value: 5, displayValue: "5%" },
              { label: "All Bank Accounts", value: 15, displayValue: "15%" },
              { label: "Mobile Money (2014)", value: 35, displayValue: "35%" },
              { label: "Mobile Money (2018)", value: 73, displayValue: "73%", isRed: true },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={431}>
            <SafeKicker label="WORLD BANK SURVEY · REACH ACROSS EVERY COMMUNITY" tone="ink" />
            <MarkerChart
              title="Mobile Money Reached Cities, Camps & Rural Towns"
              subtitle="ADULT ADOPTION % BY SETTING (WORLD BANK 2018 · 92% SATISFACTION)"
              data={[
                { label: "Rural Bank", value: 5, displayValue: "5%" },
                { label: "Rural Mobile", value: 55, displayValue: "55%" },
                { label: "IDP Camps", value: 72, displayValue: "72%" },
                { label: "Urban Cities", value: 83, displayValue: "83%", isRed: true },
              ]}
              startFrame={-28}
              x={88}
              y={204}
              width={1744}
              height={660}
            />
            <SourceBadge tag="WORLD BANK" text="Somalia Economic Update Ed. 3 (2018) · 92% User Satisfaction" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={432}>
            <SafeKicker label="MONTHLY MOBILE VELOCITY · WORLD BANK (2018)" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                155 Million Transfers.{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>$2.7 Billion / Month.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                Monthly mobile volume equaled 36% of Somalia&apos;s entire GDP!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <HeroMetricCard tag="MONTHLY MOBILE VOLUME" sub="155M transactions every 30 days" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>$2.7B</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep19/keypad_phone_cutout.png"
              tag="WORLD BANK (2018)"
              caption="155M monthly transfers totaling $2.7B across simple GSM phones."
              right={88}
              bottom={112}
              width={480}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/14_outdoor_mobile.mp4"
          mode="fullbleed"
          kicker="PHONES AS DIGITAL SAVINGS VAULTS"
          badgeText="63% SAVE ON PHONE"
          badgeSub="Instead of cashing out into paper bricks, 63% stored savings digitally."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep19/keypad_phone_cutout.png"
            label="92% SATISFACTION"
            sublabel="63% store savings here!"
            position="bottom-right"
            startFrame={10}
            durationFrames={110}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S3[4]: Sampled f2657 — MarkerDonutChart (World Bank Transfer Split) */}
      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={435}>
              <SafeKicker label="WORLD BANK (2018) · WHERE MOBILE DOLLARS FLOW" tone="ink" />
              <MarkerDonutChart
                title="Inside 155 Million Monthly Mobile Transfers"
                subtitle="SHARE OF MOBILE MONEY TRANSACTIONS BY CATEGORY (WORLD BANK)"
                centerLabel="$2.7B"
                centerSub="PER MONTH"
                slices={[
                  { label: "Peer-to-Peer (P2P)", value: 30.4, displayValue: "30.4%", isRed: true },
                  { label: "Salaries & Wages", value: 30.0, displayValue: "30.0%" },
                  { label: "Utility & Bills", value: 14.9, displayValue: "14.9%" },
                  { label: "Retail & Shops", value: 14.1, displayValue: "14.1%" },
                  { label: "Other Transfers", value: 10.6, displayValue: "10.6%" },
                ]}
                startFrame={-24}
                x={120}
                y={204}
                width={1560}
                height={680}
              />
              <SourceBadge tag="WORLD BANK" text="Somalia Economic Update Ed. 3 (2018)" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={434}>
            <SafeKicker label="THE CASHLESS SCALE · 36% OF GDP MONTHLY" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                One of the Most Cashless Economies on Earth.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Built without credit cards, branch networks, or an active central bank mint!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <HeroMetricCard tag="MONTHLY FLOW / GDP" sub="63% store balances straight on phone" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>36% GDP</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep19/keypad_phone_cutout.png"
              tag="DIGITAL SAVINGS"
              caption="63% of mobile users kept savings directly inside telecom wallets."
              right={88}
              bottom={112}
              width={480}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={436}>
            <SafeKicker label="EVERYDAY MICRO-PAYMENTS IN U.S. DOLLARS" tone="red" />
            <ThermalReceipt
              header="MOGADISHU TEA STALL · EVC PLUS"
              subHeader="PAID VIA $20 KEYPAD PHONE"
              items={[
                { label: "1 CUP SPICED SOMALI TEA", price: "$0.25 USD" },
                { label: "PAPER SHILLINGS HANDLED", price: "0 BILLS" },
                { label: "SETTLEMENT TIME", price: "INSTANT" },
                { label: "BANK ACCOUNT REQUIRED", price: "NONE" },
              ]}
              circleIndex={0}
              circleStartFrame={10}
              printStartFrame={-45}
              x={88}
              y={204}
              width={740}
              rotationDeg={-1.3}
              footer="25¢ TEA MOVED DIGITALLY IN USD"
            />
            <CutoutSpecimenStrip
              src="media/ep19/keypad_phone_cutout.png"
              tag="FRICTIONLESS RAIL"
              caption="Salaries, electric bills, and 25-cent cups of tea ran on USSD."
              right={88}
              bottom={150}
              width={520}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/17_pouring_tea.mp4"
          mode="fullbleed"
          kicker="MICRO-COMMERCE ON BASIC KEYPAD PHONES"
          badgeText="25¢ DIGITAL TEA"
          badgeSub="Paid in U.S. dollars on a $20 feature phone — zero cash required."
          brightness={1.08}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={720}
            y={420}
            width={340}
            height={340}
            label="$0.25 VIA EVC PLUS"
            startFrame={10}
            durationFrames={110}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={438}>
            <SafeKicker label="TWO HALVES OF ONE MONETARY ENGINE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Paper Floor Below.{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Phone Dollars Above.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                Now step onto the bright studio 3D desk to see both machines side by side!
              </div>
            </div>
            <ForensicStamp
              topLabel="NEXT · 3D STUDIO DESK"
              text="DUAL ENGINE"
              subLabel="PRINT FLOOR + MOBILE VAULT"
              startFrame={6}
              x={1080}
              y={290}
              width={720}
              rotationDeg={-4}
              color={NBE_COLORS.red}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[9].startFrame} durationInFrames={S3[9].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={439}>
            <SafeKicker label="THE LEAPFROG SCORECARD" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.03 }}>
                Private Telecoms Solved What Paper Couldn&apos;t.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.red, marginTop: 24 }}>
                73% adults · 155M monthly transfers · 92% satisfaction!
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep19/keypad_phone_cutout.png"
              tag="STUDIO 3D NEXT"
              caption="Comparing the $0.03 paper print floor against the keypad vault."
              right={88}
              bottom={150}
              width={520}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
