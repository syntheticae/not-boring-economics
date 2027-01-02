import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EditorialHeadlineReveal } from "../../../components/nbe/EditorialTextReveal";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PaperVsCashReconciler } from "../../../components/nbe/PaperVsCashReconciler";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  type BeatSpec,
  type SubBeatSpec,
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp44Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH01 = getEp44Chapter("ch01"); // 2356f (78.5s)
const B1 = getBeat(CH01, "b01_rack_lease_hook"); // 0..503 (503f)
const B2 = getBeat(CH01, "b02_cash_cow_flip"); // 503..1035 (532f)
const B3 = getBeat(CH01, "b03_debt_pile_receipt"); // 1035..1501 (466f)
const B4 = getBeat(CH01, "b04_cloud_surge_counter"); // 1501..1913 (412f)
const B5 = getBeat(CH01, "b05_chapter_bridge"); // 1913..2356 (443f)

/** Reserves a lead B-roll sub-shot and partitions the remainder via sliceSubShots (<= 135f). */
function sliceWithLead(beat: BeatSpec, leadFrames: number, maxLen = 135): SubBeatSpec[] {
  const rest = sliceSubShots(
    { ...beat, durationFrames: Math.max(1, beat.durationFrames - leadFrames) },
    maxLen,
  );
  return [
    { id: `${beat.id}_s01`, startFrame: 0, durationFrames: leadFrames },
    ...rest.map((s, idx) => ({
      id: `${beat.id}_s${String(idx + 2).padStart(2, "0")}`,
      startFrame: s.startFrame + leadFrames,
      durationFrames: s.durationFrames,
    })),
  ];
}

const S1 = sliceWithLead(B1, 162); // [162, 114, 114, 113] = 503f
const S2 = sliceWithLead(B2, 162); // [162, 124, 123, 123] = 532f
const S3 = sliceWithLead(B3, 162); // [162, 102, 101, 101] = 466f
const S4 = sliceWithLead(B4, 162); // [162, 125, 125] = 412f
const S5 = sliceSubShots(B5, 135); // [111, 111, 111, 110] = 443f

/**
 * Disjoint single-mount fullbleed daylight B-roll clips for Ep44Ch01 (4 clips x 162f = 648f, 27.50% of 2356f):
 * S1[0](162f, broll_03) + S2[0](162f, broll_02) + S3[0](162f, broll_04) + S4[0](162f, broll_09) = 648f.
 */
export const brollDurationFrames = 648;

export const Ep44Ch01: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
    { frame: B1.startFrame + S1[1].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + S2[2].startFrame + 6, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/paper_snap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + S3[3].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 6, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + S5[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + S5[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B5.startFrame - 12, endFrame: B5.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_rack_lease_hook (0..503) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep44/broll/broll_03.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="ORACLE CORP (ORCL) · Q2 FY27 SEC FORM 10-Q"
          badgeText="$135B DEBT"
          badgeSub="Borrowed $135B to rent GPUs — yet still bleeds cash every quarter."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gpu_chip_cutout.png"
            label="$135B DEBT · 19-YR LEASES"
            sublabel="6-yr silicon on a bond deed!"
            position="top-right"
            stickerSize={204}
            startFrame={-6}
            durationFrames={175}
            seed={4401}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4402}>
            <SafeKicker label="PHYSICAL TEARDOWN · GPU SERVER BLADE STRAPPED TO A CORPORATE BOND DEED" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              x={680}
              y={224}
              cutoutWidth={480}
              rotationDeg={-2.5}
              startFrame={-12}
              callouts={[
                {
                  fromX: 540,
                  fromY: 316,
                  toX: 702,
                  toY: 356,
                  label: "$135B DEBT / 19-YR LEASE",
                  noteX: 88,
                  noteY: 208,
                  curveOffset: -20,
                  startFrame: -18,
                },
                {
                  fromX: 1296,
                  fromY: 306,
                  toX: 1152,
                  toY: 354,
                  label: "6-YR GPU DEPRECIATION",
                  noteX: 1280,
                  noteY: 208,
                  curveOffset: 24,
                  startFrame: -14,
                },
                {
                  fromX: 1288,
                  fromY: 516,
                  toX: 1146,
                  toY: 472,
                  label: "TTM FREE CASH: -$43.2B",
                  noteX: 1280,
                  noteY: 476,
                  curveOffset: -22,
                  startFrame: -10,
                },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 478,
                width: 452,
                backgroundColor: NBE_COLORS.ink,
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: "16px 20px",
                display: "flex",
                alignItems: "center",
                gap: 16,
                boxShadow: "0 18px 34px rgba(17,17,17,0.24)",
                zIndex: 14,
              }}
            >
              <Img
                src={staticFile("media/nbe/gpu_chip_cutout.png")}
                style={{ width: 108, height: 84, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                  PRECISION SILICON &amp; STEEL
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: "#FAFAF7", lineHeight: 1.24, marginTop: 4 }}>
                  Ages out over 6 years while fixed debt &amp; building leases run up to 19 years.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gpu_chip_cutout.png"
              items={[
                { label: "ON-BS BORROWINGS", value: "$134.85B (Q2 FY27)", accent: true },
                { label: "OFF-BS DC LEASES", value: "$263.0B (15–19 YR)" },
                { label: "SERVER LIFE (NOTE 3)", value: "6-YR STRAIGHT-LINE" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4403}>
            <SafeKicker label="THE BALANCE SHEET COLLISION · SHORT-LIVED SILICON ON LONG-TERM DEBT" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "3px solid rgba(250,250,247,0.26)",
                  borderTop: "10px solid #FAFAF7",
                  padding: "28px 34px",
                  minHeight: 420,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.5 }}>
                    ASSET SIDE · HARDWARE RACKS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    6-YR SILICON CLOCK
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    GPU server blades and network gear surge PP&amp;E to $152.8B, yet depreciate straight-line over six commercial years.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(250,250,247,0.24)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>NET PP&amp;E: $152.8B (3.5× IN 18M)</span>
                  <Img src={staticFile("media/nbe/gpu_chip_cutout.png")} style={{ width: 88, height: 68, objectFit: "contain" }} />
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  minHeight: 420,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    LIABILITY SIDE · BOND DEED &amp; RENT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={-6}>
                      $134.9B BOND STACK
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    Notes payable sit at $134.85B alongside $53.0B in on-BS leases and $263.0B in unstarted 15–19 year data center leases.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>FIXED BILLS LONG AFTER CHIPS AGE</span>
                  <Img src={staticFile("media/ep44/ep44_bond_certificate_cutout.png")} style={{ width: 92, height: 68, objectFit: "contain" }} />
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "REPORTED DEBT", value: "$134.85B (Q2 FY27)", accent: true },
                { label: "ON-BS LEASE LIAB.", value: "$53.00B DISCOUNTED" },
                { label: "FILING SOURCE", value: "ORCL Q2 FY27 FORM 10-Q" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4404}>
            <SafeKicker label="THE ORACLE PARADOX · THREE NUMBERS THAT DEFINE THE CLOUD MORTGAGE" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard tag="01 · NOTES PAYABLE" sub="Q2 FY27 balance sheet" accent="light" width={510} startFrame={-14}>
                $134.9B
              </HeroMetricCard>
              <HeroMetricCard tag="02 · OFF-BS LEASES" sub="15–19 yr unstarted halls" accent="ink" width={510} startFrame={-14}>
                $263.0B
              </HeroMetricCard>
              <HeroMetricCard tag="03 · TTM FREE CASH" sub="12m ended Nov 30, 2026" accent="red" width={510} startFrame={-14}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={-4}>
                  -$43.2B
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep44/ep44_bond_certificate_cutout.png"
              tag="CORPORATE BOND DEED"
              caption="Total reported borrowings rose $42.3B in 18 months from $92.6B (May 25) to $134.9B (Nov 26)."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/gpu_chip_cutout.png"
              tag="GPU RACK CAPEX WAVE"
              caption="Cash capital outlays hit $94.45B across the trailing twelve months ended November 2026."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/server_rack_cutout.png"
              items={[
                { label: "TICKER", value: "ORACLE CORP (ORCL)" },
                { label: "TRAILING CASH CAPEX", value: "$94.45B (121% REV)", accent: true },
                { label: "FILING CUTOFF", value: "NOVEMBER 30, 2026" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_cash_cow_flip (503..1035) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep44/broll/broll_02.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="TWO-YEAR CASH REVERSAL · SOFTWARE TOLL BOOTH TO HARDWARE BUILDER"
            badgeText="+$11.8B → -$43.2B"
            badgeSub="Free cash flow swung $55B negative as AI server bills swallowed cash."
            brightness={1.06}
          >
            <BrollRedMarkerSpotNBE
              kind="bracket"
              x={1140}
              y={170}
              width={660}
              height={280}
              label="CAPEX JUMPED 13.7× ($6.9B → $94.5B TTM)"
              color={NBE_COLORS.red}
              startFrame={2}
              durationFrames={158}
              seed={4405}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4406}>
            <SafeKicker label="THE CASH COW FLIP · FY24 ASSET-LIGHT FREE CASH FLOW VS. TTM NOV 2026" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 112,
                top: 178,
                width: 1696,
                backgroundColor: NBE_COLORS.paper,
                border: "3px solid rgba(250,250,247,0.88)",
                borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                padding: "16px 36px 14px",
                boxSizing: "border-box",
                boxShadow: "0 22px 46px rgba(0,0,0,0.44)",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <PaperVsCashReconciler
                filingTag="SEC FORM 10-K & Q2 FY27 10-Q · ORACLE CORP (ORCL)"
                leftTitle="FY24 SOFTWARE ERA"
                leftSubtitle="ASSET-LIGHT TOLL BOOTH"
                leftRows={[
                  { label: "FY24 Total Revenue", value: "$52.96B", tone: "ink" },
                  { label: "Operating Cash Flow", value: "$18.67B", tone: "ink" },
                  { label: "Cash CapEx (13.0% Rev)", value: "-$6.87B", tone: "muted" },
                ]}
                leftTotalLabel="FY24 FREE CASH FLOW"
                leftTotalValue="+$11.8B"
                bridgeLabel="CASH FLIP"
                rightTitle="TTM NOV 2026"
                rightSubtitle="AI HARDWARE BUILD"
                rightRows={[
                  { label: "TTM Total Revenue", value: "$77.81B", tone: "muted" },
                  { label: "Operating Cash Flow", value: "$51.28B", tone: "ink", highlight: true },
                  { label: "Cash CapEx (121.4% Rev)", value: "-$94.45B", tone: "red", highlight: true },
                ]}
                rightTotalLabel="TTM FREE CASH FLOW"
                rightTotalValue="-$43.2B"
                stampLabel="CASH FLIP"
                footerCaption="Free cash flow swung -$55.0B as cash CapEx surged from $6.87B (FY24) to $94.45B (TTM Nov 2026)."
                startFrame={-24}
                stampFrame={6}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_database_cylinder_cutout.png"
              items={[
                { label: "FY24 FREE CASH FLOW", value: "+$11.81B (13% CAPEX)" },
                { label: "TTM NOV 2026 FCF", value: "-$43.17B (121% CAPEX)", accent: true },
                { label: "NET 2-YEAR SWING", value: "-$54.98B CASH FLIP" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4407}>
            <SafeKicker label="CASH VANISHED · HOW TWO YEARS ERASED DECADES OF ASSET-LIGHT SURPLUS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <SplitFlapCounterNBE
                label="ORCL FREE CASH FLOW"
                fromValue="+$11.8B"
                toValue="-$43.2B"
                flipFrame={6}
                flipDuration={10}
                tone="red"
                width={560}
                fontSize={92}
              />
              <div
                style={{
                  flex: 1,
                  backgroundColor: NBE_COLORS.ink,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderLeft: `10px solid ${NBE_COLORS.red}`,
                  padding: "28px 34px",
                  color: "#FAFAF7",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  FY24 → FY25 → FY26 → TTM NOV 2026
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
                  EVERY DOLLAR OF OPERATING CASH SWALLOWED
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32 }}>
                  Even as operating cash flow climbed from $18.7B to $51.3B, physical server outlays rocketed to $94.5B — leaving a $43.2B cash crater.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep44/ep44_database_cylinder_cutout.png"
              tag="FY24 · SOFTWARE TOLL BOOTH"
              caption="Minimal physical plant meant $6.87B in CapEx left +$11.81B in surplus free cash."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/server_rack_cutout.png"
              tag="TTM NOV 2026 · HARDWARE LANDLORD"
              caption="CapEx exploded to 121.4% of trailing sales — flipping FCF straight to -$43.17B."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/desk_calculator_cutout.png"
              items={[
                { label: "FY24 FCF", value: "+$11.81B" },
                { label: "FY26 FCF", value: "-$23.69B" },
                { label: "TTM NOV 26 FCF", value: "-$43.17B", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4408}>
            <SafeKicker label="THE CAPEX SURGE · CASH CAPITAL SPENDING JUMPED 8.1× BY FY26 AND KEPT CLIMBING" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <EditorialBarChart
                title="ORACLE *CASH CAPEX* CLIMBED FROM *$6.9B* TO *$94.5B* TTM"
                subtitle="SEC Form 10-K (FY24–FY26) & Q2 FY27 Form 10-Q (TTM ended Nov 30, 2026; excludes finance lease additions)"
                rows={[
                  {
                    label: "FY24 (Ended May 2024)",
                    value: 6.87,
                    displayValue: "$6.9B",
                    note: "13.0% of revenue — classic asset-light software profile",
                  },
                  {
                    label: "FY25 (Ended May 2025)",
                    value: 21.22,
                    displayValue: "$21.2B",
                    note: "37.0% of revenue — FCF turned slightly negative (-$0.39B)",
                  },
                  {
                    label: "FY26 (Ended May 2026)",
                    value: 55.66,
                    displayValue: "$55.7B",
                    note: "82.6% of revenue — 8.1× FY24 outlays, FCF -$23.69B",
                  },
                  {
                    label: "TTM Ended Nov 30, 2026",
                    value: 94.45,
                    displayValue: "$94.5B",
                    isRed: true,
                    note: "121.4% of revenue — trailing free cash flow plunged to -$43.17B",
                  },
                ]}
                maxValue={106}
                surface="ink"
                framed={false}
                width={1744}
                height={555}
                startFrame={-28}
                rowStaggerFrames={4}
                barDurationFrames={12}
                seed={4408}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gpu_chip_cutout.png"
              items={[
                { label: "FY24 → FY26 JUMP", value: "8.1× CASH CAPEX" },
                { label: "TTM NOV 26 CAPEX", value: "$94.45B (121% REV)", accent: true },
                { label: "TTM NOV 26 OCF", value: "$51.28B (INCL. PREPAY)" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_debt_pile_receipt (1035..1501) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep44/broll/broll_04.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="Q2 FY27 SEC FORM 10-Q · CONDENSED CONSOLIDATED BALANCE SHEET"
            badgeText="$134.85B DEBT"
            badgeSub="Customers didn't walk away — Oracle borrowed to build AI halls faster."
            brightness={1.06}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4409}>
            <SafeKicker label="THE LIABILITY COLUMN · BREAKING DOWN ORACLE'S $134.85B BORROWINGS" tone="red" />
            <MarkerSplitBar
              title="Q2 FY27 *NOTES PAYABLE*: *$9.92B* CURRENT + *$124.93B* LONG-TERM"
              subtitle="Oracle Corp Form 10-Q as of November 30, 2026 — reported notes payable and other borrowings (excl. $53.0B leases)"
              segments={[
                { label: "Current Borrowings (<12m)", value: 9.92, displayValue: "$9.9B" },
                { label: "Non-Current Notes Payable", value: 124.93, displayValue: "$124.9B", isRed: true },
              ]}
              surface="cream"
              x={88}
              y={178}
              width={1744}
              height={325}
              startFrame={-28}
              seed={4409}
            />
            <CutoutSpecimenStrip
              src="media/ep44/ep44_bond_certificate_cutout.png"
              tag="NET DEBT POSITION: $100.11B"
              caption="Against $34.74B unrestricted cash & marketable securities (ex-$2.57B restricted cash)."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/server_rack_cutout.png"
              tag="WHY IT BORROWED"
              caption="Not distress from falling demand — borrowed upfront to erect AI data centers for inbound orders."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "CURRENT DEBT", value: "$9.92B" },
                { label: "NON-CURRENT DEBT", value: "$124.93B" },
                { label: "TOTAL BORROWINGS", value: "$134.85B", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4410}>
            <SafeKicker label="THE DEBT TRAJECTORY · +$42.3B ADDED IN JUST 18 MONTHS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard tag="MAY 31, 2025" sub="Pre-AI-bond surge" accent="light" width={510} startFrame={-14}>
                $92.6B
              </HeroMetricCard>
              <HeroMetricCard tag="MAY 31, 2026" sub="After $43B FY26 notes" accent="ink" width={510} startFrame={-14}>
                $129.5B
              </HeroMetricCard>
              <HeroMetricCard tag="NOV 30, 2026" sub="Q2 FY27 reported debt" accent="red" width={510} startFrame={-14}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={-4}>
                  $134.9B
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep44/ep44_bond_certificate_cutout.png"
              tag="FY26 + Q2 FY27 BOND ISSUANCE"
              caption="$18B notes (Sep 25) + $25B notes (Feb 26) + $10B senior notes (Nov 26) fueled the build."
              left={88}
              bottom={242}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/desk_calculator_cutout.png"
              items={[
                { label: "MAY 2025 DEBT", value: "$92.57B" },
                { label: "NOV 2026 DEBT", value: "$134.85B (+45.7%)", accent: true },
                { label: "NET DEBT (NOV 26)", value: "$100.11B" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4411}>
            <SafeKicker label="OFFICIAL SEC RECORD · ORACLE CORP Q2 FY27 FORM 10-Q (NOV 30, 2026)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="ORACLE CORPORATION · FORM 10-Q BALANCE SHEET (AS OF NOVEMBER 30, 2026)"
              filingMeta="SEC EDGAR ACCESSION 0001193125-26-497485 · REPORTED NOTES PAYABLE & BORROWINGS"
              excerptLines={[
                {
                  text: "Current notes payable and other borrowings totaled $9.92 billion alongside $124.93 billion in non-current notes payable and other borrowings.",
                  highlightPhrase: "$9.92 billion alongside $124.93 billion",
                  highlightColor: "red",
                  highlightFrame: -12,
                },
                {
                  text: "Combined reported borrowings reached $134.85 billion as Oracle raced to build AI data center capacity ahead of inbound customer orders.",
                  highlightPhrase: "reached $134.85 billion",
                  highlightColor: "red",
                  highlightFrame: -6,
                },
              ]}
              marginNote="Nearly $135B!"
              x={116}
              y={184}
              width={1688}
              rotationDeg={-0.5}
              startFrame={-18}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "CURRENT NOTES", value: "$9.92B" },
                { label: "NON-CURRENT NOTES", value: "$124.93B" },
                { label: "TOTAL BORROWINGS", value: "$134.85B", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_cloud_surge_counter (1501..1913) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep44/broll/broll_09.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="COMMERCIAL BOOM · SERVER HALLS ARE FILLING FAST"
          badgeText="$10.0B Q2 OCI"
          badgeSub="FY26 revenue hit $67.4B — Q2 FY27 cloud infrastructure alone hit $10.0B."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="ORCL TOP-LINE SURGE"
            unitLabel="SEC 10-K / 10-Q"
            bars={[
              { label: "FY26 Full-Year Rev", value: 67.4, displayValue: "$67.4B" },
              { label: "Q2 FY27 OCI Only", value: 10.0, displayValue: "$10.0B (+146%)", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={170}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4412}>
              <SafeKicker label="THE TOP-LINE COUNTER · DEMAND IS UNDENIABLY SURGING" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 196,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "stretch",
                  gap: 36,
                }}
              >
                <HeroMetricCard tag="01 · FY26 REVENUE" sub="Enterprise cloud & DB" accent="light" width={510} startFrame={-14}>
                  $67.4B
                </HeroMetricCard>
                <HeroMetricCard tag="02 · Q2 FY27 OCI" sub="Single quarter infra" accent="red" width={510} startFrame={-14}>
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={-4}>
                    $10.0B
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="03 · OCI GROWTH" sub="Q2 FY27 YoY jump" accent="ink" width={510} startFrame={-14}>
                  +146%
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/server_rack_cutout.png"
                tag="CLOUD INFRASTRUCTURE ENGINE"
                caption="OCI jumped from $4.08B in Q2 FY26 to $10.04B in Q2 FY27 — 45.4% of total quarterly sales."
                left={88}
                bottom={242}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep44/ep44_database_cylinder_cutout.png"
                tag="FULL-YEAR SCALE"
                caption="Total revenue accelerated +17.4% in FY26 to $67.36B and hit $77.81B trailing twelve months."
                right={88}
                bottom={242}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/server_rack_cutout.png"
                items={[
                  { label: "FY26 TOTAL REVENUE", value: "$67.36B (+17.4%)" },
                  { label: "Q2 FY27 OCI INFRA", value: "$10.04B (+146% YoY)", accent: true },
                  { label: "OCI SHARE OF Q2", value: "45.4% OF TOTAL SALES" },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4413}>
            <SafeKicker label="SERVER HALLS FILLING FAST · OCI MORE THAN DOUBLED IN ONE YEAR" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <SplitFlapCounterNBE
                label="QUARTERLY OCI REVENUE"
                fromValue="$4.1B"
                toValue="$10.0B"
                flipFrame={6}
                flipDuration={10}
                tone="red"
                width={540}
                fontSize={92}
              />
              <div
                style={{
                  flex: 1,
                  backgroundColor: NBE_COLORS.ink,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderLeft: `10px solid ${NBE_COLORS.red}`,
                  padding: "28px 34px",
                  color: "#FAFAF7",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  Q2 FY26 ($4.08B) → Q2 FY27 ($10.04B)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
                  THE DEMAND BOOM IS 100% REAL
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32 }}>
                  That makes the financial paradox even sharper: how can a business growing cloud sales +146% bleed $43.2B in cash?
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/gpu_chip_cutout.png"
              tag="THE CENTRAL PARADOX"
              caption="Booming top-line cloud demand collided head-on with upfront capital-heavy hardware economics."
              left={88}
              bottom={242}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/server_rack_cutout.png"
              items={[
                { label: "Q2 FY26 OCI", value: "$4.08B" },
                { label: "Q2 FY27 OCI", value: "$10.04B (+146.1%)", accent: true },
                { label: "TTM REVENUE", value: "$77.81B" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_chapter_bridge (1913..2356) ==================== */}
      <Sequence from={B5.startFrame + S5[0].startFrame} durationInFrames={S5[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4414}>
              <SafeKicker label="THE CORE THESIS · WHY BOOMING DEMAND BLEEDS CASH" tone="ink" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 196,
                  backgroundColor: NBE_COLORS.paper,
                  border: `4px solid ${NBE_COLORS.ink}`,
                  padding: "32px 40px",
                  boxShadow: "12px 12px 0 rgba(17,17,17,0.28)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, marginBottom: 10 }}>
                  NOT A SIDE PRODUCT — A FULL BALANCE-SHEET MORTGAGE
                </div>
                <EditorialHeadlineReveal
                  text="ORACLE MORTGAGED ITS *LEGACY FRANCHISE* TO BECOME A *LEVERAGED HARDWARE LANDLORD*"
                  fontSize={52}
                  color={NBE_COLORS.ink}
                  italicColor={NBE_COLORS.red}
                  startFrame={-12}
                />
              </div>
              <CutoutSpecimenStrip
                src="media/ep44/ep44_database_cylinder_cutout.png"
                tag="01 · LEGACY SOFTWARE CORE"
                caption="High-margin enterprise databases financed Oracle effortlessly for decades."
                left={88}
                bottom={238}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/server_rack_cutout.png"
                tag="02 · LEVERAGED HARDWARE LANDLORD"
                caption="Now Oracle builds power-hungry GPU halls years before customer rent clears."
                right={88}
                bottom={238}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
                items={[
                  { label: "UPFRONT BILL", value: "$94.5B TTM CAPEX", accent: true },
                  { label: "BORROWED BRIDGE", value: "$134.9B DEBT + $263B LEASES" },
                  { label: "NEXT QUESTION", value: "HOW DID IT LOSE ITS CUSHION?" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B5.startFrame + S5[1].startFrame} durationInFrames={S5[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4415}>
            <SafeKicker label="THE CLOUD MORTGAGE · THE BILL ARRIVES YEARS BEFORE THE RENT CLEARS" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 186,
                backgroundColor: NBE_COLORS.ink,
                border: "4px solid #FFFFFF",
                padding: "28px 38px",
                boxShadow: "12px 12px 0 rgba(17,17,17,0.34)",
              }}
            >
              <EditorialHeadlineReveal
                text="THE HARDWARE BILL ARRIVES *YEARS* BEFORE THE *CLOUD RENT* CLEARS"
                fontSize={50}
                color="#FAFAF7"
                italicColor="#FFFFFF"
                startFrame={-12}
              />
            </div>
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 416,
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.paper,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "20px 24px",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  boxShadow: "8px 8px 0 rgba(17,17,17,0.24)",
                }}
              >
                <Img src={staticFile("media/ep44/ep44_database_cylinder_cutout.png")} style={{ width: 92, height: 84, objectFit: "contain", flexShrink: 0 }} />
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>01 · LEGACY CORE</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0 }}>78.8% GM</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>Asset-light database moat</div>
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NBE_COLORS.paper,
                  border: `3px solid ${NBE_COLORS.red}`,
                  padding: "20px 24px",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  boxShadow: "8px 8px 0 rgba(17,17,17,0.24)",
                }}
              >
                <Img src={staticFile("media/nbe/server_rack_cutout.png")} style={{ width: 92, height: 84, objectFit: "contain", flexShrink: 0 }} />
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>02 · GPU LANDLORD</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0 }}>$94.5B TTM</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>Cash CapEx ahead of rent</div>
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NBE_COLORS.paper,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "20px 24px",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  boxShadow: "8px 8px 0 rgba(17,17,17,0.24)",
                }}
              >
                <Img src={staticFile("media/ep44/ep44_bond_certificate_cutout.png")} style={{ width: 92, height: 84, objectFit: "contain", flexShrink: 0 }} />
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>03 · DEBT MORTGAGE</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0 }}>$134.9B</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>On-BS notes + $263B off-BS</div>
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep44/ep44_bond_certificate_cutout.png"
              tag="MORTGAGING AN ICONIC SOFTWARE FRANCHISE"
              caption="Next: rewind to the buybacks and $28.2B Cerner deal that emptied Oracle's equity cushion first."
              left={88}
              bottom={238}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_database_cylinder_cutout.png"
              items={[
                { label: "SURGING DEMAND", value: "$10.0B Q2 OCI (+146%)" },
                { label: "CASH REALITY", value: "-$43.2B TTM FCF", accent: true },
                { label: "UP NEXT", value: "CH02 · LOST CUSHION" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[2].startFrame} durationInFrames={S5[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4416}>
            <SafeKicker label="THE TWO SIDES OF ORACLE'S LEDGER · DEMAND BOOM VS. CASH BLEED" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "3px solid rgba(250,250,247,0.28)",
                  borderTop: "10px solid #FAFAF7",
                  padding: "28px 34px",
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.5 }}>
                    WHAT HEADLINES CELEBRATE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 68, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    $638B BACKLOG
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    Cloud infrastructure grew +146% YoY to $10.0B in Q2 FY27, powering full-year sales to $67.4B.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>
                  SERVER HALLS ARE FILLING FAST
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    WHAT BONDHOLDERS AUDIT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 68, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={-4}>
                      -$43.2B FCF
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    Upfront CapEx hit 143% of sales in 6M FY27, forcing $134.9B in debt and $34.7B in new stock issuance.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  BILL ARRIVES YEARS BEFORE RENT CLEARS
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "FY26 REVENUE", value: "$67.36B" },
                { label: "Q2 FY27 DEBT", value: "$134.85B", accent: true },
                { label: "NEXT CHAPTER", value: "CH02 · ASSET-LIGHT TO DEBT" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[3].startFrame} durationInFrames={S5[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4417}>
            <SafeKicker label="THE ROADMAP · HOW AN ASSET-LIGHT GIANT BUILT A $135B CLOUD MORTGAGE" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 202,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard tag="CH02 · NO CUSHION" sub="$103.9B buybacks + Cerner" accent="light" width={510} startFrame={-14}>
                -$6.2B EQ
              </HeroMetricCard>
              <HeroMetricCard tag="CH03 · CASH CHASM" sub="CapEx 143% of 6M sales" accent="ink" width={510} startFrame={-14}>
                $638B RPO
              </HeroMetricCard>
              <HeroMetricCard tag="CH04–05 · THE COST" sub="8.65% bonds & 6-yr GPUs" accent="light" width={510} startFrame={-14}>
                8.65% YLD
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep44/ep44_database_cylinder_cutout.png"
              tag="NEXT: HOW AN ASSET-LIGHT GIANT LOST ITS CUSHION"
              caption="Before the AI race even began, Oracle spent $103.9B on buybacks and $28.2B in cash on Cerner."
              left={88}
              bottom={242}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "STEP 1 (CH02)", value: "BUYBACKS & CERNER" },
                { label: "STEP 2 (CH03)", value: "$638B BACKLOG CHASM", accent: true },
                { label: "STEP 3 (CH04)", value: "BOND MARKET SHOCK" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
