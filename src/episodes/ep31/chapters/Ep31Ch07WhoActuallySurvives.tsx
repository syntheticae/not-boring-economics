import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { PrimeCostSqueezeBoard } from "../../../components/nbe/PrimeCostSqueezeBoard";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp31Chapter,
} from "./chapterHelpers";

const CH07 = getEp31Chapter("ch07");
const B1 = getBeat(CH07, "b01_survivor_playbook"); // 0..637 (637f)
const B2 = getBeat(CH07, "b02_monetize_dead_hours"); // 637..1207 (570f)
const B3 = getBeat(CH07, "b03_universal_unit_rule"); // 1207..1776 (569f)
const B4 = getBeat(CH07, "b04_closing_takeaway"); // 1776..2321 (545f)

/** Beat 1 (637f): broll_02_wine_service (185f) + cream HeroMetricCard + CutoutSpecimenStrip (452f). */
const S1_A = 185;
const S1_B = Math.max(60, B1.durationFrames - S1_A); // 452f

/** Beat 2 (570f): broll_07_empty_cafe_seats (180f) + ink MarkerFlowDiagram + mid-lower breakdown + LowerLedgerAnchor (390f). */
const S2_A = 180;
const S2_B = Math.max(60, B2.durationFrames - S2_A); // 390f

/** Beat 3 (569f): cream EditorialBarChart + LowerLedgerAnchor (385f) + broll_04_empty_bar_tables (184f). */
const S3_A = 385;
const S3_B = Math.max(60, B3.durationFrames - S3_A); // 184f

/** Beat 4 (545f): broll_16_dining_guests (182f) + ink PrimeCostSqueezeBoard closing verdict (363f). */
const S4_A = 182;
const S4_B = Math.max(60, B4.durationFrames - S4_A); // 363f

/**
 * 4 unique allocated Ch07 daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch06:
 * S1_A(185, broll_02_wine_service) + S2_A(180, broll_07_empty_cafe_seats)
 * + S3_B(184, broll_04_empty_bar_tables) + S4_A(182, broll_16_dining_guests)
 * = 731f (31.5% of 2321f).
 */
export const brollDurationFrames = 731;

export const Ep31Ch07WhoActuallySurvives: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + S2_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4_A + 12, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.36}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 14, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_survivor_playbook (0..637) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_02_wine_service.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · HOW THE 42.9% OF 10-YEAR SURVIVORS BEAT THE TRAP"
          badgeText="42.9% SURVIVE"
          badgeSub="Winners weigh bottles and attack fixed overhead — not absurd cocktail hikes."
          playbackRate={0.9}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep31/liquor_bottle_cutout.png"
            label="MEASURED POURS: 2–4% SHRINK"
            sublabel="Down from 20–25% bottle bleed!"
            position="top-right"
            stickerSize={182}
            startFrame={-6}
            durationFrames={S1_A + 24}
            seed={3171}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3172}>
              <SafeKicker label="THE SURVIVOR PLAYBOOK · BLS BED NAICS 72 (MAR 2026) & SCULPTURE" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  top: 214,
                  width: 1744,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 40,
                }}
              >
                <HeroMetricCard tag="10-YR SURVIVORS" sub="BLS BED NAICS 72 (Mar 2026)" accent="red" width={510}>
                  <RedPenWrap mode="circle" padY={12} startFrame={6} color="#FFFFFF">
                    42.9%
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="UNCONTROLLED BLEED" sub="Free-pours, comps & theft!" accent="light" width={510}>
                  25%
                </HeroMetricCard>
                <HeroMetricCard tag="MEASURED-POUR GOAL" sub="Weigh bottles · 0¢ price hike!" accent="ink" width={510}>
                  <RedPenWrap mode="underline" padY={10} startFrame={12} color={NBE_SURFACES.ink.accentText}>
                    2–4%
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep31/liquor_bottle_cutout.png"
                tag="BOTTLE AUDIT DISCIPLINE"
                caption="Weighing every bottle and locking measured jigger pours slashes inventory shrinkage from 25% down toward 2–4%."
                left={88}
                bottom={72}
                width={846}
              />
              <CutoutSpecimenStrip
                src="media/nbe/thermal_receipt_cutout.png"
                tag="MARGIN RECOVERED WITHOUT HIKES"
                caption="Stopping hidden pour bleed restores real net cash on every $16 cocktail without raising menu prices a penny."
                right={88}
                bottom={72}
                width={846}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_monetize_dead_hours (637..1207) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={S2_A}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_07_empty_cafe_seats.mp4"
          mode="fullbleed"
          kicker="STEP TWO · REFUSING TO LEAVE SQUARE FOOTAGE EMPTY 5 DAYS A WEEK"
          playbackRate={0.9}
          brightness={1.08}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1010}
            y={210}
            width={710}
            height={292}
            label="ESPRESSO · TRIVIA · BUYOUTS"
            startFrame={-6}
            durationFrames={S2_A + 24}
            seed={3173}
          />
          <ContrastPenTag
            text="Every dollar earned on dead hours goes straight toward rent already billed!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={8}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A} durationInFrames={S2_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3174}>
              <SafeKicker label="MONETIZING DEAD HOURS · SPREADING THE 168-HOUR LEASE" tone="red" />
              <MarkerFlowDiagram
                title="HOW SURVIVORS *MONETIZE DEAD HOURS* & *BEAT RENT*"
                subtitle="Turning a 10-hour weekend box into a 7-day cash engine — then removing landlord escalation altogether"
                layout="horizontal"
                nodes={[
                  { id: "coffee", label: "DAYTIME COFFEE", sub: "AM espresso counter" },
                  { id: "events", label: "MIDWEEK EVENTS", sub: "Trivia · buyouts", isRed: true },
                  { id: "own", label: "OWN THE BUILDING", sub: "Zero rent hikes", isRed: true },
                ]}
                edges={[
                  { from: "coffee", to: "events", label: "Fill Dead Hours", isRed: true },
                  { from: "events", to: "own", label: "Kill Lease Risk" },
                ]}
                surface="ink"
                x={88}
                y={178}
                width={1744}
                height={438}
                startFrame={-16}
                seed={3174}
              />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 662,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 24,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: "2px solid rgba(250,250,247,0.22)",
                    borderLeft: `7px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "16px 22px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 13,
                      fontWeight: 800,
                      color: NBE_SURFACES.ink.accentText,
                      letterSpacing: "0.08em",
                    }}
                  >
                    1. SUNRISE ESPRESSO COUNTER
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 20,
                      fontWeight: 700,
                      color: "#FAFAF7",
                      marginTop: 6,
                      lineHeight: 1.24,
                    }}
                  >
                    Morning coffee revenue offsets daytime rent on rooms already leased.
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: "2px solid rgba(250,250,247,0.22)",
                    borderLeft: `7px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "16px 22px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 13,
                      fontWeight: 800,
                      color: NBE_SURFACES.ink.accentText,
                      letterSpacing: "0.08em",
                    }}
                  >
                    2. TRIVIA & CORPORATE BUYOUTS
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 20,
                      fontWeight: 700,
                      color: "#FAFAF7",
                      marginTop: 6,
                      lineHeight: 1.24,
                    }}
                  >
                    Guaranteed Tuesday minimums convert -$548 burn nights into cash flow.
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: "2px solid rgba(250,250,247,0.22)",
                    borderLeft: `7px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "16px 22px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 13,
                      fontWeight: 800,
                      color: NBE_SURFACES.ink.accentText,
                      letterSpacing: "0.08em",
                    }}
                  >
                    3. OWN THE REAL ESTATE
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 20,
                      fontWeight: 700,
                      color: "#FAFAF7",
                      marginTop: 6,
                      lineHeight: 1.24,
                    }}
                  >
                    Owning the building eliminates corridor rent renewals and landlord hikes.
                  </div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/blue_storefront_cutout.png"
                items={[
                  { label: "DEAD-HOUR REVENUE", value: "STRAIGHT TO RENT" },
                  { label: "MIDWEEK TARGET", value: "PLUG -$548/DAY HOLE", accent: true },
                  { label: "ULTIMATE MOAT", value: "OWN THE REAL ESTATE", accent: true },
                ]}
                bottom={64}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_universal_unit_rule (1207..1776) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3175}>
              <SafeKicker label="THE UNIVERSAL FIXED-COST BOX · AIRLINES, GYMS, THEATERS & BARS" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 184 }}>
                <EditorialBarChart
                  title="FIXED-COST COMPRESSION: *80% GROSS* → *6% NET*"
                  subtitle="Toast POS & National Restaurant Assoc. (Jul 2026) — perishable time inside a fixed box crushes headline markups"
                  rows={[
                    {
                      label: "Bar Gross Margin",
                      value: 80,
                      displayValue: "80%",
                      note: "400% markup on $3.20 wholesale pour",
                    },
                    {
                      label: "Bar Prime Cost",
                      value: 57,
                      displayValue: "57%",
                      isRed: true,
                      note: "24% eff. COGS + 33% total labor",
                    },
                    {
                      label: "Surviving Bar Net",
                      value: 6,
                      displayValue: "6%",
                      isRed: true,
                      note: "$0.96 pre-tax on a $16 cocktail",
                    },
                    {
                      label: "Tableservice Net",
                      value: 2.8,
                      displayValue: "2.8%",
                      note: "NRA tableservice pre-tax benchmark",
                    },
                  ]}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={600}
                  startFrame={-10}
                  rowStaggerFrames={6}
                  barDurationFrames={14}
                  seed={3175}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/red_storefront_cutout.png"
                items={[
                  { label: "SAME FIXED-BOX TRAP", value: "AIRLINES · GYMS · BARS" },
                  { label: "HEADLINE ILLUSION", value: "80% GROSS MARGIN" },
                  { label: "SURVIVING REALITY", value: "6% BAR · 2.8% DINING", accent: true },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_04_empty_bar_tables.mp4"
          mode="fullbleed"
          kicker="PERISHABLE CAPACITY · EMPTY OFF-PEAK SEATS CRUSH UNIT MARGINS"
          badgeText="80% → 6%"
          badgeSub="Price tags tell you what you pay — never what the owner keeps."
          playbackRate={0.9}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep31/cocktail_glass_cutout.png"
            label="EMPTY SEATS CRUSH MARGIN"
            sublabel="80% gross → 6% net!"
            position="top-right"
            stickerSize={182}
            startFrame={-6}
            durationFrames={S3_B + 24}
            seed={3176}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_closing_takeaway (1776..2321) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_16_dining_guests.mp4"
          mode="fullbleed"
          kicker="THE FINAL TAKEAWAY · GLANCE AROUND THE ROOM NEXT TIME"
          badgeText="THE $16 REALITY"
          badgeSub="Count the empty chairs, humming coolers, staff on the clock, and corner lease."
          playbackRate={0.9}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/house_key_cutout.png"
            label="PAYING TUESDAY'S RENT"
            sublabel="Not just a splash of whiskey!"
            position="top-right"
            stickerSize={182}
            startFrame={-6}
            durationFrames={S4_A + 24}
            seed={3177}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3178}>
              <SafeKicker label="NOT BORING ECONOMICS · EP31 FORENSIC CLOSING LEDGER" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 178,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <PrimeCostSqueezeBoard
                  headline="Not Just Whiskey. *Rent on an Empty Room.*"
                  footerLeft="You aren't buying a splash of whiskey — you're paying rent on a room that only fills up two nights a week"
                  footerRight="EP31 VERDICT"
                  cutoutSrc="media/ep31/cocktail_glass_cutout.png"
                  startFrame={-12}
                  stampFrame={10}
                  width={1560}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
