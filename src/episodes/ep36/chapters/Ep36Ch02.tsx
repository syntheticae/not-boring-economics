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
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp36Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH02 = getEp36Chapter("ch02");
const B1 = getBeat(CH02, "b01_britain_war_debt"); // 0..543 (543f)
const B2 = getBeat(CH02, "b02_south_sea_mirage"); // 543..1008 (465f)
const B3 = getBeat(CH02, "b03_april_debt_swap"); // 1008..1533 (525f)
const B4 = getBeat(CH02, "b04_newtons_smart_exit"); // 1533..2253 (720f)

const S1 = sliceSubShots(B1, 145); // [136, 136, 136, 135]
const S2 = sliceSubShots(B2, 160); // [155, 155, 155]
const S3 = sliceSubShots(B3, 140); // [132, 131, 131, 131]
const S4 = sliceSubShots(B4, 150); // [144, 144, 144, 144, 144]

/**
 * Strictly disjoint B-roll clips for Ch02 (broll_05 & broll_06 ONLY):
 * S1[1](136, broll_05) + S2[0](155, broll_05 split) + S3[0](132, broll_06)
 * + S3[2](131, broll_06 split) + S4[1](144, broll_05)
 * = 698f (31.0% of 2253f).
 */
export const brollDurationFrames = 698;

export const Ep36Ch02: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: 4, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 8, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 24 },
    { frame: B4.startFrame + S4[2].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + S4[3].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[4].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[4].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_britain_war_debt (0..543) — SURFACE: CREAM ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3620}>
            <SafeKicker label="CHAPTER 02 · BRITAIN'S END-1719 WAR-DEBT LEDGER" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <EditorialBarChart
                title="CROWN DEBT HIT *£49.9 MILLION* ON A *&lt;£5M* BUDGET"
                subtitle="Audited British fiscal burden entering 1720 vs. South Sea debt-swap package (Dale, Johnson & Tang 2005 EHR)"
                rows={[
                  { label: "National Debt (End-1719)", value: 49.9, displayValue: "£49.9M", isRed: true, note: "Post-war sovereign obligations (~10× revenue)" },
                  { label: "South Sea Swap Target", value: 31.5, displayValue: "£31.5M", note: "Unredeemable & redeemable public debt to convert" },
                  { label: "Exchequer Bid Offer", value: 7.57, displayValue: "£7.57M", note: "Max payment offered to outbid Bank of England" },
                  { label: "Peacetime Crown Budget", value: 4.8, displayValue: "<£5.0M", note: "Annual state revenue couldn't retire war bonds" },
                ]}
                maxValue={56}
                surface="cream"
                framed={false}
                width={1744}
                height={580}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3620}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "1719 NATIONAL DEBT", value: "£49.9 MILLION", accent: true },
                { label: "ANNUAL STATE BUDGET", value: "UNDER £5.0M" },
                { label: "SWAP TARGET", value: "~£31.5 MILLION", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_02.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="POST-WAR SOVEREIGN CRUNCH · FEBRUARY 2, 1720 BIDDING WAR"
          badgeText="£49.9M WAR DEBT"
          badgeSub="Britain ended 1719 buried under £49.9M in post-war debt."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="1719 CROWN FISCAL GAP"
            unitLabel="£ MILLIONS"
            bars={[
              { label: "National Debt (1719)", value: 49.9, displayValue: "£49.9M", isRed: true },
              { label: "South Sea Swap Target", value: 31.5, displayValue: "£31.5M" },
              { label: "Peacetime Budget", value: 4.8, displayValue: "<£5.0M" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S1[1].durationFrames + 20}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3621}>
              <SafeKicker label="THE BIDDING WAR · SOUTH SEA OUTBIDS THE BANK OF ENGLAND" tone="ink" />
              <EvidenceHighlightCard
                sourceHeader="DALE, JOHNSON & TANG (2005 EHR) · PARLIAMENTARY SWAP RECORD"
                filingMeta="FEB 2, 1720 BIDDING WAR · SOUTH SEA ACT (6 GEO. I, C. 4) · APRIL 7 ROYAL ASSENT"
                excerptLines={[
                  {
                    text: "Facing £49.9 million in war debt on a peacetime budget below £5 million, ministers invited competing proposals to convert £31.5 million of public annuities into equity.",
                    highlightPhrase: "convert £31.5 million of public annuities into equity",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "On February 2, 1720, the South Sea Company outbid the Bank of England — promising up to £7.57 million to the Exchequer for the exclusive right to execute the swap.",
                    highlightPhrase: "outbid the Bank of England — promising up to £7.57 million",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Outbidding the Bank forced them to inflate shares!"
                x={140}
                y={176}
                width={1640}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/shilling_note_cutout.png"
                items={[
                  { label: "BIDDING WINNER", value: "SOUTH SEA (FEB 2, 1720)" },
                  { label: "PROMISED TO CROWN", value: "UP TO £7.57 MILLION", accent: true },
                  { label: "DEBT CONVERTED", value: "~£31.5M PUBLIC DEBT" },
                ]}
                bottom={100}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3622}>
            <SafeKicker label="THE FISCAL TRADE-OFF · LOWER INTEREST FOR THE CROWN, STOCK FOR INVESTORS" tone="red" />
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
              <HeroMetricCard tag="NATIONAL DEBT" sub="End-1719 post-war peak!" accent="light" width={510} startFrame={-12}>
                £49.9M
              </HeroMetricCard>
              <HeroMetricCard tag="DEBT SWAPPED" sub="Annuities → Company stock!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  £31.5M
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="EXCHEQUER BID" sub="Beat the Bank of England!" accent="red" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  £7.57M
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="WHY MINISTERS SAID YES"
              caption="Rigid unredeemable annuities drained annual taxes — swapping them for callable stock cut Crown interest costs."
              left={88}
              bottom={252}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep36/share_cert_cutout.png"
              tag="THE HIDDEN CATCH"
              caption="To afford a £7.57M payment to the Exchequer, South Sea's directors needed the share price to skyrocket."
              right={88}
              bottom={252}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gavel_cutout.png"
              items={[
                { label: "CROWN GOAL", value: "CUT FIXED ANNUITY DRAIN" },
                { label: "COMPANY NEED", value: "HIGHER SHARE PRICE", accent: true },
                { label: "REAL TRADE STORY", value: "CHECK THE SHIPS NEXT" },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_south_sea_mirage (543..1008) — SURFACE: INK ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep36/broll/broll_05.mp4"
            playbackRate={0.82}
            startFrom={30}
            mode="split"
            side="left"
            kicker="THE SOUTH SEA TRADE MIRAGE"
            markerNote="The ships barely moved — the stock soared!"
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
                  COMMERCIAL REALITY AUDIT · 1711–1720
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                  A TRADING CHARTER WITH TINY REAL TRADE
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ backgroundColor: "#FFFFFF", border: `2.5px solid ${NBE_COLORS.ink}`, padding: "18px 22px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                    THE ROYAL MONOPOLY STORY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4, lineHeight: 1.28 }}>
                    Chartered in 1711 with exclusive British trade rights to South America and the Spanish Asiento contract.
                  </div>
                </div>
                <div style={{ backgroundColor: "#FFFFFF", border: `3px solid ${NBE_COLORS.red}`, borderTop: `8px solid ${NBE_COLORS.red}`, padding: "18px 22px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                    THE BALANCE-SHEET TRUTH
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4, lineHeight: 1.28 }}>
                    Spanish restrictions and war kept commercial shipping profits minor — the company was really a debt-conversion vehicle.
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
                  src={staticFile("media/ep36/share_cert_cutout.png")}
                  style={{ width: 90, height: 70, objectFit: "contain", flexShrink: 0 }}
                />
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                    ODLYZKO (2019) &amp; OXFORD ARCHIVE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                    Investors were buying sovereign finance — wrapped in exotic sails.
                  </div>
                </div>
              </div>
            </div>
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3623}>
            <SafeKicker label="PEEL BACK THE ROYAL CHARTER · FACADE VS. UNDERLYING BUSINESS" tone="red" />
            <CutoutStage
              mode="peel-reveal"
              cutoutSrc="media/ep36/share_cert_cutout.png"
              revealFrame={6}
              x={88}
              y={170}
              width={1744}
              height={620}
              cutoutWidth={540}
              rotationDeg={-3}
              startFrame={-10}
            >
              <div
                style={{
                  width: 780,
                  marginLeft: 320,
                  backgroundColor: "#181B22",
                  border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  boxShadow: "0 24px 48px rgba(0,0,0,0.45)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                  BEHIND THE ROYAL CHARTER SEAL
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 8 }}>
                  TINY SHIPPING CASH FLOW. MASSIVE DEBT FINANCIALIZATION.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.86)", marginTop: 14, lineHeight: 1.32 }}>
                  Trade — including the grim Spanish Asiento monopoly — generated a tiny slice of company value. Real earnings came from Crown interest and new stock sales.
                </div>
                <div
                  style={{
                    marginTop: 18,
                    paddingTop: 14,
                    borderTop: "1.5px dashed rgba(250,250,247,0.24)",
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#FAFAF7",
                  }}
                >
                  <span>TRADE REALITY: MINOR</span>
                  <span style={{ color: NBE_SURFACES.ink.accentText }}>CORE ASSET: CROWN DEBT</span>
                </div>
              </div>
            </CutoutStage>
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/mint_scale_cutout.png"
              items={[
                { label: "PUBLIC FACADE", value: "EXOTIC MARITIME EMPIRE" },
                { label: "ACTUAL SHIPPING", value: "MINOR COMMERCIAL PROFIT", accent: true },
                { label: "REAL ENGINE", value: "SOVEREIGN DEBT SWAP", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3624}>
            <SafeKicker label="THE VALUATION MIRAGE · WHAT ACTUALLY DROVE THE SHARE PRICE" tone="red" />
            <MarkerSplitBar
              title="WHY *REAL SHIPPING* COULD NEVER JUSTIFY A *£1,050* STOCK"
              subtitle="Even at baseline £128, South Sea was priced on government annuities — not merchant cargo"
              segments={[
                { label: "Actual Maritime & Asiento Operations", value: 15, displayValue: "MINOR TRADE" },
                { label: "Government Debt Swap & Stock Promotion", value: 85, displayValue: "DEBT FINANCE", isRed: true },
              ]}
              surface="ink"
              x={88}
              y={176}
              width={1744}
              height={340}
              startFrame={-12}
              seed={3624}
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
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "6px solid #FAFAF7",
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: "#D5D2CA", letterSpacing: 1.3 }}>
                  1. THE STORY SOLD IN COFFEEHOUSES
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: "#FAFAF7", marginTop: 6 }}>
                  "UNLIMITED SOUTH AMERICAN RICHES"
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.82)", marginTop: 6, lineHeight: 1.3 }}>
                  Vague colonial promises gave London speculators a glamorous narrative with zero near-term accounting check.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `6px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.3 }}>
                  2. WHAT NEWTON SAW FIRST
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: NBE_SURFACES.ink.accentText, marginTop: 6 }}>
                  SHARES DETACHED FROM CASH FLOW
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.82)", marginTop: 6, lineHeight: 1.3 }}>
                  When stock nearly tripled by April, Newton recognized the gap — and prepared to cash out.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/share_cert_cutout.png"
              items={[
                { label: "NOV 1719 BASE", value: "£119 / SHARE" },
                { label: "JAN–FEB 1720", value: "£128 – £130" },
                { label: "APR 7 ROYAL ASSENT", value: "£310 (+142%)", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_april_debt_swap (1008..1533) — SURFACE: CREAM ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep36/broll/broll_06.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="APRIL 7, 1720 · SOUTH SEA ACT (6 GEO. I, C. 4) SIGNED INTO LAW"
            badgeText="£128 → £350"
            badgeSub="Royal Assent on April 7 turned war debt into a stock rocket."
            brightness={1.08}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep36/share_cert_cutout.png"
              label="7 APRIL 1720 · ROYAL ASSENT"
              sublabel="1st Sub £300, 20% down!"
              position="top-right"
              stickerSize={190}
              startFrame={-6}
              durationFrames={S3[0].durationFrames + 20}
              seed={3625}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3626}>
            <SafeKicker label="SPRING 1720 RALLY · COURSE OF THE EXCHANGE PRICE LEDGER" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <StagedMarkerLineChart
                title="IN FOUR MONTHS, SOUTH SEA JUMPED *£128* TO *£350*"
                subtitle="Julian-calendar price per £100 nominal South Sea stock from January baseline through Newton's spring exit"
                surface="cream"
                width={1744}
                height={600}
                maxValue={420}
                calloutText="JAN £128 → APR 7 £310 → APR–MAY £350 (+173%)"
                calloutFrame={-4}
                seed={3626}
                series={[
                  {
                    name: "South Sea Stock (£ per £100 Par)",
                    isRed: true,
                    revealStartFrame: -18,
                    revealDurationFrames: 18,
                    points: [
                      { label: "Nov 1719", value: 119, displayValue: "£119" },
                      { label: "Jan 1720", value: 128, displayValue: "£128" },
                      { label: "Apr 7 Act", value: 310, displayValue: "£310" },
                      { label: "Apr–May", value: 350, displayValue: "£350" },
                    ],
                  },
                ]}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/share_cert_cutout.png"
              items={[
                { label: "JAN 1720 BASE", value: "£128 / SHARE" },
                { label: "APR 7 ACT SIGNED", value: "£310 / SHARE" },
                { label: "APR–MAY EXIT ZONE", value: "~£350 (+173%)", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_12.mp4"
          playbackRate={0.82}
          startFrom={36}
          mode="split"
          side="right"
          kicker="1ST MONEY SUBSCRIPTION · 14 APRIL 1720"
          markerNote="£300/share — only 20% cash down!"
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
                APRIL 14 &amp; APRIL 29 SUBSCRIPTIONS
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                HOW EASY INSTALLMENTS LIT THE FUSE
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ backgroundColor: "#FFFFFF", border: `2.5px solid ${NBE_COLORS.ink}`, padding: "18px 22px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  1ST MONEY SUB · APRIL 14, 1720
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                  £300 ISSUE · 20% DOWN
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Sold out in hours as London rushed to buy leveraged stock on installment credit.
                </div>
              </div>
              <div style={{ backgroundColor: "#FFFFFF", border: `3px solid ${NBE_COLORS.red}`, borderTop: `8px solid ${NBE_COLORS.red}`, padding: "18px 22px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  2ND MONEY SUB · APRIL 29, 1720
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                  £400 ISSUE · 10% DOWN
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Directors cut the required cash deposit in half — igniting May's vertical run to £600.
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
                src={staticFile("media/nbe/shilling_note_cutout.png")}
                style={{ width: 90, height: 70, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  DALE, JOHNSON &amp; TANG (2005 EHR)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Easy installment credit let small cash deposits bid prices higher.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3627}>
            <SafeKicker label="NEWTON'S DECISION POINT · SELLING INTO THE APRIL–MAY RALLY" tone="ink" />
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
              <HeroMetricCard tag="JAN 1720 BASE" sub="Before the bidding war!" accent="light" width={510} startFrame={-12}>
                £128
              </HeroMetricCard>
              <HeroMetricCard tag="APR 7 ACT" sub="6 Geo. I, c. 4 signed!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  £310
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="APR–MAY EXIT" sub="Newton took his chips off!" accent="red" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  ~£350
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep36/newton_bust_cutout.png"
              tag="19 APRIL POWER OF ATTORNEY"
              caption="Newton instructed his Mint deputy Dr. John Francis Fauquier to sell 3,000 stock ('part of' his stake) into the rally."
              left={88}
              bottom={252}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="LOCKED IN SAFE HARBOR"
              caption="By May 23, Newton had cleared his South Sea position, booked >£20,000 profit, and moved £26,000 into Bank annuities."
              right={88}
              bottom={252}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "EXIT WINDOW", value: "19 APR – 23 MAY 1720" },
                { label: "AVG EXIT PRICE", value: "~£350 / SHARE", accent: true },
                { label: "NEXT · RECEIPT", value: "NEWTON'S SMART EXIT" },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_newtons_smart_exit (1533..2253) — SURFACE: INK ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3628}>
              <SafeKicker label="THE SPRING EXIT RECEIPT · HOW NEWTON BEAT THE BUBBLE ONCE" tone="red" />
              <ThermalReceipt
                header="NEWTON EXIT · APR–MAY 1720"
                subHeader="BANK OF ENGLAND TRANSFER LEDGER · DS/UK/633"
                items={[
                  { label: "19 APR ORDER (FAUQUIER)", price: "3,000 STK", sublabel: "Power of attorney to sell 'part of' stake" },
                  { label: "APR–MAY EXIT AVG", price: "~£350", sublabel: "Exited nearly entire South Sea holding" },
                  { label: "BOOKED SPRING PROFIT", price: ">£20,000", sublabel: "Odlyzko (2019 Royal Society audit)" },
                  { label: "PARKED IN BANK BONDS", price: "£26,000", sublabel: "Rotated proceeds into Bank annuities" },
                ]}
                footer="AUDITED BANK OF ENGLAND ARCHIVE · 1720"
                highlightIndex={2}
                highlightStartFrame={4}
                circleIndex={2}
                circleStartFrame={8}
                printStartFrame={-18}
                framesPerLine={4}
                x={108}
                y={176}
                width={640}
                rotationDeg={-1.5}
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
                    backgroundColor: "#181B22",
                    border: "3px solid rgba(250,250,247,0.3)",
                    borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "24px 30px",
                    boxShadow: "0 18px 40px rgba(0,0,0,0.36)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                    DISCIPLINED FIRST EXIT · APRIL 19 – MAY 23
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 68, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 8 }}>
                    &gt;£20,000 PROFIT BOOKED
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.86)", marginTop: 10, lineHeight: 1.28 }}>
                    Far from ignoring risk, Newton sold out near £350 and moved £26,000 into conservative Bank of England annuities.
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.red}`,
                    padding: "22px 30px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 20,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.3 }}>
                      IF THE STORY ENDED ON MAY 23, 1720
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6, lineHeight: 1.28 }}>
                      Isaac Newton would be remembered today as one of history's sharpest market timers.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: NBE_COLORS.red, flexShrink: 0 }}>
                    £26K
                  </div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/marble_bank_cutout.png"
                items={[
                  { label: "SPRING EXIT PRICE", value: "~£350 / SHARE" },
                  { label: "PROFIT LOCKED", value: ">£20,000 GAIN", accent: true },
                  { label: "SAFE HARBOR", value: "£26,000 BANK ANNUITIES" },
                ]}
                bottom={100}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_04.mp4"
          playbackRate={0.85}
          startFrom={40}
          mode="fullbleed"
          kicker="MAY 23, 1720 · NEWTON'S SAFE-HARBOR ROTATION"
          badgeText="£26K PARKED SAFE"
          badgeSub="By late May, Newton cleared over £20,000 and parked £26,000."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="NEWTON SPRING LEDGER"
            unitLabel="ODLYZKO 2019"
            bars={[
              { label: "Start-1720 Portfolio", value: 32, displayValue: "~£32K" },
              { label: "Parked in Bank Bonds", value: 26, displayValue: "£26K" },
              { label: "Booked Spring Profit", value: 20, displayValue: ">£20K", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S4[1].durationFrames + 20}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3629}>
            <SafeKicker label="MYTH VS. ARCHIVE · WHY THE FAMOUS '£7,000' STORY IS WRONG" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="POPULAR MYTH (INCORRECT)"
              leftValue={7000}
              leftPrefix="£"
              leftSub="Folklore says he doubled £7,000 then panicked blindly"
              unitCount={35}
              unitShape="coin"
              rightEyebrow="BANK OF ENGLAND LEDGER TRUTH"
              rightStat=">£20K"
              rightSub="Started 1720 with £32K → booked >£20K profit near £350!"
              rightCutoutSrc="media/ep36/newton_bust_cutout.png"
              startFrame={-12}
              slamFrame={10}
              x={88}
              y={184}
              width={1744}
              height={760}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3630}>
            <SafeKicker label="THE SAFE HARBOR · PARKED AT THE BANK OF ENGLAND IN LATE MAY" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              x={680}
              y={216}
              cutoutWidth={490}
              rotationDeg={-2}
              startFrame={-10}
              callouts={[
                {
                  fromX: 520,
                  fromY: 344,
                  toX: 720,
                  toY: 382,
                  label: "£26K BANK ANNUITIES",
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
                  label: "SOLD VIA FAUQUIER",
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
                  label: ">£20K SPRING GAIN",
                  noteX: 1296,
                  noteY: 498,
                  curveOffset: -24,
                  startFrame: -10,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/newton_bust_cutout.png"
              items={[
                { label: "MAY 23 STATUS", value: "OUT OF SOUTH SEA STOCK" },
                { label: "CAPITAL PROTECTED", value: "£26,000 IN BANK BONDS", accent: true },
                { label: "WHAT WENT WRONG?", value: "THE LOOPHOLE MACHINE" },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3631}>
              <SafeKicker label="CHAPTER 03 NEXT · THE PARLIAMENTARY LOOPHOLE THAT BROKE REALITY" tone="red" />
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
                <HeroMetricCard tag="NEWTON'S EXIT" sub="Locked in by May 23!" accent="light" width={510} startFrame={-12}>
                  &gt;£20K
                </HeroMetricCard>
                <HeroMetricCard tag="SAFE HARBOR" sub="Parked in Bank annuities!" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    £26,000
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="NEXT CHAPTER" sub="Why prices kept doubling!" accent="red" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                    LOOPHOLE
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep36/share_cert_cutout.png"
                tag="SO WHY DIDN'T THE STOCK STOP AT £350?"
                caption="Because Parliament left one crucial clause unfixed — turning every price spike into millions of pounds of free surplus stock."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep36/mint_scale_cutout.png"
                tag="NEXT · THE £63 MILLION SURPLUS ENGINE"
                caption="How 10% down payments, £11M+ in self-collateral loans, and 578 MPs supercharged the 1720 bubble."
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/gavel_cutout.png"
                items={[
                  { label: "ACT CLAUSE", value: "6 GEO. I, C. 4 (UNFIXED)" },
                  { label: "SURPLUS @ £300", value: "£63 MILLION MARKET", accent: true },
                  { label: "NEXT CHAPTER", value: "THE REFLEXIVE LOOP", accent: true },
                ]}
                bottom={100}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
