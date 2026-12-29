import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep24Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp24Chapter, sliceSubShots } from "./chapterHelpers";

const CH04 = getEp24Chapter("ch04");
const B1 = getBeat(CH04, "cea_punishment_gap"); // 0..823 (823f)
const B2 = getBeat(CH04, "scotus_kelly_twist"); // 823..1591 (768f)
const B3 = getBeat(CH04, "onion_futures_act_1958"); // 1591..2129 (538f)
const B4 = getBeat(CH04, "burn_down_the_barn"); // 2129..2730 (601f)

const S1 = sliceSubShots(B1, 138); // [138, 137, 137, 137, 137, 137]
const S2 = sliceSubShots(B2, 132); // [128, 128, 128, 128, 128, 128]
const S3 = sliceSubShots(B3, 136); // [135, 135, 134, 134]
const S4 = sliceSubShots(B4, 132); // [121, 120, 120, 120, 120]

/**
 * 7 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch03:
 * S1[0](138, broll_11_courthouse) + S1[3](137, broll_04_harvest_crates)
 * + S2[0](128, broll_12_tractor_field) + S2[4](128, broll_05_freight_farm)
 * + S3[0](135, broll_10_capitol_dc) + S3[2](134, broll_13_harvester)
 * + S4[1](120, broll_06_winter_train) = 920f (33.7% of 2730f).
 */
export const brollDurationFrames = 920;

export const Ep24Ch04CongressAndCourt: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 10, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        bgmMode="master"
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B2.startFrame - 16, endFrame: B2.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: cea_punishment_gap (0..823) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_11_courthouse.mp4"
          mode="fullbleed"
          kicker="CHAPTER 04 · JUNE 1956 FEDERAL COMPLAINT"
          badgeText="REGULATORS STEP IN"
          badgeSub="The Commodity Exchange Authority charged Kosuga, Siegel & National Produce with manipulation."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={412}>
            <SafeKicker label="OFFICIAL USDA RULING · 19 AGRIC. DEC. 603 (1960)" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="USDA COMMODITY EXCHANGE AUTHORITY · DOCKET 72"
              filingMeta="19 AGRIC. DEC. 603 · FINAL ADMINISTRATIVE DECISION (1960)"
              excerptLines={[
                {
                  text: "Respondents Vincent Kosuga, Sam Siegel, and National Produce Distributors charged with downward price manipulation.",
                  highlightPhrase: "downward price manipulation",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Examiners noted an early Texas spring harvest contributed to selling pressure, yet ruled the March crash was artificial.",
                  highlightPhrase: "March crash was artificial",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
                {
                  text: "Penalty imposed: 10-month suspension of Vincent Kosuga's futures trading privileges. Zero prison sentence.",
                },
              ]}
              marginNote="Zero jail time — just a 10-month trading timeout!"
              x={150}
              y={214}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="CEA DOCKET 72" text="19 Agric. Dec. 603 (July 1960)" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={413}>
            <SafeKicker label="FAIRNESS CHECK · EARLY TEXAS HARVEST ALSO HIT MARCH" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 200 }}>
              <EditorialBarChart
                title="TWO FORCES BEHIND THE *MARCH 1956* PLUNGE"
                subtitle="Federal examiners weighed legitimate South Texas spring supply against artificial Chicago dumping"
                rows={[
                  { label: "Early South Texas Spring Harvest (Real Supply)", value: 35, displayValue: "REAL", note: "Natural factor" },
                  { label: "Kosuga & Siegel 1,161 Short Flood + Iowa Loop", value: 92, displayValue: "ARTIFICIAL", isRed: true, note: "CEA ruling!" },
                ]}
                surface="ink"
                framed={false}
                width={1744}
                height={580}
                startFrame={2}
                rowStaggerFrames={14}
                barDurationFrames={20}
                seed={244}
              />
            </div>
            <SourceBadge tag="NUANCE" text="CEA Credited Early Texas Supply Yet Ruled Crash Artificial" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_04_harvest_crates.mp4"
          mode="fullbleed"
          kicker="SOUTH TEXAS SPRING CROP · NATURAL SUPPLY FACTOR"
          badgeText="NOT 100% ONE CAUSE"
          badgeSub="Regulators acknowledged an early Texas harvest weighed on March prices — before proving artificial dumping."
          brightness={1.08}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={415}>
            <SafeKicker label="THE ACTUAL PENALTY HANDED DOWN · 1960" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 214, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                Zero Days in Jail. Ten Months Off the Floor.
              </div>
              <div style={{ marginTop: 32 }}>
                <SplitFlapCounterNBE
                  label="VINCENT KOSUGA FINAL CEA SANCTION"
                  fromValue="MANIPULATION"
                  toValue="10-MO TIMEOUT"
                  flipFrame={12}
                  flipDuration={14}
                  tone="ink"
                  width={780}
                  fontSize={62}
                />
              </div>
            </div>
            <ForensicStamp
              topLabel="CEA DOCKET 72"
              text="0 JAIL TIME"
              subLabel="10-MONTH TRADING SUSPENSION"
              x={1245}
              y={354}
              width={560}
              rotationDeg={-4}
              startFrame={10}
            />
            <SourceBadge tag="19 AGRIC. DEC." text="Administrative Sanction · Zero Criminal Prison Term" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={416}>
            <SafeKicker label="IF THAT STINGS — WAIT FOR THE SUPREME COURT!" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 228, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.03 }}>
                Remember Michigan Grower{" "}
                <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Jack Kelly</span>
                </RedPenWrap>
                ?
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 22 }}>
                He bought 50 carloads under Kosuga&apos;s promise — then took his fight all the way to the U.S. Supreme Court!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 248 }}>
              <HeroMetricCard tag="SUPREME COURT DOCKET" sub="Kelly v. Kosuga · Feb 24, 1959" accent="ink" width={490}>
                <RedPenWrap mode="circle" startFrame={10} padX={12} padY={10} color={NBE_COLORS.red}>
                  <span>7 to 2</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/onion_sack_cutout.png"
              tag="50 CARLOADS ON TRIAL"
              caption="Michigan grower Jack Kelly refused to pay after the crash — sending Chicago's onion corner to SCOTUS."
              left={88}
              bottom={124}
              width={820}
            />
            <SourceBadge tag="358 U.S. 516" text="United States Supreme Court · Decided Feb 24, 1959" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: scotus_kelly_twist (823..1591) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_12_tractor_field.mp4"
          mode="fullbleed"
          kicker="MICHIGAN GROWER JACK KELLY · 50 CARLOADS"
          badgeText="REFUSED TO PAY"
          badgeSub="After the crash gutted his onions, Jack Kelly refused to pay the remaining balance — citing antitrust law."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={422}>
              <SafeKicker label="KELLY v. KOSUGA · 358 U.S. 516 (FEB 24, 1959)" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="JACK KELLY'S DEFENSE (MICHIGAN GROWER)"
                leftValue={50}
                leftSuffix=" CARS"
                leftSub="Argued the entire 50-carload purchase contract was void because Kosuga's side promise broke the Sherman Antitrust Act"
                unitCount={10}
                unitShape="card"
                rightEyebrow="U.S. SUPREME COURT VERDICT"
                rightStat="7–2 KOSUGA"
                rightSub="Justice Brennan ruled: you still must pay for physical onions bought at a fair price — even if a side deal rigged the market!"
                rightCutoutSrc="media/nbe/onion_sack_cutout.png"
                startFrame={0}
                slamFrame={14}
                x={88}
                y={192}
                width={1744}
                height={730}
              />
              <SourceBadge tag="358 U.S. 516" text="Justices Black & Douglas Dissented · 7-2 Majority" right={88} bottom={84} dark />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={423}>
            <SafeKicker label="SUPREME COURT OPINION · JUSTICE WILLIAM BRENNAN" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="KELLY v. KOSUGA · 358 U.S. 516 (1959)"
              filingMeta="OPINION OF THE COURT · DECIDED FEBRUARY 24, 1959 (7–2)"
              excerptLines={[
                {
                  text: "Past the point where the judgment of the Court would itself be enforcing the precise conduct made unlawful by the Act, the courts are to be guided by the overriding general policy...",
                  highlightPhrase: "enforcing the precise conduct",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "The sale of onions at fair value was separable from the alleged non-delivery agreement. Kelly had to pay his remaining bill to Kosuga.",
                  highlightPhrase: "pay his remaining bill",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Kosuga WON at the Supreme Court 7 to 2!"
              x={150}
              y={214}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="JUSTIA" text="Kelly v. Kosuga, 358 U.S. 516 (1959) · Landmark Antitrust Rule" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={424}>
            <SafeKicker label="SUPREME COURT VOTE SPLIT · 358 U.S. 516" tone="ink" />
            <MarkerSplitBar
              title="THE SUPREME COURT RULED *7 TO 2* AGAINST KELLY"
              subtitle="Only Justices Hugo Black and William O. Douglas dissented against enforcing Kosuga's unpaid balance"
              segments={[
                { label: "Majority (Enforce Sale Contract — 7 Justices)", value: 7, displayValue: "7 VOTES", isRed: false },
                { label: "Dissent (Black & Douglas — 2 Justices)", value: 2, displayValue: "2", isRed: true },
              ]}
              x={88}
              y={210}
              width={1744}
              height={340}
              startFrame={2}
            />
            <CutoutSpecimenStrip
              src="media/nbe/silver_dime_cutout.png"
              tag="LANDMARK CONTRACT LAW"
              caption="Today, law schools still teach Kelly v. Kosuga as the rule against using antitrust to dodge paying for delivered goods."
              left={88}
              bottom={124}
              width={860}
            />
            <SourceBadge tag="FEB 24, 1959" text="358 U.S. 516 · Still Cited in U.S. Antitrust Law" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_05_freight_farm.mp4"
          mode="fullbleed"
          kicker="GROWERS OUTRAGED ACROSS THE MIDWEST"
          badgeText="TAKING IT TO CONGRESS"
          badgeSub="Meanwhile, furious onion growers had already marched their battle straight onto Capitol Hill."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={426}>
            <SafeKicker label="CAPITOL HILL SHOWDOWN · 1957–1958" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Michigan Rep.{" "}
                <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Gerald Ford</span>
                </RedPenWrap>{" "}
                Led the Charge.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 22 }}>
                Instead of tightening position caps or adding delivery cities, Congress chose total prohibition!
              </div>
            </div>
            <ForensicStamp
              topLabel="AUGUST 28, 1958"
              text="PUB. L. 85-839"
              subLabel="ONION FUTURES ACT SIGNED"
              x={1245}
              y={350}
              width={560}
              rotationDeg={-3.5}
              startFrame={10}
            />
            <SourceBadge tag="CONGRESS" text="Sponsored by Rep. Gerald Ford (R-MI) & Farm-State Bloc" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: onion_futures_act_1958 (1591..2129) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_10_capitol_dc.mp4"
          mode="fullbleed"
          kicker="AUGUST 28, 1958 · PUBLIC LAW 85-839"
          badgeText="THE ONION FUTURES ACT"
          badgeSub="President Eisenhower signed a nationwide ban erasing onion futures from every U.S. exchange."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/onion_sack_cutout.png"
            label="AUG 28, 1958"
            sublabel="Pub. L. 85-839 signed!"
            position="top-right"
            startFrame={8}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={432}>
              <SafeKicker label="THE ROAD NOT TAKEN · REGULATION vs PROHIBITION" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 196 }}>
                <EditorialBarChart
                  title="CONGRESS SKIPPED *REFORMS* AND CHOSE A *TOTAL BAN*"
                  subtitle="Options debated in 1957–1958 Congressional hearings vs final Public Law 85-839 statute"
                  rows={[
                    { label: "Tighten Individual Trader Position Caps", value: 30, displayValue: "SKIPPED" },
                    { label: "Add Multi-State Approved Delivery Hubs", value: 30, displayValue: "SKIPPED" },
                    { label: "Outlaw Onion Futures Across Every U.S. Board", value: 96, displayValue: "1958 BAN", isRed: true, note: "7 U.S.C. § 13-1" },
                  ]}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={650}
                  startFrame={2}
                  rowStaggerFrames={12}
                  barDurationFrames={20}
                  seed={245}
                />
              </div>
              <SourceBadge tag="72 STAT. 1013" text="Onion Futures Act · Signed Aug 28, 1958" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_13_harvester.mp4"
          mode="fullbleed"
          kicker="FARM-STATE POLITICS · MICHIGAN & WESTERN GROWERS"
          badgeText="ALL BOARDS BANNED"
          badgeSub="Growers convinced Washington that speculators — not delivery bottlenecks — destroyed their crop."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={434}>
            <SafeKicker label="CME PRESIDENT EVERETTE HARRIS · CONGRESSIONAL WARNING" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="CHICAGO MERCANTILE EXCHANGE · TESTIMONY & FEDERAL SUIT"
              filingMeta="CME PRESIDENT EVERETTE HARRIS · CME v. TIEKEN, 178 F. SUPP. 779"
              excerptLines={[
                {
                  text: "CME president Everette Harris warned lawmakers they were burning down the barn to find a suspected rat.",
                  highlightPhrase: "burning down the barn",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "CME won a preliminary injunction freezing enforcement on Sept 26, 1958 — keeping the pit open for over a year.",
                  highlightPhrase: "freezing enforcement",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
                {
                  text: "On Nov 10, 1959, a Chicago federal court upheld the Onion Futures Act as constitutional.",
                },
              ]}
              marginNote="First entire commodity futures market erased by statute!"
              x={150}
              y={214}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="178 F. SUPP. 779" text="Chicago Mercantile Exchange v. Tieken (N.D. Ill. 1959)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: burn_down_the_barn (2129..2730) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={441}>
              <SafeKicker label="THE 14-MONTH LEGAL BATTLE · 1958–1959 TIMELINE" tone="red" />
              <MarkerFlowDiagram
                title="HOW AN ENTIRE MARKET WAS *ERASED BY STATUTE*"
                subtitle="From Eisenhower's signature through a 14-month injunction to permanent closure in Nov 1959"
                nodes={[
                  { id: "sign", label: "AUG 28, 1958", sub: "Eisenhower signs law" },
                  { id: "inj", label: "SEPT 26, 1958", sub: "CME wins injunction" },
                  { id: "upheld", label: "NOV 10, 1959", sub: "CME v. Tieken upheld", isRed: true },
                  { id: "gone", label: "PIT ERASED", sub: "1st in U.S. history", isRed: true },
                ]}
                edges={[
                  { from: "sign", to: "inj", label: "CME Sues" },
                  { from: "inj", to: "upheld", label: "14 Months", isRed: true },
                  { from: "upheld", to: "gone", label: "Closed", isRed: true },
                ]}
                layout="horizontal"
                x={88}
                y={212}
                width={1744}
                height={620}
                startFrame={2}
              />
              <SourceBadge tag="178 F. SUPP. 779" text="Sept 26, 1958 Injunction -> Nov 10, 1959 Upheld" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_06_winter_train.mp4"
          mode="fullbleed"
          kicker="NOVEMBER 10, 1959 · FEDERAL COURT RULING"
          badgeText="CME v. TIEKEN UPHELD"
          badgeSub="After a 14-month freeze, a Chicago federal court upheld Congress's power to erase the onion pit."
          brightness={1.04}
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={980}
            y={460}
            width={620}
            height={110}
            label="FIRST COMMODITY PIT ERASED BY STATUTE"
            startFrame={10}
            durationFrames={98}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={443}>
            <SafeKicker label="U.S. FINANCIAL HISTORY · NOVEMBER 1959" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 204, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                Burning Down the Barn to Catch One Suspected Rat.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 40, fontWeight: 700, color: "rgba(255,255,255,0.95)", marginTop: 14 }}>
                — CME President Everette Harris, testifying before Congress in 1958
              </div>
              <div style={{ marginTop: 26 }}>
                <SplitFlapCounterNBE
                  label="FIRST U.S. FUTURES MARKET ERASED BY FEDERAL STATUTE"
                  fromValue="AUG 1958 SIGNED"
                  toValue="NOV 1959 BANNED"
                  flipFrame={12}
                  flipDuration={14}
                  tone="ink"
                  width={780}
                  fontSize={58}
                />
              </div>
            </div>
            {/* Right-side high-contrast white forensic court-record card */}
            <div
              style={{
                position: "absolute",
                right: 88,
                top: 204,
                width: 600,
                backgroundColor: "#FDFDFB",
                border: `4px solid ${NBE_COLORS.ink}`,
                borderTop: `12px solid ${NBE_COLORS.ink}`,
                padding: "24px 28px",
                boxShadow: "0 24px 48px rgba(17,17,17,0.34)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingBottom: 10, marginBottom: 16 }}>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.7, color: NBE_COLORS.red }}>
                  CME v. TIEKEN · 178 F. SUPP. 779
                </span>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, color: NBE_COLORS.muted }}>
                  N.D. ILL. 1959
                </span>
              </div>
              {[
                { k: "Aug 28, 1958", v: "Pub. L. 85-839 signed", accent: false },
                { k: "Sept 26, 1958", v: "CME freezes ban via injunction", accent: false },
                { k: "Nov 10, 1959", v: "Court upholds permanent ban", accent: true },
              ].map((row) => (
                <div key={row.k} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12, paddingBottom: 8, borderBottom: "1px dashed rgba(17,17,17,0.16)" }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: row.accent ? NBE_COLORS.red : NBE_COLORS.ink }}>{row.k}</span>
                  <span style={{ fontFamily: NBE_FONTS.body, fontSize: 17, fontWeight: 700, color: row.accent ? NBE_COLORS.red : NBE_COLORS.inkSoft }}>{row.v}</span>
                </div>
              ))}
              <div style={{ backgroundColor: NBE_COLORS.ink, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: "#FFFFFF", letterSpacing: 1.4 }}>
                  STATUTORY PRECEDENT
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: NBE_COLORS.red }}>
                  1ST IN U.S.
                </span>
              </div>
            </div>
            <ForensicStamp
              topLabel="NOV 10, 1959"
              text="MARKET ERASED"
              subLabel="FIRST IN U.S. HISTORY"
              x={1245}
              y={642}
              width={560}
              rotationDeg={-3.2}
              startFrame={10}
            />
            <CutoutSpecimenStrip
              src="media/nbe/onion_sack_cutout.png"
              tag="PERMANENT EXCHANGE CLOSURE"
              caption="Rather than widen delivery hubs or tighten trader caps, Washington erased America's entire onion futures market."
              left={88}
              bottom={124}
              width={820}
            />
            <SourceBadge tag="CME ARCHIVE" text="Everette Harris Testimony · CME v. Tieken (1959)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={444}>
            <SafeKicker label="THE STRUCTURAL QUESTION · CHAPTER 05 NEXT" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 228, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Why Did{" "}
                <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Onions</span>
                </RedPenWrap>{" "}
                Break When Wheat &amp; Corn Survived a Century?
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 22 }}>
                Next: step inside the 3D Chicago cold-storage bottleneck machine!
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/onion_sack_cutout.png"
              tag="BIOLOGICAL CLOCK + ONE DOORWAY"
              caption="Unlike dry grain or gold bars, winter storage onions cannot roll into the next crop year."
              left={88}
              bottom={124}
              width={820}
            />
            <SourceBadge tag="EP24 · CH05" text="Inside the Delivery Bottleneck Machine" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={445}>
            <SafeKicker label="OPENING THE 3D STAGE · CHAPTER 05" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 244, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.02 }}>
                Perishable Inventory Meets a Single-City Choke Point.
              </div>
            </div>
            <ForensicStamp
              topLabel="NEXT CHAPTER"
              text="3D BOTTLENECK"
              subLabel="CHICAGO VAULT <-> CME PIT"
              x={1245}
              y={354}
              width={560}
              rotationDeg={-3}
              startFrame={8}
            />
            <SourceBadge tag="CHAPTER 05" text="Inside the Delivery Bottleneck Machine" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
