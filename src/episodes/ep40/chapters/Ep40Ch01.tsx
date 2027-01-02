import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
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
  MarkerFlowDiagram,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { AsymmetricDecoyMenuBoard } from "../../../components/nbe/AsymmetricDecoyMenuBoard";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp40Chapter,
} from "./chapterHelpers";

const CH01 = getEp40Chapter("ch01"); // 2308f (76.9s)
const B1 = getBeat(CH01, "b01_popcorn_receipt_hook"); // 0..556 (556f)
const B2 = getBeat(CH01, "b02_menu_gap_illusion"); // 556..1103 (547f)
const B3 = getBeat(CH01, "b03_empty_middle_shelf"); // 1103..1700 (597f)
const B4 = getBeat(CH01, "b04_open_loop_setup"); // 1700..2308 (608f)

const makeSlices = (total: number, parts: readonly number[]) => {
  const out: Array<{ startFrame: number; durationFrames: number }> = [];
  let cursor = 0;
  parts.forEach((d, idx) => {
    const dur = idx === parts.length - 1 ? total - cursor : d;
    out.push({ startFrame: cursor, durationFrames: dur });
    cursor += dur;
  });
  return out;
};

const S1 = makeSlices(B1.durationFrames, [150, 140, 134, 132]); // 150+140+134+132 = 556f
const S2 = makeSlices(B2.durationFrames, [150, 145, 128, 124]); // 150+145+128+124 = 547f
const S3 = makeSlices(B3.durationFrames, [150, 152, 148, 147]); // 150+152+148+147 = 597f
const S4 = makeSlices(B4.durationFrames, [150, 154, 150, 154]); // 150+154+150+154 = 608f

/**
 * Disjoint single-mount B-roll clips for Ep40Ch01 (5 clips × 150f = 750f, 32.50% of 2308f):
 * S1[0](150f) + S2[0](150f) + S3[0](150f) + S4[0](150f) + S4[2](150f) = 750f.
 */
export const brollDurationFrames = 750;

export const Ep40Ch01: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.17, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + S2[3].startFrame + 8, src: "audio/sfx/metal_clank.wav", volume: 0.17, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_popcorn_receipt_hook (0..556) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep40/broll/broll_01.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="CONCESSION COUNTER ILLUSION · ILLUSTRATIVE MULTIPLEX MENU"
          badgeText="$7 DECOY → $7.50 RECEIPT"
          badgeSub="Medium popcorn sits at $7 for zero sales — yet buyers tap $7.50."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep40/popcorn_tub_cutout.png"
            label="$7 MEDIUM DECOY"
            sublabel="Built not to sell — receipt hits $7.50!"
            position="top-right"
            stickerSize={196}
            startFrame={6}
            durationFrames={134}
            seed={4001}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4002}>
              <SafeKicker label="FRIDAY NIGHT LOBBY TEARDOWN · YOUR 4-SECOND UPGRADE RECEIPT" tone="red" />
              <ThermalReceipt
                header="MULTIPLEX CONCESSIONS"
                subHeader="REGISTER #04 · FRIDAY 19:42 · ILLUSTRATIVE RECEIPT"
                x={108}
                y={178}
                width={624}
                rotationDeg={-1.8}
                scale={0.96}
                printStartFrame={-18}
                framesPerLine={4}
                circleIndex={2}
                circleStartFrame={8}
                strikeIndex={0}
                strikeStartFrame={4}
                items={[
                  { label: "PLAN: SMALL BAG", price: "$3.00", sublabel: "Walk-in budget intention", muted: true },
                  { label: "MEDIUM CUP (SKIPPED)", price: "$7.00", sublabel: "0 units ordered · menu anchor", muted: true },
                  { label: "1x GIANT POPCORN TUB", price: "$7.50", sublabel: "+$0.50 upgrade over $7 Medium" },
                  { label: "CARD TAP TOTAL", price: "$7.50", sublabel: "Contactless approved in 4 sec" },
                ]}
                footer="THANK YOU · ENJOY FEATURE PRESENTATION"
              />

              <div
                style={{
                  position: "absolute",
                  left: 792,
                  right: 88,
                  top: 184,
                  backgroundColor: NBE_COLORS.ink,
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "30px 36px",
                  color: "#FAFAF7",
                  boxShadow: "12px 12px 0px rgba(17,17,17,0.14)",
                  minHeight: 446,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      color: NBE_SURFACES.ink.accentText,
                      letterSpacing: 1.6,
                    }}
                  >
                    WALK-IN BUDGET PLAN VS. ACTUAL CHECKOUT TAP
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 82,
                      fontWeight: 800,
                      color: "#FFFFFF",
                      lineHeight: 0.96,
                      marginTop: 14,
                    }}
                  >
                    $3 PLAN →{" "}
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      $7.50 TAP
                    </RedPenWrap>
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 23,
                      fontWeight: 600,
                      color: "rgba(250,250,247,0.90)",
                      lineHeight: 1.34,
                      marginTop: 18,
                    }}
                  >
                    You stepped through the theater doors planning a modest small bag. Four seconds beneath the glowing three-size board, your receipt prints $7.50 anyway.
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "2px dashed rgba(250,250,247,0.24)",
                    paddingTop: 16,
                    gap: 16,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                      THE ZERO-SALE CATALYST
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: "#FAFAF7", marginTop: 2 }}>
                      Nobody bought the $7 medium — yet it drove the $7.50 sale.
                    </div>
                  </div>
                  <Img
                    src={staticFile("media/ep40/popcorn_tub_cutout.png")}
                    style={{ width: 88, height: 88, objectFit: "contain", flexShrink: 0 }}
                  />
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cinema_ticket_cutout.png"
                items={[
                  { label: "WALK-IN PLAN", value: "$3.00 SMALL BAG" },
                  { label: "IDLE MIDDLE TIER", value: "$7.00 MEDIUM (0 SOLD)" },
                  { label: "ACTUAL CARD TAP", value: "$7.50 GIANT TUB", accent: true },
                ]}
                bottom={88}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4003}>
            <SafeKicker label="ANATOMY OF A 4-SECOND FLIP · CONCESSION COUNTER SPECIMEN" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep40/popcorn_tub_cutout.png"
              x={720}
              y={204}
              cutoutWidth={440}
              rotationDeg={-3}
              startFrame={-10}
              callouts={[
                {
                  fromX: 550,
                  fromY: 360,
                  toX: 740,
                  toY: 385,
                  label: "WALK-IN PLAN: $3 SMALL BAG",
                  noteX: 96,
                  noteY: 226,
                  curveOffset: -26,
                  startFrame: -16,
                },
                {
                  fromX: 1270,
                  fromY: 310,
                  toX: 1125,
                  toY: 360,
                  label: "$7 MEDIUM: BUILT FOR 0 SALES",
                  noteX: 1292,
                  noteY: 224,
                  curveOffset: 24,
                  startFrame: -12,
                },
                {
                  fromX: 1260,
                  fromY: 530,
                  toX: 1110,
                  toY: 492,
                  label: "4 SEC LATER: $7.50 TUB (+150%)",
                  noteX: 1292,
                  noteY: 496,
                  curveOffset: -24,
                  startFrame: -8,
                },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 240,
                backgroundColor: "#181B22",
                border: "2px solid rgba(250,250,247,0.24)",
                borderLeft: `9px solid ${NBE_COLORS.red}`,
                padding: "16px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 28, fontStyle: "italic", fontWeight: 700, color: "#FAFAF7" }}>
                Your modest snack budget vanishes before you ever reach the cashier.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                4-SECOND MENU REFRAME
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "DECISION WINDOW", value: "~4 SECONDS AT COUNTER" },
                { label: "DECOY FUNCTION", value: "ANCHORS TOP PRICE" },
                { label: "SPEND MULTIPLIER", value: "2.50× ($3.00 → $7.50)", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4004}>
            <SafeKicker label="THE THREE-PRICE LADDER · ONE TIER EXISTS STRICTLY TO LOSE" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 202,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 38,
              }}
            >
              <HeroMetricCard tag="01 · FRUGAL ENTRY" sub="Modest walk-in plan" accent="light" width={510} startFrame={-12}>
                $3.00
              </HeroMetricCard>
              <HeroMetricCard tag="02 · IDLE DECOY" sub="Built for zero sales!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="x-strike" color={NBE_SURFACES.ink.accentText} startFrame={6}>
                  $7.00
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="03 · TARGET BUCKET" sub="+$0.50 feels effortless!" accent="light" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={10}>
                  $7.50
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cinema_ticket_cutout.png"
              tag="MODEST PLAN COLLAPSES FAST"
              caption="Walking in for a $3 small bag works only until the overhead menu reframes what 'good value' looks like."
              left={88}
              bottom={244}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep40/popcorn_tub_cutout.png"
              tag="POCKET-CHANGE STEP AT THE TOP"
              caption="Parking a $7 medium right beneath a $7.50 tub turns a $4.50 splurge into a fifty-cent bargain."
              right={88}
              bottom={244}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/contactless_terminal_cutout.png"
              items={[
                { label: "SMALL POPCORN", value: "$3.00 ENTRY" },
                { label: "MEDIUM DECOY", value: "$7.00 ANCHOR" },
                { label: "LARGE UPGRADE", value: "$7.50 (+$0.50 STEP)", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_menu_gap_illusion (556..1103) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep40/broll/broll_02.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="split"
            side="left"
            kicker="OVERHEAD 3-SIZE BOARD · ASYMMETRIC PRICE SPACING"
            markerNote="+$4.00 jump below — just +$0.50 on top!"
            brightness={1.06}
          >
            <div
              style={{
                position: "absolute",
                left: 52,
                right: 52,
                top: 112,
                bottom: 98,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  color: "#FFFFFF",
                  borderLeft: `8px solid ${NBE_COLORS.red}`,
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                  ILLUSTRATIVE MULTIPLEX MENU GEOMETRY
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 50, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                  HOW POCKET CHANGE FLIPS YOUR ORDER
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.ink}`,
                    padding: "18px 24px",
                    boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                    LOWER GAP · SMALL ($3.00) TO MEDIUM ($7.00)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                    +$4.00 CLIMB NEAR CEILING
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                    Medium climbs right up to the top price while making the $3 bag look stingy.
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.red}`,
                    borderTop: `8px solid ${NBE_COLORS.red}`,
                    padding: "18px 24px",
                    boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                    UPPER GAP · MEDIUM ($7.00) TO GIANT TUB ($7.50)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                    +$0.50 POCKET-CHANGE WIN
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                    Towering tub beside $7 medium feels like an obvious deal — tap card &amp; smile.
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  padding: "14px 20px",
                }}
              >
                <Img
                  src={staticFile("media/ep40/popcorn_tub_cutout.png")}
                  style={{ width: 88, height: 70, objectFit: "contain", flexShrink: 0 }}
                />
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                    ASYMMETRIC MENU BRIDGE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                    You compare $7.50 against $7.00 instead of $3.00.
                  </div>
                </div>
              </div>
            </div>
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4005}>
            <SafeKicker label="THE CONCESSION MENU BOARD · ILLUSTRATIVE 3-SIZE PRICE ARCHITECTURE" tone="red" />
            <div style={{ position: "absolute", left: 130, top: 174 }}>
              <AsymmetricDecoyMenuBoard
                sourceTag="ILLUSTRATIVE MULTIPLEX MENU BOARD · CHOICE-CONTEXT MECHANISM"
                modelBadge="CONCESSION DECOY BOARD"
                headline="A $0.50 Step Above a $7 Medium Makes the Giant Tub Feel Like a Win"
                leftHeader="OVERHEAD 3-SIZE POPCORN SIGN"
                leftBadge="ILLUSTRATIVE MENU"
                tiers={[
                  {
                    code: "P1",
                    role: "competitor",
                    roleBadge: "FRUGAL ENTRY",
                    name: "Small Bag",
                    price: "$3.00",
                    spec: "Modest bag · suddenly looks stingy",
                    shareAfter: "LOOKS STINGY",
                  },
                  {
                    code: "P2",
                    role: "decoy",
                    roleBadge: "BUILT NOT TO SELL",
                    name: "Medium Cup",
                    price: "$7.00",
                    spec: "Priced $0.50 under giant tub",
                    shareAfter: "IDLE DECOY",
                  },
                  {
                    code: "P3",
                    role: "target",
                    roleBadge: "TARGET UPGRADE",
                    name: "Giant Tub",
                    price: "$7.50",
                    spec: "Oversized bucket for +$0.50 more",
                    shareAfter: "OBVIOUS WIN",
                  },
                ]}
                dominanceCaption="ASYMMETRIC GAP: +$0.50 BUYS THE TOWERING BUCKET OVER $7 MEDIUM"
                rightHeader="HOW THE MIDDLE ANCHOR REFRAMES VALUE"
                rightBadge="+$4.00 VS +$0.50"
                shareRows={[
                  {
                    id: "two_size",
                    label: "A. WITHOUT MIDDLE ANCHOR ($3 VS. $7.50)",
                    subLabel: "Direct +$4.50 jump feels steep against a modest snack budget",
                    entryPct: 70,
                    decoyPct: 0,
                    targetPct: 30,
                    revenuePill: "+$4.50 WALL",
                    isAfterDecoy: false,
                  },
                  {
                    id: "three_size",
                    label: "B. WITH $7.00 MEDIUM DECOY ON SIGN",
                    subLabel: "Buyers judge $7.50 against $7.00 — upgrading feels smart & thrifty",
                    entryPct: 22,
                    decoyPct: 2,
                    targetPct: 76,
                    revenuePill: "+$0.50 STEP",
                    isAfterDecoy: true,
                  },
                ]}
                mechanismNote="The $7 medium exists to make $7.50 look like fifty cents of extra popcorn instead of a $4.50 splurge."
                metrics={[
                  { label: "LOWER PRICE GAP", value: "+$4.00 JUMP", sub: "$3.00 Small → $7.00 Medium" },
                  { label: "UPPER UPGRADE STEP", value: "+$0.50 BRIDGE", sub: "$7.00 Medium → $7.50 Giant Tub", isRed: true },
                  { label: "CHECKOUT FEELING", value: "SELF-CHOSEN WIN", sub: "Tap card & walk away pleased" },
                ]}
                stampLabel="+$0.50 STEP"
                stampSub="MENU TRAP"
                footerLeft="Illustrative theater concession menu ($3 / $7 / $7.50); empirical audit follows in Ch02–Ch04"
                footerRight="ASYMMETRIC DOMINANCE"
                cutoutSrc="media/ep40/popcorn_tub_cutout.png"
                startFrame={-24}
                stampFrame={8}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/contactless_terminal_cutout.png"
              items={[
                { label: "WITHOUT DECOY", value: "+$4.50 FEELS STEEP" },
                { label: "WITH $7 MEDIUM", value: "+$0.50 FEELS CHEAP", accent: true },
                { label: "BUYER REACTION", value: "TAPS CARD PLEASED" },
              ]}
              bottom={80}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <DeskCameraCanvas
          worldWidth={1920}
          worldHeight={1080}
          keyframes={[
            { frame: 0, fx: 938, fy: 536, zoom: 1.02 },
            { frame: 62, fx: 984, fy: 544, zoom: 1.04 },
            { frame: S2[2].durationFrames - 1, fx: 960, fy: 540, zoom: 1.01 },
          ]}
        >
          <div
            style={{
              position: "absolute",
              left: 96,
              top: 112,
              width: 1724,
              height: 856,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                borderLeft: `10px solid ${NBE_COLORS.red}`,
                padding: "16px 26px",
                boxShadow: "0 14px 28px rgba(17,17,17,0.18)",
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  STEP-BY-STEP EYE SCAN · OVERHEAD CONCESSION SIGN
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, lineHeight: 1.0, marginTop: 4 }}>
                  WHY UPGRADING FEELS LIKE YOUR OWN CLEVER DISCOVERY
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NBE_COLORS.red,
                  color: "#FFFFFF",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  padding: "8px 16px",
                  letterSpacing: 1.1,
                }}
              >
                3-COLUMN SCAN
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, alignItems: "stretch" }}>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `9px solid ${NBE_COLORS.ink}`,
                  padding: "24px 26px",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.10)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 14,
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.4 }}>
                    EYE STOP 01 · SMALL BAG
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>
                    $3.00 STINGY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 12 }}>
                    Framed beside two towering buckets, the small bag suddenly looks tiny for a two-hour movie.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>
                    MODEST PLAN WAVERS
                  </span>
                  <Img src={staticFile("media/nbe/cinema_ticket_cutout.png")} style={{ width: 68, height: 56, objectFit: "contain" }} />
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `9px solid ${NBE_COLORS.red}`,
                  padding: "24px 26px",
                  color: "#FAFAF7",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.14)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 14,
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                    EYE STOP 02 · MEDIUM DECOY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.96, marginTop: 10 }}>
                    $7.00 FOIL
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32, marginTop: 12 }}>
                    Priced right below the ceiling, the medium cup absorbs the price shock and begs to be beaten.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(250,250,247,0.26)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    BUILT TO LOSE 1-ON-1
                  </span>
                  <Img src={staticFile("media/ep40/menu_stamp_cutout.png")} style={{ width: 70, height: 56, objectFit: "contain" }} />
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.red,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "24px 26px",
                  color: "#FFFFFF",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.14)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 14,
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.4, backgroundColor: NBE_COLORS.ink, display: "inline-block", padding: "4px 10px" }}>
                    EYE STOP 03 · GIANT BUCKET
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    $7.50 STEAL
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(255,255,255,0.94)", lineHeight: 1.32, marginTop: 12 }}>
                    Towering beside $7 for pocket change more, the giant bucket feels like beating the theater at its own game.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,255,255,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>
                    TAP CARD &amp; WALK PLEASED
                  </span>
                  <Img src={staticFile("media/ep40/popcorn_tub_cutout.png")} style={{ width: 74, height: 58, objectFit: "contain" }} />
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: NBE_COLORS.receipt,
                border: `3px solid ${NBE_COLORS.ink}`,
                borderTop: `6px solid ${NBE_COLORS.red}`,
                padding: "14px 26px",
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>COMPARISON SHIFT</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink }}>$7.50 VS. $7.00 (NOT $3.00)</div>
              </div>
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>PERCEIVED UPGRADE COST</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.red }}>ONLY +$0.50 MORE</div>
              </div>
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>ACTUAL EXTRA SPEND</div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: NBE_COLORS.ink }}>+$4.50 OVER WALK-IN PLAN</div>
              </div>
            </div>
          </div>
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4006}>
            <SafeKicker label="THE CHECKOUT FLIP · HOW AN IDLE PRICE MULTIPLIES YOUR TICKET" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 214,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 36,
              }}
            >
              <SplitFlapCounterNBE
                label="PERCEIVED PRICE GAP"
                fromValue="+$4.50"
                toValue="+$0.50"
                flipFrame={6}
                flipDuration={10}
                tone="ink"
                width={548}
                fontSize={86}
              />
              <SplitFlapCounterNBE
                label="CHOSEN POPCORN TIER"
                fromValue="SMALL"
                toValue="LARGE"
                flipFrame={14}
                flipDuration={10}
                tone="red"
                width={548}
                fontSize={86}
              />
              <SplitFlapCounterNBE
                label="REGISTER CARD TAP"
                fromValue="$3.00"
                toValue="$7.50"
                flipFrame={22}
                flipDuration={10}
                tone="paper"
                width={548}
                fontSize={86}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/contactless_terminal_cutout.png"
              tag="ZERO HARD SELL AT THE REGISTER"
              caption="No cashier had to upsell you — the menu board itself turned the giant bucket into the obvious move."
              left={88}
              bottom={244}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep40/popcorn_tub_cutout.png"
              tag="BUYERS WALK AWAY PLEASED"
              caption="Because $7.50 crushes $7.00 head-to-head, paying 2.5× your original $3 plan feels like winning a bargain."
              right={88}
              bottom={244}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "ANCHOR USED", value: "$7.00 MEDIUM CUP" },
                { label: "FELT MARGINAL STEP", value: "+$0.50 POCKET CHANGE", accent: true },
                { label: "NET RECEIPT JUMP", value: "$3.00 → $7.50 (2.5×)", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_empty_middle_shelf (1103..1700) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep40/broll/broll_03.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="BEHIND THE GLASS WARMER · INVENTORY VELOCITY CHECK"
            badgeText="MIDDLE CUPS SIT IDLE"
            badgeSub="Large buckets fly off the top rail while medium cups barely move."
            brightness={1.05}
          >
            <BrollRedMarkerSpotNBE
              kind="bracket"
              x={1110}
              y={170}
              width={700}
              height={226}
              label="BEHIND THE WARMER: MEDIUM CUPS BARELY MOVE ALL NIGHT"
              color={NBE_COLORS.red}
              startFrame={8}
              durationFrames={132}
              seed={4007}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4008}>
            <SafeKicker label="BEHIND THE WARMER · FRIDAY NIGHT CUP & BUCKET TURNOVER" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <EditorialBarChart
                title="LARGE BUCKETS FLY · *$7 MEDIUM CUPS* BARELY MOVE ALL NIGHT"
                subtitle="Illustrative concession counter bin movement across a Friday night multiplex rush"
                rows={[
                  {
                    label: "Giant $7.50 Tubs (Top Rail Stack)",
                    value: 76,
                    displayValue: "TOP SELLER",
                    isRed: true,
                    note: "Tall stacks replenished non-stop all evening",
                  },
                  {
                    label: "Small $3.00 Bags (Lower Bin)",
                    value: 22,
                    displayValue: "STEADY BIN",
                    note: "Frugal solo moviegoers holding strict budget",
                  },
                  {
                    label: "Medium $7.00 Cups (Middle Shelf)",
                    value: 4,
                    displayValue: "BARELY MOVES",
                    note: "Unloved middle cup sits untouched behind glass",
                  },
                ]}
                maxValue={90}
                surface="cream"
                framed={false}
                width={1744}
                height={576}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={4008}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep40/popcorn_tub_cutout.png"
              items={[
                { label: "TOP RAIL ($7.50)", value: "HIGH-VELOCITY BUCKETS", accent: true },
                { label: "LOWER BIN ($3.00)", value: "FRUGAL SMALL BAGS" },
                { label: "MIDDLE SHELF ($7.00)", value: "IDLE ALL FRIDAY NIGHT" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4009}>
            <SafeKicker label="THE RETAIL INVENTORY PARADOX · SUPERMARKET AISLE VS. MENU SIGN" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 194,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_COLORS.ink}`,
                  padding: "28px 32px",
                  boxShadow: "10px 10px 0px rgba(0,0,0,0.28)",
                  minHeight: 372,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                    NORMAL FACTORY OR SUPERMARKET AISLE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 72, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 12 }}>
                    PULLED OFF SHELF
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.34, marginTop: 14 }}>
                    Dead stock wastes shelf space, complicates supplier orders, and slows down the weekend rush — so managers delist ignored SKUs fast.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.ink }}>
                  STANDARD OPERATIONS RULE: ZERO SALES = DELISTED
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 32px",
                  color: "#FAFAF7",
                  boxShadow: "10px 10px 0px rgba(0,0,0,0.34)",
                  minHeight: 372,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    THREE-TIER MENU ARCHITECTURE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 72, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                      KEPT BY DESIGN
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.34, marginTop: 14 }}>
                    An unloved middle price earns its rent without ever leaving the shelf — because its real job is steering buyers to the bucket beside it.
                  </div>
                </div>
                <div style={{ borderTop: "2px dashed rgba(250,250,247,0.24)", paddingTop: 12, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  DECOY RULE: ZERO DIRECT SALES · MAXIMUM UPGRADE LIFT
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/barcode_scanner_cutout.png"
              tag="GROCERY MANAGERS CUT DEAD SKUS"
              caption="In physical retail, every square inch of counter space must pay rent through direct unit turnover."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep40/menu_stamp_cutout.png"
              tag="MENU BOARDS PLAY A DIFFERENT GAME"
              caption="On a price board, a dead line item costs zero shelf space on paper while reshaping every comparison around it."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/warehouse_cutout.png"
              items={[
                { label: "SUPERMARKET DEAD STOCK", value: "WASTES SPACE → PULLED" },
                { label: "MENU BOARD DEAD TIER", value: "ZERO UNIT TURNOVER" },
                { label: "HIDDEN PURPOSE", value: "STEERS ADJACENT SALE", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4010}>
            <SafeKicker label="STANDARD RETAIL LOGIC · WHAT NORMALLY HAPPENS TO IGNORED STOCK" tone="ink" />
            <MarkerFlowDiagram
              title="IN NORMAL RETAIL, AN *IGNORED ITEM* GETS *PULLED FAST*"
              subtitle="Why dead middle stock survives on pricing signs even though factories and supermarkets purge slow movers"
              layout="horizontal"
              surface="cream"
              x={88}
              y={174}
              width={1744}
              height={552}
              startFrame={-12}
              seed={4010}
              nodes={[
                { id: "ignore", label: "01 · IGNORED SKU", sub: "Shoppers skip middle cup" },
                { id: "waste", label: "02 · DEAD SPACE", sub: "Clogs counter & suppliers" },
                { id: "rush", label: "03 · SLOWS RUSH", sub: "Drags weekend throughput" },
                { id: "pull", label: "04 · DELISTED FAST", sub: "Normal shelves cut it!", isRed: true },
              ]}
              edges={[
                { from: "ignore", to: "waste", label: "Zero Unit Velocity" },
                { from: "waste", to: "rush", label: "Operational Drag", isRed: true },
                { from: "rush", to: "pull", label: "Normal Retail Rule", isRed: true },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/barcode_scanner_cutout.png"
              items={[
                { label: "COUNTER SPACE", value: "CLOGGED BY DEAD CUPS" },
                { label: "SUPPLIER ORDERS", value: "CONFUSED BY IDLE SKU" },
                { label: "YET ON MENUS", value: "PRINTED YEAR AFTER YEAR", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_open_loop_setup (1700..2308) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep40/broll/broll_04.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="ACROSS MODERN COMMERCE · THE UNLOVED MIDDLE TIER"
            badgeText="PRINTED BY DESIGN"
            badgeSub="Movie chains, coffee counters, SaaS & gadgets repeat the same 3-tier play."
            brightness={1.06}
          >
            <BrollFloatingStatChartNBE
              title="3-TIER MENU BLUEPRINT"
              unitLabel="CROSS-SECTOR"
              bars={[
                { label: "Small / Basic Entry", value: 25, displayValue: "ENTRY" },
                { label: "Cramped Middle Decoy", value: 88, displayValue: "0-SALE FOIL" },
                { label: "Large / Pro Target", value: 96, displayValue: "TARGET WIN", isRed: true },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={150}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4011}>
            <SafeKicker label="FOUR INDUSTRIES · ONE SHARED THREE-COLUMN PRICING ENGINE" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 186,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
              }}
            >
              {[
                {
                  sector: "01 · MOVIE THEATER CHAINS",
                  title: "Medium Popcorn Under Giant Tub",
                  body: "Priced right up against the oversized bucket so fifty cents more feels effortless.",
                  img: "media/ep40/popcorn_tub_cutout.png",
                  isRed: true,
                },
                {
                  sector: "02 · SPECIALTY COFFEE COUNTERS",
                  title: "Middle Cup Wedged Near Large",
                  body: "Narrow top gap nudges morning commuters past their default small roast.",
                  img: "media/nbe/iced_coffee_cup_cutout.png",
                  isRed: false,
                },
                {
                  sector: "03 · CLOUD SOFTWARE PLATFORMS",
                  title: "Cramped Team Tier Under Unlimited",
                  body: "Capped seats or storage sit pennies below the full enterprise bundle.",
                  img: "media/nbe/server_rack_cutout.png",
                  isRed: false,
                },
                {
                  sector: "04 · CONSUMER GADGET MAKERS",
                  title: "$100 Step Ladder Into Pro Hardware",
                  body: "Tidy spec columns pull buyers one rung higher before holding the device.",
                  img: "media/nbe/keypad_phone_cutout.png",
                  isRed: true,
                },
              ].map((card) => (
                <div
                  key={card.sector}
                  style={{
                    backgroundColor: card.isRed ? NBE_COLORS.ink : NBE_COLORS.receipt,
                    border: `3px solid ${card.isRed ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    borderLeft: `10px solid ${card.isRed ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    padding: "22px 26px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 20,
                    minHeight: 280,
                    boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 14,
                        fontWeight: 800,
                        letterSpacing: 1.5,
                        color: card.isRed ? NBE_SURFACES.ink.accentText : NBE_COLORS.red,
                      }}
                    >
                      {card.sector}
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: 40,
                        fontWeight: 800,
                        lineHeight: 1.0,
                        color: card.isRed ? "#FFFFFF" : NBE_COLORS.ink,
                        marginTop: 8,
                      }}
                    >
                      {card.title}
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.body,
                        fontSize: 20,
                        fontWeight: 600,
                        lineHeight: 1.3,
                        color: card.isRed ? "rgba(250,250,247,0.88)" : NBE_COLORS.inkSoft,
                        marginTop: 10,
                      }}
                    >
                      {card.body}
                    </div>
                  </div>
                  <Img
                    src={staticFile(card.img)}
                    style={{ width: 118, height: 118, objectFit: "contain", flexShrink: 0 }}
                  />
                </div>
              ))}
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep40/menu_stamp_cutout.png"
              items={[
                { label: "CINEMA & COFFEE", value: "PHYSICAL MENU BOARDS" },
                { label: "CLOUD SAAS & TECH", value: "DIGITAL SPEC LADDERS" },
                { label: "SHARED MECHANISM", value: "IDLE TIER BY DESIGN", accent: true },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep40/broll/broll_05.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="split"
          side="right"
          kicker="NOT WEAK WILLPOWER · NOT WARM BUTTER"
          markerNote="Rejecting the decoy rewires your next pick!"
          brightness={1.06}
        >
          <div
            style={{
              position: "absolute",
              left: 52,
              right: 52,
              top: 112,
              bottom: 98,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: "16px 22px",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                CHOICE ARCHITECTURE VS. PERSONAL WILLPOWER
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 50, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                REJECTING IT IS PART OF THE DESIGN
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "18px 24px",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  COMMON MISCONCEPTION
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                  &ldquo;WARM BUTTER BROKE MY BUDGET&rdquo;
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                  Shoppers blame impulse hunger when they walk away holding the largest size.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "18px 24px",
                  boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  ACTUAL ECONOMIC MECHANISM
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                  BREAKS RATIONAL CHOICE THEORY
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
                  Spotting and rejecting that bad middle deal actively flips which remaining item wins.
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                padding: "14px 20px",
              }}
            >
              <Img
                src={staticFile("media/ep40/menu_stamp_cutout.png")}
                style={{ width: 88, height: 70, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  UP NEXT · CHAPTER 02
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                  The 1959 mathematical law this dead tier shattered.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4012}>
              <SafeKicker label="THE FOUNDATIONAL VIOLATION · WHY AN IGNORED OPTION CHANGES YOUR PICK" tone="red" />
              <CutoutStage
                mode="z-depth-sandwich"
                cutoutSrc="media/ep40/menu_stamp_cutout.png"
                backgroundWord="DECOY TRAP"
                x={88}
                y={156}
                width={1744}
                height={448}
                cutoutWidth={380}
                rotationDeg={-4}
                startFrame={-12}
              />
              <CutoutSpecimenStrip
                src="media/nbe/gavel_cutout.png"
                tag="BREAKS CLASSICAL REGULARITY"
                caption="Rational choice theory says adding an unpicked option to a menu can never raise demand for an older item."
                left={88}
                bottom={242}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep40/popcorn_tub_cutout.png"
                tag="REJECTION RESHAPES WHAT YOU BUY"
                caption="Sellers keep the unloved tier on the sign because saying 'no' to it pushes you straight to the top price."
                right={88}
                bottom={242}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/mint_scale_cutout.png"
                items={[
                  { label: "CULPRIT", value: "MENU GEOMETRY (NOT BUTTER)" },
                  { label: "BROKEN AXIOM", value: "RATIONAL REGULARITY (1959)", accent: true },
                  { label: "CHAPTER 02 NEXT", value: "THE 1982 LAB SHOCK", accent: true },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
