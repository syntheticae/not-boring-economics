import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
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

const CH01 = getEp11Chapter("ch01");
const B1 = getBeat(CH01, "keycard_hook");
const B2 = getBeat(CH01, "receipt_split");
const B3 = getBeat(CH01, "central_paradox");

const S1 = sliceSubShots(B1, 145); // [143, 143, 142, 142, 142]
const S2 = sliceSubShots(B2, 145); // [137, 137, 136, 136, 136]
const S3 = sliceSubShots(B3, 145); // [133, 133, 133, 133, 133, 132, 132]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](143) + S1[3](142) = 285
 * B2: S2[0](137) + S2[3](136) = 273
 * B3: S3[0](133) + S3[3](133) + S3[6](132) = 398
 * Total = 956f (41.2% of 2323f).
 */
export const brollDurationFrames = 956;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

/** Opening Archetype: LiveWarehouseReceiptHook — sunlit hotel room + live audited folio slab in 0–5s. */
const LiveKeycardReceiptHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardP = spring({ frame, fps, config: { damping: 14, stiffness: 215, mass: 0.78 } });
  const rightP = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 12, stiffness: 250, mass: 0.72 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 236,
        display: "grid",
        gridTemplateColumns: "1.12fr 0.88fr",
        gap: 38,
        zIndex: 32,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(253,253,251,0.97)",
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `12px solid ${NBE_COLORS.red}`,
          padding: "28px 36px 32px 36px",
          boxShadow: "0 26px 52px rgba(17,17,17,0.34)",
          transform: `translateY(${((1 - cardP) * 32).toFixed(1)}px) rotate(-0.8deg)`,
          opacity: Math.min(1, cardP * 1.6),
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: NBE_COLORS.muted }}>
          MARRIOTT INTERNATIONAL · Q3 2026 FORM 10-Q
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 112, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 18 }}>
          10,241 HOTELS
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.red, marginTop: 16 }}>
          37+ global brands across 145 countries...
        </div>
      </div>

      <div
        style={{
          backgroundColor: "rgba(17,17,17,0.94)",
          border: `4px solid ${NBE_COLORS.red}`,
          borderTop: `12px solid ${NBE_COLORS.red}`,
          padding: "28px 34px 30px 34px",
          boxShadow: "0 26px 52px rgba(17,17,17,0.44)",
          transform: `translateY(${((1 - rightP) * 34).toFixed(1)}px) rotate(1.0deg)`,
          opacity: Math.min(1, rightP * 1.6),
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          gap: 26,
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: "rgba(255,255,255,0.84)" }}>
          ACTUALLY OWNED OR LEASED
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 100, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, paddingTop: 10, paddingBottom: 6 }}>
          <RedPenWrap mode="circle" startFrame={12} padX={16} padY={8} color={NBE_COLORS.red}>
            <span style={{ color: NBE_COLORS.red }}>0.49%</span>
          </RedPenWrap>{" "}
          (50)
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 40, fontWeight: 700, color: "#FFFFFF" }}>
          Less than half of one percent!
        </div>
      </div>
    </div>
  );
};

export const Ep11Ch01ColdOpen: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.24, durationFrames: 36 },
    { frame: 18, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 26 },
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B3.startFrame + S3[2].startFrame + 14, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc={CH01.bgmSrc}
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 682, endFrame: 700, fadeFrames: 5 },
          { startFrame: 1364, endFrame: 1382, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: keycard_hook (0..712) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_01_hotel_room.mp4"
            mode="fullbleed"
            kicker="LIVE RECEIPT AUDIT · TRACK 1 SEC 10-Q"
            markerNote="The sign says Marriott — the deed says someone else."
          />
          <LiveKeycardReceiptHook />
          <SourceBadge tag="SEC FORM 10-Q" text="Marriott International · Q3 Ended Sep 30, 2026" right={88} bottom={44} dark />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={111}>
            <SafeKicker label="MARRIOTT SYSTEM PROPERTY COUNT · Q3 2026" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="MARRIOTT PROPERTY LEDGER"
              subHeader="SEC FORM 10-Q (SEP 30, 2026)"
              items={[
                { label: "Total Global Properties", price: "10,241" },
                { label: "Total Guest Rooms", price: "1,833,801" },
                { label: "Franchised / Managed (99.5%)", price: "10,191" },
                { label: "Owned or Leased by MAR", price: "50 (0.49%)" },
              ]}
              circleIndex={3}
              circleStartFrame={24}
              footer="SOURCE: MAR Q3 2026 FORM 10-Q"
              x={140}
              y={196}
              width={660}
              rotationDeg={-1.4}
            />
            <div style={{ position: "absolute", right: 130, top: 230, width: 620, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Img
                src={staticFile("media/ep11/hotel_keycard_cutout.png")}
                style={{ width: 470, filter: "drop-shadow(0 24px 36px rgba(17,17,17,0.22))" }}
              />
              <ContrastPenTag text="Corporate owns the keycard — not the walls." bottom={-18} fontSize={36} tone="ink" />
            </div>
            <SourceBadge tag="AUDITED COUNT" text="50 owned/leased (13,340 rooms) out of 10,241 properties" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <DarkLedgerGrid />
            <MotionHold seed={113}>
              <SafeKicker label="THE HOLLOW FACADE" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 100, top: 252, width: 1080 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                  WORLD&apos;S LARGEST HOTEL COMPANY
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 126, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                  99.5% OWNED BY{" "}
                  <RedPenWrap mode="underline" startFrame={14} padX={8} padY={10} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>OTHERS</span>
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                  REITs, pension funds &amp; private developers hold the deeds.
                </div>
              </div>
              <ForensicStamp
                topLabel="SEC FORM 10-Q"
                text="0.49% OWNED"
                subLabel="Just 50 properties worldwide"
                x={1280}
                y={316}
                width={540}
                startFrame={18}
                rotationDeg={-3}
              />
              <SourceBadge tag="TRACK 1 FORENSICS" text="MAR Q3 2026 Form 10-Q · Property Table" right={88} bottom={44} dark />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_04_resort_towers.mp4"
          mode="split"
          side="left"
          kicker="RITZ-CARLTON TO COURTYARD"
          markerNote="Luxury resorts & highway motels — same zero-brick playbook."
        >
          <SafeKicker label="THE OWNERSHIP RATIO" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="MARRIOTT OWNED OR LEASED" sub="Out of 10,241 hotels globally" accent="red" width={490}>
              50 OF 10K
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Less than half of 1%!" left={88} bottom={124} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={115}>
            <SafeKicker label="PRIMARY FILING EVIDENCE · MAR FORM 10-Q" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="MARRIOTT INTERNATIONAL, INC. · SEC FORM 10-Q"
              filingMeta="QUARTER ENDED SEPTEMBER 30, 2026 · ACCESSION 0001048286-26-000043"
              excerptLines={[
                { text: "Systemwide footprint reached 10,241 properties (1,833,801 rooms) across 145 countries.", highlightPhrase: "10,241 properties", highlightColor: "red", highlightFrame: 12 },
                { text: "Company owned or leased lodging totaled just 50 properties (13,340 rooms) — 0.49%.", highlightPhrase: "50 properties", highlightColor: "red", highlightFrame: 26 },
                { text: "Year-end FY2025: 7,644 franchised, 1,966 managed, 144 residential, only 51 owned/leased." },
              ]}
              marginNote="They run the empire without owning the real estate!"
              x={140}
              y={230}
              width={1620}
              rotationDeg={-0.6}
            />
            <SourceBadge tag="SEC EDGAR" text="MAR Q3 2026 10-Q & FY2025 Form 10-K Item 1" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: receipt_split (712..1394) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_05_hotel_pool.mp4"
            mode="fullbleed"
            kicker="CHECKOUT FOLIO · U.S. & CANADA SYSTEMWIDE ADR"
            markerNote="$190.33 a night — where does every dollar actually go?"
          />
          <ContrastPenTag text="Avg nightly rate: $190.33 (FY2025 10-K)" left={88} bottom={124} fontSize={44} tone="red" />
          <SourceBadge tag="MAR FY25 10-K" text="U.S. & Canada ADR $190.33 · Occupancy 69.5% · RevPAR $132.35" right={88} bottom={44} dark />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={122}>
              <SafeKicker label="FY2025 SYSTEM BREAKDOWN · 9,805 PROPERTIES" tone="red" left={88} top={112} />
              <MarkerSplitBar
                title="Who Actually Owns Marriott's 9,805 Hotels?"
                subtitle="MARRIOTT FY2025 FORM 10-K · YEAR-END PORTFOLIO MIX"
                segments={[
                  { label: "Franchised (7,644)", value: 7644, displayValue: "78.0%" },
                  { label: "Managed (1,966)", value: 1966, displayValue: "20.1%" },
                  { label: "Res. (144)", value: 144, displayValue: "1.4%" },
                  { label: "Owned (51)", value: 51, displayValue: "0.5%", isRed: true },
                ]}
                x={120}
                y={270}
                width={1680}
                height={420}
                startFrame={0}
              />
              <ContrastPenTag text="That sliver on the right is ALL 51 owned/leased buildings." left={120} bottom={122} fontSize={40} />
              <SourceBadge tag="MAR FY25 10-K" text="Item 1 Property Table · 7,644 Franchised + 1,966 Managed" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={123}>
            <SafeKicker label="ANATOMY OF AN ASSET-LIGHT HOTEL" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep11/hotel_facade_cutout.png"
              cutoutWidth={540}
              x={88}
              y={165}
              width={1744}
              height={790}
              rotationDeg={-1}
              callouts={[
                { fromX: 440, fromY: 220, toX: 660, toY: 270, label: "BRAND LOGO & BOOKING APP", noteX: 110, noteY: 165, startFrame: 8 },
                { fromX: 1290, fromY: 250, toX: 1050, toY: 320, label: "HOLLOW — NO CONCRETE OWNED", noteX: 1120, noteY: 165, startFrame: 18 },
                { fromX: 1280, fromY: 610, toX: 1040, toY: 540, label: "OUTSIDE LANDLORD'S MORTGAGE", noteX: 1090, noteY: 590, startFrame: 28 },
              ]}
            />
            <SourceBadge tag="BUSINESS MODEL" text="Brand IP + Loyalty Engine vs. Physical Real Estate" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_07_credit_card.mp4"
          mode="split"
          side="right"
          kicker="ONE SWIPE · TWO DIFFERENT COMPANIES"
          markerNote="Your credit card swipe immediately splits into two ledgers."
        >
          <SafeKicker label="THE FRONT-DESK SPLIT" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="GROSS FEE REVENUE · FY2025" sub="Collected straight off the top" accent="ink" width={490}>
              $5.44B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Royalties paid BEFORE owner profits!" left={88} bottom={124} fontSize={38} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={125}>
            <SafeKicker label="CHECKOUT PRIORITY WATERFALL" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="GUEST FOLIO SPLIT ORDER"
              subHeader="WHO GETS PAID FIRST?"
              items={[
                { label: "1. Franchise & Mgmt Royalties", price: "MARRIOTT" },
                { label: "2. Bonvoy Points & System Fee", price: "MARRIOTT" },
                { label: "3. Staff, Roof, Taxes & Debt", price: "LANDLORD" },
                { label: "4. Leftover Net Hotel Profit", price: "LANDLORD" },
              ]}
              circleIndex={0}
              circleStartFrame={20}
              footer="SOURCE: MAR FY2025 10-K ITEM 1 & ITEM 7"
              x={560}
              y={186}
              width={800}
              rotationDeg={1.2}
            />
            <SourceBadge tag="FEE PRIORITY" text="Franchise fees attach to gross room revenue, not profit" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: central_paradox (1394..2323) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_03_downtown_skyline.mp4"
            mode="fullbleed"
            kicker="THE BALANCE SHEET PARADOX"
            markerNote="10,000 skyline towers — yet tiny physical real estate."
          />
          <ContrastPenTag text="How does a $26B giant own fewer bricks than a 76-hotel REIT?" left={88} bottom={124} fontSize={42} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={132}>
              <SafeKicker label="NET PROPERTY & EQUIPMENT · FY2025 10-Ks" tone="red" left={88} top={112} />
              <MarkerChart
                title="Physical Real Estate on the Balance Sheet ($B)"
                subtitle="MARRIOTT (9,805 HOTELS) vs. HOST HOTELS (76 HOTELS) · FY2025"
                data={[
                  { label: "Hilton (9,158)", value: 0.68, displayValue: "$0.68B" },
                  { label: "Hyatt (1,528)", value: 1.58, displayValue: "$1.58B" },
                  { label: "Marriott (9,805)", value: 1.95, displayValue: "$1.95B" },
                  { label: "Host Hotels (76)", value: 10.64, displayValue: "$10.64B", isRed: true },
                ]}
                x={140}
                y={192}
                width={1620}
                height={700}
                startFrame={0}
              />
              <SourceBadge tag="4 AUDITED 10-Ks" text="Host Hotels carries 5.4× more real estate than Marriott" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={133}>
            <SafeKicker label="THE FOUR-FILING PUZZLE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                MARRIOTT FY2025 AUDITED NUMBERS
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                $26.2B REV ·{" "}
                <RedPenWrap mode="circle" startFrame={16} padX={16} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>59.3%</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Ex-reimbursement operating margin — and -$3.77B book equity.
              </div>
            </div>
            <ForensicStamp
              topLabel="EX-REIMB. ENGINE"
              text="59.3% MARGIN"
              subLabel="vs. 14.0% at Host Hotels"
              x={1280}
              y={316}
              width={540}
              startFrame={18}
              rotationDeg={-3}
            />
            <SourceBadge tag="MAR FY25 10-K" text="Operating Income $4,141M / Ex-Reimb Revenue $6,982M" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_08_dollar_bills.mp4"
          mode="split"
          side="left"
          kicker="NEGATIVE NET WORTH ON PAPER"
          markerNote="A $26B giant with -$3.77B stockholders' deficit."
        >
          <SafeKicker label="BALANCE SHEET SHOCK" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="MAR STOCKHOLDERS' DEFICIT" sub="Not broke — engineered by buybacks" accent="red" width={490}>
              -$3.77B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Hilton is even deeper at -$5.39B!" left={88} bottom={124} fontSize={38} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={135}>
            <SafeKicker label="TODAY'S FORENSIC AUDIT · 4 PUBLIC FILINGS" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="SEC EDGAR TRACK 1 AUDIT DOSSIER"
              filingMeta="FOUR AUDITED FY2025 FORM 10-Ks + MAR Q3 2026 10-Q"
              excerptLines={[
                { text: "1. Marriott (MAR) — 10,241 hotels, 50 owned (0.49%), 59.3% ex-reimb margin, -$3.77B equity.", highlightPhrase: "59.3% ex-reimb margin", highlightColor: "red", highlightFrame: 10 },
                { text: "2. Host Hotels (HST) — 1993 spinoff landlord: 76 hotels, $10.64B PP&E, 14.0% op margin.", highlightPhrase: "$10.64B PP&E", highlightColor: "red", highlightFrame: 22 },
                { text: "3. Hilton (HLT) & Hyatt (H) — 0 wholly-owned hotels at HLT (-$5.39B equity) vs H -$52M loss." },
              ]}
              marginNote="Every single number verified straight from EDGAR."
              x={140}
              y={224}
              width={1620}
              rotationDeg={0.5}
            />
            <SourceBadge tag="PRIMARY SOURCES" text="MAR · HLT · H · HST Audited SEC Filings" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={136}>
            <SafeKicker label="THE FRANCHISE TOLLBOOTH" tone="red" left={88} top={112} />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep11/hotel_keycard_cutout.png"
              backgroundWord="TOLLBOOTH"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={520}
              x={88}
              y={140}
              width={1744}
              height={800}
              rotationDeg={-6}
            />
            <SourceBadge tag="ASSET-LIGHT MACHINE" text="It started with a radical 1993 corporate split" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_02_glass_towers.mp4"
            mode="fullbleed"
            kicker="NEXT: PROJECT CHARIOT (1993)"
            markerNote="First — rewind to the 1992 debt crisis that invented this."
          />
          <ContrastPenTag text="How one CFO cleaved Marriott in half..." left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
