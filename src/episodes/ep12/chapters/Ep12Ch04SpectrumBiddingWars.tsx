import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerDonutChart, MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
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
} from "../components/ep12Ui";
import { buildBeatSfx, getBeat, getEp12Chapter, sliceSubShots } from "./chapterHelpers";

const CH04 = getEp12Chapter("ch04");
const B1 = getBeat(CH04, "uk_3g_shock");
const B2 = getBeat(CH04, "germany_and_sunk_networks");
const B3 = getBeat(CH04, "fcc_cband_2021");

const S1 = sliceSubShots(B1, 145); // [142, 142, 141, 141, 141, 141]
const S2 = sliceSubShots(B2, 145); // [139x9]
const S3 = sliceSubShots(B3, 145); // [141, 140x7]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](142) + S1[3](141) = 283
 * B2: S2[0](139) + S2[3](139) + S2[6](139) = 417
 * B3: S3[0](141) + S3[3](140) + S3[7](140) = 421
 * Total = 1121f (34.8% of 3220f).
 */
export const brollDurationFrames = 1121;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep12Ch04SpectrumBiddingWars: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B2.startFrame + S2[5].startFrame + 12, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[4].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 26 },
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
          { startFrame: 820, endFrame: 838, fadeFrames: 5 },
          { startFrame: 2071, endFrame: 2089, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: uk_3g_shock (0..848) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_07_cell_tower.mp4"
            mode="fullbleed"
            kicker="MARCH 2000 · UK 3G SPECTRUM AUCTION"
            markerNote="Scale Martin Shubik's 5¢ game up by eleven zeros."
          />
          <ContrastPenTag text="Forecast: £1B–£3B → Final Check: £22.5 BILLION!" left={88} bottom={124} fontSize={44} tone="red" />
          <SourceBadge tag="UK NAO (2001)" text="Binmore & Klemperer (2002) · Economic Journal 112(478)" right={88} bottom={44} dark />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={412}>
              <SafeKicker label="UK 3G SPECTRUM SHOCK · 150 ROUNDS" tone="red" left={88} top={112} />
              <MarkerChart
                title="UK 3G Auction (2000): Treasury Forecast vs. Winning Total (£B)"
                subtitle="150 ROUNDS ACROSS 5 LICENSES · UK NATIONAL AUDIT OFFICE (2001)"
                data={[
                  { label: "Treasury Low", value: 1.0, displayValue: "£1.0B" },
                  { label: "Treasury High", value: 3.0, displayValue: "£3.0B" },
                  { label: "Actual Winning Bids", value: 22.5, displayValue: "£22.5B (7.5×!)", isRed: true },
                ]}
                x={140}
                y={192}
                width={1620}
                height={700}
                startFrame={-28}
              />
              <SourceBadge tag="UK NAO REPORT" text="£22.5B (~$34B) = 2.5% of Britain's entire Gross National Product" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={413}>
            <SafeKicker label="UK 3G OFFICIAL LEDGER · APRIL 2000" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="UK 3G SPECTRUM SALE"
              subHeader="NAO & BINMORE-KLEMPERER (2002)"
              items={[
                { label: "Licenses Auctioned (20-Yr)", price: "5 LICENSES" },
                { label: "Treasury High Forecast", price: "£3.0B" },
                { label: "Total Escalation Rounds", price: "150 ROUNDS" },
                { label: "Final Winning Proceeds", price: "£22.5B" },
                { label: "Share of UK Annual GNP", price: "2.5% GNP" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              footer="£380 PER UK CITIZEN · 7.5× TOP TREASURY ESTIMATE"
              x={540}
              y={166}
              width={840}
              rotationDeg={-1.1}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_12_skyline.mp4"
          mode="split"
          side="left"
          kicker="2.5% OF BRITAIN'S ENTIRE GNP"
          markerNote="Five telecom boards paid $34B for radio frequencies."
        >
          <SafeKicker label="7.5× OVER FORECAST" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="UK 3G FINAL PROCEEDS" sub="150 rounds of ascending escalation" accent="red" width={490}>
              £22.5B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="~$34B — £380 for every person in Britain!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={415}>
            <SafeKicker label="150 ROUNDS OF CORPORATE ESCALATION" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                UK TREASURY HIGH ESTIMATE: £3.0B
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                <RedPenWrap mode="circle" startFrame={10} padX={16} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>7.5×</span>
                </RedPenWrap>{" "}
                THE FORECAST
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                And four months later, Germany shattered the record again.
              </div>
            </div>
            <ForensicStamp
              topLabel="MARCH–APRIL 2000"
              text="£22.5 BILLION"
              subLabel="2.5% of UK GNP"
              x={1280}
              y={316}
              width={540}
              startFrame={10}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={416}>
            <SafeKicker label="UK 3G VS. FORECAST SCALE" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="FINAL UK 3G WINNING BIDS (APRIL 2000)"
              leftValue={22.5}
              leftPrefix="£"
              leftSuffix="B"
              leftDecimals={1}
              leftSub="5 licenses across 150 rounds (UK NAO 2001)"
              unitCount={75}
              unitShape="coin"
              rightEyebrow="TREASURY HIGH FORECAST"
              rightStat="£3.0B"
              rightSub="7.5× higher than official pre-auction ceiling!"
              rightCutoutSrc="media/nbe/gavel_cutout.png"
              startFrame={-20}
              slamFrame={6}
              x={88}
              y={180}
              width={1744}
              height={760}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: germany_and_sunk_networks (848..2099) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_08_boardroom.mp4"
            mode="fullbleed"
            kicker="AUGUST 2000 · GERMANY 3G UMTS SPECTRUM SALE"
            markerNote="Four months after Britain, Germany hit €50.8 billion!"
          />
          <ContrastPenTag text="Germany UMTS: €50.8B (~99.4B Deutsche Marks!)" left={88} bottom={124} fontSize={44} tone="red" />
          <SourceBadge tag="CESIFO WP 584" text="Grimm, Riedel & Wolfstetter (2001)" right={88} bottom={44} dark />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={422}>
              <SafeKicker label="THE HIDDEN ALL-PAY MECHANIC · SUNK NETWORKS" tone="red" left={88} top={112} />
              <MarkerFlowDiagram
                title="Why Losing Spectrum Felt Like Paying a Losing Bid"
                subtitle="ALREADY-SUNK INFRASTRUCTURE TURNS SPECTRUM INTO A DOLLAR AUCTION"
                layout="horizontal"
                nodes={[
                  { id: "sunk", label: "SUNK TOWERS", sub: "Billions already built" },
                  { id: "threat", label: "NO 3G LICENSE", sub: "Network stranded!", isRed: true },
                  { id: "bid", label: "RAISE AGAIN", sub: "Overpay vs. die", isRed: true },
                  { id: "crash", label: "-60% STOCKS", sub: "EU telecom hangover", isRed: true },
                ]}
                edges={[
                  { from: "sunk", to: "threat", label: "Exit Risk" },
                  { from: "threat", to: "bid", label: "Fear Lock", isRed: true },
                  { from: "bid", to: "crash", label: "Debt Surge", isRed: true },
                ]}
                x={96}
                y={192}
                width={1720}
                height={680}
                startFrame={-28}
              />
              <SourceBadge tag="STRANDED ASSETS" text="Sunk towers + stores + customers created an implicit all-pay penalty" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={423}>
            <SafeKicker label="THE SUMMER 2000 EUROPEAN SPECTRUM BLITZ" tone="red" left={88} top={112} />
            <MarkerChart
              title="Summer 2000 European 3G Spectrum Proceeds (USD Equivalent)"
              subtitle="UK NAO (2001) · CESIFO WP 584 (GERMANY €50.8B / DM 99.37B)"
              data={[
                { label: "UK Forecast High", value: 4.5, displayValue: "~$4.5B" },
                { label: "UK 3G (£22.5B)", value: 34.0, displayValue: "~$34B", isRed: true },
                { label: "Germany 3G (€50.8B)", value: 46.0, displayValue: "€50.8B (~$46B)", isRed: true },
              ]}
              x={140}
              y={192}
              width={1620}
              height={700}
              startFrame={-28}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_09_exec_meeting.mp4"
          mode="split"
          side="right"
          kicker="WHY INCUMBENT BOARDS COULDN'T WALK"
          markerNote="Walking away left tens of billions in towers obsolete."
        >
          <SafeKicker label="GERMANY UMTS 2000" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="GERMANY 3G RECORD" sub="99.37 billion Deutsche Marks" accent="ink" width={490}>
              €50.8B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Every round felt like survival vs. death!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={425}>
            <SafeKicker label="THE AFTERMATH · DOCUMENTED CORPORATE FALLOUT" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="EUROPEAN 3G POST-MORTEM · 2000–2003 PUBLIC RECORD"
              filingMeta="LSE BUSINESS REVIEW (2023) · UK PARLIAMENTARY & SHAREHOLDER ARCHIVES"
              excerptLines={[
                { text: "European telecom market valuations fell roughly 60% from their pre-auction peaks.", highlightPhrase: "fell roughly 60%", highlightColor: "red", highlightFrame: 8 },
                { text: "British Telecom's leadership was forced out under a crushing post-auction debt load.", highlightPhrase: "forced out", highlightColor: "red", highlightFrame: 18 },
                { text: "British mobile carrier O2's CEO admitted in 2003: too much was paid at the market top.", highlightPhrase: "too much was paid", highlightColor: "red", highlightFrame: 28 },
              ]}
              marginNote="Winner's curse + sunk-cost spiral in real life!"
              x={140}
              y={224}
              width={1620}
              rotationDeg={-0.5}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={426}>
            <SafeKicker label="POST-AUCTION TELECOM CRASH" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.86)" }}>
                EUROPEAN TELECOM MARKET VALUATIONS
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 126, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                -60% CRASH
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                BT leadership ousted — O2 CEO publicly admitted overpaying.
              </div>
            </div>
            <ForensicStamp
              topLabel="2000–2003 FALLOUT"
              text="HANGOVER"
              subLabel="Debt crushed equity value"
              x={1280}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_10_analyst_desk.mp4"
          mode="split"
          side="left"
          kicker="IMPLICIT ALL-PAY PENALTY"
          markerNote="Losing didn't wire cash to the state — it stranded your network."
        >
          <SafeKicker label="SUNK-ASSET TRAP" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="EU TELECOM VALUATIONS" sub="Drawdown from pre-3G peaks" accent="red" width={490}>
              -60%
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Same Dollar Auction math — corporate scale!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={428}>
            <SafeKicker label="THE 2000 EUROPEAN SPECTRUM LEDGER" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="EUROPE 3G FALLOUT"
              subHeader="OFFICIAL PUBLIC ARCHIVES"
              items={[
                { label: "UK 3G Winning Total", price: "£22.5B" },
                { label: "Germany 3G Winning Total", price: "€50.8B" },
                { label: "EU Telecom Valuations", price: "-60%" },
                { label: "O2 CEO (July 2003)", price: "OVERPAID" },
              ]}
              circleIndex={2}
              circleStartFrame={16}
              footer="DID BOARDROOMS CURE THE FEVER 20 YEARS LATER?"
              x={540}
              y={176}
              width={840}
              rotationDeg={1.0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={429}>
            <SafeKicker label="FAST FORWARD TWO DECADES · 2021" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                PULL THE U.S. FCC AUCTION 107 LEDGER
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                DID THEY{" "}
                <RedPenWrap mode="underline" startFrame={10} padX={8} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>LEARN?</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Wall Street estimated $30B–$40B for U.S. 5G C-Band...
              </div>
            </div>
            <ForensicStamp
              topLabel="FCC AUCTION 107"
              text="$81.17 BILLION"
              subLabel="Double the forecast!"
              x={1280}
              y={316}
              width={540}
              startFrame={10}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: fcc_cband_2021 (2099..3220) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_12_skyline.mp4"
            mode="fullbleed"
            kicker="U.S. FCC AUCTION 107 · 5G LOWER C-BAND (2021)"
            markerNote="57 qualified bidders fought across 5,684 licenses to $81.17B."
          />
          <ContrastPenTag text="Gross bids: $81,168,677,645 (FCC Official Ledger)" left={88} bottom={124} fontSize={42} tone="red" />
          <SourceBadge tag="FCC.GOV/AUCTION/107" text="Public Notice Feb 24, 2021 · 5,684 Licenses" right={88} bottom={44} dark />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={432}>
              <SafeKicker label="FCC AUCTION 107 ($81.17B) · CARRIER BREAKDOWN" tone="red" left={88} top={112} />
              <MarkerDonutChart
                title="Three Carriers Accounted for 96% of $81.17B Gross Bids"
                subtitle="U.S. FCC AUCTION 107 OFFICIAL RESULTS · FEBRUARY 2021"
                slices={[
                  { label: "Verizon (3,511 licenses)", value: 45.45, displayValue: "$45.45B (56%)", isRed: true },
                  { label: "AT&T (1,621 licenses)", value: 23.4, displayValue: "$23.4B (29%)" },
                  { label: "T-Mobile (142 licenses)", value: 9.3, displayValue: "$9.3B (11.5%)" },
                  { label: "18 Other Winners", value: 3.02, displayValue: "$3.0B (3.5%)" },
                ]}
                centerLabel="$81.17B"
                centerSub="GROSS BIDS"
                x={140}
                y={184}
                width={1580}
                height={700}
                startFrame={-28}
              />
              <SourceBadge tag="FCC AUCTION 107" text="Verizon $45.45B + AT&T $23.4B + T-Mobile $9.3B = $78.2B (96%)" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={433}>
            <SafeKicker label="VERIZON'S $45.45B COMMITMENT · FCC 107" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="FEDERAL COMMUNICATIONS COMMISSION · AUCTION 107 PUBLIC NOTICE"
              filingMeta="3.7 GHZ LOWER C-BAND · FEB 24, 2021 · 57 QUALIFIED BIDDERS"
              excerptLines={[
                { text: "Total gross winning bids reached $81,168,677,645 — roughly double $30B–$40B forecasts.", highlightPhrase: "$81,168,677,645", highlightColor: "red", highlightFrame: 8 },
                { text: "Verizon alone pledged $45.45 billion — arranging a $25B JPMorgan Chase loan to fund it.", highlightPhrase: "$45.45 billion", highlightColor: "red", highlightFrame: 18 },
                { text: "AT&T pledged $23.4B and T-Mobile $9.3B — because conceding mid-band 5G felt fatal." },
              ]}
              marginNote="Every round became one more nickel on the ladder!"
              x={140}
              y={224}
              width={1620}
              rotationDeg={0.5}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_07_cell_tower.mp4"
          mode="split"
          side="left"
          kicker="VERIZON + JPMORGAN CHASE LOAN"
          markerNote="Borrowing $25B just to keep up on the 5G ladder."
        >
          <SafeKicker label="TOP CARRIER CHECK" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="VERIZON C-BAND BID" sub="Backed by a $25B JPMorgan loan" accent="red" width={490}>
              $45.45B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="56% of the entire $81.17B U.S. auction!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={435}>
            <SafeKicker label="FCC AUCTION 107 OFFICIAL RECEIPT" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="FCC AUCTION 107 (5G)"
              subHeader="OFFICIAL LEDGER · FEB 2021"
              items={[
                { label: "Verizon (3,511 Licenses)", price: "$45.45B" },
                { label: "AT&T (1,621 Licenses)", price: "$23.40B" },
                { label: "T-Mobile (142 Licenses)", price: "$9.30B" },
                { label: "Other 18 Winning Bidders", price: "$3.02B" },
                { label: "TOTAL GROSS WINNING BIDS", price: "$81.17B" },
              ]}
              circleIndex={4}
              circleStartFrame={16}
              footer="SOURCE: FCC.GOV/AUCTION/107 · 5,684 LICENSES"
              x={540}
              y={166}
              width={840}
              rotationDeg={-1.0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={436}>
            <SafeKicker label="WALL STREET ESTIMATE VS. FINAL FCC CHECK" tone="red" left={88} top={112} />
            <MarkerChart
              title="U.S. 5G C-Band Auction 107: Consensus vs. Final Bids ($B)"
              subtitle="PRE-AUCTION FORECAST vs. OFFICIAL FCC GROSS PROCEEDS"
              data={[
                { label: "Forecast Low", value: 30, displayValue: "$30B" },
                { label: "Forecast High", value: 40, displayValue: "$40B" },
                { label: "Verizon Alone", value: 45.45, displayValue: "$45.45B" },
                { label: "Total Gross Bids", value: 81.17, displayValue: "$81.17B", isRed: true },
              ]}
              x={140}
              y={192}
              width={1620}
              height={700}
              startFrame={-28}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={437}>
            <SafeKicker label="THE UNIVERSAL ESCALATION RULE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                WHEN QUITTING FEELS FATAL TO YOUR RIVALRY
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                ONE MORE{" "}
                <RedPenWrap mode="circle" startFrame={10} padX={16} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>NICKEL</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Every round feels tiny compared to what you already sunk.
              </div>
            </div>
            <ForensicStamp
              topLabel="NEXT CHAPTER"
              text="3D MACHINE"
              subLabel="Watch the trap lock in 3D"
              x={1280}
              y={316}
              width={540}
              startFrame={10}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_08_boardroom.mp4"
            mode="fullbleed"
            kicker="NEXT: PUT THE TRAP ENGINE INTO 3D"
            markerNote="See both paddles and telecom debt towers rise in real time."
          />
          <ContrastPenTag text="Inside the 3D Dollar Auction Machine →" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
