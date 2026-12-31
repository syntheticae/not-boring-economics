import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { AlphabetCashDiorama } from "../../../components/nbe/AlphabetCashDiorama";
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
} from "../components/ep08Ui";
import { buildBeatSfx, getBeat, getEp08Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp08Chapter("ch05");
const B1 = getBeat(CH05, "diorama_3d"); // 0..917
const B2 = getBeat(CH05, "waymo_clause"); // 917..2302
const B3 = getBeat(CH05, "gfiber_shed"); // 2302..2937

const S1 = sliceSubShots(B1, 145); // [131×7]
const S2 = sliceSubShots(B2, 145); // [139×5, 138×5]
const S3 = sliceSubShots(B3, 145); // [127×5]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[1](131) + S1[4](131) = 262
 * B2: S2[0](139) + S2[4](139) + S2[7](138) = 416
 * B3: S3[0](127) + S3[3](127) = 254
 * Total = 932f (31.7% of 2937f).
 */
export const brollDurationFrames = 932;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep08Ch05WaymoCutLoose3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: 8, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 36 },
    { frame: B1.startFrame + S1[2].startFrame + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.3, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 20 },
    { frame: B2.startFrame + S2[1].startFrame + 22, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[5].startFrame + 14, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 880, endFrame: 898, fadeFrames: 5 },
          { startFrame: 2266, endFrame: 2284, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: diorama_3d (0..917) ==================== */}
      {/* 3D Still F1: frame 65 inside S1[0] (0..131) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
          <div style={{ position: "absolute", left: 120, top: 196 }}>
            <AlphabetCashDiorama
              mode="furnace_vs_waymo"
              width={1680}
              height={740}
              title="BRIGHT STUDIO 3D · AI FURNACE VS. WAYMO"
              subtitle="$132B Server Furnace Devouring Cash vs. Cut-Loose Moonshot Pod"
              startFrame={0}
              sweepDurationFrames={S1[0].durationFrames}
              zoomScale={1}
              showCallouts={true}
            />
          </div>
          <SafeKicker label="CHAPTER 05 · WHY WAYMO WAS CUT LOOSE (3D)" tone="red" left={88} top={112} />
          <SourceBadge tag="TRACK 1 · 3D" text="Alphabet Q3 2026 10-Q · Capital Priority" right={88} bottom={44} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_01_server_rack.mp4"
          startFrom={10}
          mode="fullbleed"
          kicker="PRIORITY #1 · THE AI FURNACE"
          markerNote="Over $50B a quarter into servers."
          badgeText="$51.4B"
          badgeSub="Q3 2026 CapEx alone"
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={143}>
            <SafeKicker label="OTHER BETS · SEGMENT REALITY" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep08/waymo_robotaxi_cutout.png"
              backgroundWord="WAYMO"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={640}
              x={88}
              y={170}
              width={960}
              height={740}
              rotationDeg={-2}
            />
            <ThermalReceipt
              header="OTHER BETS (9M 2026)"
              subHeader="INCLUDES WAYMO & GFIBER"
              footer="LOSES $5.10 PER $1 OF SALES"
              framesPerLine={1}
              items={[
                { label: "9M 2026 Revenue", price: "$1.17B" },
                { label: "9M 2025 Revenue", price: "$1.17B" },
                { label: "9M 2025 Operating Loss", price: "-$3.90B" },
                { label: "9M 2026 Operating Loss", price: "-$5.95B" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              x={1110}
              y={230}
              width={660}
            />
            <SourceBadge tag="SEGMENT TABLE" text="Other Bets loss widened +52.5% YoY" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
          <div style={{ position: "absolute", left: 120, top: 196 }}>
            <AlphabetCashDiorama
              mode="furnace_vs_waymo"
              width={1680}
              height={740}
              title="CAPITAL ALLOCATION IN MINIATURE"
              subtitle="Every free cash dollar pulled into AI infrastructure"
              startFrame={0}
              sweepDurationFrames={S1[3].durationFrames}
              zoomScale={1.06}
              showCallouts={true}
            />
          </div>
          <SafeKicker label="THE CORD GETS SNIPPED" tone="ink" left={88} top={112} />
          <SourceBadge tag="Q3 2026 10-Q" text="Waymo pushed to independent private credit" right={88} bottom={44} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_07_dollar_calculator.mp4"
          startFrom={18}
          mode="fullbleed"
          kicker="5 DOLLARS LOST PER 1 DOLLAR EARNED"
          markerNote="Other Bets burned -$5.95B in 9 months."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={146}>
            <SafeKicker label="OTHER BETS BURN RATIO" tone="red" left={88} top={112} />
            <MarkerSplitBar
              title="Other Bets Revenue vs. Operating Loss (9M 2026)"
              subtitle="$1.17B sales against -$5.95B operating loss — losing $5.10 per $1 sold"
              segments={[
                { label: "Operating Loss ($5.95B)", value: 5.95, displayValue: "-$5.95B", isRed: true },
                { label: "Revenue ($1.17B)", value: 1.17, displayValue: "$1.17B" },
              ]}
              x={88}
              y={230}
              width={1180}
              height={470}
            />
            <div style={{ position: "absolute", left: 1320, top: 270 }}>
              <HeroMetricCard tag="LOSS PER $1 REV" sub="Losses jumped +52.5% YoY" accent="red" width={480}>
                -$5.10
              </HeroMetricCard>
            </div>
            <SourceBadge tag="SEGMENT TABLE" text="Alphabet Q3 2026 Form 10-Q" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={147}>
            <SafeKicker label="OCTOBER 2026 · LIQUIDITY DISCLOSURE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 235, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.08 }}>
                Read the exact three sentences Alphabet buried
                <div style={{ marginTop: 22 }}>
                  <RedPenWrap mode="underline" startFrame={8} padX={8} padY={12} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>inside its Q3 2026 Form 10-Q.</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <ForensicStamp
              topLabel="WAYMO CREDIT AGREEMENT"
              text="NO GUARANTEE"
              subLabel="$5.0B senior secured · Floating SOFR + 5.25%"
              x={110}
              y={540}
              width={680}
              startFrame={4}
              rotationDeg={-2.2}
            />
            <div style={{ position: "absolute", left: 1240, top: 505 }}>
              <HeroMetricCard tag="MATURITY · OCT 2032" sub="Ring-fenced from Alphabet" accent="ink" width={480} startFrame={4}>
                $5.0B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="VERBATIM CLAUSE" text="MD&A Liquidity & Capital Resources" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: waymo_clause (917..2302) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_08_audit_desk.mp4"
          startFrom={18}
          mode="fullbleed"
          kicker="OCTOBER 2026 · CREDIT AGREEMENT"
          markerNote="A $5 billion senior secured loan."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={152}>
              <SafeKicker label="VERBATIM SEC FORM 10-Q QUOTE" tone="red" left={88} top={112} />
              <EvidenceHighlightCard
                sourceHeader="ALPHABET INC. · Q3 2026 FORM 10-Q · LIQUIDITY"
                filingMeta="Filed October 29, 2026 · Accession 0001652044-26-000084"
                excerptLines={[
                  {
                    text: "“In October 2026, Waymo entered into a Credit Agreement for a $5.0 billion senior secured term loan that matures in October 2032.”",
                    highlightPhrase: "$5.0 billion senior secured term loan",
                    highlightColor: "red",
                    highlightFrame: 14,
                  },
                  {
                    text: "“The term loan bears interest at a rate equal to Term SOFR plus 5.25% and is secured by certain assets and subsidiaries of Waymo...”",
                    highlightPhrase: "Term SOFR plus 5.25%",
                    highlightColor: "red",
                    highlightFrame: 36,
                  },
                  {
                    text: "“The obligations under the term loan are not guaranteed by Alphabet or any of its other subsidiaries.”",
                    highlightPhrase: "not guaranteed by Alphabet",
                    highlightColor: "red",
                    highlightFrame: 56,
                  },
                ]}
                marginNote="Zero parent co-sign!"
                x={120}
                y={215}
                width={1620}
                rotationDeg={-0.6}
              />
              <SourceBadge tag="VERBATIM 10-Q" text="MD&A Liquidity & Capital Resources (Oct 29, 2026)" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={153}>
            <SafeKicker label="THE KNOCKOUT LINE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 240, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.08 }}>
                “The obligations under the term loan are{" "}
                <RedPenWrap mode="underline" startFrame={14} padX={8} padY={12} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>not guaranteed by Alphabet</span>
                </RedPenWrap>
                .”
              </div>
            </div>
            <ForensicStamp
              topLabel="WAYMO LOAN PRICING"
              text="SOFR + 5.25%"
              subLabel="Secured by Waymo's own assets · Due Oct 2032"
              x={110}
              y={540}
              width={680}
              startFrame={18}
              rotationDeg={-2.5}
            />
            <div style={{ position: "absolute", left: 1260, top: 500 }}>
              <HeroMetricCard tag="TERM LOAN SIZE" sub="Ring-fenced from Alphabet" accent="ink" width={480}>
                $5.0B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="Q3 2026 10-Q" text="Non-recourse to parent Alphabet Inc." right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={154}>
            <SafeKicker label="WAIT — WHAT ABOUT THAT $265B CASH PILE?" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="ALPHABET LIQUIDITY REALITY"
              subHeader="SEP 30, 2026 (NOTE 3)"
              footer="SPACEX STOCK ISN'T SPENDABLE CASH"
              framesPerLine={1}
              items={[
                { label: "Total Cash & Mkt. Sec.", price: "$265.1B" },
                { label: "Less: Restricted SpaceX", price: "-$75.2B" },
                { label: "Parent IG Bond Coupons", price: "3.7–6.5%" },
                { label: "Waymo Term Loan Rate", price: "SOFR+5.25%" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              x={140}
              y={220}
              width={700}
              rotationDeg={-1.3}
            />
            <div style={{ position: "absolute", left: 970, top: 270 }}>
              <HeroMetricCard tag="SPREAD PENALTY" sub="High-yield private credit cost" accent="red" width={500}>
                +525 bps
              </HeroMetricCard>
            </div>
            <SourceBadge tag="NOTE 3 & NOTE 6" text="Parent borrows IG bonds · Waymo pays SOFR+525bps" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_09_boardroom_audit.mp4"
          startFrom={10}
          mode="split"
          side="left"
          kicker="PARENT VS. SUBSIDIARY"
          markerNote="Why pay junk spreads with a rich parent?"
        >
          <SafeKicker label="THE CREDIT GAP" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="PARENT USD BONDS" sub="Investment-grade coupons" accent="ink" width={480}>
              3.7–6.5%
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Waymo pays floating SOFR + 5.25%!" left={88} bottom={125} tone="red" fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={156}>
            <SafeKicker label="EVEN AFTER $16B OUTSIDE FUNDING" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Waymo's 2026 Independent Capital Stack ($ Billions)"
              subtitle="Feb 2026 $16B announced equity round + Oct 2026 $5B non-recourse loan"
              data={[
                { label: "Feb Outside Round", value: 16.0, displayValue: "$16.0B" },
                { label: "Oct Secured Loan", value: 5.0, displayValue: "$5.0B", isRed: true },
                { label: "Parent Guarantee", value: 0.2, displayValue: "$0" },
              ]}
              x={88}
              y={215}
              width={1180}
              height={595}
              seed={156}
            />
            <ForensicStamp
              topLabel="RING-FENCED"
              text="$0 PARENT BACKING"
              subLabel="Waymo blog (Feb 2026) + Q3 10-Q (Oct 2026)"
              x={1310}
              y={330}
              width={500}
              startFrame={16}
              rotationDeg={-3}
            />
            <SourceBadge tag="PRESS + 10-Q" text="Feb $16B round (Waymo blog) · Oct $5B loan (10-Q)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={157}>
            <SafeKicker label="THE FINANCIAL LOGIC" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="WHY ALPHABET SAID NO"
              subHeader="BALANCE SHEET PROTECTION"
              footer="PROTECT THE PARENT CREDIT RATING"
              framesPerLine={1}
              items={[
                { label: "Parent LT Debt (Sep 26)", price: "$125.1B" },
                { label: "Parent 9M CapEx", price: "$132.0B" },
                { label: "Other Bets 9M Loss", price: "-$5.95B" },
                { label: "Waymo Parent Guarantee", price: "REFUSED" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              x={560}
              y={220}
              width={780}
              rotationDeg={-1.2}
            />
            <SourceBadge tag="Q3 2026 10-Q" text="Ring-fencing moonshots during a $132B CapEx cycle" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_10_glass_skyline.mp4"
          startFrom={24}
          mode="fullbleed"
          kicker="NOT JUST WAYMO"
          markerNote="Flip to Note 8 for the next spin-off."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={159}>
            <SafeKicker label="MOONSHOT TRIAGE" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep08/waymo_robotaxi_cutout.png"
              backgroundWord="SOLO"
              backgroundWordColor={NBE_COLORS.ink}
              cutoutWidth={620}
              x={88}
              y={170}
              width={960}
              height={740}
              rotationDeg={2}
            />
            <div style={{ position: "absolute", left: 1120, top: 270 }}>
              <HeroMetricCard tag="OTHER BETS RULE" sub="Fund your own balance sheet" accent="ink" width={500}>
                SELF-FUND
              </HeroMetricCard>
            </div>
            <SourceBadge tag="Q3 2026 10-Q" text="Waymo + GFiber pushed off parent checkbook" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[9].startFrame} durationInFrames={S2[9].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={160}>
            <SafeKicker label="FLIP TO NOTE 8" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 260, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.08 }}>
                Waymo isn't the only moonshot leaving the checkbook—
                <div style={{ marginTop: 22 }}>
                  <RedPenWrap mode="underline" startFrame={14} padX={8} padY={12} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>GFiber is moving off the balance sheet too.</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <SourceBadge tag="NOTE 8 · 10-Q" text="March 2026 GFiber divestiture agreement" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: gfiber_shed (2302..2937) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_11_crane_buildout.mp4"
          startFrom={14}
          mode="fullbleed"
          kicker="NOTE 8 · GFIBER DIVESTITURE"
          markerNote="$7.1B of fiber assets moved to held-for-sale."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={162}>
              <SafeKicker label="GFIBER SPIN-OFF · MARCH 2026" tone="red" left={88} top={112} />
              <ThermalReceipt
                header="GFIBER DIVESTITURE · NOTE 8"
                subHeader="ASSETS HELD FOR SALE"
                footer="SHEDDING NON-AI CAPITAL BURN"
                framesPerLine={1}
                items={[
                  { label: "Fiber PP&E Held for Sale", price: "$7.1B" },
                  { label: "Cash Proceeds", price: "$1.5B" },
                  { label: "Seller Note", price: "$2.0B" },
                  { label: "Retained Minority Stake", price: "49.99%" },
                ]}
                circleIndex={0}
                circleStartFrame={16}
                x={140}
                y={220}
                width={700}
                rotationDeg={-1.3}
              />
              <div style={{ position: "absolute", left: 970, top: 270 }}>
                <HeroMetricCard tag="HELD FOR SALE" sub="Moved off Alphabet PP&E" accent="red" width={500}>
                  $7.1B
                </HeroMetricCard>
              </div>
              <SourceBadge tag="NOTE 8 · 10-Q" text="Alphabet Q3 2026 Form 10-Q · Note 8" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={163}>
            <SafeKicker label="TWO MOONSHOTS · ONE SIGNAL" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="THE 2026 MOONSHOT DIET"
              subHeader="FREEING CASH FOR AI SERVERS"
              footer="EVERY SCIENCE PROJECT PAYS ITS RENT"
              framesPerLine={1}
              items={[
                { label: "Waymo: Non-Recourse Loan", price: "$5.0B" },
                { label: "GFiber: Spin-Off PP&E", price: "$7.1B" },
                { label: "Parent Buybacks", price: "$0" },
                { label: "AI CapEx Annualized Pace", price: "~$200B" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              x={560}
              y={220}
              width={780}
              rotationDeg={1.2}
            />
            <SourceBadge tag="TRACK 1 AUDIT" text="Capital concentrated strictly into Cloud & AI" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_12_power_grid.mp4"
          startFrom={12}
          mode="fullbleed"
          kicker="NOW CHECK THE OTHER SIDE"
          markerNote="Wait — is this gamble actually working?"
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={165}>
            <SafeKicker label="NEXT · THE $561B COUNTER-ARGUMENT" tone="red" left={88} top={112} />
            <ForensicStamp
              topLabel="CHAPTER 06 · GOOGLE CLOUD"
              text="$560.8B BACKLOG"
              subLabel="Why Berkshire Hathaway still wrote a $10B check"
              x={540}
              y={320}
              width={840}
              startFrame={10}
              rotationDeg={-2.5}
            />
            <SourceBadge tag="CH05 → CH06" text="Note 2 Remaining Performance Obligations" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
