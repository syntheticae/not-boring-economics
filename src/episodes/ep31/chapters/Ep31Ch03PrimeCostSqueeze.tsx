import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerSplitBar,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { PrimeCostSqueezeBoard } from "../../../components/nbe/PrimeCostSqueezeBoard";
import {
  type BeatSpec,
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp31Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH03 = getEp31Chapter("ch03");
const B1 = getBeat(CH03, "b01_labor_squeeze"); // 0..589 (589f)
const B2 = getBeat(CH03, "b02_prime_cost_wall"); // 589..1144 (555f)
const B3 = getBeat(CH03, "b03_rent_and_swipe_bite"); // 1144..1670 (526f)
const B4 = getBeat(CH03, "b04_less_than_a_dollar"); // 1670..2205 (535f)

function sliceLeadDualBroll(beat: BeatSpec, brollA: number, brollB: number, maxGraphicLen = 135) {
  const restDur = beat.durationFrames - brollA - brollB;
  const graphics = sliceSubShots({ ...beat, durationFrames: restDur }, maxGraphicLen);
  return [
    { id: `${beat.id}_broll_a`, startFrame: 0, durationFrames: brollA },
    { id: `${beat.id}_broll_b`, startFrame: brollA, durationFrames: brollB },
    ...graphics.map((s) => ({ ...s, startFrame: s.startFrame + brollA + brollB })),
  ];
}

const S1 = sliceLeadDualBroll(B1, 162, 162, 135); // [162 (broll_11), 162 (broll_12), 133, 132]
const S2 = sliceSubShots(B2, 140); // [139, 139, 139, 138]
const S3 = [
  { id: "b03_desk_cam", startFrame: 0, durationFrames: 122 },
  { id: "b03_broll_lease", startFrame: 122, durationFrames: 162 },
  { id: "b03_broll_swipe", startFrame: 284, durationFrames: 162 },
  { id: "b03_summary", startFrame: 446, durationFrames: B3.durationFrames - 446 }, // 80f
];
const S4 = sliceSubShots(B4, 136); // [134, 134, 134, 133]

/**
 * 4 unique daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch02 or Ch04:
 * S1[0](162, broll_11_counter_staff) + S1[1](162, broll_12_kitchen_labor)
 * + S3[1](162, broll_13_lease_keys) + S3[2](162, broll_14_lease_meeting)
 * = 648f (29.4% of 2205f).
 */
export const brollDurationFrames = 648;

export const Ep31Ch03PrimeCostSqueeze: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_labor_squeeze (0..589) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_11_counter_staff.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="THE #1 EXPENSE LINE · PEOPLE WHO ACTUALLY RUN THE ROOM"
          badgeText="33% LABOR SLICE"
          badgeSub="Bartenders, barbacks, hosts, security, and payroll taxes take a third of sales."
          brightness={1.15}
        >
          <BrollFloatingStatChartNBE
            title="LABOR: 33% OF TAB · WAGES +41%"
            unitLabel="NRA · BLS OEWS"
            bars={[
              { label: "Wage Surge '19–26", value: 41, displayValue: "+41%", isRed: true },
              { label: "Bar Labor Share", value: 33, displayValue: "33.0%" },
              { label: "Eff. Liquid COGS", value: 24, displayValue: "24.0%" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_12_kitchen_labor.mp4"
          playbackRate={0.9}
          mode="split"
          side="left"
          kicker="BLS OEWS · NAICS 722400 DRINKING PLACES"
          markerNote="182,100 bar bartenders — wages up +41% since 2019!"
          brightness={1.12}
        >
          <SafeKicker label="BLS OEWS BARTENDER BASELINE" tone="red" left={44} top={112} />
          <div style={{ position: "absolute", left: 44, top: 212 }}>
            <HeroMetricCard
              tag="MEAN HOURLY WAGE (EX-TIPS)"
              sub="$34,620/yr base · 182,100 jobs!"
              accent="red"
              width={500}
            >
              <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                $16.64/hr
              </RedPenWrap>
            </HeroMetricCard>
          </div>
          <div
            style={{
              position: "absolute",
              left: 44,
              right: 44,
              top: 604,
              backgroundColor: NBE_COLORS.ink,
              borderLeft: `6px solid ${NBE_COLORS.red}`,
              padding: "16px 20px",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
              TOTAL BAR PAYROLL = 33.0% (-$5.28 / DRINK)
            </div>
            <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "#FAFAF7", marginTop: 6 }}>
              Add barbacks, hosts, door security, management &amp; employer payroll taxes across every shift.
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/tip_jar_cutout.png"
            tag="BLS OEWS (NAICS 722400) · NRA JUL 2026"
            caption="Hourly hospitality wages surged +41% since before the pandemic — making staffing discipline make-or-break."
            left={44}
            bottom={68}
            width={872}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3130}>
            <SafeKicker label="THE LABOR BITE · $5.28 OUT OF EVERY $16 COCKTAIL" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 180 }}>
              <EditorialBarChart
                title="LABOR SWALLOWS *33% OF EVERY* BAR TAB"
                subtitle="NRA wage inflation (2019–26) alongside typical urban bar labor & effective liquid COGS shares"
                rows={[
                  { label: "Wage Surge '19–26", value: 41.0, displayValue: "+41%", isRed: true, note: "NRA Jul 2026" },
                  { label: "Total Bar Labor", value: 33.0, displayValue: "33.0%", note: "-$5.28 / drink" },
                  { label: "Eff. Liquid COGS", value: 24.0, displayValue: "24.0%", note: "-$3.84 / drink" },
                ]}
                maxValue={48}
                surface="cream"
                framed={false}
                width={1744}
                height={590}
                startFrame={-10}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3130}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tip_jar_cutout.png"
              items={[
                { label: "BAR BARTENDERS", value: "182,100 JOBS (BLS)" },
                { label: "MEAN WAGE EX-TIPS", value: "$16.64 / HR" },
                { label: "LABOR PER $16 TAB", value: "-$5.28 (33.0%)", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3131}>
            <SafeKicker label="STAFFING DISCIPLINE · THE BIGGEST SLICE OF BAR REVENUE" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard tag="BARTENDER JOBS" sub="NAICS 722400 Drinking Places!" accent="light" width={510}>
                182.1K
              </HeroMetricCard>
              <HeroMetricCard tag="WAGE SURGE" sub="Since pre-pandemic (NRA)!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  +41%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="LABOR PER DRINK" sub="33% of a $16 cocktail!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  -$5.28
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/tip_jar_cutout.png"
              tag="BLS OEWS VERIFIED PAYROLL"
              caption="Mean bartender pay ($16.64/hr ex-tips, $16.51 OOH median) is just one layer alongside security and taxes."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="NEXT COMES THE PRIME-COST WALL"
              caption="Combine $3.84 effective liquid COGS with $5.28 labor and over half the cocktail vanishes immediately."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_prime_cost_wall (589..1144) — HERO INNOVATION BET ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3132}>
              <SafeKicker label="HERO FORENSIC BOARD · PRIME COST = EFFECTIVE COGS + LABOR" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 184 }}>
                <PrimeCostSqueezeBoard
                  width={1744}
                  startFrame={-12}
                  stampFrame={12}
                  cutoutSrc="media/ep31/cocktail_glass_cutout.png"
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3133}>
            <SafeKicker label="THE NUMBER OPERATORS FEAR MOST · 57.0% PRIME COST WALL" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 184 }}>
              <PrimeCostSqueezeBoard
                width={1744}
                startFrame={-18}
                stampFrame={6}
                modelBadge="57.0% PRIME COST WALL"
                headline="Liquid + Labor Alone Swallow *$9.12 Off the Top.*"
                chuteTopLabel="57% PRIME"
                chuteBottomLabel="$9.12 GONE"
                stampLabel="57% WALL"
                stampSub="55%–65% DANGER BAND"
                cutoutSrc="media/ep31/liquor_bottle_cutout.png"
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3134}>
            <SafeKicker label="THE BUILDING STARVES · ONLY $6.88 LEFT FOR EVERY OTHER BILL" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="PRIME COST SWALLOWED · 57.0%"
              leftValue={9.12}
              leftPrefix="$"
              leftDecimals={2}
              leftSub="$3.84 effective COGS (24%) + $5.28 total labor (33%) gone right off the top"
              unitCount={40}
              unitShape="coin"
              rightEyebrow="LEFT FOR ALL OTHER BILLS"
              rightStat="$6.88"
              rightSub="Must cover rent, swipe fees, insurance, ice & debt!"
              rightCutoutSrc="media/nbe/steel_clamp_cutout.png"
              startFrame={-8}
              slamFrame={12}
              x={88}
              y={182}
              width={1744}
              height={610}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep31/cocktail_glass_cutout.png"
              items={[
                { label: "EFF. LIQUID COGS", value: "-$3.84 (24.0%)" },
                { label: "TOTAL BAR LABOR", value: "-$5.28 (33.0%)" },
                { label: "PRIME COST TOTAL", value: "-$9.12 (57.0%)", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3135}>
            <SafeKicker label="INDUSTRY DANGER ZONE · 55% TO 65% PRIME COST CEILING" tone="red" />
            <MarkerSplitBar
              title="OVER HALF OF EVERY *$16 TAB* GONE BEFORE RENT"
              subtitle="Reconciled Toast / NRA benchmark: 24% effective COGS + 33% labor = 57% prime cost"
              segments={[
                { label: "Eff. COGS (24%)", value: 24, displayValue: "$3.84" },
                { label: "Total Labor (33%)", value: 33, displayValue: "$5.28", isRed: true },
                { label: "Rent + Opex + Net (43%)", value: 43, displayValue: "$6.88 left" },
              ]}
              surface="ink"
              x={88}
              y={220}
              width={1744}
              height={380}
              startFrame={-12}
              seed={3135}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_clamp_cutout.png"
              items={[
                { label: "PRIME COST BAND", value: "55%–65% OF SALES" },
                { label: "BENCHMARK BAR", value: "57.0% ($9.12 / TAB)", accent: true },
                { label: "REMAINING POOL", value: "43.0% ($6.88 / TAB)" },
              ]}
              bottom={68}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_rent_and_swipe_bite (1144..1670) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <DeskCameraCanvas
            worldWidth={2040}
            worldHeight={1160}
            keyframes={[
              { frame: 0, fx: 1012, fy: 576, zoom: 1.0 },
              { frame: 61, fx: 1020, fy: 580, zoom: 1.02 },
              { frame: 122, fx: 1028, fy: 584, zoom: 1.01 },
            ]}
          >
            <GraphPaperDesk surface="ink">
              <div style={{ position: "absolute", left: 60, top: 40, width: 1920, height: 1080 }}>
                <SafeKicker label="THE DOUBLE TOLL · LANDLORDS & CARD NETWORKS NEVER SHARE SLOW NIGHTS" tone="red" />

                <div
                  style={{
                    position: "absolute",
                    left: 96,
                    top: 204,
                    width: 836,
                    height: 590,
                    backgroundColor: "#181B22",
                    border: "2.5px solid rgba(250,250,247,0.26)",
                    borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "28px 34px",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 24px 48px rgba(0,0,0,0.45)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.6, color: NBE_SURFACES.ink.accentText }}>
                        1. NIGHTLIFE CORRIDOR LEASE
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 88, fontWeight: 700, color: "#FAFAF7", lineHeight: 0.96, marginTop: 8 }}>
                        12.0%
                      </div>
                    </div>
                    <Img
                      src={staticFile("media/nbe/property_deed_cutout.png")}
                      style={{ width: 220, height: 170, objectFit: "contain", filter: "drop-shadow(0 14px 24px rgba(0,0,0,0.45))" }}
                    />
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    -$1.92 / DRINK · 8%–15% CORRIDOR BAND
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, fontWeight: 500, color: "#E5E2DA", lineHeight: 1.3 }}>
                    Prime commercial rent, property taxes, and CAM fees bill every month regardless of slow midweek foot traffic.
                  </div>
                </div>

                <div
                  style={{
                    position: "absolute",
                    left: 988,
                    top: 204,
                    width: 836,
                    height: 590,
                    backgroundColor: "#181B22",
                    border: "2.5px solid rgba(250,250,247,0.26)",
                    borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "28px 34px",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 24px 48px rgba(0,0,0,0.45)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.6, color: NBE_SURFACES.ink.accentText }}>
                        2. CARD SWIPE ON TAB + TAX + TIP
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 88, fontWeight: 700, color: "#FAFAF7", lineHeight: 0.96, marginTop: 8 }}>
                        3.0%
                      </div>
                    </div>
                    <Img
                      src={staticFile("media/nbe/contactless_terminal_cutout.png")}
                      style={{ width: 220, height: 170, objectFit: "contain", filter: "drop-shadow(0 14px 24px rgba(0,0,0,0.45))" }}
                    />
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    -$0.48 / DRINK · $198.25B U.S. (2025)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, fontWeight: 500, color: "#E5E2DA", lineHeight: 1.3 }}>
                    1.5%–3.5% processing fees rank as hospitality&apos;s 3rd-largest opex — charged on drink, sales tax, and bartender tip.
                  </div>
                </div>

                <LowerLedgerAnchor
                  cutoutSrc="media/nbe/house_key_cutout.png"
                  items={[
                    { label: "OCCUPANCY LEASE", value: "12.0% (-$1.92)", accent: true },
                    { label: "CARD SWIPE TOLL", value: "3.0% (-$0.48)", accent: true },
                    { label: "U.S. SWIPE TOTAL", value: "$198.25B (2025)" },
                  ]}
                  bottom={64}
                  dark
                />
              </div>
            </GraphPaperDesk>
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_13_lease_keys.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="NIGHTLIFE CORRIDOR RENT · 12% FIXED OCCUPANCY"
          badgeText="12% FIXED LEASE"
          badgeSub="Your landlord steps up next — and never shares a slow Tuesday night with you."
          brightness={1.03}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/property_deed_cutout.png"
            label="12% NIGHTLIFE LEASE"
            sublabel="-$1.92 per cocktail!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S3[1].durationFrames + 24}
            seed={3136}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_14_lease_meeting.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="PAYMENT NETWORKS · 3RD-LARGEST OPERATING EXPENSE"
          badgeText="$198.25B SWIPE FEES"
          badgeSub="Processors take 1.5%–3.5% on the drink, the sales tax, and even the tip."
          brightness={1.14}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/contactless_terminal_cutout.png"
            label="3% FEE ON TAB + TAX + TIP"
            sublabel="3rd-largest opex!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S3[2].durationFrames + 24}
            seed={3137}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3138}>
            <SafeKicker label="RENT + SWIPE COMBINED · ANOTHER 15% ($2.40) STRIPPED AWAY" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard tag="NIGHTLIFE LEASE" sub="8%–15% corridor band!" accent="light" width={510}>
                -$1.92
              </HeroMetricCard>
              <HeroMetricCard tag="CARD SWIPE BITE" sub="Charged on tab+tax+tip!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={6}>
                  -$0.48
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="U.S. SWIPE TOTAL" sub="2025 payment fees (NRA)!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={10}>
                  $198B
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/house_key_cutout.png"
              tag="72% ALREADY GONE ($11.52)"
              caption="Before utilities, ice machines, music licenses, liability insurance, or build-out debt even show up."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/contactless_terminal_cutout.png"
              tag="DOUBLE-TAXED ON EVERY TIP"
              caption="When a guest leaves a 20% card tip, the bar eats the swipe fee on money passed straight to staff."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_less_than_a_dollar (1670..2205) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3139}>
              <SafeKicker label="FULL $16.00 COCKTAIL WATERFALL · TOAST · NRA · SCULPTURE" tone="red" />
              <MarkerWaterfallChart
                title="HOW A *$16.00 COCKTAIL* LEAVES JUST $0.96 NET"
                subtitle="Reconciled urban bar unit P&L (sums to 100.0%): 94.0% costs vs. 6.0% pre-tax profit"
                steps={[
                  { label: "Menu Tab", delta: 16.0, displayValue: "$16.00", kind: "start" },
                  { label: "COGS+Shrink", delta: -3.84, displayValue: "-$3.84", kind: "negative" },
                  { label: "Labor (33%)", delta: -5.28, displayValue: "-$5.28", kind: "negative" },
                  { label: "Rent (12%)", delta: -1.92, displayValue: "-$1.92", kind: "negative" },
                  { label: "Opex+Debt", delta: -4.0, displayValue: "-$4.00", kind: "negative" },
                  { label: "Net (6%)", delta: 0.96, displayValue: "$0.96", kind: "total", isRed: true },
                ]}
                surface="cream"
                x={88}
                y={176}
                width={1744}
                height={600}
                startFrame={-14}
                seed={3139}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep31/cocktail_glass_cutout.png"
                items={[
                  { label: "SWIPE + INS + UTIL", value: "-$2.88 (18.0%)" },
                  { label: "BUILD-OUT & DEBT", value: "-$1.12 (7.0%)" },
                  { label: "PRE-TAX NET KEPT", value: "$0.96 (6.0%)", accent: true },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3140}>
            <SafeKicker label="RECONCILED UNIT P&L · EVERY SINGLE PENNY ACCOUNTED FOR" tone="ink" />
            <PnLStatement
              filingTag="TRACK 2 BAR UNIT LEDGER · 100.0% RECONCILED"
              title="The $16.00 Cocktail P&L"
              period="TOAST · NRA · SCULPTURE"
              unitNote="Surviving urban bar"
              valueColLabel="$/DRINK"
              pctColLabel="% SALES"
              rows={[
                { label: "Menu Price (Net Sales)", value: "$16.00", pct: "100.0%", isSubtotal: true },
                { label: "Liquid COGS ($3.20) + Shrink ($0.64)", value: "-$3.84", pct: "-24.0%", indent: true },
                { label: "Total Labor + Payroll Taxes", value: "-$5.28", pct: "-33.0%", indent: true },
                { label: "Occupancy (Rent / CAM)", value: "-$1.92", pct: "-12.0%", indent: true },
                { label: "Swipe · Ins · Util · Ice · Debt", value: "-$4.00", pct: "-25.0%", indent: true },
                { label: "Pre-Tax Net Profit", value: "$0.96", pct: "6.0%", isTotal: true, highlightRed: true },
              ]}
              startFrame={-22}
              framesPerRow={3}
              circleRowIndex={5}
              circleStartFrame={8}
              x={88}
              y={176}
              width={1140}
            />
            <div style={{ position: "absolute", left: 1312, top: 204 }}>
              <HeroMetricCard tag="PRE-TAX MARGIN" sub="Surviving bar baseline!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={10}>
                  6.0%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="LESS THAN ONE DOLLAR"
              caption="Insurance (6%), utilities & ice (9%), card swipes (3%), and build-out debt (7%) leave $0.96 pre-tax."
              right={88}
              bottom={80}
              width={560}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3141}>
            <SafeKicker label="THE RAZOR-THIN SLIVER · ONE ROUGH MONTH FLIPS TO RED INK" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 220,
                width: 1744,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 40,
              }}
            >
              <SplitFlapCounterNBE
                label="FINAL PRE-TAX PROFIT ON A $16.00 COCKTAIL"
                fromValue="$16.00 TAB"
                toValue="$0.96 NET"
                flipFrame={8}
                flipDuration={12}
                tone="ink"
                width={940}
                fontSize={78}
              />
              <HeroMetricCard tag="ONE ROUGH MONTH" sub="Erases 6% net margin!" accent="red" width={500} startFrame={-10}>
                <RedPenWrap mode="underline" padY={10} color="#FFFFFF" startFrame={-4}>
                  RED INK
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 564,
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 24,
              }}
            >
              {[
                { label: "CARD SWIPE & POS", val: "-$0.48 (3%)", sub: "Tab + tax + tip fee" },
                { label: "LIABILITY & PERMITS", val: "-$0.96 (6%)", sub: "Dram shop + renewals" },
                { label: "UTILITIES, ICE & MUSIC", val: "-$1.44 (9%)", sub: "24/7 coolers & HVAC" },
                { label: "BUILD-OUT & LICENSE", val: "-$1.12 (7%)", sub: "Debt & depreciation" },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    backgroundColor: "#181B22",
                    border: "2px solid rgba(250,250,247,0.22)",
                    borderTop: `4px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "16px 20px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1 }}>
                    {item.label}
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 30, fontWeight: 900, color: "#FAFAF7", marginTop: 6 }}>
                    {item.val}
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, color: "#D5D2CA", marginTop: 4 }}>
                    {item.sub}
                  </div>
                </div>
              ))}
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "INSURANCE & PERMITS", value: "-$0.96 (6.0%)" },
                { label: "UTILITIES, ICE & REPAIRS", value: "-$1.44 (9.0%)" },
                { label: "FINAL PRE-TAX PROFIT", value: "$0.96 (6.0%)", accent: true },
              ]}
              bottom={68}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3142}>
            <SafeKicker label="WHY 6% NET IS STILL FRAGILE · ENTER THE 168-HOUR CLOCK" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard tag="HEADLINE MARKUP" sub="What barstools see!" accent="light" width={510}>
                400%
              </HeroMetricCard>
              <HeroMetricCard tag="TOTAL COST DRAIN" sub="$15.04 out of $16.00!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  94.0%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="OWNER KEEPS" sub="Pre-tax surviving net!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  $0.96
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep31/cocktail_glass_cutout.png"
              tag="HEALTHY SURVIVING BENCHMARK"
              caption="Clearing 6% pre-tax requires disciplined pours, tight staffing, and steady crowds — all week long."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/rubber_stamp_cutout.png"
              tag="THE NEXT TRAP: TIMING"
              caption="Even a 6% profit margin looks survivable on paper — until you compare a 168-hour lease against 10 peak hours."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
