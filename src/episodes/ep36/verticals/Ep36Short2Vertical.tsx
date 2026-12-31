import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  CutoutSpecimenStrip,
  SourceBadge,
  VerticalEvidenceStrip,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { SouthSeaExchangeDiorama } from "../components/SouthSeaExchangeDiorama";
import { buildVerticalBlooms, buildVerticalSfx, getEp36Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp36Vertical("short2");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..220 (220f)
const B2 = getVBeat(CLIP, "b02_reflexive_loop"); // 220..836 (616f)
const B3 = getVBeat(CLIP, "b03_bubble_act_backfire"); // 836..1357 (521f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 1357..1506 (149f)

// Beat 1 (220f): 3 crisp sub-shots aligned to spoken clauses (all <= 76f / 2.53s)
const B1_S0_DUR = 76; // 0..76 (broll_05)
const B1_S1_DUR = 68; // 76..144 (£31.5M -> -88% VerticalForensicSlab)
const B1_S2_DUR = B1.durationFrames - B1_S0_DUR - B1_S1_DUR; // 76f: 144..220 (broll_02)

// Beat 2 (616f): 7 strictly alternating sub-shots (all <= 96f / 3.20s)
const B2_S0_DUR = 88; // 220..308 (cream EditorialBarChart: £31.5M debt swap surplus engine)
const B2_S1_DUR = 96; // 308..404 (broll_14)
const B2_S2_DUR = 88; // 404..492 (ink reflexive stock-for-debt flywheel exhibit)
const B2_S3_DUR = 96; // 492..588 (broll_12)
const B2_S4_DUR = 84; // 588..672 (crimson CutoutStage callout-pin: >£11M loans + 578 MPs)
const B2_S5_DUR = 96; // 672..768 (broll_05 second pass, startFrom=66)
const B2_S6_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR - B2_S2_DUR - B2_S3_DUR - B2_S4_DUR - B2_S5_DUR; // 68f: 768..836 (578 MPs slab)

// Beat 3 (521f): 5 alternating sub-shots with ONE <=170f 9:16 3D SouthSeaExchangeDiorama hero shot
const B3_S0_DUR = 94; // 836..930 (broll_02 second pass, startFrom=66)
const B3_S1_DUR = 86; // 930..1016 (cream EditorialBarChart: Bubble Act shock & crash)
const B3_S2_DUR = 94; // 1016..1110 (broll_12 second pass, startFrom=66)
const B3_S3_DUR = 158; // 1110..1268 (158f <= 170f HERO 9:16 3D SouthSeaExchangeDiorama)
const B3_S4_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR - B3_S2_DUR - B3_S3_DUR; // 89f: 1268..1357 (broll_14 second pass, startFrom=70)

// Beat 4 (149f): 2 crisp loop-turn shots (all <= 75f / 2.50s; ZERO promo end-card)
const B4_S0_DUR = 74; // 1357..1431 (cream Monopoly Backfire split card)
const B4_S1_DUR = B4.durationFrames - B4_S0_DUR; // 75f: 1431..1506 (settled final loop slab)

/**
 * Strictly disjoint Short 2 B-roll pool (ONLY broll_02, broll_05, broll_12, broll_14; zero overlap with Short 1):
 * B1_S0(76, broll_05) + B1_S2(76, broll_02)
 * + B2_S1(96, broll_14) + B2_S3(96, broll_12) + B2_S5(96, broll_05@66)
 * + B3_S0(94, broll_02@66) + B3_S2(94, broll_12@66) + B3_S4(89, broll_14@70)
 * = 717f (47.6% of 1506f).
 */
export const brollDurationFrames = 717;

/** Aligns VerticalEvidenceStrip cleanly inside SAFE_9X16 (x: 72..888) below VerticalProgressBar (top: 298). */
const SafeEvidenceStrip: React.FC<{ badge: string; sourceRight: string }> = ({ badge, sourceRight }) => (
  <div
    style={{
      position: "absolute",
      left: 12,
      top: 0,
      width: SAFE_9X16.width + 120,
      height: 380,
      pointerEvents: "none",
      zIndex: 34,
    }}
  >
    <VerticalEvidenceStrip badge={badge} sourceRight={sourceRight} top={298} />
  </div>
);

export const Ep36Short2Vertical: React.FC = () => {
  const b1S1Start = B1.startFrame + B1_S0_DUR;
  const b1S2Start = b1S1Start + B1_S1_DUR;

  const b2S1Start = B2.startFrame + B2_S0_DUR;
  const b2S2Start = b2S1Start + B2_S1_DUR;
  const b2S3Start = b2S2Start + B2_S2_DUR;
  const b2S4Start = b2S3Start + B2_S3_DUR;
  const b2S5Start = b2S4Start + B2_S4_DUR;
  const b2S6Start = b2S5Start + B2_S5_DUR;

  const b3S1Start = B3.startFrame + B3_S0_DUR;
  const b3S2Start = b3S1Start + B3_S1_DUR;
  const b3S3Start = b3S2Start + B3_S2_DUR;
  const b3S4Start = b3S3Start + B3_S3_DUR;

  const b4S1Start = B4.startFrame + B4_S0_DUR;

  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: b1S1Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b2S2Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: b2S4Start + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b3S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: b3S3Start + 6, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b4S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.26}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 812, endFrame: 832, fadeFrames: 4 },
          { startFrame: 1332, endFrame: 1353, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..220) */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep36/broll/broll_05.mp4"
          kicker="SOUTH SEA COMPANY · LONDON 1720"
          headline="BORROW TO BUY"
          markerSub="Lending cash to buyers of its own stock."
          startFrom={0}
          objectPosition="35% center"
          durationFrames={B1_S0_DUR}
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="1720 CREDIT ENGINE"
            unitLabel="DALE ET AL."
            bars={[
              { label: "War Debt Swapped", value: 31.5, displayValue: "£31.5M" },
              { label: "Self-Backed Loans", value: 11.0, displayValue: ">£11M", isRed: true },
              { label: "Exchequer Bid", value: 7.57, displayValue: "£7.6M" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B1_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b1S1Start} durationInFrames={B1_S1_DUR}>
        <VerticalForensicSlab
          revealStartFrame={-12}
          surface="ink"
          eyebrow="BRITAIN'S £49.9M WAR DEBT SWAP"
          title="£31.5M → -88%"
          sub="How an unfixed debt swap built and detonated a mania!"
          sourceRight="DALE 2005 · JEH 1994"
          rows={[
            { label: "Public War Debt Swapped", value: "~£31.5M" },
            { label: "Company Share Loans", value: ">£11.0M (4–5%)", accent: true },
            { label: "Peak-to-Trough Crash", value: "-88% (£124)", accent: true },
          ]}
          footer="SOUTH SEA ACT (6 GEO. I, C. 4) · PEACETIME BUDGET <£5M"
          bottomCallout={{
            label: "REFLEXIVE MACHINE",
            note: "Rising share prices created free stock to sell",
            metric: "-88%",
          }}
        >
          <SafeEvidenceStrip badge="£31.5M DEBT SWAP PARADOX" sourceRight="DALE 2005 · JEH" />
        </VerticalForensicSlab>
      </Sequence>

      <Sequence from={b1S2Start} durationInFrames={B1_S2_DUR}>
        <VerticalFullBleedBroll
          src="media/ep36/broll/broll_02.mp4"
          kicker="PARLIAMENTARY CHARTER · APR 1720"
          headline="-88% CRASH"
          markerSub="From £1,050 in June down to £124 in December."
          startFrom={0}
          objectPosition="38% center"
          durationFrames={B1_S2_DUR}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep36/share_cert_cutout.png"
            label="£31.5M DEBT SWAP"
            sublabel="Crashed 88% in 6 months!"
            position="bottom-left"
            stickerSize={96}
            vertical
            startFrame={-6}
            durationFrames={B1_S2_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 2: b02_reflexive_loop (220..836) */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="MARCH 23 LOOPHOLE · UNFIXED RATE" sourceRight="DALE ET AL. 2005" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="SURPLUS *STOCK* ENGINE"
                subtitle="At £300/share, £31.5M debt took only £10.5M nominal stock"
                rows={[
                  { label: "AUTHORIZED", value: 31.5, displayValue: "£31.5M", note: "£1-for-£1 debt" },
                  { label: "SURPLUS KEPT", value: 21.0, displayValue: "£21.0M", isRed: true, note: "£63M mkt value" },
                  { label: "TO HOLDERS", value: 10.5, displayValue: "£10.5M", note: "At £300/share" },
                ]}
                maxValue={36}
                surface="cream"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={504}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={364}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep36/mint_scale_cutout.png"
              tag="NO FIXED CONVERSION"
              caption="Commons rejected fixing the swap price on March 23 — letting higher prices mint huge surplus stock."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="EHR 2005"
              text="Dale, Johnson & Tang: £49.9M War Debt · £31.5M Swapped"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b2S1Start} durationInFrames={B2_S1_DUR}>
        <VerticalFullBleedBroll
          src="media/ep36/broll/broll_14.mp4"
          kicker="UNFIXED CONVERSION FORMULA"
          headline="NO FIXED RATE"
          markerSub="Higher stock price = fewer shares owed to creditors."
          startFrom={0}
          objectPosition="35% center"
          durationFrames={B2_S1_DUR}
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep36/share_cert_cutout.png"
            label="£63M MARKET SURPLUS"
            sublabel="£21M nominal kept at £300!"
            position="bottom-left"
            stickerSize={96}
            vertical
            startFrame={-6}
            durationFrames={B2_S1_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S2Start} durationInFrames={B2_S2_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="THE REFLEXIVE PRICE FLYWHEEL" sourceRight="DALE 2005 · EHR" />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 374,
                width: SAFE_9X16.width - 16,
                backgroundColor: "#181B22",
                border: "2.5px solid rgba(250,250,247,0.28)",
                borderTop: `8px solid ${NBE_COLORS.red}`,
                padding: "20px 24px",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  SELF-REINFORCING EQUITY LOOP
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: "#D5D2CA",
                  }}
                >
                  SPRING 1720
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div
                  style={{
                    backgroundColor: "#11141B",
                    border: "1.5px solid rgba(250,250,247,0.22)",
                    borderLeft: "6px solid #FAFAF7",
                    padding: "12px 16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: "#D5D2CA" }}>
                      STEP 01 · PRICE CLIMBS
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: "#FAFAF7", marginTop: 2 }}>
                      South Sea surges from £128 → £300 → £1,000
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 36, fontWeight: 800, color: "#FAFAF7" }}>
                    7.8×
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: "#11141B",
                    border: "1.5px solid rgba(250,250,247,0.22)",
                    borderLeft: `6px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "12px 16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 13,
                        fontWeight: 800,
                        color: NBE_SURFACES.ink.accentText,
                      }}
                    >
                      STEP 02 · FEWER SHARES TO BONDHOLDERS
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: "#FAFAF7", marginTop: 2 }}>
                      £31.5M debt settled with just £10.5M nominal stock
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 36,
                      fontWeight: 800,
                      color: NBE_SURFACES.ink.accentText,
                    }}
                  >
                    1/3 PAID
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: "#11141B",
                    border: `2px solid ${NBE_COLORS.red}`,
                    borderLeft: `6px solid ${NBE_COLORS.red}`,
                    padding: "12px 16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 13,
                        fontWeight: 800,
                        color: NBE_SURFACES.ink.accentText,
                      }}
                    >
                      STEP 03 · HUGE SURPLUS STOCK TO SELL
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: "#FAFAF7", marginTop: 2 }}>
                      Company keeps £21M nominal (£63M market surplus)
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 36,
                      fontWeight: 800,
                      color: NBE_SURFACES.ink.accentText,
                    }}
                  >
                    £63M
                  </div>
                </div>
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 786,
                width: SAFE_9X16.width - 16,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "6px solid #FAFAF7",
                  padding: "16px 18px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.4, color: "#D5D2CA" }}>
                  4 MONEY SUBS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 700, lineHeight: 0.98, color: "#FAFAF7", marginTop: 6 }}>
                  10%–20% DOWN
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 6 }}>
                  Installment margin credit
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: `6px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "16px 18px",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  PROMISED PAYOUT
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 48,
                    fontWeight: 700,
                    lineHeight: 0.98,
                    color: NBE_SURFACES.ink.accentText,
                    marginTop: 6,
                  }}
                >
                  30%–50% DIV
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: "#D5D2CA", marginTop: 6 }}>
                  Trade profit was minor
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="FEEDS ON ITS OWN PRICE"
              caption="Rising stock minted surplus equity — letting directors issue fresh subscriptions at 10%–20% down."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="EHR 2005"
              text="4 Subscriptions (£300 / £400 / £1,000 / £1,000) · 10%–20% Down"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b2S3Start} durationInFrames={B2_S3_DUR}>
        <VerticalFullBleedBroll
          src="media/ep36/broll/broll_12.mp4"
          kicker="SOUTH SEA SUBSCRIPTIONS · 1720"
          headline="SURPLUS STOCK"
          markerSub="Every price jump left more shares for HQ to sell."
          startFrom={0}
          objectPosition="35% center"
          durationFrames={B2_S3_DUR}
          brightness={1.1}
        >
          <BrollFloatingStatChartNBE
            title="SUBSCRIPTION LADDER"
            unitLabel="ISSUE PRICE"
            bars={[
              { label: "1st Sub (Apr 14)", value: 300, displayValue: "£300" },
              { label: "2nd Sub (Apr 29)", value: 400, displayValue: "£400" },
              { label: "3rd Sub (Jun 17)", value: 1000, displayValue: "£1,000", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B2_S3_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S4Start} durationInFrames={B2_S4_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="crimson" vertical>
            <SafeEvidenceStrip badge="SELF-BACKED LOANS · 578 LAWMAKERS" sourceRight="AER · HARRIS 1994" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              x={108}
              y={408}
              cutoutWidth={232}
              rotationDeg={-3}
              startFrame={-10}
              arrowColor="#FFFFFF"
              noteColor="#FFFFFF"
              callouts={[
                {
                  label: ">£11M LENT\nON SHARES",
                  noteX: 472,
                  noteY: 422,
                  fromX: 456,
                  fromY: 470,
                  toX: 342,
                  toY: 496,
                  curveOffset: -18,
                  startFrame: -10,
                },
                {
                  label: "578 MPS IN\n£574K GIFT",
                  noteX: 472,
                  noteY: 604,
                  fromX: 456,
                  fromY: 650,
                  toX: 342,
                  toY: 626,
                  curveOffset: 20,
                  startFrame: -8,
                },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 850,
                width: SAFE_9X16.width - 16,
                backgroundColor: "#14161C",
                border: "2.5px solid rgba(255,255,255,0.34)",
                borderLeft: "8px solid #FFFFFF",
                padding: "18px 22px",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: 1.5,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                SELF-FINANCED LEVERAGE &amp; POLITICAL CAPTURE
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginTop: 10,
                  borderBottom: "1.5px dashed rgba(255,255,255,0.22)",
                  paddingBottom: 8,
                }}
              >
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                  Loans on Own Stock / Scrip
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FAFAF7" }}>
                  &gt;£11M (4–5%)
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                  Lawmakers Subscribing
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  578 MPs (&gt;£3.5M)
                </span>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep36/share_cert_cutout.png"
              tag="OFF-BOOKS STOCK"
              caption="Directors handed £574,500 in off-books stock to elites — Chancellor Aislabie ended up in the Tower."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="JEH · OXFORD"
              text="Harris (1994) · Oxford Archive: 578 MPs · £574,500 Off-Books"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b2S5Start} durationInFrames={B2_S5_DUR}>
        <VerticalFullBleedBroll
          src="media/ep36/broll/broll_05.mp4"
          kicker="COMPANY LENDING DESK · 4%–5%"
          headline="£11M LOANS"
          markerSub="Backed by South Sea's own inflated shares."
          startFrom={66}
          zoomFrom={1.1}
          zoomTo={1.04}
          objectPosition="68% center"
          durationFrames={B2_S5_DUR}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep36/mint_scale_cutout.png"
            label="578 LAWMAKERS IN"
            sublabel=">£3.5M MP subscriptions!"
            position="bottom-left"
            stickerSize={96}
            vertical
            startFrame={-6}
            durationFrames={B2_S5_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S6Start} durationInFrames={B2_S6_DUR}>
        <VerticalForensicSlab
          revealStartFrame={-12}
          surface="ink"
          eyebrow="INSIDER CAPTURE · JUNE 1720"
          title="578 MPs PILED IN"
          sub="Lawmakers held >£3.5M when the Bubble Act passed!"
          sourceRight="HARRIS 1994 · OXFORD"
          rows={[
            { label: "MPs Subscribing", value: "578 (>£3.5M)" },
            { label: "Off-Books Elite Stock", value: "£574,500 BRIBES", accent: true },
            { label: "Bubble Act Passage", value: "JUNE 11 (PRE-CRASH)", accent: true },
          ]}
          footer="BUBBLE ACT (6 GEO. I, C. 18) · CLAUSE 27 LEGALIZED SOUTH SEA SUBS"
          bottomCallout={{
            label: "MONOPOLY SHIELD",
            note: "Insiders lobbied for the Act to crush rival firms",
            metric: "JUN 11",
          }}
        >
          <SafeEvidenceStrip badge="578 LAWMAKERS · INSIDER CAPTURE" sourceRight="HARRIS 1994" />
        </VerticalForensicSlab>
      </Sequence>

      {/* Beat 3: b03_bubble_act_backfire (836..1357) */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep36/broll/broll_02.mp4"
          kicker="BUBBLE ACT · JUNE 11, 1720"
          headline="NOT ANTI-MANIA"
          markerSub="Passed before the crash — lobbied by South Sea."
          startFrom={66}
          zoomFrom={1.1}
          zoomTo={1.04}
          objectPosition="66% center"
          durationFrames={B3_S0_DUR}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/marble_bank_cutout.png"
            label="CLAUSE 27 LOOPHOLE"
            sublabel="Protected South Sea's own subs!"
            position="bottom-left"
            stickerSize={96}
            vertical
            startFrame={-6}
            durationFrames={B3_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b3S1Start} durationInFrames={B3_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="AUG 18 WRITS → CREDIT CONTAGION" sourceRight="FREHEN 2013 · JEH" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="MONOPOLY LAW *BACKFIRED*"
                subtitle="1720 equity losses after Aug 18 scire facias writs hit 4 rivals"
                rows={[
                  { label: "RIVAL SHOCK", value: 30, displayValue: "-30% / WK", note: "4 rivals + insurers" },
                  { label: "SOUTH SEA", value: 88, displayValue: "-88% CRASH", isRed: true, note: "£1,050 → £124" },
                ]}
                maxValue={96}
                surface="cream"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={420}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={365}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep36/mint_scale_cutout.png"
              tag="4 RIVALS TARGETED AUG 18"
              caption="York Buildings, Royal Lustring, English Copper & Welsh Copper plunged ~30% — sparking margin calls."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="JFE · JEH"
              text="Harris (1994) · Frehen et al. (2013): Aug 18[J] / Aug 29[G] Writs"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b3S2Start} durationInFrames={B3_S2_DUR}>
        <VerticalFullBleedBroll
          src="media/ep36/broll/broll_12.mp4"
          kicker="AUGUST 18, 1720 · SCIRE FACIAS"
          headline="CRUSH RIVALS"
          markerSub="Legal writs slammed rival bubble stocks stealing cash."
          startFrom={66}
          zoomFrom={1.09}
          zoomTo={1.03}
          objectPosition="68% center"
          durationFrames={B3_S2_DUR}
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep36/share_cert_cutout.png"
            label="RIVALS DROPPED ~30%"
            sublabel="Margin calls hit London & Amsterdam!"
            position="bottom-left"
            stickerSize={96}
            vertical
            startFrame={-6}
            durationFrames={B3_S2_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* HERO 9:16 3D Showcase: SouthSeaExchangeDiorama (158f <= 170f for fast cloud render) */}
      <Sequence from={b3S3Start} durationInFrames={B3_S3_DUR}>
        <AbsoluteFill style={{ backgroundColor: "#FAFAF7" }}>
          <SouthSeaExchangeDiorama
            width={1080}
            height={1920}
            zoomScale={0.58}
            mode="margin_drain"
            startFrame={0}
            sweepDurationFrames={B3_S3_DUR}
            showCallouts={false}
            showLedgerGrid={false}
            editorialLayer={{
              showLedgerGrid: true,
              avoidRects: [{ x: 150, y: 700, w: 780, h: 350 }],
              notes: [
                {
                  badge: "AUG 18 WRITS",
                  text: "Rival stocks -30%\nin one week",
                  x: SAFE_9X16.left + 12,
                  y: 472,
                  arrowStartX: 222,
                  arrowStartY: 594,
                  targetX: 298,
                  targetY: 874,
                  curveOffset: 24,
                  startFrame: -12,
                  fontSize: 32,
                  maxWidth: 332,
                  seed: 366,
                },
                {
                  badge: "SEPT 24 FAILURE",
                  text: "Sword Blade Bank\ncollapses",
                  x: SAFE_9X16.left + 448,
                  y: 472,
                  arrowStartX: 686,
                  arrowStartY: 594,
                  targetX: 742,
                  targetY: 858,
                  curveOffset: -28,
                  startFrame: -6,
                  fontSize: 32,
                  maxWidth: 344,
                  seed: 367,
                },
              ],
              miniChart: {
                title: "1720 MARGIN CRASH",
                unitLabel: "PER £100",
                bars: [
                  { label: "June 25 Peak", value: 1050, displayValue: "£1,050" },
                  { label: "Aug 22 Reopen", value: 820, displayValue: "£820" },
                  { label: "Dec 1720 Floor", value: 124, displayValue: "£124", isRed: true },
                ],
                position: "bottom-left",
                tone: "ink",
                startFrame: -12,
                durationFrames: B3_S3_DUR + 30,
                width: 396,
              },
              stamp: {
                topLabel: "CREDIT CHAIN SNAP",
                text: "£124 FLOOR",
                subLabel: "-88% FROM JUNE PEAK",
                x: 500,
                y: 1124,
                width: 376,
                rotationDeg: -2.0,
                startFrame: -12,
              },
            }}
          />
          <SafeEvidenceStrip badge="3D EXCHANGE ALLEY MARGIN COLLAPSE" sourceRight="FREHEN 2013 · EHR" />
          <SourceBadge
            tag="JFE · EHR"
            text="Aug 18 Writs (-30% Rivals) · Sept 24 Sword Blade Fails · £124"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={b3S4Start} durationInFrames={B3_S4_DUR}>
        <VerticalFullBleedBroll
          src="media/ep36/broll/broll_07.mp4"
          kicker="SEPTEMBER–DECEMBER 1720"
          headline="DOWN TO £124"
          markerSub="Margin calls cascaded across London & Amsterdam."
          startFrom={18}
          zoomFrom={1.09}
          zoomTo={1.03}
          objectPosition="52% center"
          durationFrames={B3_S4_DUR}
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="1720 WIPEOUT CASCADE"
            unitLabel="PER £100"
            bars={[
              { label: "June 25 Peak", value: 1050, displayValue: "£1,050" },
              { label: "Oct 14 Crash", value: 170, displayValue: "£170", isRed: true },
              { label: "Dec 1720 Floor", value: 124, displayValue: "£124", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B3_S4_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 4: b04_loop_turn (1357..1506) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="MONOPOLY BACKFIRE · CREDIT SNAP" sourceRight="HARRIS 1994 · JFE" />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 382,
                width: SAFE_9X16.width - 16,
                height: 412,
                backgroundColor: "#FFFFFF",
                border: `3px solid ${NBE_COLORS.ink}`,
                borderTop: `8px solid ${NBE_COLORS.red}`,
                padding: "20px 24px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 14px 32px rgba(17,17,17,0.12)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 82,
                    fontWeight: 700,
                    lineHeight: 0.9,
                    letterSpacing: 1,
                    color: NBE_COLORS.red,
                  }}
                >
                  BACKFIRE
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    color: NBE_COLORS.ink,
                    backgroundColor: "#F3F1E8",
                    border: `2px solid ${NBE_COLORS.ink}`,
                    padding: "5px 10px",
                  }}
                >
                  AUG 18 → SEPT 24
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  borderTop: "2px dashed rgba(17,17,17,0.22)",
                  paddingTop: 14,
                }}
              >
                <Img
                  src={staticFile("media/ep36/share_cert_cutout.png")}
                  style={{
                    width: 232,
                    height: 232,
                    objectFit: "contain",
                    flexShrink: 0,
                    filter: "drop-shadow(0 12px 18px rgba(17,17,17,0.22))",
                  }}
                />
                <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                  <div
                    style={{
                      backgroundColor: "#14161C",
                      color: "#FAFAF7",
                      padding: "10px 14px",
                      borderLeft: `6px solid ${NBE_COLORS.red}`,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 13,
                        fontWeight: 800,
                        color: NBE_SURFACES.ink.accentText,
                      }}
                    >
                      STEP 01 · SCIRE FACIAS WRITS
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 700, lineHeight: 1.05, marginTop: 2 }}>
                      RIVALS FELL ~30% IN 1 WK
                    </div>
                  </div>
                  <div
                    style={{
                      backgroundColor: "#F6F4EC",
                      color: NBE_COLORS.ink,
                      padding: "10px 14px",
                      border: `2px solid ${NBE_COLORS.ink}`,
                    }}
                  >
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted }}>
                      STEP 02 · MARGIN CONTAGION
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 700, lineHeight: 1.05, marginTop: 2 }}>
                      SWORD BLADE BANK FAILED
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 14,
                      fontWeight: 800,
                      color: NBE_COLORS.ink,
                      letterSpacing: 0.8,
                    }}
                  >
                    BANK OF ENGLAND REFUSED RESCUE
                  </div>
                </div>
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 816,
                width: SAFE_9X16.width - 16,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `6px solid ${NBE_COLORS.ink}`,
                  padding: "16px 18px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.4, color: NBE_COLORS.muted }}>
                  SELF-LOANS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 700, lineHeight: 0.98, color: NBE_COLORS.ink, marginTop: 6 }}>
                  &gt;£11M
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: NBE_COLORS.muted, marginTop: 6 }}>
                  4%–5% on inflated stock
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `2.5px solid ${NBE_COLORS.red}`,
                  borderTop: `6px solid ${NBE_COLORS.red}`,
                  padding: "16px 18px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.4, color: NBE_COLORS.red }}>
                  DEC FLOOR
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 700, lineHeight: 0.98, color: NBE_COLORS.red, marginTop: 6 }}>
                  £124 (-88%)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: NBE_COLORS.muted, marginTop: 6 }}>
                  Down from £1,050 peak
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="CREDIT CHAIN SNAPPED"
              caption="Attacking rival stocks sparked cross-market margin calls that shattered South Sea's own credit."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="JEH · JFE"
              text="Harris (1994) · Frehen et al. (2013): Credit Contagion"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b4S1Start} durationInFrames={B4_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-20}
            surface="ink"
            eyebrow="THE REFLEXIVE COLLAPSE"
            title="CREDIT SNAPPED"
            sub="Their monopoly law broke the credit chain — proving what happens when..."
            sourceRight="DALE 2005 · JFE 2013"
            rows={[
              { label: "Unfixed War Debt Swap", value: "£31.5M CONVERTED" },
              { label: "Self-Backed Loans & MPs", value: ">£11M + 578 MPs", accent: true },
              { label: "Aug 18 Writs → Dec Floor", value: "£1,050 → £124 (-88%)", accent: true },
            ]}
            footer="DALE ET AL. (EHR 2005) · HARRIS (JEH 1994) · FREHEN ET AL. (JFE 2013)"
            bottomCallout={{
              label: "SELF-MADE CRASH",
              note: "Margin calls on rivals drained South Sea's own liquidity",
              metric: "-88%",
            }}
          >
            <SafeEvidenceStrip badge="CREDIT SNAPPED" sourceRight="DALE · HARRIS · JFE" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
