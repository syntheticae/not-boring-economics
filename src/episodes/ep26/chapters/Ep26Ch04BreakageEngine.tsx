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
  ContrastPenTag,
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
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS } from "../../../design/tokens";
import { FloatYieldLedgerBoard } from "../../../components/nbe/FloatYieldLedgerBoard";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp26Chapter, sliceSubShots } from "./chapterHelpers";

const CH04 = getEp26Chapter("ch04");
const B1 = getBeat(CH04, "breakage_hook"); // 0..524 (524f)
const B2 = getBeat(CH04, "breakage_10k_receipt"); // 524..1243 (719f)
const B3 = getBeat(CH04, "operating_income_cushion"); // 1243..1821 (578f)
const B4 = getBeat(CH04, "washington_escheatment"); // 1821..2619 (798f)

const S1 = sliceSubShots(B1, 175); // [175, 175, 174]
const S2 = sliceSubShots(B2, 180); // [180, 180, 180, 179]
const S3 = sliceSubShots(B3, 148); // [145, 145, 144, 144]
const S4 = sliceSubShots(B4, 162); // [160, 160, 160, 159, 159]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch03 or Ch05:
 * S1[0](175, broll_16_desk_notes_coffee) + S2[1](180, broll_01_latte_pour)
 * + S2[3](179, broll_03_barista_counter) + S3[3](144, broll_02_coffee_pour)
 * + S4[0](160, broll_04_pourover_brew)
 * = 838f (32.0% of 2619f).
 */
export const brollDurationFrames = 838;

export const Ep26Ch04BreakageEngine: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 8, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 24 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 16, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        bgmMode="master"
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 14, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: breakage_hook (0..524) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_16_desk_notes_coffee.mp4"
          playbackRate={0.92}
          mode="fullbleed"
          kicker="CHAPTER 04 · THE $222 MILLION FORGOTTEN-CARD JACKPOT"
          badgeText="WHEN YOU FORGET YOUR CARD"
          badgeSub="0% financing is only half the engine — abandoned gift cards convert directly into corporate revenue."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/card_cutout.png"
            label="LOST BALANCE"
            sublabel="Booked as revenue!"
            position="top-right"
            stickerSize={204}
            startFrame={8}
            durationFrames={152}
            seed={2661}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2662}>
            <SafeKicker label="THE STRAY DOLLARS TRAPPED IN DRAWERS & OLD LOGINS" tone="ink" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/card_cutout.png"
              x={700}
              y={246}
              cutoutWidth={520}
              callouts={[
                {
                  fromX: 440,
                  fromY: 692,
                  toX: 710,
                  toY: 446,
                  label: "Holiday card in glovebox",
                  noteX: 112,
                  noteY: 704,
                  curveOffset: -38,
                  startFrame: 6,
                },
                {
                  fromX: 1420,
                  fromY: 692,
                  toX: 1210,
                  toY: 446,
                  label: "Stray $3.40 old login",
                  noteX: 1370,
                  noteY: 704,
                  curveOffset: 38,
                  startFrame: 16,
                },
              ]}
              startFrame={0}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep26/green_coffee_cup_cutout.png"
              items={[
                { label: "EXPIRATION / DORMANCY FEES", value: "$0 (NEVER EXPIRES)" },
                { label: "UNREDEEMED FLOAT", value: "STATISTICALLY MODELED" },
                { label: "ACCOUNTING LABEL", value: "BREAKAGE (ASC 606)", accent: true },
              ]}
              bottom={72}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2663}>
            <SafeKicker label="CORPORATE ACCOUNTING · THE BLUNT LABEL" tone="ink" />
            <ForensicStamp
              topLabel="U.S. GAAP · ASC 606 REVENUE RECOGNITION"
              text="BREAKAGE"
              subLabel="PERMANENTLY UNREDEEMED PREPAID CARD BALANCES"
              x={500}
              y={268}
              width={920}
              rotationDeg={-3.2}
              startFrame={8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "ESPRESSO BEANS USED", value: "$0.00" },
                { label: "MILK & PAPER CUPS", value: "$0.00" },
                { label: "FY26 BREAKAGE BOOKED", value: "$222.2 MILLION", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: breakage_10k_receipt (524..1243) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2664}>
              <SafeKicker label="AUDITED REVENUE FOOTNOTE · FORM 10-K NOTE 1" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="STARBUCKS CORPORATION · FY2026 FORM 10-K · NOTE 1 (REVENUE)"
                filingMeta="STORED VALUE CARD BREAKAGE · AUDITED THREE-YEAR LEDGER"
                excerptLines={[
                  {
                    text: "Total FY2026 breakage revenue reached $222.2 million ($198.2M company-operated plus $24.0M licensed stores).",
                    highlightPhrase: "$222.2 million",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Across FY2024 ($207.6M), FY2025 ($222.4M), and FY2026 ($222.2M), forgotten balances delivered $652.2 million in pure revenue.",
                    highlightPhrase: "$652.2 million",
                    highlightColor: "red",
                    highlightFrame: 18,
                  },
                ]}
                marginNote="Hits like a double espresso!"
                x={140}
                y={200}
                width={1460}
                startFrame={-8}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep26/green_coffee_cup_cutout.png"
                items={[
                  { label: "FY2024 BREAKAGE", value: "$207.6M" },
                  { label: "FY2025 BREAKAGE", value: "$222.4M" },
                  { label: "FY2026 BREAKAGE", value: "$222.2M ($652.2M 3-YR)", accent: true },
                ]}
                bottom={76}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_01_latte_pour.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="THREE-YEAR HAUL · ZERO DRINKS POURED"
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="AUDITED BREAKAGE REVENUE"
            unitLabel="SBUX 10-K NOTE 1"
            bars={[
              { label: "FY2024 Breakage", value: 207.6, displayValue: "$207.6M" },
              { label: "FY2025 Breakage", value: 222.4, displayValue: "$222.4M" },
              { label: "FY2026 Breakage", value: 222.2, displayValue: "$222.2M", isRed: true },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={8}
            durationFrames={156}
          />
          <ContrastPenTag
            text="$652.2M in 3 years — zero lattes ever made!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={12}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2665}>
            <SafeKicker label="THE ZERO-COGS THERMAL RECEIPT · FY2024 → FY2026" tone="red" />
            <ThermalReceipt
              header="ZERO-COGS BREAKAGE RECEIPT"
              subHeader="SBUX FORM 10-K · NOTE 1 (FY2024–FY2026)"
              items={[
                { label: "FY2024 Breakage Revenue", price: "$207.6M", sublabel: "$187.6M co-op + $20.0M lic." },
                { label: "FY2025 Breakage Revenue", price: "$222.4M", sublabel: "$200.4M co-op + $22.0M lic." },
                { label: "FY2026 Breakage Revenue", price: "$222.2M", sublabel: "$198.2M co-op + $24.0M lic." },
                { label: "3-Year Breakage Total", price: "$652.2M", sublabel: "Unredeemed card balances" },
                { label: "Coffee, Milk & Barista COGS", price: "$0.00", sublabel: "No cup ever left counter" },
              ]}
              footer="ALMOST EVERY CENT DROPS STRAIGHT INTO OPERATING PROFIT"
              circleIndex={3}
              circleStartFrame={18}
              x={108}
              y={178}
              width={660}
              printStartFrame={-18}
              framesPerLine={4}
            />
            <div style={{ position: "absolute", left: 836, top: 204, width: 996 }}>
              <HeroMetricCard tag="3-YEAR ZERO-COGS REVENUE" sub="No milk steamed, no cup ever served!" accent="red" width={510}>
                <RedPenWrap mode="underline" padY={10} color="#FFFFFF" startFrame={14}>$652.2M</RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep26/green_coffee_cup_cutout.png"
              tag="PURE MARGIN DROPPED TO PROFIT"
              caption="Every forgotten balance converts to revenue with zero beans, zero milk, and zero labor behind it."
              right={88}
              bottom={156}
              width={996}
            />
            <SourceBadge tag="NOTE 1" text="SBUX FY26 10-K · Net of Unclaimed Property Remittances" right={88} bottom={76} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_03_barista_counter.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="ZERO MILK · ZERO BEANS · ZERO COUNTER LABOR"
          badgeText="ZERO-COGS REVENUE"
          badgeSub="No barista steamed milk and no cup left the counter — nearly every dollar drops straight to profit."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={620}
            y={210}
            width={680}
            height={380}
            label="$0.00 COST OF GOODS SOLD"
            startFrame={10}
            durationFrames={154}
            seed={2666}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: operating_income_cushion (1243..1821) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2667}>
            <SafeKicker label="THE FREE MARGIN CUSHION · FY2026 OPERATING PROFIT" tone="ink" />
            <MarkerSplitBar
              title="BREAKAGE = *6.02%* OF FY26 OPERATING INCOME"
              subtitle="Starbucks FY2026 GAAP operating profit ($3,691.1M) vs. zero-COGS card breakage ($222.2M)"
              surface="cream"
              segments={[
                { label: "Core Store Operations ($3,468.9M)", value: 93.98, displayValue: "93.98%" },
                { label: "Breakage", value: 6.02, displayValue: "6.02%", isRed: true },
              ]}
              x={88}
              y={216}
              width={1744}
              height={420}
              startFrame={4}
              seed={2667}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "FY2024 OP INC SHARE", value: "3.84% ($207.6M)" },
                { label: "FY2025 SLUMP SHARE", value: "7.57% ($222.4M)", accent: true },
                { label: "FY2026 OP INC SHARE", value: "6.02% ($222.2M)", accent: true },
              ]}
              bottom={76}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2668}>
            <SafeKicker label="WHEN STORE MARGINS TIGHTENED · FORGOTTEN CARDS STEPPED IN" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 196 }}>
              <EditorialBarChart
                title="FORGOTTEN CARDS PROPPED UP *FY25* PROFITS"
                subtitle="Audited breakage revenue as a percentage of Starbucks GAAP operating income (FY2024–FY2026)"
                rows={[
                  { label: "FY2024 ($207.6M ÷ $5,408.8M Operating Income)", value: 3.84, displayValue: "3.84%", note: "14.95% op margin" },
                  { label: "FY2025 Slump ($222.4M ÷ $2,936.6M Operating Income)", value: 7.57, displayValue: "7.57%", isRed: true, note: "7.90% op margin!" },
                  { label: "FY2026 Rebound ($222.2M ÷ $3,691.1M Operating Income)", value: 6.02, displayValue: "6.02%", isRed: true, note: "9.74% op margin" },
                ]}
                surface="ink"
                framed={false}
                width={1744}
                height={620}
                startFrame={2}
                rowStaggerFrames={9}
                barDurationFrames={16}
                seed={2668}
              />
            </div>
            <SourceBadge tag="SBUX 10-K" text="FY25 Breakage ($222.4M) = 7.57% of $2,936.6M Operating Income" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* HERO INNOVATION BET: FloatYieldLedgerBoard (full-width 16:9 wrapped in MotionHold on cream!) */}
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2669}>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "48px 88px",
                }}
              >
                <FloatYieldLedgerBoard width={1744} startFrame={-22} stampFrame={14} />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_02_coffee_pour.mp4"
          mode="fullbleed"
          kicker="TOTAL ANNUAL ENGINE · BREAKAGE + AVOIDED BORROWING"
          badgeText="$286M–$306M / YR"
          badgeSub="$222.2M zero-COGS breakage plus $64.2M–$83.9M avoided interest (3.83%–5.00%) every single year."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep26/vault_wheel_cutout.png"
            label="$286M+ / YR"
            sublabel="Combined float gain!"
            position="top-right"
            stickerSize={204}
            startFrame={8}
            durationFrames={124}
            seed={2670}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: washington_escheatment (1821..2619) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_04_pourover_brew.mp4"
          mode="fullbleed"
          kicker="UNCLAIMED PROPERTY LAW · BANK ACCOUNT vs. GIFT CARD"
          badgeText="STATE ESCHEATMENT RULE"
          badgeSub="Abandon cash in a checking account and your state seizes it — so why does Starbucks keep yours?"
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gavel_cutout.png"
            label="ESCHEATMENT"
            sublabel="State seizure rule!"
            position="top-right"
            stickerSize={204}
            startFrame={8}
            durationFrames={138}
            seed={2671}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2672}>
            <SafeKicker label="THE LEGAL ANSWER · STATE LAW & CORPORATE GEOGRAPHY" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 236, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <SplitFlapCounterNBE
                label="WHO KEEPS ABANDONED STARBUCKS CARD CASH?"
                fromValue="STATE TREASURY"
                toValue="WASHINGTON EXEMPT"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={840}
                fontSize={72}
              />
              <HeroMetricCard tag="WASHINGTON STATUTE" sub="Exempts compliant gift & loyalty cards!" accent="light" width={500}>
                <RedPenWrap mode="circle" padY={10} startFrame={16}>RCW 63.30</RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gavel_cutout.png"
              items={[
                { label: "SEIZURE STATES", value: "~19 STATES (INCL. DE)" },
                { label: "SBUX INCORPORATION", value: "WASHINGTON STATE", accent: true },
                { label: "LEGAL SHIELD", value: "RCW 63.30 / CH. 19.240", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <ForensicMapCanvas
            eyebrow="CORPORATE DOMICILE & UNCLAIMED PROPERTY MAP"
            title="WASHINGTON EXEMPTION vs. DELAWARE ESCHEATMENT"
            surface="cream"
            center={[-98, 41]}
            scale={1120}
            pins={[
              {
                name: "WASHINGTON (SBUX HQ)",
                lon: -122.33,
                lat: 47.61,
                tag: "RCW 63.30 EXEMPT · KEEPS FLOAT",
                isRed: true,
                labelSide: "left",
                revealFrame: 4,
              },
              {
                name: "DELAWARE + ~19 STATES",
                lon: -75.52,
                lat: 39.16,
                tag: "STATE SEIZES DORMANT CARDS",
                isRed: false,
                labelSide: "right",
                revealFrame: 16,
              },
            ]}
            arcs={[
              {
                from: [-75.52, 39.16],
                to: [-122.33, 47.61],
                label: "WA Domicile Shield",
                startFrame: 12,
                durationFrames: 26,
              },
            ]}
          >
            <SourceBadge
              tag="WA STATUTE"
              text="RCW 63.30.010 / Ch. 19.240 Exempts Compliant Gift & Loyalty Cards"
              right={88}
              bottom={84}
            />
          </ForensicMapCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2673}>
            <SafeKicker label="STATUTORY MECHANISM · NO EXPIRATION, NO SEIZURE" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="WASHINGTON REVISED CODE · RCW 63.30.010 & CH. 19.240"
              filingMeta="UNCLAIMED PROPERTY EXEMPTION · SBUX FORM 10-K NOTE 1"
              excerptLines={[
                {
                  text: "Roughly 19 states — including corporate hub Delaware — require issuers to surrender dormant gift card funds to state treasuries.",
                  highlightPhrase: "19 states — including corporate hub Delaware",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Incorporated in Washington State, Starbucks' no-fee, no-expiration gift and loyalty cards qualify for statutory escheatment exemption.",
                  highlightPhrase: "statutory escheatment exemption",
                  highlightColor: "red",
                  highlightFrame: 18,
                },
              ]}
              marginNote="Booked net of remittances (Note 1)!"
              x={140}
              y={200}
              width={1460}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gavel_cutout.png"
              items={[
                { label: "EXPIRATION / FEES", value: "NONE (COMPLIANT)" },
                { label: "CORPORATE DOMICILE", value: "WASHINGTON STATE", accent: true },
                { label: "REVENUE ACCOUNTING", value: "ASC 606 PROPORTIONAL" },
              ]}
              bottom={76}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2674}>
            <SafeKicker label="THE GEOGRAPHIC ADVANTAGE · PERMANENTLY ON SBUX'S BOOKS" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="DELAWARE & ~19 STATES"
              leftValue={19}
              leftSuffix=" STATES"
              leftSub="Force issuers to remit dormant gift card balances straight to state unclaimed-property coffers"
              unitCount={19}
              unitShape="box"
              rightEyebrow="WASHINGTON (SBUX BOOKS)"
              rightStat="$222.2M/YR"
              rightSub="Exempt compliant gift & loyalty cards stay permanently on Starbucks' books — $652.2M in 3 years!"
              rightCutoutSrc="media/ep26/vault_wheel_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="NEXT: CHAPTER 05" text="Inside the 42-Day Revolving Float Conveyor (3D Vault)" right={88} bottom={76} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
