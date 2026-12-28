import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep21Ui";
import { MatchingChainBoard } from "../../../components/nbe/MatchingChainBoard";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp21Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp21Chapter("ch03");
const B1 = getBeat(CH03, "early_swap_timeline"); // 0..557 (557f)
const B2 = getBeat(CH03, "combinatorial_explosion"); // 557..1066 (509f)
const B3 = getBeat(CH03, "matching_chain_board"); // 1066..1778 (712f)
const B4 = getBeat(CH03, "norwood_act_unlock"); // 1778..2829 (1051f)

const S1 = sliceSubShots(B1, 142); // 4 shots: [140, 139, 139, 139]
const S2 = sliceSubShots(B2, 132); // 4 shots: [128, 127, 127, 127]
const S3 = sliceSubShots(B3, 122); // 6 shots: [119, 119, 119, 119, 118, 118]
const S4 = sliceSubShots(B4, 135); // 8 shots: [132, 132, 132, 131, 131, 131, 131, 131]

/**
 * 8 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](140, broll_18_global_skyline) + S1[2](139, broll_12_glass_tower)
 * + S2[1](127, broll_07_desk_notes) + S3[0](119, broll_06_study_team)
 * + S3[4](118, broll_04_lab_clean) + S4[1](132, broll_13_city_skyline)
 * + S4[4](131, broll_02_capitol) + S4[6](131, broll_08_dominoes) = 1037f (36.7% of 2829f).
 */
export const brollDurationFrames = 1037;

export const Ep21Ch03MatchingEngine: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 16, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: early_swap_timeline (0..557) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_18_global_skyline.mp4"
          mode="fullbleed"
          kicker="CHAPTER 03 · 1991 SOUTH KOREA → 2000 UNITED STATES"
          badgeText="EARLY 2-WAY SWAPS"
          badgeSub="Surgeons tried manual two-family swaps long before economists joined — yet scale stayed tiny."
        >
          <BrollFloatingStatChartNBE
            title="EARLY U.S. PAIRED SWAPS"
            unitLabel="OPTN 2006"
            bars={[
              { label: "U.S. Waitlist (2006)", value: 70000, displayValue: "~70,000" },
              { label: "Paired Swaps (2006)", value: 93, displayValue: "93 / YR", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={301}>
            <SafeKicker label="THE EARLY SCALE DROUGHT" tone="red" />
            <PnLStatement
              filingTag="HISTORICAL PAIRED-DONATION TIMELINE"
              title="Why Single-Hospital Swaps Stayed Tiny"
              period="1991 – 2006"
              rows={[
                { label: "First Paired Kidney Swap (South Korea)", value: "1991", pct: "MANUAL" },
                { label: "First U.S. Paired Exchange (Rhode Island)", value: "2000", pct: "2-WAY" },
                { label: "Total U.S. Paired Swaps by 2006", value: "93 / YR", pct: "< 100/YR", highlightRed: true, isTotal: true },
              ]}
              circleRowIndex={2}
              circleStartFrame={14}
              startFrame={-24}
              x={88}
              y={220}
              width={1080}
              footnote="Single hospitals lacked thick enough pools to spot compatible pairs inside their own walls."
            />
            <div style={{ position: "absolute", right: 88, top: 235 }}>
              <HeroMetricCard tag="2006 NATIONAL TOTAL" sub="Across the entire United States" accent="red" width={490}>
                <RedPenWrap mode="circle" startFrame={12} padX={14} padY={10} color="#FFFFFF">
                  <span>93 / YR</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="TIMELINE" text="Roth, Sonmez & Unver · OPTN Historical Archive" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_12_glass_tower.mp4"
          mode="fullbleed"
          kicker="ISOLATED HOSPITAL SILOS"
          badgeText="THIN LOCAL POOLS"
          badgeSub="Individual transplant centers rarely held enough incompatible pairs to clear matches on their own."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={304}>
            <SafeKicker label="THE THIN-MARKET PROBLEM" tone="ink" />
            <ThermalReceipt
              header="SINGLE-HOSPITAL POOL AUDIT"
              subHeader="WHY ISOLATED CLINICS STALL"
              items={[
                { label: "IN-HOUSE INCOMPATIBLE PAIRS", price: "3 – 8 PAIRS" },
                { label: "MATCH ODDS BY WHITEBOARD", price: "NEAR ZERO" },
                { label: "2006 NATIONWIDE PAIRED SWAPS", price: "93 TOTAL" },
                { label: "MISSING INGREDIENT", price: "THICK POOL" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-45}
              x={88}
              y={214}
              width={800}
              rotationDeg={-1.0}
              footer="SOURCE: NOBEL PRIZE ECONOMIC SCIENCES BACKGROUND (2012)"
            />
            <div style={{ position: "absolute", right: 88, top: 244 }}>
              <HeroMetricCard tag="MARKET DESIGN RULE #1" sub="Markets need thickness to match" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>THICK</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="NEXT" text="Put 10 couples in one room — and the math explodes" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: combinatorial_explosion (557..1066) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={311}>
            <SafeKicker label="2012 NOBEL PRIZE COMMITTEE MATH" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Just Ten Couples Create{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>3.6 Million</span>
                </RedPenWrap>{" "}
                Pairings.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Add blood types, antibodies &amp; OR schedules — any whiteboard collapses!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="COMBINATORIAL FACTORIAL (10!)"
                fromValue="10 COUPLES"
                toValue="3.6 MILLION+"
                flipFrame={16}
                flipDuration={14}
                tone="paper"
                width={510}
                fontSize={58}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep21/swap_chain_links_cutout.png"
              tag="10! = 3,628,800"
              caption="2012 Nobel Prize Poster: Manual spreadsheets collapse instantly at 10 pairs."
              right={88}
              bottom={132}
              width={620}
            />
            <SourceBadge tag="NOBEL 2012" text="Royal Swedish Academy of Sciences Poster (2012)" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_07_desk_notes.mp4"
          mode="fullbleed"
          kicker="SOLVING BY HAND · IMPOSSIBLE AT SCALE"
          badgeText="WHITEBOARD COLLAPSE"
          badgeSub="Ten incompatible families yield 3,628,800 possible donor-to-patient assignments."
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={88}
            y={772}
            width={560}
            height={54}
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={313}>
              <SafeKicker label="THE COMBINATORIAL WALL" tone="ink" />
              <MarkerSplitBar
                title="Why Manual Hospital Pairing Misses Matches"
                subtitle="HUMAN MATCHING ONLY CHECKS OBVIOUS 2-WAY PAIRS — ALGORITHMS SEARCH MILLIONS"
                segments={[
                  { label: "Manual 2-Way Sightline", value: 12, displayValue: "TINY" },
                  { label: "Algorithmic Multi-Way Search Space (10! = 3.6M+)", value: 88, displayValue: "3.6M+ ROUTES", isRed: true },
                ]}
                x={88}
                y={202}
                width={1744}
                height={360}
                startFrame={-32}
              />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 626,
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: 20,
                }}
              >
                {[
                  { pairs: "2 COUPLES (2!)", combos: "2", note: "Whiteboard works", red: false },
                  { pairs: "5 COUPLES (5!)", combos: "120", note: "Already slow by hand", red: false },
                  { pairs: "8 COUPLES (8!)", combos: "40,320", note: "Spreadsheet breaks", red: false },
                  { pairs: "10 COUPLES (10!)", combos: "3,628,800", note: "Requires Nobel algorithm!", red: true },
                ].map((item) => (
                  <div
                    key={item.pairs}
                    style={{
                      backgroundColor: item.red ? NBE_COLORS.ink : NBE_COLORS.receipt,
                      border: `3px solid ${item.red ? NBE_COLORS.red : NBE_COLORS.ink}`,
                      borderTop: `8px solid ${item.red ? NBE_COLORS.red : NBE_COLORS.ink}`,
                      padding: "16px 20px",
                      boxShadow: "0 12px 24px rgba(17,17,17,0.12)",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 13,
                        fontWeight: 800,
                        letterSpacing: 1.4,
                        color: item.red ? NBE_COLORS.red : NBE_COLORS.muted,
                      }}
                    >
                      {item.pairs}
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: 54,
                        fontWeight: 700,
                        color: item.red ? "#FFFFFF" : NBE_COLORS.ink,
                        lineHeight: 1.0,
                        marginTop: 6,
                      }}
                    >
                      {item.combos}
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.body,
                        fontSize: 16,
                        fontWeight: 600,
                        color: item.red ? "#E8E6DF" : NBE_COLORS.inkSoft,
                        marginTop: 6,
                      }}
                    >
                      {item.note}
                    </div>
                  </div>
                ))}
              </div>
              <SourceBadge tag="COMBINATORICS" text="2012 Nobel Prize Poster · 10! = 3,628,800 permutations" left={88} bottom={108} />
              <ContrastPenTag text="You don't need a whiteboard — you need game theory!" right={88} bottom={108} fontSize={36} tone="red" startFrame={8} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={314}>
            <SafeKicker label="2004 BREAKTHROUGH · QUARTERLY JOURNAL OF ECONOMICS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1050 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Roth, Sonmez &amp; Unver Rebuilt{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Top Trading Cycles</span>
                </RedPenWrap>{" "}
                for Hospitals.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                Cooperative game theory borrowed from housing allocation — rebuilt to save lives!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="10-PAIR PERMUTATIONS" sub="Algorithm solves in milliseconds" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>3.6M+</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep21/swap_chain_links_cutout.png"
              tag="ROTH, SONMEZ & UNVER (QJE '04)"
              caption="Turned kidney barter into an incentive-compatible national clearinghouse."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: matching_chain_board (1066..1778) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_06_study_team.mp4"
          mode="fullbleed"
          kicker="ROTH, SONMEZ & UNVER (QJE 2004 · AER 2007)"
          badgeText="TOP TRADING CYCLES"
          badgeSub="Game theorists mapped every compatible path across incompatible donor pairs."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep21/swap_chain_links_cutout.png"
            label="GAME THEORY ENGINE"
            sublabel="2-way → 3-way → Chain!"
            position="top-right"
            startFrame={10}
            durationFrames={98}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* EP21 1 SCOPED INNOVATION BET: MatchingChainBoard (seamless 16:9 Flagship Exhibit across S3[1] + S3[2]) */}
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames + S3[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={321}>
              <div style={{ position: "absolute", left: 88, top: 108 }}>
                <MatchingChainBoard startFrame={-12} stampFrame={44} width={1744} />
              </div>
              <ContrastPenTag
                text="Receive compatible match FIRST → pay chain forward later!"
                left={96}
                bottom={34}
                fontSize={34}
                tone="red"
                startFrame={S3[1].durationFrames + 8}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={324}>
            <SafeKicker label="THE TYPE O POOL BOTTLENECK" tone="red" />
            <PnLStatement
              filingTag="BLOOD-TYPE ASYMMETRY · ROTH, SONMEZ & UNVER (AER 2007)"
              title="Why 2-Way Swaps Hit a Steep Math Wall"
              period="POOL COMPOSITION AUDIT"
              rows={[
                { label: "Type O Donors (Universal)", value: "MATCH OWN FAMILY", pct: "EXIT POOL" },
                { label: "Type O Patients (Need Type O)", value: "CLOG THE POOL", pct: "STUCK" },
                { label: "2-Way Only Matching Ceiling", value: "LIMITED", pct: "4 ORs" },
                { label: "Adding 3-Way Loops (AER 2007)", value: "MAJOR JUMP", pct: "6 ORs", highlightRed: true, isTotal: true },
              ]}
              circleRowIndex={3}
              circleStartFrame={14}
              startFrame={-24}
              x={88}
              y={215}
              width={1080}
              footnote="Type O donors rarely enter incompatible pools because they already match their own relatives."
            />
            <div style={{ position: "absolute", right: 88, top: 235 }}>
              <HeroMetricCard tag="3-WAY MATCHING JUMP" sub="Unlocks clogged Type O recipients" accent="red" width={490}>
                <RedPenWrap mode="circle" startFrame={12} padX={14} padY={10} color="#FFFFFF">
                  <span>3-WAY</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="AER (2007)" text="Roth, Sonmez & Unver — Efficient Kidney Exchange" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_04_lab_clean.mp4"
          mode="fullbleed"
          kicker="BLOOD-TYPE GEOMETRY · EXPANDING THE LOOP"
          badgeText="2-WAY → 3-WAY JUMP"
          badgeSub="Allowing three-way cycles dramatically increases matches for hard-to-match Type O patients."
        >
          <BrollFloatingStatChartNBE
            title="SIMULTANEOUS OR DEMAND"
            unitLabel="CLOSED LOOP"
            bars={[
              { label: "2-Way Swap", value: 4, displayValue: "4 ORs" },
              { label: "3-Way Loop", value: 6, displayValue: "6 ORs", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={10}
            durationFrames={96}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={326}>
            <SafeKicker label="THE 3-WAY TRIANGLE CYCLE" tone="red" />
            <MarkerFlowDiagram
              title="How a 3-Way Cycle Unlocks Stalled Type O Patients"
              subtitle="THREE FAMILIES · SIX SIMULTANEOUS OPERATING ROOMS"
              layout="triangle"
              nodes={[
                { id: "p1", label: "Pair 1 (O → A)", sub: "Rare O donor enters" },
                { id: "p2", label: "Pair 2 (A → B)", sub: "Bridges A to B", isRed: true },
                { id: "p3", label: "Pair 3 (B → O)", sub: "O patient rescued!", isRed: true },
              ]}
              edges={[
                { from: "p1", to: "p2", label: "Gives A", isRed: true },
                { from: "p2", to: "p3", label: "Gives B", isRed: true },
                { from: "p3", to: "p1", label: "Gives O", isRed: true },
              ]}
              x={88}
              y={180}
              width={1744}
              height={680}
              startFrame={-12}
            />
            <SourceBadge tag="AER 2007" text="Expanding from 2-way to 3-way cycles unlocks most closed-loop gains" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: norwood_act_unlock (1778..2829) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={331}>
            <SafeKicker label="THE MONDAY / TUESDAY TRUST TRAP" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                You Can&apos;t Sue a{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Reluctant</span>
                </RedPenWrap>{" "}
                Donor for a Kidney.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Pair A gives Monday → Pair B gets cold feet Tuesday → disaster!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="SIMULTANEOUS RULE" sub="All surgeries start at once" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>6 ORs</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep21/office_stamp_cutout.png"
              tag="NO CONTRACT ENFORCEMENT"
              caption="Because nobody can force a donor into surgery, closed loops demanded simultaneous rooms."
              left={88}
              bottom={132}
              width={660}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_13_city_skyline.mp4"
          mode="fullbleed"
          kicker="HOSPITAL SCHEDULING BOTTLENECK"
          badgeText="6 ROOMS · SAME MINUTE"
          badgeSub="Coordinating six surgical teams and six operating rooms simultaneously capped loop size."
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={333}>
            <SafeKicker label="THE OPERATING-ROOM CEILING" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="2-WAY CLOSED LOOP"
              leftValue={4}
              leftSuffix=" ORs"
              leftDecimals={0}
              leftSub="2 donors + 2 recipients simultaneously"
              unitCount={40}
              unitShape="card"
              rightEyebrow="3-WAY CLOSED LOOP"
              rightStat="6 ORs"
              rightSub="Same morning, same minute — or no deal!"
              rightCutoutSrc="media/ep21/swap_chain_links_cutout.png"
              startFrame={-18}
              slamFrame={10}
              x={88}
              y={184}
              width={1744}
              height={760}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={334}>
            <SafeKicker label="CONGRESS CLEARS THE LEGAL CLOUD · DEC 21, 2007" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="110TH UNITED STATES CONGRESS · PUB. L. 110-144"
              filingMeta="CHARLIE NORWOOD LIVING ORGAN DONATION ACT · DEC 21, 2007"
              excerptLines={[
                {
                  text: "Amends Section 301 of the National Organ Transplant Act to clarify",
                  highlightPhrase: "Amends Section 301",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "that human organ paired donation does NOT constitute valuable consideration.",
                  highlightPhrase: "paired donation does NOT constitute valuable consideration",
                  highlightColor: "red",
                  highlightFrame: 14,
                },
                {
                  text: "Passed Congress unanimously to protect hospital kidney-swap exchanges.",
                },
              ]}
              marginNote="Swapping is 100% legal!"
              x={140}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="PRIMARY STATUTE" text="Charlie Norwood Living Organ Donation Act (Pub. L. 110-144)" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_02_capitol.mp4"
          mode="fullbleed"
          kicker="DECEMBER 21, 2007 · UNANIMOUS LEGAL GREEN LIGHT"
          badgeText="NORWOOD ACT SIGNED"
          badgeSub="Hospital lawyers finally had statutory certainty: paired kidney swaps were legal."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep21/office_stamp_cutout.png"
            label="LEGAL CLOUD CLEARED"
            sublabel="Pub. L. 110-144 · Dec 2007"
            position="top-right"
            startFrame={10}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[5].startFrame} durationInFrames={S4[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={336}>
            <SafeKicker label="CHECKLIST AFTER 2007" tone="ink" />
            <ThermalReceipt
              header="KIDNEY EXCHANGE PROGRESS LEDGER"
              subHeader="TWO HURDLES DOWN · ONE REMAINING"
              items={[
                { label: "MATH ALGORITHM (ROTH/SONMEZ/UNVER)", price: "SOLVED (2004)" },
                { label: "FEDERAL LEGALITY (NORWOOD ACT)", price: "CLEARED (2007)" },
                { label: "SIMULTANEOUS 6-OR CEILING", price: "STILL LOCKED!" },
                { label: "NEXT BREAKTHROUGH NEEDED", price: "OPEN THE LOOP" },
              ]}
              circleIndex={2}
              circleStartFrame={8}
              printStartFrame={-45}
              x={88}
              y={214}
              width={820}
              rotationDeg={-1.0}
              footer="SOURCE: PUB. L. 110-144 · ROTH ET AL. (2007)"
            />
            <div style={{ position: "absolute", right: 88, top: 244 }}>
              <HeroMetricCard tag="REMAINING BOTTLENECK" sub="Simultaneous rooms capped loops" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>6 MAX</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge tag="NEXT" text="How one generous stranger shattered the room limit" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[6].startFrame} durationInFrames={S4[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_08_dominoes.mp4"
          mode="fullbleed"
          kicker="COMING UP IN CHAPTER 04 · THE DOMINO TWIST"
          badgeText="BREAK THE CIRCLE"
          badgeSub="What happens when you stop closing the loop and tip the first domino instead?"
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[7].startFrame} durationInFrames={S4[7].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={338}>
            <SafeKicker label="CHAPTER 04 · THE ALTRUISTIC SPARK" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 820 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                One Stranger Shattered the Six-Room Wall.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                Watch how a single gift rippled coast to coast for 30 transplants!
              </div>
            </div>
            <ForensicStamp
              topLabel="CHAPTER 04 · NEJM (2009)"
              text="DOMINO CHAIN"
              subLabel="ONE STRANGER → 10,000+ LIVES UNLOCKED"
              startFrame={6}
              x={980}
              y={254}
              width={780}
              rotationDeg={-3.5}
              color={NBE_COLORS.red}
            />
            <CutoutSpecimenStrip
              src="media/ep21/swap_chain_links_cutout.png"
              tag="MICHAEL REES & ALVIN ROTH"
              caption="Non-simultaneous Extended Altruistic Donor (NEAD) chains."
              right={88}
              bottom={132}
              width={620}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
