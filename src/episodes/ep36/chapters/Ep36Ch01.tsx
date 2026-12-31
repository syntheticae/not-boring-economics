import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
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
  MarkerFlowDiagram,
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

const CH01 = getEp36Chapter("ch01");
const B1 = getBeat(CH01, "b01_early_exit_hook"); // 0..673 (673f)
const B2 = getBeat(CH01, "b02_myth_vs_mint_master"); // 673..1344 (671f)
const B3 = getBeat(CH01, "b03_fomo_reversal_tease"); // 1344..1834 (490f)
const B4 = getBeat(CH01, "b04_ledger_mystery_open"); // 1834..2261 (427f)

const S1 = sliceSubShots(B1, 145); // [135, 135, 135, 134, 134]
const S2 = sliceSubShots(B2, 145); // [135, 134, 134, 134, 134]
const S3 = sliceSubShots(B3, 140); // [123, 123, 122, 122]
const S4 = sliceSubShots(B4, 155); // [143, 142, 142]

/**
 * Strictly disjoint B-roll clips for Ch01 (broll_01 & broll_03 ONLY):
 * S1[0](135, broll_01) + S1[2](135, broll_01 split) + S2[0](135, broll_03)
 * + S2[3](134, broll_03 split) + S3[1](123, broll_01)
 * = 662f (29.3% of 2261f).
 */
export const brollDurationFrames = 662;

export const Ep36Ch01: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[4].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 24 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[2].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_early_exit_hook (0..673) — SURFACE: INK ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_01.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="LONDON · SPRING 1720 · THE SOUTH SEA BUBBLE LEDGERS"
          badgeText="£20,000 → -88%"
          badgeSub="In spring 1720, Isaac Newton beat the South Sea bubble."
          brightness={1.12}
        >
          <BrollFloatingStatChartNBE
            title="1720 SOUTH SEA SWING"
            unitLabel="PER £100 PAR"
            bars={[
              { label: "Jan 1720 Baseline", value: 128, displayValue: "£128" },
              { label: "Newton Spring Exit", value: 350, displayValue: "£350 (+£20K)" },
              { label: "June 25 Peak → Dec", value: 1050, displayValue: "£1,050 → -88%", isRed: true },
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
            <MotionHold seed={3601}>
              <SafeKicker label="THE 1720 PARADOX · HE CALLED THE BUBBLE RIGHT THE FIRST TIME" tone="red" />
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
                <HeroMetricCard tag="SPRING 1720 GAIN" sub="Exited near £350/share!" accent="light" width={510} startFrame={-12}>
                  £20,000
                </HeroMetricCard>
                <HeroMetricCard tag="JUNE 25 PEAK" sub="Up 8× from January!" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    £1,050
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="DEC 1720 CRASH" sub="Fell back to £121–£124!" accent="red" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                    -88%
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep36/newton_bust_cutout.png"
                tag="FIRST CALL: TEXTBOOK DISCIPLINE"
                caption="Between April 19 and May 23, Newton sold out near £350, booked over £20,000 profit, and parked £26,000 safely."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep36/share_cert_cutout.png"
                tag="SECOND CALL: CATASTROPHIC REVERSAL"
                caption="Three weeks later, shares hit £700 — pulling Newton back in at double his exit price right before an 88% wipeout."
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep36/mint_scale_cutout.png"
                items={[
                  { label: "APR–MAY EXIT", value: ">£20,000 PROFIT" },
                  { label: "JUNE 25 PEAK", value: "£1,050 / £100 PAR", accent: true },
                  { label: "DEC 1720 BOTTOM", value: "£121–£124 (-88%)", accent: true },
                ]}
                bottom={100}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_10.mp4"
          playbackRate={0.82}
          startFrom={36}
          mode="split"
          side="left"
          kicker="EXCHANGE ALLEY · LONDON 1720"
          markerNote="Sold at £350 — bought back at £700!"
          brightness={1.14}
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
                ARCHIVAL TRADE CONTRAST · ODLYZKO (2019)
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                WINNING FIRST MADE THE CRASH WORSE
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "20px 24px",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  STEP 1 · APRIL 19 – MAY 23, 1720
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                  SOLD NEAR £350 → +£20K GAIN
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Locked £26,000 into conservative 5% Bank of England annuities.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "20px 24px",
                  boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  STEP 2 · JUNE 14, 1720 (3 WEEKS LATER)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                  RE-BOUGHT NEAR £700 → ZERO EXITS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Paid 2× his own sale price — then rode the stock all the way down.
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                padding: "14px 20px",
              }}
            >
              <Img
                src={staticFile("media/ep36/share_cert_cutout.png")}
                style={{ width: 92, height: 72, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  PRIMARY RECORD · BANK OF ENGLAND ARCHIVE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 2 }}>
                  Transfer ledgers prove Newton never sold a single share after mid-June.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3602}>
            <SafeKicker label="HISTORICAL SCALE · WHAT £20,000 MEANT IN 1720 LONDON" tone="red" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep36/newton_bust_cutout.png"
              backgroundWord="£20,000"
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
                { label: "MINT PAY EQUIV.", value: "~10 YEARS OF SALARY" },
                { label: "MIDDLE-CLASS SCALE", value: "100 YEARS OF INCOME", accent: true },
                { label: "2020 RPI / EARNINGS", value: "£3.06M – £42.5M", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3603}>
            <SafeKicker label="1720 SOUTH SEA PRICE ARC · COURSE OF THE EXCHANGE LEDGER" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <StagedMarkerLineChart
                title="FROM *£128* TO *£1,050* — THEN BACK TO *£124*"
                subtitle="Verified Julian-calendar price per £100 nominal South Sea stock (Freke's / Course of the Exchange, 1720)"
                surface="ink"
                width={1744}
                height={600}
                maxValue={1220}
                calloutText="PEAK £1,050 (JUN 22–25) → -88% CRASH BY DEC"
                calloutFrame={-4}
                seed={3603}
                series={[
                  {
                    name: "South Sea Stock (£ per £100 Par)",
                    isRed: true,
                    revealStartFrame: -18,
                    revealDurationFrames: 18,
                    points: [
                      { label: "Jan 1720", value: 128, displayValue: "£128" },
                      { label: "Apr–May Exit", value: 350, displayValue: "£350" },
                      { label: "Jun 14 Re-Buy", value: 700, displayValue: "£700" },
                      { label: "Jun 25 Peak", value: 1050, displayValue: "£1,050" },
                      { label: "Dec 1720", value: 124, displayValue: "£124" },
                    ],
                  },
                ]}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/share_cert_cutout.png"
              items={[
                { label: "JAN 1720 BASE", value: "£128–£130" },
                { label: "JUNE 25 PEAK", value: "£1,050 (+720%)", accent: true },
                { label: "DEC 1720 CLOSE", value: "£121–£124 (-88%)", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_myth_vs_mint_master (673..1344) — SURFACE: CREAM ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep36/broll/broll_03.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="MYTH VS. ARCHIVAL FACT · MASTER OF THE ROYAL MINT (1699–1727)"
            badgeText="£2,000/YR MINT BOSS"
            badgeSub="Newton was not a clueless professor — he ran Britain's Mint."
            brightness={1.06}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep36/mint_scale_cutout.png"
              label="ROYAL MINT MASTER · 1699"
              sublabel="Ran Britain's gold & silver!"
              position="top-right"
              stickerSize={192}
              startFrame={-6}
              durationFrames={S2[0].durationFrames + 20}
              seed={3604}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3605}>
            <SafeKicker label="THE REAL ISAAC NEWTON · MONETARY AUTHORITY & ACTIVE INVESTOR" tone="ink" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep36/newton_bust_cutout.png"
              x={690}
              y={212}
              cutoutWidth={470}
              rotationDeg={-2}
              startFrame={-10}
              callouts={[
                {
                  fromX: 520,
                  fromY: 344,
                  toX: 730,
                  toY: 382,
                  label: "MINT MASTER (1699)",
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
                  label: "£2,000/YR VS £100",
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
                  label: "£32K START-1720",
                  noteX: 1296,
                  noteY: 498,
                  curveOffset: -24,
                  startFrame: -10,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/mint_scale_cutout.png"
              items={[
                { label: "ROYAL MINT ROLE", value: "WARDEN 1696 · MASTER 1699" },
                { label: "ANNUAL MINT PAY", value: "~£2,000/YR (20× CAMBRIDGE)", accent: true },
                { label: "START-1720 WEALTH", value: "~£32,000 PORTFOLIO", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3606}>
            <SafeKicker label="FINANCIAL CREDENTIALS · FAR FROM AN IVORY-TOWER AMATEUR" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <EditorialBarChart
                title="NEWTON ENTERED 1720 WITH A *£32,000* FORTUNE"
                subtitle="Verified Royal Mint compensation and financial portfolio (Odlyzko 2019, Notes & Records of the Royal Society)"
                rows={[
                  { label: "Cambridge Chair Pay", value: 0.1, displayValue: "~£100/yr", note: "Academic salary before moving to London in 1696" },
                  { label: "Annual Dividend Flow", value: 1.5, displayValue: "~£1,500/yr", note: "Active London securities investor since 1712" },
                  { label: "Royal Mint Master Pay", value: 2.0, displayValue: "~£2,000/yr", note: "Fixed gold guinea at 21 shillings in Sept 1717" },
                  { label: "Start-1720 Portfolio", value: 32.0, displayValue: "~£32,000", isRed: true, note: "~£13K South Sea stock + ~£19K Crown debt" },
                ]}
                maxValue={36}
                surface="cream"
                framed={false}
                width={1744}
                height={580}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3606}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "SOUTH SEA VOTER", value: "SINCE 1712 (4 VOTES)" },
                { label: "GOLD GUINEA FIX", value: "21 SHILLINGS (SEPT 1717)" },
                { label: "START-1720 STAKE", value: "~£32,000 INVESTED", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_08.mp4"
          playbackRate={0.82}
          startFrom={36}
          mode="split"
          side="right"
          kicker="ROYAL MINT · TOWER OF LONDON"
          markerNote="Refused a £6,000+ bribe & fixed gold!"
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
                OXFORD NEWTON &amp; THE MINT ARCHIVE
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                BRITAIN'S SHARPEST MONETARY REGULATOR
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { k: "1696 GREAT RECOINAGE", v: "Replaced clipped silver; prosecuted counterfeiters like William Chaloner." },
                { k: "1717 GOLD STANDARD", v: "Fixed the gold guinea at 21 shillings — anchoring Britain's monetary system." },
                { k: "1712–1720 MARKET INSIDER", v: "Traded via deputy Dr. John Francis Fauquier — a Bank of England director." },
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
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4, lineHeight: 1.25 }}>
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
                src={staticFile("media/ep36/mint_scale_cutout.png")}
                style={{ width: 88, height: 70, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  ZERO NAIVETY
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Newton refused a £6,000+ bribe and audited national bullion daily.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3607}>
            <SafeKicker label="START-1720 PORTFOLIO LEDGER · NOT A 'DOUBLED £7,000' STORY" tone="ink" />
            <ThermalReceipt
              header="NEWTON LEDGER · JAN 1720"
              subHeader="VERIFIED STARTING POSITION · ODLYZKO (2019)"
              items={[
                { label: "SOUTH SEA STOCK", price: "~£13,000", sublabel: "~10,000 nominal stock (voter since 1712)" },
                { label: "CROWN DEBT & ANNUITIES", price: "~£19,000", sublabel: "Long Annuities & government securities" },
                { label: "TOTAL START-1720", price: "~£32,000", sublabel: "Personal financial holdings entering 1720" },
                { label: "EXECUTION BROKER", price: "FAUQUIER", sublabel: "Mint deputy & Bank of England director" },
              ]}
              footer="BANK OF ENGLAND ARCHIVE · DS/UK/633"
              highlightIndex={2}
              highlightStartFrame={4}
              circleIndex={2}
              circleStartFrame={8}
              printStartFrame={-18}
              framesPerLine={3}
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
                  EARLY TRACK RECORD (1712–1719)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 8 }}>
                  8 YEARS INSIDE SOUTH SEA
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 10, lineHeight: 1.28 }}>
                  By Sept 1, 1713 Newton already held 2,500 South Sea stock — growing to 4 shareholder votes by 1717.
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
                    WHY THIS MATTERS FOR THE MYSTERY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "#FAFAF7", marginTop: 6, lineHeight: 1.28 }}>
                    If London's chief monetary technocrat got trapped, IQ was never the missing ingredient.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: NBE_SURFACES.ink.accentText, flexShrink: 0 }}>
                  £32K
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "FIRST DIVIDEND REC.", value: "1 SEPT 1713 (2,500 STK)" },
                { label: "START-1720 WEALTH", value: "~£32,000 VERIFIED", accent: true },
                { label: "TRUSTED BROKER", value: "DR. J. F. FAUQUIER" },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_fomo_reversal_tease (1344..1834) — SURFACE: CRIMSON ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3608}>
              <SafeKicker label="PRIMARY ARCHIVE · BANK OF ENGLAND RECORD DS/UK/633" tone="ink" />
              <EvidenceHighlightCard
                sourceHeader="BANK OF ENGLAND ARCHIVE (DS/UK/633) · ODLYZKO (2019)"
                filingMeta="NEWTON POWER OF ATTORNEY (19 APR 1720) & SOUTH SEA TRANSFER LEDGERS"
                excerptLines={[
                  {
                    text: "Between April 19 and May 23, 1720, Newton exited his South Sea stake near £350 per share — booking over £20,000 in profit and parking £26,000 in safe Bank annuities.",
                    highlightPhrase: "booking over £20,000 in profit and parking £26,000 in safe Bank annuities",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Yet on June 14, 1720, Newton sold his Bank annuities in a single day and bought back in near £700 — twice his exit price — recording zero sales after mid-June.",
                    highlightPhrase: "bought back in near £700 — twice his exit price — recording zero sales",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="He beat the mania once — then bought the top!"
                x={140}
                y={176}
                width={1640}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep36/share_cert_cutout.png"
                items={[
                  { label: "ARCHIVE REF", value: "BANK OF ENGLAND DS/UK/633" },
                  { label: "JUNE 14 RE-ENTRY", value: "~£700 (2× EXIT PRICE)", accent: true },
                  { label: "POST-JUNE SALES", value: "ZERO SHARES SOLD", accent: true },
                ]}
                bottom={100}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_07.mp4"
          playbackRate={0.85}
          startFrom={48}
          mode="fullbleed"
          kicker="THE JUNE 14 REVERSAL · THREE WEEKS OF WATCHING IT DOUBLE"
          badgeText="2× HIGHER RE-BUY"
          badgeSub="Even Britain's top monetary official bought back at double."
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep36/share_cert_cutout.png"
            label="JUNE 14, 1720 REVERSAL"
            sublabel="Paid £700 after exiting £350!"
            position="top-right"
            stickerSize={190}
            startFrame={-6}
            durationFrames={S3[1].durationFrames + 20}
            seed={3609}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3610}>
            <SafeKicker label="THE THREE-STEP TRAP · DISCIPLINE, ENVY, LOCK-IN" tone="ink" />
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
              <HeroMetricCard tag="APR–MAY EXIT" sub="Locked +£20K gain!" accent="light" width={510} startFrame={-12}>
                ~£350
              </HeroMetricCard>
              <HeroMetricCard tag="JUNE 14 RE-BUY" sub="Double his sale price!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  ~£700
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="SALES AFTER JUN 14" sub="Held through -88% crash!" accent="light" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                  ZERO
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep36/newton_bust_cutout.png"
              tag="THE £20,000 FAMILY LORE VS. LEDGER"
              caption="Niece Catherine Barton reported a £20,000 loss — conservative net drop is ~£11K, while round-trip damage hits £20K–£30K."
              left={88}
              bottom={252}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="HE WAS NOT FINANCIALLY RUINED"
              caption="Newton still died in March 1727 with a £30,333 estate — yet wrote in 1724 that South Sea left his pockets empty."
              right={88}
              bottom={252}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/shilling_note_cutout.png"
              items={[
                { label: "CONSERVATIVE DROP", value: "~£11,000 (£32K → £21K)" },
                { label: "ROUND-TRIP LOSS", value: "£20,000 – £30,000", accent: true },
                { label: "1727 FINAL ESTATE", value: "£30,333 PERSONAL" },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3611}>
            <SafeKicker label="THE CORE QUESTION · WHAT ENGINE DROVE SOUTH SEA TO £1,050?" tone="ink" />
            <MarkerSplitBar
              title="NOT JUST GREED — A *PARLIAMENTARY ENGINE* BUILT THE TRAP"
              subtitle="Why an obscure trading company with thin shipping profits surged 8× in six months and sucked smart money back in"
              segments={[
                { label: "Layer 1: Human FOMO & Peer Envy", value: 42, displayValue: "FOMO TRAP" },
                { label: "Layer 2: Unfixed Debt-Swap + Self-Loans", value: 58, displayValue: "DEBT MACHINE", isRed: true },
              ]}
              surface="crimson"
              x={88}
              y={176}
              width={1744}
              height={340}
              startFrame={-12}
              seed={3611}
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
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.3 }}>
                  WHAT PEOPLE REMEMBER
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6 }}>
                  "MADNESS OF PEOPLE" QUOTE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 6, lineHeight: 1.3 }}>
                  History treats 1720 like a weird psychological fluke — skipping the financial architecture underneath.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: "3px solid #FFFFFF",
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.3 }}>
                  WHAT THE LEDGERS EXPOSE
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: "#FFFFFF", marginTop: 6 }}>
                  A SELF-FUNDING LEVERAGE LOOP
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.86)", marginTop: 6, lineHeight: 1.3 }}>
                  Unfixed debt swaps, 10% margin installments, and £11M+ in self-collateral loans forced prices vertical.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/newton_bust_cutout.png"
              items={[
                { label: "POPULAR STORY", value: "CLUELESS GENIUS PANICS" },
                { label: "LEDGER REALITY", value: "MINT BOSS TRAPPED BY LOOP", accent: true },
                { label: "OPEN THE BOOKS", value: "1719 WAR DEBT AUDIT" },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_ledger_mystery_open (1834..2261) — SURFACE: CREAM ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3612}>
              <SafeKicker label="THE THREE-STAGE CHAIN · HOW WAR DEBT BUILT THE 1720 BUBBLE" tone="red" />
              <MarkerFlowDiagram
                title="OPEN THE LEDGERS: *WAR DEBT* TO *1720 BUBBLE*"
                subtitle="Three verified structural steps turned Britain's fiscal crisis into a reflexive stock mania"
                layout="horizontal"
                surface="cream"
                x={88}
                y={176}
                width={1744}
                height={570}
                startFrame={-12}
                seed={3612}
                nodes={[
                  { id: "debt", label: "£50M WAR DEBT", sub: "End-1719 Crown" },
                  { id: "swap", label: "UNFIXED SWAP", sub: "Apr 1720 Act" },
                  { id: "bubble", label: "1720 BUBBLE", sub: "£128 → £1,050", isRed: true },
                ]}
                edges={[
                  { from: "debt", to: "swap", label: "£31.5M Conversion" },
                  { from: "swap", to: "bubble", label: "Reflexive Surplus", isRed: true },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/marble_bank_cutout.png"
                items={[
                  { label: "STEP 1 · 1719", value: "£49.9M NATIONAL DEBT" },
                  { label: "STEP 2 · APR 1720", value: "UNFIXED SWAP RATIO", accent: true },
                  { label: "STEP 3 · SUMMER", value: "£1,050 PEAK → -88%", accent: true },
                ]}
                bottom={100}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3613}>
            <SafeKicker label="THE FORENSIC ROADMAP · THREE ARCHIVAL RECORDS WE WILL AUDIT" tone="ink" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep36/share_cert_cutout.png"
              x={680}
              y={214}
              cutoutWidth={490}
              rotationDeg={-3}
              startFrame={-10}
              callouts={[
                {
                  fromX: 520,
                  fromY: 344,
                  toX: 720,
                  toY: 382,
                  label: "BOE LEDGERS (DS/UK/633)",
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
                  label: "6 GEO. I LOOPHOLE",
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
                  label: "HOARE'S & GUY EXITS",
                  noteX: 1296,
                  noteY: 498,
                  curveOffset: -24,
                  startFrame: -10,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/shilling_note_cutout.png"
              items={[
                { label: "TRACK 2 SOURCES", value: "ODLYZKO · TEMIN & VOTH" },
                { label: "LEGAL ARCHIVE", value: "HARRIS (1994 JEH)" },
                { label: "CALENDAR BASIS", value: "JULIAN (OLD STYLE 1720)" },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3614}>
              <SafeKicker label="CHAPTER 02 NEXT · BRITAIN'S £50 MILLION WAR-DEBT CRISIS" tone="red" />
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
                <HeroMetricCard tag="1719 WAR DEBT" sub="End-1719 Crown burden!" accent="light" width={510} startFrame={-12}>
                  £49.9M
                </HeroMetricCard>
                <HeroMetricCard tag="ANNUAL BUDGET" sub="Debt was 10× state revenue!" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    &lt;£5.0M
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="NEXT AUDIT" sub="How the debt swap started!" accent="red" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                    £31.5M
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/marble_bank_cutout.png"
                tag="THE CROWN NEEDED AN EXIT"
                caption="After decades of European war, Parliament owed £49.9M on an annual budget under £5M — desperate for relief."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep36/share_cert_cutout.png"
                tag="ENTER THE SOUTH SEA COMPANY"
                caption="A lightly traded shipping charter offered to absorb £31.5M of debt — kicking off history's most famous bubble."
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep36/mint_scale_cutout.png"
                items={[
                  { label: "1719 DEBT LOAD", value: "£49.9 MILLION" },
                  { label: "SWAP TARGET", value: "~£31.5 MILLION", accent: true },
                  { label: "NEXT CHAPTER", value: "DEBT SWAP & SMART EXIT", accent: true },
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
