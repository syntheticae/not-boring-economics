import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram, MarkerLineChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PaperVsCashReconciler } from "../../../components/nbe/PaperVsCashReconciler";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  DarkLedgerGrid,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep18Ui";
import { buildBeatSfx, getBeat, getEp18Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp18Chapter("ch03");
const B1 = getBeat(CH03, "barzel_1974_time_price"); // 0..901 (901f)
const B2 = getBeat(CH03, "stockholm_894k_queue"); // 901..1748 (847f)
const B3 = getBeat(CH03, "deadweight_burned_years"); // 1748..2912 (1164f)

const S1 = sliceSubShots(B1, 130); // 7 shots: [129,129,129,129,129,128,128]
const S2 = sliceSubShots(B2, 142); // 6 shots: [142,141,141,141,141,141]
const S3 = sliceSubShots(B3, 130); // 9 shots: [130,130,130,129,129,129,129,129,129]

/**
 * 7 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](129, broll_13_desk_clock) + S1[4](129, broll_12_coastal_hourglass)
 * + S2[0](142, broll_14_waterfront_apartments) + S2[3](141, broll_15_skyline_towers)
 * + S3[0](130, broll_11_ocean_waves_calm) + S3[4](129, broll_01_coast_aerial)
 * + S3[7](129, broll_17_key_handover) = 929f (31.9% of 2912f).
 */
export const brollDurationFrames = 929;

export const Ep18Ch03RationingByWaiting: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.19}
        bgmUnderVoVol={0.1}
        bgmOutroVol={0.18}
        silenceDips={[
          { startFrame: 885, endFrame: 901, fadeFrames: 5 },
          { startFrame: 1732, endFrame: 1748, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: barzel_1974_time_price (0..901) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_13_desk_clock.mp4"
            mode="fullbleed"
            kicker="CHAPTER 03 · CURRENCY #1: RATIONING BY WAITING (TIME)"
          />
          <div style={{ position: "absolute", right: 88, top: 238, zIndex: 32 }}>
            <HeroMetricCard tag="BARZEL (1974) LAW" sub="Cap cash at $0 — the queue grows to equilibrium!" accent="ink" width={480}>
              TIME = $
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="First-come, first-served sounds egalitarian — until you run the math!" left={88} bottom={118} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={34}>
            <SafeKicker label="YORAM BARZEL (APRIL 1974) · JOURNAL OF LAW AND ECONOMICS" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="YORAM BARZEL · JOURNAL OF LAW AND ECONOMICS VOL. 17, NO. 1 (APR 1974), PP. 73–95"
              filingMeta='"A THEORY OF RATIONING BY WAITING"'
              excerptLines={[
                { text: "When a scarce good is priced below market clearing — or given away at zero monetary price:" },
                {
                  text: "The waiting queue lengthens until the time-cost of waiting equals the full market clearing price.",
                  highlightPhrase: "time-cost of waiting equals the full market clearing price",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Unlike a cash payment, nobody receives the hours spent standing in line — they vanish as pure waste.",
                  highlightPhrase: "nobody receives the hours spent standing in line",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Money transfers wealth; queues destroy life-hours!"
              startFrame={0}
              x={88}
              y={192}
              width={1180}
            />
            <div style={{ position: "absolute", right: 88, top: 264 }}>
              <HeroMetricCard tag="SELLER RECEIVES" sub="Burned queue time enriches nobody!" accent="red" width={460}>
                0 HOURS
              </HeroMetricCard>
            </div>
            <SourceBadge tag="J. LAW & ECON." text="BARZEL (1974) · UNIVERSITY OF CHICAGO PRESS · DOI 10.1086/466785" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={35}>
              <SafeKicker label="TRANSFER PAYMENT vs. DEADWEIGHT TIME DESTRUCTION" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 190 }}>
                <PaperVsCashReconciler
                  filingTag="BARZEL (1974) WELFARE AUDIT · CASH TRANSFER vs. QUEUE BURN"
                  leftTitle="MARKET LEASE BID"
                  leftSubtitle="VALUE TRANSFERRED, ZERO BURNED"
                  leftRows={[
                    { label: "Surfer Pays Annual Credits", value: "-100 CR", tone: "ink" },
                    { label: "Commons Pool Receives", value: "+100 CR", tone: "ink", highlight: true },
                    { label: "Human Life-Years Destroyed", value: "0.0 YRS", tone: "muted" },
                  ]}
                  leftTotalLabel="NET SOCIAL RETENTION"
                  leftTotalValue="100% KEPT"
                  bridgeLabel="SWAP TO QUEUE"
                  rightTitle="ZERO-DOLLAR QUEUE"
                  rightSubtitle="PURE DEADWEIGHT DISSIPATION"
                  rightRows={[
                    { label: "Monetary Rent Charged", value: "$0.00", tone: "muted" },
                    { label: "Youth Burned on Waitlist", value: "-21.0 YRS", tone: "red", highlight: true },
                    { label: "Hours Collected by Society", value: "0.0 YRS", tone: "strike" },
                  ]}
                  rightTotalLabel="NET HUMAN TIME LOST"
                  rightTotalValue="-21.0 YRS"
                  stampLabel="100% DEADWEIGHT"
                  footerCaption="Dollar bids move purchasing power from buyer to seller; waiting lines burn decades into thin air."
                  startFrame={-8}
                  stampFrame={8}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={36}>
            <SafeKicker label="WHERE DOES A 21-YEAR WAIT GO?" tone="ink" />
            <MarkerFlowDiagram
              title="Cash Transfer Loop vs. Queue Time Incinerator"
              subtitle="YORAM BARZEL'S RATIONING-BY-WAITING EQUILIBRIUM"
              layout="horizontal"
              nodes={[
                { id: "hh", label: "3,000 FAMILIES", sub: "Want 1 Beach Lot" },
                { id: "gate", label: "$0 PRICE CAP", sub: "Cash Bids Banned", isRed: true },
                { id: "queue", label: "21-YR WAITLIST", sub: "894,592 In Line", isRed: true },
                { id: "void", label: "BURNED YOUTH", sub: "Nobody Collects It" },
              ]}
              edges={[
                { from: "hh", to: "gate", label: "ALL APPLY" },
                { from: "gate", to: "queue", label: "LINE GROWS", isRed: true },
                { from: "queue", to: "void", label: "100% LOST", isRed: true },
              ]}
              x={88}
              y={188}
              width={1744}
              height={620}
              startFrame={-14}
            />
            <SourceBadge tag="BARZEL EQUILIBRIUM" text="QUEUE EXPANDS UNTIL MARGINAL ENTRANT QUITS OUT OF EXHAUSTION" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_12_coastal_hourglass.mp4"
            mode="fullbleed"
            kicker="IRREVERSIBLE BIOLOGICAL CURRENCY · HUMAN LIFESPAN"
          />
          <div style={{ position: "absolute", right: 88, top: 240, zIndex: 32 }}>
            <HeroMetricCard tag="ROBOTS CAN'T PRINT" sub="Your twenties and thirties never come back!" accent="red" width={480}>
              <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color="#FFFFFF">
                <span>1 LIFETIME</span>
              </RedPenWrap>
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Even in an AI utopia, humans still get one finite biological clock!" left={88} bottom={118} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={37}>
            <SafeKicker label="EMPIRICAL EXHIBIT · STOCKHOLM, SWEDEN" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 236, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 96, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96 }}>
                STOCKHOLM DIDN'T JUST THEORIZE THIS.
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 88, fontWeight: 700, color: "#FFFFFF", marginTop: 14, lineHeight: 0.98 }}>
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>THEY BUILT AN 894,592-PERSON LINE.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Strict utility-value rent caps + one municipal housing queue!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 222 }}>
              <HeroMetricCard tag="QUEUE HEADCOUNT" sub="Nearly 900,000 people waiting!" accent="red" width={470}>
                894,592
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep18/queue_dispenser_cutout.png"
              tag="BOSTADSFÖRMEDLINGEN"
              caption="Jan 19, 2026 official Stockholm housing queue"
              width={470}
            />
            <SourceBadge dark tag="OFFICIAL AGENCY" text="BOSTADSFÖRMEDLINGEN I STOCKHOLM AB · MUNICIPAL HOUSING EXCHANGE" left={88} bottom={64} />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={38}>
            <SafeKicker label="STOCKHOLM MUNICIPAL HOUSING QUEUE EXPLOSION (2000–2026)" tone="ink" />
            <MarkerLineChart
              title="Stockholm Housing Queue Headcount Surge"
              subtitle="BOSTADSFÖRMEDLINGEN REGISTERED APPLICANTS (THOUSANDS · 2000–2026)"
              series={[
                {
                  name: "Active Queue (Thousands)",
                  isRed: true,
                  points: [
                    { label: "2000", value: 74 },
                    { label: "2010", value: 311 },
                    { label: "2016", value: 554 },
                    { label: "2020", value: 706 },
                    { label: "2026", value: 895 },
                  ],
                },
              ]}
              annotation={{ pointIndex: 4, seriesIndex: 0, text: "894,592 in line!" }}
              x={88}
              y={184}
              width={1140}
              height={660}
              startFrame={-24}
            />
            <div style={{ position: "absolute", right: 88, top: 256 }}>
              <HeroMetricCard tag="QUEUE TO TURNOVER" sub="42.9 queued applicants per annual flat!" accent="light" width={490}>
                42.9 : 1
              </HeroMetricCard>
            </div>
            <SourceBadge tag="2026 RELEASE" text="894,592 ACTIVE QUEUE ÷ 20,861 APARTMENTS MEDIATED IN 2025" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: stockholm_894k_queue (901..1748) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_14_waterfront_apartments.mp4"
            mode="fullbleed"
            kicker="STOCKHOLM ARCHIPELAGO · PRIME WATERFRONT ISLAND DISTRICTS"
          />
          <div style={{ position: "absolute", right: 88, top: 240, zIndex: 32 }}>
            <HeroMetricCard tag="INNERSTADEN WAIT" sub="Sign up at 18 — get keys near age 39!" accent="red" width={480}>
              21.0 YRS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Look at the January 19, 2026 Bostadsförmedlingen numbers by district!" left={88} bottom={118} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={39}>
              <SafeKicker label="STOCKHOLM WAIT TIMES BY POSITIONAL DESIRABILITY (JAN 2026 REPORT)" tone="red" />
              <MarkerChart
                title="Years Spent Waiting in Stockholm's Housing Queue"
                subtitle="BOSTADSFÖRMEDLINGEN ANNUAL REPORT (JAN 19, 2026 · YEARS IN LINE)"
                data={[
                  { label: "Region Avg", value: 9.0, displayValue: "9.0 YRS" },
                  { label: "City Avg", value: 12.4, displayValue: "12.4 YRS" },
                  { label: "Södermalm", value: 19.4, displayValue: "19.4 YRS" },
                  { label: "Innerstaden", value: 21.0, displayValue: "21.0 YRS", isRed: true },
                ]}
                x={88}
                y={186}
                width={1140}
                height={650}
                startFrame={-28}
              />
              <div style={{ position: "absolute", right: 88, top: 266 }}>
                <HeroMetricCard tag="MOVE-IN BIRTHDAY" sub="Register at 18 → move in at 39!" accent="ink" width={470}>
                  <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color={NBE_COLORS.red}>
                    <span>AGE 39</span>
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <SourceBadge tag="PRIMARY ARCHIVE" text="BOSTADSFÖRMEDLINGEN I STOCKHOLM · JAN 19, 2026 ANNUAL STATS" left={88} bottom={64} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={40}>
            <SafeKicker label="WHO ACTUALLY WINS A SENIORITY QUEUE?" tone="ink" />
            <PnLStatement
              filingTag="TRACK 3  ·  SENIORITY QUEUE AUDIT"
              title="GENERATIONAL QUEUE BIAS AUDIT"
              period="WHY SENIORITY RATIONING PUNISHES OUTSIDERS & YOUTH"
              x={88}
              y={202}
              width={1090}
              rows={[
                { label: "Local Insider Registered on 18th Birthday", value: "21 YRS ACCRUED" },
                { label: "24-Yr-Old Nurse Moving In (Back of Line)", value: "0.0 YRS", highlightRed: true },
                { label: "Young Family Needing Extra Bedroom Now", value: "LOCKED OUT" },
                { label: "70-Year-Old Empty-Nester Holding Cheap Flat", value: "NEVER LEAVES", isTotal: true },
              ]}
              circleRowIndex={1}
              circleStartFrame={8}
            />
            <div style={{ position: "absolute", right: 88, top: 260 }}>
              <HeroMetricCard tag="NEWCOMER PENALTY" sub="Birthplace & age replace willingness to pay!" accent="red" width={470}>
                LOCKED OUT
              </HeroMetricCard>
            </div>
            <SourceBadge tag="ASSAR LINDBECK" text="SWEDISH ECONOMIST: RENT CONTROL & QUEUES FREEZE MOBILITY" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_15_skyline_towers.mp4"
            mode="fullbleed"
            kicker="HOARDING & ZERO TURNOVER · NEVER SURRENDER A GOLDEN TICKET"
          />
          <div style={{ position: "absolute", right: 88, top: 240, zIndex: 32 }}>
            <HeroMetricCard tag="TURNOVER VELOCITY" sub="Give up the lease and re-enter a 21-year line!" accent="light" width={480}>
              FROZEN
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Once you wait 21 years for a waterfront flat, you never let it go!" left={88} bottom={118} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.78} />
          <MotionHold seed={41}>
            <SafeKicker label="THE SHADOW MARKET UNDERNEATH EVERY WAITLIST" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 234, width: 1050 }}>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 96, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96 }}>
                BAN LEGAL PRICES AND UNDER-THE-TABLE KEY MONEY EMERGES.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Expensive sublets, illicit contract swaps, and whispered favors!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 224 }}>
              <HeroMetricCard tag="BLACK-MARKET RENT" sub="Opaque cash replaces transparent leases!" accent="ink" width={470}>
                KEY MONEY
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep18/house_key_cutout.png"
              tag="SHADOW LEASE MARKET"
              caption="Under-the-table sublets & key-money transfers"
              width={470}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={42}>
            <SafeKicker label="NOW SCALE STOCKHOLM TO A $0 MALIBU BEACH HOUSE" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep18/queue_dispenser_cutout.png"
              backgroundWord="50 YRS"
              backgroundWordColor={NBE_COLORS.red}
              x={88}
              y={176}
              width={1040}
              height={744}
              cutoutWidth={380}
            />
            <div style={{ position: "absolute", right: 88, top: 258 }}>
              <HeroMetricCard tag="MALIBU AT $0 RENT" sub="10M applicants ÷ 1,200 beachfront homes!" accent="light" width={490}>
                <RedPenWrap mode="circle" startFrame={8} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>DECADE LINE</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="SCALING TEST" text="IN STOCKHOLM TENANTS STILL PAY RENT — AT $0 RENT THE QUEUE EXPLODES" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: deadweight_burned_years (1748..2912) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_11_ocean_waves_calm.mp4"
            mode="fullbleed"
            kicker="AT $0 RENT + $0 COMMUTE · MILLIONS JOIN THE MALIBU LIST"
          />
          <div style={{ position: "absolute", right: 88, top: 240, zIndex: 32 }}>
            <HeroMetricCard tag="COST TO CLICK 'JOIN'" sub="Zero dollars to put your name in line!" accent="ink" width={470}>
              $0 ENTRY
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Sign up at eighteen — unlock one beachfront summer in your seventies!" left={88} bottom={118} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <DeskCameraCanvas
          worldWidth={1920}
          worldHeight={1080}
          keyframes={[
            { frame: 0, fx: 945, fy: 540, zoom: 1.01 },
            { frame: S3[1].durationFrames - 8, fx: 975, fy: 540, zoom: 1.03 },
          ]}
        >
          <SafeKicker label="THE LIFETIME QUEUE TIMELINE" tone="red" left={104} />
          <ThermalReceipt
            header="MALIBU PUBLIC QUEUE TICKET"
            subHeader="ZERO-DOLLAR WAITLIST RECEIPT"
            items={[
              { label: "Age 18 · Click 'Join Queue'", price: "#8,412,900" },
              { label: "Age 35 · Surfing Prime Passes", price: "STILL INLAND" },
              { label: "Age 55 · Kids Move Out", price: "#1,120,400" },
              { label: "Age 74 · 1-Month Beach Slot", price: "UNLOCKED" },
            ]}
            circleIndex={3}
            circleStartFrame={8}
            printStartFrame={-45}
            x={108}
            y={198}
            width={580}
            rotationDeg={-1.3}
          />
          <div style={{ position: "absolute", left: 760, top: 254, width: 1040 }}>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.08 }}>
              {"A lifelong surfer spends her twenties, thirties, and forties "}
              <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                <span>locked out of the waves.</span>
              </RedPenWrap>
            </div>
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: NBE_COLORS.red, marginTop: 24 }}>
              Seniority measures how early you clicked — never how much you care!
            </div>
          </div>
          <SourceBadge tag="ALLOCATION FAILURE" text="ZERO PREFERENCE INTENSITY SIGNAL INSIDE A CHRONOLOGICAL WAITLIST" left={108} bottom={66} />
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <DarkLedgerGrid />
            <MotionHold seed={43}>
              <SafeKicker label="DIGITAL BOT CAMPS & PROXY QUEUERS" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 238, width: 1060 }}>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.98 }}>
                  TRY CAMPING LINES OR FAST-CLICK APPS AND AI BOTS WIN IN 0.002 SECONDS.
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                  Concert drops & restaurant reservations already turn into bot wars!
                </div>
              </div>
              <div style={{ position: "absolute", right: 88, top: 224 }}>
                <HeroMetricCard tag="BOT CHECKOUT LATENCY" sub="Scripts beat humans every single drop!" accent="red" width={470}>
                  2 MSEC
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep18/queue_dispenser_cutout.png"
                tag="AUTOMATED QUEUE BOTS"
                caption="Zero-price drops reward fastest automated scripts"
                width={470}
              />
              <SourceBadge dark tag="QUEUE ARBITRAGE" text="BARZEL (1974): RATIONING BY WAITING REWARDS LOWEST TIME-COST OR FASTEST BOT" left={88} bottom={64} />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={44}>
            <SafeKicker label="CURRENCY #1 VERDICT · RATIONING BY WAITING" tone="red" />
            <PnLStatement
              filingTag="BARZEL (1974)  ·  WELFARE VERDICT"
              title="MECHANISM 01 AUDIT · PUBLIC WAITLIST QUEUE"
              period="TESTED AGAINST EFFICIENCY, FAIRNESS & DEADWEIGHT LOSS"
              x={88}
              y={202}
              width={1080}
              rows={[
                { label: "Matches Beach House to Passionate Surfer?", value: "FAILS (AGE ONLY)" },
                { label: "Open to Young Newcomers & Movers?", value: "FAILS (21-YR WALL)" },
                { label: "Compensates the 2,999 Excluded Families?", value: "$0.00", highlightRed: true },
                { label: "Human Life-Hours Burned in Waiting", value: "100% DEADWEIGHT", isTotal: true },
              ]}
              circleRowIndex={2}
              circleStartFrame={8}
            />
            <ForensicStamp
              topLabel="BOSTADSFÖRMEDLINGEN 2026"
              text="TIME BURNED"
              subLabel="21.0-YR DEADWEIGHT LOSS"
              x={1320}
              y={324}
              width={500}
              startFrame={6}
              rotationDeg={-3.8}
            />
            <SourceBadge tag="VERDICT 01" text="BARZEL (1974) + BOSTADSFÖRMEDLINGEN (2026): WAITING DESTROYS VALUE" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_01_coast_aerial.mp4"
            mode="fullbleed"
            kicker="IF WAITING LINES BURN DECADES, WHY NOT FLIP A COIN?"
          />
          <div style={{ position: "absolute", right: 88, top: 242, zIndex: 32 }}>
            <HeroMetricCard tag="NEXT CANDIDATE" sub="Equal random lottery odds for every adult!" accent="light" width={470}>
              LOTTERY
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Why not put every citizen in a verifiable annual beach-house lottery?" left={88} bottom={118} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={45}>
            <SafeKicker label="THE APPEAL OF PURE RANDOMNESS" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep18/house_key_cutout.png"
              backgroundWord="1 / 3000"
              backgroundWordColor={NBE_COLORS.ink}
              x={88}
              y={180}
              width={1060}
              height={732}
              cutoutWidth={480}
            />
            <div style={{ position: "absolute", right: 88, top: 258 }}>
              <HeroMetricCard tag="EQUAL DRAW ODDS" sub="Zero seniority bias, zero privilege!" accent="red" width={480}>
                0.033%
              </HeroMetricCard>
            </div>
            <SourceBadge tag="CURRENCY #2" text="RANDOM LOTTERY ALLOCATION · U.S. NATIONAL PARKS PERMIT MODEL" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={46}>
            <SafeKicker label="NOBEL LAUREATE ALVIN ROTH'S TWO-BRANCH LOTTERY FORK" tone="red" />
            <MarkerFlowDiagram
              title="Alvin Roth's Inescapable Lottery Design Fork"
              subtitle="EVERY SCARCE PERMIT LOTTERY SPLITS INTO ONE OF TWO OUTCOMES"
              layout="triangle"
              nodes={[
                { id: "win", label: "RANDOM WINNER", sub: "1 / 3,000 Malibu Draw" },
                { id: "ban", label: "FORK A: NO TRADE", sub: "Surfers Locked Inland", isRed: true },
                { id: "swap", label: "FORK B: SWAPS ON", sub: "Shadow Cash in < 24h", isRed: true },
              ]}
              edges={[
                { from: "win", to: "ban", label: "ID LOCKED", isRed: true },
                { from: "win", to: "swap", label: "PERMITS TRADE", isRed: true },
              ]}
              x={88}
              y={182}
              width={1180}
              height={660}
              startFrame={-22}
            />
            <div style={{ position: "absolute", right: 88, top: 256 }}>
              <HeroMetricCard tag="ALVIN ROTH (2015)" sub="Ban swaps = waste · Allow swaps = money!" accent="ink" width={470}>
                2 FORKS
              </HeroMetricCard>
            </div>
            <SourceBadge tag="ALVIN ROTH (2015)" text="WHO GETS WHAT — AND WHY · NOBEL MEMORIAL PRIZE IN ECONOMICS" left={88} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_17_key_handover.mp4"
            mode="fullbleed"
            kicker="CURRENCY #2 & #3 AHEAD · LOTTERIES, POW CAMPS & SOVIET DACHAS"
          />
          <div style={{ position: "absolute", right: 88, top: 242, zIndex: 32 }}>
            <HeroMetricCard tag="SHADOW CURRENCY" sub="Watch cash resurrect itself in < 24 hours!" accent="ink" width={480}>
              &lt; 24 HRS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Next: what happened inside a 1945 POW camp with zero cash!" left={88} bottom={118} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={47}>
            <SafeKicker label="CHAPTER 04 PREVIEW · TWO MORE NON-MONEY EXPERIMENTS" tone="red" />
            <ThermalReceipt
              header="NEXT ON THE FORENSIC DESK"
              subHeader="CURRENCIES #2 AND #3"
              items={[
                { label: "BLM 'The Wave' Lottery", price: "64 / DAY" },
                { label: "Radford 1945 POW Camp", price: "CIGARETTE $" },
                { label: "Soviet Crimea State Villas", price: "0 RUBLES" },
                { label: "Who Got Every Villa Key?", price: "INSIDERS" },
              ]}
              circleIndex={3}
              circleStartFrame={6}
              printStartFrame={-45}
              x={108}
              y={198}
              width={560}
              rotationDeg={-1.2}
            />
            <div style={{ position: "absolute", right: 88, top: 256 }}>
              <HeroMetricCard tag="CHAPTER 04 NEXT" sub="Lotteries, shadow cash & Nomenklatura rank!" accent="red" width={490}>
                2 TRAPS
              </HeroMetricCard>
            </div>
            <SourceBadge tag="TRACK 3 ARCHIVES" text="BLM RECREATION.GOV · RADFORD (1945) · KORNAI (1980) · VOSLENSKY" left={108} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
