import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp42Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH06 = getEp42Chapter("ch06");
const B1 = getBeat(CH06, "b01_card_ban_moment"); // 0..439 (439f)
const B2 = getBeat(CH06, "b02_mint_halt_quote"); // 439..889 (450f)
const B3 = getBeat(CH06, "b03_peer_country_proof"); // 889..1305 (416f)
const B4 = getBeat(CH06, "b04_paper_kill_rule"); // 1305..1744 (439f)
const B5 = getBeat(CH06, "b05_gao_2019_flip"); // 1744..2280 (536f)

/** Each of 4 disjoint Ch06 B-roll shots runs 150f with a mid-shot overlay swap at f72 (<= 2.6s per visual state). */
const BROLL_SHOT_DUR = 150;

const S1 = sliceSubShots({ ...B1, durationFrames: B1.durationFrames - BROLL_SHOT_DUR }, 135); // [97, 96, 96]
const S2 = sliceSubShots({ ...B2, durationFrames: B2.durationFrames - BROLL_SHOT_DUR }, 135); // [100, 100, 100]
const S3 = sliceSubShots(B3, 135); // [104, 104, 104, 104]
const S4 = sliceSubShots({ ...B4, durationFrames: B4.durationFrames - BROLL_SHOT_DUR }, 135); // [97, 96, 96]
const S5 = sliceSubShots({ ...B5, durationFrames: B5.durationFrames - BROLL_SHOT_DUR }, 135); // [129, 129, 128]

/**
 * 4 unique disjoint Ch06 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch05 or Ch07:
 * B1_S0(150, broll_10_us_capitol) + B2_S0(150, broll_09_daylight_sky)
 * + B4_S0(150, broll_08_aerial_flight) + B5_S0(150, broll_11_desk_counting_cash)
 * = 600f (26.3% of 2280f).
 */
export const brollDurationFrames = 600;

export const Ep42Ch06: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + BROLL_SHOT_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + BROLL_SHOT_DUR + S1[1].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + BROLL_SHOT_DUR + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + BROLL_SHOT_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + BROLL_SHOT_DUR + 14, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 12, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + BROLL_SHOT_DUR + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + BROLL_SHOT_DUR + S4[0].durationFrames + 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + BROLL_SHOT_DUR + S4[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B5.startFrame + BROLL_SHOT_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B5.startFrame + BROLL_SHOT_DUR + S5[1].startFrame + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + BROLL_SHOT_DUR + S5[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + BROLL_SHOT_DUR + S5[2].startFrame + 18, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        bgmUnderVoVol={0.28}
        bgmIntroVol={0.36}
        bgmOutroVol={0.32}
        totalFrames={CH06.durationFrames}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_card_ban_moment (0..439, 439f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={BROLL_SHOT_DUR}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_10_us_capitol.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · THE SHUTDOWN AND THE 2019 REVERSAL"
          badgeText="CARDS BANNED"
          badgeSub="Press headlines and angry bank complaints finally forced Treasury to pull the plug on July 22, 2011."
          playbackRate={0.86}
          brightness={1.04}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1110}
            y={228}
            width={670}
            height={304}
            label="JULY 22, 2011: CHECK & WIRE ONLY"
            color={NBE_COLORS.red}
            startFrame={-4}
            durationFrames={82}
            seed={42601}
          />
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/card_cutout.png"
            label="CREDIT & DEBIT BLOCKED"
            sublabel="Nov 15: +$12.50/box shipping fee!"
            position="top-right"
            stickerSize={154}
            startFrame={72}
            durationFrames={82}
            seed={42602}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + BROLL_SHOT_DUR + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4261}>
              <SafeKicker label="U.S. MINT DIRECT SHIP SHUTDOWN · TWO POLICY HAMMERS" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="U.S. MINT DIRECT SHIP POLICY NOTICE · NUMISMATIC NEWS AUDIT"
                filingMeta="JULY 22, 2011: CARDS BANNED · NOV 15: $12.50/BOX SHIPPING FEE"
                excerptLines={[
                  {
                    text: "Effective July 22, 2011, the U.S. Mint banned credit and debit cards on Direct Ship after 32,150 buyers cycled $284 million.",
                    highlightPhrase: "banned credit and debit cards",
                    highlightColor: "red",
                    highlightFrame: -8,
                  },
                  {
                    text: "Remaining orders were restricted strictly to paper checks, wire transfers, and money orders — slashing rewards yield to 0%.",
                    highlightPhrase: "paper checks, wire transfers",
                    highlightColor: "red",
                    highlightFrame: 8,
                  },
                  {
                    text: "On November 15, 2011, the Mint tacked on a $12.50 per-box shipping fee ($50 per $1,000 order), killing the mileage loop overnight.",
                    highlightPhrase: "$12.50 per-box shipping fee",
                    highlightColor: "red",
                    highlightFrame: 22,
                  },
                ]}
                marginNote="Loop dead overnight!"
                x={140}
                y={192}
                width={1640}
                rotationDeg={-0.6}
                startFrame={-12}
                seed={4261}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/card_cutout.png"
                items={[
                  { label: "JULY 22, 2011", value: "CREDIT & DEBIT BANNED", accent: true },
                  { label: "NOV 15, 2011", value: "$12.50 / BOX SHIPPING FEE", accent: true },
                  { label: "ARBITRAGE VERDICT", value: "LOOP DEAD OVERNIGHT" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + BROLL_SHOT_DUR + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4262}>
            <SafeKicker label="THE ARBITRAGE KILL SWITCH · WHY THE MATH FLIPPED NEGATIVE" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 36,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "10px solid #FAFAF7",
                  padding: "30px 36px",
                  minHeight: 382,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.74)", letterSpacing: 1.5 }}>
                    BEFORE JULY 22, 2011 (PER $1,000)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.96, marginTop: 12 }}>
                    +$20 FREE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.35, marginTop: 14 }}>
                    2% airline rewards card + $0 standard shipping = pure positive spread with $0 net cash spent.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  32,150 BUYERS · $284M SHIPPED
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "30px 36px",
                  minHeight: 382,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    AFTER NOV 15, 2011 (PER $1,000)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.96, marginTop: 12 }}>
                    -$50 LOSS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.35, marginTop: 14 }}>
                    Check/wire only (0% rewards) plus $12.50/box postage across 4 boxes = guaranteed -5% cash burn.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  DIRECT SHIP TERMINATED EARLY 2012
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/office_stamp_cutout.png"
              tag="CHECKOUT LOOPHOLE CLOSED · JULY–NOV 2011"
              caption="Removing card acceptance ended the 1.9% federal swipe subsidy immediately; charging true postage ended bulk hauling."
              left={88}
              bottom={244}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/card_cutout.png"
              items={[
                { label: "PAYMENT RAIL", value: "CHECK / WIRE ONLY" },
                { label: "SHIPPING COST", value: "$12.50 / BOX (5% FEE)", accent: true },
                { label: "NET BUYER SPREAD", value: "+$20 → -$50 / $1K", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + BROLL_SHOT_DUR + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4263}>
              <SafeKicker label="THE PIPELINE SEVERED · CHECKOUT TO VAULT SHUTOFF" tone="red" />
              <MarkerFlowDiagram
                title="HOW TWO CHECKOUT CHANGES *KILLED* THE MILEAGE MACHINE"
                subtitle="Once buyers had to pay by wire and cover real parcel postage, artificial Direct Ship demand vanished immediately"
                layout="horizontal"
                nodes={[
                  { id: "ban", label: "1. NO CARDS", sub: "July 22, 2011", isRed: true },
                  { id: "fee", label: "2. $12.50 / BOX", sub: "Nov 15, 2011", isRed: true },
                  { id: "halt", label: "3. MINT HALT", sub: "Dec 13, 2011" },
                  { id: "end", label: "4. PROGRAM END", sub: "Early 2012" },
                ]}
                edges={[
                  { from: "ban", to: "fee", label: "0% MILES", isRed: true },
                  { from: "fee", to: "halt", label: "5% POSTAGE", isRed: true },
                  { from: "halt", to: "end", label: "VAULT FREEZE" },
                ]}
                surface="cream"
                x={88}
                y={168}
                width={1744}
                height={545}
                startFrame={-12}
                seed={4263}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep42/coin_box_cutout.png"
                items={[
                  { label: "LIFETIME DIRECT SHIP", value: ">$306M TOTAL (2008–12)" },
                  { label: "CARD-ERA VOLUME", value: "$284M (32,150 BUYERS)", accent: true },
                  { label: "NEXT TREASURY MOVE", value: "SUSPEND MINTING →", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_mint_halt_quote (439..889, 450f) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={BROLL_SHOT_DUR}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_09_daylight_sky.mp4"
          mode="fullbleed"
          kicker="WHITE HOUSE & TREASURY HALT · DECEMBER 13, 2011"
          badgeText="MINTING HALTED"
          badgeSub="Treasury suspended circulating Presidential $1 coin production altogether, saving taxpayers at least $50M/year."
          playbackRate={0.86}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/office_stamp_cutout.png"
            label="DEC 13, 2011 SUSPENSION"
            sublabel="Circulating Presidential $1 halted!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={82}
            seed={42603}
          />
          <BrollFloatingStatChartNBE
            title="TREASURY HALT SAVINGS"
            unitLabel="WHITE HOUSE 2011"
            bars={[
              { label: "Annual Taxpayer Savings", value: 50, displayValue: ">=$50M/yr", isRed: true },
              { label: "Coins Avoided (2012–16)", value: 160, displayValue: "1.6B Coins" },
            ]}
            position="top-right"
            tone="paper"
            startFrame={72}
            durationFrames={82}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + BROLL_SHOT_DUR + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4264}>
              <SafeKicker label="WHITE HOUSE ARCHIVES · DEC 13, 2011 CAMPAIGN TO CUT WASTE" tone="ink" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 186,
                  display: "flex",
                  alignItems: "stretch",
                  gap: 36,
                }}
              >
                <HeroMetricCard
                  tag="DEC 13, 2011 HALT"
                  sub=">=$50M/yr saved immediately"
                  accent="light"
                  startFrame={-12}
                  width={500}
                >
                  <RedPenWrap mode="circle" startFrame={-6} padX={18} padY={12}>
                    $50M+/YR
                  </RedPenWrap>
                </HeroMetricCard>

                <div
                  style={{
                    flex: 1,
                    backgroundColor: NBE_COLORS.receipt,
                    border: `4px solid ${NBE_COLORS.ink}`,
                    borderTop: `12px solid ${NBE_COLORS.ink}`,
                    padding: "32px 40px",
                    boxShadow: "12px 12px 0 rgba(17,17,17,0.26)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.6, color: NBE_COLORS.red }}>
                    TREASURY SECRETARY TIMOTHY GEITHNER · DEC 13, 2011
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.serif,
                      fontSize: 44,
                      fontWeight: 800,
                      color: NBE_COLORS.ink,
                      lineHeight: 1.15,
                      marginTop: 12,
                    }}
                  >
                    &ldquo;We simply shouldn&apos;t be wasting taxpayer money on money that taxpayers aren&apos;t using.&rdquo;
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 16,
                      fontWeight: 800,
                      color: NBE_COLORS.muted,
                      borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`,
                      paddingTop: 14,
                      marginTop: 14,
                    }}
                  >
                    VP BIDEN &amp; SEC. GEITHNER SUSPENDED CIRCULATING PRESIDENTIAL $1 COINS
                  </div>
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/nbe/office_stamp_cutout.png"
                tag="CIRCULATING PRODUCTION SUSPENDED · COLLECTOR RUNS ONLY"
                caption="Halting mass Presidential $1 coin minting avoided 1.6 billion unneeded coins through 2016."
                left={88}
                bottom={244}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/ep42/dollar_coin_cutout.png"
                items={[
                  { label: "HALT DATE", value: "DECEMBER 13, 2011" },
                  { label: "ANNUAL SAVINGS", value: ">=$50M / YEAR SAVED", accent: true },
                  { label: "COINS AVOIDED", value: "1.6B COINS (2012–16)", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + BROLL_SHOT_DUR + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4265}>
            <SafeKicker label="THE FISCAL STOP-LOSS · AVOIDING 1.6 BILLION MORE IDLE COINS" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 192,
                display: "flex",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard
                tag="2012–2016 AVOIDED"
                sub="Stopped before hitting vaults"
                accent="ink"
                startFrame={-12}
                width={500}
              >
                1.6B COINS
              </HeroMetricCard>

              <div
                style={{
                  flex: 1,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `4px solid ${NBE_COLORS.ink}`,
                  padding: "30px 38px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 28,
                  boxShadow: "12px 12px 0 rgba(17,17,17,0.24)",
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                    WHAT REMAINED AFTER THE HALT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 10 }}>
                    COLLECTOR EDITIONS ONLY — ZERO BANK BULK SHIPMENTS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.35, marginTop: 14 }}>
                    Treasury kept striking limited proof/uncirculated collector sets at a markup, while locking the 1.4B vault glut for multi-decade drawdown.
                  </div>
                </div>
                <Img
                  src={staticFile("media/ep42/dollar_coin_cutout.png")}
                  style={{ width: 220, height: 220, objectFit: "contain", flexShrink: 0, filter: "drop-shadow(0 16px 24px rgba(17,17,17,0.32))" }}
                />
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_wheel_cutout.png"
              items={[
                { label: "TREASURY RULE", value: "NO MORE BULK CIRCULATION" },
                { label: "ANNUAL SAVINGS", value: ">=$50M / YEAR", accent: true },
                { label: "EXISTING STOCKPILE", value: "~1.4B ALREADY IN VAULTS", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + BROLL_SHOT_DUR + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4266}>
            <SafeKicker label="END OF AN ERA · WHY DID AMERICA FAIL WHERE PEERS SUCCEEDED?" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                backgroundColor: "#181B22",
                border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                borderLeft: `12px solid ${NBE_SURFACES.ink.accentText}`,
                padding: "36px 44px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 32,
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.8 }}>
                  THE POLICY AUTOPSY QUESTION
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 54, fontWeight: 800, color: "#FAFAF7", lineHeight: 1.08, marginTop: 12 }}>
                  Other rich economies switched smoothly to $1 and £1 coins — why did America&apos;s coins pile up?
                </div>
              </div>
              <Img
                src={staticFile("media/nbe/mint_scale_cutout.png")}
                style={{ width: 220, height: 220, objectFit: "contain", flexShrink: 0, filter: "drop-shadow(0 16px 26px rgba(0,0,0,0.45))" }}
              />
            </div>

            <CutoutSpecimenStrip
              src="media/ep42/coin_box_cutout.png"
              tag="EARLY 2012 · DIRECT SHIP PERMANENTLY CLOSED"
              caption="Across 2008–2012, the U.S. spent years subsidizing metal deliveries while refusing to touch the paper $1 bill."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "DIRECT SHIP CLOSED", value: "EARLY 2012" },
                { label: "CORE DIFFERENCE", value: "U.S. KEPT THE $1 PAPER BILL", accent: true },
                { label: "GLOBAL COMPARISON", value: "CANADA & UK PROOF →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_peer_country_proof (889..1305, 416f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <ForensicMapCanvas
            surface="cream"
            eyebrow="GLOBAL COIN POLICY AUDIT · GAO-11-281 & GAO-19-300"
            title="Peer Nations Won Only by Killing Paper Notes"
            center={[-44, 48]}
            scale={520}
            pins={[
              {
                name: "CANADA · 1987 LOONIE",
                lon: -96,
                lat: 56,
                tag: "CAD $450M SAVED",
                isRed: false,
                revealFrame: -12,
                labelSide: "left",
              },
              {
                name: "UK · 1983 £1 COIN",
                lon: -1.5,
                lat: 53,
                tag: "£1 PAPER NOTE ENDED",
                isRed: false,
                revealFrame: -12,
                labelSide: "right",
              },
              {
                name: "USA · $1 PAPER BILL KEPT",
                lon: -80,
                lat: 37,
                tag: "1.4B VAULT GLUT",
                isRed: true,
                revealFrame: -12,
                labelSide: "bottom",
              },
            ]}
            arcs={[
              { from: [-96, 56], to: [-80, 37], label: "KILLED $1 NOTE", startFrame: -8, durationFrames: 18, labelDx: -48, labelDy: -8 },
              { from: [-1.5, 53], to: [-80, 37], label: "KILLED £1 NOTE", startFrame: 0, durationFrames: 18, labelDy: -18 },
            ]}
          >
            <LowerLedgerAnchor
              cutoutSrc="media/ep42/dollar_coin_cutout.png"
              items={[
                { label: "CANADA (1987 LOONIE)", value: "CAD $450M SAVED (1987–91)" },
                { label: "UNITED KINGDOM (1983)", value: "£1 PAPER NOTE RETIRED" },
                { label: "UNITED STATES", value: "$1 PAPER BILL KEPT", accent: true },
              ]}
              bottom={92}
            />
          </ForensicMapCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <ForensicMapCanvas
          surface="cream"
          eyebrow="TRANS-ATLANTIC COMPARISON · WHO RETIRED SMALL PAPER NOTES?"
          title="Canada & Britain Retired Notes; America Kept Both"
          center={[-40, 49]}
          scale={540}
          pins={[
            {
              name: "CANADA · $1 NOTE ENDED '89",
              lon: -96,
              lat: 56,
              tag: "CAD $450M EARLY SAVINGS",
              isRed: false,
              revealFrame: -12,
              labelSide: "left",
            },
            {
              name: "UK · £1 COIN (1983)",
              lon: -1.5,
              lat: 53,
              tag: "£1 NOTE WITHDRAWN",
              isRed: false,
              revealFrame: -12,
              labelSide: "right",
            },
            {
              name: "USA · KEPT $1 NOTE",
              lon: -80,
              lat: 37,
              tag: "COINS REJECTED AT TILLS",
              isRed: true,
              revealFrame: -12,
              labelSide: "bottom",
            },
          ]}
          arcs={[
            { from: [-96, 56], to: [-1.5, 53], label: "RETIRED PAPER FIRST", startFrame: -10, durationFrames: 18, labelDy: -18 },
          ]}
        >
          <LowerLedgerAnchor
            cutoutSrc="media/nbe/cash_brick_cutout.png"
            items={[
              { label: "CANADA MIN NOTE", value: "$5 BILL (LOONIE '87 / $2 '96)" },
              { label: "UK & EURO PEERS", value: "£5 & €5 MINIMUM NOTES" },
              { label: "U.S. OUTLIER", value: "$1 PAPER BILL STILL KING", accent: true },
            ]}
            bottom={92}
          />
        </ForensicMapCanvas>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4267}>
            <SafeKicker label="PEER PLAYBOOK · CANADA'S LOONIE VS. BRITAIN'S £1 COIN" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 36,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.32)",
                  borderTop: "10px solid #FAFAF7",
                  padding: "30px 36px",
                  minHeight: 382,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    CANADA · 1987 GOLDEN LOONIE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 84, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.96, marginTop: 12 }}>
                    CAD $450M SAVED
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.35, marginTop: 14 }}>
                    Launched the $1 coin in 1987 and stopped printing $1 paper bills in 1989 — followed by the $2 coin in 1996.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  EARLY SAVINGS (1987–1991): CAD $450 MILLION
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "30px 36px",
                  minHeight: 382,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    UNITED KINGDOM · 1983 £1 COIN
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 84, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.96, marginTop: 12 }}>
                    £1 NOTE RETIRED
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.35, marginTop: 14 }}>
                    Introduced the £1 coin in 1983 and retired the competing paper pound note so transit &amp; retail retooled once.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  PEER NOTE LIFE WAS &lt;=18 MONTHS · 1.6:1 RATIO
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/mint_scale_cutout.png"
              tag="GAO INTERNATIONAL BENCHMARK · WHY PEERS WORKED"
              caption="France, Netherlands, and Spain also cut small paper notes — leaving €5 as the Eurozone's smallest bill."
              left={88}
              bottom={244}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep42/dollar_coin_cutout.png"
              items={[
                { label: "CANADA", value: "$1 NOTE ENDED 1989" },
                { label: "BRITAIN", value: "£1 NOTE WITHDRAWN" },
                { label: "EUROZONE", value: "€5 MINIMUM PAPER BILL", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4268}>
            <SafeKicker label="THE UNSPOKEN PRECONDITION · ZERO FREE-SHIPPING BRIBES" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                backgroundColor: NBE_COLORS.receipt,
                border: `3.5px solid ${NBE_COLORS.ink}`,
                borderTop: `10px solid ${NBE_COLORS.red}`,
                padding: "36px 44px",
                boxShadow: "12px 12px 0 rgba(17,17,17,0.14)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.6 }}>
                GLOBAL POLICY CONSENSUS · GAO-11-281
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12, marginTop: 12 }}>
                Every successful peer currency transition paired coin launches with a hard cutoff date for the competing paper note.
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 24,
                  marginTop: 32,
                  borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`,
                  paddingTop: 24,
                }}
              >
                {[
                  { country: "CANADA", action: "1987 Loonie -> 1989 Note Cutoff", badge: "WORKED" },
                  { country: "BRITAIN", action: "1983 £1 Coin -> Paper £1 Retired", badge: "WORKED" },
                  { country: "UNITED STATES", action: "Kept $1 Bill + Subsidized Shipping", badge: "FAILED", red: true },
                ].map((row) => (
                  <div
                    key={row.country}
                    style={{
                      backgroundColor: row.red ? NBE_COLORS.redWash : NBE_COLORS.paper,
                      border: `2.5px solid ${row.red ? NBE_COLORS.red : NBE_COLORS.ink}`,
                      padding: "18px 22px",
                    }}
                  >
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: row.red ? NBE_COLORS.red : NBE_COLORS.muted }}>
                      {row.country}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6 }}>
                      {row.action}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: row.red ? NBE_COLORS.red : NBE_COLORS.ink, marginTop: 8 }}>
                      {row.badge}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "PEER STRATEGY", value: "RETIRE COMPETING NOTE" },
                { label: "U.S. WORKAROUND", value: "FREE ONLINE COIN SHIPPING", accent: true },
                { label: "RESULT", value: "ARBITRAGE INSTEAD OF ADOPTION", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_paper_kill_rule (1305..1744, 439f) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={BROLL_SHOT_DUR}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_02_one_dollar_bills.mp4"
          mode="fullbleed"
          kicker="THE PAPER KILL RULE · WHY HABITS ONLY SHIFT ONE WAY"
          badgeText="RETIRE PAPER FIRST"
          badgeSub="Without retiring the paper $1 bill first, a heavier 8.1-gram coin never wins a fair fight in your pocket."
          playbackRate={0.86}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="PAPER WINS VOLUNTARY CHOICE"
            sublabel="1g bill vs. 8.1g brass coin!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={82}
            seed={42604}
          />
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={1120}
            y={320}
            width={640}
            height={110}
            label="NO FREE SHIPPING BRIBES IN CANADA OR UK"
            color={NBE_COLORS.red}
            startFrame={72}
            durationFrames={82}
            seed={42605}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + BROLL_SHOT_DUR + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4269}>
              <SafeKicker label="THE PAPER-KILL RULE · TWO POLICY PATHS COMPARED" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="RETIRE PAPER BILL = COINS CIRCULATE"
                leftValue={450}
                leftPrefix="CAD $"
                leftSuffix="M"
                leftSub="Canada & UK retired $1/£1 notes — cash drawers adapted"
                unitCount={36}
                unitShape="coin"
                rightEyebrow="KEEP PAPER BILL = 1.4B VAULT GLUT"
                rightStat="1.4B"
                rightSub="Idle coins locked in Fed steel vaults"
                rightCutoutSrc="media/ep42/dollar_coin_cutout.png"
                startFrame={-24}
                slamFrame={4}
                x={88}
                y={170}
                width={1744}
                height={628}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "RETIRE PAPER FIRST", value: "TILLS & VENDING ADAPT" },
                  { label: "KEEP PAPER ALIVE", value: "HEAVY COIN LOSES IN POCKETS", accent: true },
                  { label: "U.S. OUTCOME", value: "1.4B VAULT SURPLUS", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + BROLL_SHOT_DUR + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4270}>
            <SafeKicker label="THREE EVERYDAY FRICTIONS · WHY COINS NEVER WON VOLUNTARILY" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 28,
              }}
            >
              {[
                {
                  code: "01 · CASH REGISTERS",
                  head: "NO 5TH COIN SLOT",
                  body: "Standard U.S. till trays hold pennies, nickels, dimes, and quarters — leaving $1 coins with nowhere to sit.",
                },
                {
                  code: "02 · VENDING & TRANSIT",
                  head: "RETOOLING COSTS",
                  body: "Machine operators refused costly coin-acceptor retrofits while crisp paper $1 bills remained legal everywhere.",
                },
                {
                  code: "03 · SHOPPER POCKETS",
                  head: "8.1g METAL WEIGHT",
                  body: "Ten dollar coins weigh 81 grams of bulky brass versus ten featherweight cotton bills folded flat.",
                },
              ].map((item) => (
                <div
                  key={item.code}
                  style={{
                    backgroundColor: "#181B22",
                    border: "2.5px solid rgba(250,250,247,0.26)",
                    borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "26px 28px",
                    minHeight: 356,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                      {item.code}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 10 }}>
                      {item.head}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.35, marginTop: 14 }}>
                      {item.body}
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: "rgba(250,250,247,0.68)", borderTop: "1.5px dashed rgba(250,250,247,0.2)", paddingTop: 10 }}>
                    NETWORK INERTIA LOCKED IN
                  </div>
                </div>
              ))}
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="NETWORK COORDINATION PROBLEM"
              caption="Nobody retools tills for coins while paper stays — and shoppers reject coins when tills don't accept them."
              left={88}
              bottom={244}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep42/dollar_coin_cutout.png"
              items={[
                { label: "COORDINATION TRAP", value: "BOTH RAILS COMPETE" },
                { label: "MINT WORKAROUND", value: "$0 DOORSTEP SHIPPING", accent: true },
                { label: "SHARPEST TWIST", value: "2019 GAO REVERSAL →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + BROLL_SHOT_DUR + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4271}>
              <SafeKicker label="THE ECONOMIST'S RULE · COORDINATION BEATS SUBSIDY" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 204,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                  borderLeft: `12px solid ${NBE_COLORS.red}`,
                  padding: "40px 48px",
                  boxShadow: "12px 12px 0 rgba(17,17,17,0.14)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8 }}>
                  WHY HALF-BUILT MANDATES BACKFIRE
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 54, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12, marginTop: 14 }}>
                  Without retiring paper first, a heavier coin never wins a fair fight in your pocket — and even that savings case was about to flip.
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/nbe/mint_scale_cutout.png"
                tag="COMING NEXT · MARCH 2019 GAO-19-300 AUDIT"
                caption="Even if Congress HAD killed the $1 paper bill, new Federal Reserve sorting sensors completely flipped the 30-year math."
                left={88}
                bottom={246}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "2011 ASSUMPTION", value: "3.3-YR PAPER BILL LIFE" },
                  { label: "2019 REALITY", value: "7.9-YR PAPER BILL LIFE", accent: true },
                  { label: "30-YR FORECAST", value: "SAVINGS FLIPPED TO LOSS", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 5: b05_gao_2019_flip (1744..2280, 536f) ==================== */}
      <Sequence from={B5.startFrame} durationInFrames={BROLL_SHOT_DUR}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_11_desk_counting_cash.mp4"
          mode="fullbleed"
          kicker="MARCH 2019 GAO-19-300 REVERSAL · SORTING SENSOR UPGRADE"
          badgeText="MATH FLIPPED"
          badgeSub="Smarter Federal Reserve high-speed sorting sensors stretched median $1 bill life from 3.3 years to 7.9 years."
          playbackRate={0.86}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="$1 PAPER BILL MEDIAN LIFE"
            unitLabel="GAO AUDITS"
            bars={[
              { label: "2011 GAO-11-281 Baseline", value: 3.3, displayValue: "3.3 yrs" },
              { label: "2019 GAO-19-300 Sensors", value: 7.9, displayValue: "7.9 yrs", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={-6}
            durationFrames={82}
          />
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={1150}
            y={238}
            width={610}
            height={280}
            label="30-YR SAVINGS FLIPPED TO -$611M LOSS"
            color={NBE_COLORS.red}
            startFrame={72}
            durationFrames={82}
            seed={42606}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B5.startFrame + BROLL_SHOT_DUR + S5[0].startFrame} durationInFrames={S5[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4272}>
              <SafeKicker label="THE 2019 GAO REVERSAL · 30-YEAR NET FISCAL IMPACT OF KILLING THE $1 BILL" tone="red" />
              <EditorialBarChart
                title="GAO 30-YEAR VERDICT: *+$5.5B SAVINGS FLIPPED TO NET LOSS*"
                subtitle="High-speed Fed currency sensors stretched $1 paper bill life from 3.3 yrs (2011) to 7.9 yrs (2019), erasing the coin edge"
                rows={[
                  {
                    label: "2011 GAO-11-281 (3.3-yr Bill · Projected Savings)",
                    value: 5.5,
                    displayValue: "+$5.5B",
                    note: "Active switch",
                  },
                  {
                    label: "2019 GAO-19-300 (7.9-yr Bill · Active Switch Loss)",
                    value: 0.611,
                    displayValue: "-$611M",
                    isRed: true,
                    note: "Minimum net loss",
                  },
                  {
                    label: "2019 GAO-19-300 (7.9-yr Bill · Gradual Switch Loss)",
                    value: 2.6,
                    displayValue: "-$2.6B",
                    isRed: true,
                    note: "Dual-circulation drag",
                  },
                ]}
                maxValue={6.0}
                surface="cream"
                x={88}
                y={178}
                width={1744}
                height={560}
                startFrame={-14}
                seed={4272}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "2011 GAO-11-281", value: "3.3-YR BILL -> +$5.5B" },
                  { label: "2019 GAO-19-300", value: "7.9-YR BILL -> -$611M MIN", accent: true },
                  { label: "GRADUAL SCENARIO", value: "-$2.6B NET LOSS", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B5.startFrame + BROLL_SHOT_DUR + S5[1].startFrame} durationInFrames={S5[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4273}>
            <SafeKicker label="WHY THE FORECAST REVERSED · HIGH-SPEED FED SORTING SENSORS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 36,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "10px solid #FAFAF7",
                  padding: "30px 36px",
                  minHeight: 382,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.74)", letterSpacing: 1.5 }}>
                    2011 MODEL (GAO-11-281)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 96, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.96, marginTop: 12 }}>
                    3.3 YRS → ~10×
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.35, marginTop: 14 }}>
                    Older Federal Reserve sorters shredded $1 notes after ~40 months, giving a 34-year brass coin a ~10× durability edge.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  PROJECTED 30-YR SAVINGS: +$5.5 BILLION
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "30px 36px",
                  minHeight: 382,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    2019 MODEL (GAO-19-300)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 96, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.96, marginTop: 12 }}>
                    7.9 YRS → ~4.3×
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.35, marginTop: 14 }}>
                    Upgraded optical sensors kept fit $1 notes circulating 2.4× longer — shrinking the coin&apos;s durability lead past breakeven.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  PROJECTED 30-YR NET LOSS: -$611M TO -$2.6B
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/mint_scale_cutout.png"
              tag="DURABILITY EDGE HALVED · $1 NOTE COST STILL PENNIES"
              caption="At 2.7¢ to print (+0.3¢ Fed processing) vs. 15¢ to stamp brass metal, 7.9-year paper notes beat coins outright."
              left={88}
              bottom={244}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep42/dollar_coin_cutout.png"
              items={[
                { label: "NOTE MEDIAN LIFE", value: "3.3 YRS → 7.9 YRS (+139%)" },
                { label: "COIN EDGE SHRUNK", value: "~10× → ~4.3×", accent: true },
                { label: "NET VERDICT", value: "PAPER WON ON MATH TOO", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + BROLL_SHOT_DUR + S5[2].startFrame} durationInFrames={S5[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4274}>
              <SafeKicker label="GAO-19-300 FINAL AUDIT · THE IRONY OF THE $1 COIN PUSH" tone="ink" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 192,
                  display: "flex",
                  alignItems: "stretch",
                  gap: 36,
                }}
              >
                <HeroMetricCard
                  tag="GAO-19-300 LOSS"
                  sub="At least $611M net loss"
                  accent="light"
                  startFrame={-12}
                  width={500}
                >
                  <RedPenWrap mode="circle" startFrame={-6} padX={20} padY={12}>
                    -$611M
                  </RedPenWrap>
                </HeroMetricCard>

                <div
                  style={{
                    flex: 1,
                    backgroundColor: NBE_COLORS.receipt,
                    border: `4px solid ${NBE_COLORS.ink}`,
                    padding: "30px 38px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 28,
                    boxShadow: "12px 12px 0 rgba(17,17,17,0.26)",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                      MARCH 2019 · COMPLETE REVERSAL
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12, marginTop: 10 }}>
                      The $5.5B pitch that sparked the loophole turned into a -$611M to -$2.6B loss — yet the vault pile never vanished.
                    </div>
                  </div>
                  <Img
                    src={staticFile("media/nbe/cash_brick_cutout.png")}
                    style={{ width: 220, height: 220, objectFit: "contain", flexShrink: 0, filter: "drop-shadow(0 16px 24px rgba(17,17,17,0.32))" }}
                  />
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/vault_wheel_cutout.png"
                items={[
                  { label: "ACTIVE SWITCH LOSS", value: "-$611 MILLION" },
                  { label: "GRADUAL SWITCH LOSS", value: "-$2.6 BILLION", accent: true },
                  { label: "NEXT QUESTION", value: "WHERE ARE THE COINS TODAY? →", accent: true },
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
