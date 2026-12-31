import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { AssetCapCeilingBoard } from "../components/AssetCapCeilingBoard";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep20Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp20Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp20Chapter("ch03");
const B1 = getBeat(CH03, "accounting_identity_trap"); // 0..580 (580f)
const B2 = getBeat(CH03, "deposit_cap_mechanics"); // 580..1781 (1201f)
const B3 = getBeat(CH03, "asset_cap_ceiling_board"); // 1781..2966 (1185f)

const S1 = sliceSubShots(B1, 120); // 5 shots: [116, 116, 116, 116, 116]
const S2 = sliceSubShots(B2, 136); // 9 shots: [134, 134, 134, 134, 133, 133, 133, 133, 133]
const S3 = sliceSubShots(B3, 134); // 9 shots: [132, 132, 132, 132, 132, 132, 131, 131, 131]

/**
 * 9 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](116, broll_10) + S1[3](116, broll_02)
 * + S2[0](134, broll_03) + S2[3](134, broll_15) + S2[5](133, broll_12) + S2[7](133, broll_13)
 * + S3[1](132, broll_07) + S3[4](132, broll_05) + S3[7](131, broll_09)
 * = 1161f (39.1% of 2966f).
 */
export const brollDurationFrames = 1161;

export const Ep20Ch03BalanceSheetCage: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B2.startFrame + S2[4].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 16, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: accounting_identity_trap (0..580) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_10.mp4"
          mode="fullbleed"
          kicker="CHAPTER 03 · THE BALANCE-SHEET CAGE"
          badgeText="ASSETS = LIABILITIES + EQUITY"
          badgeSub="One double-entry accounting rule turns an asset cap into a deposit ceiling."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep20/vault_clamp_cutout.png"
            label="ACCOUNTING LOCK"
            sublabel="$1 cash = +$1 asset!"
            position="top-right"
            startFrame={10}
            durationFrames={94}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={311}>
            <SafeKicker label="THE DOUBLE-ENTRY TRAP" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1000 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Take $1 of Deposits — and{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Assets Rise $1.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Every dollar of cash sits on the asset side too — so a cap blocks deposits cold!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="DOUBLE-ENTRY T-ACCOUNT RULE"
                fromValue="+$1 DEPOSIT"
                toValue="+$1 ASSET"
                flipFrame={16}
                flipDuration={14}
                tone="ink"
                width={500}
                fontSize={64}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep20/deposit_stack_cutout.png"
              tag="WHY IT BIT SO HARD"
              caption="Cash reserves, Treasuries, and loans ALL count against the $1.95T ceiling."
              right={88}
              bottom={112}
              width={500}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={312}>
            <SafeKicker label="DOUBLE-ENTRY FLOW · ASSET CAP = DEPOSIT CAP" tone="red" />
            <MarkerFlowDiagram
              title="Why an Asset Cap Secretly Bans New Deposits"
              subtitle="EVERY DOLLAR ACCEPTED PUSHES CONSOLIDATED ASSETS STRAIGHT INTO THE FED CEILING"
              layout="triangle"
              nodes={[
                { id: "dep", label: "$100M DEPOSIT", sub: "Liability owed to client" },
                { id: "res", label: "+$100M RESERVES", sub: "Cash / Loan on Asset side", isRed: true },
                { id: "wall", label: "$1.95T FED WALL", sub: "Must reject cash or shrink loans", isRed: true },
              ]}
              edges={[
                { from: "dep", to: "res", label: "Double-Entry" },
                { from: "res", to: "wall", label: "Breaches Cap!", isRed: true },
                { from: "wall", to: "dep", label: "Turn Cash Away", isRed: true },
              ]}
              x={88}
              y={184}
              width={1744}
              height={680}
              startFrame={-36}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_02.mp4"
          mode="fullbleed"
          kicker="PANDEMIC STIMULUS · TRILLIONS FLOODED U.S. BANKS"
          badgeText="2020–2021 CASH WAVE"
          badgeSub="While rival vaults filled with near-zero-cost cash, Wells Fargo hit its legal roof."
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={88}
            y={772}
            width={560}
            height={54}
            startFrame={8}
            durationFrames={94}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={314}>
            <SafeKicker label="BANK T-ACCOUNT · SIMPLIFIED LEDGER" tone="red" />
            <PnLStatement
              filingTag="BANK ACCOUNTING IDENTITY"
              title="What Happens When a Client Deposits $100M"
              period="CONSOLIDATED BALANCE SHEET"
              rows={[
                { label: "Liabilities: Customer Deposits", value: "+$100.0M" },
                { label: "Assets: Cash / Fed Reserves / Loans", value: "+$100.0M", highlightRed: true },
                { label: "Fed Cap Headroom Remaining", value: "-$100.0M", highlightRed: true, isTotal: true },
              ]}
              circleRowIndex={2}
              circleStartFrame={12}
              startFrame={-24}
              x={88}
              y={220}
              width={1080}
              footnote="Two-quarter rolling average assets could not cross Dec 31, 2017 ($1.95T)."
            />
            <div style={{ position: "absolute", right: 88, top: 240 }}>
              <HeroMetricCard tag="FED CAP BUFFER RULE" sub="2-quarter average <= $1.95T" accent="red" width={490}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>$1.95T</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: deposit_cap_mechanics (580..1781) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_03.mp4"
          mode="fullbleed"
          kicker="CORPORATE CASH TRIAGE · WHO GOT TURNED AWAY"
          badgeText="PROTECTED RETAIL · SHED CORPORATE"
          badgeSub="Wells Fargo kept sticky everyday checking accounts and pushed away institutional cash."
        >
          <BrollFloatingStatChartNBE
            title="DEPOSIT GROWTH (2017–2024)"
            unitLabel="SEC 10-K"
            bars={[
              { label: "JPMorgan Chase", value: 962, displayValue: "+$962B" },
              { label: "Wells Fargo", value: 36, displayValue: "+$36B", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={10}
            durationFrames={110}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={321}>
            <SafeKicker label="THE REJECTED DEPOSIT STACK" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep20/deposit_stack_cutout.png"
              callouts={[
                { fromX: 430, fromY: 420, toX: 615, toY: 465, label: "~$600B left on table", noteX: 90, noteY: 345, startFrame: 6 },
                { fromX: 1470, fromY: 425, toX: 1295, toY: 470, label: "CEO Scharf estimate", noteX: 1310, noteY: 345, startFrame: 12 },
              ]}
              x={575}
              y={275}
              cutoutWidth={770}
              rotationDeg={-1.5}
              startFrame={-8}
              stickerBorderPx={0}
            />
            <SourceBadge tag="FORTUNE (OCT 2025)" text="CEO Charlie Scharf estimated ~$600B in foregone deposits" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={322}>
            <SafeKicker label="THE $600 BILLION OPPORTUNITY COST" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 226, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                CEO Charlie Scharf Estimated{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>$600 Billion</span>
                </RedPenWrap>{" "}
                Left on the Table.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                Plus $2.5B every year and 10,000+ extra risk &amp; compliance specialists!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <HeroMetricCard tag="MANAGEMENT ESTIMATE (2025)" sub="Turned away under the cap" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span style={{ paddingLeft: 10 }}>~$600B</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep20/marble_bank_cutout.png"
              tag="COMPLIANCE OVERHAUL"
              caption="+$2.5B/yr compliance spend & 10,000+ risk staff to close 13 consent orders."
              left={88}
              bottom={112}
              width={560}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_15.mp4"
          mode="fullbleed"
          kicker="INSIDE THE COMPLIANCE REBUILD"
          badgeText="+10,000 RISK STAFF"
          badgeSub="Wells Fargo hired an army of auditors just to prove to the Fed it could control itself."
        />
      </Sequence>

      {/* S2[4]: ~50% midpoint of Ch03 — MarkerChart of WFC Annual Total Assets 2017–2024 */}
      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={324}>
              <SafeKicker label="AUDITED SEC 10-K · SEVEN YEARS PINNED FLAT" tone="red" />
              <MarkerChart
                title="Wells Fargo Total Assets Flatlined From 2017 to 2024"
                subtitle="YEAR-END CONSOLIDATED ASSETS ($ TRILLIONS) — AUDITED FORM 10-K (2017–2024)"
                data={[
                  { label: "2017", value: 1.95, displayValue: "$1.95T" },
                  { label: "2018", value: 1.90, displayValue: "$1.90T" },
                  { label: "2019", value: 1.93, displayValue: "$1.93T" },
                  { label: "2020", value: 1.95, displayValue: "$1.95T" },
                  { label: "2021", value: 1.95, displayValue: "$1.95T" },
                  { label: "2022", value: 1.88, displayValue: "$1.88T" },
                  { label: "2023", value: 1.93, displayValue: "$1.93T" },
                  { label: "2024", value: 1.93, displayValue: "$1.93T", isRed: true },
                ]}
                maxValue={2.3}
                x={88}
                y={192}
                width={1744}
                height={660}
                startFrame={-64}
              />
              <SourceBadge tag="WFC 10-K" text="2017 $1,951.8B → 2024 $1,929.9B (-1.1% over 7 full years)" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_12.mp4"
          mode="fullbleed"
          kicker="MAIN STREET VS. CORPORATE TREASURY"
          badgeText="RETAIL KEPT · BIG CASH SHED"
          badgeSub="Everyday household checking stayed open while corporate treasurers were nudged out."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={326}>
            <SafeKicker label="THE COMPLIANCE OVERHEAD RECEIPT" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 820 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Frozen Top Line. Swelling Compliance Bill.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Every extra dollar went into fixing controls while revenue couldn&apos;t scale!
              </div>
            </div>
            <ThermalReceipt
              header="CAP COMPLIANCE BURDEN"
              subHeader="MANAGEMENT & 10-K DISCLOSURES"
              items={[
                { label: "ANNUAL COMPLIANCE SPEND", price: "+$2.5B / YR" },
                { label: "RISK & CONTROL HIRES", price: "+10,000 STAFF" },
                { label: "CONSENT ORDERS CLOSED", price: "13 ORDERS" },
                { label: "YEARS UNDER ASSET CAP", price: "7.3 YEARS" },
              ]}
              circleIndex={0}
              circleStartFrame={8}
              printStartFrame={-40}
              x={1110}
              y={220}
              width={722}
              rotationDeg={1.1}
              footer="SOURCE: FORTUNE (OCT 2025) · WFC FY2025 10-K"
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_13.mp4"
          mode="fullbleed"
          kicker="WHAT HAPPENED TO TRADING & LENDING"
          badgeText="STARVED OF BALANCE SHEET"
          badgeSub="Corporate investment banking and markets desks couldn't expand inventory under the roof."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={328}>
            <SafeKicker label="PRIMARY FILING · WFC FORM 10-K DISCLOSURE" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="WELLS FARGO & COMPANY · FORM 10-K (SEC EDGAR)"
              filingMeta="ITEM 1A RISK FACTORS · FEBRUARY 2018 CONSENT ORDER"
              excerptLines={[
                {
                  text: "Under the FRB Consent Order, total assets remain capped at",
                  highlightPhrase: "total assets remain capped",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "December 31, 2017 levels (~$1.95T), constraining deposit intake,",
                  highlightPhrase: "constraining deposit intake",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "trading inventory, and commercial balance-sheet expansion.",
                },
              ]}
              marginNote="Every quarter of growth = legally blocked!"
              x={140}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="SEC 10-K" text="CIK 0000072971 · Audited Form 10-K Risk Disclosures" left={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: asset_cap_ceiling_board (1781..2966) ==================== */}
      {/* S3[0] & S3[2]: EP20 SCOPED 1-BET INNOVATION PROTOTYPE (`AssetCapCeilingBoard`) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={330}>
              <div style={{ position: "absolute", left: 88, top: 112 }}>
                <AssetCapCeilingBoard startFrame={-24} stampFrame={6} width={1744} />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_07.mp4"
          mode="fullbleed"
          kicker="LOOK AT THE FULL 9-YEAR CEILING EXHIBIT"
          badgeText="FROZEN → BREAKOUT"
          badgeSub="Seven years trapped under the red steel beam — then instant breakout the moment it lifted."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep20/vault_clamp_cutout.png"
            label="7.3-YR WALL"
            sublabel="Broke out +$323B!"
            position="top-right"
            startFrame={10}
            durationFrames={108}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S3[2] & S3[3]: ~75% sampled still lands directly on AssetCapCeilingBoard! */}
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={332}>
              <div style={{ position: "absolute", left: 88, top: 112 }}>
                <AssetCapCeilingBoard startFrame={-36} stampFrame={0} width={1744} />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={333}>
            <SafeKicker label="THE 7-YEAR AUDIT LEDGER (2017 VS. 2024)" tone="red" />
            <PnLStatement
              filingTag="WELLS FARGO · FORM 10-K COMPARATIVE"
              title="Seven Years Standing Perfectly Still"
              period="FY2017 VS. FY2024"
              rows={[
                { label: "Total Assets", value: "$1,929.9B", pct: "-1.1%", highlightRed: true },
                { label: "Total Deposits", value: "$1,371.8B", pct: "+2.7%" },
                { label: "Net Interest Income", value: "$47.68B", pct: "-3.8%", highlightRed: true },
                { label: "Annual Net Income", value: "$19.72B", pct: "-11.1%", isTotal: true, highlightRed: true },
              ]}
              circleRowIndex={0}
              circleStartFrame={12}
              startFrame={-28}
              x={88}
              y={215}
              width={1100}
              footnote="Audited XBRL figures from WFC FY2017–FY2025 Form 10-K filings."
            />
            <div style={{ position: "absolute", right: 88, top: 235 }}>
              <HeroMetricCard tag="7-YEAR ASSET CHANGE" sub="$1.95T (2017) → $1.93T (2024)" accent="red" width={490}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>-1.1%</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_05.mp4"
          mode="fullbleed"
          kicker="DEPOSITS BARELY BUDGED IN SEVEN YEARS"
          badgeText="+$36B TOTAL (2017–24)"
          badgeSub="Meanwhile JPMorgan pulled in +$962 billion in fresh deposits over the exact same years."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={335}>
            <SafeKicker label="THE DEFLATION OF A GIANT" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1000 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Standing Still in Banking Means Falling{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Miles Behind.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Inflation, stimulus, and rate cycles doubled rival banks while WFC stayed frozen!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="WFC ASSETS · 2017 VS. 2024"
                fromValue="$1.95T ('17)"
                toValue="$1.93T ('24)"
                flipFrame={16}
                flipDuration={14}
                tone="ink"
                width={500}
                fontSize={62}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep20/vault_clamp_cutout.png"
              tag="REAL-TERMS SHRINKAGE"
              caption="After 2017–2024 U.S. inflation, a flat $1.93T bank actually shrank sharply."
              right={88}
              bottom={112}
              width={500}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={336}>
            <SafeKicker label="THE DEPOSIT GAP RECEIPT" tone="ink" />
            <ThermalReceipt
              header="7-YEAR DEPOSIT INTAKE (2017–24)"
              subHeader="AUDITED SEC FORM 10-K COMPARISON"
              items={[
                { label: "JPMORGAN DEPOSITS ADDED", price: "+$962.1B" },
                { label: "WELLS FARGO DEPOSITS ADDED", price: "+$35.8B" },
                { label: "WFC SHARE OF JPM INTAKE", price: "3.7%" },
                { label: "EST. WFC DEPOSITS REJECTED", price: "~$600B" },
              ]}
              circleIndex={1}
              circleStartFrame={8}
              printStartFrame={-40}
              x={88}
              y={208}
              width={780}
              rotationDeg={-1.2}
              footer="SOURCE: JPM & WFC FY2017–FY2025 10-K · FORTUNE"
            />
            <div style={{ position: "absolute", right: 88, top: 244 }}>
              <HeroMetricCard tag="WFC DEPOSIT GROWTH" sub="Over 7 full years (2017–2024)" accent="ink" width={490}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>+2.7%</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_09.mp4"
          mode="fullbleed"
          kicker="NEXT · PUT ALL FOUR MEGABANKS SIDE BY SIDE"
          badgeText="WFC VS. JPM, BAC & CITI"
          badgeSub="Open the audited 10-Ks of America's Big Four to price the exact foregone compounding."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={338}>
            <SafeKicker label="CHAPTER 04 · THE COMPOUNDING INVOICE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 226, width: 820 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Now Measure What Rivals Built While WFC Waited.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                JPMorgan, Bank of America, and even Citigroup surged right past!
              </div>
            </div>
            <ForensicStamp
              topLabel="2017–2024 AUDITED SCOREBOARD"
              text="-1.1% FROZEN"
              subLabel="JPM +58% · BAC +43% · CITI +28%"
              startFrame={6}
              x={980}
              y={254}
              width={780}
              rotationDeg={-3.5}
              color={NBE_COLORS.red}
            />
            <CutoutSpecimenStrip
              src="media/ep20/marble_bank_cutout.png"
              tag="CHAPTER 04 · PEER AUDIT"
              caption="Four audited Form 10-K filings reveal a $66B to $172B cumulative profit chasm."
              right={88}
              bottom={112}
              width={540}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
