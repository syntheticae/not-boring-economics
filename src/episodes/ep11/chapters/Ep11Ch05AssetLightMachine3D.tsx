import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { HotelFranchiseDiorama } from "../../../components/nbe/HotelFranchiseDiorama";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  antiFreezeMotion,
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  SafeKicker,
  SourceBadge,
} from "../components/ep11Ui";
import { buildBeatSfx, getBeat, getEp11Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp11Chapter("ch05");
const B1 = getBeat(CH05, "brick_vs_flag");
const B2 = getBeat(CH05, "loyalty_bank");

const S1 = sliceSubShots(B1, 145); // [126, 126, 126, 126, 126, 125, 125]
const S2 = sliceSubShots(B2, 145); // [127x8]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](126) + S1[4](126) = 252
 * B2: S2[0](127) + S2[3](127) + S2[7](127) = 381
 * Total = 633f (33.4% of 1896f).
 */
export const brollDurationFrames = 633;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep11Ch05AssetLightMachine3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 26 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[6].startFrame + 12, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[{ startFrame: 850, endFrame: 868, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: diorama_brick_vs_flag (0..880) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_02_glass_towers.mp4"
            mode="fullbleed"
            kicker="STEP INSIDE THE TWO-TIER MACHINE"
            markerNote="Put the concrete landlord and the hollow brand flag side by side."
          />
          <ContrastPenTag text="One lobby — two wildly different balance sheets!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      {/* 3D Diorama 1: Brick Hotel Tower vs. Hollow Timber-Propped Brand Flag (starts at 126f) */}
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <HotelFranchiseDiorama
            mode="brick_vs_flag"
            title="Inside the Zero-Brick Hotel Machine"
            subtitle="LANDLORD OWNS CONCRETE ($10.64B PP&E) · MARRIOTT OWNS THE FLAG (59.3% FEE MARGIN)"
            startFrame={0}
            sweepDurationFrames={126}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={513}>
            <SafeKicker label="THE TWO SIDES OF ONE LOBBY" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="WHO OWNS WHAT INSIDE?"
              subHeader="FY2025 SEC 10-K SPLIT"
              items={[
                { label: "Concrete, Roof & Mortgage", price: "LANDLORD" },
                { label: "Renovations ($644M at HST)", price: "LANDLORD" },
                { label: "Brand Flag & Booking App", price: "MARRIOTT" },
                { label: "Off-the-Top Fee Royalties", price: "MARRIOTT" },
              ]}
              circleIndex={3}
              circleStartFrame={18}
              footer="MARRIOTT SCALES WITHOUT ADDING BUILDING DEBT"
              x={540}
              y={180}
              width={840}
              rotationDeg={-1.1}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <HotelFranchiseDiorama
          mode="brick_vs_flag"
          title="Royalties Siphon Off Top-Line Revenue"
          subtitle="MARRIOTT COLLECTS $5.44B IN GROSS FEES BEFORE LANDLORD PROFIT"
          startFrame={-80}
          sweepDurationFrames={210}
          zoomScale={1.06}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_08_dollar_bills.mp4"
          mode="split"
          side="left"
          kicker="ZERO-INTEREST CASH FLOAT"
          markerNote="And sitting inside the machine is a $9.40B hidden cash bank."
        >
          <SafeKicker label="HIDDEN BALANCE SHEET FUEL" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="LOYALTY + DEFERRED REV" sub="Collected years before redemption" accent="red" width={490}>
              $9.40B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="$7.99B loyalty + $1.41B deferred rev!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={516}>
            <SafeKicker label="MARRIOTT FY2025 BALANCE SHEET · FLOAT AUDIT" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="MARRIOTT INTERNATIONAL · FY2025 BALANCE SHEET"
              filingMeta="SEC ACCESSION 0001048286-26-000007 · LIABILITIES"
              excerptLines={[
                { text: "Liability for guest loyalty program (current + noncurrent): $7,992 million.", highlightPhrase: "$7,992 million", highlightColor: "red", highlightFrame: 12 },
                { text: "Deferred revenue across franchise & credit-card agreements: $1,409 million.", highlightPhrase: "$1,409 million", highlightColor: "red", highlightFrame: 24 },
                { text: "Combined upfront cash float: $9.40 billion — 4.8× larger than Marriott's physical PP&E." },
              ]}
              marginNote="Banks pay cash today — guests redeem years later!"
              x={140}
              y={230}
              width={1620}
              rotationDeg={0.5}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={517}>
            <SafeKicker label="THE HIDDEN POINTS BANK" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 254, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                $7.99B LOYALTY + $1.41B DEFERRED REVENUE
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                <RedPenWrap mode="circle" startFrame={14} padX={16} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>$9.40B</span>
                </RedPenWrap>{" "}
                UPFRONT FLOAT
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Chase &amp; Amex buy Bonvoy points in cash every time you swipe.
              </div>
            </div>
            <ForensicStamp
              topLabel="BONVOY ENGINE"
              text="POINTS BANK"
              subLabel="228M+ loyalty members (IR)"
              x={1280}
              y={316}
              width={540}
              startFrame={18}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: diorama_loyalty_bank (880..1896) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_07_credit_card.mp4"
            mode="fullbleed"
            kicker="CO-BRAND CREDIT CARD MACHINE"
            markerNote="Every grocery & coffee swipe feeds Marriott's royalty machine."
          />
          <ContrastPenTag text="Chase & Amex card fees jumped +$200M in 9M 2026!" left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      {/* 3D Diorama 2: 37 Brand Flags → $9.40B Bonvoy Vault + Co-Brand Card (starts at 1007f) */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <HotelFranchiseDiorama
            mode="bonvoy_float"
            title="The $9.40 Billion Bonvoy Loyalty Bank"
            subtitle="37 FLAGS + CO-BRAND CREDIT CARDS FUNNEL UPFRONT CASH INTO MARRIOTT"
            startFrame={0}
            sweepDurationFrames={127}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={523}>
            <SafeKicker label="CO-BRAND CREDIT CARD FEE SURGE · 10-K & 10-Q" tone="red" left={88} top={112} />
            <MarkerChart
              title="Incremental Co-Brand Credit Card Fee Jumps ($M)"
              subtitle="RENEWED CHASE & AMEX AGREEMENTS · AUDITED MARRIOTT FILINGS"
              data={[
                { label: "FY2025 YoY Card Jump", value: 105, displayValue: "+$105M" },
                { label: "9M 2026 YoY Card Jump", value: 200, displayValue: "+$200M", isRed: true },
              ]}
              x={220}
              y={192}
              width={1480}
              height={700}
              startFrame={-28}
            />
            <SourceBadge tag="MAR 10-K & Q3 '26 10-Q" text="High-margin credit card branding fees scale independently of occupancy" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_05_hotel_pool.mp4"
          mode="split"
          side="right"
          kicker="LOYALTY LOCKS IN DEVELOPERS"
          markerNote="Why won't hotel owners just drop the Marriott flag?"
        >
          <SafeKicker label="THE NETWORK MOAT" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="MARRIOTT BONVOY (IR)" sub="Loyalty moat landlords need" accent="ink" width={490}>
              228M+
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Drop the sign → lose corporate travelers overnight." left={88} bottom={124} fontSize={35} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={525}>
            <SafeKicker label="THE SELF-REINFORCING POINTS LOOP" tone="red" left={88} top={112} />
            <MarkerFlowDiagram
              title="How the Bonvoy Credit-Card Loop Compounds Without Bricks"
              subtitle="BANKS BUY POINTS → GUESTS FILL ROOMS → LANDLORDS SIGN NEW FLAGS"
              layout="loop"
              nodes={[
                { id: "swipe", label: "CARD SWIPES", sub: "Chase & Amex pay MAR" },
                { id: "float", label: "$9.40B FLOAT", sub: "Cash sits upfront", isRed: true },
                { id: "book", label: "GUEST BOOKS", sub: "228M+ Bonvoy demand" },
                { id: "sign", label: "OWNER SIGNS", sub: "4,100 pipeline hotels", isRed: true },
              ]}
              edges={[
                { from: "swipe", to: "float", label: "Cash Upfront", isRed: true },
                { from: "float", to: "book", label: "Points Earned" },
                { from: "book", to: "sign", label: "High ADR" },
                { from: "sign", to: "swipe", label: "More Flags", isRed: true },
              ]}
              x={110}
              y={184}
              width={1700}
              height={700}
              startFrame={0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <HotelFranchiseDiorama
          mode="bonvoy_float"
          title="Zero-Brick Scale · Maximum Cash Yield"
          subtitle="PURE INTANGIBLE PLATFORM SITTING ATOP THIRD-PARTY MORTGAGES"
          startFrame={-84}
          sweepDurationFrames={210}
          zoomScale={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={527}>
            <SafeKicker label="WAIT — CHECK THE BOTTOM LINE" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 254, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.85)" }}>
                IF THIS MACHINE PRINTS $3.21B CASH FLOW...
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                WHY IS EQUITY NEGATIVE?
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Marriott -$3.77B. Hilton -$5.39B. Open Chapter 6.
              </div>
            </div>
            <ForensicStamp
              topLabel="NEXT AUDIT"
              text="-$3.77B EQUITY"
              subLabel="Buybacks & hidden risks"
              x={1280}
              y={316}
              width={540}
              startFrame={16}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_03_downtown_skyline.mp4"
            mode="fullbleed"
            kicker="NEXT: NEGATIVE EQUITY & PEER AUDIT"
            markerNote="Let's audit MAR, HLT, H & HST side by side."
          />
          <ContrastPenTag text="How profitable giants erase accounting net worth →" left={88} bottom={124} fontSize={42} />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
