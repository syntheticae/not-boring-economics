import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { EditorialHeadlineReveal } from "../../../components/nbe/EditorialTextReveal";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { EditorialBarChart, MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { CapexBacklogBridgeBoard } from "../../../components/nbe/CapexBacklogBridgeBoard";
import {
  type BeatSpec,
  type SubBeatSpec,
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp44Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH03 = getEp44Chapter("ch03"); // 2395f (79.8s)
const B1 = getBeat(CH03, "b01_rpo_explosion"); // 0..529 (529f)
const B2 = getBeat(CH03, "b02_oci_growth_engine"); // 529..986 (457f)
const B3 = getBeat(CH03, "b03_capex_chasm_board"); // 986..1471 (485f)
const B4 = getBeat(CH03, "b04_prepay_refund_twist"); // 1471..1984 (513f)
const B5 = getBeat(CH03, "b05_funding_loop_bridge"); // 1984..2395 (411f)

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

const S1 = sliceWithLead(B1, 165); // [165, 122, 121, 121] = 529f
const S2 = sliceWithLead(B2, 165); // [165, 98, 97, 97] = 457f
const B3_LEAD = 165; // B3: 0..165 broll_08, 165..485 (320f) CapexBacklogBridgeBoard hero hold
const S4 = sliceWithLead(B4, 165); // [165, 116, 116, 116] = 513f
const S5 = sliceSubShots(B5, 135); // [103, 103, 103, 102] = 411f

/**
 * Disjoint single-mount fullbleed daylight B-roll clips for Ep44Ch03 (4 clips x 165f = 660f, 27.56% of 2395f):
 * S1[0](165f, broll_13) + S2[0](165f, broll_04) + B3_LEAD(165f, broll_08) + S4[0](165f, broll_05) = 660f.
 */
export const brollDurationFrames = 660;

export const Ep44Ch03: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: 4, src: "audio/sfx/sfx_whoosh_tight.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 6, src: "audio/sfx/paper_snap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + B3_LEAD + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + B3_LEAD + 140, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B4.startFrame + S4[3].startFrame + 6, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + S5[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + S5[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B5.startFrame - 12, endFrame: B5.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_rpo_explosion (0..529) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep44/broll/broll_13.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="REMAINING PERFORMANCE OBLIGATIONS (RPO) · SEC FOOTNOTE"
          badgeText="$138B → $638B"
          badgeSub="Signed future cloud billings leaped 4.6× between FY25 and FY26."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep44/ep44_bond_certificate_cutout.png"
            label="RPO ORDER BOOK: $638B"
            sublabel="Only 15% converts in 12m!"
            position="top-right"
            stickerSize={202}
            startFrame={-6}
            durationFrames={170}
            seed={4431}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4432}>
            <SafeKicker label="THE RPO EXPLOSION · ORACLE CONTRACTED BACKLOG JUMPED 4.6× IN ONE YEAR" tone="red" />
            <MarkerChart
              title="ORACLE *RPO BACKLOG* SURGED FROM *$138B* TO *$638B*"
              subtitle="SEC Form 10-K (FY25, FY26) & Q2 FY27 Form 10-Q (Nov 30, 2026) — Remaining Performance Obligations ($B)"
              data={[
                { label: "May 25 (FY25)", value: 138, displayValue: "$138B" },
                { label: "Nov 25 (Q2 FY26)", value: 523, displayValue: "$523B" },
                { label: "May 26 (FY26)", value: 638, displayValue: "$638B", isRed: true },
                { label: "Nov 26 (Q2 FY27)", value: 638, displayValue: "$638B", isRed: true },
              ]}
              maxValue={740}
              surface="cream"
              x={88}
              y={170}
              width={1744}
              height={560}
              startFrame={-28}
              seed={4432}
              animateHeader={false}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "MAY 25 → MAY 26", value: "$138B → $638B (4.6×)", accent: true },
                { label: "NOV 26 RPO", value: "$638B (TRIMMED FLAT)" },
                { label: "0–12M CONVERSION", value: "ONLY 15% (~$95.7B)" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4433}>
            <SafeKicker label="THE TIMING SCHEDULE · WHEN DOES $638B ACTUALLY BECOME REVENUE?" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 24,
              }}
            >
              {[
                { window: "0 – 12 MONTHS", pct: "15%", usd: "~$95.7B", note: "Immediate year cash conversion", isRed: true },
                { window: "13 – 36 MONTHS", pct: "39%", usd: "~$248.8B", note: "Years 2–3 cluster ramp", isRed: false },
                { window: "37 – 60 MONTHS", pct: "33%", usd: "~$210.5B", note: "Years 4–5 multi-yr renewals", isRed: false },
                { window: "> 60 MONTHS", pct: "13%", usd: "~$82.9B", note: "Long-tail contracted billings", isRed: false },
              ].map((bucket) => (
                <div
                  key={bucket.window}
                  style={{
                    backgroundColor: "#181B22",
                    border: `3px solid ${bucket.isRed ? NBE_SURFACES.ink.accentText : "rgba(250,250,247,0.26)"}`,
                    borderTop: `10px solid ${bucket.isRed ? NBE_SURFACES.ink.accentText : "#FAFAF7"}`,
                    padding: "24px 26px",
                    minHeight: 390,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 15,
                        fontWeight: 800,
                        color: bucket.isRed ? NBE_SURFACES.ink.accentText : "rgba(250,250,247,0.72)",
                        letterSpacing: 1.4,
                      }}
                    >
                      {bucket.window}
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: 88,
                        fontWeight: 900,
                        color: bucket.isRed ? NBE_SURFACES.ink.accentText : "#FFFFFF",
                        lineHeight: 0.94,
                        marginTop: 14,
                      }}
                    >
                      {bucket.pct}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 28, fontWeight: 800, color: "#FFFFFF", marginTop: 10 }}>
                      {bucket.usd}
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: "rgba(250,250,247,0.84)", lineHeight: 1.3 }}>
                    {bucket.note}
                  </div>
                </div>
              ))}
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/desk_calculator_cutout.png"
              items={[
                { label: "TOTAL SIGNED RPO", value: "$638B (NOV 30, 2026)" },
                { label: "RECOGNIZED BEYOND YR 1", value: "85% (~$542.3B)", accent: true },
                { label: "DEFERRED REV INSIDE RPO", value: "$14.32B ONLY" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4434}>
            <SafeKicker label="THE RPO FOOTNOTE · WHAT SITS BEHIND THE $638 BILLION HEADLINE" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="ORACLE CORPORATION · Q2 FY27 FORM 10-Q — REMAINING PERFORMANCE OBLIGATIONS"
              filingMeta="PERIOD ENDED NOVEMBER 30, 2026 · ITEM 1A CONCENTRATION & DURATION RISK DISCLOSURES"
              excerptLines={[
                {
                  text: "Remaining performance obligations stood at $638 billion as of November 30, 2026 — flat vs. May 2026 after trimming canceled and discontinued deals under a November 2026 U.S. rule.",
                  highlightPhrase: "stood at $638 billion as of November 30, 2026",
                  highlightColor: "red",
                  highlightFrame: -12,
                },
                {
                  text: "Only 15% (~$95.7B) converts within 12 months, while Item 1A explicitly flags OCI customer concentration, counterparty credit risk, and 15–19 year lease mismatches.",
                  highlightPhrase: "Only 15% (~$95.7B) converts within 12 months",
                  highlightColor: "red",
                  highlightFrame: -6,
                },
              ]}
              marginNote="85% waits years!"
              x={116}
              y={184}
              width={1688}
              rotationDeg={-0.5}
              startFrame={-18}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "MAY 26 → NOV 26 RPO", value: "$638B → $638B (FLAT)" },
                { label: "12-MONTH SHARE", value: "15% (~$95.7B)", accent: true },
                { label: "ITEM 1A RISK FLAGS", value: "CONCENTRATION + DURATION" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_oci_growth_engine (529..986) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep44/broll/broll_04.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="Q2 FY27 REVENUE MIX · RAW CLOUD SERVERS TAKE THE CROWN"
            badgeText="+146% OCI YoY"
            badgeSub="Cloud infrastructure climbed to 45% of sales — passing legacy software support."
            brightness={1.06}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4435}>
            <SafeKicker label="THE INCOME STATEMENT SWAP · Q2 FY27 REVENUE MIX ($22.09B TOTAL)" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <EditorialBarChart
                title="*OCI CLOUD INFRA* PASSED *LEGACY SOFTWARE SUPPORT* IN Q2 FY27"
                subtitle="Oracle Q2 FY27 Form 10-Q (3 months ended Nov 30, 2026) — top three revenue lines ($B)"
                rows={[
                  {
                    label: "OCI Cloud Infrastructure",
                    value: 10.04,
                    displayValue: "$10.0B",
                    isRed: true,
                    note: "+146.1% YoY ($4.08B → $10.04B) — now 45.4% of total company revenue",
                  },
                  {
                    label: "Software Support (Legacy)",
                    value: 4.84,
                    displayValue: "$4.8B",
                    note: "-1.9% YoY — the high-margin database core overtaken by raw server racks",
                  },
                  {
                    label: "Cloud Applications (SaaS)",
                    value: 4.29,
                    displayValue: "$4.3B",
                    note: "Enterprise Fusion & NetSuite cloud application subscriptions",
                  },
                ]}
                maxValue={11.8}
                surface="ink"
                framed={false}
                width={1744}
                height={545}
                startFrame={-28}
                rowStaggerFrames={4}
                barDurationFrames={12}
                seed={4435}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/server_rack_cutout.png"
              items={[
                { label: "Q2 FY27 OCI INFRA", value: "$10.04B (+146.1% YoY)", accent: true },
                { label: "Q2 FY27 SW SUPPORT", value: "$4.84B (-1.9% YoY)" },
                { label: "Q2 FY27 TOTAL REV", value: "$22.09B (45.4% OCI)" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4436}>
            <SafeKicker label="THE MIX SHIFT · OCI CLIMBED FROM 13% TO 45% OF ORACLE IN TWO YEARS" tone="red" />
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
              <HeroMetricCard tag="FY24 · OCI SHARE" sub="$6.84B of $52.96B" accent="light" width={510} startFrame={-14}>
                12.9%
              </HeroMetricCard>
              <HeroMetricCard tag="FY26 · OCI SHARE" sub="$18.10B of $67.36B" accent="ink" width={510} startFrame={-14}>
                26.9%
              </HeroMetricCard>
              <HeroMetricCard tag="Q2 FY27 · OCI SHARE" sub="$10.04B of $22.09B" accent="red" width={510} startFrame={-14}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={-4}>
                  45.4%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/server_rack_cutout.png"
              tag="NEW PRIMARY ENGINE · RAW GPU CLUSTERS"
              caption="OCI surged +76.9% in FY26 and accelerated to +146.1% YoY in Q2 FY27 as fresh halls went live."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep44/ep44_database_cylinder_cutout.png"
              tag="LEGACY ENGINE OVERTAKEN"
              caption="Software support stayed flat around $19.6B–$19.8B/yr while hardware-heavy OCI doubled."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gpu_chip_cutout.png"
              items={[
                { label: "FY24 OCI SHARE", value: "12.9%" },
                { label: "6M FY27 OCI SHARE", value: "42.1% ($17.43B)" },
                { label: "Q2 FY27 OCI SHARE", value: "45.4% ($10.04B)", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4437}>
            <SafeKicker label="THE ENGINE SWAP · FROM 79% SOFTWARE SUPPORT TO CAPITAL-HEAVY SERVERS" tone="red" />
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
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.5 }}>
                    LEGACY CORE · SOFTWARE SUPPORT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    $4.84B (-1.9%)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    For generations, recurring database maintenance checks funded Oracle with almost zero physical steel or power plant overhead.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(250,250,247,0.24)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>Q2 FY27 SHARE: 21.9%</span>
                  <Img src={staticFile("media/ep44/ep44_database_cylinder_cutout.png")} style={{ width: 82, height: 64, objectFit: "contain" }} />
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
                    NEW LEADER · OCI CLOUD INFRASTRUCTURE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={-6}>
                      $10.04B (+146%)
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    OCI is now more than double legacy software support — yet every dollar of GPU rental revenue requires billions in cash upfront.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>Q2 FY27 SHARE: 45.4%</span>
                  <Img src={staticFile("media/nbe/server_rack_cutout.png")} style={{ width: 82, height: 64, objectFit: "contain" }} />
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/server_rack_cutout.png"
              items={[
                { label: "OCI VS SW SUPPORT", value: "2.07× LARGER IN Q2", accent: true },
                { label: "GAAP C&S GM DROP", value: "78.8% → 61.0% (-17.8 PTS)" },
                { label: "UP NEXT", value: "THE $59.3B CASH CHASM" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_capex_chasm_board (986..1471) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3_LEAD}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep44/broll/broll_08.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="THE PHYSICAL BILL · BACKLOG IS AN IOU, SERVERS COST CASH UPFRONT"
            badgeText="$59.3B IN 6M"
            badgeSub="First-half FY27 CapEx hit 143.2% of total sales — outflows crushed revenue."
            brightness={1.06}
          >
            <BrollFloatingStatChartNBE
              title="ORCL CASH CAPEX SURGE"
              unitLabel="SEC 10-K / 10-Q"
              bars={[
                { label: "FY24 Full Year", value: 6.87, displayValue: "$6.9B (13%)" },
                { label: "FY26 Full Year", value: 55.66, displayValue: "$55.7B (83%)" },
                { label: "6M FY27 Half-Year", value: 59.32, displayValue: "$59.3B (143%)", isRed: true },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={170}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + B3_LEAD} durationInFrames={B3.durationFrames - B3_LEAD}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4438}>
            <SafeKicker label="THE CAPEX-TO-BACKLOG CHASM · CASH OUT TODAY VS. CONTRACT IOUs LATER" tone="red" />
            <ContrastPenTag
              text="143.2% of Sales!"
              right={88}
              top={112}
              fontSize={28}
              rotateDeg={-1.2}
              startFrame={-6}
              tone="red"
            />
            <div style={{ position: "absolute", left: 88, top: 192 }}>
              <CapexBacklogBridgeBoard
                sourceTag="SEC FORM 10-K & Q2 FY27 10-Q · ORACLE CORP (ORCL)"
                modelBadge="CAPEX-TO-BACKLOG BRIDGE"
                headline="CASH OUT *TODAY* VS. IOUs *LATER*"
                periods={[
                  { period: "FY24", ocfB: 18.7, capexB: 6.9, fcfLabel: "+$11.8B", isNegative: false },
                  { period: "FY26", ocfB: 32.0, capexB: 55.7, fcfLabel: "-$23.7B", isNegative: true },
                  { period: "6M27", ocfB: 29.5, capexB: 59.3, fcfLabel: "-$29.8B", isNegative: true },
                ]}
                bridgeLeftTop="CASH OUT (6M FY27)"
                bridgeLeftVal="$59.3B"
                bridgeLeftSub="143% rev · 6-yr life"
                bridgeCenterLabel="DURATION MISMATCH"
                bridgeCenterSub="15–19 YR LEASES vs 1–5 YR DEALS"
                bridgeRightTop="BACKLOG PROMISE"
                bridgeRightVal="$638B"
                bridgeRightSub="15% in 12m · RPO"
                ledgerTitle="BALANCE SHEET & MARGIN STRESS"
                ledgerRows={[
                  { label: "ON-BS DEBT + LEASES", value: "$187.9B", sub: "$134.9B notes + $53.0B leases", isRed: true },
                  { label: "OFF-BS DC LEASES", value: "$263.0B", sub: "15–19 yr unstarted terms", isRed: true },
                  { label: "C&S GROSS MARGIN", value: "78.8% → 61.0%", sub: "-17.8 pts (FY24 to Q2 FY27)", isRed: false },
                ]}
                kpis={[
                  { label: "TTM FREE CASH FLOW", value: "-$43.2B", sub: "12m ended Nov 30, 2026", isRed: true },
                  { label: "6M CAPEX / REV", value: "143.2%", sub: "$59.3B vs $41.4B rev", isRed: true },
                  { label: "SIGNED RPO BACKLOG", value: "$638B", sub: "Only 15% in next 12m", isRed: false },
                ]}
                stampLabel="CASH CHASM"
                footerLeft="ORCL FY24–FY26 10-K & Q2 FY27 10-Q (period ended Nov 30, 2026)"
                footerRight="Cash CapEx excl. $7.9B finance lease ROU additions"
                startFrame={-24}
                stampFrame={6}
                width={1744}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/server_rack_cutout.png"
              items={[
                { label: "FY26 CASH CAPEX", value: "$55.66B (82.6% REV)" },
                { label: "6M FY27 CASH CAPEX", value: "$59.32B (143.2% REV)", accent: true },
                { label: "6M FY27 FREE CASH FLOW", value: "-$29.81B DEFICIT" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_prepay_refund_twist (1471..1984) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep44/broll/broll_05.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="OPERATING CASH AUDIT · PREPAYMENTS & THE NOVEMBER U.S. RULE"
          badgeText="$13.3B REFUNDABLE"
          badgeSub="Upfront prepayments masked core OCF — then a rule flipped $13.3B refundable."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4439}>
              <SafeKicker label="THE OPERATING CASH RECEIPT · STRIPPING OUT $11.9B IN CLOUD PREPAYMENTS" tone="red" />
              <ThermalReceipt
                header="6M FY27 CASH FLOW AUDIT"
                subHeader="ORACLE CORP · Q2 FY27 10-Q (NOV 30, 2026)"
                items={[
                  { label: "Reported Operating Cash (OCF)", price: "$29.51B", sublabel: "6 months ended Nov 30, 2026" },
                  { label: "Cloud Prepayments (Sig. Fin.)", price: "$11.87B", sublabel: "Upfront customer cash ($4.59B FY26)" },
                  { label: "Ex-Prepayment Core OCF", price: "$17.64B", sublabel: "True recurring collections (TTM $34.8B)" },
                  { label: "Nov 2026 Rule Refund Liab.", price: "$13.30B", sublabel: "$6.5B current + $6.8B non-current" },
                ]}
                footer="CORE CASH VS $59.3B CAPEX = SEVERE SQUEEZE"
                highlightIndex={2}
                highlightStartFrame={-8}
                circleIndex={3}
                circleStartFrame={-4}
                printStartFrame={-24}
                x={98}
                y={176}
                width={660}
                rotationDeg={-1.1}
                showBarcode={false}
              />
              <div
                style={{
                  position: "absolute",
                  left: 816,
                  right: 88,
                  top: 184,
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: "3px solid rgba(250,250,247,0.26)",
                    borderLeft: `10px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "26px 32px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    MASKED LIQUIDITY TIGHTNESS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98, marginTop: 8 }}>
                    40% OF 6M OCF WAS CUSTOMER PREPAYMENTS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 12 }}>
                    Net upfront cloud prepayments added $11.87B to 6M FY27 operating cash flow ($29.51B). Strip them out and core collections stood at just $17.64B against $59.32B in cash CapEx.
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "22px 32px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 24,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                      NOVEMBER 2026 U.S. RULE SHOCK
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.0, marginTop: 6 }}>
                      $13.3B TURNED REFUNDABLE OVERNIGHT
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: "rgba(250,250,247,0.82)", marginTop: 6 }}>
                      $6.5B CURRENT + $6.8B NON-CURRENT LIABILITIES
                    </div>
                  </div>
                  <Img src={staticFile("media/nbe/thermal_receipt_cutout.png")} style={{ width: 92, height: 84, objectFit: "contain", flexShrink: 0 }} />
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "6M REPORTED OCF", value: "$29.51B" },
                  { label: "EX-PREPAY CORE OCF", value: "$17.64B (-$11.87B)" },
                  { label: "REFUNDABLE LIAB.", value: "$13.3B (NOV RULE)", accent: true },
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
          <MotionHold seed={4440}>
            <SafeKicker label="SEC FOOTNOTE AUDIT · PREPAYMENTS WITH SIGNIFICANT FINANCING COMPONENT" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="ORACLE CORPORATION · Q2 FY27 FORM 10-Q — OPERATING CASH FLOW & REFUND LIABILITIES"
              filingMeta="SEC EDGAR ACCESSION 0001193125-26-497485 · 6 MONTHS ENDED NOVEMBER 30, 2026"
              excerptLines={[
                {
                  text: "Operating cash flow ($29.51B in 6M FY27) included $11.87 billion in net cloud prepayments carrying a significant financing component ($4.59B in FY26; $0 in FY24–25).",
                  highlightPhrase: "$11.87 billion in net cloud prepayments",
                  highlightColor: "red",
                  highlightFrame: -12,
                },
                {
                  text: "Under a November 2026 U.S. regulatory rule, $13.3 billion ($6.5B current + $6.8B non-current) of accumulated prepayments reclassified into refundable liabilities.",
                  highlightPhrase: "$13.3 billion ($6.5B current + $6.8B non-current)",
                  highlightColor: "red",
                  highlightFrame: -6,
                },
              ]}
              marginNote="Refundable overnight!"
              x={116}
              y={184}
              width={1688}
              rotationDeg={-0.5}
              startFrame={-18}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/desk_calculator_cutout.png"
              items={[
                { label: "6M CLOUD PREPAYMENTS", value: "$11.87B" },
                { label: "TTM EX-PREPAY OCF", value: "$34.82B (VS $94.5B CAPEX)" },
                { label: "NOV RULE REFUNDABLE", value: "$13.3B", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4441}>
            <SafeKicker label="THE CORE CASH REALITY · HEADLINE OCF VS. EX-PREPAYMENT COLLECTIONS" tone="red" />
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
                label="6M FY27 OPERATING CASH"
                fromValue="$29.5B"
                toValue="$17.6B"
                flipFrame={6}
                flipDuration={10}
                tone="red"
                width={560}
                fontSize={92}
              />
              <div
                style={{
                  flex: 1,
                  backgroundColor: "#181B22",
                  border: "3px solid rgba(250,250,247,0.28)",
                  borderLeft: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  color: "#FAFAF7",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  EX-PREPAYMENT REALITY CHECK
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
                  $17.6B CORE CASH VS. $59.3B CAPEX
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32 }}>
                  Add $6.78B in unpaid CapEx sitting in payables plus $2.96B in finance lease additions, and internal profits cannot bridge the check.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="OUTSIDE FINANCIERS HAD TO STEP IN"
              caption="When hardware spending swallows 143% of sales, bond desks and stock buyers become the lifeline."
              left={88}
              bottom={242}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "6M EX-PREPAY OCF", value: "$17.64B" },
                { label: "6M CASH CAPEX", value: "$59.32B", accent: true },
                { label: "UNPAID CAPEX (11/26)", value: "$6.78B IN PAYABLES" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_funding_loop_bridge (1984..2395) ==================== */}
      <Sequence from={B5.startFrame + S5[0].startFrame} durationInFrames={S5[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4442}>
              <SafeKicker label="THE CASH CHASM · INTERNAL PROFITS CANNOT COVER THE HARDWARE CHECK" tone="ink" />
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
                  6M FY27 CAPEX $59.3B VS. TOTAL REVENUE $41.4B
                </div>
                <EditorialHeadlineReveal
                  text="WHEN CAPEX SWALLOWS *143% OF REVENUE*, OUTSIDE *FINANCIERS* SET THE PRICE"
                  fontSize={52}
                  color={NBE_COLORS.ink}
                  italicColor={NBE_COLORS.red}
                  startFrame={-12}
                />
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/server_rack_cutout.png"
                tag="UPFRONT HARDWARE OUTFLOWS"
                caption="Servers, cooling, and power contracts demand billions before customers finish multi-year deals."
                left={88}
                bottom={238}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep44/ep44_bond_certificate_cutout.png"
                tag="BOND DESKS DEMAND HIGHER YIELDS"
                caption="External borrowing became mandatory — and lenders soon priced the risk much more steeply."
                right={88}
                bottom={238}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
                items={[
                  { label: "6M CAPEX / SALES", value: "143.2%", accent: true },
                  { label: "INTERNAL COVERAGE", value: "IMPOSSIBLE (FCF -$29.8B)" },
                  { label: "EXTERNAL LIFELINE", value: "DEBT + NEW EQUITY" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B5.startFrame + S5[1].startFrame} durationInFrames={S5[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4443}>
            <SafeKicker label="THE FUNDING LOOP · HOW THE CASH CHASM FORCES EXTERNAL DEBT & EQUITY" tone="ink" />
            <MarkerFlowDiagram
              title="THE CASH CHASM LOOP: 143% CAPEX → DEFICIT → OUTSIDE CAPITAL"
              subtitle="When hardware outlays exceed every dollar of incoming sales, bondholders and stock markets hold the keys"
              layout="horizontal"
              surface="crimson"
              x={88}
              y={170}
              width={1744}
              height={540}
              startFrame={-28}
              seed={4443}
              nodes={[
                { id: "capex", label: "01 · CAPEX 143% REV", sub: "$59.3B in 6M FY27" },
                { id: "deficit", label: "02 · CASH DEFICIT", sub: "-$29.8B 6M FCF", isRed: true },
                { id: "external", label: "03 · DEBT & STOCK", sub: "Outside Financiers", isRed: true },
              ]}
              edges={[
                { from: "capex", to: "deficit", label: "Crushes Revenue", isRed: true },
                { from: "deficit", to: "external", label: "Forces Funding", isRed: true },
                { from: "external", to: "capex", label: "Higher Bond Yields" },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "NODE 01", value: "CAPEX 143% OF REV" },
                { label: "NODE 02", value: "CORE CASH DEFICIT", accent: true },
                { label: "NODE 03", value: "EXTERNAL DEBT & STOCK" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[2].startFrame} durationInFrames={S5[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4444}>
            <SafeKicker label="THE BILL COMES DUE · CREDIT INVESTORS STUDIED THE FOOTNOTES" tone="red" />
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
              <HeroMetricCard tag="01 · 6M FY27 CAPEX" sub="143.2% of revenue" accent="light" width={510} startFrame={-14}>
                $59.3B
              </HeroMetricCard>
              <HeroMetricCard tag="02 · 6M FY27 SALES" sub="Total top-line revenue" accent="ink" width={510} startFrame={-14}>
                $41.4B
              </HeroMetricCard>
              <HeroMetricCard tag="03 · BOND MARKET" sub="Nov 2026 top coupon" accent="red" width={510} startFrame={-14}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={-4}>
                  8.65%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep44/ep44_bond_certificate_cutout.png"
              tag="BONDHOLDERS STARTED CHARGING A MUCH STEEPER PRICE"
              caption="Next: open Oracle's lease footnotes and watch long-term senior note yields jump +210–250 bps."
              left={88}
              bottom={242}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "FEB 26 TOP COUPON", value: "6.85%" },
                { label: "NOV 26 TOP COUPON", value: "8.65% (+210–250 BPS)", accent: true },
                { label: "NEXT CHAPTER", value: "CH04 · BOND SHOCK" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[3].startFrame} durationInFrames={S5[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4445}>
            <SafeKicker label="UP NEXT · CHAPTER 4: WHEN THE BOND MARKET PRICED THE RISK" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                backgroundColor: NBE_COLORS.ink,
                border: "4px solid #FFFFFF",
                padding: "36px 44px",
                boxShadow: "12px 12px 0 rgba(17,17,17,0.34)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.8, marginBottom: 12 }}>
                ON-BS LEASES · $263B OFF-BS COMMITMENTS · 8.65% BONDS · $34.7B STOCK SALES
              </div>
              <EditorialHeadlineReveal
                text="OUTSIDE FINANCIERS WIRED THE CASH — AND *REPRICED* ORACLE'S ENTIRE *BALANCE SHEET*"
                fontSize={52}
                color="#FAFAF7"
                italicColor={NBE_SURFACES.ink.accentText}
                startFrame={-12}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep44/ep44_bond_certificate_cutout.png"
              tag="NEXT: INSIDE THE $263B OFF-BALANCE-SHEET LEASE FOOTNOTE"
              caption="Why public bond yields jumped from 6.85% to 8.65% and Oracle pledged physical racks as collateral."
              left={88}
              bottom={242}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/server_rack_cutout.png"
              items={[
                { label: "ON-BS DEBT + LEASES", value: "$187.85B" },
                { label: "OFF-BS DC LEASES", value: "$263.0B (15–19 YR)", accent: true },
                { label: "NEXT CHAPTER", value: "CH04 · BOND MARKET" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
