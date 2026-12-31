import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { PropertyLeaseStackBoard } from "../../../components/nbe/PropertyLeaseStackBoard";
import {
  CutoutSpecimenStrip,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep23Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp23Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp23Chapter("ch03");
const B1 = getBeat(CH03, "sonneborn_1956"); // 0..706 (706f)
const B2 = getBeat(CH03, "franchise_realty_corp"); // 706..1394 (688f)
const B3 = getBeat(CH03, "bet_lease_stack"); // 1394..2050 (656f) -> 60% frame 1643 lands in S3[1]!
const B4 = getBeat(CH03, "inflation_ratchet"); // 2050..2739 (689f)

const S1 = sliceSubShots(B1, 132); // [118, 118, 118, 118, 117, 117]
const S2_RAW = sliceSubShots(B2, 132); // [115, 115, 115, 115, 114, 114]
// Pull S2[0]/S2[1] cut 18f earlier so 30% still frame (f822) captures S2[1] fully settled with marker spot!
const S2 = [
  { ...S2_RAW[0], durationFrames: S2_RAW[0].durationFrames - 18 },
  { ...S2_RAW[1], startFrame: S2_RAW[1].startFrame - 18, durationFrames: S2_RAW[1].durationFrames + 18 },
  ...S2_RAW.slice(2),
];
const S3 = sliceSubShots(B3, 132); // [132, 131, 131, 131, 131]
const S4 = sliceSubShots(B4, 132); // [115, 115, 115, 115, 115, 114]

/**
 * 11 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](118, broll_10_lease_signing) + S1[2](118, broll_07_highway_aerial) + S1[4](117, broll_08_intersection)
 * + S2[1](133, broll_13_crane_site) + S2[3](115, broll_14_commercial_lot) + S2[5](114, broll_06_suburban_corner)
 * + S3[0](132, broll_09_keys_handoff) + S3[2](131, broll_11_dollar_macro)
 * + S4[1](115, broll_03_burger_fries) + S4[3](115, broll_01_fries_scoop) + S4[5](114, broll_12_cash_payout)
 * = 1322f (48.3% of 2739f).
 */
export const brollDurationFrames = 1322;

export const Ep23Ch03LeaseStack: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 16, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 16, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: sonneborn_1956 (0..706) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_10_lease_signing.mp4"
          mode="fullbleed"
          kicker="CHAPTER 03 · THE 1956 ARCHITECT"
          badgeText="HARRY SONNEBORN (1956)"
          badgeSub="Ray Kroc didn't invent McDonald's real estate model — his first finance chief did."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/property_deed_cutout.png"
            label="1956 PIVOT"
            sublabel="Franchise Realty Corp"
            position="top-right"
            startFrame={10}
            durationFrames={98}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <DeskCameraCanvas
          worldWidth={2100}
          worldHeight={1160}
          keyframes={[
            { frame: 0, fx: 580, fy: 540, zoom: 1.07 },
            { frame: 55, fx: 1050, fy: 540, zoom: 1.09 },
            { frame: 105, fx: 1520, fy: 540, zoom: 1.07 },
          ]}
        >
          <SafeKicker label="THE 1955–1956 CASH CRUNCH · ORIGIN TIMELINE" tone="ink" />
          {[
            { x: 140, yr: "1955", title: "CHEAP FRANCHISE FEES", desc: "Kroc sold cheap license rights and barely covered his own small office payroll." },
            { x: 780, yr: "1956", title: "SONNEBORN'S DIAGNOSIS", desc: "Outside landlords captured the real wealth on every busy corner intersection." },
            { x: 1420, yr: "1956+", title: "FRANCHISE REALTY CORP", desc: "McDonald's stepped between landlord & operator — turning corners into cash machines." },
          ].map((item, i) => (
            <div
              key={item.yr}
              style={{
                position: "absolute",
                left: item.x,
                top: 266,
                width: 560,
                backgroundColor: i === 2 ? NBE_COLORS.ink : "#FDFDFB",
                border: `4px solid ${i === 2 ? NBE_COLORS.red : NBE_COLORS.ink}`,
                borderTop: `14px solid ${NBE_COLORS.red}`,
                padding: "30px 30px",
                boxShadow: "0 20px 36px rgba(17,17,17,0.16)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 2 }}>
                STEP 0{i + 1} · {item.yr}
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 700, color: i === 2 ? "#FFFFFF" : NBE_COLORS.ink, marginTop: 10, lineHeight: 0.98 }}>
                {item.title}
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, fontWeight: 600, color: i === 2 ? "rgba(255,255,255,0.88)" : NBE_COLORS.ink, marginTop: 16, lineHeight: 1.35 }}>
                {item.desc}
              </div>
            </div>
          ))}
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_07_highway_aerial.mp4"
          mode="fullbleed"
          kicker="THE FATAL FLAW IN ORDINARY FRANCHISING"
          badgeText="SMALL UPFRONT FEES"
          badgeSub="Upfront license fees stayed tiny while outside property owners held every prime corner."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={314}>
            <SafeKicker label="HISTORICAL RECORD · HARRY SONNEBORN (FIRST CFO & CEO)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="HISTORICAL BUSINESS ARCHIVE · MCDONALD'S REALTY ORIGIN"
              filingMeta="FRANCHISE REALTY CORPORATION · FOUNDED 1956"
              excerptLines={[
                {
                  text: "Hired in 1956, former Tastee-Freez finance chief Harry Sonneborn created Franchise Realty Corp.",
                  highlightPhrase: "Franchise Realty Corp.",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Widely quoted by historians telling investors McDonald's wasn't really in food — it was in real estate.",
                  highlightPhrase: "it was in real estate",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
                {
                  text: "The 1956 real-estate sublease blueprint still anchors Item 8 of the FY2025 SEC Form 10-K.",
                },
              ]}
              marginNote="Own or control the corner FIRST!"
              x={150}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="HISTORY" text="McDonald's Corporate Archive · Franchise Realty (1956)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_08_intersection.mp4"
          mode="fullbleed"
          kicker="CONTROL THE INTERSECTION · CONTROL THE CASH"
          badgeText="PRIME CORNER TRAFFIC"
          badgeSub="High-visibility suburban corners were the real appreciating asset beneath every burger."
          brightness={1.08}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={316}>
            <SafeKicker label="THE MODEL FLIP · 1955 vs 1956" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 214, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                Don&apos;t Just License a Logo. Lease the Corner.
              </div>
              <div style={{ marginTop: 34 }}>
                <SplitFlapCounterNBE
                  label="FROM FLAT FRANCHISE FEE → LANDLORD ENGINE"
                  fromValue="1955 FEE ONLY"
                  toValue="1956 LANDLORD"
                  flipFrame={12}
                  flipDuration={14}
                  tone="ink"
                  width={780}
                  fontSize={64}
                />
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/house_key_cutout.png"
              tag="CONTROL THE DEED"
              caption="Step between the outside landlord and the franchisee — capture the compounding rent spread."
              left={88}
              bottom={124}
              width={760}
            />
            <SourceBadge tag="1956 PLAYBOOK" text="Franchise Realty Corp Blueprint" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: franchise_realty_corp (706..1394) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={321}>
              <SafeKicker label="FRANCHISE REALTY CORP · THE 4-STEP REAL ESTATE LOOP" tone="red" />
              <MarkerFlowDiagram
                title="HOW *FRANCHISE REALTY* LOCKS IN EVERY CORNER"
                subtitle="From highway parcel acquisition to 20-year sales-linked sublease (1956–2026)"
                nodes={[
                  { id: "land", label: "SECURE PARCEL", sub: "Buy or 20-Yr Lease" },
                  { id: "shell", label: "BUILD SHELL", sub: "80% MCD Owned" },
                  { id: "sub", label: "SUBLEASE LOT", sub: "Operator Equips" },
                  { id: "cash", label: "COLLECT RENT", sub: "$10.44B / Year", isRed: true },
                ]}
                edges={[
                  { from: "land", to: "shell", label: "Control Dirt" },
                  { from: "shell", to: "sub", label: "20-Yr Lock" },
                  { from: "sub", to: "cash", label: "Gross Cut", isRed: true },
                ]}
                layout="horizontal"
                x={88}
                y={212}
                width={1744}
                height={620}
                startFrame={2}
              />
              <SourceBadge tag="1956 → 2025" text="MCD FY2025 10-K · Franchise Arrangements (p. 14)" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_13_crane_site.mp4"
          mode="fullbleed"
          kicker="MCDONALD'S BUILDS THE RESTAURANT SHELL"
          badgeText="~80% BUILDINGS OWNED"
          badgeSub="Across consolidated markets, headquarters builds and controls the physical structure."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={395}
            y={255}
            width={255}
            height={225}
            label="SHELL OWNED BY HQ"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={323}>
            <SafeKicker label="THE LANDLORD CONTRACT · STILL RUNNING 70 YEARS LATER" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/house_key_cutout.png"
              x={124}
              y={236}
              width={660}
              height={720}
              cutoutWidth={440}
              noteColor="#FFFFFF"
              arrowColor={NBE_COLORS.red}
              startFrame={0}
              callouts={[
                {
                  fromX: 280,
                  fromY: 745,
                  toX: 340,
                  toY: 605,
                  label: "HQ Holds Lot 1!",
                  noteX: 112,
                  noteY: 758,
                  curveOffset: -26,
                  startFrame: 10,
                },
              ]}
            />
            <div style={{ position: "absolute", left: 770, top: 244, width: 1050 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.04 }}>
                70 Years Later, the Exact Same Playbook.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 22, lineHeight: 1.08 }}>
                Whether in a 1956 biography or today&apos;s audited SEC filing, the lease still comes first!
              </div>
            </div>
            <ForensicStamp
              topLabel="LEASE STRUCTURE"
              text="20-YR TERM"
              subLabel="STANDARD CONVENTIONAL FRANCHISE"
              x={770}
              y={612}
              width={520}
              rotationDeg={-3}
              startFrame={12}
            />
            <SourceBadge tag="MCD 10-K" text="Typical Conventional Franchise Term: 20 Years (p. 14)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_14_commercial_lot.mp4"
          mode="fullbleed"
          kicker="SITE SELECTION & GROUND CONTROL"
          badgeText="OWN OR MASTER-LEASE"
          badgeSub="McDonald's secures the dirt before an operator ever installs a fryer or sign."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={325}>
            <SafeKicker label="PRIMARY FILING VERIFICATION · ITEM 1 BUSINESS" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="MCDONALD'S CORP · FY2025 FORM 10-K (PAGE 14)"
              filingMeta="CONVENTIONAL FRANCHISE ARRANGEMENTS · AUDITED DISCLOSURE"
              excerptLines={[
                {
                  text: "Under a conventional franchise arrangement, the Company generally owns or secures a long-term lease on the land and building.",
                  highlightPhrase: "owns or secures a long-term lease",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "The franchisee pays for equipment, signs, seating and decor — plus ongoing property taxes and maintenance.",
                  highlightPhrase: "equipment, signs, seating and decor",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
                {
                  text: "Initial franchise term generally runs 20 years, pairing brand rights directly to the site lease.",
                },
              ]}
              marginNote="Capital & operational risk shifts onto the tenant!"
              x={150}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="SEC 10-K P. 14" text="McDonald's Corp FY2025 Annual Report" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_06_suburban_corner.mp4"
          mode="fullbleed"
          kicker="NEXT: INSIDE THE 20-YEAR LEASE STACK"
          badgeText="RISK SHIFTED DOWN"
          badgeSub="Look at how the modern contract stacks every operating cost onto your local franchisee."
          brightness={1.06}
        />
      </Sequence>

      {/* ==================== BEAT 3: bet_lease_stack (1394..2050) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_09_keys_handoff.mp4"
          mode="fullbleed"
          kicker="CONVENTIONAL 20-YEAR LEASE ANATOMY"
          badgeText="TWO HALVES OF THE LOT"
          badgeSub="McDonald's holds the land and shell while operators fund kitchen gear, taxes, and repairs."
          brightness={1.06}
        />
      </Sequence>

      {/* SCOPED 1-BET R&D PROTOTYPE — S3[1] spans 1526..1657, sampled cleanly at 60% = frame 1643 (`ch03_03_bet_lease_stack`)! */}
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={332}>
              <div style={{ position: "absolute", left: 88, top: 82 }}>
                <PropertyLeaseStackBoard width={1744} startFrame={-28} stampFrame={14} />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_11_dollar_macro.mp4"
          mode="fullbleed"
          kicker="NOT FLAT APARTMENT RENT · CHECK THE FLOOR"
          badgeText="$3.05B FIXED FLOOR"
          badgeSub="Contracted minimum rent for 2026 sits at just $3.05B — under a third of total rent!"
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="FIXED FLOOR vs ACTUAL RENT"
            unitLabel="MCD FY2025 10-K (P. 53)"
            bars={[
              { label: "2026 Fixed Minimum Floor", value: 3.05, displayValue: "$3.05B (29%)" },
              { label: "Actual FY25 Total Rent", value: 10.44, displayValue: "$10.44B", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={8}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={334}>
            <SafeKicker label="THE 20-YEAR RESPONSIBILITY SPLIT · WHO PAYS WHAT?" tone="red" />
            <PnLStatement
              filingTag="MCD FY2025 FORM 10-K · PP. 14 & 52–53"
              title="CONVENTIONAL FRANCHISE LEASE ALLOCATION"
              period="20-YEAR STANDARD CONTRACT STRUCTURE"
              valueColLabel="CONTROLLED / PAID BY"
              pctColLabel="RISK SIDE"
              rows={[
                { label: "Land Ownership / Long-Term Ground Lease", value: "MCDONALD'S HQ", pct: "LANDLORD", highlightRed: true },
                { label: "Restaurant Building Shell (~80% Owned)", value: "MCDONALD'S HQ", pct: "LANDLORD", highlightRed: true },
                { label: "Kitchen Gear, Signs, Seating & Decor", value: "FRANCHISEE", pct: "OPERATOR", indent: true },
                { label: "Property Taxes, Insurance & Site Repairs", value: "FRANCHISEE", pct: "OPERATOR", indent: true },
                { label: "Food Costs, Crew Wages & Utility Bills", value: "FRANCHISEE", pct: "OPERATOR", indent: true },
              ]}
              circleRowIndex={0}
              circleStartFrame={12}
              startFrame={-8}
              x={160}
              y={192}
              width={1580}
            />
            <SourceBadge tag="LEASE TERMS" text="MCD FY2025 Form 10-K (pp. 14, 52–53)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={335}>
            <SafeKicker label="THE $3.05B MINIMUM RENT FOOTNOTE · PAGE 53" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="MCDONALD'S CORP · FY2025 FORM 10-K (PAGE 53)"
              filingMeta="FUTURE MINIMUM RENT PAYMENTS RECEIVABLE FROM FRANCHISEES"
              excerptLines={[
                {
                  text: "Contracted minimum rent receivable for 2026: $3,045 million ($1,509M owned + $1,536M leased).",
                  highlightPhrase: "$3,045 million",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Total undiscounted future minimum lease receivables across all existing contracts: $31,451 million.",
                  highlightPhrase: "$31,451 million",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
                {
                  text: "Compare $3.05B fixed floor against $10.44B actual rent collected in FY2025 — a $7.40B gap!",
                },
              ]}
              marginNote="Where does the other $7.4B come from?!"
              x={150}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="10-K P. 53" text="Franchise Arrangements Minimum Rent Schedule" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: inflation_ratchet (2050..2739) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={341}>
              <SafeKicker label="THE $7.4 BILLION ANSWER · SALES-LINKED PERCENTAGE RENT" tone="ink" />
              <MarkerSplitBar
                title="*70.8%* OF MCDONALD&apos;S RENT FLOATS WITH SALES"
                subtitle="$3.05B contracted fixed floor (29.2%) vs ~$7.40B variable percentage rent (70.8%)"
                segments={[
                  { label: "Sales-Linked Percentage Rent (~$7.40B)", value: 70.8, displayValue: "70.8%", isRed: true },
                  { label: "Fixed Minimum Floor ($3.05B)", value: 29.2, displayValue: "29.2%" },
                ]}
                x={88}
                y={196}
                width={1744}
                height={330}
                startFrame={2}
              />
              <ForensicStamp
                topLabel="CONVENTIONAL STORE TAKE"
                text="~11.1% RENT"
                subLabel="PLUS ~4.6% ROYALTY = ~15.7% TOP LINE"
                x={88}
                y={668}
                width={610}
                rotationDeg={-2.5}
                startFrame={12}
              />
              <SourceBadge tag="RATCHET MATH" text="$10.44B / $93.76B Conv. Sales ≈ 11.1% Implied Rent" right={88} bottom={84} dark />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_03_burger_fries.mp4"
          mode="fullbleed"
          kicker="WIRED STRAIGHT INTO GROSS TOP-LINE SALES"
          badgeText="~11% RENT + ROYALTY"
          badgeSub="Across conventional locations, percentage rent pulls ~11% right off the register take."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="~11% GROSS RENT"
            sublabel="+ ~4.6% royalty on top"
            position="top-right"
            startFrame={8}
            durationFrames={98}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={343}>
            <SafeKicker label="THE INFLATION RATCHET · MENU PRICES RISE, RENT RISES" tone="red" />
            <ThermalReceipt
              header="MENU INFLATION SIMULATION"
              subHeader="WHAT HAPPENS WHEN COMBOS JUMP +20%"
              items={[
                { label: "Old Combo ($10.00) · 11% Rent", price: "$1.10 HQ" },
                { label: "Beef & Wage Inflation Hits Kitchen", price: "OWNER PAYS", muted: true },
                { label: "New Combo ($12.00) · 11% Rent", price: "$1.32 HQ", sublabel: "Automatic +20% rent lift!" },
              ]}
              footer="CHICAGO GAIN: AUTO-INDEXED DIRECTLY TO GROSS SALES"
              circleIndex={2}
              circleStartFrame={12}
              printStartFrame={-8}
              framesPerLine={4}
              x={108}
              y={186}
              width={590}
            />
            <div style={{ position: "absolute", left: 760, top: 244, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
                Built-In Inflation Escalator.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 22, lineHeight: 1.08 }}>
                Local owners raise menu prices to survive beef &amp; wage inflation — and Chicago&apos;s rent check climbs automatically!
              </div>
            </div>
            <SourceBadge tag="MECHANISM" text="Percentage rent indexed directly to gross restaurant sales" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_01_fries_scoop.mp4"
          mode="fullbleed"
          kicker="LOCAL OWNERS ABSORB INPUT INFLATION"
          badgeText="BEEF & WAGES UP"
          badgeSub="Franchisees absorb kitchen cost inflation while gross-sales rent climbs straight off the top."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={345}>
            <SafeKicker label="THE TOP-LINE ENGINE · $3B FLOOR TO $10.4B COLLECTED" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 220, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Floor Protected. Upside Uncapped.
              </div>
              <div style={{ marginTop: 34 }}>
                <SplitFlapCounterNBE
                  label="CONTRACTED FLOOR → ACTUAL FY2025 RENT"
                  fromValue="$3.05B FLOOR"
                  toValue="$10.44B RENT"
                  flipFrame={12}
                  flipDuration={14}
                  tone="red"
                  width={780}
                  fontSize={64}
                />
              </div>
            </div>
            <ForensicStamp
              topLabel="LEASE ADVANTAGE"
              text="TOP-LINE RATCHET"
              subLabel="29% FLOOR · 71% SALES UPSIDE"
              x={1245}
              y={356}
              width={560}
              rotationDeg={-3.5}
              startFrame={10}
            />
            <SourceBadge tag="CHAPTER 04 NEXT" text="Now let's bust the viral real estate myth..." right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[5].startFrame} durationInFrames={S4[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep23/broll/broll_12_cash_payout.mp4"
          mode="fullbleed"
          kicker="WAIT — DOES MCDONALD'S REALLY OWN ALL THAT DIRT?"
          badgeText="BUSTING THE VIRAL MYTH"
          badgeSub="Next: why the internet claim that McDonald's owns all 45,000 lots is half wrong."
          brightness={1.06}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
