import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DoctrineAuditDossier } from "../../../components/nbe/DoctrineAuditDossier";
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
  MarkerDonutChart,
  MarkerFlowDiagram,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp36Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH03 = getEp36Chapter("ch03");
const B1 = getBeat(CH03, "b01_unfixed_swap_loophole"); // 0..506 (506f)
const B2 = getBeat(CH03, "b02_surplus_stock_engine"); // 506..1240 (734f)
const B3 = getBeat(CH03, "b03_ten_percent_margin"); // 1240..1693 (453f)
const B4 = getBeat(CH03, "b04_self_collateral_loans"); // 1693..2290 (597f)

const S1 = sliceSubShots(B1, 135); // [127, 127, 126, 126]
const S2 = sliceSubShots(B2, 155); // [147, 147, 147, 147, 146]
const S3 = sliceSubShots(B3, 155); // [151, 151, 151]
const S4 = sliceSubShots(B4, 155); // [150, 149, 149, 149]

/**
 * Strictly disjoint B-roll clips for Ch03 (broll_02 & broll_04 ONLY):
 * S1[0](127, broll_02) + S1[2](126, broll_02 split) + S2[1](147, broll_04)
 * + S3[0](151, broll_04) + S4[1](149, broll_02 split)
 * = 700f (30.6% of 2290f).
 */
export const brollDurationFrames = 700;

export const Ep36Ch03: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 8, src: "audio/sfx/switch.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 18, src: "audio/sfx/switch.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_unfixed_swap_loophole (0..506) — SURFACE: CREAM ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_13.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="CHAPTER 03 · MARCH 23, 1720 · THE HOUSE OF COMMONS LOOPHOLE"
          badgeText="UNFIXED RATIO"
          badgeSub="Parliament rejected fixing the conversion price on March 23."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/marble_bank_cutout.png"
            label="6 GEO. I, C. 4 LOOPHOLE"
            sublabel="Higher price = free equity!"
            position="top-right"
            stickerSize={190}
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 20}
            seed={3640}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3641}>
              <SafeKicker label="STATUTORY AUDIT · SOUTH SEA ACT (6 GEO. I, C. 4) CONVERSION LOOPHOLE" tone="red" />
              <div style={{ position: "absolute", left: 148, top: 186 }}>
                <DoctrineAuditDossier
                  dossierTag="STATUTE VS. MATH · SOUTH SEA ACT (6 GEO. I, C. 4) × 1720 DEBT SWAP"
                  treatiseRef="HOUSE OF COMMONS · MAR 23, 1720"
                  treatiseBadge="6 GEO. I"
                  treatiseTitle="THE UNFIXED CONVERSION CLAUSE"
                  quoteLead="Commons rejected locking a fixed share ratio. Authorized stock rose £1-for-£1 with debt absorbed — so "
                  quoteEmphasis="higher prices printed free surplus stock"
                  quoteTail=" for directors to sell straight back into London's market."
                  treatiseNote="Dale, Johnson & Tang (2005 EHR): The missing clause turned price inflation into instant balance-sheet equity."
                  bridgeLabel="SWAP MATH"
                  filingRef="AT £300 PER SHARE · APR 1720"
                  filingBadge="£300"
                  filingTitle="SURPLUS EQUITY ENGINE"
                  filingRows={[
                    { label: "Crown Debt Absorbed", value: "£31.5M", tone: "ink" },
                    { label: "Stock Owed @ £300/sh", value: "£10.5M", tone: "muted" },
                    { label: "Nominal Surplus Stock", value: "£21.0M", tone: "red", highlight: true },
                    { label: "Market Value of Surplus", value: "£63.0M", tone: "red", highlight: true },
                  ]}
                  bottomMetricLabel="FREE MARKET SURPLUS"
                  bottomMetricValue="£63M"
                  verdictLabel="UNFIXED LOOPHOLE"
                  verdictTone="red"
                  footerCaption="Every jump in share price cut shares owed to bondholders — turning debt relief into a self-funding bubble machine."
                  startFrame={-12}
                  stampFrame={6}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_11.mp4"
          playbackRate={0.82}
          startFrom={36}
          mode="split"
          side="right"
          kicker="WESTMINSTER · 6 GEO. I, C. 4"
          markerNote="£1 stock authorized for £1 debt!"
          brightness={1.06}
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
                MECHANIC 01 · PAR-VALUE AUTHORIZATION
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                HOW ONE MISSING LINE BENT MATH
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { k: "1. ABSORB £31.5M CROWN DEBT", v: "South Sea got legal authority to issue £31.5M of new nominal stock (par £100)." },
                { k: "2. PAY BONDHOLDERS AT MARKET", v: "Instead of fixing a 1-for-1 swap, debtholders got fewer shares whenever stock traded above £100." },
                { k: "3. KEEP EVERY LEFTOVER SHARE", v: "Any authorized stock not handed to debtholders became company surplus to sell for cash." },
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
                src={staticFile("media/nbe/gavel_cutout.png")}
                style={{ width: 88, height: 70, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  MARCH 23, 1720 VOTE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                  MPs rejected fixed terms — and hundreds bought shares themselves.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3642}>
            <SafeKicker label="REFLEXIVE FEEDBACK · WHY HIGHER PRICES MADE THE COMPANY RICHER" tone="ink" />
            <MarkerFlowDiagram
              title="THE 1720 *REFLEXIVE LOOP* INSIDE SOUTH SEA"
              subtitle="Because conversion terms stayed unfixed, rising share prices directly created book value out of thin air"
              layout="loop"
              surface="cream"
              x={88}
              y={170}
              width={1744}
              height={580}
              startFrame={-12}
              seed={3642}
              nodes={[
                { id: "price", label: "HIGHER PRICE", sub: "£128 → £300 → £800" },
                { id: "fewer", label: "FEWER SHARES", sub: "Owed to Debtholders" },
                { id: "surplus", label: "MORE SURPLUS", sub: "Sold to Fund Bubble", isRed: true },
              ]}
              edges={[
                { from: "price", to: "fewer", label: "Unfixed Ratio" },
                { from: "fewer", to: "surplus", label: "Leftover Equity", isRed: true },
                { from: "surplus", to: "price", label: "Self-Loans & Buzz", isRed: true },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/share_cert_cutout.png"
              items={[
                { label: "AUTHORIZED PAR", value: "£1 STOCK PER £1 DEBT" },
                { label: "LOOPHOLE EFFECT", value: "PRICE ↑ → SURPLUS ↑", accent: true },
                { label: "NEXT · WATERFALL", value: "£63M @ £300/SHARE", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_surplus_stock_engine (506..1240) — SURFACE: INK ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3643}>
              <SafeKicker label="THE SURPLUS WATERFALL · HOW £31.5M DEBT GENERATED £63M SURPLUS" tone="red" />
              <MarkerWaterfallChart
                title="AT £300/SHARE, THE SWAP MINTED *£63M SURPLUS*"
                subtitle="Exact Dale, Johnson & Tang (2005 EHR) arithmetic: £31.5M debt settled with £10.5M stock leaves £21M par (£63M market)"
                steps={[
                  { label: "Debt Absorbed", delta: 31.5, displayValue: "£31.5M", kind: "start" },
                  { label: "Stock @ £300", delta: -10.5, displayValue: "-£10.5M", kind: "negative" },
                  { label: "Nominal Surplus", delta: 21.0, displayValue: "£21.0M", kind: "total" },
                  { label: "3× Market Val.", delta: 42.0, displayValue: "+£42.0M", kind: "positive", isRed: true },
                  { label: "Market Surplus", delta: 63.0, displayValue: "£63.0M", kind: "total", isRed: true },
                ]}
                surface="ink"
                x={88}
                y={176}
                width={1744}
                height={590}
                startFrame={-12}
                seed={3643}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep36/share_cert_cutout.png"
                items={[
                  { label: "DEBT SWAPPED", value: "£31.5M AUTHORIZED" },
                  { label: "PAID TO HOLDERS", value: "£10.5M STOCK @ £300" },
                  { label: "FREE SURPLUS", value: "£21M PAR / £63M MKT", accent: true },
                ]}
                bottom={100}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_03.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="LEDGER ALCHEMY · PRINTING SURPLUS EQUITY WITH INK & MOMENTUM"
          badgeText="£63M SURPLUS"
          badgeSub="Every £100 rise in share price multiplied free company equity."
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="SURPLUS MATH AT £300"
            unitLabel="£ MILLIONS"
            bars={[
              { label: "Stock to Debtholders", value: 10.5, displayValue: "£10.5M" },
              { label: "Nominal Surplus Stock", value: 21.0, displayValue: "£21.0M" },
              { label: "Market Surplus Value", value: 63.0, displayValue: "£63.0M", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S2[1].durationFrames + 20}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3644}>
            <SafeKicker label="THE PROFIT INCENTIVE · WHY DIRECTORS NEEDED STOCK ABOVE £300" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <EditorialBarChart
                title="£63M SURPLUS DWARFED THE *£7.57M* CROWN BID"
                subtitle="Audited South Sea debt-swap components at £300/share (Dale, Johnson & Tang 2005 EHR)"
                rows={[
                  { label: "Exchequer Bid (Cost)", value: 7.57, displayValue: "£7.57M", note: "Max payment promised to the British Treasury" },
                  { label: "Stock to Bondholders", value: 10.5, displayValue: "£10.5M", note: "Par stock needed to buy £31.5M debt at £300" },
                  { label: "Nominal Surplus Left", value: 21.0, displayValue: "£21.0M", note: "Unissued par shares retained by South Sea" },
                  { label: "Market Surplus Value", value: 63.0, displayValue: "£63.0M", isRed: true, note: "Over 8× the Crown bid — before £1,000 peak!" },
                ]}
                maxValue={70}
                surface="ink"
                framed={false}
                width={1744}
                height={580}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3644}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "TREASURY COST", value: "UP TO £7.57 MILLION" },
                { label: "SURPLUS @ £300", value: "£63.0 MILLION MARKET", accent: true },
                { label: "ENGINE CATCH", value: "ONLY WORKS IF PRICE ↑", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3645}>
            <SafeKicker label="THE PAPER WINDLASS · TURNING EXPECTATIONS INTO EQUITY" tone="red" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep36/share_cert_cutout.png"
              backgroundWord="£63M"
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
              cutoutSrc="media/ep36/mint_scale_cutout.png"
              items={[
                { label: "SHIPPING ASSETS", value: "UNCHANGED IN 1720" },
                { label: "SURPLUS EQUITY", value: "£63M AT £300/SHARE", accent: true },
                { label: "NEXT LEVER", value: "10%–20% DOWN MARGIN" },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3646}>
            <SafeKicker label="THE SURPLUS EQUATION · ONE FRAGILE REQUIREMENT" tone="red" />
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
              <HeroMetricCard tag="DEBT ABSORBED" sub="Public war annuities!" accent="light" width={510} startFrame={-12}>
                £31.5M
              </HeroMetricCard>
              <HeroMetricCard tag="NOMINAL SURPLUS" sub="Retained par stock!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  £21.0M
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="MARKET SURPLUS" sub="At £300/share alone!" accent="red" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  £63.0M
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="THE ONE CATCH IN THE ENGINE"
              caption="The surplus machine only minted cash while buyers kept bidding the stock higher — if prices stalled, the loop died."
              left={88}
              bottom={252}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep36/share_cert_cutout.png"
              tag="HOW DIRECTORS KEPT DEMAND ROARING"
              caption="They opened four leveraged Money Subscriptions requiring just 10% to 20% cash down — flooding Exchange Alley with credit."
              right={88}
              bottom={252}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/shilling_note_cutout.png"
              items={[
                { label: "FUEL #1", value: "UNFIXED DEBT SWAP" },
                { label: "FUEL #2", value: "10%–20% INSTALLMENTS", accent: true },
                { label: "FUEL #3", value: ">£11M SELF-LOANS", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_ten_percent_margin (1240..1693) — SURFACE: CRIMSON ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep36/broll/broll_09.mp4"
            playbackRate={0.85}
            startFrom={32}
            mode="fullbleed"
            kicker="INSTALLMENT LEVERAGE · FOUR MONEY SUBSCRIPTIONS (APR–AUG 1720)"
            badgeText="10%–20% DOWN"
            badgeSub="Buyers controlled £1,000 shares for just 10% to 20% down."
            brightness={1.08}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/shilling_note_cutout.png"
              label="10%–20% MARGIN SCRIP"
              sublabel="£300 → £400 → £1,000!"
              position="top-right"
              stickerSize={190}
              startFrame={-6}
              durationFrames={S3[0].durationFrames + 20}
              seed={3647}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3648}>
            <SafeKicker label="THE LEVERAGE DIALS · HOW INSTALLMENTS SUPERCHARGED BIDS" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 224,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 44,
              }}
            >
              <SplitFlapCounterNBE
                label="REQUIRED DOWN PAYMENT"
                fromValue="20% DOWN"
                toValue="10% DOWN"
                flipFrame={6}
                flipDuration={10}
                tone="ink"
                width={530}
                fontSize={82}
              />
              <SplitFlapCounterNBE
                label="SUBSCRIPTION ISSUE PRICE"
                fromValue="£300"
                toValue="£1,000"
                flipFrame={12}
                flipDuration={10}
                tone="ink"
                width={530}
                fontSize={82}
              />
              <SplitFlapCounterNBE
                label="PROMISED DIVIDEND LURE"
                fromValue="6% PAR"
                toValue="30–50%"
                flipFrame={18}
                flipDuration={10}
                tone="ink"
                width={530}
                fontSize={82}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep36/share_cert_cutout.png"
              tag="10× EFFECTIVE SPECULATIVE LEVERAGE"
              caption="Paying 10% down on £400 or £1,000 subscription scrip meant buyers risked small cash deposits for huge upside."
              left={88}
              bottom={252}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/shilling_note_cutout.png"
              tag="STAGGERED INSTALLMENTS = FUTURE CLIFF"
              caption="Every subscription committed buyers to months of later cash calls — safe while rising, lethal the moment prices fell."
              right={88}
              bottom={252}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/mint_scale_cutout.png"
              items={[
                { label: "1ST & 2ND SUBS", value: "£300 (20%) · £400 (10%)" },
                { label: "3RD & 4TH SUBS", value: "£1,000 (10% / 20%)", accent: true },
                { label: "DIVIDEND PROMISE", value: "30%–50% PROMISED", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3649}>
            <SafeKicker label="THE FOUR MONEY SUBSCRIPTIONS · VERIFIED 1720 SCHEDULE" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="DALE, JOHNSON & TANG (2005 EHR) · TEMIN & VOTH (2004 AER)"
              filingMeta="FOUR MONEY SUBSCRIPTIONS · APRIL 14 TO AUGUST 24, 1720 (JULIAN CALENDAR)"
              excerptLines={[
                {
                  text: "South Sea issued four Money Subscriptions at £300 (14 Apr, 20% down), £400 (29 Apr, 10% down), £1,000 (16–17 Jun, 10% down), and £1,000 (24 Aug, 20% down).",
                  highlightPhrase: "£300 (14 Apr, 20% down), £400 (29 Apr, 10% down), £1,000 (16–17 Jun, 10% down)",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "To keep new subscriptions selling above £1,000, directors promised lavish 30% to 50% future dividends — backed not by shipping profit, but by endless new stock buyers.",
                  highlightPhrase: "promised lavish 30% to 50% future dividends",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="10% down turned London into a leveraged casino!"
              x={140}
              y={176}
              width={1640}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/share_cert_cutout.png"
              items={[
                { label: "APR SUBSCRIPTIONS", value: "£300 (20%) & £400 (10%)" },
                { label: "JUN & AUG SUBS", value: "£1,000 ISSUE PRICE", accent: true },
                { label: "HIDDEN BACKSTOP", value: ">£11M SELF-LOANS", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_self_collateral_loans (1693..2290) — SURFACE: CREAM ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3650}>
              <SafeKicker label="THE CREDIT & CORRUPTION LEDGER · SELF-COLLATERAL LOANS + 578 MPs" tone="red" />
              <MarkerDonutChart
                title="OVER *£11 MILLION* LENT AGAINST ITS OWN STOCK"
                subtitle="South Sea lent >£11M on its own shares/scrip at 4%–5% while wiring £3.5M+ in MP subscriptions & £574.5K off-books"
                slices={[
                  { label: "Self-Collateral Loans (4%–5%)", value: 11.0, displayValue: "£11M+", isRed: true },
                  { label: "578 MPs Subscribed", value: 3.5, displayValue: "£3.5M+" },
                  { label: "Off-Books Elite Stock", value: 0.5745, displayValue: "£574.5K" },
                ]}
                centerLabel="£11M+"
                centerSub="SELF-LOANS"
                surface="cream"
                x={88}
                y={170}
                width={1744}
                height={590}
                startFrame={-12}
                seed={3650}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/gavel_cutout.png"
                items={[
                  { label: "SELF-LOANS (4–5%)", value: ">£11M ON OWN STOCK", accent: true },
                  { label: "PARLIAMENT CAPTURE", value: "578 MPs (>£3.5M SUBS)" },
                  { label: "DIVIDEND LURE", value: "30%–50% PROMISED", accent: true },
                ]}
                bottom={100}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_14.mp4"
          playbackRate={0.82}
          startFrom={40}
          mode="split"
          side="left"
          kicker="PARLIAMENTARY CAPTURE · 1720"
          markerNote="578 MPs bought in — Aislabie sent to Tower!"
          brightness={1.06}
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
                HARRIS (1994 JEH) · OXFORD ARCHIVE
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                HOW SOUTH SEA BOUGHT WESTMINSTER
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ backgroundColor: "#FFFFFF", border: `2.5px solid ${NBE_COLORS.ink}`, padding: "18px 22px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  578 MEMBERS OF PARLIAMENT
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                  OVER £3.5M IN SUBSCRIPTIONS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Lawmakers voting on the company's rules were personally exposed to its stock price.
                </div>
              </div>
              <div style={{ backgroundColor: "#FFFFFF", border: `3px solid ${NBE_COLORS.red}`, borderTop: `8px solid ${NBE_COLORS.red}`, padding: "18px 22px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  £574,500 OFF-BOOKS ELITE STOCK
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                  CHANCELLOR AISLABIE: £20K BRIBE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Off-books stock options handed risk-free profits to insiders — later landing Aislabie in the Tower.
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
                src={staticFile("media/nbe/gavel_cutout.png")}
                style={{ width: 88, height: 70, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  ZERO INDEPENDENT BRAKES
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                  With MPs riding the bubble, nobody wanted to stop the party.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3651}>
            <SafeKicker label="THE SELF-COLLATERAL PUMP · LENDING CASH AGAINST ITS OWN SHARES" tone="ink" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              x={680}
              y={214}
              cutoutWidth={490}
              rotationDeg={-2}
              startFrame={-10}
              callouts={[
                {
                  fromX: 520,
                  fromY: 344,
                  toX: 720,
                  toY: 382,
                  label: ">£11M SELF-LOANS",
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
                  label: "4%–5% CHEAP CREDIT",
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
                  label: "30–50% PROMISED DIV.",
                  noteX: 1296,
                  noteY: 498,
                  curveOffset: -24,
                  startFrame: -10,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/share_cert_cutout.png"
              items={[
                { label: "COMPANY CREDIT", value: ">£11M ON OWN SCRIP", accent: true },
                { label: "INTEREST CHARGED", value: "4%–5% CHEAP MARGIN" },
                { label: "COLLATERAL TRAP", value: "SAFE ONLY WHILE UP" },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3652}>
              <SafeKicker label="CHAPTER 04 NEXT · HOW THE MACHINE BROKE NEWTON'S DISCIPLINE" tone="red" />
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
                <HeroMetricCard tag="SELF-LOANS" sub="Lent on its own shares!" accent="light" width={510} startFrame={-12}>
                  &gt;£11M
                </HeroMetricCard>
                <HeroMetricCard tag="PARLIAMENT IN" sub="Subscribed >£3.5M!" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    578 MPs
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="OFF-BOOKS STOCK" sub="Aislabie took £20K!" accent="red" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                    £574.5K
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/gavel_cutout.png"
                tag="ENGINE AT MAXIMUM VELOCITY"
                caption="Unfixed swaps, 10% down payments, and £11M+ in self-loans launched South Sea vertically through late May 1720."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep36/newton_bust_cutout.png"
                tag="NEXT · THREE WEEKS OF SIDELINE ENVY"
                caption="Newton sat safely in Bank annuities — watching his old stock double from £350 to £700 in 21 days."
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep36/share_cert_cutout.png"
                items={[
                  { label: "MAY 20 → JUN 1", value: "£400 → £700 SURGE" },
                  { label: "NEWTON'S BREAK", value: "JUNE 14 RE-ENTRY", accent: true },
                  { label: "NEXT CHAPTER", value: "THE RE-ENTRY TRAP", accent: true },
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
