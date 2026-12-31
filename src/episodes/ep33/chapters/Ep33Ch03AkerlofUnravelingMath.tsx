import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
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
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import {
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { AsymmetricLemonCollapseBoard } from "../../../components/nbe/AsymmetricLemonCollapseBoard";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp33Chapter,
} from "./chapterHelpers";

const CH03 = getEp33Chapter("ch03");
const B1 = getBeat(CH03, "b01_peach_vs_lemon_setup"); // 0..636 (636f)
const B2 = getBeat(CH03, "b02_blind_offer_trap"); // 636..1138 (502f)
const B3 = getBeat(CH03, "b03_unraveling_spiral"); // 1138..1752 (614f)

const S1 = [
  { id: "b01_broll_cash", startFrame: 0, durationFrames: 134 },
  { id: "b01_peach_lemon_split", startFrame: 134, durationFrames: 170 },
  { id: "b01_transparent_gains", startFrame: 304, durationFrames: 198 },
  { id: "b01_broll_fanned", startFrame: 502, durationFrames: B1.durationFrames - 502 }, // 134f
];

const S2 = [
  { id: "b02_hero_collapse_board", startFrame: 0, durationFrames: 228 },
  { id: "b02_broll_ten_bills", startFrame: 228, durationFrames: 134 },
  { id: "b02_midpoint_flow", startFrame: 362, durationFrames: B2.durationFrames - 362 }, // 140f
];

const S3 = [
  { id: "b03_broll_highway_aerial", startFrame: 0, durationFrames: 134 },
  { id: "b03_staged_wtp_gap", startFrame: 134, durationFrames: 206 },
  { id: "b03_formal_proof_card", startFrame: 340, durationFrames: 138 },
  { id: "b03_collapse_verdict", startFrame: 478, durationFrames: B3.durationFrames - 478 }, // 136f
];

/**
 * 4 unique daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch02 or Ch04:
 * S1[0](134, broll_11) + S1[3](134, broll_12) + S2[1](134, broll_13) + S3[0](134, broll_15)
 * = 536f (30.6% of 1752f).
 */
export const brollDurationFrames = 536;

export const Ep33Ch03AkerlofUnravelingMath: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 12, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 12, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_peach_vs_lemon_setup (0..636) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_11.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="AKERLOF'S 1970 PROOF · STRIPPED-DOWN USED-CAR LOT"
          badgeText="50% PEACH · 50% LEMON"
          badgeSub="Buyers value every car 1.5× higher than owners — all should trade."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep33/red_sedan_cutout.png"
            label="TRANSPARENT LOT"
            sublabel="Peaches high, lemons cheap!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
            seed={3330}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3331}>
            <SafeKicker label="THE LOT SETUP · HALF SPOTLESS PEACHES, HALF HIDDEN LEMONS" tone="red" />
            <MarkerSplitBar
              title="USED-CAR LOT MIX: *50% PEACHES* vs. 50% LEMONS"
              subtitle="Akerlof (1970) Sec. II setup: quality q ~ Uniform[0, 2] — gains from trade exist for every q > 0"
              segments={[
                { label: "Spotless Peaches (High Quality q)", value: 50, displayValue: "50% PEACHES" },
                { label: "Hidden Lemons (Low Quality q)", value: 50, displayValue: "50% LEMONS", isRed: true },
              ]}
              surface="cream"
              x={88}
              y={212}
              width={1744}
              height={390}
              startFrame={-12}
              seed={3331}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep33/fresh_lemon_cutout.png"
              items={[
                { label: "QUALITY RANGE", value: "q ~ UNIFORM [0, 2]" },
                { label: "SELLER FLOOR", value: "1.0× q (KNOWS q)" },
                { label: "BUYER VALUATION", value: "1.5× q (+50% GAIN)", accent: true },
              ]}
              bottom={108}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3332}>
              <SafeKicker label="TRANSPARENT WORLD · PROFITABLE DEALS SHOULD CLEAR THE LOT" tone="red" />
              <MarkerChart
                title="FULL TRANSPARENCY: *1.5× BUYER VALUE* CLEARS EVERY CAR"
                subtitle="When buyers see quality q, buyer willingness-to-pay (1.50q) exceeds seller reservation (1.00q) at every tier"
                data={[
                  { label: "Lemon Seller Floor", value: 40, displayValue: "1.0× q (Low)" },
                  { label: "Lemon Buyer Value", value: 60, displayValue: "1.5× q (Deals!)" },
                  { label: "Peach Seller Floor", value: 100, displayValue: "1.0× q (High)" },
                  { label: "Peach Buyer Value", value: 150, displayValue: "1.5× q (Deals!)", isRed: true },
                ]}
                maxValue={175}
                surface="ink"
                x={120}
                y={176}
                width={1680}
                height={610}
                startFrame={-12}
                seed={3332}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "PEACHES TRADE", value: "HIGH PRICE (CLEAR)" },
                  { label: "LEMONS TRADE", value: "CHEAP PRICE (CLEAR)" },
                  { label: "TOTAL LOT SURPLUS", value: "100% PROFITABLE", accent: true },
                ]}
                bottom={108}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_12.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="MUTUALLY PROFITABLE · BUYERS VALUE EVERY CAR 50% HIGHER"
          badgeText="1.5× BUYER VALUE"
          badgeSub="With clear quality, every car trades — until buyers go blind."
          brightness={1.0}
        >
          <BrollFloatingStatChartNBE
            title="AKERLOF SEC. II VALUATION"
            unitLabel="PER UNIT q"
            bars={[
              { label: "Seller Floor", value: 100, displayValue: "1.00× q" },
              { label: "Buyer Value", value: 150, displayValue: "1.50× q (+50%)", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S1[3].durationFrames + 24}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_blind_offer_trap (636..1138) — HERO INNOVATION BET ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3333}>
              <SafeKicker label="HERO FORENSIC BOARD · AKERLOF ADVERSE SELECTION UNRAVELING" tone="red" />
              <SourceBadge
                tag="QJE 84(3) · 1970"
                text="Seller Private Info -> Blind Midpoint Bid E[q]=p/2 -> 0.75p < p Collapse"
                right={88}
                top={112}
              />
              <div style={{ position: "absolute", left: 88, top: 176 }}>
                <AsymmetricLemonCollapseBoard
                  width={1744}
                  startFrame={-12}
                  stampFrame={8}
                  cutoutSrc="media/ep33/fresh_lemon_cutout.png"
                />
              </div>
              <ContrastPenTag
                text="Midpoint bid poisons the lot!"
                right={112}
                bottom={124}
                fontSize={36}
                rotateDeg={-1.4}
                startFrame={105}
                tone="red"
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_13.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="THE MIDPOINT TRAP · LEMONS SPRINT TO CASH, PEACHES DRIVE HOME"
          badgeText="BLIND AVG BID"
          badgeSub="A midpoint offer drives clean owners right off the lot."
          brightness={1.0}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="LEMONS GRAB CASH"
            sublabel="Peaches reject lowball offer!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S2[1].durationFrames + 24}
            seed={3334}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3335}>
            <SafeKicker label="ADVERSE SELECTION LOOP · WHY AVERAGE BIDS POISON THE POOL" tone="red" />
            <MarkerFlowDiagram
              title="HOW A *MIDPOINT BID* EMPTIES THE GOOD CARS"
              subtitle="Blind buyers bid average quality E[q] = p/2 — selecting against honest owners of clean peaches"
              layout="horizontal"
              surface="ink"
              nodes={[
                { id: "f1", label: "BLIND BUYER", sub: "Bids average E[q]" },
                { id: "f2", label: "PEACHES EXIT", sub: "Reject lowball bid", isRed: true },
                { id: "f3", label: "LEMONS STAY", sub: "Sprint for cash", isRed: true },
                { id: "f4", label: "QUALITY SINKS", sub: "Buyer cuts bid again" },
              ]}
              edges={[
                { from: "f1", to: "f2", label: "Too Low", isRed: true },
                { from: "f2", to: "f3", label: "Pool Sours", isRed: true },
                { from: "f3", to: "f4", label: "Slash Offer" },
              ]}
              x={88}
              y={176}
              width={1744}
              height={460}
              startFrame={-12}
              seed={3335}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 664,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2px solid rgba(250,250,247,0.28)",
                  borderLeft: "6px solid #FAFAF7",
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: "#D5D2CA", letterSpacing: 1.2 }}>
                  PEACH OWNERS (HIGH QUALITY q)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "#FAFAF7", marginTop: 6, lineHeight: 1.3 }}>
                  Refuse a midpoint offer priced for average quality—and pull spotless cars off the market.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2px solid ${NBE_SURFACES.ink.accentText}`,
                  borderLeft: `6px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.2 }}>
                  LEMON OWNERS (LOW QUALITY q)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "#FAFAF7", marginTop: 6, lineHeight: 1.3 }}>
                  Sprint to accept any pooled offer above their broken car&apos;s true worth—souring the pool.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep33/fresh_lemon_cutout.png"
              items={[
                { label: "LEMON OWNERS", value: "SPRINT TO SELL", accent: true },
                { label: "PEACH OWNERS", value: "DRIVE STRAIGHT HOME" },
                { label: "REMAINING POOL", value: "AVERAGE QUALITY FALLS", accent: true },
              ]}
              bottom={108}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_unraveling_spiral (1138..1752) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep33/broll/broll_15.mp4"
            playbackRate={0.9}
            mode="fullbleed"
            kicker="THE UNRAVELING SPIRAL · AVERAGE QUALITY DROPS EVERY ROUND"
            badgeText="0.75p < p ALWAYS"
            badgeSub="Even valuing cars at 1.5× seller floor, blind buyers never bid above three-quarters of asking price."
            brightness={1.16}
          >
            <BrollFloatingStatChartNBE
              title="AKERLOF EQUILIBRIUM GAP"
              unitLabel="AT ANY ASK p"
              bars={[
                { label: "Asking Price (p)", value: 100, displayValue: "1.00p" },
                { label: "Buyer Max WTP", value: 75, displayValue: "0.75p (NO DEAL)", isRed: true },
                { label: "Avg Quality E[q]", value: 50, displayValue: "0.50p" },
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
          <MotionHold seed={3336}>
            <SafeKicker label="THE 0.75p GAP · BUYER MAX BID NEVER MEETS ASKING PRICE p" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <StagedMarkerLineChart
                title="UNRAVELING MATH: *BUYER MAX WTP (0.75p)* VS. ASK (p)"
                subtitle="At every asking price p > 0, E[q | q <= p] = p/2, so max buyer bid (3/2)(p/2) = 0.75p stays 25% below p"
                surface="cream"
                width={1744}
                height={620}
                maxValue={118}
                calloutText="STRICT 25% GAP AT EVERY p > 0: 0.75p < p -> DEMAND = 0"
                calloutFrame={12}
                seed={3336}
                series={[
                  {
                    name: "Seller Asking Price (1.00p)",
                    isRed: false,
                    revealStartFrame: -12,
                    revealDurationFrames: 18,
                    points: [
                      { label: "Round 1 (p=2.0)", value: 100, displayValue: "Ask p = 2.00" },
                      { label: "Round 2 (p=1.5)", value: 100, displayValue: "Ask p = 1.50" },
                      { label: "Round 3 (p=1.0)", value: 100, displayValue: "Ask p = 1.00" },
                      { label: "Round 4 (p=0.5)", value: 100, displayValue: "Ask p = 0.50" },
                    ],
                  },
                  {
                    name: "Buyer Max WTP (0.75p)",
                    isRed: true,
                    revealStartFrame: 2,
                    revealDurationFrames: 20,
                    points: [
                      { label: "Round 1 (p=2.0)", value: 75, displayValue: "Bid = 1.50 (0.75p)" },
                      { label: "Round 2 (p=1.5)", value: 75, displayValue: "Bid = 1.13 (0.75p)" },
                      { label: "Round 3 (p=1.0)", value: 75, displayValue: "Bid = 0.75 (0.75p)" },
                      { label: "Round 4 (p=0.5)", value: 75, displayValue: "Bid = 0.38 (0.75p)" },
                    ],
                  },
                ]}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep33/fresh_lemon_cutout.png"
              items={[
                { label: "EXPECTED QUALITY", value: "E[q | q <= p] = 0.50p" },
                { label: "BUYER MAX WTP", value: "1.5 × (0.50p) = 0.75p", accent: true },
                { label: "CLEARING PRICE", value: "p = 0, Q = 0 (COLLAPSE)", accent: true },
              ]}
              bottom={108}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3337}>
            <SafeKicker label="QJE SECTION II PROOF · WHY DEMAND EQUALS ZERO AT EVERY p > 0" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="AKERLOF (1970) · QUARTERLY JOURNAL OF ECONOMICS · SECTION II"
              filingMeta="DOI: 10.2307/1879431 · UNIFORM QUALITY DISTRIBUTION q ~ [0, 2]"
              excerptLines={[
                {
                  text: "At any asking price p > 0, only owners with quality q <= p offer cars, lowering average lot quality to E[q | q <= p] = p/2.",
                  highlightPhrase: "lowering average lot quality to E[q | q <= p] = p/2",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Even though buyers value cars at (3/2)q, maximum blind willingness-to-pay is (3/2)(p/2) = 0.75p < p — collapsing trade to zero.",
                  highlightPhrase: "(3/2)(p/2) = 0.75p < p — collapsing trade to zero",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Good cars vanish. Bad cars crowd them out!"
              x={140}
              y={176}
              width={1540}
              startFrame={-10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/rubber_stamp_cutout.png"
              items={[
                { label: "BUYER PREFERENCE", value: "1.5× SELLER FLOOR" },
                { label: "BLIND OFFER CAP", value: "0.75p (THREE-QUARTERS)", accent: true },
                { label: "EQUILIBRIUM", value: "TOTAL MARKET COLLAPSE", accent: true },
              ]}
              bottom={108}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3338}>
              <SafeKicker label="THE MATHEMATICAL VERDICT · BAD DRIVES OUT GOOD" tone="ink" />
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
                <HeroMetricCard tag="BUYER VALUATION" sub="50% gains exist on every car!" accent="light" width={510} startFrame={-10}>
                  1.50q
                </HeroMetricCard>
                <HeroMetricCard tag="MAX BLIND BID" sub="Always 25% below ask p!" accent="ink" width={510} startFrame={-10}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    0.75p
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="EQUILIBRIUM TRADE" sub="Market completely unravels!" accent="light" width={510} startFrame={-10}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                    Q = 0
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep33/fresh_lemon_cutout.png"
                tag="ADVERSE SELECTION"
                caption="When quality cannot be verified, the worst units stay in the pool while the cleanest units withdraw."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep33/red_sedan_cutout.png"
                tag="NEXT · REAL U.S. CURVES"
                caption="Watch how that exact buyer suspicion shows up across 950,000 real American cars from Day 1 to Year 5."
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "FORMAL RULE", value: "0.75p < p AT ALL p > 0" },
                  { label: "PEACHES", value: "EXIT THE LOT", accent: true },
                  { label: "RESULT", value: "DEMAND COLLAPSES TO 0", accent: true },
                ]}
                bottom={108}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
