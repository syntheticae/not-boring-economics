import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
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
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerDonutChart,
  MarkerSplitBar,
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
  getEp44Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH06 = getEp44Chapter("ch06");
const B1 = getBeat(CH06, "b01_microsoft_fortress"); // 0..635 (635f)
const B2 = getBeat(CH06, "b02_salesforce_contrast"); // 635..1085 (450f)
const B3 = getBeat(CH06, "b03_amazon_fair_nuance"); // 1085..1584 (499f)
const B4 = getBeat(CH06, "b04_oracle_bull_case"); // 1584..1999 (415f)
const B5 = getBeat(CH06, "b05_balance_sheet_verdict"); // 1999..2265 (266f)

const B1_BROLL_DUR = 156;
const S1 = sliceSubShots({ ...B1, durationFrames: B1.durationFrames - B1_BROLL_DUR }, 135); // [120, 120, 120, 119]

const B2_BROLL_DUR = 156;
const S2 = sliceSubShots({ ...B2, durationFrames: B2.durationFrames - B2_BROLL_DUR }, 135); // [98, 98, 98]

const B3_BROLL_DUR = 156;
const S3 = sliceSubShots({ ...B3, durationFrames: B3.durationFrames - B3_BROLL_DUR }, 135); // [115, 114, 114]

const B4_BROLL_DUR = 156;
const S4 = sliceSubShots({ ...B4, durationFrames: B4.durationFrames - B4_BROLL_DUR }, 135); // [130, 129]

const S5 = sliceSubShots(B5, 135); // [133, 133]

/**
 * 4 unique disjoint Ch06 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch05 or Ch07:
 * B1_S0(156, broll_10) + B2_S0(156, broll_12) + B3_S0(156, broll_06) + B4_S0(156, broll_07)
 * = 624f (27.5% of 2265f).
 */
export const brollDurationFrames = 624;

export const Ep44Ch06: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + B1_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + B1_BROLL_DUR + S1[2].startFrame + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + B2_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + B2_BROLL_DUR + S2[1].startFrame + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + B3_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + B3_BROLL_DUR + S3[1].startFrame + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + B4_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + 14, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + S5[1].startFrame + 14, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        bgmUnderVoVol={0.28}
        bgmIntroVol={0.36}
        bgmOutroVol={0.32}
        totalFrames={CH06.durationFrames}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_microsoft_fortress (0..635, 635f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={B1_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep44/broll/broll_10.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · HOW BIG TECH RIVALS PLAY WITHOUT A MORTGAGE"
          badgeText="CASH FORTRESS"
          badgeSub="Microsoft poured $116B into FY26 CapEx yet still banked +$67.0B in free cash flow — issuing $0 in new debt."
          playbackRate={0.88}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/marble_bank_cutout.png"
            label="MSFT FY26 · $0 NEW DEBT"
            sublabel="+$67.0B positive FCF!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={82}
            seed={4461}
          />
          <BrollFloatingStatChartNBE
            title="MSFT FY26 CASH ENGINE"
            unitLabel="FY26 10-K (6/26)"
            bars={[
              { label: "Operating Cash Flow", value: 182.94, displayValue: "$182.9B" },
              { label: "Cash CapEx (34.9% Rev)", value: 115.95, displayValue: "$116.0B" },
              { label: "Free Cash Flow Left", value: 66.99, displayValue: "+$67.0B", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={76}
            durationFrames={82}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_BROLL_DUR + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4462}>
              <SafeKicker label="THE DIRECT BENCHMARK · MICROSOFT FY26 FORM 10-K (6/30/26)" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 184,
                  display: "flex",
                  alignItems: "stretch",
                  gap: 36,
                }}
              >
                <HeroMetricCard
                  tag="MICROSOFT FY26 FCF"
                  sub="After $116.0B cash CapEx"
                  accent="light"
                  startFrame={-12}
                  width={500}
                >
                  <RedPenWrap mode="circle" startFrame={-6} padX={18} padY={10}>
                    +$67.0B
                  </RedPenWrap>
                </HeroMetricCard>

                <div
                  style={{
                    flex: 1,
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3.5px solid ${NBE_COLORS.ink}`,
                    borderTop: `10px solid ${NBE_COLORS.red}`,
                    padding: "28px 36px",
                    boxShadow: "10px 10px 0 rgba(17,17,17,0.12)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                    INTERNAL SELF-FUNDING FORTRESS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 38, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.15, marginTop: 8 }}>
                    Microsoft funded $116.0B of cash CapEx strictly from $182.9B in operating cash flow — issuing $0 in new debt and still returning $48.7B.
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 14, marginTop: 14 }}>
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>DEBT / EQUITY</div>
                      <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: NBE_COLORS.ink }}>0.09x</div>
                    </div>
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>FY26 NEW DEBT</div>
                      <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: NBE_COLORS.red }}>$0 ISSUED</div>
                    </div>
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>CASH + MKT</div>
                      <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: NBE_COLORS.ink }}>$76.8B</div>
                    </div>
                  </div>
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/nbe/marble_bank_cutout.png"
                tag="MSFT FY26: $331.8B REVENUE · $182.9B OCF · $40.3B TOTAL DEBT"
                caption="Even with $329.1B in off-BS leases, Microsoft's lease load sits at just 0.99× annual revenue — versus Oracle's 3.90× FY26 revenue."
                left={88}
                bottom={246}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "MSFT FY26 FCF", value: "+$67.0B POSITIVE" },
                  { label: "DEBT / EQUITY", value: "0.09x (FORTRESS)", accent: true },
                  { label: "NEW DEBT ISSUED", value: "$0 IN FY26", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + B1_BROLL_DUR + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4463}>
            <SafeKicker label="THE THREE PILLARS OF SELF-FUNDED SCALE · MSFT FY26 10-K" tone="red" />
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
                { tag: "PILLAR 01 · OPERATING CASH", big: "$182.9B", body: "Core enterprise cloud & software profits flooded internal coffers before capital spending even started.", foot: "MSFT FY26 OCF (6/30/26)", hi: false },
                { tag: "PILLAR 02 · CAPEX RATIO", big: "34.9%", body: "Massive $116.0B AI server spend consumed just over a third of total $331.8B annual revenue.", foot: "VS. ORCL 143.2% IN 6M27", hi: false },
                { tag: "PILLAR 03 · DEBT ISSUED", big: "$0 NEW", body: "Zero net bond borrowing needed in FY26 while still holding $76.8B cash and $678B commercial RPO.", foot: "0.09x DEBT / EQUITY", hi: true },
              ].map((c) => (
                <div
                  key={c.tag}
                  style={{
                    backgroundColor: "#181B22",
                    border: `2.5px solid ${c.hi ? NBE_SURFACES.ink.accentText : "rgba(250,250,247,0.28)"}`,
                    borderTop: `10px solid ${c.hi ? NBE_SURFACES.ink.accentText : "#FAFAF7"}`,
                    padding: "28px 30px",
                    minHeight: 392,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: c.hi ? NBE_SURFACES.ink.accentText : "rgba(250,250,247,0.74)", letterSpacing: 1.4 }}>
                      {c.tag}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 80, fontWeight: 800, color: c.hi ? NBE_SURFACES.ink.accentText : "#FAFAF7", lineHeight: 0.96, marginTop: 12 }}>
                      {c.big}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.35, marginTop: 14 }}>
                      {c.body}
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: c.hi ? NBE_SURFACES.ink.accentText : "rgba(250,250,247,0.76)", borderTop: "1.5px dashed rgba(250,250,247,0.22)", paddingTop: 12 }}>
                    {c.foot}
                  </div>
                </div>
              ))}
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "MSFT COMMERCIAL RPO", value: "$678B BACKLOG" },
                { label: "MSFT SHAREHOLDER RETURN", value: "$48.7B IN FY26" },
                { label: "MSFT LEASE / REV", value: "0.99x (VS. ORCL 3.90x)", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_BROLL_DUR + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4464}>
            <SafeKicker label="OFF-BALANCE-SHEET LEASE SCALE · RELATIVE TO REVENUE" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 184,
                display: "flex",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard
                tag="MSFT LEVERAGE"
                sub="$40.3B debt on fortress equity"
                accent="ink"
                startFrame={-12}
                width={480}
              >
                <RedPenWrap mode="circle" startFrame={-6} padX={18} padY={10} color={NBE_SURFACES.ink.accentText}>
                  0.09x D/E
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  flex: 1,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "30px 38px",
                  boxShadow: "10px 10px 0 rgba(17,17,17,0.12)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                  SAME AI RACE · FOUR TIMES LIGHTER LEASE BURDEN
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 40, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.14, marginTop: 10 }}>
                  Microsoft&apos;s $329.1B in off-balance-sheet leases equals just 0.99× annual sales — Oracle&apos;s $263.0B equals 3.90× FY26 revenue.
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 12, marginTop: 12 }}>
                  SCALE ABSORBS INFRASTRUCTURE · LEVERAGE AMPLIFIES IT
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/property_deed_cutout.png"
              tag="MSFT 0.99× REV OFF-BS LEASES VS. ORCL 3.90× FY26 REV"
              caption="Dollar totals alone mislead — scaled against actual annual revenue, Oracle's off-balance-sheet lease mountain is nearly 4× heavier."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_wheel_cutout.png"
              items={[
                { label: "MSFT OFF-BS LEASES", value: "$329.1B (0.99× FY26 REV)" },
                { label: "ORCL OFF-BS LEASES", value: "$263.0B (3.90× FY26 REV)", accent: true },
                { label: "MSFT FIN. LEASES ADDED", value: "$24.6B IN FY26" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_BROLL_DUR + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4465}>
            <SafeKicker label="THE FUNDING SPLIT · SELF-FINANCED HYPERSCALER VS. BOND BORROWER" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 32,
              }}
            >
              <SplitFlapCounterNBE
                label="ORACLE FY26 SENIOR NOTES"
                fromValue="$18B"
                toValue="$43.0B"
                flipFrame={-6}
                flipDuration={10}
                tone="red"
                width={560}
                fontSize={106}
              />
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <Img
                  src={staticFile("media/nbe/marble_bank_cutout.png")}
                  style={{ width: 170, height: 170, objectFit: "contain" }}
                />
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                  INTERNAL VS. DEBT
                </span>
              </div>
              <SplitFlapCounterNBE
                label="MICROSOFT FY26 NEW DEBT"
                fromValue="$0"
                toValue="$0.0B"
                flipFrame={-12}
                flipDuration={8}
                tone="paper"
                width={560}
                fontSize={106}
              />
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="WHAT ABOUT A SOFTWARE PEER THAT SKIPPED HARDWARE ALTOGETHER?"
              caption="Next: compare Salesforce — an enterprise software peer that refused to become a GPU landlord."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/desk_calculator_cutout.png"
              items={[
                { label: "MSFT FY26 CASH + MKT", value: "$76.84B ON HAND" },
                { label: "ORCL Q2 FY27 CASH + MKT", value: "$34.74B (EX-RESTRICTED)" },
                { label: "NEXT COMPARISON", value: "SALESFORCE ASSET-LIGHT MODEL →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_salesforce_contrast (635..1085, 450f) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={B2_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep44/broll/broll_12.mp4"
          mode="fullbleed"
          kicker="ASSET-LIGHT CONTROL GROUP · SALESFORCE FY26 10-K (1/31/26)"
          badgeText="1.4% CAPEX"
          badgeSub="Salesforce skipped the GPU landlord race — keeping CapEx at 1.4% of revenue and banking +$14.4B in steady FCF."
          playbackRate={0.88}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/desk_calculator_cutout.png"
            label="CRM FY26 · 1.4% CAPEX"
            sublabel="+$14.4B asset-light FCF!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={160}
            seed={4466}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_BROLL_DUR + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4467}>
              <SafeKicker label="CAPEX INTENSITY CONTRAST · SALESFORCE FY26 VS. ORACLE 6M FY27" tone="red" />
              <MarkerSplitBar
                title="CAPEX / REVENUE: *CRM 1.4%* VS. *ORCL 143.2%*"
                subtitle="Same ~$41.5B revenue scale (CRM FY26 $41.53B vs. ORCL 6M27 $41.43B) — 102× wider hardware capital intensity"
                segments={[
                  { label: "CRM 1.4%", value: 1.4, displayValue: "1.4%" },
                  { label: "Oracle 6M FY27 CapEx / Revenue (143.2% of Sales)", value: 143.2, displayValue: "ORCL 143.2%", isRed: true },
                ]}
                surface="ink"
                x={88}
                y={166}
                width={1744}
                height={330}
                startFrame={-24}
                seed={4467}
              />

              {/* 2-Column FCF Callout Strip */}
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 520,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 32,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: "2.5px solid rgba(250,250,247,0.34)",
                    borderLeft: "10px solid #FAFAF7",
                    padding: "22px 30px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.74)", letterSpacing: 1.4 }}>
                      SALESFORCE FY26 (ASSET-LIGHT)
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 6 }}>
                      +$14.4B FCF
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, color: "rgba(250,250,247,0.78)", marginTop: 6 }}>
                      $0.59B CAPEX ON $41.53B REV · 0.24x D/E
                    </div>
                  </div>
                  <Img
                    src={staticFile("media/nbe/desk_calculator_cutout.png")}
                    style={{ width: 96, height: 96, objectFit: "contain" }}
                  />
                </div>

                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                    borderLeft: `10px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "22px 30px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                      ORACLE 6M FY27 (GPU LANDLORD)
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.98, marginTop: 6 }}>
                      -$29.8B 6M FCF
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, color: "rgba(250,250,247,0.82)", marginTop: 6 }}>
                      $59.32B CAPEX ON $41.43B REV · 1.66x D/E
                    </div>
                  </div>
                  <Img
                    src={staticFile("media/nbe/server_rack_cutout.png")}
                    style={{ width: 96, height: 96, objectFit: "contain" }}
                  />
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "CRM CAPEX / REV", value: "1.4% ($0.59B FY26)" },
                  { label: "ORCL CAPEX / REV", value: "143.2% ($59.32B 6M27)", accent: true },
                  { label: "FCF SWING", value: "+$14.4B VS. -$29.8B", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + B2_BROLL_DUR + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4468}>
            <SafeKicker label="IDENTICAL ~$41.5B REVENUE · 100× DIFFERENT HARDWARE BILL" tone="red" />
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
                  minHeight: 386,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.74)", letterSpacing: 1.4 }}>
                    SALESFORCE FY26 (12 MONTHS)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 88, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.96, marginTop: 12 }}>
                    $0.59B CAPEX
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.35, marginTop: 14 }}>
                    On $41.53B of enterprise software revenue, Salesforce generated $15.00B in OCF and kept 96% of it as free cash flow.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  TOTAL DEBT: $14.44B · CASH: $9.57B
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "30px 36px",
                  minHeight: 386,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                    ORACLE 6M FY27 (JUST 6 MONTHS)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 88, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.96, marginTop: 12 }}>
                    $59.32B CAPEX
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.35, marginTop: 14 }}>
                    On nearly identical $41.43B half-year revenue, Oracle spent 100× more on physical hardware — swinging FCF to minus $29.81B.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  TOTAL DEBT: $134.85B + $53.0B ON-BS LEASES
                </div>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_database_cylinder_cutout.png"
              items={[
                { label: "CRM REVENUE (FY26)", value: "$41.53B · +$14.40B FCF" },
                { label: "ORCL REVENUE (6M27)", value: "$41.43B · -$29.81B FCF", accent: true },
                { label: "THE TRADE-OFF", value: "MARGIN SHIELD VS. AI SCALE", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_BROLL_DUR + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4469}>
            <SafeKicker label="THE ASSET-LIGHT SHIELD · SKIP THE GOLD RUSH, KEEP THE CASH" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                backgroundColor: NBE_COLORS.receipt,
                border: `3.5px solid ${NBE_COLORS.ink}`,
                borderTop: `10px solid ${NBE_COLORS.red}`,
                padding: "36px 44px",
                boxShadow: "12px 12px 0 rgba(17,17,17,0.14)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.6 }}>
                PURE SOFTWARE ECONOMICS PRESERVED
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12, marginTop: 12 }}>
                Skipping the GPU landlord race means forfeiting hyperscale infrastructure revenue — yet your asset-light margin shield stays intact.
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep44/ep44_database_cylinder_cutout.png"
              tag="SALESFORCE FY26 10-K · $14.4B FCF ON $0.59B CAPEX"
              caption="Next: what happens when a massive hyperscaler like Amazon ALSO goes negative on free cash flow?"
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/desk_calculator_cutout.png"
              items={[
                { label: "CRM FY26 CAPEX", value: "1.4% OF REVENUE" },
                { label: "CRM DEBT / EQUITY", value: "0.24x CONSERVATIVE" },
                { label: "NEXT BENCHMARK", value: "AMAZON 9M26 NUANCE →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_amazon_fair_nuance (1085..1584, 499f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep44/broll/broll_06.mp4"
          mode="fullbleed"
          kicker="PEER NUANCE · AMAZON 9M26 10-Q (9/30/26) VS. ORACLE Q2 FY27"
          badgeText="EQUITY CUSHION"
          badgeSub="Amazon also hit -$61.8B in 9M26 free cash flow, yet $613.6B in equity kept its debt-to-equity ratio at just 0.28x."
          playbackRate={0.88}
          brightness={1.05}
        >
          <BrollFloatingStatChartNBE
            title="4-PEER DEBT-TO-EQUITY"
            unitLabel="SEC 10-K/Q"
            bars={[
              { label: "Microsoft (FY26)", value: 0.09, displayValue: "0.09x" },
              { label: "Salesforce (FY26)", value: 0.24, displayValue: "0.24x" },
              { label: "Amazon (9M26)", value: 0.28, displayValue: "0.28x" },
              { label: "Oracle (Q2 FY27)", value: 1.66, displayValue: "1.66x", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={-6}
            durationFrames={160}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4470}>
              <SafeKicker label="4-PEER BALANCE SHEET AUDIT · DEBT-TO-EQUITY RATIOS (SEC EDGAR)" tone="red" />
              <EditorialBarChart
                title="EVEN AFTER EQUITY SALES, ORACLE LEVERAGE *TOWERS OVER PEERS*"
                subtitle="Total Debt / Equity (SEC 10-K/Q) — Amazon also ran -$61.8B 9M26 FCF, yet $613.6B equity kept leverage at 0.28x"
                rows={[
                  { label: "Oracle (Q2 FY27 · 11/26)", value: 1.66, displayValue: "1.66x", isRed: true, note: "$134.9B debt / $81.2B equity" },
                  { label: "Amazon (9M26 · 9/26)", value: 0.28, displayValue: "0.28x", note: "-$61.8B 9M26 FCF · $613.6B eq." },
                  { label: "Salesforce (FY26 · 1/26)", value: 0.24, displayValue: "0.24x", note: "+$14.4B FCF · 1.4% CapEx/Rev" },
                  { label: "Microsoft (FY26 · 6/26)", value: 0.09, displayValue: "0.09x", note: "+$67.0B FCF · $0 new debt" },
                ]}
                maxValue={1.9}
                surface="cream"
                x={88}
                y={168}
                width={1744}
                height={580}
                startFrame={-24}
                seed={4470}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/vault_wheel_cutout.png"
                items={[
                  { label: "AMZN 9M26 FCF", value: "-$61.83B ($175.7B CAPEX)" },
                  { label: "AMZN EQUITY PAD", value: "$613.6B → 0.28x D/E" },
                  { label: "ORCL EQUITY PAD", value: "$81.2B → 1.66x D/E (5.9×)", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4471}>
            <SafeKicker label="FAIR NUANCE · NEGATIVE FCF MEANS DIFFERENT THINGS AT DIFFERENT EQUITY" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 192,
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
                  minHeight: 392,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.74)", letterSpacing: 1.5 }}>
                    AMAZON (Q3 2026 10-Q · 9M26)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 86, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.96, marginTop: 12 }}>
                    -$61.8B FCF
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.35, marginTop: 14 }}>
                    Amazon spent $175.7B on 9M26 CapEx and added $115.1B in long-term debt — yet $613.6B in equity and $114.2B cash kept D/E at 0.28x.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  9M26 REV: $584.1B · CAPEX = 30.1% OF REV
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "30px 36px",
                  minHeight: 392,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    ORACLE (Q2 FY27 10-Q · TTM 11/26)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 86, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.96, marginTop: 12 }}>
                    -$43.2B FCF
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.35, marginTop: 14 }}>
                    Even after issuing $34.7B in stock and preferreds to rebuild equity to $81.2B, Oracle&apos;s 1.66x D/E sits 5.9× higher than Amazon&apos;s.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  TTM REV: $77.8B · CAPEX = 121.4% OF REV
                </div>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
              items={[
                { label: "AMZN DEBT / EQUITY", value: "0.28x (7.5× MORE EQUITY)" },
                { label: "ORCL DEBT / EQUITY", value: "1.66x (DOWN FROM 3.05x)", accent: true },
                { label: "NEXT PERSPECTIVE", value: "THE ORACLE BULL CASE →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4472}>
            <SafeKicker label="EQUITY CUSHION COMPARISON · $613.6B VS. $81.2B" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 184,
                display: "flex",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard
                tag="ORCL VS. AMZN D/E"
                sub="5.9× higher leverage ratio"
                accent="light"
                startFrame={-12}
                width={480}
              >
                <RedPenWrap mode="circle" startFrame={-6} padX={18} padY={10}>
                  1.66x D/E
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  flex: 1,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "30px 38px",
                  boxShadow: "10px 10px 0 rgba(17,17,17,0.12)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                  WHY EQUITY DEPTH SETS CREDIT SPREADS
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 40, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.14, marginTop: 10 }}>
                  Amazon&apos;s $613.6B equity pad absorbs a -$61.8B CapEx trough calmly — Oracle entered the same race after $103.9B of past buybacks.
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 12, marginTop: 12 }}>
                  AMZN CASH+MKT: $114.2B · ORCL CASH+MKT: $34.7B
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/vault_wheel_cutout.png"
              tag="BOTH RAN NEGATIVE FCF · ONLY ONE CARRIED AN 8× EQUITY PAD"
              caption="Still, Oracle's aggressive borrowing unlocked something few legacy database firms ever achieved: a massive AI cloud scale leap."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "AMZN EQUITY (9/26)", value: "$613.6B (0.28x D/E)" },
                { label: "ORCL EQUITY (11/26)", value: "$81.2B (1.66x D/E)", accent: true },
                { label: "STEELMAN VIEW", value: "WHY ORACLE MADE THE BET →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_oracle_bull_case (1584..1999, 415f) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={B4_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep44/broll/broll_07.mp4"
          mode="fullbleed"
          kicker="THE STEELMAN BULL CASE · WHY ORACLE TOOK THE LEVERAGE BET"
          badgeText="OCI #1 ENGINE"
          badgeSub="Without borrowing aggressively, Oracle couldn't land a $638B backlog or grow OCI to 45.4% of total revenue."
          playbackRate={0.88}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/server_rack_cutout.png"
            label="OCI +146% YoY (Q2)"
            sublabel="Passed legacy software core!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={160}
            seed={4473}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_BROLL_DUR + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4474}>
              <SafeKicker label="Q2 FY27 REVENUE MIX · ORACLE CLOUD INFRASTRUCTURE TAKES #1" tone="red" />
              <MarkerDonutChart
                title="Q2 FY27 REVENUE MIX: *OCI PASSED LEGACY SOFTWARE*"
                subtitle="Oracle Q2 FY27 10-Q ($22.09B total quarterly revenue) — OCI surged +146.1% YoY to $10.04B, overtaking SW Support ($4.84B)"
                slices={[
                  { label: "OCI Cloud Infrastructure ($10.04B)", value: 45.4, displayValue: "45.4%", isRed: true },
                  { label: "Software Support ($4.84B)", value: 21.9, displayValue: "21.9%" },
                  { label: "Cloud Applications ($4.29B)", value: 19.4, displayValue: "19.4%" },
                  { label: "Licenses, Services & HW ($2.92B)", value: 13.3, displayValue: "13.3%" },
                ]}
                centerLabel="45.4%"
                centerSub="OCI · Q2 FY27"
                surface="ink"
                x={88}
                y={168}
                width={1744}
                height={596}
                startFrame={-24}
                seed={4474}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/server_rack_cutout.png"
                items={[
                  { label: "OCI Q2 FY27", value: "$10.04B (+146.1% YOY)", accent: true },
                  { label: "SW SUPPORT Q2", value: "$4.84B (-1.9% YOY)" },
                  { label: "SIGNED BACKLOG", value: "$638B TOTAL RPO", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + B4_BROLL_DUR + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4475}>
            <SafeKicker label="THE BULL CASE IN ONE SHEET · WHAT WINS THE DEBT BRIDGE" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 192,
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 28,
              }}
            >
              {[
                { step: "CONDITION 01 · SCALE", head: "$638B RPO", body: "Without heavy debt upfront, a legacy database incumbent could never stand up hyperscale GPU clusters fast enough to win mega-contracts." },
                { step: "CONDITION 02 · SOLVENCY", head: "ANCHORS PAY", body: "If anchor AI tenants stay well-capitalized and fulfill multi-year compute commitments on schedule, cash collections surge." },
                { step: "CONDITION 03 · RENEWAL", head: "RATES HOLD", body: "If follow-on cloud renewals cover hardware refresh cycles and fixed building rent, this leverage bridge secures hyperscale share." },
              ].map((item, idx) => (
                <div
                  key={item.step}
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${idx === 0 ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    borderTop: `10px solid ${idx === 0 ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    padding: "28px 30px",
                    minHeight: 386,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "10px 10px 0 rgba(17,17,17,0.12)",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.4 }}>
                      {item.step}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 12 }}>
                      {item.head}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.35, marginTop: 14 }}>
                      {item.body}
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 10 }}>
                    BULL CASE REQUIRES CLEAN EXECUTION
                  </div>
                </div>
              ))}
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/server_rack_cutout.png"
              items={[
                { label: "OCI FY24 → Q2 FY27", value: "12.9% → 45.4% OF REV" },
                { label: "CORE QUESTION", value: "NOT DEMAND — SHOCK ABSORBERS", accent: true },
                { label: "FINAL VERDICT", value: "EQUITY PADS VS. BORROWED SPRINGS →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_balance_sheet_verdict (1999..2265, 266f) ==================== */}
      <Sequence from={B5.startFrame + S5[0].startFrame} durationInFrames={S5[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4476}>
              <SafeKicker label="THE BALANCE SHEET VERDICT · DEMAND IS PROVEN, SHOCK ABSORBERS DIFFER" tone="ink" />
              <ComparisonScaleBoard
                leftEyebrow="THICK EQUITY PADS · MSFT 0.09x · AMZN 0.28x"
                leftValue={613.6}
                leftPrefix="$"
                leftSuffix="B"
                leftDecimals={1}
                leftSub="Amazon equity cushion ($613.6B) & Microsoft cash ($76.8B) absorb AI cycles internally."
                unitCount={60}
                unitShape="box"
                rightEyebrow="BORROWED SPRINGS · ORCL 1.66x + $263B LEASES"
                rightStat="1.66x D/E"
                rightSub="Oracle rides on $134.9B debt, $53.0B on-BS leases & $263.0B unstarted leases."
                rightCutoutSrc="media/ep44/ep44_bond_certificate_cutout.png"
                startFrame={-12}
                slamFrame={6}
                x={88}
                y={170}
                width={1744}
                height={560}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/vault_clamp_cutout.png"
                items={[
                  { label: "MSFT & AMZN", value: "THICK EQUITY PADS (0.09x–0.28x)" },
                  { label: "ORACLE", value: "BORROWED SPRINGS (1.66x + $263B)", accent: true },
                  { label: "CORE DIVIDE", value: "BALANCE-SHEET SHOCK ABSORBERS", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B5.startFrame + S5[1].startFrame} durationInFrames={S5[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4477}>
            <SafeKicker label="CHAPTER 06 VERDICT · THE SHOCK-ABSORBER DIVIDE" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 184,
                display: "flex",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard
                tag="THE REAL DIVIDE"
                sub="Not demand — balance sheet"
                accent="light"
                startFrame={-12}
                width={490}
              >
                <RedPenWrap mode="circle" startFrame={-6} padX={18} padY={10}>
                  SHOCK PAD
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  flex: 1,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `4px solid ${NBE_COLORS.ink}`,
                  borderTop: `12px solid ${NBE_COLORS.ink}`,
                  padding: "30px 38px",
                  boxShadow: "12px 12px 0 rgba(17,17,17,0.24)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.6 }}>
                  DEMAND ISN&apos;T THE QUESTION MARK TODAY
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12, marginTop: 10 }}>
                  Microsoft and Amazon absorb hardware cycles on thick equity pads — while Oracle rides directly on borrowed springs.
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 12, marginTop: 12 }}>
                  FINAL CHAPTER: THE HIDDEN COST OF BECOMING A UTILITY →
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep44/ep44_bond_certificate_cutout.png"
              tag="BORROWED SPRINGS CARRY PERMANENT FIXED COSTS"
              caption="Next: step back and see why credit desks and equity headlines judged Oracle's exact same $638B order book so differently."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/vault_wheel_cutout.png"
              items={[
                { label: "MSFT & AMZN", value: "0.09x & 0.28x D/E" },
                { label: "ORACLE", value: "1.66x D/E + $263B OFF-BS", accent: true },
                { label: "NEXT CHAPTER", value: "UTILITY MATH & CREDIT LENS →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
