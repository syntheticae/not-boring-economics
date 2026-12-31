import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerDonutChart } from "../../../components/nbe/MarkerCharts";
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
} from "../components/ep07Ui";
import { buildBeatSfx, getBeat, getEp07Chapter, sliceSubShots } from "./chapterHelpers";

const CH06 = getEp07Chapter("ch06");
const B1 = getBeat(CH06, "diy_banking"); // 0..1001
const B2 = getBeat(CH06, "stalled_deals"); // 1001..1657
const B3 = getBeat(CH06, "fraud_and_failure"); // 1657..2391
const B4 = getBeat(CH06, "booze_banner"); // 2391..2783

const S1 = sliceSubShots(B1, 145); // [143 x 7]
const S2 = sliceSubShots(B2, 145); // [132,131,131,131,131]
const S3 = sliceSubShots(B3, 145); // [123,123,122,122,122,122]
const S4 = sliceSubShots(B4, 145); // [131,131,130]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](143) + S1[3](143) + S1[6](143) = 429
 * B2: S2[1](131) + S2[3](131) = 262
 * B3: S3[2](122) + S3[5](122) = 244
 * B4: S4[0](131) = 131
 * Total = 1066f (38.3% of 2783f).
 */
export const brollDurationFrames = 1066;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep07Ch06HiddenCracks: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B1.startFrame + S1[4].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 28 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 20 },
    { frame: B3.startFrame + S3[1].startFrame + 14, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
    { frame: B4.startFrame + S4[1].startFrame + 14, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 964, endFrame: 982, fadeFrames: 5 },
          { startFrame: 1620, endFrame: 1638, fadeFrames: 5 },
          { startFrame: 2354, endFrame: 2372, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: diy_banking (0..1001) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_09_construction_worker.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · THE HIDDEN BILL"
          markerNote="Pub banking wasn't free."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={171}>
            <SafeKicker label="CENTRAL BANK SURVEY" tone="red" left={88} top={112} />
            <MarkerDonutChart
              title="Surveyed Firms Diverting Staff"
              subtitle="Pulled off real work to chase cash & IOUs (CBI 1971)"
              slices={[
                { label: "Diverted Staff", value: 60, displayValue: "60%", isRed: true },
                { label: "No Diversion", value: 40, displayValue: "40%" },
              ]}
              centerLabel="60%"
              centerSub="FIRMS HIT"
              x={88}
              y={200}
              width={960}
              height={640}
            />
            <div style={{ position: "absolute", left: 1140, top: 290 }}>
              <HeroMetricCard tag="AMATEUR BANKERS" sub="Chasing notes & checking regulars" accent="red" width={500}>
                3 in 5
              </HeroMetricCard>
            </div>
            <SourceBadge tag="CBI 1971" text="Survey of Economic Effects of Bank Dispute" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={172}>
            <SafeKicker label="HIDDEN COST LEDGER" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Hidden Strike Fallout (% of Firms / Volume)"
              subtitle="Central Bank of Ireland (1971) & BoE Archive"
              data={[
                { label: "Staff Diverted", value: 60, displayValue: "60%", isRed: true },
                { label: "Stock Vol Drop", value: 33, displayValue: "-33%" },
                { label: "Retail Capex Cut", value: 20, displayValue: "~20%" },
                { label: "Mfg Imports Cut", value: 10, displayValue: "<10%" },
              ]}
              x={88}
              y={210}
              width={1180}
              height={600}
              seed={172}
            />
            <div style={{ position: "absolute", left: 1320, top: 280 }}>
              <HeroMetricCard tag="FRAUD CASES" sub="Post-strike police probe" accent="ink" width={480}>
                750
              </HeroMetricCard>
            </div>
            <SourceBadge tag="CBI / BoE" text="Mostly small sums — real friction" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_06_fountain_pen.mp4"
          brightness={1.22}
          mode="fullbleed"
          kicker="ADMIN OVERHEAD"
          markerNote="Hours spent verifying IOUs."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={174}>
            <SafeKicker label="CONTRACTOR ANECDOTE" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="BUILDING CONTRACTOR LOSS"
              subHeader="BANK OF ENGLAND ARCHIVE"
              footer="NORMAN & ZIMMERMAN (2016)"
              framesPerLine={1}
              items={[
                { label: "Mon – Tue", price: "Real construction" },
                { label: "Wed – Fri", price: "Hunting wage cash" },
                { label: "Other work completed", price: "NONE" },
                { label: "Estimated lost income", price: "~£20,000" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              x={580}
              y={220}
              width={720}
              rotationDeg={-1.5}
            />
            <ContrastPenTag text="3 days a week just chasing cash!" left={96} top={400} tone="red" fontSize={40} />
            <SourceBadge tag="BoE ARCHIVE" text="Norman & Zimmerman (2016) anecdote" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={175}>
            <SafeKicker label="TIME TAX" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 240, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 62, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.08 }}>
                Banking isn't free — you either pay a clearing bank,
                <br />
                <div style={{ marginTop: 18 }}>
                  <RedPenWrap mode="underline" startFrame={16} padX={8} padY={14} color={NBE_COLORS.red}>
                    or pay with your own week.
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <ForensicStamp
              topLabel="OPPORTUNITY COST"
              text="60% STAFF"
              subLabel="Diverted to amateur banking"
              x={110}
              y={530}
              width={560}
              startFrame={14}
              rotationDeg={-2.5}
            />
            <ThermalReceipt
              header="WEEKLY TIME TAX"
              subHeader="CBI 1971 SURVEY"
              footer="OPPORTUNITY COST"
              items={[
                { label: "Firms diverting staff", price: "60%" },
                { label: "Builder days hunting cash", price: "3 days/wk" },
                { label: "Contractor lost income", price: "~£20,000" },
              ]}
              framesPerLine={1}
              x={1060}
              y={480}
              width={680}
              rotationDeg={1.4}
            />
            <SourceBadge tag="OPPORTUNITY COST" text="CBI 1971 productivity findings" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_07_cash_hands.mp4"
          mode="fullbleed"
          kicker="PAYROLL CHASE"
          markerNote="Cash took hours to assemble."
        />
      </Sequence>

      {/* ==================== BEAT 2: stalled_deals (1001..1657) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={181}>
              <SafeKicker label="CAPITAL FROZE NEXT" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 88, top: 260 }}>
                <HeroMetricCard tag="RETAIL CAPEX PULLED" sub="Cancelled or postponed" accent="red" width={480}>
                  ~20%
                </HeroMetricCard>
              </div>
              <ThermalReceipt
                header="INVESTMENT FREEZE (1970)"
                subHeader="CENTRAL BANK SURVEY (1971)"
                footer="SMALLER FIRMS HIT HARDEST"
                framesPerLine={1}
                items={[
                  { label: "Retail firms cutting capex", price: "~20%" },
                  { label: "Manufacturers cutting capex", price: "<20%" },
                  { label: "Size most affected", price: "<100 staff" },
                  { label: "Mfg cutting imports", price: "<10%" },
                ]}
                circleIndex={0}
                circleStartFrame={16}
                x={720}
                y={230}
                width={680}
              />
              <SourceBadge tag="CBI 1971" text="Smaller firms felt payment friction hardest" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_10_cargo_port.mp4"
          mode="fullbleed"
          kicker="IMPORT FRICTION"
          markerNote="Under 10% trimmed imports."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={183}>
            <SafeKicker label="TRAPPED LAND DEEDS" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 245, right: 88 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.08 }}>
                Property deals stalled cold —{" "}
                <RedPenWrap mode="underline" startFrame={16} padX={8} padY={14} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>land deeds were locked</span>
                </RedPenWrap>{" "}
                inside the closed vaults.
              </div>
            </div>
            <ForensicStamp
              topLabel="STOCK MARKET"
              text="-33% VOL"
              subLabel="Irish equity trading dropped ~1/3"
              x={110}
              y={530}
              width={560}
              startFrame={18}
            />
            <SourceBadge tag="BoE / CBI" text="Real estate closings & equity liquidity hit" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_11_signing_key.mp4"
          mode="split"
          side="left"
          kicker="NO DEED · NO SALE"
          markerNote="Keys waited on vault doors."
        >
          <SafeKicker label="COLLATERAL LOCKED" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 270 }}>
            <HeroMetricCard tag="EQUITY TRADING" sub="Irish Stock Market drop" accent="ink" width={480}>
              -1/3
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Vault doors froze assets." left={88} bottom={120} tone="red" fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={185}>
            <SafeKicker label="DAY 201 · RECKONING" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 235, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 60, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.08 }}>
                Then the doors reopened — and
                <div style={{ marginTop: 22 }}>
                  <RedPenWrap mode="underline" startFrame={14} padX={8} padY={14} color={NBE_COLORS.red}>
                    10 million cheques hit the counters at once.
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <ForensicStamp
              topLabel="NOV 17, 1970"
              text="10M+ CHEQUES"
              subLabel="Hit clearing counters on Day 201"
              x={110}
              y={545}
              width={580}
              startFrame={14}
              rotationDeg={-2.5}
            />
            <div style={{ position: "absolute", left: 1240, top: 515 }}>
              <HeroMetricCard tag="POST-STRIKE" sub="Police fraud inquiries" accent="ink" width={480}>
                750
              </HeroMetricCard>
            </div>
            <SourceBadge tag="BoE 2016" text="Fraud & bounced cheques surfaced on clearing" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: fraud_and_failure (1657..2391) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <DarkLedgerGrid />
            <MotionHold seed={191}>
              <SafeKicker label="THE TRUST BILL" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 88, top: 260 }}>
                <HeroMetricCard tag="FRAUD PROBED" sub="Mostly small sums — real risk" accent="red" width={500}>
                  750
                </HeroMetricCard>
              </div>
              <ThermalReceipt
                header="POST-STRIKE AUDIT"
                subHeader="BANK OF ENGLAND ARCHIVE"
                footer="INFORMAL NETWORK AUDIT"
                framesPerLine={1}
                items={[
                  { label: "Police fraud inquiries", price: "~750 cases" },
                  { label: "Typical case size", price: "Small sums" },
                  { label: "Live balance checks?", price: "IMPOSSIBLE" },
                  { label: "Blind duration", price: "6.5 months" },
                ]}
                circleIndex={0}
                circleStartFrame={16}
                x={740}
                y={230}
                width={660}
              />
              <SourceBadge tag="BoE ARCHIVE" text="Informal network fraud investigations" right={88} bottom={44} dark />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={192}>
            <SafeKicker label="CASUALTY & CAVEAT" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="PALGRAVE MURPHY (SHIPPING)"
              subHeader="CAUSATION CHECK · 1970"
              footer="MULTIPLE FACTORS DEBATED"
              framesPerLine={1}
              items={[
                { label: "Company status", price: "FAILED (1970)" },
                { label: "Occurred near strike?", price: "YES" },
                { label: "Solely strike's fault?", price: "DEBATED" },
              ]}
              highlightIndex={2}
              x={140}
              y={250}
              width={680}
            />
            <ForensicStamp
              topLabel="EVIDENCE NOTE"
              text="DEBATED"
              subLabel="Correlation ≠ sole cause"
              x={980}
              y={320}
              width={520}
              startFrame={16}
              rotationDeg={-4}
            />
            <SourceBadge tag="TRACK 2 HONESTY" text="Economists debate Palgrave Murphy causation" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_08_banknotes_overhead.mp4"
          mode="fullbleed"
          kicker="BLIND SPOT"
          markerNote="Zero live balance checks."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={194}>
            <SafeKicker label="FOGARTY INQUIRY (1971)" tone="red" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="IRISH EXPORT FIRM HEAD · 1971 INQUIRY"
              filingMeta="Fogarty, M. P. (1971) Report of Banks Inquiry"
              excerptLines={[
                {
                  text: "“Ireland once again showed itself to have all the marks",
                  highlightPhrase: "all the marks",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
                {
                  text: "of a banana republic except the bananas.”",
                  highlightPhrase: "except the bananas",
                  highlightColor: "red",
                  highlightFrame: 38,
                },
              ]}
              marginNote="Brutal contemporary quote."
              x={140}
              y={260}
              width={1580}
              rotationDeg={-0.8}
            />
            <SourceBadge tag="FOGARTY 1971" text="Verbatim quote · Export firm executive" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={195}>
            <SafeKicker label="PUB OWNER FATIGUE" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 235, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 60, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.08 }}>
                Six years later, in 1976, the banks struck again.
                <div style={{ marginTop: 22 }}>
                  <RedPenWrap mode="underline" startFrame={14} padX={8} padY={14} color={NBE_COLORS.red}>
                    This time the pubs pushed back.
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <ForensicStamp
              topLabel="1976 STRIKE"
              text="70 DAYS"
              subLabel="Jun 28 – Sep 6, 1976"
              x={110}
              y={545}
              width={560}
              startFrame={14}
              rotationDeg={-2.5}
            />
            <div style={{ position: "absolute", left: 1240, top: 515 }}>
              <HeroMetricCard tag="PUB RESPONSE" sub="Hung a famous blunt banner" accent="red" width={480}>
                NO MORE
              </HeroMetricCard>
            </div>
            <SourceBadge tag="1976 STRIKE" text="Jun 28 – Sep 6, 1976 (70 days)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_03_locked_door.mp4"
          mode="fullbleed"
          kicker="JUNE 1976"
          markerNote="Fool me once..."
        />
      </Sequence>

      {/* ==================== BEAT 4: booze_banner (2391..2783) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_04_pour_beer.mp4"
          startFrom={30}
          brightness={1.2}
          mode="fullbleed"
          kicker="1976 PUB RESPONSE"
          markerNote="One fed-up owner hung a sign."
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={202}>
            <SafeKicker label="VERBATIM 1976 PUB BANNER" tone="red" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="IRISH PUBLICAN BANNER · 1976 BANK STRIKE"
              filingMeta="Bank of England Archive · Norman & Zimmerman (2016)"
              excerptLines={[
                {
                  text: "“When the banks start serving booze,",
                  highlightPhrase: "serving booze",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
                {
                  text: "we will start cashing cheques.”",
                  highlightPhrase: "cashing cheques",
                  highlightColor: "red",
                  highlightFrame: 36,
                },
              ]}
              marginNote="No more free banking!"
              x={140}
              y={260}
              width={1580}
              rotationDeg={-0.8}
            />
            <SourceBadge tag="BoE 2016" text="Verbatim quote · 1976 pub banner" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={203}>
            <SafeKicker label="CH06 → CH07" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 235, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 60, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.08 }}>
                So why did 1970 hold together —
                <div style={{ marginTop: 22 }}>
                  <RedPenWrap mode="underline" startFrame={14} padX={8} padY={14} color={NBE_COLORS.red}>
                    <span style={{ color: "#FFFFFF" }}>when today would break in 48 hours?</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <ForensicStamp
              topLabel="FINAL CHAPTER"
              text="48 HOURS"
              subLabel="Why modern rails can't fall back"
              x={110}
              y={545}
              width={580}
              startFrame={14}
              rotationDeg={-2.5}
            />
            <div style={{ position: "absolute", left: 1240, top: 515 }}>
              <HeroMetricCard tag="CONTRAST" sub="1970 Ireland vs. 2015 Greece" accent="red" width={480}>
                SOLVENCY
              </HeroMetricCard>
            </div>
            <SourceBadge tag="FINALE" text="Solvency vs. liquidity + Greece 2015" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
