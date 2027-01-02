import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { BrollFloatingStatChartNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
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
import {
  EditorialBarChart,
  MarkerLineChart,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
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

const CH04 = getEp44Chapter("ch04"); // 2478f (82.6s)
const B1 = getBeat(CH04, "b01_on_bs_debt_stack"); // 0..448 (448f)
const B2 = getBeat(CH04, "b02_off_bs_lease_mountain"); // 448..971 (523f)
const B3 = getBeat(CH04, "b03_yield_blowout"); // 971..1436 (465f)
const B4 = getBeat(CH04, "b04_vendor_credit_liens"); // 1436..1826 (390f)
const B5 = getBeat(CH04, "b05_equity_dilution_flip"); // 1826..2478 (652f)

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

const S1 = sliceWithLead(B1, 171); // [171, 93, 92, 92] = 448f
const S2 = sliceWithLead(B2, 171); // [171, 118, 117, 117] = 523f
const S3 = sliceWithLead(B3, 171); // [171, 98, 98, 98] = 465f
// B4 (390f): S4_0 (0..110 CutoutStage), S4_1 (110..281 broll_06 = 171f), S4_2 (281..390 backstop ledger = 109f)
const S4_A = 110;
const S4_BROLL = 171;
const S4_C = B4.durationFrames - S4_A - S4_BROLL; // 109f
const S5 = sliceSubShots(B5, 135); // [131, 131, 130, 130, 130] = 652f

/**
 * Disjoint single-mount fullbleed daylight B-roll clips for Ep44Ch04 (4 clips x 171f = 684f, 27.60% of 2478f):
 * S1[0](171f, broll_09) + S2[0](171f, broll_14) + S3[0](171f, broll_16) + S4_BROLL(171f, broll_06) = 684f.
 */
export const brollDurationFrames = 684;

export const Ep44Ch04: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: 4, src: "audio/sfx/sfx_whoosh_tight.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 6, src: "audio/sfx/paper_snap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/paper_snap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + S2[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 6, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + S4_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + S5[2].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.19, durationFrames: 18 },
    { frame: B5.startFrame + S5[4].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B5.startFrame - 12, endFrame: B5.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_on_bs_debt_stack (0..448) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep44/broll/broll_09.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="Q2 FY27 BALANCE SHEET · DISCOUNTED ON-BS DEBT & LEASES"
          badgeText="$187.9B ON-BS"
          badgeSub="$134.9B bonds plus $53.0B discounted lease liabilities behave like debt."
          brightness={1.06}
        >
          <div
            style={{
              position: "absolute",
              top: 108,
              right: 84,
              width: 580,
              backgroundColor: "rgba(17,17,17,0.95)",
              border: "3px solid rgba(250,250,247,0.28)",
              borderTop: `8px solid ${NBE_COLORS.red}`,
              padding: "20px 26px",
              boxSizing: "border-box",
              boxShadow: "0 18px 36px rgba(0,0,0,0.44)",
              zIndex: 28,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                DISCOUNTED ON-BALANCE-SHEET STACK
              </span>
              <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: "#FFFFFF", backgroundColor: NBE_COLORS.red, padding: "3px 9px" }}>
                NOV 30, 2026
              </span>
            </div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96 }}>
              $134.85B + $53.00B = $187.85B
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, borderTop: "2px dashed rgba(250,250,247,0.24)", paddingTop: 10 }}>
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, color: "rgba(250,250,247,0.72)" }}>OPERATING LEASES</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 800, color: "#FFFFFF", marginTop: 2 }}>$42.49B ON-BS</div>
              </div>
              <div style={{ borderLeft: "2px dashed rgba(250,250,247,0.22)", paddingLeft: 14 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, color: "rgba(250,250,247,0.72)" }}>FINANCE LEASES</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 800, color: NBE_SURFACES.ink.accentText, marginTop: 2 }}>$10.52B ON-BS</div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4441}>
            <SafeKicker label="THE ON-BALANCE-SHEET STACK · EVERY SIGNED SERVER HALL ADDS RIGID RENT" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="ORACLE CORPORATION · Q2 FY27 FORM 10-Q — DISCOUNTED ON-BS DEBT & LEASES"
              filingMeta="AS OF NOVEMBER 30, 2026 · STRICT SEPARATION FROM UNDISCOUNTED OFF-BS FOOTNOTES"
              excerptLines={[
                {
                  text: "Reported notes payable totaled $134.85 billion ($9.92B current + $124.93B non-current), while discounted operating lease liabilities climbed to $42.49 billion.",
                  highlightPhrase: "operating lease liabilities climbed to $42.49 billion",
                  highlightColor: "red",
                  highlightFrame: -12,
                },
                {
                  text: "Adding $10.52 billion in discounted finance lease liabilities brings combined on-balance-sheet debt and leases to $187.85 billion (undiscounted lease stream: $76.66B).",
                  highlightPhrase: "on-balance-sheet debt and leases to $187.85 billion",
                  highlightColor: "red",
                  highlightFrame: -6,
                },
              ]}
              marginNote="Rent behaves like debt!"
              x={116}
              y={184}
              width={1688}
              rotationDeg={-0.5}
              startFrame={-18}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "NOTES PAYABLE", value: "$134.85B" },
                { label: "OP + FIN LEASES (ON-BS)", value: "$42.49B + $10.52B" },
                { label: "ON-BS COMBINED", value: "$187.85B", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4442}>
            <SafeKicker label="THE THREE ON-BS LAYERS · NOTES PAYABLE + OPERATING LEASES + FINANCE LEASES" tone="red" />
            <MarkerSplitBar
              title="Q2 FY27 *DISCOUNTED ON-BS* OBLIGATIONS: *$187.85 BILLION*"
              subtitle="Oracle Corp Q2 FY27 Form 10-Q (Nov 30, 2026) — strict discounted balance-sheet liabilities"
              segments={[
                { label: "Notes Payable ($134.85B)", value: 134.85, displayValue: "$134.9B", isRed: true },
                { label: "Op. Leases ($42.49B)", value: 42.49, displayValue: "$42.5B" },
                { label: "Fin. Leases ($10.52B)", value: 10.52, displayValue: "$10.5B" },
              ]}
              surface="ink"
              x={88}
              y={174}
              width={1744}
              height={315}
              startFrame={-28}
              seed={4442}
            />
            <CutoutSpecimenStrip
              src="media/ep44/ep44_bond_certificate_cutout.png"
              tag="OPERATING LEASES TRIPLED IN 18 MONTHS"
              caption="Discounted operating lease liabilities jumped from $13.45B (May 25) to $42.49B (Nov 26)."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/server_rack_cutout.png"
              tag="FINANCE LEASES MORE THAN TRIPLED"
              caption="Finance lease liabilities climbed from $2.93B (May 25) to $10.52B (Nov 26) as ROU assets surged."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_datacenter_chiller_cutout.png"
              items={[
                { label: "MAY 25 ON-BS LEASES", value: "$16.38B TOTAL" },
                { label: "NOV 26 ON-BS LEASES", value: "$53.00B (3.2× JUMP)", accent: true },
                { label: "LEASED DATA CENTERS", value: "~181 FACILITIES" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4443}>
            <SafeKicker label="THE HIDDEN LAYER BELOW · HEADLINES STOP AT BONDS, FOOTNOTES DO NOT" tone="red" />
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
              <HeroMetricCard tag="01 · NOTES PAYABLE" sub="Discounted borrowings" accent="light" width={510} startFrame={-14}>
                $134.9B
              </HeroMetricCard>
              <HeroMetricCard tag="02 · ON-BS LEASES" sub="$42.5B op + $10.5B fin" accent="ink" width={510} startFrame={-14}>
                $53.0B
              </HeroMetricCard>
              <HeroMetricCard tag="03 · ON-BS TOTAL" sub="Rigid fixed obligations" accent="red" width={510} startFrame={-14}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={-4}>
                  $187.9B
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep44/ep44_datacenter_chiller_cutout.png"
              tag="AND THAT IS ONLY WHAT SITS ON THE MAIN BALANCE SHEET"
              caption="Flip past the main ledger into the lease footnote, and an even bigger undiscounted bill towers overhead."
              left={88}
              bottom={242}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "ON-BS TOTAL", value: "$187.85B DISCOUNTED" },
                { label: "NEXT FOOTNOTE", value: "$263.0B OFF-BS LEASES", accent: true },
                { label: "PLUS GEAR & POWER", value: "$62.20B PURCHASE OBLIG." },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_off_bs_lease_mountain (448..971) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep44/broll/broll_14.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="LEASE FOOTNOTE · UNDISCOUNTED OFF-BALANCE-SHEET OBLIGATIONS"
            badgeText="$263B OFF-BS"
            badgeSub="Unstarted 15–19 yr data center leases + $62.2B unconditional gear & power."
            brightness={1.06}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4444}>
            <SafeKicker label="THE LEASE FOOTNOTE · UNSTARTED DATA CENTER LEASES JUMPED 6× IN 18 MONTHS" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="ORACLE CORPORATION · Q2 FY27 FORM 10-Q — UNCOMMENCED LEASES & PURCHASE COMMITMENTS"
              filingMeta="SEC EDGAR ACCESSION 0001193125-26-497485 · UNDISCOUNTED OFF-BALANCE-SHEET FOOTNOTES"
              excerptLines={[
                {
                  text: "Undiscounted off-balance-sheet data center leases not yet commenced jumped from $43.4B (May 25) to $260.0B (May 26) and $263.0 billion by Nov 30, 2026 across 15–19 year terms.",
                  highlightPhrase: "$263.0 billion by Nov 30, 2026 across 15–19 year terms",
                  highlightColor: "red",
                  highlightFrame: -12,
                },
                {
                  text: "Unconditional purchase obligations (>=1 yr) for cloud infrastructure gear and data center power surged from $13.31B (May 26) to $62.20 billion in just six months.",
                  highlightPhrase: "surged from $13.31B (May 26) to $62.20 billion",
                  highlightColor: "red",
                  highlightFrame: -6,
                },
              ]}
              marginNote="Off-BS = 3.9× FY26 rev!"
              x={116}
              y={184}
              width={1688}
              rotationDeg={-0.5}
              startFrame={-18}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_datacenter_chiller_cutout.png"
              items={[
                { label: "MAY 25 → NOV 26 OFF-BS", value: "$43.4B → $263.0B", accent: true },
                { label: "COMMENCEMENT WINDOW", value: "Q3 FY27 – FY29 (15–19 YR)" },
                { label: "PURCHASE OBLIGATIONS", value: "$62.20B GEAR & POWER" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4445}>
            <SafeKicker label="THE OBLIGATION MOUNTAIN · ON-BS (DISCOUNTED) VS. OFF-BS (UNDISCOUNTED)" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 170 }}>
              <EditorialBarChart
                title="*OFF-BS DATA CENTER LEASES* ($263B) TOWER ABOVE *REPORTED DEBT*"
                subtitle="Oracle Q2 FY27 Form 10-Q (Nov 30, 2026) — separated by accounting basis (discounted on-BS vs. undiscounted off-BS)"
                rows={[
                  {
                    label: "Off-BS DC Leases (Undisc., 15–19 Yr)",
                    value: 263.0,
                    displayValue: "$263.0B",
                    isRed: true,
                    note: "Unstarted halls commencing Q3 FY27–FY29 — 3.90× FY26 revenue",
                  },
                  {
                    label: "On-BS Notes Payable (Discounted)",
                    value: 134.85,
                    displayValue: "$134.9B",
                    note: "$9.92B current + $124.93B non-current reported borrowings",
                  },
                  {
                    label: "Purchase Obligations (Undisc., >=1 Yr)",
                    value: 62.2,
                    displayValue: "$62.2B",
                    note: "Unconditional cloud infrastructure gear & data center power contracts",
                  },
                  {
                    label: "On-BS Op. & Fin. Leases (Discounted)",
                    value: 53.0,
                    displayValue: "$53.0B",
                    note: "$42.49B operating + $10.52B finance leases already on balance sheet",
                  },
                ]}
                maxValue={295}
                surface="ink"
                framed={false}
                width={1744}
                height={555}
                startFrame={-28}
                rowStaggerFrames={4}
                barDurationFrames={12}
                seed={4445}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "OFF-BS LEASES (UNDISC.)", value: "$263.0B (15–19 YR)", accent: true },
                { label: "ON-BS DEBT + LEASES", value: "$134.9B + $53.0B (DISC.)" },
                { label: "PURCHASE OBLIGATIONS", value: "$62.2B GEAR & POWER" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4446}>
            <SafeKicker label="ACCOUNTING FIREWALL · NEVER BLUR DISCOUNTED ON-BS WITH UNDISCOUNTED OFF-BS" tone="red" />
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
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_COLORS.ink}`,
                  padding: "28px 34px",
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                    BUCKET 01 · DISCOUNTED ON-BALANCE-SHEET
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 12 }}>
                    $187.85B
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.34, marginTop: 16 }}>
                    Present-value balance-sheet liabilities: $134.85B notes payable + $42.49B operating leases + $10.52B finance leases.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>
                  ALREADY RECORDED ON BALANCE SHEET
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "28px 34px",
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    BUCKET 02 · UNDISCOUNTED FOOTNOTES
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={-6}>
                      $263B + $62.2B
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    Future cash stream awaiting commencement: $263.0B unstarted 15–19 yr DC leases plus $62.2B unconditional gear &amp; power bills.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  CREDIT DESKS READ EVERY FOOTNOTE
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/desk_calculator_cutout.png"
              items={[
                { label: "ORCL OFF-BS / FY26 REV", value: "3.90× REVENUE", accent: true },
                { label: "MSFT OFF-BS / FY26 REV", value: "0.99× REVENUE ($329B)" },
                { label: "BOND MARKET RESPONSE", value: "STEEPER YIELDS NEXT" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_yield_blowout (971..1436) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep44/broll/broll_16.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="CREDIT DESKS REPRICE ORACLE · NOVEMBER 2026 YIELD BLOWOUT"
            badgeText="6.85% → 8.65%"
            badgeSub="Long senior note coupons jumped +210–250 bps inside nine months."
            brightness={1.06}
          >
            <BrollFloatingStatChartNBE
              title="ORCL TOP SENIOR COUPON"
              unitLabel="NEW ISSUES"
              bars={[
                { label: "Sep 2025 ($18B)", value: 6.1, displayValue: "6.10%" },
                { label: "Feb 2026 ($25B)", value: 6.85, displayValue: "6.85%" },
                { label: "Nov 2026 ($10B)", value: 8.65, displayValue: "8.65%", isRed: true },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={175}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4447}>
            <SafeKicker label="THE YIELD BLOWOUT · SENIOR NOTE COUPONS SURGED +210–250 BPS IN 9 MONTHS" tone="red" />
            <MarkerLineChart
              title="ORACLE *NEW SENIOR NOTE* COUPONS JUMPED TO *8.65%* BY NOV 2026"
              subtitle="SEC Form 10-K (FY26 $43B issuance) & Q2 FY27 Form 10-Q (Nov 2026 $10B notes) — coupon range (%)"
              series={[
                {
                  name: "Long-End Top Coupon",
                  isRed: true,
                  points: [
                    { label: "Sep 25 ($18B)", value: 6.1, displayValue: "6.10%" },
                    { label: "Feb 26 ($25B)", value: 6.85, displayValue: "6.85%" },
                    { label: "Nov 26 ($10B)", value: 8.65, displayValue: "8.65%" },
                  ],
                },
                {
                  name: "Short-End Floor Coupon",
                  isRed: false,
                  points: [
                    { label: "Sep 25 ($18B)", value: 4.45, displayValue: "4.45%" },
                    { label: "Feb 26 ($25B)", value: 4.55, displayValue: "4.55%" },
                    { label: "Nov 26 ($10B)", value: 7.0, displayValue: "7.00%" },
                  ],
                },
              ]}
              fillGapBetweenFirstTwo
              annotation={{ pointIndex: 2, seriesIndex: 0, text: "+210–250 bps!" }}
              surface="cream"
              x={88}
              y={172}
              width={1744}
              height={555}
              startFrame={-28}
              seed={4447}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "FY26 ISSUANCE", value: "$43.0B (4.45%–6.85%)" },
                { label: "NOV 26 ISSUANCE", value: "$10.0B (7.00%–8.65%)", accent: true },
                { label: "Q2 FY27 INTEREST", value: "$1.53B ($6.12B RUN-RATE)" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4448}>
            <SafeKicker label="THE NOVEMBER 2026 BOND LADDER · EVERY MATURITY PRICED AT 7.00% TO 8.65%" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "repeat(5, 1fr)",
                gap: 20,
              }}
            >
              {[
                { mat: "2029 NOTES", rate: "7.00%", tag: "3-YR FRONT END", isRed: false },
                { mat: "2031 NOTES", rate: "7.45%", tag: "5-YR TRANCHE", isRed: false },
                { mat: "2033 NOTES", rate: "7.85%", tag: "7-YR TRANCHE", isRed: false },
                { mat: "2037 NOTES", rate: "8.00%", tag: "10-YR BENCHMARK", isRed: false },
                { mat: "2046 NOTES", rate: "8.65%", tag: "20-YR TOP YIELD", isRed: true },
              ].map((tranche) => (
                <div
                  key={tranche.mat}
                  style={{
                    backgroundColor: "#181B22",
                    border: `3px solid ${tranche.isRed ? NBE_SURFACES.ink.accentText : "rgba(250,250,247,0.26)"}`,
                    borderTop: `10px solid ${tranche.isRed ? NBE_SURFACES.ink.accentText : "#FAFAF7"}`,
                    padding: "24px 22px",
                    minHeight: 370,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 14,
                        fontWeight: 800,
                        color: tranche.isRed ? NBE_SURFACES.ink.accentText : "rgba(250,250,247,0.72)",
                        letterSpacing: 1.4,
                      }}
                    >
                      {tranche.mat}
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: 78,
                        fontWeight: 900,
                        color: tranche.isRed ? NBE_SURFACES.ink.accentText : "#FFFFFF",
                        lineHeight: 0.96,
                        marginTop: 18,
                      }}
                    >
                      {tranche.rate}
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, color: "rgba(250,250,247,0.82)" }}>
                    {tranche.tag}
                  </div>
                </div>
              ))}
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "NOV 2026 OFFERING", value: "$10.0B SENIOR NOTES" },
                { label: "SPREAD JUMP (9M)", value: "+210–250 BPS", accent: true },
                { label: "ANNUALIZED INTEREST", value: "$6.12B RUN-RATE (Q2)" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4449}>
            <SafeKicker label="THE LENDER VERDICT · UTILITY LEVERAGE RIDING ON A FAST TECH CYCLE" tone="red" />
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
                label="ORCL LONG BOND COUPON"
                fromValue="6.85%"
                toValue="8.65%"
                flipFrame={6}
                flipDuration={10}
                tone="red"
                width={540}
                fontSize={96}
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
                  WHY BOND SPREADS WIDENED SHARPLY
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
                  UTILITY DEBT ON FAST-AGING CHIPS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32 }}>
                  Power utilities earn regulated monopolies over 40-year turbines. Bondholders saw Oracle stacking utility-scale debt on 6-year AI chips.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep44/ep44_bond_certificate_cutout.png"
              tag="AND ORACLE DIDN'T STOP AT PUBLIC BOND MARKETS"
              caption="Next: Oracle signed a $15.7B supplier credit facility backed by first-priority liens on physical server gear."
              left={88}
              bottom={242}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/server_rack_cutout.png"
              items={[
                { label: "FEB 26 → NOV 26 TOP", value: "6.85% → 8.65%", accent: true },
                { label: "Q2 FY27 INTEREST BILL", value: "$1.53B / QUARTER" },
                { label: "NEXT FUNDING TOOL", value: "$15.7B SUPPLIER LIENS" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_vendor_credit_liens (1436..1826) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4450}>
            <SafeKicker label="VENDOR FINANCING BACKSTOP · $15.7B SUPPLIER CREDIT SECURED BY SERVER GEAR" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/server_rack_cutout.png"
              x={720}
              y={216}
              cutoutWidth={440}
              rotationDeg={-1.5}
              startFrame={-12}
              noteColor="#FAFAF7"
              arrowColor={NBE_SURFACES.ink.accentText}
              callouts={[
                {
                  fromX: 548,
                  fromY: 316,
                  toX: 730,
                  toY: 356,
                  label: "$15.7B SUPPLIER CREDIT · 5.5%",
                  noteX: 88,
                  noteY: 208,
                  curveOffset: -20,
                  startFrame: -18,
                },
                {
                  fromX: 1288,
                  fromY: 306,
                  toX: 1146,
                  toY: 354,
                  label: "1ST-PRIORITY GEAR LIENS",
                  noteX: 1280,
                  noteY: 208,
                  curveOffset: 24,
                  startFrame: -14,
                },
                {
                  fromX: 1286,
                  fromY: 508,
                  toX: 1142,
                  toY: 470,
                  label: "$0 DRAWN AS OF NOV 2026",
                  noteX: 1280,
                  noteY: 474,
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
                backgroundColor: "#181B22",
                border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                borderLeft: `8px solid ${NBE_SURFACES.ink.accentText}`,
                padding: "16px 20px",
                display: "flex",
                alignItems: "center",
                gap: 16,
                boxShadow: "0 18px 34px rgba(0,0,0,0.4)",
                zIndex: 14,
              }}
            >
              <Img
                src={staticFile("media/ep44/ep44_bond_certificate_cutout.png")}
                style={{ width: 108, height: 84, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                  DELAYED-DRAW VENDOR FACILITY
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: "#FAFAF7", lineHeight: 1.24, marginTop: 4 }}>
                  5.50% fixed rate, 5-year amortizing — pledged physical racks as first-priority collateral.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "SUPPLIER CREDIT LINE", value: "$15.7B @ 5.50% FIXED", accent: true },
                { label: "COLLATERAL PLEDGED", value: "1ST-PRIORITY GEAR LIENS" },
                { label: "DRAWN BALANCE (11/26)", value: "$0 DRAWN (SIGNAL ONLY)" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_BROLL}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep44/broll/broll_06.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="PRIVATE CREDIT SIGNAL · PLEDGING DATA CENTER RACKS AS COLLATERAL"
            badgeText="1ST-PRIORITY LIENS"
            badgeSub="Even at $0 drawn, pledging physical server racks signals how tight funding grew."
            brightness={1.06}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A + S4_BROLL} durationInFrames={S4_C}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4451}>
            <SafeKicker label="THE FULL BACKSTOP STACK · VENDOR LINES, REVOLVER & SHORT-TERM CAPEX CREDIT" tone="red" />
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
              <HeroMetricCard tag="01 · SUPPLIER CREDIT" sub="5.50% fixed · 1st-lien gear" accent="red" width={510} startFrame={-14}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={-4}>
                  $15.7B
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="02 · CREDIT REVOLVER" sub="3.0× EBITDA/Int · $0 drawn" accent="ink" width={510} startFrame={-14}>
                $10.0B
              </HeroMetricCard>
              <HeroMetricCard tag="03 · ST CAPEX FIN." sub="6M FY27 net short-term" accent="light" width={510} startFrame={-14}>
                $4.01B
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/server_rack_cutout.png"
              tag="WHY COLLATERAL MATTERS"
              caption="Investment-grade software giants rarely pledge physical hardware liens — doing so marks real funding tension."
              left={88}
              bottom={242}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "SUPPLIER CREDIT", value: "$15.7B ($0 DRAWN)", accent: true },
                { label: "COMMERCIAL PAPER PROG.", value: "$10.0B ($1.47B 5/26)" },
                { label: "NEXT U-TURN", value: "$34.7B EQUITY ISSUANCE" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_equity_dilution_flip (1826..2478) ==================== */}
      <Sequence from={B5.startFrame + S5[0].startFrame} durationInFrames={S5[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4452}>
              <SafeKicker label="THE SHARPEST BALANCE-SHEET U-TURN · FROM $103.9B BUYBACKS TO $0" tone="ink" />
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
                  6M FY27 STOCK REPURCHASES CUT TO $0 — EQUITY SALES HIT $34.7B
                </div>
                <EditorialHeadlineReveal
                  text="AFTER YEARS OF BUYBACKS, ORACLE FLIPPED TO ISSUING *$34.7 BILLION* IN NEW *EQUITY*"
                  fontSize={52}
                  color={NBE_COLORS.ink}
                  italicColor={NBE_COLORS.red}
                  startFrame={-12}
                />
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/share_cert_cutout.png"
                tag="SHARE COUNT EXPANDED +9.0% IN 6 MONTHS"
                caption="Diluted shares jumped from 2,880M (May 26) to 3,139M (Nov 26) to rebuild stockholders' equity."
                left={88}
                bottom={238}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/vault_wheel_cutout.png"
                tag="EQUITY REBUILT FROM $42.5B TO $81.2B"
                caption="Selling stock cushioned D/E from 3.05× down to 1.66× — reversing a decade of buyback engineering."
                right={88}
                bottom={238}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/share_cert_cutout.png"
                items={[
                  { label: "6M FY27 BUYBACKS", value: "$0 (HALTED)" },
                  { label: "FY26 + 6M27 EQUITY SOLD", value: "$34.74B", accent: true },
                  { label: "6M SHARE EXPANSION", value: "+9.0% (3,139M SHS)" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B5.startFrame + S5[1].startFrame} durationInFrames={S5[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4453}>
            <SafeKicker label="THE $34.7B EQUITY RAISE · HOW ORACLE REBUILT BOOK EQUITY TO $81.2B" tone="red" />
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
              <HeroMetricCard tag="01 · 6M27 COMMON" sub="141M ATM + 86M @$116" accent="light" width={510} startFrame={-14}>
                $29.8B
              </HeroMetricCard>
              <HeroMetricCard tag="02 · SERIES D PREF" sub="6.50% mandatory conv." accent="ink" width={510} startFrame={-14}>
                $4.95B
              </HeroMetricCard>
              <HeroMetricCard tag="03 · SHARE COUNT" sub="2,880M → 3,139M (6M)" accent="red" width={510} startFrame={-14}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={-4}>
                  +9.0%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/share_cert_cutout.png"
              tag="Q1 + Q2 FY27 COMMON STOCK ISSUANCE ($29.79B)"
              caption="141M ATM shares raised $19.9B in Q1 FY27 + 86M underwritten shares at $116 raised $9.9B in Q2."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep44/ep44_bond_certificate_cutout.png"
              tag="SERIES D MANDATORY CONVERTIBLE ($4.95B)"
              caption="Issued Feb 5, 2026 at 6.50% dividend; converts into common shares on January 15, 2029."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_wheel_cutout.png"
              items={[
                { label: "BOOK EQUITY (MAY 26)", value: "$42.51B" },
                { label: "BOOK EQUITY (NOV 26)", value: "$81.24B (REBUILT)", accent: true },
                { label: "DEBT / EQUITY RATIO", value: "3.05× → 1.66×" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[2].startFrame} durationInFrames={S5[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4454}>
            <SafeKicker label="THE CAPITAL ALLOCATION FLIP · BUYBACK MACHINE VS. EQUITY ISSUANCE U-TURN" tone="ink" />
            {/* Crisp paper backing pill behind ComparisonScaleBoard's center VS label for high contrast on crimson */}
            <div
              style={{
                position: "absolute",
                left: 914,
                top: 443,
                width: 92,
                height: 92,
                backgroundColor: NBE_COLORS.paper,
                border: `3px solid ${NBE_COLORS.ink}`,
                boxShadow: "0 10px 24px rgba(17,17,17,0.28)",
                zIndex: 0,
              }}
            />
            <ComparisonScaleBoard
              leftEyebrow="FY18–FY22 · BUYBACK MACHINE"
              leftValue={103.9}
              leftPrefix="$"
              leftSuffix="B"
              leftDecimals={1}
              leftSub="Retired shares to 2,665M · Equity dropped to -$6.2B"
              unitCount={30}
              unitShape="coin"
              rightEyebrow="FY26 + 6M27 · DILUTION U-TURN"
              rightStat="$34.7B"
              rightSub="$0 Buybacks · +9% Shares"
              rightCutoutSrc="media/nbe/share_cert_cutout.png"
              startFrame={-24}
              slamFrame={6}
              x={88}
              y={184}
              width={1744}
              height={610}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/share_cert_cutout.png"
              items={[
                { label: "FY18–22 BUYBACKS", value: "$103.9B REPURCHASED" },
                { label: "FY26+6M27 EQUITY SOLD", value: "$34.7B ($0 BUYBACKS)", accent: true },
                { label: "SHARE COUNT (NOV 26)", value: "3,139M (+9.0% IN 6M)" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[3].startFrame} durationInFrames={S5[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4455}>
            <SafeKicker label="REBUILDING THE EQUITY PAD · YET CASH SOLVED ONLY HALF THE SQUEEZE" tone="red" />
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
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_COLORS.ink}`,
                  padding: "28px 34px",
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                    HALF 01 · FUNDING REBUILT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 12 }}>
                    $81.2B EQUITY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.34, marginTop: 16 }}>
                    Selling $34.74B of stock lifted book equity from $42.51B to $81.24B and flipped retained earnings back to +$2.24B.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>
                  CASH + MKT SEC: $34.74B (EX-RESTRICTED)
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "28px 34px",
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    HALF 02 · THE PHYSICAL CLOCK
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={-6}>
                      CHIPS AGE FAST
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    Raising fresh capital bought construction time — yet the $152.8B of GPUs and racks inside those halls depreciate over six years.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  STEP INSIDE THE CLOUD MORTGAGE MACHINE
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gpu_chip_cutout.png"
              items={[
                { label: "RETAINED EARNINGS", value: "-$4.31B → +$2.24B" },
                { label: "NET PP&E (NOV 26)", value: "$152.79B (3.5× 18M)", accent: true },
                { label: "NEXT CHAPTER", value: "CH05 · 6-YR MELTING CLOCK" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[4].startFrame} durationInFrames={S5[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4456}>
            <SafeKicker label="UP NEXT · CHAPTER 5: INSIDE THE CLOUD MORTGAGE MACHINE" tone="ink" />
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
                $152.8B PP&amp;E · 6-YEAR GPU DEPRECIATION · 19-YEAR BUILDING LEASES
              </div>
              <EditorialHeadlineReveal
                text="FRESH CASH SOLVED HALF THE SQUEEZE — INSIDE THOSE HALLS, *HARDWARE* AGES *FAST*"
                fontSize={52}
                color="#FAFAF7"
                italicColor={NBE_SURFACES.ink.accentText}
                startFrame={-12}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/gpu_chip_cutout.png"
              tag="NEXT: PUT A SINGLE DATA CENTER HALL ON A STUDIO SCALE"
              caption="Watch 6-year server decay collide with 19-year leases and pull gross margin from 78.8% down to 61.0%."
              left={88}
              bottom={242}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_datacenter_chiller_cutout.png"
              items={[
                { label: "Q2 FY27 DEPRECIATION", value: "$16.8B RUN-RATE", accent: true },
                { label: "GAAP C&S MARGIN", value: "78.8% → 61.0%" },
                { label: "NEXT CHAPTER", value: "CH05 · 3D DIORAMA" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
