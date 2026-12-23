import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerLineChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PubClearingDiorama } from "../../../components/nbe/PubClearingDiorama";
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
} from "../components/ep07Ui";
import { buildBeatSfx, getBeat, getEp07Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp07Chapter("ch05");
const B1 = getBeat(CH05, "diorama_intro"); // 0..808
const B2 = getBeat(CH05, "gdp_resilience"); // 808..1666
const B3 = getBeat(CH05, "cbi_quote"); // 1666..2392

const S1 = sliceSubShots(B1, 145); // [135,135,135,135,134,134]
const S2 = sliceSubShots(B2, 145); // [143 x 6]
const S3 = sliceSubShots(B3, 145); // [121 x 6]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[1](135) + S1[4](134) = 269
 * B2: S2[1](143) + S2[4](143) = 286
 * B3: S3[0](121) + S3[3](121) = 242
 * Total = 797f (33.3% of 2392f).
 */
export const brollDurationFrames = 797;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep07Ch05VaultVsPub3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: 8, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 36 },
    { frame: B1.startFrame + S1[2].startFrame + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.3, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 16, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 12, src: "audio/sfx/seismic_impact.wav", volume: 0.32, durationFrames: 22 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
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
          { startFrame: 770, endFrame: 788, fadeFrames: 5 },
          { startFrame: 1628, endFrame: 1646, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: diorama_intro (0..808) ==================== */}
      {/* 3D Still F1: frame 65 inside S1[0] (0..135) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
          <div style={{ position: "absolute", left: 120, top: 196 }}>
            <PubClearingDiorama
              mode="vault_vs_pub"
              width={1680}
              height={740}
              title="BRIGHT STUDIO 3D · VAULT VS. PUB"
              subtitle="85% Locked in Clearing Banks vs. 11,000 Neighborhood Counters"
              startFrame={0}
              sweepDurationFrames={S1[0].durationFrames}
              zoomScale={1}
              showCallouts={true}
            />
          </div>
          <SafeKicker label="CHAPTER 05 · VAULT VS. PUB (3D)" tone="red" left={88} top={112} />
          <SourceBadge tag="TRACK 2 MODEL" text="Bank vaults locked · Pub counters cleared paper" right={88} bottom={44} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_01_bank_columns.mp4"
          mode="fullbleed"
          kicker="ZERO COLLAPSE?"
          markerNote="Did the economy freeze?"
          badgeText="MAY–NOV 1970"
          badgeSub="200 days without Big 4"
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={142}>
            <SafeKicker label="THE SURPRISING SCOREBOARD" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="1970 MACRO CHECK"
              subHeader="CENTRAL BANK & OECD"
              footer="NO COLLAPSE REPORTED"
              framesPerLine={1}
              items={[
                { label: "Bank closures", price: "200 DAYS" },
                { label: "Industrial halts (CII)", price: "0 CASES" },
                { label: "Retail sales crash?", price: "NO COLLAPSE" },
                { label: "Real GDP growth", price: "+2.66%" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              x={140}
              y={230}
              width={660}
              rotationDeg={-1.4}
            />
            <div style={{ position: "absolute", left: 920, top: 270 }}>
              <HeroMetricCard tag="REAL GDP 1970" sub="Slowed — stayed positive" accent="red" width={500}>
                +2.66%
              </HeroMetricCard>
            </div>
            <SourceBadge tag="FOGARTY / MURPHY" text="Zero firms reported pure strike shutdown" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
          <div style={{ position: "absolute", left: 120, top: 196 }}>
            <PubClearingDiorama
              mode="vault_vs_pub"
              width={1680}
              height={740}
              title="TRUST LOOP IN ACTION"
              subtitle="Why Ireland kept trading while vaults stayed locked"
              startFrame={0}
              sweepDurationFrames={S1[3].durationFrames}
              zoomScale={1.06}
              showCallouts={true}
            />
          </div>
          <SafeKicker label="LIQUIDITY RE-ROUTED" tone="ink" left={88} top={112} />
          <SourceBadge tag="MURPHY 1978" text="Inside money replaced bank-cleared deposits" right={88} bottom={44} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_04_pour_beer.mp4"
          brightness={1.2}
          mode="fullbleed"
          kicker="LOCAL CREDIT"
          markerNote="Pubs kept trade liquid."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={146}>
            <SafeKicker label="NOMINAL GDP SCALE (USD)" tone="ink" left={88} top={112} />
            <MarkerLineChart
              title="Ireland Nominal GDP (1968–1971, $B)"
              subtitle="World Bank / Macrotrends annual series"
              series={[
                {
                  name: "Nominal GDP ($B)",
                  isRed: true,
                  points: [
                    { label: "1968", value: 3.38, displayValue: "$3.38B" },
                    { label: "1969", value: 3.9, displayValue: "$3.90B" },
                    { label: "1970", value: 4.4, displayValue: "$4.40B" },
                    { label: "1971", value: 5.1, displayValue: "$5.10B" },
                  ],
                },
              ]}
              annotation={{ pointIndex: 2, text: "Strike Year" }}
              x={88}
              y={220}
              width={1180}
              height={590}
            />
            <div style={{ position: "absolute", left: 1320, top: 280 }}>
              <HeroMetricCard tag="1970 OUTPUT" sub="£1 ≈ $2.40 USD" accent="light" width={480}>
                £1.83B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="WORLD BANK" text="Macrotrends Ireland nominal GDP" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: gdp_resilience (808..1666) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={151}>
              <SafeKicker label="REAL GDP GROWTH (%)" tone="red" left={88} top={112} />
              <MarkerLineChart
                title="Ireland Real GDP Growth (1968–1971)"
                subtitle="World Bank / OECD via TheGlobalEconomy.com"
                series={[
                  {
                    name: "Real GDP %",
                    isRed: true,
                    points: [
                      { label: "1968", value: 8.24, displayValue: "+8.24%" },
                      { label: "1969", value: 5.86, displayValue: "+5.86%" },
                      { label: "1970", value: 2.66, displayValue: "+2.66%" },
                      { label: "1971", value: 3.47, displayValue: "+3.47%" },
                    ],
                  },
                ]}
                annotation={{ pointIndex: 2, text: "200d Strike" }}
                x={88}
                y={220}
                width={1180}
                height={600}
              />
              <div style={{ position: "absolute", left: 1320, top: 270 }}>
                <HeroMetricCard tag="1970 SLOWDOWN" sub="Positive, not a crash" accent="ink" width={480}>
                  +2.66%
                </HeroMetricCard>
              </div>
              <SourceBadge tag="OECD / WB" text="Real annual GDP growth 1968–1971" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_02_town_square.mp4"
          mode="fullbleed"
          kicker="MAIN STREET 1970"
          markerNote="Retail sales held steady."
        />
      </Sequence>

      {/* 3D Still F2: clearing_mountain inside S2[2] (1094..1237) -> frame 1160 */}
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
          <div style={{ position: "absolute", left: 120, top: 196 }}>
            <PubClearingDiorama
              mode="clearing_mountain"
              width={1680}
              height={740}
              title="BRIGHT STUDIO 3D · CHEQUE MOUNTAIN"
              subtitle="£1.83B Annual Output vs. £5.0B Uncleared Cheques (~2.7× GDP)"
              startFrame={0}
              sweepDurationFrames={S2[2].durationFrames}
              zoomScale={1}
              showCallouts={true}
            />
          </div>
          <SafeKicker label="THE PAPER TOWER (3D)" tone="red" left={88} top={112} />
          <SourceBadge tag="MURPHY 1978" text="Cumulative backlog ~£5B vs £1.83B 1970 GDP" right={88} bottom={44} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={154}>
            <SafeKicker label="CII PRODUCTION CHECK" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="FOGARTY INQUIRY (1971)"
              subHeader="CONFEDERATION OF IRISH INDUSTRY"
              footer="FOGARTY (1971), P. 35"
              framesPerLine={1}
              items={[
                { label: "Factories shut purely by strike", price: "0 REPORTED" },
                { label: "Retail sales crash?", price: "NONE (Murphy)" },
                { label: "Alternative clearing rails", price: "PUBS + SHOPS" },
              ]}
              circleIndex={0}
              circleStartFrame={16}
              x={600}
              y={230}
              width={700}
            />
            <SourceBadge tag="FOGARTY 1971" text="p. 35 · Industry survey finding" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_10_cargo_port.mp4"
          mode="fullbleed"
          kicker="TRADE FLOWED"
          markerNote="Most factories kept shipping."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={156}>
            <SafeKicker label="WHY IT WORKED" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 255, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.08 }}>
                Nobody feared banks were{" "}
                <RedPenWrap mode="underline" startFrame={16} padX={8} padY={14} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>insolvent</span>
                </RedPenWrap>{" "}
                — only closed over wages.
              </div>
            </div>
            <ForensicStamp
              topLabel="KEY DISTINCTION"
              text="SOLVENT LOCK"
              subLabel="Liquidity pause ≠ bank failure"
              x={110}
              y={540}
              width={560}
              startFrame={18}
            />
            <SourceBadge tag="KRUEGER 2018" text="Credit and Capital Markets, 51(4)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: cbi_quote (1666..2392) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_01_bank_columns.mp4"
          mode="split"
          side="left"
          kicker="CENTRAL BANK VERDICT"
          markerNote="Even the Central Bank noticed."
        >
          <SafeKicker label="OFFICIAL REPORT · 1971" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 270 }}>
            <HeroMetricCard tag="STUDY PAGE" sub="Economic Effects Survey" accent="ink" width={480}>
              p. 47
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Remarkable — yet costly!" left={88} bottom={120} tone="red" fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={162}>
              <SafeKicker label="VERBATIM CENTRAL BANK QUOTE" tone="red" left={88} top={112} />
              <EvidenceHighlightCard
                sourceHeader="CENTRAL BANK OF IRELAND (1971)"
                filingMeta="Survey of Economic Effects of Bank Dispute 1970, p. 47"
                excerptLines={[
                  {
                    text: "“What emerges from the study is that the Irish economy",
                    highlightPhrase: "Irish economy",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                  {
                    text: "continued to function for a reasonably long period of time",
                    highlightPhrase: "continued to function",
                    highlightColor: "red",
                    highlightFrame: 34,
                  },
                  {
                    text: "with its main clearing banks closed for business.”",
                    highlightPhrase: "closed for business",
                    highlightColor: "red",
                    highlightFrame: 52,
                  },
                ]}
                marginNote="Official verdict."
                x={140}
                y={245}
                width={1580}
                rotationDeg={-0.6}
              />
              <SourceBadge tag="CBI 1971" text="Verbatim quote · Survey p. 47" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={163}>
            <SafeKicker label="BUT WAIT — READ THE FINE PRINT" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 260, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.08 }}>
                “Continued to function”{" "}
                <RedPenWrap mode="strike" startFrame={16} padX={8} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>does NOT mean free.</span>
                </RedPenWrap>
              </div>
            </div>
            <ForensicStamp
              topLabel="CHAPTER 06 PREVIEW"
              text="HIDDEN BILL"
              subLabel="60% diverted staff · 750 fraud cases"
              x={110}
              y={530}
              width={590}
              startFrame={18}
            />
            <SourceBadge tag="CBI 1971" text="Next: the brutal hidden costs" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_05_counter_service.mp4"
          mode="fullbleed"
          kicker="AMATEUR BANKERS"
          markerNote="Real hours drained away."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={165}>
            <SafeKicker label="TIME COST" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="HIDDEN BILL TEASER"
              subHeader="CBI (1971) & BoE ARCHIVE"
              footer="NEXT: CH06 FULL AUDIT"
              framesPerLine={1}
              items={[
                { label: "Firms diverting staff", price: "60%" },
                { label: "Stock volume drop", price: "-33%" },
                { label: "Retail capex pulled", price: "~20%" },
                { label: "Fraud cases probed", price: "750" },
              ]}
              circleIndex={0}
              circleStartFrame={16}
              x={600}
              y={220}
              width={700}
            />
            <SourceBadge tag="CBI 1971 / BoE" text="Chapter 06 forensic breakdown" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={166}>
            <SafeKicker label="CH05 → CH06" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 240, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 62, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.08 }}>
                Now strip away the pub-counter legend —
                <div style={{ marginTop: 22 }}>
                  <RedPenWrap mode="underline" startFrame={12} padX={8} padY={14} color={NBE_COLORS.red}>
                    <span style={{ color: "#FFFFFF" }}>let's audit the damage.</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <ForensicStamp
              topLabel="NEXT · CHAPTER 06"
              text="AUDIT DAMAGE"
              subLabel="60% diverted staff · 750 fraud cases"
              x={110}
              y={545}
              width={580}
              startFrame={14}
              rotationDeg={-2.5}
            />
            <div style={{ position: "absolute", left: 1240, top: 515 }}>
              <HeroMetricCard tag="HIDDEN BILL" sub="Central Bank 1971 survey" accent="red" width={480}>
                60%
              </HeroMetricCard>
            </div>
            <SourceBadge tag="ANTI-MYTH AUDIT" text="Central Bank & Fogarty Inquiry evidence" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
