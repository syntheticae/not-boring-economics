import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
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
} from "../components/ep07Ui";
import { buildBeatSfx, getBeat, getEp07Chapter, sliceSubShots } from "./chapterHelpers";

const CH02 = getEp07Chapter("ch02");
const B1 = getBeat(CH02, "three_strikes"); // 0..984
const B2 = getBeat(CH02, "money_supply_split"); // 984..1523
const B3 = getBeat(CH02, "cash_scramble"); // 1523..2774

const S1 = sliceSubShots(B1, 145); // [141,141,141,141,140,140,140]
const S2 = sliceSubShots(B2, 145); // [135,135,135,134]
const S3 = sliceSubShots(B3, 145); // [139 x 9]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](141) + S1[2](141) + S1[5](140) = 422
 * B2: S2[2](135) = 135
 * B3: S3[1](139) + S3[4](139) + S3[7](139) = 417
 * Total = 974f (35.1% of 2774f).
 */
export const brollDurationFrames = 974;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep07Ch02TheBankLockout: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 8, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.3, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B2.startFrame + S2[1].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.28, durationFrames: 28 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B3.startFrame + S3[6].startFrame + 10, src: "audio/sfx/seismic_impact.wav", volume: 0.32, durationFrames: 22 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 948, endFrame: 966, fadeFrames: 5 },
          { startFrame: 1485, endFrame: 1503, fadeFrames: 5 },
          { startFrame: 2450, endFrame: 2468, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: three_strikes (0..984) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_01_bank_columns.mp4"
          mode="fullbleed"
          kicker="CHAPTER 02 · THE BANK LOCKOUT"
          markerNote="Not one strike — three."
          badgeText="1966–1976"
          badgeSub="Nearly 1 full year shut"
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={41}>
            <SafeKicker label="CHRONOLOGY · 1966–1976" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Three Irish Bank Strikes (Days Closed)"
              subtitle="Associated Banks closure duration per dispute"
              data={[
                { label: "1966", value: 84, displayValue: "84d" },
                { label: "1970", value: 200, displayValue: "200d", isRed: true },
                { label: "1976", value: 70, displayValue: "70d" },
              ]}
              x={88}
              y={220}
              width={1080}
              height={580}
              seed={41}
            />
            <div style={{ position: "absolute", left: 1260, top: 270 }}>
              <HeroMetricCard tag="1970 LONGEST STRETCH" sub="May 1 – Nov 17, 1970" accent="red" width={500}>
                200d
              </HeroMetricCard>
            </div>
            <SourceBadge tag="ARCHIVE" text="Irish bank strikes (1966, 1970, 1976)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_03_locked_door.mp4"
          mode="split"
          side="left"
          kicker="WAGE DISPUTE"
          markerNote="Overtime & pay stalled."
        >
          <SafeKicker label="APRIL – EARLY 1971" tone="red" left={88} top={112} />
          <ThermalReceipt
            header="STRIKE TIMELINE"
            subHeader="ASSOCIATED BANKS DISPUTES"
            footer="1966 · 1970 · 1976"
            framesPerLine={1}
            items={[
              { label: "1966 Strike", price: "May 7 – Jul 30" },
              { label: "1970 Short Hours", price: "April 1970" },
              { label: "1970 Full Lockout", price: "May 1 – Nov 17" },
              { label: "Normal Clearing", price: "Early 1971" },
              { label: "1976 Strike", price: "Jun 28 – Sep 6" },
            ]}
            circleIndex={2}
            circleStartFrame={14}
            x={88}
            y={230}
            width={620}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={43}>
            <SafeKicker label="THE BIG FOUR LOCKED" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep07/bank_padlock_cutout.png"
              backgroundWord="LOCKED"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={430}
              x={88}
              y={180}
              width={900}
              height={760}
              rotationDeg={-3}
            />
            <ThermalReceipt
              header="ASSOCIATED BANKS (1970)"
              subHeader="CLEARING BANKS CLOSED"
              footer="FOGARTY INQUIRY (1971)"
              framesPerLine={1}
              items={[
                { label: "Bank of Ireland Group", price: "SHUT" },
                { label: "Allied Irish Banks", price: "SHUT" },
                { label: "Northern Bank", price: "SHUT" },
                { label: "Ulster Bank", price: "SHUT" },
              ]}
              highlightIndex={0}
              x={1060}
              y={260}
              width={640}
            />
            <SourceBadge tag="FOGARTY 1971" text="Report of Banks Inquiry (1970 dispute)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={44}>
            <SafeKicker label="NO BANKERS · NO COMPUTERS" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 255 }}>
              <HeroMetricCard tag="TOTAL TIME SHUT" sub="Across all three disputes" accent="ink" width={500}>
                ~1 Year
              </HeroMetricCard>
            </div>
            <ThermalReceipt
              header="WHAT FROZE?"
              subHeader="MAY 1 – NOV 17, 1970"
              footer="NO DIGITAL BACKUP"
              framesPerLine={1}
              items={[
                { label: "Branch Teller Windows", price: "LOCKED" },
                { label: "Central Cheque Clearing", price: "OFFLINE" },
                { label: "Safe Deposit Vaults", price: "SEALED" },
                { label: "Title Deeds Inside", price: "TRAPPED" },
              ]}
              circleIndex={1}
              circleStartFrame={14}
              x={740}
              y={230}
              width={680}
              rotationDeg={1.5}
            />
            <SourceBadge tag="CBI 1971" text="Clearing banks held central settlement rails" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_02_town_square.mp4"
          mode="fullbleed"
          kicker="DAY 01 · MAIN STREET"
          markerNote="Paydays couldn't wait."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={46}>
            <SafeKicker label="1970 CURRENCY RULE" tone="ink" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="IRISH POUND (IEP · 1970)"
              leftValue={1}
              leftPrefix="£"
              leftSuffix=" = $2.40"
              leftSub="Fixed 1:1 parity — zero FX fee across border"
              unitCount={12}
              unitShape="box"
              rightEyebrow="BRITISH STERLING (GBP · 1970)"
              rightStat="£1 = $2.40"
              rightSub="UK notes spent directly in Irish shops & pubs"
              startFrame={0}
              slamFrame={16}
              x={88}
              y={220}
              width={1740}
              height={600}
            />
            <SourceBadge tag="EXCHANGE RATE" text="1970 fixed sterling link (£1 ≈ $2.40)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: money_supply_split (984..1523) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={51}>
              <SafeKicker label="PAYMENT SYSTEM VS. DEPOSITS" tone="red" left={88} top={112} />
              <MarkerSplitBar
                title="Share of Clearing Payment Supply"
                subtitle="Murphy (1978): ~85% of money supply inaccessible"
                segments={[
                  { label: "Locked Clearing Supply", value: 85, displayValue: "~85%", isRed: true },
                  { label: "Open & Physical Cash", value: 15, displayValue: "~15%" },
                ]}
                x={88}
                y={220}
                width={1160}
                height={330}
              />
              <MarkerSplitBar
                title="Share of Total Bank Deposits"
                subtitle="CBI 1971 overview: ~60% of all Irish deposits"
                segments={[
                  { label: "Associated Banks", value: 60, displayValue: "~60%", isRed: true },
                  { label: "Non-Associated Banks", value: 40, displayValue: "~40%" },
                ]}
                x={88}
                y={585}
                width={1160}
                height={300}
              />
              <SourceBadge tag="CBI / MURPHY" text="Clearing share ~85% · Total deposits ~60%" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={52}>
            <SafeKicker label="FROZEN SHARE" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 260 }}>
              <HeroMetricCard tag="PHYSICAL CASH LEFT" sub="Normal share of money supply" accent="light" width={480}>
                &lt;15%
              </HeroMetricCard>
            </div>
            <ThermalReceipt
              header="HOUSEHOLD PAYCHECKS"
              subHeader="SURVEYED SHARE PAID IN CASH"
              footer="CENTRAL BANK OF IRELAND"
              framesPerLine={1}
              items={[
                { label: "Before Strike (Early 1970)", price: "~50%" },
                { label: "During Strike (Mid-1970)", price: "~60%" },
                { label: "Change", price: "+10 pts" },
              ]}
              circleIndex={1}
              circleStartFrame={16}
              x={720}
              y={250}
              width={660}
              rotationDeg={-1.5}
            />
            <SourceBadge tag="KRUEGER 2018" text="Central Bank of Ireland survey cited" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_07_cash_hands.mp4"
          mode="fullbleed"
          kicker="CASH SCRAMBLE"
          markerNote="Everyone hunted physical notes."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={54}>
            <SafeKicker label="SUBSTITUTE RAILS" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 235, right: 88 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.08 }}>
                When the Big Four locked,{" "}
                <RedPenWrap mode="underline" startFrame={14} padX={8} padY={10} color={NBE_COLORS.red}>
                  money poured into every open door.
                </RedPenWrap>
              </div>
            </div>
            <ForensicStamp
              topLabel="NON-ASSOCIATED BANKS"
              text="+70%"
              subLabel="+£100M deposits (Apr–Nov 1970)"
              x={110}
              y={530}
              width={560}
              startFrame={18}
              rotationDeg={-2.5}
            />
            <SourceBadge tag="CBI 1971" text="Temporary surge reversed after reopening" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: cash_scramble (1523..2774) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={61}>
              <SafeKicker label="APR–NOV 1970 INFLOWS" tone="red" left={88} top={112} />
              <MarkerChart
                title="Where Ireland's Cash & Deposits Ran (£M)"
                subtitle="Central Bank of Ireland (1971) & Krueger (2018)"
                data={[
                  { label: "Non-Assoc.", value: 100, displayValue: "+£100M", isRed: true },
                  { label: "Post Office", value: 43, displayValue: "+£43M" },
                  { label: "UK Pounds", value: 35, displayValue: "+£35M" },
                  { label: "Irish Cash", value: 18, displayValue: "+£18M" },
                  { label: "Bldg Soc.", value: 16, displayValue: "+£16M" },
                ]}
                x={88}
                y={210}
                width={1180}
                height={610}
                seed={61}
              />
              <div style={{ position: "absolute", left: 1320, top: 270 }}>
                <HeroMetricCard tag="UK POUNDS JUMP" sub="£5M → ~£40M circulating" accent="red" width={480}>
                  8×
                </HeroMetricCard>
              </div>
              <SourceBadge tag="CBI 1971" text="Note: Non-Associated surge mostly reversed" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_07_cash_hands.mp4"
          mode="fullbleed"
          kicker="CASH INFLOW"
          markerNote="UK notes filled Irish tills."
          badgeText="£5M → £40M"
          badgeSub="~25% of Irish currency"
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={63}>
            <SafeKicker label="POST OFFICE & BUILDING SOC." tone="ink" left={88} top={112} />
            <MarkerSplitBar
              title="Emergency Savings Counter Surge"
              subtitle="Mid-April to mid-November 1970 inflows"
              segments={[
                { label: "Post Office Savings", value: 43, displayValue: "+£43M", isRed: true },
                { label: "Building Societies", value: 16, displayValue: "+£16M" },
              ]}
              x={88}
              y={240}
              width={1160}
              height={460}
            />
            <div style={{ position: "absolute", left: 1310, top: 275 }}>
              <HeroMetricCard tag="IRISH NOTES OUT" sub="+12%+ circulation rise" accent="light" width={480}>
                +£18M
              </HeroMetricCard>
            </div>
            <SourceBadge tag="KRUEGER 2018" text="Post Office +£43M · Building Soc. +£16M" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={64}>
            <SafeKicker label="WHY IT STILL WASN'T ENOUGH" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="CASH SHORTAGE MATH"
              subHeader="CBI (1971) & MURPHY (1978)"
              footer="NOTES COULDN'T COVER £5B"
              framesPerLine={1}
              items={[
                { label: "Normal Irish cash", price: "Small slice" },
                { label: "Extra UK pounds", price: "+£35M" },
                { label: "Extra Irish notes", price: "+£18M" },
                { label: "Total cash boost", price: "+£53M" },
                { label: "Uncleared cheque need", price: "£5,000M" },
              ]}
              circleIndex={4}
              circleStartFrame={16}
              x={600}
              y={210}
              width={700}
              rotationDeg={-1.2}
            />
            <ContrastPenTag text="Nearly 100× bigger!" left={110} top={360} tone="red" fontSize={44} />
            <SourceBadge tag="CBI / MURPHY" text="Physical notes couldn't carry £5B volume" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_07_cash_hands.mp4"
          mode="split"
          side="right"
          kicker="WAGE DAY"
          markerNote="Cash-paid share climbed."
        >
          <SafeKicker label="HOUSEHOLD SHIFT" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="PAID IN CASH" sub="Up from ~50% pre-strike" accent="ink" width={480}>
              ~60%
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Still 40% without cash!" left={88} bottom={120} tone="red" fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={66}>
            <SafeKicker label="TEMPORARY DETOUR" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep07/bank_padlock_cutout.png"
              backgroundWord="£40M"
              backgroundWordColor={NBE_COLORS.ink}
              cutoutWidth={410}
              x={90}
              y={190}
              width={860}
              height={740}
              rotationDeg={3}
            />
            <div style={{ position: "absolute", left: 1020, top: 290 }}>
              <HeroMetricCard tag="UK NOTES SHARE" sub="~25% of Irish currency pool" accent="red" width={500}>
                8× Jump
              </HeroMetricCard>
            </div>
            <SourceBadge tag="CBI 1971" text="Most temporary deposits flowed back after Nov 17" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={67}>
            <SafeKicker label="THE GAP" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 240, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.08 }}>
                Cash plugged the edges.
                <div style={{ marginTop: 28 }}>
                  <RedPenWrap mode="underline" startFrame={16} padX={8} padY={14} color={NBE_COLORS.red}>
                    <span style={{ color: "#FFFFFF" }}>The middle needed trust.</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <ForensicStamp
              topLabel="THE MISSING PIECE"
              text="11,000 PUBS"
              subLabel="Replaced 4 locked clearing banks"
              x={110}
              y={555}
              width={560}
              startFrame={12}
              rotationDeg={-2.5}
            />
            <div style={{ position: "absolute", left: 1240, top: 510 }}>
              <HeroMetricCard tag="INFORMAL NETWORK" sub="4 locked banks → 11,000 pubs" accent="red" width={480}>
                11,000
              </HeroMetricCard>
            </div>
            <SourceBadge tag="CH02 → CH03" text="Enter Ireland's 11,000 neighborhood pubs" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_02_town_square.mp4"
          mode="fullbleed"
          kicker="LOCAL STREETS"
          markerNote="Every town already had a ledger."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={69}>
            <SafeKicker label="NEXT · THE PUB CLEARINGHOUSE" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="WHO KNEW EVERY REGULAR?"
              subHeader="IRELAND 1970 NETWORK"
              footer="MURPHY (1978) · CORE ECON"
              framesPerLine={1}
              items={[
                { label: "Closed Clearing Banks", price: "4" },
                { label: "Neighborhood Pubs", price: "11,000" },
                { label: "Local Retail Shops", price: "12,000" },
                { label: "Adults per Pub", price: "190" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              x={600}
              y={220}
              width={700}
            />
            <SourceBadge tag="CORE ECON" text="Unit 10 · Murphy (1978)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
