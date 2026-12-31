import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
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

const CH04 = getEp11Chapter("ch04");
const B1 = getBeat(CH04, "brand_explosion");
const B2 = getBeat(CH04, "radius_loophole");
const B3 = getBeat(CH04, "pipeline_flywheel");

const S1 = sliceSubShots(B1, 145); // [140x5, 139]
const S2 = sliceSubShots(B2, 145); // [139, 138x10]
const S3 = sliceSubShots(B3, 145); // [136x3, 135x3]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](140) + S1[3](140) = 280
 * B2: S2[0](139) + S2[3](138) + S2[6](138) + S2[9](138) = 553
 * B3: S3[0](136) + S3[3](135) = 271
 * Total = 1104f (34.8% of 3171f).
 */
export const brollDurationFrames = 1104;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep11Ch04Why37Brands: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[7].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 26 },
    { frame: B3.startFrame + S3[2].startFrame + 12, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 809, endFrame: 827, fadeFrames: 5 },
          { startFrame: 2328, endFrame: 2346, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: brand_explosion (0..839) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_09_highway_skyline.mp4"
            mode="fullbleed"
            kicker="SAME HIGHWAY EXIT · FIVE DIFFERENT HOTEL SIGNS"
            markerNote="Courtyard, Fairfield, Residence Inn, SpringHill & AC — all Marriott."
          />
          <ContrastPenTag text="All 5 signs pay royalties to the exact same parent!" left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={412}>
            <SafeKicker label="THE BRAND MULTIPLIER · FY2025 10-K" tone="red" left={88} top={112} />
            <CutoutStage
              mode="stack-multiply"
              cutoutSrc="media/ep11/hotel_keycard_cutout.png"
              stackCount={5}
              multiplierBadge="37 FLAGS"
              cutoutWidth={420}
              x={88}
              y={150}
              width={1744}
              height={790}
              rotationDeg={-4}
            />
            <SourceBadge tag="MAR FY25 10-K" text="37 open lodging brands across Luxury, Premium & Select" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={413}>
              <SafeKicker label="GLOBAL SCALE BY TIER · MARRIOTT PORTFOLIO" tone="red" left={88} top={112} />
              <MarkerChart
                title="Why 37 Separate Flags Outgrow Single-Brand Rivals"
                subtitle="OPEN GLOBAL HOTELS BY PARENT COMPANY · FY2025 10-Ks"
                data={[
                  { label: "Host (Landlord)", value: 76, displayValue: "76" },
                  { label: "Hyatt (H)", value: 1528, displayValue: "1,528" },
                  { label: "Hilton (HLT)", value: 9158, displayValue: "9,158" },
                  { label: "Marriott (Q3 '26)", value: 10241, displayValue: "10,241", isRed: true },
                ]}
                x={140}
                y={192}
                width={1620}
                height={700}
                startFrame={0}
              />
              <SourceBadge tag="AUDITED COUNTS" text="MAR 10,241 (Q3 '26) · HLT 9,158 · H 1,528 · HST 76" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_03_downtown_skyline.mp4"
          mode="split"
          side="left"
          kicker="NOT FOR GUEST CHOICE"
          markerNote="Travelers rarely ask for 37 shades of beige carpet."
        >
          <SafeKicker label="FOLLOW THE INCENTIVE" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="OPEN MARRIOTT BRANDS" sub="Luxury, Premium, Select & Extended" accent="ink" width={490}>
              37 BRANDS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Built to sell MORE franchises on the same block!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={415}>
            <SafeKicker label="ONE COMPANY · FOUR PRICE LADDERS" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="MARRIOTT FY2025 FORM 10-K · BRAND PORTFOLIO"
              filingMeta="37 OPEN LODGING BRANDS ACROSS 145 COUNTRIES & TERRITORIES"
              excerptLines={[
                { text: "Luxury: The Ritz-Carlton, St. Regis, JW Marriott, EDITION, W Hotels, Luxury Collection." },
                { text: "Premium: Marriott Hotels, Sheraton, Westin, Autograph, Tribute, Le Méridien, Renaissance." },
                { text: "Select & Longer Stay: Courtyard, Fairfield, Residence Inn, SpringHill, AC, Moxy, citizenM.", highlightPhrase: "Courtyard, Fairfield, Residence Inn", highlightColor: "red", highlightFrame: 16 },
              ]}
              marginNote="Every gap on the street gets its own flag!"
              x={140}
              y={230}
              width={1620}
              rotationDeg={-0.5}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={416}>
            <SafeKicker label="THE CONTRACT CLAUSE IN ITEM 1A" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 254, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                SEC FORM 10-K · ITEM 1A RISK FACTORS
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                <RedPenWrap mode="underline" startFrame={14} padX={8} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>TERRITORIAL</span>
                </RedPenWrap>{" "}
                RESTRICTIONS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Why Marriott can&apos;t put two Courtyards across the street...
              </div>
            </div>
            <ForensicStamp
              topLabel="FRANCHISE LAW"
              text="RADIUS LOCK"
              subLabel="Applies to ONE brand only"
              x={1280}
              y={316}
              width={540}
              startFrame={18}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: radius_loophole (839..2358) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_02_glass_towers.mp4"
            mode="fullbleed"
            kicker="ITEM 1A · TERRITORIAL RADIUS CLAUSES"
            markerNote="A franchise contract locks a radius around ONE specific flag."
          />
          <ContrastPenTag text="Blocked from opening Courtyard #2? Open an AC Hotel!" left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={422}>
            <SafeKicker label="THE LEGAL WORKAROUND · ITEM 1A" tone="red" left={88} top={112} />
            <MarkerFlowDiagram
              title="How Brand Proliferation Defeats Radius Restrictions"
              subtitle="EVERY EXTRA BRAND UNLOCKS ANOTHER FEE CONTRACT ON THE SAME STREET"
              layout="horizontal"
              nodes={[
                { id: "c1", label: "COURTYARD #1", sub: "Radius blocks Courtyard #2" },
                { id: "flag", label: "NEW BRAND FLAG", sub: "Launch AC / Moxy / Fairfield", isRed: true },
                { id: "c2", label: "NEXT-DOOR LOT", sub: "Separate developer borrows" },
                { id: "fee", label: "2× ROYALTIES", sub: "Both pay MAR off top", isRed: true },
              ]}
              edges={[
                { from: "c1", to: "flag", label: "Bypass Clause", isRed: true },
                { from: "flag", to: "c2", label: "New License" },
                { from: "c2", to: "fee", label: "Fee Stream", isRed: true },
              ]}
              x={96}
              y={192}
              width={1720}
              height={680}
              startFrame={0}
            />
            <SourceBadge tag="MAR FY25 10-K" text="Item 1A Risk Factors: Territorial restrictions & brand overlap" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <DeskCameraCanvas
            worldWidth={2600}
            worldHeight={1480}
            keyframes={[
              { frame: 0, fx: 920, fy: 640, zoom: 1.05 },
              { frame: 60, fx: 1320, fy: 680, zoom: 0.94 },
              { frame: 130, fx: 1680, fy: 700, zoom: 1.04 },
            ]}
          >
            <div style={{ position: "absolute", left: 260, top: 380, width: 580, backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.ink}`, padding: "24px 28px", boxShadow: "0 18px 36px rgba(17,17,17,0.14)" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted }}>PARCEL A · NORTH EXIT</div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 8 }}>COURTYARD</div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.red, marginTop: 12 }}>3-MILE RADIUS LOCKED</div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 34, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 8 }}>Owner A pays franchise fees.</div>
            </div>

            <div style={{ position: "absolute", left: 960, top: 340, width: 580, backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.red}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "24px 28px", boxShadow: "0 20px 42px rgba(17,17,17,0.18)" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red }}>PARCEL B · ACROSS STREET</div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 700, color: NBE_COLORS.red, marginTop: 8 }}>FAIRFIELD / AC</div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 12 }}>DIFFERENT BRAND = ALLOWED</div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 34, fontWeight: 700, color: NBE_COLORS.red, marginTop: 8 }}>Owner B pays Marriott too!</div>
            </div>

            <div style={{ position: "absolute", left: 1660, top: 380, width: 580, backgroundColor: NBE_COLORS.ink, border: `4px solid ${NBE_COLORS.red}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "24px 28px", boxShadow: "0 20px 42px rgba(17,17,17,0.26)" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(255,255,255,0.75)" }}>PARCEL C · SAME BLOCK</div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 700, color: "#FFFFFF", marginTop: 8 }}>RESIDENCE INN</div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: NBE_COLORS.red, marginTop: 12 }}>EXTENDED STAY FLAG</div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 34, fontWeight: 700, color: "#FFFFFF", marginTop: 8 }}>3 owners compete. MAR wins all 3.</div>
            </div>
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_04_resort_towers.mp4"
          mode="split"
          side="right"
          kicker="BUY THE LOGO — NEVER THE REAL ESTATE"
          markerNote="Look at Marriott's 2025 citizenM acquisition."
        >
          <SafeKicker label="2025 IP ACQUISITION" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="CITIZENM BRAND DEAL · 2025" sub="Zero buildings bought — pure IP" accent="red" width={490}>
              $350M IP
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Bought the flag & contracts — skipped the concrete!" left={88} bottom={124} fontSize={35} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={425}>
            <SafeKicker label="ASSET-LIGHT M&A IN ACTION · FY2025 10-K" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="MARRIOTT FY2025 FORM 10-K & Q3 2026 10-Q · M&A LEDGER"
              filingMeta="BUYING TRADEMARKS WHILE DUMPING PHYSICAL REAL ESTATE"
              excerptLines={[
                { text: "2025 citizenM transaction: Marriott paid $350M strictly for brand IP and franchise agreements.", highlightPhrase: "$350M strictly for brand IP", highlightColor: "red", highlightFrame: 12 },
                { text: "The seller kept the physical hotels — signing long-term franchise agreements to pay Marriott fees." },
                { text: "Meanwhile in Q3 2026, Marriott listed Sheraton Grand Chicago ($212M) as held-for-sale.", highlightPhrase: "$212M) as held-for-sale", highlightColor: "red", highlightFrame: 28 },
              ]}
              marginNote="Buy logos, sell bricks — textbook asset-light!"
              x={140}
              y={230}
              width={1620}
              rotationDeg={0.5}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={426}>
            <SafeKicker label="PURE IP vs. BRICKS · 2025–2026 DEALS" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="CITIZENM BRAND IP ACQUIRED (2025)"
              leftValue={350}
              leftPrefix="$"
              leftSuffix="M"
              leftDecimals={0}
              leftSub="Trademarks + franchise pipeline · 0 buildings"
              unitCount={36}
              unitShape="card"
              rightEyebrow="SHERATON CHICAGO HELD-FOR-SALE"
              rightStat="$212M"
              rightSub="Selling off physical brick assets to stay <1% owned"
              rightCutoutSrc="media/ep11/hotel_facade_cutout.png"
              startFrame={4}
              slamFrame={24}
              x={88}
              y={180}
              width={1744}
              height={760}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_06_construction_crane.mp4"
          mode="split"
          side="left"
          kicker="CONVERSION BRANDS = INSTANT FLAGS"
          markerNote="Soft brands let independent owners plug into Bonvoy overnight."
        >
          <SafeKicker label="NO NEW CONSTRUCTION NEEDED" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="SOFT BRAND CONVERSIONS" sub="Autograph · Tribute · Series" accent="ink" width={490}>
              PLUG &amp; PAY
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Flip a boutique hotel onto Bonvoy in weeks!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={428}>
            <SafeKicker label="CONVERSION STRATEGY · MAR FY2025 10-K" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="SOFT-BRAND PLAYBOOK"
              subHeader="CONVERTING EXISTING HOTELS"
              items={[
                { label: "New Ground-Up Hotel Build", price: "3–5 YEARS" },
                { label: "Conversion onto Soft Brand", price: "MONTHS" },
                { label: "Marriott Construction Loan", price: "$0" },
                { label: "New Franchise Royalty Stream", price: "DAY ONE" },
              ]}
              circleIndex={3}
              circleStartFrame={20}
              footer="SOURCE: MAR FY2025 10-K · CONVERSION BRANDS"
              x={540}
              y={180}
              width={840}
              rotationDeg={-1.0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={429}>
            <SafeKicker label="WHO ACTUALLY BUYS THE FRANCHISE?" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 254, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.85)" }}>
                THE REAL CUSTOMER ISN&apos;T JUST THE GUEST
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                37 FLAGS FOR DEVELOPERS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Every brand is a legal SKU to license one more street corner.
              </div>
            </div>
            <ForensicStamp
              topLabel="B2B MODEL"
              text="SELL THE SIGN"
              subLabel="Owners borrow · MAR collects"
              x={1280}
              y={316}
              width={540}
              startFrame={16}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[9].startFrame} durationInFrames={S2[9].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_09_highway_skyline.mp4"
          mode="fullbleed"
          kicker="LOOK AT THE RESULTING PIPELINE"
          markerNote="4,100 future hotels already signed — almost zero corporate capital."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[10].startFrame} durationInFrames={S2[10].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={431}>
            <SafeKicker label="PIPELINE SCALE · FY2025 10-K" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="MARRIOTT FY2025 FORM 10-K · DEVELOPMENT PIPELINE"
              filingMeta="FUTURE FEE GROWTH FUNDED BY OUTSIDE LANDLORDS"
              excerptLines={[
                { text: "Development pipeline stood at ~4,100 properties (~610,000 rooms) at FY2025 year-end.", highlightPhrase: "~4,100 properties", highlightColor: "red", highlightFrame: 12 },
                { text: "Over 265,000 rooms were actively under construction — funded by third-party developers.", highlightPhrase: "265,000 rooms", highlightColor: "red", highlightFrame: 24 },
                { text: "Nearly all pipeline hotels enter under 20-to-30-year franchise or management contracts." },
              ]}
              marginNote="Growth without building debt!"
              x={140}
              y={230}
              width={1620}
              rotationDeg={-0.4}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: pipeline_flywheel (2358..3171) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_06_construction_crane.mp4"
            mode="fullbleed"
            kicker="4,100 PIPELINE HOTELS · 265K UNDER CONSTRUCTION"
            markerNote="Developers sign construction loans — Marriott books 20-year fees."
          />
          <ContrastPenTag text="4,100 new tollbooths — funded by someone else!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={432}>
            <SafeKicker label="WHO PAYS THE ~414,000 HOTEL WORKERS?" tone="red" left={88} top={112} />
            <MarkerSplitBar
              title="Even Payroll Sits Mostly on Hotel Owners"
              subtitle="MARRIOTT FY2025 FORM 10-K · ~414,000 MANAGED ASSOCIATES"
              segments={[
                { label: "Owner-Employed Staff (266K)", value: 266, displayValue: "64.3%" },
                { label: "Marriott-Employed (148K · Reimbursed)", value: 148, displayValue: "35.7%", isRed: true },
              ]}
              x={120}
              y={270}
              width={1680}
              height={420}
              startFrame={0}
            />
            <ContrastPenTag text="Even Marriott's 148K hotel staff get reimbursed by owners!" left={120} bottom={122} fontSize={38} />
            <SourceBadge tag="MAR FY25 10-K" text="Item 1 Human Capital · ~414K total managed associates" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={433}>
            <SafeKicker label="THE ZERO-BRICK FLYWHEEL" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 254, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                WHY DEVELOPERS STILL PAY THE TOLL
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                THE{" "}
                <RedPenWrap mode="circle" startFrame={14} padX={16} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>BONVOY</span>
                </RedPenWrap>{" "}
                MAGNET
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Banks lend cheaper to hotels plugged into 228M+ loyalty members.
              </div>
            </div>
            <ForensicStamp
              topLabel="NEXT CHAPTER"
              text="3D MACHINE"
              subLabel="Inside the $9.40B float"
              x={1280}
              y={316}
              width={540}
              startFrame={18}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_04_resort_towers.mp4"
          mode="split"
          side="right"
          kicker="FINANCING GATEKEEPER"
          markerNote="No global flag? Good luck getting a cheap construction loan."
        >
          <SafeKicker label="LENDER REQUIREMENT" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="FUTURE HOTEL PIPELINE" sub="Signed without Marriott debt" accent="red" width={490}>
              4,100 MORE
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Next: step inside the 3D loyalty vault!" left={88} bottom={124} fontSize={38} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={435}>
            <SafeKicker label="THE SCALE LOOP · KEYCARD ANATOMY" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep11/hotel_keycard_cutout.png"
              cutoutWidth={490}
              x={88}
              y={165}
              width={1744}
              height={790}
              rotationDeg={-3}
              callouts={[
                { fromX: 430, fromY: 220, toX: 680, toY: 280, label: "37 BRAND FLAGS", noteX: 120, noteY: 165, startFrame: 8 },
                { fromX: 1320, fromY: 240, toX: 1050, toY: 310, label: "4,100 PIPELINE HOTELS", noteX: 1130, noteY: 165, startFrame: 18 },
                { fromX: 1310, fromY: 590, toX: 1030, toY: 520, label: "$9.40B LOYALTY FLOAT", noteX: 1120, noteY: 575, startFrame: 28 },
              ]}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={436}>
            <SafeKicker label="STEP INSIDE THE MACHINE" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="WHY 37 BRANDS WORK"
              subHeader="CHAPTER 4 FORENSIC SUMMARY"
              items={[
                { label: "Territorial Radius Clause", price: "1 FLAG LOCK" },
                { label: "Launch / Buy Extra Flags", price: "37 BRANDS" },
                { label: "citizenM 2025 IP Deal", price: "$350M (0 BLDGS)" },
                { label: "Signed Pipeline Hotels", price: "~4,100" },
              ]}
              circleIndex={3}
              circleStartFrame={18}
              footer="NEXT: 3D AUDIT OF THE $9.40B BONVOY POINTS BANK"
              x={540}
              y={180}
              width={840}
              rotationDeg={1.0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
