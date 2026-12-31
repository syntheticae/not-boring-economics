import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import {
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  MarkerDonutChart,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp35Chapter,
} from "./chapterHelpers";

const CH06 = getEp35Chapter("ch06");
const B1 = getBeat(CH06, "b01_lifetime_peer_contrast"); // 0..562 (562f)
const B2 = getBeat(CH06, "b02_capex_vs_fcf_gap"); // 562..1157 (595f)
const B3 = getBeat(CH06, "b03_plnt_margin_win"); // 1157..1699 (542f)
const B4 = getBeat(CH06, "b04_securitized_debt_engine"); // 1699..2376 (677f)

/** Beat 1 (562f): broll_09 counting cash (174f) + cream ComparisonScaleBoard PLNT 20K vs LTH 95K+ sq ft (388f). */
const S1_A = 174;
const S1_B = Math.max(60, B1.durationFrames - S1_A); // 388f

/** Beat 2 (595f): ink MarkerSplitBar CapEx + grounded mid-lower cards (188f) + broll_10 contract desk (172f) + cream PnLStatement (235f). */
const S2_A = 188;
const S2_B_BROLL = 172;
const S2_C = Math.max(60, B2.durationFrames - S2_A - S2_B_BROLL); // 235f

/** Beat 3 (542f): broll_11 empty plaza parking (172f) + cream MarkerDonutChart 3-segment EBITDA share (370f). */
const S3_A = 172;
const S3_B = Math.max(60, B3.durationFrames - S3_A); // 370f

/** Beat 4 (677f): broll_12 signing contract/gavel (172f) + ink EvidenceHighlightCard Note 10 $2.51B debt (505f). */
const S4_A = 172;
const S4_B = Math.max(60, B4.durationFrames - S4_A); // 505f

/**
 * 4 unique allocated Ch06 daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch05 or Ch07:
 * S1_A(174, broll_09) + S2_B_BROLL(172, broll_10) + S3_A(172, broll_11) + S4_A(172, broll_12) = 690f (29.0% of 2376f).
 */
export const brollDurationFrames = 690;

export const Ep35Ch06LuxuryVsSecuritizedDebt: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + S2_B_BROLL + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + S2_B_BROLL + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4_A + 12, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        silenceDips={[{ startFrame: B4.startFrame + S4_A - 12, endFrame: B4.startFrame + S4_A, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_lifetime_peer_contrast (0..562) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_09.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · LOW-USE SCALE VS LUXURY RESORT GYMS"
          badgeText="$3,531 / YR"
          badgeSub="Life Time charges luxury resort dues — and members show up daily."
          playbackRate={0.88}
          brightness={1.02}
        >
          <BrollFloatingStatChartNBE
            title="AVERAGE MONTHLY DUES"
            unitLabel="FY25 10-K"
            bars={[
              { label: "Life Time Athletic Resorts", value: 294.25, displayValue: "~$294 / MO" },
              { label: "Planet Fitness Avg Dues", value: 19.51, displayValue: "$19.51 / MO", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S1_A + 20}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3561}>
              <SafeKicker label="FY2025 SEC 10-K FOOTPRINT CONTRAST · PLANET FITNESS VS LIFE TIME" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="PLANET FITNESS · 2,896 SUBURBAN BOXES"
                leftValue={20}
                leftSuffix="K SQ FT"
                leftDecimals={0}
                leftSub="20,000 sq ft avg · 4,393 corp staff · 89.9% franchised"
                unitCount={40}
                unitShape="box"
                rightEyebrow="LIFE TIME (LTH) · 189 ATHLETIC RESORTS"
                rightStat="95K+ SQ FT"
                rightSub="18M+ sq ft · 44K+ staff · $3,531/yr · ~140 visits/yr"
                rightCutoutSrc="media/ep35/gym_dumbbell_cutout.png"
                x={88}
                y={178}
                width={1744}
                height={628}
                startFrame={-12}
                slamFrame={4}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/warehouse_cutout.png"
                items={[
                  { label: "PLNT FOOTPRINT", value: "2,896 CLUBS · 20K SQ FT" },
                  { label: "LIFE TIME FOOTPRINT", value: "189 RESORTS · 95K+ SQ FT" },
                  { label: "RESORT ATTENDANCE", value: "122M+ VISITS (~140/YR)", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_capex_vs_fcf_gap (562..1157) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={S2_A}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3562}>
              <SafeKicker label="THE LUXURY CAPEX TRAP · FY2025 CAPITAL SPENDING & FREE CASH FLOW" tone="red" />
              <MarkerSplitBar
                title="FY25 CAPITAL SPENDING: *84.5%* BELONGS TO LIFE TIME"
                subtitle="Audited FY25 Form 10-K CapEx share (LTH $891.5M vs PLNT $163.6M = OCF $418.4M minus FCF $254.8M)"
                segments={[
                  { label: "Life Time CapEx ($891.5M)", value: 891.5, displayValue: "84.5% LTH", isRed: true },
                  { label: "PLNT CapEx ($163.6M)", value: 163.6, displayValue: "15.5%" },
                ]}
                surface="ink"
                x={88}
                y={174}
                width={1744}
                height={320}
                startFrame={-12}
                seed={3562}
              />

              {/* Grounded mid-lower cards paired directly beneath MarkerSplitBar */}
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 514,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 32,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: "2.5px solid rgba(250,250,247,0.26)",
                    borderTop: "8px solid #FAFAF7",
                    padding: "24px 30px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 20,
                    boxShadow: "0 18px 36px rgba(0,0,0,0.34)",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 15,
                        fontWeight: 800,
                        letterSpacing: 1.6,
                        color: "rgba(250,250,247,0.72)",
                      }}
                    >
                      LIFE TIME (LTH) · HIGH-USE RESORTS
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: 64,
                        fontWeight: 700,
                        color: "#FAFAF7",
                        lineHeight: 1.0,
                        marginTop: 8,
                      }}
                    >
                      -$21.0M FCF
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.body,
                        fontSize: 21,
                        fontWeight: 600,
                        color: "rgba(250,250,247,0.84)",
                        lineHeight: 1.28,
                        marginTop: 10,
                      }}
                    >
                      $3.00B revenue, 16.1% operating margin — yet 44K+ staff and $891.5M CapEx eat cash alive.
                    </div>
                  </div>
                  <Img
                    src={staticFile("media/nbe/thermal_receipt_cutout.png")}
                    style={{
                      width: 122,
                      height: 122,
                      objectFit: "contain",
                      flexShrink: 0,
                      filter: "drop-shadow(0 12px 20px rgba(0,0,0,0.44))",
                    }}
                  />
                </div>

                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                    borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "24px 30px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 20,
                    boxShadow: "0 18px 36px rgba(0,0,0,0.34)",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 15,
                        fontWeight: 800,
                        letterSpacing: 1.6,
                        color: NBE_SURFACES.ink.accentText,
                      }}
                    >
                      PLANET FITNESS (PLNT) · ASSET-LIGHT SCALE
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: 64,
                        fontWeight: 700,
                        color: NBE_SURFACES.ink.accentText,
                        lineHeight: 1.0,
                        marginTop: 8,
                      }}
                    >
                      +$254.8M FCF
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.body,
                        fontSize: 21,
                        fontWeight: 600,
                        color: "rgba(250,250,247,0.88)",
                        lineHeight: 1.28,
                        marginTop: 10,
                      }}
                    >
                      $1.32B revenue, 29.8% operating margin — 4,393 corp staff while franchisees shoulder leases.
                    </div>
                  </div>
                  <Img
                    src={staticFile("media/nbe/cash_brick_cutout.png")}
                    style={{
                      width: 132,
                      height: 122,
                      objectFit: "contain",
                      flexShrink: 0,
                      filter: "drop-shadow(0 12px 20px rgba(0,0,0,0.44))",
                    }}
                  />
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "LTH CAPEX / FCF", value: "$891.5M / -$21.0M" },
                  { label: "PLNT OCF / FCF", value: "$418.4M / +$254.8M", accent: true },
                  { label: "OP MARGIN GAP", value: "29.8% VS 16.1% (+13.7 PTS)", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A} durationInFrames={S2_B_BROLL}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_10.mp4"
          mode="fullbleed"
          kicker="HEAVY REAL ESTATE · WHY AMENITIES DRAIN CASH"
          badgeText="-$21.0M FCF"
          badgeSub="Life Time spent $891.5M in CapEx — posting negative free cash flow."
          playbackRate={0.88}
          brightness={1.02}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/thermal_receipt_cutout.png"
            label="44,000+ STAFF"
            sublabel="$891.5M annual CapEx!"
            position="top-right"
            stickerSize={174}
            startFrame={-8}
            durationFrames={S2_B_BROLL + 20}
            seed={3563}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A + S2_B_BROLL} durationInFrames={S2_C}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3564}>
              <SafeKicker label="AUDITED FY2025 SEC 10-K PEER LEDGER · PLNT VS LTH VS XPOF" tone="red" />
              <PnLStatement
                filingTag="SEC FORM 10-K · AUDITED FY2025 PEER BENCHMARK"
                title="Fitness Business Model P&L Showdown"
                period="FY2025"
                unitNote="(USD in millions · audited GAAP)"
                valueColLabel="OP INCOME"
                pctColLabel="OP MARGIN"
                x={140}
                y={178}
                width={1640}
                rotationDeg={0.35}
                startFrame={-24}
                framesPerRow={4}
                circleRowIndex={0}
                circleStartFrame={4}
                rows={[
                  {
                    label: "Planet Fitness (PLNT) — $1,324.1M Rev · +$254.8M FCF · $219.1M Net",
                    value: "$394.7M",
                    pct: "29.8% MGN",
                    highlightRed: true,
                    isSubtotal: true,
                  },
                  {
                    label: "Life Time (LTH) — $3,000.0M Rev · -$21.0M FCF · $373.7M Net",
                    value: "$481.3M",
                    pct: "16.1% MGN",
                  },
                  {
                    label: "Xponential Fitness (XPOF) — $314.9M Rev · -$38.7M Net Loss",
                    value: "$19.8M",
                    pct: "6.3% MGN",
                  },
                  {
                    label: "PLNT Operating Margin Lead vs. Luxury & Boutique Peers",
                    value: "+13.7 pts",
                    pct: "4.7× XPOF",
                    isTotal: true,
                    highlightRed: true,
                  },
                ]}
                footnote="Sources: Audited FY2025 Form 10-K filings for PLNT (filed Feb 25, 2026), LTH (Feb 24, 2026), and XPOF (Mar 4, 2026)."
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "PLANET FITNESS (PLNT)", value: "29.8% MGN · +$254.8M FCF", accent: true },
                  { label: "LIFE TIME (LTH)", value: "16.1% MGN · -$21.0M FCF" },
                  { label: "XPONENTIAL (XPOF)", value: "6.3% MGN · -$38.7M NET" },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_plnt_margin_win (1157..1699) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_11.mp4"
          mode="fullbleed"
          kicker="LOW-USE FRANCHISE SCALE · 2,896 SUBURBAN LOCATIONS"
          badgeText="29.8% MARGIN"
          badgeSub="Low-use franchise scale banked $254.8M in positive free cash flow."
          playbackRate={0.88}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="+$254.8M FCF"
            sublabel="vs XPOF -$38.7M loss!"
            position="top-right"
            stickerSize={174}
            startFrame={-8}
            durationFrames={S3_A + 20}
            seed={3565}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3566}>
              <SafeKicker label="PLNT 3-SEGMENT PROFIT MIX · FY2025 FORM 10-K NOTE 19" tone="red" />
              <MarkerDonutChart
                title="FRANCHISE ROYALTIES DRIVE *52.8%* OF SEGMENT EBITDA"
                subtitle="$637.4M total segment EBITDA before -$85.8M corp overhead ($551.6M Consolidated Adj. EBITDA · 41.7% margin)"
                centerLabel="52.8%"
                centerSub="FRANCHISE SHARE"
                slices={[
                  {
                    label: "Franchise Tollbooth ($468.0M rev · 71.9% mgn)",
                    value: 336.6,
                    displayValue: "$336.6M (52.8%)",
                    isRed: true,
                  },
                  {
                    label: "Corporate Clubs ($546.1M rev · 37.8% mgn)",
                    value: 206.3,
                    displayValue: "$206.3M (32.4%)",
                  },
                  {
                    label: "Captive Equipment ($310.1M rev · 30.5% mgn)",
                    value: 94.5,
                    displayValue: "$94.5M (14.8%)",
                  },
                ]}
                surface="cream"
                x={120}
                y={170}
                width={1680}
                height={610}
                startFrame={-12}
                seed={3566}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep35/gym_treadmill_cutout.png"
                items={[
                  { label: "FRANCHISE SEGMENT", value: "$336.6M (71.9% MGN)", accent: true },
                  { label: "CORP + EQUIPMENT", value: "$206.3M + $94.5M" },
                  { label: "ADJ. EBITDA (CONSOL.)", value: "$551.6M (41.7%)", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 4: b04_securitized_debt_engine (1699..2376) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_12.mp4"
          mode="fullbleed"
          kicker="WHOLE-BUSINESS SECURITIZATION · FORM 10-K NOTE 10"
          badgeText="$2.51B DEBT"
          badgeSub="Bond markets lend against future ACH royalties like a utility."
          playbackRate={0.88}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gavel_cutout.png"
            label="NOTE 10 DEBT"
            sublabel="-$482.8M book equity!"
            position="top-right"
            stickerSize={174}
            startFrame={-8}
            durationFrames={S4_A + 20}
            seed={3567}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3568}>
              <SafeKicker label="PLNT FY2025 FORM 10-K · NOTE 10 (SECURITIZED SENIOR NOTES)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="PLNT FY25 10-K Note 10: $2.51B Securitized Debt / -$482.8M Equity"
                filingMeta="$2,514.2M PRINCIPAL ($2,482.3M CARRYING) · $500M FY25 BUYBACKS · $415.8M TRA"
                excerptLines={[
                  {
                    text: "Planet Fitness pledged its franchise agreements, trademarks, and recurring ACH royalty cash flows as direct collateral for $2.51 billion in Securitized Senior Notes ($2,571.8M by Q3 2026).",
                    highlightPhrase: "$2.51 billion in Securitized Senior Notes",
                    highlightColor: "red",
                    highlightFrame: -6,
                  },
                  {
                    text: "Borrowing against predictable monthly drafts funded $500 million in FY2025 stock buybacks — pushing book equity to negative $482.8 million while cash held steady at $345.7 million.",
                    highlightPhrase: "negative $482.8 million",
                    highlightColor: "red",
                    highlightFrame: 8,
                  },
                ]}
                marginNote="Bond markets price sleepy gym drafts like electric bills!"
                x={140}
                y={174}
                width={1640}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "SECURITIZED NOTES", value: "$2.51B PRINCIPAL", accent: true },
                  { label: "FY25 STOCK BUYBACKS", value: "$500.0M RETURNED" },
                  { label: "BOOK EQUITY DEFICIT", value: "-$482.8M EQUITY", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
