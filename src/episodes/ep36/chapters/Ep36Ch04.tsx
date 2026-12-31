import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { BubbleReEntryTrapBoard } from "../../../components/nbe/BubbleReEntryTrapBoard";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp36Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH04 = getEp36Chapter("ch04");
const B1 = getBeat(CH04, "b01_three_week_envy"); // 0..499 (499f)
const B2 = getBeat(CH04, "b02_june_14_reentry"); // 499..1262 (763f)
const B3 = getBeat(CH04, "b03_bubble_act_reversal"); // 1262..1777 (515f)
const B4 = getBeat(CH04, "b04_august_writs_spark"); // 1777..2299 (522f)

const S1 = [
  { id: "b01_broll_bridge", startFrame: 0, durationFrames: 145 },
  { id: "b01_envy_cards", startFrame: 145, durationFrames: 120 },
  { id: "b01_sandwich_2x", startFrame: 265, durationFrames: 118 },
  { id: "b01_may_jun_line", startFrame: 383, durationFrames: B1.durationFrames - 383 }, // 116f
];
const S2 = sliceSubShots(B2, 160); // [153, 153, 153, 152, 152]
const S3 = sliceSubShots(B3, 135); // [129, 129, 129, 128]
const S4 = sliceSubShots(B4, 140); // [131, 131, 130, 130]

/**
 * Strictly disjoint B-roll clips for Ch04 (broll_07, broll_08 & broll_12 ONLY):
 * S1[0](145, broll_07) + S2[0](153, broll_08) + S2[3](152, broll_08 split)
 * + S4[0](131, broll_12) + S4[2](130, broll_12 split)
 * = 711f (30.9% of 2299f).
 */
export const brollDurationFrames = 711;

export const Ep36Ch04: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + S2[2].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + S2[4].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 24 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 8, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 8, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_three_week_envy (0..499) — SURFACE: INK ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_07.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="CHAPTER 04 · LATE MAY TO JUNE 1, 1720 · THREE WEEKS OF SIDELINE ENVY"
          badgeText="£350 → £700"
          badgeSub="In just 3 weeks, South Sea doubled from £350 to £700."
          brightness={1.12}
        >
          <BrollFloatingStatChartNBE
            title="3-WEEK POST-EXIT ROCKET"
            unitLabel="1720 JULIAN"
            bars={[
              { label: "Newton Exit (Apr–May)", value: 350, displayValue: "£350" },
              { label: "May 31 Close", value: 600, displayValue: "£600" },
              { label: "June 1 (3 Weeks Later)", value: 700, displayValue: "£700 (2×)", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 20}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3660}>
              <SafeKicker label="THE SIDELINE TORTURE · WATCHING FRIENDS DOUBLE WITHOUT YOU" tone="red" />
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
                <HeroMetricCard tag="NEWTON'S EXIT" sub="Sold Apr–May, parked £26K!" accent="light" width={510} startFrame={-12}>
                  ~£350
                </HeroMetricCard>
                <HeroMetricCard tag="3 WEEKS LATER" sub="Doubled by June 1, 1720!" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    £700
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="JUNE 4 SURGE" sub="Hit £800 before plateau!" accent="red" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                    £800
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep36/newton_bust_cutout.png"
                tag="THE PSYCHOLOGICAL TRAP OF BEING RIGHT EARLY"
                caption="Sitting in safe 5% Bank annuities felt smart at £350 — and agonizing when colleagues doubled their money in 21 days."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep36/share_cert_cutout.png"
                tag="SOCIAL PROOF OVERRODE ANALYSIS"
                caption="May 20 (£400) → May 28 (£500) → May 31 (£600) → Jun 1 (£700) → Jun 4 (£800): every week punished caution."
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep36/mint_scale_cutout.png"
                items={[
                  { label: "MAY 20 → MAY 31", value: "£400 → £600 IN 11 DAYS" },
                  { label: "JUNE 1 → JUNE 4", value: "£700 → £800 PEAK RUN", accent: true },
                  { label: "BREAKING POINT", value: "JUNE 14 RE-ENTRY", accent: true },
                ]}
                bottom={100}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3661}>
            <SafeKicker label="THE FOMO MULTIPLIER · DOUBLE HIS OWN EXIT PRICE" tone="red" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep36/newton_bust_cutout.png"
              backgroundWord="2× EXIT"
              backgroundWordColor={NBE_SURFACES.ink.accentText}
              x={88}
              y={166}
              width={1744}
              height={640}
              cutoutWidth={540}
              rotationDeg={-3}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/share_cert_cutout.png"
              items={[
                { label: "SPRING SALE AVG", value: "~£350 / SHARE" },
                { label: "JUNE 14 BUY-BACK", value: "~£700 (2.0× EXIT)", accent: true },
                { label: "PEER PRESSURE", value: "ALL LONDON IN EXCHANGE ALLEY" },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3662}>
            <SafeKicker label="VERTICAL CLIMB · MAY 20 TO JUNE 4 COURSE OF THE EXCHANGE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <StagedMarkerLineChart
                title="FIVE STRAIGHT JUMPS: *£350* TO *£800* IN WEEKS"
                subtitle="Verified Julian-calendar price trajectory after Newton's spring exit (Course of the Exchange / Dale et al. 2005)"
                surface="ink"
                width={1744}
                height={600}
                maxValue={920}
                calloutText="EVERY £100 TICK MADE SITTING OUT FEEL LIKE A MISTAKE"
                calloutFrame={-4}
                seed={3662}
                series={[
                  {
                    name: "South Sea Stock (£ per £100 Par)",
                    isRed: true,
                    revealStartFrame: -18,
                    revealDurationFrames: 18,
                    points: [
                      { label: "Apr–May Exit", value: 350, displayValue: "£350" },
                      { label: "May 20", value: 400, displayValue: "£400" },
                      { label: "May 28", value: 500, displayValue: "£500" },
                      { label: "May 31", value: 600, displayValue: "£600" },
                      { label: "Jun 1", value: 700, displayValue: "£700" },
                      { label: "Jun 4", value: 800, displayValue: "£800" },
                    ],
                  },
                ]}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "MAY 20 → 28 → 31", value: "£400 → £500 → £600" },
                { label: "JUN 1 → JUN 4", value: "£700 → £800", accent: true },
                { label: "NEXT · JUNE 14", value: "NEWTON REVERSES COURSE", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_june_14_reentry (499..1262) — HERO INNOVATION BET (CREAM) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep36/broll/broll_08.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="JUNE 14, 1720 · ONE-DAY LIQUIDATION OF SAFE BANK ANNUITIES"
            badgeText="RE-ENTERED @ £700"
            badgeSub="On June 14, Newton sold his safe bonds in one day to buy back."
            brightness={1.08}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep36/newton_bust_cutout.png"
              label="JUNE 14, 1720 · ONE DAY"
              sublabel="Dumped £26K bonds for stock!"
              position="top-right"
              stickerSize={192}
              startFrame={-6}
              durationFrames={S2[0].durationFrames + 20}
              seed={3663}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3664}>
            <SafeKicker label="HERO FORENSIC BOARD · THE BUBBLE EXIT-REGRET & FOMO RE-ENTRY TRAP" tone="red" />
            <SourceBadge
              tag="ODLYZKO 2019 · BOE"
              text="Bank of England Transfer Ledgers · DS/UK/633"
              right={88}
              top={112}
            />
            <div style={{ position: "absolute", left: 88, top: 184 }}>
              <BubbleReEntryTrapBoard
                width={1744}
                startFrame={-12}
                stampFrame={8}
                headline="He Beat the Bubble Once. *FOMO Sold Him the Top.*"
                cutoutSrc="media/ep36/share_cert_cutout.png"
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3665}>
            <SafeKicker label="DOUBLE-DOWN LOCK-IN · JULY 27 LONG ANNUITIES & AUGUST 24 4TH SUB" tone="ink" />
            <SourceBadge
              tag="ZERO SALES AFTER JUN 14"
              text="Jun 14 (~£700) → Jul 27 (~£950–1,000) → Aug 24 (4th Sub)"
              right={88}
              top={112}
            />
            <div style={{ position: "absolute", left: 88, top: 184 }}>
              <BubbleReEntryTrapBoard
                width={1744}
                startFrame={-12}
                stampFrame={6}
                modelBadge="3 LATE-STAGE BUYS"
                headline="Peak Buying Didn't Stop in June. *He Doubled Down Again.*"
                leftHeader="1. NEWTON'S ESCALATING TOP BUYS"
                leftBadge="JUN 14 → JUL 27 → AUG 24"
                curvePoints={[
                  { label: "APR–MAY", priceText: "£350", xPct: 0.08, yPct: 0.34, tag: "EXIT", tone: "exit" },
                  { label: "JUN 14", priceText: "£700", xPct: 0.34, yPct: 0.68, tag: "BUY #1", tone: "reentry" },
                  { label: "JUL 27", priceText: "£975", xPct: 0.60, yPct: 0.94, tag: "ANNUITIES", tone: "reentry" },
                  { label: "AUG 24", priceText: "£1,000", xPct: 0.78, yPct: 0.90, tag: "4TH SUB", tone: "reentry" },
                  { label: "DEC", priceText: "£124", xPct: 0.95, yPct: 0.12, tag: "-88%", tone: "crash" },
                ]}
                curveFormulaLabel="POST-JUNE EXITS"
                curveFormulaValue="ZERO SHARES SOLD THROUGH CRASH"
                conduitTopLabel="BOOKS SHUT JUN 22–AUG 22"
                conduitCenterBadge="£700 → £1,000"
                conduitBottomLabel="LOCKED AT THE PEAK"
                rightHeader="2. THREE PEAK COMMITMENTS"
                rightBadge="LEDGER AUDIT"
                outcomeRows={[
                  {
                    label: "1. JUNE 14: BANK ANNUITIES → SOUTH SEA",
                    tag: "1-DAY SWAP",
                    detail: "Sold £26K safe Bank annuities in a single day, buying back near £700 (2× exit)",
                    barPct: 74,
                    valuePill: "~£700",
                  },
                  {
                    label: "2. JULY 27: LONG ANNUITIES CONVERTED",
                    tag: "FORFEITED +£13K",
                    detail: "Converted safe Crown Long Annuities near £950–£1,000 — locking in ~£5K loss vs Jan",
                    barPct: 88,
                    valuePill: "~£950–£1K",
                  },
                  {
                    label: "3. AUGUST 24: 4TH MONEY SUBSCRIPTION",
                    tag: "AFTER WRITS!",
                    detail: "Subscribed 500 stock (£5,000 face, £1,000 down) even after Aug 18 writs hit",
                    barPct: 96,
                    valuePill: "£1,000/SH",
                    isHeroRed: true,
                  },
                ]}
                stampLabel="LOCKED AT PEAK"
                stampSub="ZERO SALES AFTER MID-JUNE"
                footerLeft="Transfer books stayed closed June 22 to August 22 — trapping peak buyers just as credit cracked"
                footerRight="PEAK LOCK-IN"
                cutoutSrc="media/ep36/newton_bust_cutout.png"
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_04.mp4"
          playbackRate={0.82}
          startFrom={34}
          mode="split"
          side="left"
          kicker="EXCHANGE ALLEY CROWD · SUMMER 1720"
          markerNote="Transfer books shut Jun 22 – Aug 22!"
          brightness={1.08}
        >
          <div
            style={{
              position: "absolute",
              left: 52,
              right: 52,
              top: 112,
              bottom: 100,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: "16px 22px",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                NEWTON'S THREE LATE-STAGE TRADES
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                ALL-IN RIGHT BEFORE THE PEAK
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { k: "JUNE 14 · ~£700 / SHARE", v: "Liquidated Bank of England annuities in 1 day to re-enter at 2× his spring exit." },
                { k: "JULY 27 · ~£950–£1,000", v: "Converted Long Annuities into South Sea stock — giving up ~£13K of locked gain." },
                { k: "AUGUST 24 · 4TH SUB (£1,000)", v: "Committed £1,000 cash down on 500 stock (£5,000 face) as the crash began." },
              ].map((row, idx) => (
                <div
                  key={row.k}
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `2.5px solid ${idx === 2 ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    padding: "16px 22px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: idx === 2 ? NBE_COLORS.red : NBE_COLORS.muted }}>
                    {row.k}
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4, lineHeight: 1.25 }}>
                    {row.v}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                padding: "14px 20px",
              }}
            >
              <Img
                src={staticFile("media/ep36/share_cert_cutout.png")}
                style={{ width: 90, height: 70, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  STRUCTURAL ILLIQUIDITY
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Books closed June 22–August 22, locking shares during the peak.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3666}>
            <SafeKicker label="THE SUMMER LOCK-IN RECEIPT · VERIFIED BANK OF ENGLAND ENTRIES" tone="ink" />
            <ThermalReceipt
              header="NEWTON SUMMER BUYS · 1720"
              subHeader="ODLYZKO (2019) · BANK OF ENGLAND ARCHIVE"
              items={[
                { label: "14 JUN RE-ENTRY", price: "~£700", sublabel: "Sold Bank annuities in 1 day (2× spring exit)" },
                { label: "22–25 JUN PEAK", price: "£1,050", sublabel: "Transfer books shut Jun 22 – Aug 22" },
                { label: "27 JUL ANNUITIES", price: "~£950+", sublabel: "Converted Long Annuities into South Sea" },
                { label: "24 AUG 4TH SUB", price: "£1,000", sublabel: "500 stock, £5,000 face, £1,000 down" },
              ]}
              footer="ZERO SALES RECORDED AFTER MID-JUNE 1720"
              highlightIndex={3}
              highlightStartFrame={4}
              circleIndex={1}
              circleStartFrame={8}
              printStartFrame={-18}
              framesPerLine={4}
              x={108}
              y={176}
              width={640}
              rotationDeg={-1.4}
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
                  TWO-MONTH TRANSFER FREEZE
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 8 }}>
                  BOOKS SHUT JUN 22 – AUG 22
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 10, lineHeight: 1.28 }}>
                  Right after the 3rd Subscription (£1,000), transfer books closed for two months to pay midsummer dividends — artificially capping supply.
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
                    MEANWHILE IN PARLIAMENT (JUNE 11)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "#FAFAF7", marginTop: 6, lineHeight: 1.28 }}>
                    Three days before Newton re-entered, South Sea pushed a law that would accidentally ignite its own collapse.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 800, color: NBE_SURFACES.ink.accentText, flexShrink: 0 }}>
                  JUN 11
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "PEAK PRICE", value: "£1,050 (JUN 22–25)" },
                { label: "BOOKS CLOSED", value: "JUN 22 – AUG 22 (2 MOS)" },
                { label: "NEXT · REVERSAL", value: "THE BUBBLE ACT MYTH", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_bubble_act_reversal (1262..1777) — SURFACE: CRIMSON ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3667}>
              <SafeKicker label="THE BUBBLE ACT REVERSAL · JUNE 11, 1720 (6 GEO. I, C. 18)" tone="ink" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep36/share_cert_cutout.png"
                x={680}
                y={214}
                cutoutWidth={490}
                rotationDeg={-3}
                startFrame={-10}
                arrowColor="#FFFFFF"
                noteColor="#FFFFFF"
                callouts={[
                  {
                    fromX: 520,
                    fromY: 344,
                    toX: 720,
                    toY: 382,
                    label: "PASSED JUN 11 (PRE-CRASH)",
                    noteX: 96,
                    noteY: 256,
                    curveOffset: -26,
                    startFrame: -18,
                  },
                  {
                    fromX: 1280,
                    fromY: 312,
                    toX: 1120,
                    toY: 368,
                    label: "LOBBIED BY SOUTH SEA",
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
                    label: "CLAUSE 27 LEGALIZED SUBS",
                    noteX: 1296,
                    noteY: 498,
                    curveOffset: -24,
                    startFrame: -10,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/gavel_cutout.png"
                items={[
                  { label: "STATUTE DATE", value: "11 JUNE 1720 (6 GEO. I, C. 18)" },
                  { label: "TRUE SPONSOR", value: "SOUTH SEA COMPANY ITSELF", accent: true },
                  { label: "CLAUSE 27 CARVEOUT", value: "LEGALIZED ITS OWN SUBS", accent: true },
                ]}
                bottom={100}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3668}>
            <SafeKicker label="LEGAL HISTORY AUDIT · RON HARRIS (1994 JOURNAL OF ECONOMIC HISTORY)" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="HARRIS (1994 JEH) · THE BUBBLE ACT (6 GEO. I, C. 18)"
              filingMeta="ROYAL ASSENT JUNE 11, 1720 (WHEN SOUTH SEA TRADED AT ~£750 — BEFORE THE PEAK!)"
              excerptLines={[
                {
                  text: "Contrary to textbook folklore, the Bubble Act did not pass after the crash to punish South Sea — it passed on June 11 at South Sea's own behest to ban unchartered rival startups.",
                  highlightPhrase: "passed on June 11 at South Sea's own behest to ban unchartered rival startups",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Even better for directors, Clause 27 explicitly legalized South Sea's money subscriptions — attempting to funnel all of London's speculative capital into a single monopoly stock.",
                  highlightPhrase: "Clause 27 explicitly legalized South Sea's money subscriptions",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="They wrote the weapon that killed them!"
              x={140}
              y={176}
              width={1640}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/share_cert_cutout.png"
              items={[
                { label: "PRICE ON JUN 11", value: "~£750 (PRE-PEAK!)" },
                { label: "CLAUSE 27 EFFECT", value: "SHIELDED SOUTH SEA SUBS", accent: true },
                { label: "FATAL MISCALCULATION", value: "SHARED MARGIN INVESTORS" },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3669}>
            <SafeKicker label="THE MONOPOLY GAMBLE · CRUSHING COMPETITORS FOR CASH FLOW" tone="ink" />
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
              <HeroMetricCard tag="BUBBLE ACT DATE" sub="14 days BEFORE peak!" accent="light" width={510} startFrame={-12}>
                11 JUN
              </HeroMetricCard>
              <HeroMetricCard tag="STOCK THAT DAY" sub="Still climbing to £1,050!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  ~£750
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="CLAUSE 27" sub="Protected South Sea!" accent="light" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                  EXEMPT
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/gavel_cutout.png"
              tag="WHY DIRECTORS FEARED RIVAL 'BUBBLES'"
              caption="Dozens of copycat stock promotions were draining London cash needed to meet South Sea's upcoming subscription installments."
              left={88}
              bottom={252}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep36/share_cert_cutout.png"
              tag="THE BOOMERANG BLIND SPOT"
              caption="Directors forgot that leveraged Exchange Alley traders held rival shares AND South Sea stock on the very same margin accounts."
              right={88}
              bottom={252}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "INTENDED TARGET", value: "RIVAL JOINT-STOCK FIRMS" },
                { label: "ACTUAL COLLATERAL", value: "SAME LONDON BROKERS", accent: true },
                { label: "TRIGGER DATE", value: "AUGUST 18, 1720 WRITS", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3670}>
            <SafeKicker label="MYTH VS. STATUTE · WHY THE BUBBLE ACT WAS NOT A POST-CRASH REFORM" tone="ink" />
            <MarkerSplitBar
              title="TEXTBOOK MYTH VS. *HARRIS (1994)* LEGAL RECORD"
              subtitle="South Sea didn't get regulated by surprise — it asked Parliament to weaponize corporate charters"
              segments={[
                { label: "Popular Myth: Post-Crash Crackdown", value: 38, displayValue: "MYTH" },
                { label: "1720 Record: Pre-Crash South Sea Monopoly Law", value: 62, displayValue: "PRE-CRASH LAW", isRed: true },
              ]}
              surface="crimson"
              x={88}
              y={176}
              width={1744}
              height={340}
              startFrame={-12}
              seed={3670}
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
              <div style={{ backgroundColor: NBE_COLORS.receipt, border: `3px solid ${NBE_COLORS.ink}`, padding: "20px 26px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.3 }}>
                  1. WHAT DIRECTORS HOPED FOR
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6 }}>
                  DRAIN RIVALS INTO SOUTH SEA
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 6, lineHeight: 1.3 }}>
                  Outlaw unchartered competitors and force every spare pound into South Sea's £1,000 installments.
                </div>
              </div>
              <div style={{ backgroundColor: NBE_COLORS.ink, border: "3px solid #FFFFFF", padding: "20px 26px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.3 }}>
                  2. WHAT HAPPENED AUGUST 18
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: "#FFFFFF", marginTop: 6 }}>
                  THE WRITS DETONATED MARGIN CALLS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.86)", marginTop: 6, lineHeight: 1.3 }}>
                  Serving writs on four big rivals crashed their stock ~30% in a week — triggering forced sales across Europe.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gavel_cutout.png"
              items={[
                { label: "JUNE 11 ACT", value: "PASSED PRE-PEAK" },
                { label: "AUGUST 18 WRITS", value: "4 MAJOR RIVALS HIT", accent: true },
                { label: "NEXT · SPARK", value: "SCIRE FACIAS CASCADE" },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_august_writs_spark (1777..2299) — SURFACE: CREAM ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep36/broll/broll_02.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="AUGUST 18, 1720 (JULIAN) · SCIRE FACIAS WRITS HIT FOUR RIVALS"
            badgeText="-30% IN 1 WEEK"
            badgeSub="August 18 writs hit 4 rivals and triggered a margin cascade."
            brightness={1.1}
          >
            <BrollFloatingStatChartNBE
              title="AUGUST 1720 SHOCKWAVE"
              unitLabel="FREHEN ET AL. '13"
              bars={[
                { label: "Jun 25 South Sea Peak", value: 1050, displayValue: "£1,050" },
                { label: "Aug 22 Books Reopen", value: 820, displayValue: "£820" },
                { label: "Rival Firms (1-Wk Drop)", value: 300, displayValue: "-30% SHOCK", isRed: true },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={S4[0].durationFrames + 20}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <DeskCameraCanvas
          worldWidth={1920}
          worldHeight={1080}
          keyframes={[
            { frame: 0, fx: 932, fy: 536, zoom: 1.02 },
            { frame: 65, fx: 984, fy: 544, zoom: 1.04 },
            { frame: S4[1].durationFrames - 1, fx: 960, fy: 540, zoom: 1.01 },
          ]}
        >
          {/* Strictly inside [96..1820] horizontal bounds and [112..968] vertical bounds */}
          <div
            style={{
              position: "absolute",
              left: 96,
              top: 112,
              width: 1724,
              height: 856,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* Top header bar */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                borderLeft: `10px solid ${NBE_COLORS.red}`,
                padding: "16px 26px",
                boxShadow: "0 14px 28px rgba(17,17,17,0.18)",
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  18 AUGUST 1720 [JULIAN] (29 AUG GREGORIAN) · FORENSIC CONTAGION MAP
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, lineHeight: 1.0, marginTop: 4 }}>
                  SCIRE FACIAS WRITS → -30% RIVAL CRASH → MARGIN CASCADE
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NBE_COLORS.red,
                  color: "#FFFFFF",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  padding: "8px 16px",
                  letterSpacing: 1.1,
                }}
              >
                FREHEN ET AL. (2013 JFE)
              </div>
            </div>

            {/* 3-column forensic chain strictly inside 1724px width */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.08fr 0.72fr 1.12fr",
                gap: 24,
                alignItems: "stretch",
              }}
            >
              {/* Column 1: The 4 Targeted Rival Firms */}
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `8px solid ${NBE_COLORS.ink}`,
                  padding: "22px 24px",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.10)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 12,
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.2 }}>
                  01 · FOUR RIVAL FIRMS SERVED WRITS
                </div>
                {[
                  { name: "YORK BUILDINGS CO.", desc: "Waterworks charter repurposed into land/finance boom" },
                  { name: "ROYAL LUSTRING CO.", desc: "Silk patent leveraged as Exchange Alley equity play" },
                  { name: "ENGLISH COPPER CO.", desc: "Mining charter trading heavily on London margin" },
                  { name: "WELSH COPPER CO.", desc: "Companion metal charter hit same day (18 Aug)" },
                ].map((firm) => (
                  <div
                    key={firm.name}
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `2px solid ${NBE_COLORS.ink}`,
                      borderLeft: `6px solid ${NBE_COLORS.red}`,
                      padding: "11px 16px",
                    }}
                  >
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 28, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0 }}>
                      {firm.name}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 3 }}>
                      {firm.desc}
                    </div>
                  </div>
                ))}
              </div>

              {/* Column 2: The 1-Week Shock Conduit */}
              <div
                style={{
                  backgroundColor: NBE_COLORS.red,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "24px 22px",
                  color: "#FFFFFF",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 16,
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.14)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.5, backgroundColor: NBE_COLORS.ink, padding: "6px 14px" }}>
                  IMMEDIATE SHOCK
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 108, fontWeight: 800, lineHeight: 0.9 }}>
                  -30%
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, lineHeight: 1.05 }}>
                  IN ONE SINGLE WEEK
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: "rgba(255,255,255,0.92)", lineHeight: 1.28 }}>
                  Rival &amp; insurance shares plunged across Exchange Alley, wiping out collateral cushions overnight.
                </div>
                <Img
                  src={staticFile("media/nbe/gavel_cutout.png")}
                  style={{ width: 120, height: 88, objectFit: "contain", filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.34))" }}
                />
              </div>

              {/* Column 3: Cross-Market Margin Cascade */}
              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "22px 26px",
                  color: "#FAFAF7",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 14,
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.14)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.2 }}>
                  02 · EUROPEAN MARGIN CASCADE
                </div>
                <div style={{ backgroundColor: "#181B22", border: "2px solid rgba(250,250,247,0.22)", padding: "14px 18px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    AUGUST 22 · TRANSFER BOOKS REOPEN AT £820
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 18, fontWeight: 600, color: "rgba(250,250,247,0.88)", marginTop: 4, lineHeight: 1.28 }}>
                    After 2 months frozen, pent-up sellers hit a cash-starved market — pushing South Sea down from £1,050 to £820 immediately.
                  </div>
                </div>
                <div style={{ backgroundColor: "#181B22", border: "2px solid rgba(250,250,247,0.22)", padding: "14px 18px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    LONDON + AMSTERDAM + PARIS MISSISSIPPI BUST
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 18, fontWeight: 600, color: "rgba(250,250,247,0.88)", marginTop: 4, lineHeight: 1.28 }}>
                    Cross-border speculators facing Paris Mississippi &amp; Amsterdam losses liquidated their most liquid holding: South Sea stock.
                  </div>
                </div>
                <div style={{ backgroundColor: NBE_COLORS.red, padding: "12px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800 }}>NEXT DOMINOS (SEPT 24)</span>
                  <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 800 }}>SWORD BLADE FAILS</span>
                </div>
              </div>
            </div>

            {/* Grounded footer bar inside [96..1820] */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: NBE_COLORS.receipt,
                border: `3px solid ${NBE_COLORS.ink}`,
                borderTop: `6px solid ${NBE_COLORS.red}`,
                padding: "14px 26px",
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>WRITS SERVED</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink }}>18 AUG 1720 (4 RIVALS)</div>
              </div>
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>1-WEEK RIVAL DROP</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.red }}>-30% MARGIN SHOCK</div>
              </div>
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>NEWTON ON AUG 24</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.red }}>BOUGHT 4TH SUB @ £1,000</div>
              </div>
            </div>
          </div>
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_12.mp4"
          playbackRate={0.82}
          startFrom={36}
          mode="split"
          side="right"
          kicker="THE LIQUIDITY BOOMERANG · AUG 1720"
          markerNote="Margin calls turned allies into forced sellers!"
          brightness={1.1}
        >
          <div
            style={{
              position: "absolute",
              left: 52,
              right: 52,
              top: 112,
              bottom: 100,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: "16px 22px",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                HARRIS (1994) · FREHEN ET AL. (2013 JFE)
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                HOW ATTACKING RIVALS BROKE SOUTH SEA
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ backgroundColor: "#FFFFFF", border: `2.5px solid ${NBE_COLORS.ink}`, padding: "18px 22px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  STEP 1 · AUG 18 WRITS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4, lineHeight: 1.28 }}>
                  York Buildings, Royal Lustring, English Copper, and Welsh Copper fell ~30% in seven days.
                </div>
              </div>
              <div style={{ backgroundColor: "#FFFFFF", border: `3px solid ${NBE_COLORS.red}`, borderTop: `8px solid ${NBE_COLORS.red}`, padding: "18px 22px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  STEP 2 · SHARED BALANCE SHEETS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4, lineHeight: 1.28 }}>
                  Leveraged investors had to dump South Sea stock the day transfer books reopened (Aug 22 at £820) to meet margin calls.
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                padding: "14px 20px",
              }}
            >
              <Img
                src={staticFile("media/ep36/mint_scale_cutout.png")}
                style={{ width: 88, height: 70, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  REVERSE REFLEXIVITY ENGAGED
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Once stock dropped, £11M+ in self-collateral loans turned toxic.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3671}>
              <SafeKicker label="CHAPTER 05 NEXT · SWORD BLADE BANK COLLAPSE & THE -88% CRASH" tone="red" />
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
                <HeroMetricCard tag="AUG 18 WRITS" sub="York, Lustring, Copper!" accent="light" width={510} startFrame={-12}>
                  4 RIVALS
                </HeroMetricCard>
                <HeroMetricCard tag="1-WEEK DROP" sub="Ignited Europe margin calls!" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    -30%
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="AUG 22 REOPEN" sub="Books opened £230 off peak!" accent="red" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                    £820
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/gavel_cutout.png"
                tag="THE SPARK BECAME A BANK RUN"
                caption="By September 24, South Sea's house lender — the Sword Blade Bank — failed after the Bank of England refused a rescue."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep36/newton_bust_cutout.png"
                tag="NEXT · AUDITING NEWTON'S EXACT DAMAGE"
                caption="How much did Isaac Newton actually lose in the -88% crash — and why sitting completely still would have beat him."
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/marble_bank_cutout.png"
                items={[
                  { label: "SEPT 24 COLLAPSE", value: "SWORD BLADE BANK FAILS" },
                  { label: "DEC 1720 CRASH", value: "£121–£124 (-88%)", accent: true },
                  { label: "NEXT CHAPTER", value: "EXCHANGE ALLEY CRASH", accent: true },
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
