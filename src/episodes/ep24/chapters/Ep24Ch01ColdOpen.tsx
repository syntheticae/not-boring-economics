import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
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
} from "../components/ep24Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp24Chapter, sliceSubShots } from "./chapterHelpers";

const CH01 = getEp24Chapter("ch01");
const B1 = getBeat(CH01, "grocery_onion_hook"); // 0..614 (614f)
const B2 = getBeat(CH01, "negative_bag_receipt"); // 614..1252 (638f)
const B3 = getBeat(CH01, "chicago_pit_boom"); // 1252..1732 (480f)
const B4 = getBeat(CH01, "audit_promise"); // 1732..2478 (746f)

const S1 = sliceSubShots(B1, 106); // [103, 103, 102, 102, 102, 102] -> 9 visual shifts inside 0-30s!
const S2 = sliceSubShots(B2, 132); // [128, 128, 128, 127, 127]
const S3 = sliceSubShots(B3, 132); // [120, 120, 120, 120]
const S4 = sliceSubShots(B4, 132); // [125, 125, 124, 124, 124, 124]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats, <= 3 chapters episode-wide:
 * S1[0](103, broll_01_onion_slice) + S1[3](102, broll_10_capitol_dc)
 * + S2[0](128, broll_16_onion_chop)
 * + S3[0](120, broll_03_chicago_skyline) + S3[2](120, broll_02_farm_crate)
 * + S4[4](124, broll_09_dollar_count) = 697f (28.1% of 2478f).
 */
export const brollDurationFrames = 697;

/** Opening Archetype: PhysicalObjectTearDown — 50-lb Burlap Onion Sack torn down vs its own 20-cent empty bag over live onion-slicing footage. */
const PhysicalObjectTearDown: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leftP = spring({ frame, fps, config: { damping: 14, stiffness: 215, mass: 0.76 } });
  const rightP = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 220, mass: 0.74 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 174,
        display: "flex",
        alignItems: "stretch",
        justifyContent: "space-between",
        gap: 32,
        zIndex: 32,
      }}
    >
      <div
        style={{
          flex: 1.15,
          backgroundColor: "rgba(253,253,251,0.97)",
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `14px solid ${NBE_COLORS.red}`,
          padding: "24px 30px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.42)",
          transform: `translateY(${((1 - leftP) * 28).toFixed(1)}px) rotate(-0.45deg)`,
          opacity: Math.min(1, leftP * 1.6),
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <Img
          src={staticFile("media/nbe/onion_sack_cutout.png")}
          style={{
            width: 182,
            height: 182,
            objectFit: "contain",
            flexShrink: 0,
            filter: "drop-shadow(0 16px 24px rgba(17,17,17,0.34))",
          }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.7, color: NBE_COLORS.red, marginBottom: 10 }}>
            FEDERAL BAN · 7 U.S.C. § 13-1 (1958)
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginBottom: 12 }}>
            50-LB ONION SACK
          </div>
          <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 36, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.05 }}>
            Trade oil, cattle, or weather legally — trade onion futures and face federal fines!
          </div>
        </div>
      </div>

      <div
        style={{
          width: 498,
          backgroundColor: "rgba(17,17,17,0.96)",
          border: `4px solid ${NBE_COLORS.red}`,
          padding: "24px 28px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.46)",
          transform: `translateY(${((1 - rightP) * 26).toFixed(1)}px) rotate(0.45deg)`,
          opacity: Math.min(1, rightP * 1.6),
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            backgroundColor: NBE_COLORS.red,
            border: "2.5px solid #FFFFFF",
            padding: "8px 16px",
            textAlign: "center",
            fontFamily: NBE_FONTS.mono,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: 2.1,
            color: "#FFFFFF",
          }}
        >
          TITLE 7 MISDEMEANOR PENALTY
        </div>
        <SplitFlapCounterNBE
          label="ONE ILLEGAL ONION FUTURES TRADE"
          fromValue="LEGAL CROP"
          toValue="$5,000 FINE"
          flipFrame={12}
          flipDuration={14}
          tone="ink"
          width={434}
          fontSize={62}
        />
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 32, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.05 }}>
          Federal law since President Eisenhower signed it in 1958.
        </div>
      </div>
    </div>
  );
};

export const Ep24Ch01ColdOpen: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 30 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 10, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc={CH01.bgmSrc}
        bgmMode="master"
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B2.startFrame - 16, endFrame: B2.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: grocery_onion_hook (0..614) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_01_onion_slice.mp4"
          mode="fullbleed"
          kicker="WILD MONEY & HISTORY · FEDERAL STATUTE AUDIT"
          brightness={1.08}
        >
          <PhysicalObjectTearDown />
          <ContrastPenTag
            text="Almost every crop on Earth trades legally — except this vegetable!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={10}
            tone="ink"
          />
          <SourceBadge tag="7 U.S.C. § 13-1" text="Pub. L. 85-839 · Aug 28, 1958" right={88} bottom={84} dark />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={102}>
            <SafeKicker label="WHAT U.S. EXCHANGES LEGALLY TRADE EVERY MORNING" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 196 }}>
              <EditorialBarChart
                title="WALL STREET TRADES *ALMOST EVERYTHING*"
                subtitle="Legal U.S. derivatives markets vs the one agricultural crop banned by federal statute"
                rows={[
                  { label: "Crude Oil & Natural Gas (NYMEX / CME)", value: 100, displayValue: "LEGAL" },
                  { label: "Live Cattle, Hogs & Grain (CBOT / CME)", value: 92, displayValue: "LEGAL" },
                  { label: "Gold, Silver & Weather Derivatives", value: 84, displayValue: "LEGAL" },
                  { label: "Yellow Onions (7 U.S.C. § 13-1)", value: 10, displayValue: "BANNED!", isRed: true, note: "Up to $5,000 fine" },
                ]}
                surface="ink"
                framed={false}
                width={1744}
                height={680}
                startFrame={2}
                rowStaggerFrames={10}
                barDurationFrames={18}
                seed={241}
              />
            </div>
            <SourceBadge tag="STATUTE" text="Title 7 U.S. Code § 13-1 · Onion Futures Prohibition" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={103}>
            <SafeKicker label="U.S. CODE ARCHIVE · TITLE 7 · SECTION 13-1" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="PUBLIC LAW 85-839 · ONION FUTURES ACT (7 U.S.C. § 13-1)"
              filingMeta="SIGNED BY PRESIDENT DWIGHT D. EISENHOWER · AUGUST 28, 1958"
              excerptLines={[
                {
                  text: "No contract for the sale of onions for future delivery shall be made on or subject to the rules of any board of trade in the United States.",
                  highlightPhrase: "sale of onions for future delivery",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Any person who shall violate this section shall be deemed guilty of a misdemeanor and fined not more than $5,000.",
                  highlightPhrase: "fined not more than $5,000",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Still active federal law 68+ years later!"
              x={150}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="GOVINFO.GOV" text="72 Stat. 1013 · 7 U.S.C. § 13-1 (Active Statute)" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_10_capitol_dc.mp4"
          mode="fullbleed"
          kicker="WASHINGTON, D.C. · AUGUST 1958"
          badgeText="CONGRESS ERASED THE PIT"
          badgeSub="The first — and still only — agricultural futures market outlawed across America."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/onion_sack_cutout.png"
            label="OUTLAWED 1958"
            sublabel="7 U.S.C. § 13-1!"
            position="top-right"
            startFrame={8}
            durationFrames={86}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={105}>
            <SafeKicker label="THE MARCH 1956 ANOMALY · WHY CONGRESS SNAPPED" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                A 50-Pound Sack Sold for Less Than Its Empty Bag.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.95)", marginTop: 20, lineHeight: 1.05 }}>
                Tear open a Chicago warehouse receipt from March 15, 1956...
              </div>
              <div style={{ marginTop: 30 }}>
                <SplitFlapCounterNBE
                  label="CHICAGO MARCH 1956 FUTURES INTRADAY LOW"
                  fromValue="$2.75 PEAK"
                  toValue="$0.10 / BAG"
                  flipFrame={12}
                  flipDuration={14}
                  tone="ink"
                  width={760}
                  fontSize={64}
                />
              </div>
            </div>
            <ForensicStamp
              topLabel="MARCH 15, 1956"
              text="10¢ PER 50 LBS"
              subLabel="LOWEST QUOTE IN CME HISTORY"
              x={1245}
              y={356}
              width={560}
              rotationDeg={-4}
              startFrame={10}
            />
            <SourceBadge tag="USDA CEA" text="Docket 72 · 19 Agric. Dec. 603" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={106}>
            <SafeKicker label="PHYSICAL OBJECT TEARDOWN · ONE 50-LB SACK" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/onion_sack_cutout.png"
              x={120}
              y={210}
              width={660}
              height={720}
              cutoutWidth={440}
              startFrame={0}
              callouts={[
                {
                  fromX: 290,
                  fromY: 748,
                  toX: 350,
                  toY: 605,
                  label: "Empty burlap alone = 20¢!",
                  noteX: 112,
                  noteY: 760,
                  curveOffset: -24,
                  startFrame: 10,
                },
              ]}
            />
            <div style={{ position: "absolute", left: 770, top: 240, width: 1040 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.04 }}>
                Empty Mesh Bag:{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>20 Cents</span>
                </RedPenWrap>
                .
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 22, lineHeight: 1.06 }}>
                50 pounds of yellow onions inside: 10 cents total!
              </div>
              <div style={{ marginTop: 34 }}>
                <HeroMetricCard tag="IMPLIED VALUE OF 50 LBS OF ONIONS" sub="Negative crop value on the CME tape!" accent="red" width={500}>
                  <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                    <span>-$0.10</span>
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
            </div>
            <SourceBadge tag="PACKAGING FLOOR" text="Empty 50-lb burlap sack (~$0.20) vs Mar 15 low ($0.10)" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: negative_bag_receipt (614..1252) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_16_onion_chop.mp4"
          mode="fullbleed"
          kicker="MARCH 15, 1956 · CHICAGO WAREHOUSE FLOOR"
          badgeText="NEGATIVE CROP VALUE"
          badgeSub="When 50 pounds of onions trade at 10 cents, the empty burlap bag costs twice as much."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="50-LB SACK BREAKDOWN"
            unitLabel="MARCH 15, 1956 (USD)"
            bars={[
              { label: "Empty Burlap Bag Cost", value: 0.2, displayValue: "$0.20" },
              { label: "Full 50-lb Onion Contract", value: 0.1, displayValue: "$0.10 (-91%)", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={8}
            durationFrames={110}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={202}>
              <SafeKicker label="THE NEGATIVE-BAG RECEIPT · MARCH 15, 1956" tone="red" />
              <ThermalReceipt
                header="CHICAGO MERCANTILE EXCHANGE"
                subHeader="MARCH 1956 ONION CONTRACT · 50-LB SACK"
                items={[
                  { label: "50 lbs Yellow Globe Onions + Bag", price: "$0.10", sublabel: "Intraday low (closed $0.15)" },
                  { label: "Less: Empty 50-lb Burlap Sack", price: "-$0.20", sublabel: "Packaging cost alone" },
                  { label: "NET IMPLIED FOOD VALUE", price: "-$0.10" },
                  { label: "Rail Freight, Harvest & Storage", price: "UNRECOVERED", muted: true },
                ]}
                footer="GROWERS PAID MORE FOR THE BAG THAN THE CROP"
                circleIndex={2}
                circleStartFrame={12}
                printStartFrame={-8}
                framesPerLine={4}
                x={88}
                y={184}
                width={580}
              />
              <div style={{ position: "absolute", right: 88, top: 204, width: 1080 }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                  The Food Inside Carried a{" "}
                  <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                    <span>Negative</span>
                  </RedPenWrap>{" "}
                  Price Tag.
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 22, lineHeight: 1.06 }}>
                  Growers couldn&apos;t even recover the cost of the burlap holding their harvest!
                </div>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/silver_dime_cutout.png"
                tag="ONE SILVER DIME"
                caption="10 cents bought 50 pounds of delivered onions on the floor of the Chicago Mercantile Exchange."
                left={752}
                bottom={124}
                width={660}
              />
              <SourceBadge tag="CME TAPE" text="Mar 15, 1956 Intraday Low $0.10 / Close $0.15" right={88} bottom={84} dark />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={203}>
            <SafeKicker label="THE 7-MONTH WHIPSAW · AUG 1955 → MAR 1956" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="AUGUST 1955 WHOLESALE PEAK"
              leftValue={2.75}
              leftPrefix="$"
              leftDecimals={2}
              leftSub="50-lb sack wholesale high before winter storage locked up in Chicago"
              unitCount={14}
              unitShape="coin"
              rightEyebrow="MARCH 15, 1956 INTRADAY LOW"
              rightStat="$0.10"
              rightSub="Half the ~$0.20 empty burlap bag — wiping out Midwest winter onion farmers"
              rightCutoutSrc="media/nbe/silver_dime_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="USDA CEA" text="Price Collapse · $2.75 Peak -> $1.16 Feb -> $0.10 Mar" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={204}>
            <SafeKicker label="EMPTY SACK MATH · FARMERS WIPED OUT" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1040 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                Worth Less Than Empty Burlap.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.95)", marginTop: 22, lineHeight: 1.05 }}>
                Yet just one year earlier, onion futures were Chicago&apos;s booming flagship market!
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/onion_sack_cutout.png"
              tag="PACKAGING > PRODUCE"
              caption="Before the March crash, Midwest growers depended on Chicago's busy onion pit to hedge winter storage."
              left={88}
              bottom={132}
              width={780}
            />
            <ForensicStamp
              topLabel="THE PARADOX"
              text="NOT A JOKE PIT"
              subLabel="20% OF ALL CME VOLUME IN 1955"
              x={1245}
              y={340}
              width={560}
              rotationDeg={-3.5}
              startFrame={10}
            />
            <SourceBadge tag="CME ARCHIVE" text="1955 Chicago Mercantile Exchange Volume Share" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={205}>
            <SafeKicker label="WAIT — HOW DID ONIONS BECOME A WALL STREET STAR?" tone="ink" />
            <MarkerSplitBar
              title="ONIONS DROVE *~20%* OF CME VOLUME IN 1955"
              subtitle="After federal dairy price supports shrank butter trading, onion contracts became Chicago's hottest pit"
              segments={[
                { label: "Onion Futures (~20% of CME Trades)", value: 20, displayValue: "~20%", isRed: true },
                { label: "Eggs, Butter & All Other CME Contracts (~80%)", value: 80, displayValue: "~80%" },
              ]}
              x={88}
              y={196}
              width={1744}
              height={340}
              startFrame={2}
            />
            <SourceBadge tag="CME HISTORY" text="Post-WWII Dairy Subsidies -> CME Onion Boom" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: chicago_pit_boom (1252..1732) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_03_chicago_skyline.mp4"
          mode="fullbleed"
          kicker="CHICAGO MERCANTILE EXCHANGE · 1942–1955"
          badgeText="CME'S HOTTEST PRODUCT"
          badgeSub="After federal dairy subsidies shrank butter trading, onion futures surged to ~20% of the floor."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/silver_dime_cutout.png"
            label="~20% OF CME"
            sublabel="Chicago's growth engine!"
            position="top-right"
            startFrame={10}
            durationFrames={98}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={302}>
              <SafeKicker label="WHY CHICAGO NEEDED ONION FUTURES · 1950S" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 196 }}>
                <EditorialBarChart
                  title="CME'S POSTWAR *TRADING PIVOT*"
                  subtitle="Federal dairy price supports drained butter volatility — pushing exchange liquidity into onions"
                  rows={[
                    { label: "Eggs & Poultry Futures (Legacy Core)", value: 65, displayValue: "CORE" },
                    { label: "Yellow Globe Onion Pit (1955 Share)", value: 20, displayValue: "~20%", isRed: true, note: "Hottest growth pit!" },
                    { label: "Butter Futures (Shrunk by Dairy Supports)", value: 15, displayValue: "SHRANK" },
                  ]}
                  surface="ink"
                  framed={false}
                  width={1744}
                  height={650}
                  startFrame={2}
                  rowStaggerFrames={12}
                  barDurationFrames={20}
                  seed={243}
                />
              </div>
              <SourceBadge tag="CME ARCHIVE" text="Working (1960) & CME Institutional History" right={88} bottom={84} dark />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_02_farm_crate.mp4"
          mode="fullbleed"
          kicker="MIDWEST GROWERS · LOCKING IN WINTER PRICES"
          badgeText="REAL FARM HEDGING"
          badgeSub="Michigan and Midwest growers used Chicago's pit to lock in winter storage prices before spring."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={304}>
            <SafeKicker label="ENTER TWO INSIDERS · FALL 1955" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 214, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.03 }}>
                One Narrow Flaw in{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Chicago&apos;s</span>
                </RedPenWrap>{" "}
                Delivery Rules.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 22, lineHeight: 1.06 }}>
                Vincent Kosuga (New York grower) + Sam Siegel (Chicago produce dealer) spotted the bottleneck!
              </div>
            </div>
            <ForensicStamp
              topLabel="THE INSIDERS"
              text="KOSUGA & SIEGEL"
              subLabel="FALL 1955 — MARCH 1956"
              x={1245}
              y={346}
              width={560}
              rotationDeg={-3}
              startFrame={10}
            />
            <SourceBadge tag="USDA CEA" text="Docket 72 Respondents · Kosuga & Siegel" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: audit_promise (1732..2478) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={401}>
            <SafeKicker label="MYTH vs FEDERAL RECORD · CHECK THE MATH" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="VIRAL INTERNET LEGEND"
              leftValue={98}
              leftSuffix="%"
              leftSub="Claims two traders somehow bought 98% of every onion grown in the United States"
              unitCount={12}
              unitShape="card"
              rightEyebrow="ACTUAL USDA & SCOTUS FILES"
              rightStat="1 CITY"
              rightSub="They locked 98% of Chicago's deliverable cold-storage sheds (~1,000 carloads) — NOT America's whole crop!"
              rightCutoutSrc="media/nbe/onion_sack_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="PRIMARY FILES" text="USDA CEA Docket 72 · Working (1960) Table 3" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <DeskCameraCanvas
          worldWidth={2100}
          worldHeight={1160}
          keyframes={[
            { frame: 0, fx: 580, fy: 540, zoom: 1.08 },
            { frame: 52, fx: 1050, fy: 540, zoom: 1.06 },
            { frame: 106, fx: 1520, fy: 540, zoom: 1.08 },
          ]}
        >
          <SafeKicker label="FORENSIC AUDIT ROADMAP · THREE PRIMARY ARCHIVES" tone="ink" />
          {[
            { x: 140, yr: "ACT I · 1955", title: "THE DELIVERY LOCK", desc: "Lock 98% of Chicago's deliverable warehouses, squeeze shorts, and sell 287 carloads to growers." },
            { x: 780, yr: "ACT II · 1956", title: "THE DOUBLE-CROSS", desc: "Flip massively short (1,161 cars), loop repacked Iowa boxcars back, and crash prices to 10¢." },
            { x: 1420, yr: "ACT III · 1958–72", title: "BAN → MODERN CME", desc: "Congress bans onion futures forever — forcing Chicago to invent financial futures." },
          ].map((card, i) => (
            <div
              key={card.yr}
              style={{
                position: "absolute",
                left: card.x,
                top: 266,
                width: 560,
                backgroundColor: i === 2 ? NBE_COLORS.ink : "#FDFDFB",
                border: `4px solid ${i === 2 ? NBE_COLORS.red : NBE_COLORS.ink}`,
                borderTop: `14px solid ${NBE_COLORS.red}`,
                padding: "30px 30px",
                boxShadow: "0 20px 36px rgba(17,17,17,0.16)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 2 }}>
                {card.yr}
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 700, color: i === 2 ? "#FFFFFF" : NBE_COLORS.ink, marginTop: 10, lineHeight: 0.98 }}>
                {card.title}
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, fontWeight: 600, color: i === 2 ? "rgba(255,255,255,0.88)" : NBE_COLORS.ink, marginTop: 16, lineHeight: 1.35 }}>
                {card.desc}
              </div>
            </div>
          ))}
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={403}>
            <SafeKicker label="OFFICIAL COURT & AGENCY RECORD · TRACK 2 FORENSICS" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="PRIMARY EVIDENCE DOSSIER · 1955–2010"
              filingMeta="FEDERAL STATUTES, SUPREME COURT DOCKET & USDA ECONOMIC ARCHIVES"
              excerptLines={[
                {
                  text: "USDA CEA Docket 72 (19 Agric. Dec. 603, 1960): Audited positions, Iowa repack cars & downward manipulation.",
                  highlightPhrase: "USDA CEA Docket 72",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Kelly v. Kosuga, 358 U.S. 516 (1959): 7-2 Supreme Court ruling enforcing Kosuga's 50-carload grower sale.",
                  highlightPhrase: "Kelly v. Kosuga, 358 U.S. 516",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
                {
                  text: "7 U.S.C. § 13-1 & Dodd-Frank § 721(e)(10): Onions (1958) & Movie Box Office Receipts (2010).",
                },
              ]}
              marginNote="Every figure traced to primary legal & USDA files!"
              x={150}
              y={216}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="PRIMARY ARCHIVE" text="GovInfo · Justia · USDA ERS · Stanford FRI" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={404}>
            <SafeKicker label="THE UNINTENDED CHAIN REACTION" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                One Onion Ban Accidentally Invented Modern Wall Street Futures.
              </div>
              <div style={{ marginTop: 32 }}>
                <SplitFlapCounterNBE
                  label="CME SURVIVAL PIVOT AFTER LOSING 20% VOLUME"
                  fromValue="PRODUCE CLUB"
                  toValue="3B+ CONTRACTS/YR"
                  flipFrame={12}
                  flipDuration={14}
                  tone="ink"
                  width={780}
                  fontSize={60}
                />
              </div>
            </div>
            <ForensicStamp
              topLabel="THE UNINTENDED LEGACY"
              text="CME PIVOT"
              subLabel="ONIONS -> PORK -> CURRENCIES"
              x={1245}
              y={356}
              width={560}
              rotationDeg={-3.5}
              startFrame={10}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cinema_ticket_cutout.png"
              tag="PLUS THE 2010 TWIST"
              caption="Why Hollywood box office receipts now share the exact same federal ban with yellow onions!"
              left={88}
              bottom={124}
              width={780}
            />
            <SourceBadge tag="CME + DODD-FRANK" text="1958 Ban -> 1972 IMM Currencies -> 2010 Twin Ban" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_09_dollar_count.mp4"
          mode="fullbleed"
          kicker="FOLLOW THE DELIVERY LOCK · CHAPTER 02 NEXT"
          brightness={1.06}
        >
          <ContrastPenTag
            text="Step into a Michigan onion grower's boots in autumn 1955!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={8}
            tone="red"
          />
          <SourceBadge tag="CHAPTER 02" text="How Two Men Trapped One City's Vaults" right={88} bottom={84} dark />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[5].startFrame} durationInFrames={S4[5].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={406}>
            <SafeKicker label="OPENING THE LEDGER · AUTUMN 1955" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 248, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Lock One City&apos;s{" "}
                <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Warehouses</span>
                </RedPenWrap>
                . Control the Entire Tape.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                Let&apos;s inspect the exact physical delivery chokepoint in Chicago...
              </div>
            </div>
            <ForensicStamp
              topLabel="NEXT CHAPTER"
              text="THE TRAP OPENS"
              subLabel="FALL 1955 · CHICAGO COLD STORAGE"
              x={1245}
              y={354}
              width={560}
              rotationDeg={-3}
              startFrame={8}
            />
            <SourceBadge tag="EP24 · CH02" text="Delivery Bottleneck Forensics" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
