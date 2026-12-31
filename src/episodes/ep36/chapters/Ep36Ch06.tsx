import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp36Chapter,
} from "./chapterHelpers";

const CH06 = getEp36Chapter("ch06");
const B1 = getBeat(CH06, "b01_hoares_bank_trades"); // 0..708 (708f)
const B2 = getBeat(CH06, "b02_thomas_guy_hospital"); // 708..1276 (568f)
const B3 = getBeat(CH06, "b03_newtons_final_estate"); // 1276..1759 (483f)
const B4 = getBeat(CH06, "b04_madness_quote_audit"); // 1759..2233 (474f)

/** Beat 1 (708f): broll_11 pencil charting (330f, 2 phases) + cream MarkerChart (162f) + cream EvidenceHighlightCard (116f) + cream Hoare's callout-pin (100f). */
const S1_A = 330;
const S1_A_P1 = 165;
const S1_A_P2 = S1_A - S1_A_P1; // 165f
const S1_B = 162;
const S1_C = 116;
const S1_D = Math.max(60, B1.durationFrames - S1_A - S1_B - S1_C); // 100f

/** Beat 2 (568f): ink ComparisonScaleBoard (160f) + ink StagedMarkerLineChart (148f) + ink EvidenceHighlightCard (140f) + ink Guy's Hospital HeroMetricCard (120f). */
const S2_A = 160;
const S2_B = 148;
const S2_C = 140;
const S2_D = Math.max(60, B2.durationFrames - S2_A - S2_B - S2_C); // 120f

/** Beat 3 (483f): broll_13 legal desk gavel & scales (330f, 2 phases) + cream MarkerSplitBar 1727 Estate (153f). */
const S3_A = 330;
const S3_A_P1 = 165;
const S3_A_P2 = S3_A - S3_A_P1; // 165f
const S3_B = Math.max(60, B3.durationFrames - S3_A); // 153f

/** Beat 4 (474f): ink EvidenceHighlightCard (160f) + ink Quote Audit contrast (156f) + ink SEPARATE CutoutStage z-depth-sandwich MADNESS (158f). */
const S4_A = 160;
const S4_B = 156;
const S4_C = Math.max(60, B4.durationFrames - S4_A - S4_B); // 158f

/**
 * 2 unique allocated Ch06 daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch05 or Ch07:
 * S1_A(330, broll_11) + S3_A(330, broll_13) = 660f (29.6% of 2233f).
 */
export const brollDurationFrames = 660;

export const Ep36Ch06: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + S2_A + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4_A + S4_B + 6, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        silenceDips={[
          {
            startFrame: B4.startFrame + S4_A + S4_B - 12,
            endFrame: B4.startFrame + S4_A + S4_B,
            fadeFrames: 5,
          },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_hoares_bank_trades (0..708) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_11.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · WHO ACTUALLY BEAT THE 1720 BUBBLE?"
          badgeText="54 TRADES"
          badgeSub="Hoare's Bank rode the mania and exited right before the snap."
          playbackRate={0.48}
          brightness={1.08}
        >
          <Sequence from={0} durationInFrames={S1_A_P1}>
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/marble_bank_cutout.png"
              label="HOARE'S BANK"
              sublabel="Temin & Voth (2004 AER)"
              position="top-right"
              stickerSize={170}
              startFrame={-6}
              durationFrames={S1_A_P1 + 20}
              seed={3661}
            />
          </Sequence>
          <Sequence from={S1_A_P1} durationInFrames={S1_A_P2}>
            <BrollFloatingStatChartNBE
              title="HOARE'S BANK 1720 PROFIT"
              unitLabel="54 AUDITED TRADES"
              bars={[
                { label: "South Sea Stock Profit", value: 19.355, displayValue: "£19,355" },
                { label: "Total 1720 Bank Profit", value: 28.0, displayValue: ">£28,000", isRed: true },
              ]}
              position="top-right"
              tone="paper"
              startFrame={-6}
              durationFrames={S1_A_P2 + 20}
            />
          </Sequence>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3662}>
              <SafeKicker label="SMART MONEY LEDGERS · HOARE'S BANK (TEMIN & VOTH, 2004 AER)" tone="red" />
              <MarkerChart
                title="HOARE'S BANK *+103%* VS MOMENTUM -45% LOG"
                subtitle="Value of £100 invested across 1720 strategies (54 trades · £140,029 volume · £19,355 South Sea / >£28,000 total profit)"
                data={[
                  { label: "Hoare's Unleveraged", value: 203, displayValue: "+103% (£203)", isRed: true },
                  { label: "Buy & Hold (1720)", value: 156, displayValue: "+56% (£156)" },
                  { label: "Naive Momentum", value: 64, displayValue: "-45% LOG" },
                ]}
                maxValue={240}
                surface="cream"
                x={140}
                y={174}
                width={1640}
                height={590}
                startFrame={-28}
                seed={3662}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/marble_bank_cutout.png"
                items={[
                  { label: "HOARE'S UNLEVERAGED", value: "+103% (0.708 LOG)", accent: true },
                  { label: "SOUTH SEA / TOTAL GAIN", value: "£19,355 / >£28,000", accent: true },
                  { label: "MOMENTUM BENCHMARK", value: "-0.446 LOG (~ -45%)" },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A + S1_B} durationInFrames={S1_C}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3663}>
            <SafeKicker label="RIDING THE BUBBLE · TEMIN & VOTH (2004 AMERICAN ECONOMIC REVIEW)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="Temin & Voth (2004 AER) · Private Ledgers of Hoare's Bank"
              filingMeta="54 TRADES · £140,029 VOLUME · £37,520 MAX CAPITAL · 2.055 LEVERAGED LOG RETURN"
              excerptLines={[
                {
                  text: "Hoare's Bank partners knew South Sea stock was overvalued, yet deliberately rode the bubble across 54 trades — monitoring credit tightness closely.",
                  highlightPhrase: "deliberately rode the bubble across 54 trades",
                  highlightColor: "red",
                  highlightFrame: -6,
                },
                {
                  text: "They sold 3,000 shares on Sept 1 (£745–£773, +67%) and 1,000 on Sept 12 (£630) before Sword Blade failed — booking £19,355 on South Sea and over £28,000 total.",
                  highlightPhrase: "£19,355 on South Sea and over £28,000 total",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
              ]}
              marginNote="Exited Sept 1 & 12 — days before credit snapped!"
              x={140}
              y={174}
              width={1640}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/share_cert_cutout.png"
              items={[
                { label: "SEPT 1 EXIT", value: "3,000 SHARES (£745–£773)", accent: true },
                { label: "SEPT 12 EXIT", value: "1,000 SHARES (£630)" },
                { label: "TOTAL 1720 PROFIT", value: ">£28,000 BANK GAIN", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A + S1_B + S1_C} durationInFrames={S1_D}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3664}>
            <SafeKicker label="THE HOARE'S BANK PLAYBOOK · LIQUIDITY OVER CONVICTION" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              cutoutWidth={540}
              rotationDeg={-2.5}
              x={186}
              y={224}
              startFrame={-10}
              callouts={[
                {
                  fromX: 1140,
                  fromY: 266,
                  toX: 740,
                  toY: 350,
                  label: "54 TIMED TRADES",
                  noteX: 1170,
                  noteY: 236,
                  curveOffset: -20,
                  startFrame: -8,
                },
                {
                  fromX: 1140,
                  fromY: 462,
                  toX: 755,
                  toY: 478,
                  label: "SOLD SEPT 1 & 12",
                  noteX: 1170,
                  noteY: 432,
                  curveOffset: -6,
                  startFrame: -4,
                },
                {
                  fromX: 1140,
                  fromY: 646,
                  toX: 735,
                  toY: 590,
                  label: ">£28,000 CLEARED",
                  noteX: 1170,
                  noteY: 616,
                  curveOffset: 18,
                  startFrame: 0,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/shilling_note_cutout.png"
              items={[
                { label: "UNLEVERAGED RETURN", value: "+103% (0.708 LOG)", accent: true },
                { label: "TOTAL VOLUME", value: "£140,029 ACROSS 54 TRADES" },
                { label: "EXIT DISCIPLINE", value: "OUT BEFORE SEPT 24", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_thomas_guy_hospital (708..1276) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={S2_A}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3665}>
              <SafeKicker label="THE COLDEST EXIT OF 1720 · THOMAS GUY VS ISAAC NEWTON" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="THOMAS GUY · SCALED APR–JUN EXIT"
                leftPrefix="£"
                leftValue={175}
                leftSuffix="K"
                leftDecimals={0}
                leftSub="Sold 54,040 stock (£340→£600) · Endowed £200K+ Guy's Hospital"
                unitCount={40}
                unitShape="coin"
                rightEyebrow="ISAAC NEWTON · PEAK RE-ENTRY"
                rightStat="£700–1K"
                rightSub="Bought Jun 14 peak · Zero sales"
                rightCutoutSrc="media/ep36/newton_bust_cutout.png"
                x={88}
                y={178}
                width={1744}
                height={628}
                startFrame={-12}
                slamFrame={4}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep36/share_cert_cutout.png"
                items={[
                  { label: "THOMAS GUY PROFIT", value: "~£175,000 (APR 22–JUN 10)", accent: true },
                  { label: "GUY'S HOSPITAL", value: ">£200,000 ENDOWMENT", accent: true },
                  { label: "NEWTON JUN 14", value: "RE-ENTERED AT £700–£1,000" },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A} durationInFrames={S2_B}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3666}>
            <SafeKicker label="OPPOSITE TIMING CURVES · BANK OF ENGLAND ARCHIVE (DS/UK/633)" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 170 }}>
              <StagedMarkerLineChart
                title="GUY *SOLD INTO STRENGTH* — NEWTON CHASED THE SPIKE"
                subtitle="1720 South Sea share price (£ per £100 stock) · Thomas Guy unloaded 54,040 stock Apr 22–Jun 10 and never re-entered"
                surface="ink"
                framed={false}
                width={1744}
                height={610}
                maxValue={1200}
                calloutText="GUY OUT BY JUN 10 (£600) → NEWTON IN JUN 14 (£700)"
                calloutFrame={-6}
                seed={3666}
                series={[
                  {
                    name: "Thomas Guy Scaled Selling Window (£340 → £600, Out Safe)",
                    isRed: false,
                    revealStartFrame: -12,
                    revealDurationFrames: 24,
                    points: [
                      { label: "APR 22", value: 340, displayValue: "£340 SELL" },
                      { label: "MAY 20", value: 480, displayValue: "SCALING OUT" },
                      { label: "JUN 10", value: 600, displayValue: "£600 DONE" },
                      { label: "JUN 25 PEAK", value: 600, displayValue: "SAFE IN BONDS" },
                    ],
                  },
                  {
                    name: "South Sea Spike & Newton Re-Entry (£700 → £1,050 Peak)",
                    isRed: true,
                    revealStartFrame: -4,
                    revealDurationFrames: 26,
                    points: [
                      { label: "APR 22", value: 340, displayValue: "£340" },
                      { label: "MAY 20", value: 400, displayValue: "£400" },
                      { label: "JUN 10", value: 700, displayValue: "JUN 14 BUY" },
                      { label: "JUN 25 PEAK", value: 1050, displayValue: "£1,050 TRAP" },
                    ],
                  },
                ]}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "GUY EXIT WINDOW", value: "APR 22–JUN 10 (£340→£600)" },
                { label: "SHARES UNLOADED", value: "54,040 SOUTH SEA STOCK", accent: true },
                { label: "POST-EXIT MOVE", value: "BOUGHT DISCOUNTED BONDS", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A + S2_B} durationInFrames={S2_C}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3667}>
            <SafeKicker label="THE LEGACY OF DISCIPLINE · BANK OF ENGLAND ARCHIVE & ODLYZKO (2019)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="Thomas Guy (1644–1724) · Bank of England Archive (DS/UK/633)"
              filingMeta="54,040 STOCK SOLD APR 22–JUN 10 · ~£175,000 PROFIT · >£200,000 HOSPITAL ENDOWMENT"
              excerptLines={[
                {
                  text: "Between April 22 and June 10, 1720, elderly bookseller Thomas Guy methodically sold 54,040 South Sea shares as prices climbed from £340 to £600 — clearing roughly £175,000.",
                  highlightPhrase: "clearing roughly £175,000",
                  highlightColor: "red",
                  highlightFrame: -6,
                },
                {
                  text: "He skipped the final vertical spike to £1,050, bought discounted South Sea bonds, and used over £200,000 to endow Guy's Hospital in London — still open three centuries later.",
                  highlightPhrase: "over £200,000 to endow Guy's Hospital",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
              ]}
              marginNote="Never chased the top — built a 300-year London hospital!"
              x={140}
              y={174}
              width={1640}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "BUBBLE PROFIT", value: "~£175,000 REALIZED", accent: true },
                { label: "HOSPITAL ENDOWMENT", value: ">£200,000 (LONDON)", accent: true },
                { label: "KEY TRAIT", value: "ZERO PEAK RE-ENTRY" },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A + S2_B + S2_C} durationInFrames={S2_D}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3668}>
            <SafeKicker label="THREE CENTURIES STANDING · GUY'S HOSPITAL ENDOWMENT" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 210,
                display: "grid",
                gridTemplateColumns: "520px 1fr",
                gap: 36,
                alignItems: "stretch",
              }}
            >
              <HeroMetricCard
                tag="GUY'S HOSPITAL ENDOWMENT"
                sub="Funded from disciplined 1720 bubble exits"
                accent="red"
                width={520}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  &gt;£200K
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "30px 36px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 28,
                  boxShadow: "0 20px 44px rgba(0,0,0,0.36)",
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      letterSpacing: 1.6,
                      color: NBE_SURFACES.ink.accentText,
                    }}
                  >
                    DISCIPLINE COMPOUNDED INTO BRICK &amp; STONE
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.serif,
                      fontSize: 42,
                      fontWeight: 800,
                      color: "#FAFAF7",
                      lineHeight: 1.12,
                      marginTop: 10,
                    }}
                  >
                    Leaving the last £450 of the bubble on the table funded a hospital still treating London patients today.
                  </div>
                </div>
                <Img
                  src={staticFile("media/nbe/marble_bank_cutout.png")}
                  style={{
                    width: 170,
                    height: 156,
                    objectFit: "contain",
                    flexShrink: 0,
                    filter: "drop-shadow(0 14px 24px rgba(0,0,0,0.46))",
                  }}
                />
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/share_cert_cutout.png"
              items={[
                { label: "EXIT PRICE RANGE", value: "£340 → £600 (NEVER CHASED £1,050)" },
                { label: "REALIZED GAIN", value: "~£175,000 LOCKED IN", accent: true },
                { label: "PERMANENT LEGACY", value: "GUY'S HOSPITAL (>£200K)", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_newtons_final_estate (1276..1759) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_13.mp4"
          mode="fullbleed"
          kicker="MYTH CHECK · NEWTON'S 1727 PROBATE LEDGER"
          badgeText="£30,333 ESTATE"
          badgeSub="Viral myths say Newton died broke — 1727 records disprove it."
          playbackRate={0.48}
          brightness={1.12}
        >
          <Sequence from={0} durationInFrames={S3_A_P1}>
            <BrollStickerPopupNBE
              stickerSrc="media/ep36/mint_scale_cutout.png"
              label="ROYAL MINT PAY"
              sublabel="~£2,000/yr through 1727!"
              position="top-right"
              stickerSize={170}
              startFrame={-6}
              durationFrames={S3_A_P1 + 20}
              seed={3669}
            />
          </Sequence>
          <Sequence from={S3_A_P1} durationInFrames={S3_A_P2}>
            <BrollFloatingStatChartNBE
              title="MARCH 1727 PROBATE AUDIT"
              unitLabel="ODLYZKO (2019)"
              bars={[
                { label: "Personal Estate (1727)", value: 30.333, displayValue: "£30,333", isRed: true },
                { label: "Royal Mint Cash (Conduitt)", value: 22.278, displayValue: "£22,278" },
              ]}
              position="top-right"
              tone="paper"
              startFrame={-6}
              durationFrames={S3_A_P2 + 20}
            />
          </Sequence>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3670}>
            <SafeKicker label="MARCH 20, 1727 PROBATE AUDIT · PERSONAL ESTATE VS MINT CASH" tone="red" />
            <MarkerSplitBar
              title="NEWTON DIED *WEALTHY*, NOT RUINED (£52.6K COMBINED)"
              subtitle="Audited March 1727 records (Odlyzko 2019) — personal estate kept strictly separate from Royal Mint cash turned over to John Conduitt"
              segments={[
                { label: "Personal Estate (£30,333)", value: 30333, displayValue: "£30,333 (57.7%)", isRed: true },
                { label: "Royal Mint Cash to Conduitt (£22,278)", value: 22278, displayValue: "£22,278 (42.3%)" },
              ]}
              surface="cream"
              x={88}
              y={174}
              width={1744}
              height={316}
              startFrame={-12}
              seed={3670}
            />

            {/* Grounded mid-lower cards directly beneath MarkerSplitBar */}
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 514,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "22px 28px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 20,
                  boxShadow: "0 16px 32px rgba(17,17,17,0.12)",
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      letterSpacing: 1.6,
                      color: NBE_COLORS.red,
                    }}
                  >
                    NEWTON&apos;S PERSONAL ESTATE (20 MAR 1727)
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 62,
                      fontWeight: 700,
                      color: NBE_COLORS.ink,
                      lineHeight: 1.0,
                      marginTop: 8,
                    }}
                  >
                    £30,333
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 20,
                      fontWeight: 600,
                      color: NBE_COLORS.inkSoft,
                      lineHeight: 1.28,
                      marginTop: 10,
                    }}
                  >
                    Moved ~half into safer Bank of England shares (1722–23) while collecting ~£2,000/yr Mint pay.
                  </div>
                </div>
                <Img
                  src={staticFile("media/ep36/newton_bust_cutout.png")}
                  style={{
                    width: 118,
                    height: 122,
                    objectFit: "contain",
                    flexShrink: 0,
                    filter: "drop-shadow(0 10px 18px rgba(17,17,17,0.2))",
                  }}
                />
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `8px solid ${NBE_COLORS.ink}`,
                  padding: "22px 28px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 20,
                  boxShadow: "0 16px 32px rgba(17,17,17,0.12)",
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      letterSpacing: 1.6,
                      color: NBE_COLORS.muted,
                    }}
                  >
                    ROYAL MINT CASH TO JOHN CONDUITT
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 62,
                      fontWeight: 700,
                      color: NBE_COLORS.ink,
                      lineHeight: 1.0,
                      marginTop: 8,
                    }}
                  >
                    £22,278
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 20,
                      fontWeight: 600,
                      color: NBE_COLORS.inkSoft,
                      lineHeight: 1.28,
                      marginTop: 10,
                    }}
                  >
                    Public Mint balances tracked separately from personal wealth — wealthy, just permanently scarred.
                  </div>
                </div>
                <Img
                  src={staticFile("media/ep36/mint_scale_cutout.png")}
                  style={{
                    width: 122,
                    height: 122,
                    objectFit: "contain",
                    flexShrink: 0,
                    filter: "drop-shadow(0 10px 18px rgba(17,17,17,0.2))",
                  }}
                />
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/ep36/mint_scale_cutout.png"
              items={[
                { label: "PERSONAL ESTATE (1727)", value: "£30,333 AUDITED", accent: true },
                { label: "ROYAL MINT CASH", value: "£22,278 TO CONDUITT" },
                { label: "POST-CRASH SHIFT", value: "~HALF TO BANK STOCK", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_madness_quote_audit (1759..2233) ==================== */}
      {/* Shot 1: EvidenceHighlightCard (STRICTLY separate from CutoutStage z-depth-sandwich!) */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3671}>
              <SafeKicker label="FAMOUS QUOTE AUDIT · JOSEPH SPENCE 1756 NOTEBOOK (PRINTED 1820)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="Joseph Spence 1756 Notebook · Lord Radnor's Account"
                filingMeta="EARLIEST SURVIVING RECORD (1756, PRINTED 1820) · ASKED MID-BOOM IF STOCK WOULD KEEP RISING"
                excerptLines={[
                  {
                    text: "Viral versions quote Newton saying: 'I can calculate the motions of the heavenly bodies, but not the madness of people' — yet 'heavenly bodies' was added after his death.",
                    highlightPhrase: "'heavenly bodies' was added after his death",
                    highlightColor: "red",
                    highlightFrame: -6,
                  },
                  {
                    text: "In Joseph Spence's 1756 notebook citing Lord Radnor, asked mid-boom if South Sea would rise further, Newton said only that he 'could not calculate the madness of the people.'",
                    highlightPhrase: "could not calculate the madness of the people",
                    highlightColor: "red",
                    highlightFrame: 4,
                  },
                ]}
                marginNote="Spoken mid-boom — NOT a post-crash poetic speech!"
                x={140}
                y={174}
                width={1640}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/rubber_stamp_cutout.png"
                items={[
                  { label: "PRIMARY SOURCE", value: "SPENCE 1756 NOTEBOOK" },
                  { label: "EYEWITNESS", value: "LORD RADNOR (MID-BOOM)", accent: true },
                  { label: "LATER ADDITION", value: "'HEAVENLY BODIES' EMBELLISHED", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3672}>
            <SafeKicker label="ARCHIVAL FACT CHECK · VIRAL LEGEND VS 1756 NOTEBOOK" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 36,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "8px solid rgba(250,250,247,0.6)",
                  padding: "30px 34px",
                  minHeight: 460,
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
                      color: "rgba(250,250,247,0.72)",
                    }}
                  >
                    POLISHED POST-1820 LEGEND
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.serif,
                      fontSize: 38,
                      fontWeight: 800,
                      color: "#FAFAF7",
                      lineHeight: 1.18,
                      marginTop: 18,
                    }}
                  >
                    &ldquo;I can calculate the motions of the heavenly bodies, but not the madness of people.&rdquo;
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    color: "rgba(250,250,247,0.74)",
                    borderTop: "1.5px dashed rgba(250,250,247,0.22)",
                    paddingTop: 14,
                  }}
                >
                  STATUS: EMBELLISHED AFTER NEWTON&apos;S DEATH
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "30px 34px",
                  minHeight: 460,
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
                    EARLIEST RECORD · SPENCE NOTEBOOK (1756)
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.serif,
                      fontSize: 38,
                      fontWeight: 800,
                      color: "#FAFAF7",
                      lineHeight: 1.18,
                      marginTop: 18,
                    }}
                  >
                    Asked mid-boom if South Sea would keep climbing, Newton replied he &ldquo;could not calculate the madness of the people.&rdquo;
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 18,
                    fontWeight: 800,
                    color: NBE_SURFACES.ink.accentText,
                    borderTop: "1.5px dashed rgba(255,98,91,0.32)",
                    paddingTop: 14,
                  }}
                >
                  SOURCE: LORD RADNOR VIA JOSEPH SPENCE (1756 / 1820)
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/rubber_stamp_cutout.png"
              items={[
                { label: "ACTUAL TIMING", value: "MID-BOOM QUESTION (1720)" },
                { label: "ACTUAL PHRASE", value: "MADNESS OF THE PEOPLE", accent: true },
                { label: "VERIFIED BY", value: "ODLYZKO (2019 ROYAL SOCIETY)" },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* Shot 2 (SEPARATE Sequence — NEVER combined with EvidenceHighlightCard!): CutoutStage z-depth-sandwich */}
      <Sequence from={B4.startFrame + S4_A + S4_B} durationInFrames={S4_C}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3673}>
            <SafeKicker label="THE VERDICT FROM LORD RADNOR'S ACCOUNT · 1720" tone="red" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep36/newton_bust_cutout.png"
              backgroundWord="MADNESS"
              backgroundWordColor={NBE_SURFACES.ink.accentText}
              cutoutWidth={520}
              rotationDeg={-2}
              x={88}
              y={132}
              width={1744}
              height={740}
              startFrame={-10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/share_cert_cutout.png"
              items={[
                { label: "SPENCE NOTEBOOK (1756)", value: "EARLIEST SURVIVING RECORD" },
                { label: "NEWTON'S ACTUAL LINE", value: "'MADNESS OF THE PEOPLE'", accent: true },
                { label: "EVEN HE GOT PULLED IN", value: "JUNE 14 RE-ENTRY AT £700", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
